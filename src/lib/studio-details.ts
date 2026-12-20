import { studioFinishes } from "./studio-finishes";
import { appleFinishes } from "./apple-finishes";
import type { Studio, Disc } from "./galaxy-studio";

// Positions estimées à partir des vues de dos, en % de la largeur.
// Un disque de décor ne représente pas un objectif dans les fiches techniques.
type Module = Pick<Studio,"optics"|"flash"> & Partial<Studio>;
export const details: Partial<Record<string,Module>> = {};
function models(brand:string, names:string, module:Module) {
  for (const name of names.split(" ")) details[brand+"-"+name]=module;
}
// La taille physique des objectifs varie moins que la largeur du téléphone.
// Ramener les coordonnées au format de chaque boîtier, sans étirer les cercles.
function apple(ids:string,m:Module) {
  for (const model of ids.split(" ")) {
    const id = "apple-iphone-"+model;
    const finish = Object.values(appleFinishes(id)!)[0];
    const scale = model.endsWith("-mini") ? 1.10 : /-(plus|pro-max)$/.test(model) ? .925 : 1;
    const wide = m.plate?.[2] === 90;
    const disc = ([x,y,r]:Disc):Disc => [wide && x>50 ? 100-(100-x)*scale : x*scale,y*scale,r*scale];
    const p = m.plate;
    details[id] = {...m,finish, optics:m.optics.map(disc), flash:disc(m.flash),
      laser:m.laser && disc(m.laser), rounding:m.rounding && m.rounding*scale,
      plate:p && [wide ? p[0] : p[0]*scale,p[1]*scale,wide ? 90 : p[2]*scale,p[3]*scale]};
  }
}
const pro=(x:number,r:number,wide=false):Module=>({
  plate:[5,5,wide?90:x+8,2*x-23],rounding:11,
  optics:[[17,17,r],[17,2*x-30,r],[x,x-6.5,r]],flash:[wide?84:x,12,3.8],
  laser:[wide?84:x,2*x-26,4.2],corner:14,accent:"#a3806e",
});
apple("12-pro 12-pro-max",{plate:[5,5,42,45],rounding:10,
  optics:[[16,17,8],[16,38,8],[34,27.5,8]],flash:[34,13,3],laser:[34,42,3.5]});
apple("13-pro 13-pro-max",{...pro(37,9.3)});
apple("14-pro 14-pro-max",{...pro(39,10.6)});
apple("15-pro 15-pro-max 16-pro 16-pro-max",pro(39,10.6));
apple("17-pro 17-pro-max",{...pro(39,10.6,true),accent:"#d65324",lowerPanel:true});
apple("18-pro 18-pro-max",{...pro(39,10.6,true),accent:"#89434d",lowerPanel:true});
apple("12 12-mini",{plate:[6,6,36,39],rounding:9,optics:[[16,16,7.8],[16,35,7.8]],flash:[34,26,3.5]});
apple("13 13-mini",{plate:[5,5,39,39],rounding:10,optics:[[16,16,8.7],[33,33,8.7]],flash:[33,15,3.4]});
apple("14 14-plus",{plate:[5,5,41,41],rounding:10,optics:[[16.5,16.5,9],[35,35,9]],flash:[35,15,3.6]});
apple("15 15-plus",{plate:[5,5,43,43],rounding:11,optics:[[17,17,9.6],[36,36,9.6]],flash:[36,16,3.6]});
apple("17",{corner:17,plate:[5,5,25,48],rounding:12.5,optics:[[17.5,17.5,10.4],[17.5,40.5,10.4]],flash:[42,29,3.4]});
apple("16 16-plus",{plate:[6,6,23,45],rounding:11.5,optics:[[17.5,17.5,9.4],[17.5,39.5,9.4]],flash:[40,28.5,3.3]});
apple("16e 17e",{optics:[[18,18,9.9]],flash:[39,18,3.4],notch:true});
apple("17-air",{corner:17,plate:[4,4,92,34],rounding:14,optics:[[20,21,9.7]],flash:[83,21,3.4]});
apple("duo",{plate:[5,6,90,27],rounding:12,optics:[[18,19.5,10],[41,19.5,10]],flash:[84,19,3.2]});

const pixel=(ids:string,m:Module)=>models("google-pixel",ids,m);
pixel("6a",{plate:[0,20,100,28],rounding:1,graphite:true,optics:[[19,34,6.8],[38,34,6.8]],flash:[82,34,3.6]});
pixel("7 7a 8 8a",{plate:[0,19,100,30],rounding:1,inset:[6,23,44,22],optics:[[18,34,7.7],[38,34,7.7]],flash:[78,34,3.9]});
pixel("7-pro",{plate:[0,19,100,31],rounding:1,inset:[6,23,42,23],optics:[[18,34.5,8],[37,34.5,8],[63,34.5,10.6]],flash:[85,34.5,3.8]});
pixel("9a 10a",{plate:[9,17,43,23],rounding:11.5,graphite:true,optics:[[20,28.5,7.2],[41,28.5,7.2]],flash:[64,28.5,3.7],finish:"#a0addb"});
pixel("9",{plate:[5,18,90,32],rounding:16,inset:[10,22,51,24],optics:[[23,34,8.4],[47,34,8.4]],flash:[79,34,4],finish:"#d4e4cc"});
pixel("9-pro 9-pro-xl 10-pro 10-pro-xl 10",{plate:[5,18,90,32],rounding:16,inset:[9,22,65,24],
  optics:[[21,34,8.6],[41,34,8.6],[62,34,8.6]],flash:[83,30,3.6],laser:[83,39,2.9],finish:"#939caf"});
pixel("11",{plate:[6,18,88,31],rounding:15,graphite:true,optics:[[20,33.5,8],[41,33.5,8],[62,33.5,8]],flash:[83,33.5,3],finish:"#b3b0d0"});
pixel("9-pro-fold 10-pro-fold",{plate:[6,6,60,54],rounding:13,inset:[10,11,40,18],second:[10,33,40,18],
  optics:[[20,20,6.7],[40,20,6.7],[22,42,7.5]],flash:[57,20,3.6],corner:9});

const galaxy=(ids:string,m:Module)=>models("samsung-galaxy",ids,m);
const column:Disc[]=[[18,18,9],[18,40,9],[18,62,9]];
galaxy("a13-5g a24 a14 a15 a16-5g a25-5g a54-5g a55-5g s23 s23-plus s23-fe s24 s24-plus s24-fe",{optics:column,flash:[37,28,3.2]});
galaxy("a17 a17-5g a18 a27-5g a37-5g a57-5g",{plate:[6,6,23,64],rounding:11.5,graphite:true,
  optics:[[17.5,18,8.5],[17.5,38,8.5],[17.5,58,8.5]],flash:[38,28,3.1]});
galaxy("s26 s26-plus",{plate:[6,6,24,68],rounding:12,optics:column,flash:[39,27,3.1]});
galaxy("s26-fe",{plate:[6,6,24,68],rounding:12,optics:column,flash:[39,27,3.1]});
galaxy("s26-ultra",{plate:[5,5,26,72],rounding:13,optics:[[18,18,10],[18,41,10],[18,64,10],[40,41,6.6]],laser:[40,18,6.6],flash:[40,29.5,3.1],corner:8});
galaxy("s22-ultra s24-ultra",{optics:[[18,18,9.5],[18,41,9.5],[18,64,9.5],[39,41,6.5]],laser:[39,18,6.5],flash:[39,29.5,3],corner:3.8});
galaxy("s22 s21-fe-5g",{plate:[0,0,29,76],rounding:9,optics:[[15,16,8.5],[15,38,8.5],[15,60,8.5]],flash:[39,17,3]});
galaxy("z-fold-special-edition z-trifold z-fold5 z-fold6 z-fold7 z-fold8-ultra",{plate:[6,6,25,72],rounding:12.5,
  optics:[[18.5,19,10],[18.5,42,10],[18.5,65,10]],flash:[39,20,3],corner:6});
galaxy("z-fold8",{plate:[6,6,26,61],rounding:13,optics:[[19,19,10],[19,42,10]],flash:[19,58,3],corner:6});
galaxy("z-flip5 z-flip6 z-flip7-fe z-flip8",{optics:[[13,14,7.6],[32,14,7.6]],flash:[48,14,2.6],corner:8});

const oppo=(ids:string,m:Module)=>models("oppo",ids,m);
const twin:Disc[]=[[17,18,10.5],[17,42,10.5]];
oppo("reno16 reno16-f reno16-fs reno16-pro",{plate:[5,6,54,49],rounding:12,optics:[...twin,[43,18,7.4]],flash:[43,40,6.8],finish:"#dce3f5"});
oppo("reno15-f reno15-fs",{plate:[5,6,52,49],rounding:13,optics:[...twin,[42,31,7.8]],flash:[42,15,4.7],finish:"#b4cff3"});
oppo("reno15",{plate:[5,6,55,49],rounding:12,optics:[[18,18,10.3],[18,42,10.3],[43,30,9]],flash:[43,15,4.3],finish:"#dad9e7"});
oppo("reno13-fs-5g",{plate:[5,6,43,48],rounding:9,optics:[...twin,[38,17,5]],flash:[38,29,3.8],finish:"#c8b3dc"});
oppo("a6k",{plate:[6,6,24,49],rounding:11,optics:twin,flash:[39,16,3.8],finish:"#bfcee2"});
oppo("a6-5g",{plate:[5,6,47,49],rounding:9,optics:twin,flash:[39,17,4.2],finish:"#dec0a2"});
oppo("a6-pro-5g",{plate:[5,6,49,49],rounding:10,optics:[...twin,[40,18,6]],flash:[40,42,4.4],finish:"#324c71"});
oppo("find-x9 find-x9-pro",{plate:[5,6,59,61],rounding:15,optics:[[21,22,11.8],[21,50,11.8],[47,26,7.7]],inset:[39,12,16,29],flash:[47,53,6.1],finish:"#868080"});
oppo("find-x10",{plate:[4,6,91,62],rounding:16,optics:[[20,22,11.8],[20,51,11.8],[47,25,8.5]],inset:[38,11,18,29],flash:[80,51,5.4],finish:"#80874a"});
oppo("find-x10-pro-max",{plate:[5,6,57,62],rounding:14,graphite:true,optics:[[20,22,11.8],[20,51,11.8],[47,22,10],[80,21,6]],flash:[80,52,5],finish:"#e3dfdb"});

const grid:Disc[]=[[19,20,10],[43,20,10],[19,44,10]];
const four:Module={plate:[5,6,52,52],rounding:12,optics:grid,flash:[43,44,9],halo:true};
const centre:Module={plate:[21,7,58,58],rounding:15,optics:[[37,23,10.6],[63,23,10.6],[37,49,10.6]],flash:[63,49,9.7],halo:true};
models("redmi","note-14-pro-5g note-15 note-15-pro-plus-5g",{...centre,finish:"#b7b2c7"});
models("redmi","note-14-pro-plus-5g",{...centre,graphite:true,finish:"#bdb6d2"});
models("poco","m8-pro",{...centre,finish:"#a1a5ac"});
models("poco","x8s",{...four,finish:"#d8e0ec"});
models("poco","c85",{...four,graphite:true,finish:"#adced0"});
models("poco","f8-pro f8-ultra f9-pro f9-ultra",{...four,plate:[5,6,90,52],rounding:11,finish:"#8997a8"});
models("poco","x8",{plate:[6,6,24,49],rounding:12,optics:twin,flash:[42,24,4],finish:"#e9e9ea"});
models("poco","x8-pro x8-pro-max",{optics:[[18,19,10.6],[18,46,10.6]],flash:[42,19,3.6],finish:"#5c6268"});
models("poco","c95-pro",{plate:[5,6,45,49],rounding:11,optics:twin,flash:[39,20,4],finish:"#bfc8a1"});
models("redmi","17 15c 17c-5g note-17 note-17-5g note-17-pro-5g note-17-pro-max-5g",{plate:[6,6,45,49],rounding:11,optics:[[18,19,10],[18,42,10]],flash:[39,18,4],finish:"#b5c8e9"});
models("redmi","a5 a7-pro",{plate:[6,6,23,48],rounding:11.5,graphite:true,optics:[[17.5,18,8],[17.5,42,8]],flash:[36,18,3],finish:"#b9c9b2"});
models("xiaomi","15t 15t-pro 17 17t 17t-pro",{...four,finish:"#b6bfc9"});
models("xiaomi","14-ultra",{plate:[10,9,80,80],rounding:40,graphite:true,optics:[[34,34,11],[66,34,11],[34,64,11],[66,64,11]],flash:[50,16,3.4],finish:"#343439"});
models("xiaomi","17-ultra",{plate:[10,8,80,80],rounding:40,graphite:true,optics:[[32,49,11],[62,29,11],[62,66,11]],flash:[42,20,3.1],finish:"#3e5952"});
models("xiaomi","18-pro 18-pro-max",{plate:[4,6,92,68],rounding:13,inset:[7,9,33,49],optics:[[23.5,21,10],[23.5,46,10]],flash:[16,65,3],finish:"#a43838",rearScreen:true});
models("poco","f7-ultra",{plate:[5,8,53,53],rounding:26.5,graphite:true,optics:[[20,27,8],[42,27,8],[31,46,8]],flash:[71,23,3.4]});

const moto:Module={...four,plate:[3,4,55,55],rounding:12,finish:"#576a5c"};
models("motorola","edge-60-pro edge-60-fusion edge-60-neo edge-70 edge-70-pro edge-70-max edge-70-fusion moto-g67 moto-g77 moto-g56-5g moto-g57-power signature",moto);
models("motorola","moto-g06",{plate:[4,5,39,47],rounding:9,optics:[[16,17,9],[16,39,9]],flash:[34,17,3.5],finish:"#dc7142"});
models("motorola","razr-70-plus razr-70-ultra razr-70",{optics:[[13,14,8],[32,14,8]],flash:[49,14,3],finish:"#4a3e68"});
models("nothing","phone-4a",{plate:[16,24,68,31],rounding:15,inset:[20,29,38,21],optics:[[30,39,8],[48,39,8],[70,39,9]],flash:[50,16,3],finish:"#dddde1"});
models("nothing","phone-4a-pro",{plate:[4,6,92,58],rounding:14,inset:[8,39,39,21],optics:[[19,21,10],[19,49,8],[37,49,7]],flash:[39,21,3.5],finish:"#cbccce"});
models("nothing","phone-3",{optics:[[17,19,9],[17,43,9],[42,43,9]],flash:[42,19,3.6],finish:"#d8d8dc"});
models("oneplus","15",{plate:[5,6,53,53],rounding:13,inset:[9,10,20,45],optics:[[19,21,9],[19,44,9],[43,21,9]],flash:[43,44,4],halo:true,finish:"#d6c6b6"});
models("oneplus","nord-4",{optics:[[17,18,9],[39,18,9]],flash:[81,18,3.5],finish:"#a3cfc6"});
models("honor","400",{plate:[6,6,45,50],rounding:15,optics:[[18,19,10],[18,42,10]],flash:[39,27,6],finish:"#decbb6"});
models("honor","600",{plate:[4,6,92,52],rounding:12,optics:[[18,20,10],[18,44,10]],flash:[40,20,5],laser:[40,43,4],finish:"#ed9860"});
models("honor","magic7-pro magic8-pro magic-v5 magic-v6",{plate:[7,9,86,86],rounding:43,graphite:true,optics:[[34,36,12],[66,36,12],[34,68,12]],laser:[66,68,9],flash:[50,18,3],finish:"#cfc4b6"});
models("honor","magic8-lite",{plate:[10,8,80,80],rounding:40,graphite:true,optics:[[19,48,7],[81,48,7]],flash:[50,18,3.6],finish:"#adc1a9",innerRing:true});
models("asus","rog-phone-9 rog-phone-9-pro",{plate:[5,6,57,51],rounding:8,graphite:true,optics:[[21,21,12],[46,21,9],[21,44,7]],flash:[42,39,3],finish:"#393b40"});

models("honor","600-pro",{plate:[4,6,92,58],rounding:14,inset:[7,9,51,51],optics:[[75,21,10],[75,46,10],[35,33,11]],flash:[19,19,3.8],finish:"#a7b86d"});
models("vivo","x300-pro",{plate:[9,10,82,82],rounding:41,graphite:true,optics:[[30,44,10],[66,34,11],[50,68,11]],flash:[7,14,3.2],finish:"#b4a490"});
models("realme","16-5g",{plate:[8,9,82,24],rounding:12,graphite:true,optics:[[20,21,8],[46,21,6]],flash:[76,21,4.6],finish:"#f6f6f2"});
models("realme","16-pro-5g 16-pro-plus-5g",{plate:[6,6,54,54],rounding:11,inset:[10,10,46,20],optics:[[20,20,8],[21,44,10]],flash:[45,44,8],finish:"#baac89"});
models("realme","14-5g 14t-5g",{plate:[5,5,47,59],rounding:8,optics:[[18,20,11],[18,48,11],[40,31,6]],flash:[40,45,2],finish:"#aa99c9"});
models("realme","gt-8-pro",{plate:[5,6,60,60],rounding:30,optics:[[24,24,9],[46,24,9],[24,46,8]],flash:[12,37,2.7],finish:"#dddcd9"});
models("realme","gt-7 gt-7t",{plate:[5,5,53,60],rounding:8,graphite:true,optics:[[20,21,10],[20,49,10]],flash:[44,30,4],finish:"#94aabc"});
models("realme","gt-6",{plate:[0,0,100,65],rounding:6,optics:[[19,19,11],[19,47,11],[42,33,8]],flash:[45,21,3.4],finish:"#536159"});
models("realme","14-pro-5g 14-pro-plus-5g",{plate:[13,12,74,74],rounding:37,graphite:true,
  optics:[[50,31,10],[32,58,10],[68,58,10]],flash:[50,78,3],finish:"#e0dbcc"});
models("realme","12-pro-plus-5g",{plate:[13,12,74,74],rounding:37,graphite:true,
  optics:[[50,31,10],[29,51,10],[71,51,10]],flash:[50,70,3],finish:"#bfcbe3"});

models("motorola","moto-g37 moto-g87 moto-g86-5g razr-fold",moto);
models("motorola","razr-60",{optics:[[13,13,8],[32,13,8]],flash:[49,13,3],finish:"#839b84"});
models("motorola","edge-50-fusion",{plate:[4,6,40,52],rounding:11,optics:[[17,19,10.5],[17,43,10.5]],flash:[36,42,4],finish:"#973f65"});
models("motorola","moto-g06-power",{plate:[4,5,39,47],rounding:9,optics:[[16,17,9],[16,39,9]],flash:[34,17,3.5],finish:"#4e717c"});
models("poco","m8",{...centre,finish:"#b0dfdc"});
models("sony","xperia-10-viii",{plate:[0,14,100,26],rounding:1,optics:[[17,27,9],[40,27,9]],flash:[58,27,3.4],corner:8,finish:"#d8e0db"});
models("oneplus","nord-5 nord-ce5",{plate:[5,6,25,53],rounding:12.5,inset:[7,8,21,49],
  optics:[[17.5,19,9],[17.5,46,9]],flash:[38,19,3.4],finish:"#acc2da"});
models("nothing","phone-3a-pro",{plate:[10,8,80,80],rounding:40,
  optics:[[34,29,8],[34,49,9],[55,49,10]],flash:[53,26,4],finish:"#9b9da1"});
galaxy("xcover7",{optics:[[19,20,8.5]],flash:[19,39,3.5],finish:"#39393a",corner:6});
galaxy("a05 a06 a06-5g",{optics:[[17,18,9],[17,41,9]],flash:[36,29,3.2],finish:"#c8d7e3"});
galaxy("a07 a07-5g a07s a08",{plate:[6,6,24,46],rounding:12,graphite:true,optics:[[18,18,9],[18,40,9]],flash:[37,28,3.2],finish:"#33353b"});
galaxy("a53-5g",{plate:[5,6,46,64],rounding:11,optics:[...column,[39,27,6]],flash:[39,47,3]});
galaxy("z-flip3-5g z-flip4",{optics:[[13,13,7.8],[13,33,7.8]],flash:[13,51,3.1],finish:"#9699ac",corner:7});
models("oneplus","13r",{plate:[5,9,62,62],rounding:31,
  optics:[[24,28,9.5],[48,28,9.5],[24,52,9.5]],flash:[48,52,7.5],halo:true,finish:"#dbd5c9"});

// Autres références du catalogue sans offre lors du contrôle.
oppo("a7-pro-5g",{plate:[1,6,98,31],rounding:9,optics:[[17,21,11],[43,21,11]],flash:[66,21,3.8]});
oppo("a6x a6x-5g",details["oppo-a6k"]!);
oppo("reno15-pro",details["oppo-reno15"]!);
oppo("reno14-fs-5g reno14",{plate:[5,6,50,53],rounding:12,optics:[...twin,[41,30,6]],flash:[41,15,4]});
oppo("reno13-f reno13 reno13-pro",details["oppo-reno13-fs-5g"]!);
oppo("find-x9-ultra",{plate:[7,9,86,86],rounding:43,graphite:true,optics:[[50,26,10],[25,52,10],[75,52,10],[50,77,10]],flash:[8,9,3.6],finish:"#40362d"});
oppo("find-x8-pro",{plate:[9,10,82,82],rounding:41,optics:[[50,26,10],[25,51,10],[75,51,10],[50,76,10]],flash:[10,10,4],finish:"#dddcd9"});
oppo("a5-pro-5g",{plate:[5,6,53,55],rounding:11,optics:twin,flash:[43,33,7],finish:"#c8d1ae"});
models("redmi","note-15-pro note-15-5g note-15-pro-5g note-14-pro",centre);
models("redmi","note-14 note-14-5g",{...four,optics:[...twin,[42,18,8]],flash:[42,42,4],halo:false});
models("redmi","17-5g 15c-5g",details["redmi-17"]!);
models("redmi","15 15-5g",{plate:[6,6,43,65],rounding:9,optics:column,flash:[38,19,3.5]});
models("poco","x7",centre);
models("poco","c81-pro",details["redmi-a7-pro"]!);
models("poco","f7",{plate:[5,6,27,51],rounding:13,graphite:true,optics:twin,flash:[39,16,3.5]});
models("poco","x7-pro",details["poco-x8-pro"]!);
models("poco","f7-pro",details["poco-f7-ultra"]!);
models("xiaomi","14 15",{...four,graphite:true,flash:[65,17,3.3],halo:false});
models("xiaomi","14t 14t-pro",four);
models("xiaomi","mix-flip",{optics:[[15,16,9],[15,39,9]],flash:[15,58,3.3]});
models("vivo","x300-ultra",details["vivo-x300-pro"]!);
models("nothing","phone-4b",{plate:[5,7,90,54],rounding:11,optics:twin,flash:[42,18,3]});
models("nothing","phone-3a",{plate:[19,39,62,24],rounding:12,graphite:true,optics:[[31,51,8],[50,51,8],[69,51,8]],flash:[50,29,3.5]});
models("nothing","phone-3a-lite",{optics:[[15,15,8.5],[15,42,8.5],[35,20,6]],flash:[35,40,3]});
models("oneplus","15r",{plate:[5,6,50,54],rounding:13,inset:[9,10,20,45],optics:[[19,21,9],[19,44,9]],flash:[42,21,4]});
models("oneplus","13",{...details["oneplus-13r"]!,graphite:true,finish:"#395362"});
models("sony","xperia-10-vii",details["sony-xperia-10-viii"]!);
models("honor","400-smart-5g",{...four,flash:[43,20,8],optics:[[19,20,9],[19,44,9],[43,44,9]]});
models("honor","400-lite",{plate:[5,6,48,48],rounding:11,optics:twin,flash:[41,30,7.8]});
models("honor","magic7-lite",{plate:[9,9,82,82],rounding:41,graphite:true,optics:[[34,34,10],[66,34,10]],flash:[34,66,4],laser:[66,66,7]});
models("realme","gt-7-pro",details["realme-gt-7"]!);
models("realme","gt-6t",details["realme-gt-6"]!);
models("realme","note-50",{optics:twin,flash:[39,31,7]});
models("realme","12-plus-5g",{plate:[12,10,76,76],rounding:38,graphite:true,optics:[[36,34,10],[64,34,10],[36,62,10]],flash:[64,62,7],halo:true});
models("asus","rog-phone-8",details["asus-rog-phone-9"]!);
galaxy("s23-ultra",details["samsung-galaxy-s24-ultra"]!);
galaxy("s21-5g s21-plus-5g",{plate:[0,0,29,74],rounding:9,optics:[[15,16,8.5],[15,38,8.5],[15,60,8.5]],flash:[39,17,3]});
galaxy("s21-ultra-5g",{plate:[0,0,53,75],rounding:10,optics:[...column,[40,55,7]],laser:[40,19,6],flash:[40,36,3.3],corner:8});
galaxy("s22-plus",details["samsung-galaxy-s22"]!);
galaxy("s25-fe s25-plus a05s a14-5g a15-5g a16 a34-5g a35-5g",details["samsung-galaxy-s24"]!);
galaxy("a26-5g a36-5g",details["samsung-galaxy-a37-5g"]!);
galaxy("a23-5g a33-5g",details["samsung-galaxy-a53-5g"]!);
galaxy("xcover7-pro",{optics:twin,flash:[32,30,3.3],corner:6,finish:"#414245"});
apple("se-2022",{corner:12,optics:[[15,15,6.3]],flash:[33,15,3]});

pixel("fold",{plate:[7,19,86,26],rounding:7,inset:[11,23,42,18],optics:[[21,32,7],[42,32,7],[64,32,8]],flash:[83,32,3.4]});
models("motorola","edge-60 edge-50-neo moto-g15 moto-g15-power moto-g75-5g moto-g17-power",moto);
models("motorola","signature-27",{...moto,plate:[3,4,91,55],flash:[80,20,4],halo:false});
models("motorola","moto-e15",details["motorola-moto-g06"]!);
models("motorola","razr-60-ultra",details["motorola-razr-60"]!);

models("motorola","moto-g86-power-5g edge-50",moto);
models("motorola","moto-g35-5g moto-g05",details["motorola-moto-g06-power"]!);
models("sony","xperia-1-vii",{plate:[5,9,24,69],rounding:12,graphite:true,optics:[[17,21,9],[17,43,9],[17,65,9]],flash:[36,21,3.5],finish:"#343439"});
models("sony","xperia-1-viii",{...four,graphite:true,flash:[43,44,3],halo:false,finish:"#38383b"});
models("asus","zenfone-12-ultra",{plate:[5,6,56,40],rounding:9,optics:[[18,19,10],[41,19,9],[37,36,6]],flash:[51,35,3.3],finish:"#aacabf"});
pixel("11-pro 11-pro-xl",details["google-pixel-11"]!);
pixel("11-pro-fold",details["google-pixel-10-pro-fold"]!);
galaxy("z-fold3-5g z-fold4",{plate:[6,6,25,84],rounding:12,optics:[[18,19,9],[18,40,9],[18,61,9]],flash:[18,80,3],corner:6});

// Vues de dos des fiches Xiaomi. Le disque lumineux reste distinct des objectifs.
const pairFlash:Module={optics:twin,flash:[39,28,3.8]};
const tripleFlash:Module={optics:[...twin,[39,20,7.3]],flash:[39,42,3.5]};
const wideSquare:Module={...four,plate:[4,6,92,53],rounding:9};
const ring:Module={plate:[14,6,72,72],rounding:36,graphite:true,optics:[[34,28,9],[66,28,9],[34,56,9]],flash:[66,56,7],halo:true};
models("redmi","12 12-5g 13 note-13",tripleFlash);
models("redmi","12c",{...pairFlash,plate:[5,5,55,53],rounding:8,graphite:true});
models("redmi","13c 13c-5g",pairFlash);
models("redmi","14c",ring);
models("redmi","a2",{plate:[5,6,36,40],rounding:8,graphite:true,optics:[[15,16,7],[15,34,7]],flash:[31,15,3]});
models("redmi","a3",{...ring,optics:[[31,42,9],[50,42,7]],flash:[69,42,3.8],halo:false});
models("redmi","note-12 note-12-5g note-12-pro note-12-pro-5g note-12-pro-plus-5g note-13-5g note-13-pro note-13-pro-5g",
  {...tripleFlash,plate:[5,6,47,51],rounding:8});
models("redmi","note-13-pro-plus-5g",{...tripleFlash,plate:[0,0,100,60],rounding:11});
models("poco","c65",pairFlash);
models("poco","c75",ring);
models("poco","f5",tripleFlash);
models("poco","f5-pro",{plate:[6,6,39,62],rounding:7,graphite:true,optics:[[18,18,8],[18,37,8],[18,56,8]],flash:[35,37,3]});
models("poco","f6",{optics:[[20,21,13],[20,51,13]],flash:[47,23,7],halo:true});
models("poco","f6-pro m6-pro x5-5g x5-pro-5g x6-5g",{...wideSquare,optics:[...twin,[40,20,7]],flash:[40,42,4],halo:false});
models("poco","x6-pro-5g",{...wideSquare,graphite:true});
models("xiaomi","13 13-pro 13t 13t-pro",{...four,graphite:true,halo:false,flash:[43,44,3.5]});
models("xiaomi","13-lite",{plate:[5,6,43,59],rounding:8,optics:[[26,26,15],[17,53,7],[34,53,7]],flash:[57,23,3.4]});
models("xiaomi","13-ultra",details["xiaomi-14-ultra"]!);

pixel("6",{plate:[0,20,100,30],rounding:1,graphite:true,optics:[[17,35,8.5],[39,35,8.5]],flash:[82,35,4]});
pixel("6-pro",{plate:[0,20,100,30],rounding:1,graphite:true,optics:[[16,35,8],[37,35,8],[60,35,9]],flash:[84,35,4]});
pixel("8-pro",{...details["google-pixel-9-pro"]!,plate:[0,18,100,32],rounding:1});
const oval:Module={plate:[5,6,36,65],rounding:18,graphite:true,optics:[[17,20,8],[28,37,8],[17,54,8]],flash:[48,21,3.8]};
models("honor","200 200-pro",oval);
models("honor","90 90-lite 90-smart-5g x7a x7b",{...pairFlash,optics:[[18,19,11],[18,45,11]]});
models("honor","200-lite 200-smart 70-lite x6a x6b x8b 400-smart",{...four,plate:[5,6,51,51]});
models("honor","400-pro 600-smart-5g x5c-plus",{...tripleFlash,plate:[5,6,49,50],rounding:12});
models("honor","600-lite",{...pairFlash,plate:[5,6,50,51],rounding:11});
models("honor","magic5-lite x9b",{plate:[10,8,80,80],rounding:40,graphite:true,innerRing:true,
  optics:[[19,48,6.8],[81,48,6.8],[50,79,6.8]],flash:[50,17,3.8]});
models("honor","magic5-pro magic6-pro",{plate:[10,8,80,80],rounding:40,optics:[[32,55,11],[68,55,11],[50,29,11]],flash:[50,68,4]});
models("honor","magic6-lite x9c",details["honor-magic7-lite"]!);
models("honor","magic-v3",details["honor-magic-v5"]!);
models("honor","magic-v2 magic-v2-rsr-porsche-design",{plate:[6,5,28,69],rounding:8,optics:column,flash:[41,18,3]});
models("honor","magic9-pro-max",{...wideSquare,optics:[[26,31,18],[63,19,10],[63,44,10]],flash:[83,30,4]});
oppo("a18 a38 a58 a78-5g a98-5g",{...pairFlash,graphite:true,plate:[5,6,25,48],rounding:12});
oppo("a40m a5m a60 a80-5g reno10 reno10-pro",{...oval,plate:[5,6,31,62],rounding:15,optics:[[20,21,11],[20,48,9]],flash:[20,61,3]});
oppo("a5 a5-5g a5x a78 a79-5g reno8-t",pairFlash);
oppo("a5-pro a40 a60-5g",{plate:[5,6,46,49],rounding:10,optics:twin,flash:[39,28,5]});
oppo("find-n3 find-n5 find-n6 find-x8",details["oppo-find-x8-pro"]!);
oppo("reno12 reno12-pro",{plate:[6,6,26,68],rounding:10,graphite:true,optics:column,flash:[41,29,3.5]});
oppo("reno12-f reno12-f-5g reno12-fs-5g",ring);
oppo("reno14-f reno14-pro",details["oppo-reno14"]!);
models("vivo","x100-pro x200-pro x500-pro x500-pro-max",details["vivo-x300-pro"]!);
models("vivo","v23-5g",{plate:[6,6,40,65],rounding:6,optics:column,flash:[36,27,3.6]});
models("vivo","v29-lite-5g v70-lite-5g y21-5g y31-5g",pairFlash);
models("vivo","v70 v70-fe",{...four,halo:true});
models("vivo","v30",{plate:[5,6,43,70],rounding:10,optics:[[17,18,8],[36,18,8],[17,37,8]],flash:[26,59,12],halo:true});
models("vivo","v40",{plate:[5,6,34,72],rounding:17,optics:[[22,22,10],[22,46,9]],flash:[22,65,6],halo:true});

models("realme","11-pro-plus-5g 12-pro 12x-5g",details["realme-12-plus-5g"]!);
models("realme","c55 c61 c67 note-60 note-70t",pairFlash);
models("realme","14-5g 14t-5g 14x-5g p3 p3-lite c71 c75",{...pairFlash,plate:[5,6,47,50],rounding:9});
models("asus","rog-phone-7 rog-phone-7-ultimate",{plate:[5,8,79,29],rounding:7,graphite:true,optics:[[19,23,10],[43,23,9],[64,23,7]],flash:[91,23,3]});
models("asus","rog-phone-8-pro zenfone-11-ultra",details["asus-rog-phone-9"]!);
models("oneplus","11 12 12r",details["oneplus-13r"]!);
models("oneplus","nord-3-5g nord-ce3-lite-5g nord-ce4-lite-5g",pairFlash);
models("oneplus","open",{...ring,plate:[10,8,80,80],rounding:40,flash:[93,13,3],halo:false});
models("nokia","g22 g42-5g c300",{plate:[5,6,37,63],rounding:7,optics:[[16,17,8],[16,38,8],[16,57,7]],flash:[32,18,3]});
models("nokia","c32 xr21",{...pairFlash,plate:[5,6,38,50],rounding:8});
models("sony","xperia-1-v xperia-1-vi",{...details["sony-xperia-1-vii"]!,corner:5});
models("sony","xperia-5-v xperia-10-vi",{plate:[5,8,24,49],rounding:12,optics:[[17,20,9],[17,43,9]],flash:[35,20,3],corner:5});
models("sony","xperia-10-v",{...details["sony-xperia-1-vii"]!,graphite:false,corner:6});
models("sony","xperia-10-vii",{plate:[0,12,100,29],rounding:2,optics:[[20,26,10],[43,26,10]],flash:[78,26,3.8],corner:7});

models("motorola","edge-40 edge-40-neo moto-g04 moto-g13 moto-g14 moto-g23 moto-g24-power moto-g34-5g moto-g45-5g moto-g53-5g moto-g54-5g moto-g64-5g moto-g73-5g moto-g84-5g moto-g85-5g",details["motorola-edge-50-fusion"]!);
models("motorola","edge-40-pro edge-50-pro edge-50-ultra edge-70-pro-plus moto-g17 moto-g37-power moto-g47 moto-g55-5g moto-g56-5g moto-g57 moto-g57-power moto-g67 moto-g67-power-5g moto-g77 moto-g77-power moto-g96-5g signature thinkphone-by-motorola thinkphone-25-by-motorola",moto);
models("motorola","moto-e13 moto-e14",details["motorola-moto-g06"]!);
models("motorola","razr-40 razr-40s razr-40-ultra razr-50 razr-50-ultra razr-50s razr-60s",details["motorola-razr-60"]!);
models("vivo","x300-fe",{plate:[5,6,90,30],rounding:15,graphite:true,optics:[[19,21,10],[43,21,10],[67,21,9]],flash:[85,21,3.8]});
oppo("reno11-f",{...pairFlash,plate:[5,6,41,52],rounding:9});

models("oneplus","11r",details["oneplus-13r"]!);
models("xiaomi","17-pro-max",details["xiaomi-18-pro-max"]!);
models("realme","p4-power",{...four,plate:[5,6,56,52],rounding:14});
models("realme","c100",{...pairFlash,plate:[5,6,45,50],rounding:10});

// Les profils partagés sont copiés pour conserver la finition propre à chaque référence.
for (const [id,layout] of Object.entries(details)) {
  const finishes = studioFinishes(id);
  if (layout && finishes) details[id] = {...layout,finish:Object.values(finishes)[0]};
}
