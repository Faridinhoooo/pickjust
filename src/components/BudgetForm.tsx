import { budgetInput } from "@/lib/money";

// Formulaire GET : fonctionne sans JavaScript. Le budget est transmis au questionnaire.
export function BudgetForm({ defaultValue, id = "budget" }: { defaultValue?: number; id?: string }) {
  return (
    <form action="/trouver" method="get" className="w-full max-w-xl">
      <label htmlFor={id} className="block text-[13px] font-medium text-muted mb-2">
        Mon budget maximum
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="pj-budget-field relative flex-1 rounded-[18px] bg-page shadow-[inset_0_0_0_1px_var(--line)] focus-within:shadow-[inset_0_0_0_2px_var(--ink)]">
          <input
            id={id}
            name="budget"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            required
            pattern="\s*\d[\d\s]*([.,]\d{1,2})?\s*€?\s*"
            title="Un montant en euros, par exemple 327,50"
            defaultValue={defaultValue ? budgetInput(defaultValue) : undefined}
            placeholder="400"
            aria-describedby={`${id}-aide`}
            className="w-full h-[54px] bg-transparent text-text text-[22px] font-medium pl-5 pr-11 outline-none placeholder:text-muted/60 tabular-nums"
          />
          <span aria-hidden className="absolute right-5 top-1/2 -translate-y-1/2 text-muted text-[19px] font-medium">€</span>
        </div>
        <button type="submit" className="btn btn-red h-[54px] text-base px-8">
          Trouver mon smartphone
        </button>
      </div>
      <p id={`${id}-aide`} className="text-sm text-muted mt-2">
        Frais connus inclus. La livraison peut s’ajouter.
      </p>
    </form>
  );
}
