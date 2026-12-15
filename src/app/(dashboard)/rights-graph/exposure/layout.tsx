import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FRIA records and regulatory topics",
  description: "Two separate views of the AEGIS sample.",
  alternates: { canonical: "/rights-graph/exposure" },
  openGraph: {
    title: "FRIA records and regulatory topics",
    description: "Two separate views of the AEGIS sample.",
    url: "/rights-graph/exposure",
    type: "website",
  },
};

export default function ExposureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
