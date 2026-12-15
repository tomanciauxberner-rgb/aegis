const USER_AGENT = "Aegis-Intelligence-Bot/1.0 (+https://aegis-eu.com)";

export interface VlopEntry {
  bundleId: string;
  name: string;
  designationDate: string;
  transparencyUrl: string | null;
  category: string;
}

const KNOWN_VLOPS_BUNDLE_MAP: Record<string, string | null> = {
  TikTok: "com.zhiliaoapp.musically",
  Instagram: "com.burbn.instagram",
  Facebook: "com.facebook.Facebook",
  Snapchat: "com.toyopagroup.picaboo",
  YouTube: "com.google.ios.youtube",
  X: "com.atebits.Tweetie2",
  Pinterest: "pinterest",
  LinkedIn: "com.linkedin.LinkedIn",
  "Booking.com": "com.booking.BookingApp",
  "Amazon Store": "com.amazon.Amazon",
  AliExpress: "com.alibaba.iAliexpress",
  Shein: "com.zzkko",
  Temu: "com.einnovation.temu",
  Zalando: "de.zalando.mobile",
  Wikipedia: "org.wikimedia.wikipedia",
  "Google Play": null,
  "Google Search": null,
  "Google Maps": "comgooglemaps",
  Bing: "com.microsoft.bing",
  Pornhub: null,
  Stripchat: null,
  XVideos: null,
};

export async function fetchDsaVlopList(): Promise<VlopEntry[]> {
  const url =
    "https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses";
  const res = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(20_000),
  });

  if (!res.ok) {
    throw new Error(`DSA VLOP list: HTTP ${res.status}`);
  }

  const html = await res.text();
  return parseVlopList(html);
}

// Separate the Commission designation register from provider report indexes.
const reportIndexes: Record<string, string> = {
  Pinterest:
    "https://policy.pinterest.com/en/digital-services-act-transparency",
  TikTok: "https://www.tiktok.com/safety/en/transparency/dsa-transparency",
};
function plain(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;|&#xa0;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export function parseVlopList(html: string): VlopEntry[] {
  const entries: VlopEntry[] = [];
  const seen = new Set<string>();
  for (const section of html.split(/<h2\b[^>]*>/i).slice(1)) {
    const [heading, body] = section.split(/<\/h2\s*>/i);
    if (!body) continue;
    const service = plain(heading);
    const name = Object.keys(KNOWN_VLOPS_BUNDLE_MAP).find(
      (key) => key.toLowerCase() === service.toLowerCase(),
    );
    if (!name) continue;
    const bundleId = KNOWN_VLOPS_BUNDLE_MAP[name];
    const str = plain(body);
    if (
      !bundleId ||
      seen.has(bundleId) ||
      /termination of designation|very large online search engine/i.test(str)
    )
      continue;
    const m = str.match(/\b(\d{2})\.(\d{2})\.(20\d{2})\s*:\s*designation\b/i);
    if (!m) continue;
    const designationDate = m[3] + "-" + m[2] + "-" + m[1];
    const dt = Date.parse(designationDate);
    if (
      !Number.isFinite(dt) ||
      new Date(dt).toISOString().slice(0, 10) !== designationDate
    )
      continue;
    seen.add(bundleId);
    entries.push({
      bundleId,
      name,
      designationDate,
      transparencyUrl: reportIndexes[name] ?? null,
      category: inferCategory(name),
    });
  }
  return entries;
}

// Only attribute periods stated on the link itself. Ignore unrelated nearby dates.
export function parseReportIndex(html: string, base: string) {
  const entries = new Map<
    string,
    { start: string; end: string; url: string; revision: string }
  >();
  for (const match of html.matchAll(
    /<a\b[^>]*\shref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a\s*>/gi,
  )) {
    let url: URL;
    try {
      url = new URL(match[1].replace(/&amp;/g, "&"), base);
    } catch {
      continue;
    }
    if (
      url.protocol !== "https:" ||
      !/\.(pdf|zip|xlsx|csv)$/i.test(url.pathname)
    )
      continue;
    const label = plain(match[2]);
    if (!/\bDSA\b.*\btransparency report\b/i.test(label)) continue;
    const h = label.match(/\bH([12])[\s_-]+(20\d{2})\b/i);
    if (!h) continue;
    const start = h[2] + (h[1] === "1" ? "-01-01" : "-07-01");
    const end = h[2] + (h[1] === "1" ? "-06-30" : "-12-31");
    const revision = label.match(/\bupdated\s+(\d{4}-\d{2}-\d{2})/i)?.[1] ?? "";
    if (entries.has(start) && entries.get(start)!.revision >= revision)
      continue;
    entries.set(start, { start, end, url: url.href, revision });
  }
  return Array.from(entries.values());
}

function inferCategory(name: string): string {
  const lower = name.toLowerCase();
  if (
    lower.includes("tiktok") ||
    lower.includes("snap") ||
    lower.includes("instagram") ||
    lower.includes("facebook") ||
    lower.includes("linkedin") ||
    lower.includes("pinterest") ||
    lower === "x"
  )
    return "social_media";
  if (lower.includes("youtube")) return "video_sharing";
  if (
    lower.includes("amazon") ||
    lower.includes("aliexpress") ||
    lower.includes("shein") ||
    lower.includes("temu") ||
    lower.includes("zalando") ||
    lower.includes("booking")
  )
    return "marketplace";
  if (lower.includes("google") || lower.includes("bing"))
    return "search_engine";
  if (lower.includes("wikipedia")) return "knowledge";
  if (
    lower.includes("porn") ||
    lower.includes("strip") ||
    lower.includes("xvideos")
  )
    return "adult_content";
  return "other";
}
