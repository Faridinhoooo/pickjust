import { elide } from "@/lib/elide";
import { dateFr } from "@/lib/format";
import { sameBatteryProtocol } from "@/lib/batteryProtocol";
import type { evidence } from "@/lib/duelEvidence";

const claims: Record<string,{page:string;video:number;stream:number;audio:number}>={
  "apple-iphone-15":{page:"111831",video:20,stream:16,audio:80},
  "apple-iphone-15-pro":{page:"111829",video:23,stream:20,audio:75}
};

function time(m:number){
  const min=m%60;
  return m<60?m+" min":Math.floor(m/60)+" h"+(min?" "+String(min).padStart(2,"0"):"");
}

type Item={id:string;name:string;data:ReturnType<typeof evidence>};
export function BatteryUsage({phones}:{phones:Item[]}){
  const shared=phones.every(p=>p.data.endurance)?"endurance":phones.every(p=>p.data.playback)?"playback":null;
  const tests=phones.map(p=>shared?p.data[shared]:p.data.endurance??p.data.playback);
  if(!tests.some(Boolean) && !phones.some(p=>claims[p.id]))return null;
  const delta=(key:"web"|"video")=>{
    const [a,b]=tests;
    if(!shared || !a || !b || phones.length!==2 || !sameBatteryProtocol(a,b))return "";
    const gap=a[key]-b[key];
    const usage=key==="web"?"Sur le Web":shared==="endurance"?"En streaming":"En lecture vidéo hors ligne";
    if(Math.abs(gap)<=Math.max(20,Math.max(a[key],b[key])*.05))return usage+", les durées sont proches.";
    return elide(usage+", le "+phones[gap>0?0:1].name+" tient "+time(Math.abs(gap))+" de plus.");
  };
  const comparable = !!shared && tests.length > 1 && tests.every(t => !!t && sameBatteryProtocol(t, tests[0]));
  const note = comparable && phones.length === 2
    ? [delta("web"), delta("video")].filter(Boolean).join(" ")
    : comparable ? "Ces mesures suivent le même protocole, en usage continu."
    : "Sans test commun, on ne peut pas comparer les durées directement.";
  return (
    <section aria-label="Autonomie mesurée" className="lg:col-span-2 border-t border-line pt-5 text-sm leading-relaxed">
      <h3 className="font-bold text-lg">Combien de temps tient la batterie ?</h3>
      <p className="text-sm text-muted mt-1">{note}</p>
      <div className={"grid gap-3 mt-4 items-stretch "+(phones.length===3?"md:grid-cols-3":phones.length===2?"sm:grid-cols-2":"")}>
        {phones.map(({id,name},i)=>{
          const test=tests[i], claim=claims[id];
          return (
            <article key={id+i} className="min-w-0 rounded-2xl bg-page border border-line p-4 flex flex-col gap-3" data-battery-model={id}>
              <h4 className="font-semibold text-sm leading-snug break-words">{name}</h4>
              {test ? <>
                <dl className="grid gap-2">
                  <div className="bg-panel rounded-xl px-3 py-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <dt className="text-muted text-sm">Navigation Web</dt><dd className="font-extrabold tabular-nums text-base whitespace-nowrap">{time(test.web)}</dd>
                  </div>
                  <div className="bg-panel rounded-xl px-3 py-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <dt className="text-muted text-sm">{test===phones[i].data.endurance?"Streaming":"Vidéo hors ligne"}</dt><dd className="font-extrabold tabular-nums text-base whitespace-nowrap">{time(test.video)}</dd>
                  </div>
                </dl>
                <a className="mt-auto inline-flex items-center min-h-11 text-xs text-muted underline underline-offset-2 self-start" href={test.url}>Test {test.source}{test.date ? ` · ${/^\d{4}-\d{2}-\d{2}/.test(test.date) ? dateFr(test.date) : test.date}` : ""}</a>
              </> : <p className="text-sm text-muted rounded-xl bg-panel p-3">Pas de mesure indépendante disponible ici.</p>}
              {claim && <p className="text-xs text-muted border-t border-line pt-2"><a className="underline underline-offset-2" href={"https://support.apple.com/fr-fr/"+claim.page}>Données annoncées par Apple</a> : jusqu’à {claim.video} h en lecture vidéo, {claim.stream} h en streaming et {claim.audio} h en audio.</p>}
            </article>
          );
        })}
      </div>
      {phones.some(p => claims[p.id]) && <p className="text-xs text-muted mt-3">Apple et les laboratoires utilisent des réglages et des contenus différents. Leurs chiffres ne sont pas directement comparables.</p>}
    </section>
  );
}
