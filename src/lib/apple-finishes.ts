// Guide Apple https://support.apple.com/fr-fr/108044
// Noms de finition par série. Les valeurs sRGB sont des approximations visuelles.
// La première teinte sert aussi au dos de la miniature.
const families: Record<string, Record<string,string>> = {};
function finishes(models: string, colors: Record<string,string>) {
  for (const model of models.split(" ")) families["apple-iphone-"+model] = colors;
}
export const MIDNIGHT = "#242c37";
const starlight = "#f4ede3";
const black = "#37393c";
const white = "#f5f4f2";
const red = "#b41026";
const titanium = {"Titane naturel":"#b9b2a7","Titane noir":"#414145","Titane blanc":"#edece8"};

finishes("12 12-mini", {Bleu:"#164661", Noir:"#222229", Blanc:white, Vert:"#d1efd9", Violet:"#b7afe4", "(PRODUCT)RED":"#d43139"});
finishes("12-pro 12-pro-max", {"Bleu Pacifique":"#385160", Graphite:"#52514f", Argent:"#edece9", Or:"#eddfc7"});
finishes("13 13-mini", {Bleu:"#286486", Minuit:MIDNIGHT, "Lumière stellaire":starlight, Rose:"#f6dfda", Vert:"#394937", "(PRODUCT)RED":red});
finishes("13-pro 13-pro-max", {"Bleu alpin":"#99b3ce", Graphite:"#535250", Or:"#f3dec7", Argent:"#f1efea", "Vert alpin":"#526153"});
finishes("se-2022", {Minuit:MIDNIGHT, "Lumière stellaire":starlight, "(PRODUCT)RED":red});
finishes("14 14-plus", {Bleu:"#9eb5c8", Minuit:MIDNIGHT, "Lumière stellaire":starlight, Mauve:"#e4daeb", Jaune:"#f6e477", "(PRODUCT)RED":"#de002d"});
finishes("14-pro 14-pro-max", {"Violet intense":"#5d5366", "Noir sidéral":"#39383a", Or:"#f2e3c6", Argent:"#efefef"});
finishes("15 15-plus", {Rose:"#efcbd1", Noir:black, Bleu:"#dce9ef", Vert:"#dce7d4", Jaune:"#f7f2ce"});
finishes("15-pro 15-pro-max", {...titanium, "Titane bleu":"#4d5364"});
finishes("16 16-plus", {Outremer:"#8798ed", Noir:black, Blanc:white, Rose:"#eb9dcc", Sarcelle:"#91c9c7"});
finishes("16-pro 16-pro-max", {"Titane sable":"#dec4ae", ...titanium});
finishes("16e", {Blanc:white, Noir:black});
finishes("17", {Sauge:"#b9c697", Noir:"#58595a", Blanc:white, Aube:"#adbfda", Lavande:"#dcccea"});
finishes("17-air", {"Bleu ciel":"#e0edf5", "Noir sidéral":"#303135", "Blanc nuage":white, "Or clair":"#f2ebd8"});
finishes("17-pro 17-pro-max", {"Orange cosmique":"#ee7830", Argent:"#e0e0de", "Bleu intense":"#3a4155"});
finishes("17e", {"Rose pastel":"#fae9e9", Noir:black, Blanc:white});
finishes("18-pro 18-pro-max", {Bordeaux:"#723643", Noir:"#262629", Argent:"#e5e5e5", Glacier:"#bac9de"});
finishes("duo", {"Blanc stellaire":"#ede8e1", "Ciel nocturne":"#263142"});

export function appleFinishes(id: string): Record<string,string> | undefined {
  return families[id];
}
