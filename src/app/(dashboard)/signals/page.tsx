import { Atlas } from "./atlas";
export default async function Signals({
  searchParams,
}: {
  searchParams: Promise<{ indicator?: string; country?: string }>;
}) {
  return <Atlas {...await searchParams} />;
}
