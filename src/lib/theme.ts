export const KEY = "pickjust-theme";
export type Theme = "light" | "dark";
const color = (theme: Theme) => theme === "dark" ? "#15171c" : "#fafafa";

/** Le choix enregistré prime; sinon le clair. Le thème de la page précède la première peinture.
 * Laisser la méta couleur SSR intacte jusqu’au montage React (sinon React peut la dupliquer). */
export const themeInitScript = `(()=>{try{var t=localStorage.getItem("${KEY}");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})()`;

type ThemeDocument = Pick<Document, "documentElement" | "querySelector">;

export function applyTheme(doc: ThemeDocument, theme: Theme) {
  doc.documentElement.dataset.theme = theme;
  doc.querySelector('meta[name="theme-color"]')?.setAttribute("content", color(theme));
}

/** Une récupération d’hydratation peut recréer <html> avec le thème SSR clair.
 * Réappliquer la préférence à chaque montage, sans l'écrire ni ajouter de balise. */
export function restoreSavedTheme(doc: ThemeDocument, read: () => string | null): Theme {
  let theme: Theme = doc.documentElement.dataset.theme === "dark" ? "dark" : "light";
  try {
    const saved = read();
    if (saved === "dark" || saved === "light") theme = saved;
  } catch { /* Stockage inaccessible : conserver le thème déjà affiché. */ }
  applyTheme(doc, theme);
  return theme;
}
