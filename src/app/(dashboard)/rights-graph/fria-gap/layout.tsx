import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FRIA documentation in AEGIS",
  description:
    "Coverage within the selected sample of systems tagged high-risk.",
  alternates: { canonical: "/rights-graph/fria-gap" },
  openGraph: {
    title: "FRIA documentation in AEGIS",
    description:
      "Coverage within the selected sample of systems tagged high-risk.",
    url: "/rights-graph/fria-gap",
    type: "website",
  },
};

export default function FriaGapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
