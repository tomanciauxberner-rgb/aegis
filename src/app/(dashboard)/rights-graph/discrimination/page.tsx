import type { Metadata } from "next";
import { getLens, getReview } from "@/lib/discrimination/evidence";
import { EvidenceDesk } from "./evidence-desk";

const url = "https://aegis-eu.com/rights-graph/discrimination";
const title = "Discrimination evidence desk";
const description =
  "Explore FRA survey evidence across seven areas of life and build a review of a specific decision, its human oversight and the route to a remedy.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: title + " | AEGIS", description, url, type: "website" },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string; lens?: string }>;
}) {
  const { sector, lens } = await searchParams;
  return <EvidenceDesk sector={getReview(sector).id} lens={getLens(lens)} />;
}
