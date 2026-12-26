import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { CONTACT_EMAIL } from "@/lib/site-config";

const heading = "text-[11px] font-bold uppercase tracking-[0.12em] text-muted";
/** Pied de page minimaliste : logo complet, contact, trois colonnes. Les guides par budget restent accessibles via « Guides par budget ». */
const COLUMNS: [title: string, links: [href: string, label: string][]][] = [
  ["Découvrir", [["/trouver", "Trouver mon smartphone"], ["/catalogue", "Catalogue"], ["/comparer", "Comparer"], ["/esim", "eSIM de voyage"], ["/meilleurs-smartphones", "Guides par budget"], ["/suivis", "Mes suivis de prix"]]],
  ["GuidePhone", [["/a-propos", "À propos"], ["/couverture", "Sources et méthode"], ["/classement", "Comment nous classons"], ["/contact", "Contact"]]],
  ["Informations", [["/mentions-legales", "Mentions légales"], ["/confidentialite", "Confidentialité"]]],
];
const pLink = "text-sm text-muted hover:text-text transition-colors";

export function SiteFooter() {
  return (
    <footer className="gp-site-footer mt-16 bg-page border-t border-line">
      <div className="gp-footer-content mx-auto max-w-6xl px-5 sm:px-8 py-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="gp-footer-brand col-span-2 md:col-span-1">
          <Link href="/" aria-label="GuidePhone, accueil" className="inline-flex"><Wordmark className="h-8 md:h-12" /></Link>
          <p className="mt-1 text-base font-medium">Choisir devient simple.</p>
          <p className="text-sm text-muted mt-3 leading-relaxed text-balance"><span className="block">Comparateur de smartphones</span> <span className="block">indépendant et français.</span></p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block mt-3 text-sm font-medium underline underline-offset-4 decoration-line hover:decoration-text">{CONTACT_EMAIL}</a>
        </div>
        <nav className="gp-footer-mobile-nav" aria-label="Navigation du pied de page">
          {COLUMNS.slice(0, 2).map(([title, links]) => (
            <details key={title}>
              <summary>{title}</summary>
              <ul>
                {links.filter(([href]) => href !== "/contact").map(([href, label]) => <li key={href}><Link href={href} className={pLink}>{label}</Link></li>)}
              </ul>
            </details>
          ))}
        </nav>
        <nav className="gp-footer-mobile-legal" aria-label="Informations">
          <p className={heading}>Informations</p>
          <ul>
            {COLUMNS[2][1].map(([href, label]) => <li key={href}><Link href={href} className={pLink}>{label}</Link></li>)}
            <li><Link href="/contact" className={pLink}>Contact</Link></li>
          </ul>
        </nav>
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={title} className="gp-footer-nav">
            <p className={heading}>{title}</p>
            <ul className="mt-4 space-y-2.5">
              {links.map(([href, label]) => <li key={href}><Link href={href} className={pLink}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="gp-footer-notices mx-auto max-w-6xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
          <div className="space-y-2">
            <p>© {new Date().getFullYear()} GuidePhone · Les prix peuvent changer chez le vendeur : vérifie toujours le montant final avant de payer.</p>
            <p>Partenaire affilié eSIM : GuidePhone peut percevoir une commission via un lien ou le code Simbye, sans incidence sur le classement. <Link href="/mentions-legales#remuneration" className="underline underline-offset-2 hover:text-text">En savoir plus</Link>.</p>
          </div>
          <div className="flex items-center justify-between gap-4 shrink-0">
            <span className="tabular-nums" title={process.env.NEXT_PUBLIC_SITE_COMMIT ? `Code de mise en ligne : ${process.env.NEXT_PUBLIC_SITE_COMMIT}` : undefined}>
              Version {process.env.NEXT_PUBLIC_SITE_VERSION}
            </span>
            <a href="#top" aria-label="Haut de page" title="Haut de page"
              className="inline-grid size-11 place-items-center rounded-xl border border-line bg-panel text-muted hover:text-text hover:border-current transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20V4m-7 7 7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
