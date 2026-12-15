import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare regulatory positions",
  description:
    "Read positions side by side and inspect their sources. Multiple authorities can agree.",
  alternates: { canonical: "/rights-graph/divergence" },
  openGraph: {
    title: "Compare regulatory positions",
    description:
      "Read positions side by side and inspect their sources. Multiple authorities can agree.",
    url: "/rights-graph/divergence",
    type: "website",
  },
};

export default function DivergenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
