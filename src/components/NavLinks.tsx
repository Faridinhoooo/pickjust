"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WatchCount } from "./PriceWatch";

const NAV = [
  { href: "/trouver", label: "Trouver mon smartphone", short: "Trouver", match: ["/trouver", "/resultats"] },
  { href: "/catalogue", label: "Catalogue", match: ["/catalogue", "/telephone"] },
  { href: "/comparer", label: "Comparer", match: ["/comparer"] },
  { href: "/esim", label: "eSIM", match: ["/esim"] },
];

export function NavLinks() {
  const path = usePathname();
  return (
    <nav aria-label="Navigation principale" className="flex gap-0 sm:gap-1 text-[13px] sm:text-sm font-medium ml-auto overflow-x-auto whitespace-nowrap no-scrollbar -mr-2 sm:mr-0">
      {NAV.map((n) => {
        const on = n.match.some((m) => path.startsWith(m));
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={on ? "page" : undefined}
            data-nav-esim={n.href === "/esim" ? "true" : undefined}
            className={`px-1 sm:px-4 py-2 rounded-full transition-colors ${on ? "bg-ink text-on-ink" : "text-muted hover:text-text hover:bg-panel"}`}
          >
            {"short" in n ? <><span className="sm:hidden">{n.short}</span><span className="hidden sm:inline">{n.label}</span></> : n.href === "/esim" ? <span className="pj-nav-esim-mark"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M5 3h10l4 4v14H5z M9 11h6v6H9z" /></svg>eSIM</span> : n.label}
          </Link>
        );
      })}
      <WatchCount />
    </nav>
  );
}
