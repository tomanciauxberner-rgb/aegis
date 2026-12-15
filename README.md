# AEGIS

Independent fundamental rights research and review tools. [Public site](https://aegis-eu.com) · [Sources](https://aegis-eu.com/methodology) · [Changes and feed status](https://aegis-eu.com/overview).

## Evidence release · 15 December 2026

The landing page offers three source-linked reviews. Public survey observations come from src/lib/fra/data.ts. The separate EU-MIDIS III desk uses src/lib/discrimination/evidence.ts. Edition, wave and publication are distinct. Use /api/indicators?format=csv for the release register. Filters include indicator, country, population, topic and year. The map API requires a unique series. The legacy score, child ranking and age gap routes return 410. Country endpoints provide context only.

To publish a survey revision, retrieve the primary table, compare the population, geography, period, denominator and unit, record the page and limitations, update the edition and test fixtures, and document the correction on /overview. Preserve older releases in Git. Signals ingested by the shared inserter are inactive candidates. A literal text match is insufficient evidence of the correct denominator. Inspect supporting material before promoting any finding. Existing stored rows have not been rewritten. Source logs indicate retrieval activity, not the age of the underlying material.

## Legal review

[Consolidated AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng) · [Amendment](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng). Check Articles 6, 27, 111 and 113 before applying the Annex III timetable. FRIA exports are drafts. For manually entered assessment risks only, the ordinal likelihood and severity inputs run from 1 to 5. Their product is grouped at 3, 6, 12 and 20. This editorial matrix does not estimate probability or legal classification.

## Data flows

Landing notes and guest Studio drafts remain in browser memory. Signed-in Studio drafts use the assessment service. Optional AI selection sends the submitted scenario to Anthropic and accepts only indices into fixed review questions. New analyses are no longer persisted by that route. Document extraction and other assisted features may also send content to Anthropic. Use public or fictional material. The site uses Vercel Analytics. See the [privacy notice](https://aegis-eu.com/legal/privacy).

## Development

Use Node 22.13+ and npm ci. Configure Supabase, DATABASE_URL, CRON_SECRET and optional ANTHROPIC_API_KEY in the deployment environment. Use npm test for local regressions, npm run build to compile and npm run dev for development. Scheduled imports are listed in vercel.json and require bearer authentication.

## License

AGPL v3 — Any derivative work that is deployed publicly must remain open source under the same terms. This ensures that improvements made to AEGIS by any actor remain available to the commons.

---
