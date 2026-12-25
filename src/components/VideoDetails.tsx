import type { evidence } from "@/lib/duelEvidence";

const criteria: Record<string,string> = {
  S:"Stabilisation", F:"Mise au point", N:"Faible lumière", H:"Contre-jour et HDR",
  T:"Changement d’objectif", C:"Couleurs entre objectifs", A:"Son", Z:"Zoom",
  R:"Couleurs", E:"Luminosité", D:"Détails", M:"Modes disponibles"
};

export function VideoDetails({ data }: { data?: ReturnType<typeof evidence> }) {
  const notes = data?.notes.filter(n => n.aspect === "video") ?? [];
  const measured = data?.rendu?.video;
  const covered = new Set(notes.flatMap(note => [...(note.axes ?? "")]));
  if (measured?.stabilisation) covered.add("S");
  if (measured?.autofocus) covered.add("F");
  if (measured?.dynamique) covered.add("H");
  const missing = [..."SFNHTCA"].filter(k => !covered.has(k));
  const scores = data?.scores;
  return <div className="gp-detail-group text-sm leading-relaxed">
    {notes.map(n => <div key={n.url+n.text} className="gp-detail-card">
      {n.axes && <p className="font-semibold mb-1">{[...n.axes].map(k => criteria[k]).join(" · ")}</p>}
      <p>{n.text}</p>
      <a className="underline text-muted inline-block mt-1" href={n.url}>{n.source} · {["2026-12-17", "2026-12-21"].includes(n.date) ? "consulté le " + n.date.split("-").reverse().join("/") : n.date}</a>
    </div>)}
    {scores && <p className="gp-detail-card">Indices vidéo du laboratoire <a className="underline" href="https://www.phonearena.com/phones/benchmarks/camera">PhoneArena</a> (16/12/2026)
      {" · "}objectif principal {scores[4]} · ultra grand-angle {scores[5]} · zoom {scores[6]}. Compare chaque indice avec celui du même objectif sur un autre téléphone.</p>}
    {!notes.length && !scores && !data?.rendu?.scores.video && !data?.individual.some(n=>n.aspect==="video") && !data?.limits?.some(f=>f.aspect==="video") && <p className="gp-detail-card text-muted">Nous n’avons pas encore de test détaillé à présenter pour cette version du téléphone.</p>}
    {missing.length > 0 && <details className="gp-detail-card gp-detail-disclosure text-muted"><summary className="cursor-pointer font-semibold">Points restant à vérifier ({missing.length})</summary><p className="mt-2">{missing.map(k=>criteria[k]).join(" · ")}</p></details>}
  </div>;
}
