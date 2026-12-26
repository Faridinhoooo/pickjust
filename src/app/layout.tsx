import Audience from "@/components/Audience";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import "./retail-polish.css";
import { NavLinks } from "@/components/NavLinks";
import { LocalStats } from "@/components/LocalStats";
import { Wordmark } from "@/components/Wordmark";
import { SiteFooter } from "@/components/SiteFooter";
import { HeaderSearch } from "@/components/HeaderSearch";
import { themeInitScript } from "@/lib/theme";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FavoritesPanel } from "@/components/FavoritesPanel";
import { siteUrl } from "@/lib/site-config";

// Polices intégrées au site (licence SIL OFL) : le build ne dépend plus du téléchargement depuis Google Fonts.
const display = localFont({ src: "./fonts/outfit.woff2", weight: "100 900", variable: "--font-display", display: "swap", preload: false });
const body = localFont({ src: "./fonts/inter.woff2", weight: "100 900", variable: "--font-body", display: "swap", preload: false });

// Image de partage (1200 × 630) aux couleurs de la charte GUIDEPHONE ; le suffixe de version force les réseaux à la recharger.
const shareImage = { url: "/partage/guidephone-partage-v2.png", width: 1200, height: 630, alt: "GuidePhone — Choisir devient simple. Comparateur de smartphones indépendant et français." };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  openGraph: { type: "website", locale: "fr_FR", siteName: "GuidePhone", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage.url] },
  applicationName: "GuidePhone",
  formatDetection: { telephone: false, date: false },
  title: { default: "GuidePhone — Comparateur de smartphones indépendant", template: "%s · GuidePhone" },
  description: "Compare les smartphones selon ton budget et tes priorités. Prix relevés en France, avis sourcés et recommandations indépendantes.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* React doit retrouver la couleur SSR intacte pendant l’hydratation. */}
        <meta name="theme-color" content="#fafafa" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Photos fabricant servies par Icecat : connexion ouverte dès l'en-tête pour gagner le temps de poignée de main. */}
        <link rel="preconnect" href="https://images.icecat.biz" />
        <link rel="dns-prefetch" href="https://images.icecat.biz" />
      </head>
      <body className="premium min-h-screen flex flex-col">
        {process.env.NODE_ENV === "development" && <LocalStats />}
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn btn-secondary">
          Aller au contenu
        </a>
        <header className="bg-page/95 backdrop-blur-xl sticky top-0 z-40">
          <div className="pj-header mx-auto max-w-7xl px-4 sm:px-6 flex items-center gap-x-1 sm:gap-x-3 xl:gap-x-6 h-14 sm:h-16">
            <Link href="/" aria-label="GuidePhone, accueil" className="shrink-0">
              <Wordmark className="h-8 sm:h-9" />
            </Link>
            <HeaderSearch />
            <NavLinks />
            <div className="flex items-center shrink-0 gap-0 sm:gap-1">
              <FavoritesPanel />
              <ThemeToggle />
            </div>
          </div>
          <div className="pj-tricolore" aria-hidden="true" />
        </header>
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Audience />
      </body>
    </html>
  );
}
