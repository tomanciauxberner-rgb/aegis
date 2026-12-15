import type { Metadata } from "next";
import { GraphNav } from "@/components/layout/graph-nav";

export const metadata: Metadata = {
  title: "EU High-Risk AI Systems, Mapped — Unified Rights Graph",
  description:
    "A sourced registry of real AI systems deployed across the EU: what they do, who runs them, the fundamental rights they touch, and FRIA documentation in the sample.",
  alternates: { canonical: "/rights-graph" },
  openGraph: {
    title: "EU High-Risk AI Systems, Mapped — Unified Rights Graph",
    description:
      "Real AI systems deployed across the EU — rights touched, FRIA status, supporting records where available.",
    url: "/rights-graph",
    type: "website",
  },
};

export default function RightsGraphLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GraphNav />
      {children}
    </>
  );
}
