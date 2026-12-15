import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case law by sector",
  description:
    "Find decisions by sector. Assess scope and jurisdiction independently.",
  alternates: { canonical: "/rights-graph/precedents" },
  openGraph: {
    title: "Case law by sector",
    description:
      "Find decisions by sector. Assess scope and jurisdiction independently.",
    url: "/rights-graph/precedents",
    type: "website",
  },
};

export default function PrecedentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
