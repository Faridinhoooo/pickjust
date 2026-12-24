/** Un protocole doit être documenté avant d'afficher un écart. Les deux méthodes
 * connues ci-dessous indiquent explicitement usage, luminosité et laboratoire.
 * Les suffixes autorisés renseignent seulement l'origine / l'arrondi des chiffres. */
const methods = {
  PhoneArena: "PhoneArena Battery Test : navigation web automatisée et vidéo en streaming, luminosité égalisée à 200 nits, Wi-Fi",
  Notebookcheck: "Notebookcheck : navigation Wi-Fi v1.3 à 150 cd/m² et lecture locale Big Buck Bunny H.264 1080p",
} as const;
const provenance = {
  PhoneArena: ["valeurs publiées par PhoneArena."],
  Notebookcheck: ["runtimes mesurés dans le même laboratoire, distincts du protocole PhoneArena.","valeurs comparatives du tableau Notebookcheck, heures arrondies à 0,1 h."],
} as const;
function method(test:{source:string;protocol:string}|null|undefined){
  if(!test || !(test.source==="PhoneArena" || test.source==="Notebookcheck")) return null;
  const [protocol,suffix,...extra]=test.protocol.split(";").map(s=>s.trim());
  return !extra.length && protocol===methods[test.source] && (provenance[test.source] as readonly string[]).includes(suffix) ? test.source : null;
}
export function sameBatteryProtocol(a:{source:string;protocol:string}|null|undefined,b:{source:string;protocol:string}|null|undefined) {
  const x=method(a);
  return x!==null && x===method(b);
}
