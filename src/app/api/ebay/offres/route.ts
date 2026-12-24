import { NextResponse } from "next/server";
import { configsFor, getModel } from "@/lib/queries";
import { privateStoreConfig, readFreshEbaySnapshot } from "@/lib/ebay-private-store";
import { EBAY_LISTING_HEADERS, readPublicEbayListings, type EbayListingProvider } from "@/lib/ebay-listings";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/** Point d'intégration du stockage privé. Fermé tant que l'adaptateur approuvé n'est pas branché. */
function listingProvider(): EbayListingProvider | null {
  return privateStoreConfig() ? { read: readFreshEbaySnapshot } : null;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const modelId = searchParams.get("modele") ?? "";
  const configId = searchParams.get("capacite") ?? "";
  const reply = (listings: unknown[] = []) => NextResponse.json({ listings, serverNow: new Date().toISOString() }, { headers: EBAY_LISTING_HEADERS });
  if (!/^[a-z0-9-]{1,120}$/.test(modelId) || !/^[a-z0-9-]{1,140}$/.test(configId)) return reply();
  const provider = listingProvider();
  const permission = process.env.EBAY_SNAPSHOT_ENABLED === "1" && process.env.EBAY_DISPLAY_PERMISSION === "1";
  if (!provider || !permission) return reply();
  if (!getModel(modelId)) return reply();
  const cfg = configsFor(modelId).find(c => c.id === configId);
  if (!cfg) return reply();
  return reply(await readPublicEbayListings(configId, cfg.storage_gb, provider, permission));
}
