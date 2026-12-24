/** Réordonne uniquement le texte déjà relu. Ne déduit jamais des jours d'autonomie d'un test continu ou simulé. */
export function autonomyReading(text: string) {
  const practical: string[] = [], observations: string[] = [], supplemental: string[] = [];
  const lab = /(?:PCMark|ViSer|benchmark|DXOMARK|laboratoire|protocole|simul[ée]s?|étiquette énerg|en boucle|lecture vidéo|vidéo en continu|navigation (?:en continu|sans interruption)|utilisation continue|usage continu|nits|test continu|cycle de charge|jusqu[’']à extinction|selon (?:sa|son|leur) méthode)/i;
  const everyday = /\b(?:usage(?:s)? (?:normal|classique|courant|mixte|quotidien|modéré|léger|raisonnable|intensif|soutenu|lourd|gourmand)|au quotidien|(?:fin|début) de (?:journée|soirée)|journée\b|jours?\b|soirée\b|a passé|a tenu|a dépassé|recharge(?:r)? (?:avant|en fin de) )/i;
  const intensive = /\b(?:usage(?:s)? (?:intensif|soutenu|lourd|gourmand)|jeu(?:x)?|GPS|partage de connexion|applications intensives)\b/i;
  const qualitative = /(?:juge|constate|observe|rapporte|estime|souligne|apprécie|confirme|relève|décrit).*(?:autonomie|endurance)|(?:autonomie|endurance).*(?:jugée|constatée|observée)/i;
  const absent = /(?:aucun(?:e)? (?:mesure|test|durée)|pas (?:de|d[’']) (?:mesure|test|durée)|ne permet pas de (?:conclure|chiffrer)|non mesur[ée]e?|non document[ée]e?)/i;
  // Phrase entière préservée : toutes les restrictions de variante, état et utilisation restent dans le texte.
  const clauses = text.split(/(?<=[.!?])\s+(?=[A-ZÀÂÉÈÊËÎÏÔÙÛÜÇ])/u).flatMap(sentence=>sentence.split(/;\s+(?=(?:Frandroid|Les Numériques|Notebookcheck|91mobiles|Gadgetbyte|Gadgets 360|TechAdvisor|Clubic|Les Mobiles|Expert Reviews)\b)/i)).map(s=>s.trim()).filter(Boolean);
  for (const sentence of clauses) {
    const phrase = /[.!?]$/.test(sentence)?sentence:sentence+".";
    if (!lab.test(sentence) && !absent.test(sentence) && (everyday.test(sentence) || intensive.test(sentence))) practical.push(phrase);
    else if (!lab.test(sentence) && !absent.test(sentence) && qualitative.test(sentence)) observations.push(phrase);
    else supplemental.push(phrase);
  }
  return { practical, observations, supplemental };
}

/** La fiche ne doit pas répéter un avis autonomie déjà présenté. Un avis absent ou vide garde le bloc de repli. */
export function hasEditorialAutonomy(review?: { sections: { label: string; text: string }[] } | null): boolean {
  return review?.sections.some(section => section.label === "Autonomie" && !!section.text.trim()) ?? false;
}
