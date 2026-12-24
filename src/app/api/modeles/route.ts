import { NextResponse } from "next/server";
import { brandAliases, catalogSummaries } from "@/lib/queries";
import { cardVisual } from "@/lib/visual";

export const dynamic = "force-dynamic";

/**
 * Liste des modèles du catalogue pour la recherche de l'en-tête et le comparateur. La saisie du visiteur reste dans
 * son navigateur, le filtrage se fait localement (même règle que la recherche du catalogue, src/lib/search.ts).
 */
export function GET(request: Request) {
  const withVisual = new URL(request.url).searchParams.get("visuels") === "1";
  const models = catalogSummaries().map((m) => ({
    id: m.id, name: m.name, brand_id: m.brand_id, brand_name: m.brand_name, series_name: m.series_name, release_date: m.release_date,
    ...(withVisual ? { visual: cardVisual(m.thumb, m.form_factor, m.brand_id, m.id) } : {}),
  }));
  return NextResponse.json({ models, brands: brandAliases() }, { headers: { "Cache-Control": "public, max-age=600, s-maxage=3600" } });
}
