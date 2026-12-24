"use client";

import { useEffect, useState } from "react";
import { ebayExpiryMs, selectPublicEbayListings, type EbayListing } from "@/lib/ebay-listings";
import { euros } from "@/lib/format";
import { searchQuery } from "@/lib/shop-links";

type Props = { modelId: string; configId: string; brand: string; model: string; storageGb: number };
const conditionLabel: Record<EbayListing["condition"], string> = { neuf: "Neuf", reconditionne: "Reconditionné", occasion: "Occasion" };
const dateFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });

/** Bloc indépendant : aucune donnée eBay ne remonte vers le classement ou les autres prix. */
export function EbayListings({ modelId, configId, brand, model, storageGb }: Props) {
  const [rows, setRows] = useState<EbayListing[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    let expiry: ReturnType<typeof setTimeout>;
    let lastAttempt = -Infinity;
    let inFlight = false;
    let effectiveNow = () => Date.now();
    const expire = () => {
      if (!alive) return;
      setRows(old => old.filter(r => ebayExpiryMs(r) > effectiveNow()));
    };
    const load = async () => {
      if (!alive || inFlight || Date.now() - lastAttempt < 60_000) return;
      lastAttempt = Date.now();
      inFlight = true;
      try {
        const qs = new URLSearchParams({ modele: modelId, capacite: configId });
        const started = performance.now();
        const res = await fetch("/api/ebay/offres?" + qs, { cache: "no-store", signal: controller.signal });
        if (!res.ok) throw new Error("Indisponible");
        const body = await res.json();
        if (!alive) return;
        // Tenir compte de l'heure du serveur et de la durée du trajet : une horloge
        // cliente en retard ne doit jamais allonger la fenêtre de fraîcheur.
        const received = performance.now();
        const serverNow = Date.parse(body.serverNow);
        if (!Number.isFinite(serverNow)) throw new Error("Date non vérifiable");
        const safeBase = serverNow + Math.max(0, received - started);
        effectiveNow = () => Math.max(Date.now(), safeBase + Math.max(0, performance.now() - received));
        const now = new Date(effectiveNow());
        const current = selectPublicEbayListings(body.listings, configId, storageGb, now, true);
        setRows(current);
        clearTimeout(expiry);
        if (current.length) {
          const next = Math.min(...current.map(ebayExpiryMs));
          const scheduleExpiry = () => {
            if (!alive) return;
            expire();
            const future = current.map(ebayExpiryMs).filter(t => t > effectiveNow());
            if (future.length) expiry = setTimeout(scheduleExpiry, Math.max(0, Math.min(...future) - effectiveNow()));
          };
          expiry = setTimeout(scheduleExpiry, Math.max(0, next - now.getTime()));
        }
      } catch {
        if (alive) setRows([]);
      } finally { inFlight = false; }
    };
    const resume = () => {
      if (document.visibilityState === "visible") {
        expire();
        void load();
      }
    };
    void load();
    window.addEventListener("focus", resume);
    document.addEventListener("visibilitychange", resume);
    return () => {
      alive = false;
      controller.abort();
      clearTimeout(expiry);
      window.removeEventListener("focus", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [modelId, configId, storageGb]);

  const search = "https://www.ebay.fr/sch/i.html?_nkw=" + encodeURIComponent(searchQuery(brand, model, storageGb));
  // Vérification au rendu additionnelle pour les futurs rerenders après expiration.
  const current = rows.filter(r => r.configId === configId && ebayExpiryMs(r) > Date.now());
  return (
    <section aria-labelledby="ebay-offres-titre" className="mt-3 bg-panel border border-line rounded-xl p-3 sm:p-4 scroll-mt-24">
      <h3 id="ebay-offres-titre" className="text-base sm:text-lg font-semibold">Offres sur eBay</h3>
      <p className="text-sm text-muted mt-1">Annonces séparées des prix comparés par GuidePhone.</p>
      {current.length ? (
        <ul className="grid gap-2 sm:grid-cols-2 mt-2">
          {current.map(r => {
            const total = r.shipping !== null && r.mandatoryFees !== null ? r.price + r.shipping + r.mandatoryFees : null;
            return (
              <li key={r.url} className="bg-panel-2 rounded-xl p-3">
                <p className="text-sm font-semibold">{conditionLabel[r.condition]} · {r.storageGb} Go</p>
                <p className="text-xl font-bold tabular-nums mt-1">{euros(total ?? r.price)}</p>
                <p className="text-xs text-muted">{total === null ? "Prix affiché, total à confirmer" : "Total constaté au relevé"}</p>
                <p className="text-xs text-muted mt-1">Relevé le {dateFormat.format(new Date(r.checked_at))} · Vérifie prix et disponibilité sur eBay.</p>
                <a className="inline-flex items-center min-h-11 text-sm font-semibold underline underline-offset-2" href={r.url} target="_blank" rel="noopener noreferrer nofollow">Voir l’annonce sur eBay <span className="sr-only">(nouvel onglet)</span></a>
              </li>
            );
          })}
        </ul>
      ) : <p className="text-sm text-muted mt-1">Aucune annonce vérifiée pour cette capacité.</p>}
      <a className="inline-flex items-center min-h-11 text-sm font-semibold underline underline-offset-2 break-words" href={search} target="_blank" rel="noopener noreferrer nofollow">Rechercher sur eBay <span className="sr-only"> {model} {storageGb} Go</span> <span className="sr-only">(nouvel onglet)</span></a>
    </section>
  );
}
