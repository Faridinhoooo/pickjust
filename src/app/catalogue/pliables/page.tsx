import type { Metadata } from "next";
import Catalogue from "../page";

// Rubrique « Pliables » du catalogue, à sa propre adresse : la page du catalogue avec le format livre et le format à clapet.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Smartphones pliables",
  description: "Tous les smartphones pliables vendus en France, format livre et format à clapet : caractéristiques sourcées, durée des correctifs de sécurité et prix relevés chez le vendeur.",
  alternates: { canonical: "/catalogue/pliables" },
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return Catalogue({ searchParams: Promise.resolve({ ...sp, forme: "pliables" }) });
}
