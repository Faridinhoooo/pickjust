import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { privateStoreConfig } from "@/lib/ebay-private-store";
import { EBAY_LISTING_HEADERS } from "@/lib/ebay-listings";
import { refreshEbaySnapshot } from "../../../../../scripts/ebay-snapshot-collector";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const maxDuration = 150;

const ok = (body: unknown, status:number) => NextResponse.json(body,{status,headers:EBAY_LISTING_HEADERS});
function authorized(req:Request) {
  const secret=process.env.EBAY_REFRESH_SECRET;
  if(!secret || secret.length<32 || process.env.VERCEL_ENV!=="production" || new URL(req.url).hostname!=="guidephone.fr") return false;
  const supplied=req.headers.get("authorization")??"";
  const want=Buffer.from(`Bearer ${secret}`), got=Buffer.from(supplied);
  return got.length===want.length && timingSafeEqual(got,want);
}
/** Le site public ne peut jamais déclencher Browse. Seul le job cloud autorisé, avec secret, peut revalider. */
export async function POST(req: Request) {
  if(!authorized(req) || !privateStoreConfig()) return ok({status:"disabled"},404);
  try { const result=await refreshEbaySnapshot(getDb()); return ok(result,200); }
  catch { return ok({status:"refresh unavailable"},503); }
}
