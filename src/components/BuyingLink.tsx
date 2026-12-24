import { buyingLink, lastReference } from "@/lib/buying";
import { loadHistory } from "@/lib/price-history";
import { dateFr, euros } from "@/lib/format";

type Props = { model: { id: string; name: string; brand_name: string }; config?: { id: string; storage_gb: number } | null; condition?: string | null; today: Date; directOnly?: boolean };

export function BuyingLink({ model, config, condition, today, directOnly = false }: Props) {
  const link = buyingLink(model.id, model.brand_name, model.name, config?.storage_gb, condition);
  const ref = config ? lastReference(loadHistory(), config.id, today, link.direct ? link.kind : condition) : null;
  // La recherche générale reste dans les autres vendeurs ; préserver les liens directs et les repères historiques.
  if (directOnly && !link.direct && !ref) return null;
  return (
    <div className="grid gap-2 text-sm">
      {ref && <p className="text-muted">
        Dernier prix observé le {dateFr(ref.day)} · {ref.kind === "neuf" ? "neuf" : "reconditionné"}
        <strong className="block text-xl tabular-nums">{euros(ref.amount)}</strong>
        Ce relevé historique peut provenir d’un autre vendeur. Vérifie le prix actuel et les frais.
      </p>}
      {(!directOnly || link.direct) && <a href={link.url} target="_blank" rel="noopener noreferrer nofollow" className="btn btn-ghost min-h-[44px] text-sm !whitespace-normal text-center">
        {link.label}<span className="sr-only"> pour {model.name} (nouvel onglet)</span>
      </a>}
      {link.direct && <p className="text-xs text-muted">Vérifie le vendeur, la capacité et le prix livré sur la fiche. L’offre peut changer.</p>}
    </div>
  );
}
