"use client";
import { studioFinishes } from "@/lib/studio-finishes";

import { phoneStudio } from "@/lib/phone-studio";
import { wallpaperIndex } from "@/lib/visual";
import { useEffect, useRef, useState } from "react";
import { studioPalette, MIDNIGHT, type Swatch } from "@/lib/colors";
import type { phoneShape } from "@/lib/phone-shape";
import type * as T from "three";
import { elide } from "@/lib/elide";

export interface Phone3DProps {
  shape: ReturnType<typeof phoneShape>;
  name: string;
  heightMm: number;
  widthMm: number;
  thicknessMm: number;
  approximate?: boolean;
  form: string | null;
  lenses: number;
  swatches: Swatch[];
  officialColors: boolean;
  layout: Phone3DProps["shape"]["camera"];
}

type Viewer = Phone3DProps & {
  varyWallpaper?: boolean;
  photoView?: string | null;
  onSnap?: (view: "face" | "dos") => void;
  children: React.ReactNode;
  active: boolean;
  /** Préparer la maquette en arrière-plan, invisible : au premier toucher, elle s'affiche sans attente ni rechargement. */
  preload?: boolean;
  onActive: (active: boolean) => void;
  onFail: () => void;
};

export function Phone3D(p: Viewer) {
  const angle = useRef(p.photoView === undefined ? Math.PI - .34 : 0);
  const draw = useRef(() => {});
  const [closed, setClosed] = useState(false);
  const foldTo = useRef<(close: boolean) => void>(() => {});
  const book = p.form === "pliable", flip = p.form === "clapet";
  const hinged = book || flip;
  const gesture = useRef<{ id: number; x: number; y: number; start: number; turning: boolean } | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const setColor = useRef<(hex: string) => void>(() => {});
  // Les appareils avec des pièces dédiées (prisme, écran arrière, motifs) gardent leur montage.
  const custom = p.shape.id === "xiaomi-15-ultra";
  const design = custom ? undefined : phoneStudio(p.shape, p.lenses, p.form);
  const palette: Swatch[] = design && !p.officialColors
    ? [{ name: "Aperçu", hex: design.finish, approx: true }, ...p.swatches]
    : p.swatches;
  const swatches = studioPalette(p.shape.id, palette, p.officialColors);
  const [color, setColorState] = useState(0);
  const [state, setState] = useState<"chargement" | "pret" | "erreur">("chargement");

  // Une fois préparée, la scène reste en mémoire : afficher ou masquer la maquette ne la reconstruit pas.
  const load = p.active || !!p.preload;
  useEffect(() => {
    if (!load) { setState("chargement"); return; }
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      try {
        const [THREE, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
        if (disposed || !host.current) return;
        const el = host.current;
        const W = () => el.clientWidth;
        const H = () => el.clientHeight;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(W(), H());
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = .74;
        el.appendChild(renderer.domElement);
        cleanup = () => { renderer.dispose(); renderer.domElement.remove(); };
        renderer.domElement.setAttribute("aria-hidden", "true");

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new RoomEnvironment();
        // Réduire le calcul des reflets sur les petites vues, sans réduire la résolution du téléphone.
        const lighting = pmrem.fromScene(room, 0.04, 0.1, 100, { size: W() <= 480 ? 128 : 256 });
        scene.environment = lighting.texture;
        // Éclairage rasant pour détacher les chanfreins pendant la rotation.
        const strip = new THREE.DirectionalLight(0xe4eeff,1.1);
        strip.position.set(-7,4,1.4);
        scene.add(strip);
        room.dispose();
        pmrem.dispose();

        // 1 unité = 10 mm.
        const triple = p.shape.id === "samsung-galaxy-z-trifold";
        const panes = triple ? 3 : book ? 2 : 1;
        const w = p.widthMm / (10*panes), h = p.heightMm / (flip ? 20 : 10), t = p.thicknessMm / 10;
        const { id, apple, pro, pixel, ultra, diagonal, se } = p.shape;
        const notch = design?.notch ?? p.shape.notch;
        const rugged = p.form === "durci", sony = id.startsWith("sony-");
        const radius = w * (design ? design.corner / 100 : hinged ? .055 : rugged || sony ? .065 : ultra && /S2[234]/.test(p.name) ? 0.038 : apple || pixel ? 0.148 : 0.105);
        const phone = new THREE.Group();
        const assembly = new THREE.Group(), pivot = new THREE.Group();
        assembly.add(phone, pivot);
        // Une extrusion sépare le rayon des coins de l'épaisseur des tranches.
        function outline(width: number, height: number, r: number) {
          const s = new THREE.Shape();
          const x = width / 2, y = height / 2;
          r = Math.min(x, y, r);
          s.absarc(x-r, -y+r, r, -Math.PI/2, 0, false);
          s.absarc(x-r, y-r, r, 0, Math.PI/2, false);
          s.absarc(-x+r, y-r, r, Math.PI/2, Math.PI, false);
          s.absarc(-x+r, -y+r, r, Math.PI, 1.5*Math.PI, false);
          s.closePath();
          return s;
        }
        function slab(width: number, height: number, depth: number, r: number) {
          const b = Math.min(0.045, depth / 4);
          const geo = new THREE.ExtrudeGeometry(outline(width-2*b, height-2*b, r-b), {
            depth: depth-2*b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10,
          });
          return geo.translate(0,0,b-depth/2);
        }
        const hex = swatches[color]?.hex ?? "#34383f";
        const bodyMat = new THREE.MeshStandardMaterial({ color: hex, metalness: .83, roughness: pro ? .19 : .28, envMapIntensity: .76 });
        const backMat = new THREE.MeshPhysicalMaterial({color: hex, roughness: .52, metalness: .14, clearcoat: .22, clearcoatRoughness: .32, envMapIntensity: .43, vertexColors:true});
        // Sur le verre sombre, limiter les reflets blancs du studio, aussi sur le bloc photo.
        const plateMat = backMat.clone();
        plateMat.vertexColors = false;
        // Le tone mapping du studio désature les verres colorés (rouge, orange).
        // Conserver une base sRGB et réserver une part du rendu aux reflets mobiles.
        const studioColor = apple || !!studioFinishes(id);
        if (studioColor) {
          backMat.toneMapped = false;
          plateMat.toneMapped = false;
        }
        // Verres arrière teintés dans la masse. La coque ne colore que le reflet
        // diffus, jamais les lentilles ni les écrans allumés des pliables.
        const rearPanes = new Map<boolean, T.MeshStandardMaterial>();
        const rearPane = (display = false) => {
          const existing = rearPanes.get(display);
          if (existing) return existing;
          const glass = new THREE.MeshStandardMaterial({
            color: display ? "#141923" : "#232830",
            roughness: display ? .22 : .32,
            envMap: lighting.texture,
            envMapIntensity: display ? .055 : .032,
            toneMapped: false,
          });
          rearPanes.set(display, glass);
          return glass;
        };
        const tintPanes = (value: string) => {
          const swatch = new THREE.Color(value);
          for (const [display, glass] of rearPanes) {
            glass.emissive.set(display ? "#151a22" : "#1d222a")
              .lerp(swatch, display ? .009 : .018);
          }
        };
        const finishGlass = (value:string) => {
          const c = new THREE.Color(value);
          const light = THREE.MathUtils.smoothstep(Math.max(c.r,c.g,c.b), .04, .36);
          const midnight = apple && value === MIDNIGHT;
          if (!studioColor) {
            backMat.color.copy(c);
            backMat.specularIntensity = .47 + light*.53;
            plateMat.specularIntensity = .22 + light*.78;
            backMat.envMapIntensity = .16 + light*.27;
            backMat.clearcoat = .01 + light*.185;
            plateMat.color.copy(c);
            plateMat.envMapIntensity = .105 + light*.32;
            plateMat.clearcoat = .045 + light*.15;
          } else {
            for (const mat of [backMat,plateMat]) {
              const plate = mat === plateMat;
              mat.color.copy(c).multiplyScalar(.24);
              mat.emissive.copy(c).multiplyScalar(midnight ? (plate ? .47 : .28) : plate ? .50 : .65);
              mat.specularIntensity = midnight ? .025 : .10;
              mat.envMapIntensity = .14;
              mat.clearcoat = midnight ? .006 : plate ? .04 : .018;
            }
          }
        };
        finishGlass(hex);
        const dark = new THREE.MeshBasicMaterial({color: "#06070b"});
        phone.add(new THREE.Mesh(slab(w,h,t,radius), bodyMat));
        // Deux filets biseautés reflètent la lumière aux raccords verre / cadre.
        const bevel = new THREE.MeshStandardMaterial({color:"#bcc0c7",metalness:.94,roughness:.18});
        const trim = new THREE.ExtrudeGeometry(outline(w-.032,h-.032,radius-.016), {
          depth:.009,bevelSize:.02,bevelThickness:.012,bevelSegments:2,curveSegments:12,
        });
        for (const sign of [-1,1]) {
          const edge = new THREE.Mesh(trim,bevel);
          edge.position.z=sign*(t/2-.022)-.0045;
          phone.add(edge);
        }
        const panel = (width: number, height: number, r: number, z: number, material: T.Material, x=0, y=0) => {
          const mesh = new THREE.Mesh(new THREE.ShapeGeometry(outline(width,height,r)), material);
          mesh.position.set(x,y,z);
          if (z < 0) mesh.rotation.y = Math.PI;
          phone.add(mesh);
          return mesh;
        };
        const rearGlass = panel(w-.1,h-.1,radius-.05,-t/2-.003,backMat);
        const vertices=rearGlass.geometry.attributes.position;
        const tint:number[]=[];
        for (let i=0; i<vertices.count; i++) {
          const value=.73+.34*vertices.getY(i)/h-.17*vertices.getX(i)/w;
          tint.push(value,value,value);
        }
        rearGlass.geometry.setAttribute("color",new THREE.Float32BufferAttribute(tint,3));
        panel(w-.08,h-.08,radius-.04,t/2+.002,dark);
        const bezel = se ? .36 : rugged ? .34 : apple && notch ? .28 : .18;
        const sw = w-2*bezel, sh = se ? h-3.1 : sony ? h-1.36 : h-2*bezel;
        const shape = outline(sw,sh,se ? .02 : radius-bezel);
        const canvas = document.createElement("canvas");
        canvas.width = 512; canvas.height = 1024;
        const g = canvas.getContext("2d")!;
        const hues = apple ? ["#091029","#5a70f7","#c7dcff","#38206f"] :
          pixel ? ["#072f3d","#217893","#aafde4","#176058"] :
          id.startsWith("nothing-") ? ["#060608","#85868d","#fff","#2c2d34"] :
          /^(xiaomi|redmi|poco)-/.test(id) ? ["#08172a","#2576cc","#e3fbff","#193c65"] :
          /^(oneplus|realme|oppo)-/.test(id) ? ["#2f1029","#dd683c","#ffe2a1","#63344f"] :
          ["#160f35","#9762dc","#ffd0c7","#3c2b85"];
        if (p.varyWallpaper) {
          const variant = wallpaperIndex(id);
          const backdrop = g.createLinearGradient(0, 0, 512, 1024);
          backdrop.addColorStop(0, hues[0]);
          backdrop.addColorStop(1, hues[3]);
          g.fillStyle = backdrop;
          g.fillRect(0, 0, 512, 1024);
          for (let layer = 0; layer < 4; layer++) {
            const y = 310 + layer * 180 + (variant % 4) * 24;
            const tilt = variant % 2 === 0 ? 1 : -1;
            const light = g.createLinearGradient(0, y - 100, 512, y + 100);
            light.addColorStop(0, hues[3]);
            light.addColorStop(.58, hues[1]);
            light.addColorStop(.82, hues[2]);
            light.addColorStop(1, hues[1]);
            g.fillStyle = light;
            g.globalAlpha = .52 + layer * .08;
            g.beginPath();
            if (variant < 4) {
              g.ellipse(256 + tilt * (170 - layer * 80), y, 350, 118, tilt * .55, 0, Math.PI * 2);
            } else if (variant < 8) {
              g.moveTo(-20, y);
              g.bezierCurveTo(100, y - tilt * 250, 300, y + tilt * 220, 540, y - 95);
              g.lineTo(540, y);
              g.bezierCurveTo(300, y + tilt * 240, 100, y - tilt * 145, -20, y + 95);
              g.closePath();
            } else {
              g.moveTo(-30, y + 120);
              g.lineTo(140 + 38 * (variant % 4), y - 134);
              g.lineTo(540, y + tilt * 35);
              g.lineTo(540, y + 180);
              g.closePath();
            }
            g.fill();
          }
          g.globalAlpha = 1;
        } else {
          g.fillStyle = hues[0]; g.fillRect(0,0,512,1024);
          for (let i=0;i<4;i++) {
            const x = i%2 ? 520 : -30, y = 110 + i*265;
            const grad = g.createRadialGradient(x,y,0,x,y,460);
            grad.addColorStop(0,hues[0]); grad.addColorStop(.65,hues[3]);
            grad.addColorStop(.92,hues[1]); grad.addColorStop(1,hues[2]);
            g.fillStyle=grad; g.beginPath(); g.arc(x,y,460,0,Math.PI*2); g.fill();
          }
        }
        const cover = hinged ? document.createElement("canvas") : null;
        if (cover) {
          cover.width=512;
          cover.height=Math.round(512*sh/sw);
          const c = cover.getContext("2d")!;
          c.drawImage(canvas,0,0,512,cover.height);
          c.fillStyle="#fff";
          c.textAlign="center";
          c.font="600 96px system-ui";
          c.fillText("12:30",256,flip ? cover.height*.65 : 218);
        }
        g.fillStyle="#fff"; g.textAlign="center"; g.font="600 108px system-ui";
        // Ne pas placer l’heure sur la charnière des écrans intérieurs déployés.
        if (!book) g.fillText("12:30",256*panes,232);
        if (!se) g.fillRect(180,996,152,6);
        const screenTex = new THREE.CanvasTexture(canvas);
        const coverTex = cover && new THREE.CanvasTexture(cover);
        if (coverTex) coverTex.colorSpace = THREE.SRGBColorSpace;
        screenTex.colorSpace = THREE.SRGBColorSpace;
        const screenGeo = new THREE.ShapeGeometry(shape, 12);
        // UV de la forme : ramenées sur [0,1].
        const uv = screenGeo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + sw / 2) / sw, (uv.getY(i) + sh / 2) / sh);
        const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
        screen.position.z = t / 2 + 0.004;
        phone.add(screen);

        // Même texture que la face avant, recadrée sans étirer le motif ni
        // reprendre l’heure ou la barre de gestes. Le verre reste visible sur le pourtour.
        const rearDisplay = (width: number, height: number, radius: number, z: number, x: number, y: number) => {
          panel(width, height, radius, z, rearPane(true), x, y);
          const edge = Math.min(width, height) * .035;
          const innerW = width - 2 * edge, innerH = height - 2 * edge;
          const display = panel(innerW, innerH, radius - edge, z - .003, screen.material, x, y);
          const coords = display.geometry.attributes.uv;
          const scale = Math.min(canvas.width / innerW, canvas.height * .66 / innerH);
          for (let i = 0; i < coords.count; i++) {
            coords.setXY(i, .5 + coords.getX(i) * scale / canvas.width, .405 + coords.getY(i) * scale / canvas.height);
          }
        };
        // Le volet mobile pivote sur le bord intérieur du verre. Le dos photo reste fixe.
        const rightPivot = new THREE.Group();
        if (hinged) {
          const second = phone.clone();
          // Le volet gauche se rabat sur le panneau central, puis le volet photo les recouvre.
          const center = triple ? phone.clone() : null;
          if (center) {
            assembly.add(center,rightPivot);
            rightPivot.add(phone);
            rightPivot.position.set(w/2,0,t+.04);
          }
          pivot.add(second);
          const dx = book ? w/2 : 0, dy = flip ? h/2 : 0;
          phone.position.set(dx,dy,triple ? -rightPivot.position.z : 0);
          pivot.position.z = t/2+.02;
          second.position.set(-dx,-dy,-pivot.position.z);
          const hinge = new THREE.Mesh(new THREE.CylinderGeometry(t*.49,t*.49,(flip?w:h)-.46,32),bodyMat);
          if (flip) hinge.rotation.z = Math.PI/2;
          assembly.add(hinge);
          if (triple) {
            pivot.position.x = hinge.position.x = -w/2;
            const rightHinge = hinge.clone();
            rightHinge.position.x = w/2;
            assembly.add(rightHinge);
          }
          // Une seule image continue sur l'écran intérieur, un autre cadrage sur le capot.
          const outer = screen.clone();
          outer.material = new THREE.MeshBasicMaterial({map:coverTex,toneMapped:false});
          outer.geometry = screenGeo.clone();
          outer.rotation.y = Math.PI;
          outer.position.z = -t/2-.012;
          if (book) {
            (center ?? second).add(outer);
            const dot = new THREE.Mesh(new THREE.CircleGeometry(.15,24),dark);
            dot.rotation.y = Math.PI;
            dot.position.set(0,h/2-.55,-t/2-.018);
            (center ?? second).add(dot);
          } else {
            const small = /-flip(3-5g|4)$/.test(id);
            outer.scale.set(small ? .46 : .97,small ? .31 : .95,1);
            if (small) outer.position.set(-w*.19,h*.25,-t/2-.012);
            phone.add(outer);
          }
          const otherScreen = second.children[phone.children.indexOf(screen)] as T.Mesh<T.ShapeGeometry>;
          otherScreen.geometry = screenGeo.clone();
          const middleScreen = center?.children[phone.children.indexOf(screen)] as T.Mesh<T.ShapeGeometry> | undefined;
          if (middleScreen) middleScreen.geometry = screenGeo.clone();
          const otherUV = otherScreen.geometry.attributes.uv;
          for (let i=0;i<uv.count;i++) {
            const u=uv.getX(i), v=uv.getY(i);
            uv.setXY(i,book ? (panes-1+u)/panes : u,flip ? (1+v)/2 : v);
            middleScreen?.geometry.attributes.uv.setXY(i,(1+u)/3,v);
            otherUV.setXY(i,book ? u/panes : u,flip ? v/2 : v);
          }
        }
        // Déplié, l'écran intérieur est d'un seul tenant : une dalle continue recouvre les deux moitiés
        // (coins arrondis seulement à l'extérieur, pas de bord ni de charnière au milieu), avec un pli à peine visible.
        let unfolded: T.Object3D | null = null;
        if (hinged) {
          const fw = book ? panes*w-2*bezel : sw, fh = flip ? 2*h-2*bezel : sh;
          const fullGeo = new THREE.ShapeGeometry(outline(fw,fh,radius-bezel), 16);
          const fuv = fullGeo.attributes.uv;
          for (let i = 0; i < fuv.count; i++) fuv.setXY(i, (fuv.getX(i) + fw / 2) / fw, (fuv.getY(i) + fh / 2) / fh);
          const full = new THREE.Mesh(fullGeo, screen.material);
          const crease = new THREE.Mesh(new THREE.PlaneGeometry(book ? .05 : fw, book ? fh : .05),
            new THREE.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.07}));
          crease.position.z = .001;
          const group = new THREE.Group();
          group.add(full, crease);
          group.position.z = t/2+.005;
          // Comble le creux laissé au milieu par les coins arrondis des deux moitiés : le cadre reste droit.
          const filler = new THREE.Mesh(slab(book ? radius*2.4 : w, book ? h : radius*2.4, t, .02), bodyMat);
          filler.position.z = -group.position.z;
          group.add(filler);
          if (triple) {
            crease.position.x = filler.position.x = -w/2;
            const rightCrease = crease.clone(), rightFill = filler.clone();
            rightCrease.position.x = rightFill.position.x = w/2;
            group.add(rightCrease,rightFill);
          }
          assembly.add(group);
          unfolded = group;
        }
        // Caméra avant : poinçon, îlot dynamique ou encoche en goutte.
        const frontMat = new THREE.MeshBasicMaterial({ color: "#000" });
        if (sony) {
          panel(.24,.24,.12,t/2+.01,new THREE.MeshBasicMaterial({color:"#22273a"}),-w*.24,h/2-.34);
          panel(1.7,.06,.03,t/2+.01,bodyMat,0,h/2-.17);
        } else if (se) {
          panel(.98,.98,.49,t/2+.01,bodyMat,0,-h/2+.79);
          panel(.87,.87,.435,t/2+.02,dark,0,-h/2+.79);
          panel(1.3,.09,.045,t/2+.01,bodyMat,0,h/2-.83);
        } else if (notch) {
          panel(w * (/12/.test(p.name) ? .48 : .36), .76, .23, t/2+.012,dark,0,sh/2-.18);
        } else if (p.layout.front === "pill" || (apple && !book)) {
          panel(2.06,.57,.285,t/2+.012,dark,0,sh/2-.48);
        } else if (p.layout.front === "drop") {
          const drop = new THREE.Mesh(new THREE.CircleGeometry(w * 0.045, 32, Math.PI, Math.PI), frontMat);
          drop.position.set(0, sh / 2, t / 2 + 0.008);
          phone.add(drop);
        } else {
          const punch = new THREE.Mesh(new THREE.CircleGeometry(Math.min(w, h) * 0.022, 24), frontMat);
          punch.position.set(book ? sw*.37 : 0, sh / 2 - .38, t / 2 + 0.006);
          phone.add(punch);
        }

        // Bloc photo au dos, selon la disposition de la gamme. Repère « vu de dos » (bx vers la droite vu de dos),
        // converti en repère de la face avant par x = -bx.
        const L = p.layout;
        const n = Math.max(1, Math.min(L.arrange === "column-plus" ? 5 : 4, p.lenses));
        const lensR = apple ? (se ? .35 : pro ? (/12/.test(p.name) ? .62 : .73) : .59) : L.island === "circle" ? Math.min(w * 0.095, 0.58) : L.island === "none" ? Math.min(w * 0.095, 0.56) : Math.min(w * 0.105, 0.6);
        const gap = lensR * 2.35;
        let offs: [number, number][] = [];
        const arrange = L.arrange === "triangle" && n < 3 ? "column" : L.arrange;
        const xiaomi15 = id === "xiaomi-15-ultra";
        if (xiaomi15) offs = [[1.38,1.04],[-1.78,-1.04],[.18,-1.04],[1.78,-1.04]];
        else if (id === "nothing-phone-3") offs = [[0,0],[1.68,1.66],[1.68,0]];
        else if (arrange === "column-plus" && n === 3) offs = [[0,gap/2],[0,-gap/2],[gap,gap/2]];
        else if (diagonal) offs = [[-.65,.65],[.65,-.65]];
        else if (arrange === "column") offs = Array.from({ length: n }, (_, i) => [0, ((n - 1) / 2 - i) * gap] as [number, number]);
        else if (arrange === "row") offs = Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * gap, 0] as [number, number]);
        else if (arrange === "grid") {
          const rows = Math.ceil(n / 2);
          offs = n === 1 ? [[0, 0]] : Array.from({ length: n }, (_, i) => [((i % 2) - 0.5) * gap, ((rows - 1) / 2 - Math.floor(i / 2)) * gap] as [number, number]);
          // 3 objectifs en carré : haut gauche, haut droite, bas droite ; le flash occupe la case en bas à gauche.
          if (n === 3) offs = [[-0.5 * gap, 0.5 * gap], [0.5 * gap, 0.5 * gap], [0.5 * gap, -0.5 * gap]];
        } else if (arrange === "triangle") {
          offs = ([[-0.45 * gap, 0.5 * gap], [-0.45 * gap, -0.5 * gap], [0.5 * gap, 0], [0.5 * gap, gap * 0.9]] as [number, number][]).slice(0, n);
        } else if (arrange === "ring") {
          const rr = n === 1 ? 0 : gap * (n <= 3 ? 0.62 : 0.72);
          offs = Array.from({ length: n }, (_, i) => {
            const a = Math.PI / 2 + (i * 2 * Math.PI) / n;
            return [Math.cos(a) * rr, Math.sin(a) * rr] as [number, number];
          });
        } else {
          const c = Math.min(n, 3);
          offs = Array.from({ length: c }, (_, i) => [0, ((c - 1) / 2 - i) * gap] as [number, number]);
          for (let i = 3; i < n; i++) offs.push([gap * 0.95, ((c - 1) / 2 - (i - 3) - 0.5) * gap]);
        }
        const xs = offs.map((o) => o[0]), ys = offs.map((o) => o[1]);
        const ext = { x: Math.max(...xs) - Math.min(...xs), y: Math.max(...ys) - Math.min(...ys), cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2 };
        offs = offs.map(([x, y]) => [x - ext.cx, y - ext.cy] as [number, number]);
        const pad = lensR * 1.35;
        let iw = ext.x + pad * 2, ih = ext.y + pad * 2;
        // Galaxy A33/A53 : îlot rectangulaire vertical (3 objectifs en colonne, un 4e et le flash à côté).
        const plusIsland = L.island === "square" && arrange === "column-plus" && offs.length === 4;
        if (L.island === "square" && arrange === "column-plus") { iw = ext.x + pad * 2.5; ih = ext.y + pad * 2.1; }
        else if (L.island === "square") iw = ih = Math.max(iw, ih);
        if (L.island === "circle") iw = ih = L.position === "tc" ? w*(xiaomi15 ? .805 : /ultra|vivo/.test(id) ? .76 : .61) : Math.max(ext.x, ext.y) + pad * 2.6;
        const margin = w * 0.06;
        // Plateau Apple : bord à bord ; bandeau Pixel (îlot sombre) : en retrait des bords et un peu plus bas.
        const barW = pixel && /Pixel [678]/.test(p.name) ? w : L.dark ? w * 0.86 : w - 0.18;
        const islandCx = L.island === "bar" || L.position === "tc" ? 0 : -w / 2 + iw / 2 + margin;
        const islandCy = L.island === "circle" ? h / 2 - ih / 2 - h * 0.05 : L.island === "bar" && L.dark ? h / 2 - ih / 2 - h * 0.07 : h / 2 - ih / 2 - margin * (L.island === "bar" ? 0.5 : 1);
        // Colonne dans un îlot carré : objectifs à gauche (vu de dos), place laissée au flash à droite.
        const groupCx = pixel && L.island==="bar" ? -.48 : L.island === "bar" && L.position === "tl" ? -barW / 2 + iw / 2 + margin * 0.6
          : L.island === "square" && arrange === "column" ? islandCx - (iw - (ext.x + pad * 2)) / 2 : islandCx;
        const islandMat = new THREE.MeshPhysicalMaterial({ color: "#2a2b30", metalness: 0.24, roughness: 0.46, clearcoat: .12, envMapIntensity: .65 });
        // Plateau « bar » : même teinte que le dos, légèrement contrastée pour rester visible (éclaircie si le dos est sombre).
        const tintBar = (hex: string) => {
          const c = new THREE.Color(hex);
          const lum = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
          islandMat.color.copy(lum < 0.15 ? c.lerp(new THREE.Color("#ffffff"), 0.022) : c.multiplyScalar(0.88));
        };
        const tintIsland = !L.dark && L.island !== "none";
        if (tintIsland) tintBar(hex);
        if (L.dark) {
          islandMat.color.set("#0c0d12");
          islandMat.envMapIntensity = .24;
        }
        const circular = L.island === "circle";
        const plateDepth = xiaomi15 ? .42 : circular ? .24 : .14;
        const plateZ = -t/2 - plateDepth + .01;
        if (!design && L.island !== "none") {
          const bw = L.island === "bar" ? barW : iw;
          const geo = L.island === "circle"
            ? new THREE.CylinderGeometry(iw / 2, iw / 2, plateDepth, 96)
            : slab(bw, ih, 0.14, Math.min(bw, ih) * (L.island.startsWith("pill") || (L.island === "bar" && L.dark) ? 0.49 : 0.26));
          const island = new THREE.Mesh(geo, islandMat);
          if (L.island === "circle") island.rotation.x = Math.PI / 2;
          island.position.set(-islandCx, islandCy, plateZ + plateDepth/2);
          phone.add(island);
          if (circular) {
            // Le cerclage dépasse légèrement du verre et reste visible de profil.
            const rim = new THREE.MeshStandardMaterial({color:"#b4ada1",metalness:.86,roughness:.27});
            for (const z of [plateZ, -t/2-.035]) {
              const edge = new THREE.Mesh(new THREE.TorusGeometry(iw/2-.015,.047,8,96),rim);
              edge.position.set(-islandCx,islandCy,z);
              phone.add(edge);
            }
            if (L.dark) {
              const cover = new THREE.MeshStandardMaterial({
                color:"#0c101b", roughness:.32, metalness:.45, envMap:lighting.texture, envMapIntensity:.045,
              });
              panel(iw-.12,iw-.12,iw/2,plateZ-.005,cover,-islandCx,islandCy);
              const inner = new THREE.Mesh(new THREE.RingGeometry(iw/2-.16,iw/2-.125,96),new THREE.MeshBasicMaterial({color:"#343943"}));
              inner.rotation.y = Math.PI;
              inner.position.set(-islandCx,islandCy,plateZ-.01);
              phone.add(inner);
            }
          }
        }
        // Une seule texture d'optique pour tous les objectifs, y compris les petites lentilles.
        const optic = document.createElement("canvas");
        optic.width=optic.height=128;
        const ctx = optic.getContext("2d")!;
        const coating = ctx.createRadialGradient(64,64,0,64,64,64);
        for (const [stop,tone] of [[0,"#050911"],[.28,"#02050a"],[.34,"#254157"],[.39,"#0a1221"],[.53,"#122132"],[.62,"#060910"],[.81,"#0d131e"],[.87,"#303544"],[.92,"#070b10"],[1,"#010206"]] as const)
          coating.addColorStop(stop,tone);
        ctx.fillStyle=coating;
        ctx.fillRect(0,0,128,128);
        for (const [x,y,r,tone] of [[43,38,26,"#8acaffae"],[84,82,17,"#477ac37a"],[50,48,7,"#defaffef"]] as const) {
          const light=ctx.createRadialGradient(x,y,0,x,y,r);
          light.addColorStop(0,tone);
          light.addColorStop(1,"transparent");
          ctx.fillStyle=light;
          ctx.fillRect(0,0,128,128);
        }
        const lensTex = new THREE.CanvasTexture(optic);
        lensTex.colorSpace=THREE.SRGBColorSpace;
        const lensMat = new THREE.MeshBasicMaterial({map:lensTex,toneMapped:false});
        // Verre bombé transparent au-dessus du diaphragme, reflets mobiles en rotation.
        const glassCoating = new THREE.MeshPhysicalMaterial({
          color:"#345176",transparent:true,opacity:.105,depthWrite:false,
          roughness:.09,metalness:.42,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.35,
        });
        const domeGeometry = new THREE.SphereGeometry(1,32,12,0,Math.PI*2,0,Math.PI/2);
        const glaze = (x:number,y:number,z:number,r:number) => {
          const dome = new THREE.Mesh(domeGeometry,glassCoating);
          dome.rotation.x=-Math.PI/2;
          dome.scale.set(r,.025,r);
          dome.position.set(x,y,z);
          phone.add(dome);
        };
        const zBase = L.island === "none" ? -t / 2 - .015 : plateZ;
        if (design) {
          const unit = w / 100;
          const rear = -t / 2;
          const px = (x: number) => w / 2 - x * unit;
          const py = (y: number) => h / 2 - y * unit;
          const mount = rear - (design.plate ? .13 : design.flip ? .025 : .006);
          if (design.plate) {
            const [x,y,width,height] = design.plate;
            const base = new THREE.Mesh(slab(width*unit,height*unit,.14,(design.rounding??width*.49)*unit),plateMat);
            base.position.set(px(x+width/2),py(y+height/2),mount+.07);
            phone.add(base);
            if (design.graphite) {
              const polished = new THREE.MeshPhysicalMaterial({
                color:"#23252d",metalness:.12,roughness:.49,clearcoat:.025,specularIntensity:.1,envMapIntensity:.13,
              });
              panel(width*unit-.085,height*unit-.085,Math.max(.02,(design.rounding??width*.49)*unit-.043),mount-.008,polished,base.position.x,base.position.y);
            }
          }
          for (const window of [design.inset,design.second]) {
            if (!window) continue;
            const [x,y,width,height] = window;
            panel(width*unit,height*unit,Math.min(width,height)*unit/2,mount-.012,rearPane(),px(x+width/2),py(y+height/2));
          }
          if (design.lowerPanel) panel(88*unit,h-72*unit,11*unit,rear-.009,plateMat,0,-30*unit);
          if (design.innerRing) panel(42*unit,42*unit,21*unit,mount-.015,plateMat,0,py(48));
          if (design.rearScreen) rearDisplay(52*unit,61*unit,10*unit,mount-.015,px(67),py(39.5));
          const metal = new THREE.MeshStandardMaterial({color:"#41434b",metalness:.85,roughness:.27});
          const rim = new THREE.MeshStandardMaterial({color:"#b1b5bc",metalness:.86,roughness:.2});
          const disc = (x:number,y:number,r:number,z:number,material:T.Material) => {
            const face = new THREE.Mesh(new THREE.CircleGeometry(r,64),material);
            face.rotation.y = Math.PI;
            face.position.set(px(x),py(y),z);
            phone.add(face);
          };
          for (const [x,y,size] of design.optics) {
            const r = size*unit, depth = design.inset ? .034 : design.graphite ? .065 : size < 8 ? .105 : .18;
            const barrel = new THREE.Mesh(new THREE.CylinderGeometry(r,r,depth+.02,64),metal);
            barrel.rotation.x = Math.PI/2;
            barrel.position.set(px(x),py(y),mount-depth/2+.01);
            phone.add(barrel);
            const lip = new THREE.Mesh(new THREE.TorusGeometry(r*.935,r*.06,12,80),rim);
            lip.position.set(px(x),py(y),mount-depth);
            phone.add(lip);
            disc(x,y,r*.88,mount-depth-.002,dark);
            disc(x,y,r*.76,mount-depth-.006,lensMat);
            glaze(px(x),py(y),mount-depth-.007,r*.8);
          }
          if (design.laser) {
            const [x,y,r] = design.laser;
            disc(x,y,r*unit,mount-.008,metal);
            disc(x,y,r*unit*.89,mount-.012,dark);
            disc(x,y,r*unit*.24,mount-.016,lensMat);
          }
          const [x,y,outer] = design.flash;
          const r = design.halo ? 3.7 : outer;
          const onPlate = design.plate && x >= design.plate[0] && x <= design.plate[0]+design.plate[2]
            && y >= design.plate[1] && y <= design.plate[1]+design.plate[3];
          const z = onPlate ? mount-.018 : rear-(design.flip ? .026 : .008);
          if (design.halo) {
            disc(x,y,outer*unit,z,rim);
            disc(x,y,outer*unit*.93,z-.003,dark);
          }
          disc(x,y,r*unit,z-.006,rim);
          disc(x,y,r*unit*.85,z-.01,new THREE.MeshBasicMaterial({color:"#fff3d4",toneMapped:false}));
          disc(x,y,r*unit*.52,z-.014,new THREE.MeshBasicMaterial({color:"#ffdc93",toneMapped:false}));
          islandMat.dispose();
        } else {
          if (pixel) panel(ext.x+2.35*lensR,2.32*lensR,1.16*lensR,-t/2-.135,rearPane(),-groupCx,islandCy);
          const ringMat = new THREE.MeshPhysicalMaterial({ color: rugged ? "#fa501b" : "#9a9ca2", metalness: rugged ? .28 : 1, roughness: 0.25 });
          const inset = circular && L.dark;
          const rise = inset ? .018 : .16;
          for (const [ox, oy] of offs) {
            const bx = groupCx + ox, by = islandCy + oy;
            const r = xiaomi15 ? lensR*(oy>0 ? 1.21 : Math.abs(ox)<.5 ? 1.17 : .88) : ultra && ox > 0 ? lensR*.65 : plusIsland && ox > 0 ? lensR*.6 : lensR;
            const ring = new THREE.Mesh(new THREE.CylinderGeometry(r,r,rise,48), pixel || inset ? dark : ringMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(-bx, by, zBase - rise/2);
            const glass = new THREE.Mesh(new THREE.CircleGeometry(r * 0.91, 40), lensMat);
            glass.rotation.y = Math.PI;
            glass.position.set(-bx, by, zBase - rise - .005);
            phone.add(ring, glass);
            glaze(-bx,by,zBase-rise-.006,r*.9);
            if (xiaomi15 && oy>0) {
              const prism = new THREE.MeshBasicMaterial({color:"#101a29"});
              panel(r*1.35,r*1.04,.12,zBase-.03,prism,-bx,by);
              const window = panel(r*1.17,r*.88,.09,zBase-.035,lensMat,-bx,by);
              const coords=window.geometry.attributes.uv;
              for(let i=0;i<coords.count;i++) coords.setXY(i,.5+coords.getX(i)/(1.17*r),.5+coords.getY(i)/(.88*r));
            }
          }
          const flash = new THREE.Mesh(new THREE.CircleGeometry(lensR * 0.28, 20), new THREE.MeshBasicMaterial({ color: "#f3efe2" }));
          flash.rotation.y = Math.PI;
          const flashInGrid = arrange === "grid" && n === 3;
          // Galaxy A33/A53 : petit objectif à droite, flash juste en dessous.
          const side4 = plusIsland ? offs[3] : null;
          if (side4) flash.scale.setScalar(1.35);
          const fx = side4 ? groupCx + side4[0] : apple && (pro || diagonal) ? (L.island === "bar" ? barW/2-.6 : groupCx+.8) : ultra ? groupCx+ext.x/2 : L.island === "bar" ? barW / 2 - w * 0.1 : L.island === "circle" ? islandCx + iw * 0.3 : flashInGrid ? groupCx - 0.5 * gap : groupCx + ext.x / 2 + lensR * 1.9;
          const fy = side4 ? islandCy + side4[1] - gap * .78 : apple && (pro || diagonal) ? islandCy+ih/2-.48 : ultra ? islandCy-.4 : L.island === "bar" ? islandCy : L.island === "circle" ? islandCy - iw * 0.3 : flashInGrid ? islandCy - 0.5 * gap : islandCy + ext.y / 2;
          // Flash posé sur l'îlot s'il tombe dans ses limites (sinon il serait caché dessous), sinon sur la coque.
          const onIsland = L.island === "bar" || L.island === "circle" || (L.island !== "none" && Math.abs(fx - islandCx) < iw / 2 && Math.abs(fy - islandCy) < ih / 2);
          if (xiaomi15) {
            const y = islandCy+ih*.395;
            panel(.75,.35,.175,plateZ-.016,new THREE.MeshBasicMaterial({color:"#555149"}),0,y);
            panel(.63,.245,.122,plateZ-.024,flash.material,0,y);
            panel(.23,.215,.105,plateZ-.03,new THREE.MeshBasicMaterial({color:"#ffd896"}),.185,y);
            flash.geometry.dispose();
          } else {
            flash.position.set(-fx, fy, (onIsland ? plateZ : -t/2) - .018);
            phone.add(flash);
          }
          if (apple && pro) panel(.55,.55,.275,zBase-.012,dark,-fx,islandCy-ih/2+.48);
          if (ultra) panel(.58,.58,.29,zBase-.015,dark,-fx,islandCy+gap*1.25);
        }
        if (rugged) {
          const grip = new THREE.MeshStandardMaterial({color:"#22252a",roughness:.82});
          for (let i=0;i<4;i++) {
            const y = h*(.19-i*.175);
            panel(w*.87,h*.155,.19,-t/2-.012,grip,0,y);
            for(let j=-9;j<=9;j++) {
              const rib = panel(.065,h*.155,.03,-t/2-.018,dark,j*w*.037,y);
              rib.rotation.z = .49;
            }
          }
          const action = new THREE.Mesh(new RoundedBoxGeometry(.13,1.65,t*.45,3,.05),new THREE.MeshBasicMaterial({ color: "#e35231" }));
          action.position.set(-w/2-.04,h*.13,0);
          phone.add(action);
        }
        if (id.startsWith("nothing-phone-")) {
          const trace = new THREE.MeshBasicMaterial({color:"#bec7d7"});
          const coil = new THREE.Mesh(new THREE.RingGeometry(w*.29,w*.305,64,1,.24,5.72),trace);
          coil.position.set(0,-h*.055,-t/2-.014);
          coil.rotation.y = Math.PI;
          phone.add(coil);
          if (id === "nothing-phone-3" || id === "nothing-phone-4a-pro") {
            const z = id.endsWith("pro") ? -.15 : -.02;
            const dotY=h/2-w*(id.endsWith("pro")?.33:.22);
            panel(1.76,1.76,.88,-t/2+z,rearPane(true),-w*.28,dotY);
            for(let i=-2;i<=2;i++) panel(.09,.09,.045,-t/2+z-.01,trace,-w*.28+i*.16,dotY);
          }
        }
        if (id.startsWith("xiaomi-18-pro") && !design) {
          rearDisplay(w*.38,ih-.34,.48,zBase-.025,-w*.2,islandCy);
        }

        tintPanes(hex);

        // Boutons latéraux.
        const keys = apple ? [[1,.14,1.65],[-1,.19,1.04],[-1,.095,1.04],[-1,.29,.62]] :
          pixel ? [[1,.22,1],[1,.06,2.1]] : [[1,.2,2.15],[1,.045,1.12]];
        for (const [side,y,len] of keys) {
          const key = new THREE.Mesh(new RoundedBoxGeometry(.11,len,t*.4,3,.05),bodyMat);
          key.position.set(side*(w/2+.035),h*y,0);
          phone.add(key);
        }
        const port = new THREE.Mesh(new RoundedBoxGeometry(.92,.04,.27,2,.02),dark);
        port.position.y = -h/2;
        if (!flip) phone.add(port);
        scene.add(assembly);

        const camera = new THREE.PerspectiveCamera(30, W() / H());
        let folded = 0, animation = 0;
        draw.current = () => {
          assembly.rotation.y = angle.current + (triple ? Math.PI*folded : 0);
          if (triple) {
            pivot.rotation.y = Math.PI*Math.min(1,2*folded);
            rightPivot.rotation.y = -Math.PI*Math.max(0,2*folded-1);
            if (unfolded) unfolded.visible = folded < .002;
          } else if (hinged) {
            pivot.rotation.set(flip ? -folded*Math.PI : 0, book ? folded*Math.PI : 0, 0);
            const shift = (1-Math.cos(folded*Math.PI))/2;
            const dx = book ? w/2 : 0, dy = flip ? h/2 : 0;
            phone.position.set(dx*(1-shift),dy*(1-shift),0);
            pivot.position.set(-dx*shift,-dy*shift,t/2+.02);
            if (unfolded) unfolded.visible = folded < .002;
          }
          const viewH = flip ? h*(2-folded) : h;
          const viewW = triple ? w*(3-2*Math.max(0,2*folded-1)) : book ? w*(2-folded) : w;
          camera.position.z = Math.max(viewH,viewW/camera.aspect)*2.32 + (hinged ? Math.sin(folded*Math.PI)*4 + folded : 0);
          // Le verre et le cadre noir sont séparés de 0,002 unité. Resserrer
          // la plage de profondeur évite leur scintillement pendant la rotation.
          // Garder de la marge pour la charnière et le bloc photo.
          const near = camera.position.z * 0.4;
          if (camera.near !== near) {
            camera.near = near;
            camera.far = camera.position.z * 1.6;
            camera.updateProjectionMatrix();
          }
          renderer.render(scene,camera);
        };
        foldTo.current = close => {
          cancelAnimationFrame(animation);
          const from = folded, to = Number(close), start = performance.now();
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const animate = (now: number) => {
            const u = reduce ? 1 : Math.max(0, Math.min(1, (now-start)/650));
            folded = from+(to-from)*u*u*(3-2*u);
            draw.current();
            if (u<1) animation = requestAnimationFrame(animate);
          };
          animate(start);
        };
        setColor.current = (hex: string) => {
          bodyMat.color.set(hex);
          finishGlass(hex);
          tintPanes(hex);
          if (tintIsland) tintBar(hex);
          draw.current();
        };
        const resize = () => {
          if (!W() || !H()) return;
          renderer.setSize(W(), H());
          camera.aspect = W()/H();
          camera.updateProjectionMatrix();
          draw.current();
          setState("pret");
        };
        // La première notification peut répéter le rendu initial.
        let lastWidth = W(), lastHeight = H();
        const ro = new ResizeObserver(() => {
          if (lastWidth === W() && lastHeight === H()) return;
          lastWidth = W(); lastHeight = H();
          resize();
        });
        const lost = () => setState("erreur");
        cleanup = () => {
          cancelAnimationFrame(animation);
          foldTo.current = () => {};
          draw.current = () => {};
          setColor.current = () => {};
          ro.disconnect();
          renderer.domElement.removeEventListener("webglcontextlost",lost);
          lighting.dispose();
          scene.traverse((o) => {
            const m = o as T.Mesh;
            if (m.geometry) m.geometry.dispose();
            const mat = m.material as T.Material | T.Material[] | undefined;
            if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
          });
          if (!design?.plate && !design?.lowerPanel && !design?.innerRing) plateMat.dispose();
          lensTex.dispose(); coverTex?.dispose(); screenTex.dispose(); renderer.dispose(); renderer.domElement.remove();
        };
        renderer.domElement.addEventListener("webglcontextlost",lost);
        ro.observe(el);
        resize();
      } catch {
        if (!disposed) setState("erreur");
      }
    })();
    return () => { disposed = true; cleanup(); };
  }, [load]); // eslint-disable-line react-hooks/exhaustive-deps -- galerie remontée par modèle
  useEffect(() => {
    if (state === "erreur") p.onFail();
  }, [state, p]);

  const rotate = (value: number) => {
    angle.current = value;
    if (!p.active) p.onActive(true);
    draw.current();
  };

  const pick = (i: number) => { setColorState(i); setColor.current(swatches[i].hex); };
  const dims = `${p.heightMm.toLocaleString("fr-FR")} × ${p.widthMm.toLocaleString("fr-FR")} × ${p.thicknessMm.toLocaleString("fr-FR")} mm`;

  return (
    <div>
      <div className="relative select-none cursor-grab active:cursor-grabbing touch-pan-y overflow-hidden cut"
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          const initial = p.photoView === "dos" ? Math.PI : p.photoView === "profil" ? Math.PI/2 : 0;
          gesture.current = { id:e.pointerId,x:e.clientX,y:e.clientY,start:p.active ? angle.current : initial, turning:false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          const dx = e.clientX-g.x, dy = e.clientY-g.y;
          // Choisir l'axe une seule fois. Une inversion repasse par dx = 0.
          if (!g.turning) {
            if (Math.abs(dx)<5 && Math.abs(dy)<5) return;
            if (Math.abs(dy)>Math.abs(dx)) { gesture.current=null; return; }
            g.turning = true;
          }
          rotate(g.start + dx * Math.PI * 1.65 / e.currentTarget.clientWidth);
        }}
        onPointerUp={e => {
          const g = gesture.current;
          if (g?.id !== e.pointerId) return;
          gesture.current=null;
          // Un simple toucher affiche la maquette, telle quelle : pas de retour automatique à la photo.
          if (!g.turning && !p.active && Math.abs(e.clientX-g.x)<12 && Math.abs(e.clientY-g.y)<12) p.onActive(true);
        }}
        onLostPointerCapture={e => { if (gesture.current?.id === e.pointerId) gesture.current=null; }}
        onPointerCancel={e => { if (gesture.current?.id === e.pointerId) gesture.current=null; }}>
        <div className={`transition-opacity duration-75 ${p.active && state==="pret" ? "opacity-0" : ""}`}>{p.children}</div>
        {load && <div ref={host} role="img" aria-hidden={!p.active || undefined} aria-label={elide(`Maquette 3D du ${p.name}`)}
          className={`absolute inset-0 phone-studio transition-opacity duration-75 ${p.active && state==="pret" ? "" : "opacity-0 pointer-events-none"}`} />}
        <span className="pointer-events-none absolute bottom-2 right-3 rounded-full bg-black/70 text-white text-xs px-3 py-1">
          {p.active ? state==="pret" ? "Maquette 3D" : "Chargement 3D…" : "↔ Touche ou glisse pour la 3D"}
        </span>
      </div>
      <div className="mt-3 grid grid-flow-col auto-cols-fr gap-1 [&>button]:px-1" role="group" aria-label="Vue du téléphone">
        {p.active && <button type="button" className="btn btn-ghost min-h-[44px] text-sm" onClick={()=>{
          // La scène préchargée conserve son angle et sa charnière entre deux visites.
          p.onActive(false);
        }}>{p.photoView === undefined ? "Aperçu" : "Photo"}</button>}
        {(["Face","Dos","Profil"] as const).map((view,i) => (
          <button key={view} type="button" onClick={()=>rotate([0,Math.PI,Math.PI/2][i])}
            className="btn btn-ghost min-h-[44px] text-sm">{view}</button>
        ))}
      </div>
      {p.active && state==="pret" && <>
        {hinged && <button type="button" className="btn btn-ghost w-full mt-2 min-h-[44px]" onClick={()=>{
          setClosed(!closed);
          foldTo.current(!closed);
        }}>{closed ? "Déplier le téléphone" : "Plier le téléphone"}</button>}
        <div className="mt-2 flex flex-wrap items-center gap-2" role="group" aria-label="Coloris">
          {swatches.map((s,i)=>(
            <button key={s.name} type="button" aria-pressed={i===color} onClick={()=>pick(i)}
              className={`flex items-center gap-2 px-3 min-h-[44px] border rounded-full text-xs font-semibold ${i===color ? "border-red" : "border-line"}`}>
              <span aria-hidden className="w-5 h-5 rounded-full border border-text/25" style={{background:s.hex}}/>{s.name}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted mt-2">
          {p.approximate ? "Proportions indicatives" : p.shape.source ? <a href={p.shape.source} target="_blank" rel="noopener noreferrer" className="underline">{dims}</a> : dims}
          {hinged && " (ouvert)"}{" · "}{p.shape.supported ? "Maquette simplifiée" : "Illustration 3D générique, bloc photo indicatif"}, détails et teintes {p.officialColors ? "approximatifs" : "indicatifs"}.
        </p>
      </>}
    </div>
  );
}
