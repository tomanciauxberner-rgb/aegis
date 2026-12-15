import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Act scope and timing · Scenario review",
  description:
    "Review the intended use, Annex III, the Article 6(3) exception and application dates. Follow the links to the legal texts.",
  alternates: { canonical: "/ai-act-scenarios" },
  openGraph: {
    title: "AI Act scope and timing · Scenario review",
    description:
      "Review the intended use, Annex III, the Article 6(3) exception and application dates. Follow the links to the legal texts.",
    url: "/ai-act-scenarios",
    type: "website",
  },
};

export default function ScenariosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
