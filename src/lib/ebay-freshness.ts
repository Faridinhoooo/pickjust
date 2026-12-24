/** Source eBay à isoler des autres marchands; ne jamais mettre un prix eBay en historique. */
export const EBAY_MAX_AGE_MS = 6 * 60 * 60 * 1000;
export type EbayIdentity = { source?: string | null; sourceId?: string | null; id?: string | null; platform?: string | null };
export function isEbayContent(o: EbayIdentity): boolean {
  return o.source === "ebay-fr" || o.sourceId === "ebay-fr" || /^ebay(?:-fr)?:/i.test(o.id ?? "") || (o.platform ?? "").trim().toLowerCase() === "ebay";
}
/** Éligibilité à un futur bloc eBay indépendant, sans modifier la date et sans prolonger une offre expirée.
 * N'autorise pas de diffusion sans validation des droits, ni d'inférence de disponibilité après retrait.
 */
export function mayDisplayEbay(o: EbayIdentity & { checked_at: string; available: boolean; stock?: string }, now: Date, permission: boolean): boolean {
  const age = now.getTime() - Date.parse(o.checked_at);
  return permission && isEbayContent(o) && o.available && o.stock !== "rupture"
    && Number.isFinite(age) && age >= 0 && age < EBAY_MAX_AGE_MS;
}
