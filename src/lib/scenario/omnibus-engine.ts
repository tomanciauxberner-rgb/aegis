// Regulatory Scenario Engine.
// All regulatory logic is DETERMINISTIC and SOURCED. No generated probabilities.
//
// STATUS: Regulation (EU) 2026/1744 (Digital Omnibus on AI) was adopted on
// 8 July 2026, published in the Official Journal on 24 July 2026 and entered
// into force on 27 July 2026. The deferred application dates are fixed calendar
// dates: the conditional standards-readiness trigger in the Commission proposal
// of November 2025 was removed by Parliament and Council during negotiation.
//
// Primary source: EUR-Lex, ELI https://eur-lex.europa.eu/eli/reg/2026/1744/oj
// (CELEX 32026R1744). Verified 24 August 2026.
//
// Each deadline carries a `confidence` marker distinguishing what is confirmed
// against the Official Journal from what rests on convergent secondary reporting.

export const SOURCES = [
  {
    id: "consolidated",
    label:
      "AI Act · consolidated text · Articles 4, 6, 26, 27, 50, 111, 113 and Annex III",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng",
  },
  {
    id: "oj",
    label:
      "Regulation (EU) 2026/1744 (Digital Omnibus on AI) — Official Journal, 24 July 2026",
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
  },
  {
    id: "aiact",
    label:
      "Regulation (EU) 2024/1689 (AI Act) — Official Journal, 12 July 2024",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
  },
  {
    id: "ec",
    label: "European Commission — Navigating the AI Act",
    url: "https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act",
  },
  {
    id: "gibson",
    label: "Gibson Dunn — commentary on the Omnibus (secondary)",
    url: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/",
  },
  {
    id: "wc",
    label: "White & Case — commentary on the Omnibus (secondary)",
    url: "https://www.whitecase.com/insight-alert/eu-agrees-digital-omnibus-deal-simplify-ai-rules",
  },
  {
    id: "iapp",
    label: "IAPP — deployer evidence gaps (secondary)",
    url: "https://iapp.org/news/a/eu-ai-act-deployer-evidence-gaps-smes-will-miss-before-2-aug-2026",
  },
  {
    id: "aesia",
    label: "AESIA (Spain) — 16 practical guides (Dec 2025)",
    url: "https://www.legalnodes.com/article/eu-ai-act-2026-updates-compliance-requirements-and-business-risks",
  },
];

export type DeployerRole = "provider" | "deployer" | "both";
export type SystemNature =
  "standalone" | "embedded_product" | "gpai" | "transparency_only" | "unsure";
export type DeadlineConfidence = "official_journal" | "convergent_secondary";

export interface AnnexIIIArea {
  code: string;
  label: string;
  note: string;
}

export const ANNEX_III_AREAS: AnnexIIIArea[] = [
  {
    code: "biometrics",
    label: "Biometrics & categorisation",
    note: "Annex III(1)",
  },
  {
    code: "critical_infra",
    label: "Critical infrastructure",
    note: "Annex III(2)",
  },
  {
    code: "education",
    label: "Education & vocational training",
    note: "Annex III(3) — incl. systems assessing children",
  },
  {
    code: "employment",
    label: "Employment, HR & worker management",
    note: "Annex III(4)",
  },
  {
    code: "essential",
    label: "Essential private & public services (credit, insurance, benefits)",
    note: "Annex III(5)",
  },
  { code: "law_enforcement", label: "Law enforcement", note: "Annex III(6)" },
  {
    code: "migration",
    label: "Migration, asylum & border control",
    note: "Annex III(7)",
  },
  {
    code: "justice",
    label: "Administration of justice & democratic processes",
    note: "Annex III(8)",
  },
  {
    code: "none",
    label: "None of these / not high-risk",
    note: "May fall outside Annex III",
  },
];

export interface ScenarioInput {
  role: DeployerRole;
  nature: SystemNature;
  annexArea: string;
  country: string;
  description?: string;
}

export interface Scenario {
  id: string;
  label: string;
  trigger: string;
  likelihood: "baseline" | "in-force" | "contingent" | "interpretive";
  deadline: string;
  deadlineNote: string;
  exposure: string;
  sourceIds: string[];
}

export interface DivergencePoint {
  question: string;
  positions: {
    stance: string;
    basis: string;
    weight: "majority" | "minority" | "contested" | "emerging";
  }[];
}

export interface ScenarioResult {
  headline: string;
  personalDeadline: string;
  deadlineConfidence: string;
  confidenceLevel: DeadlineConfidence;
  scenarios: Scenario[];
  comparisons: DivergencePoint[];
  robustActions: string[];
  caveat: string;
}

// ── Deadline resolution (sourced, deterministic) ────────────────
function resolveDeadline(
  nature: SystemNature,
  annexArea: string,
): {
  agreed: string;
  original: string;
  note: string;
  confidence: DeadlineConfidence;
} {
  if (nature === "transparency_only") {
    return {
      agreed: "2 August 2026 (in application)",
      original: "2 August 2026",
      note: "Article 50 transparency obligations applied from 2 August 2026 and were NOT deferred by the Omnibus. Only the Article 50(2) machine-readable marking requirement carries a grace period to 2 December 2026, and only for systems already placed on the market before 2 August 2026. New systems comply on placement.",
      confidence: "official_journal",
    };
  }
  if (nature === "embedded_product") {
    return {
      agreed: "2 August 2028",
      original: "2 August 2027",
      note: "High-risk AI embedded as a safety component of a regulated product (Annex I) applies from 2 August 2028 under Regulation (EU) 2026/1744. This is a fixed calendar date.",
      confidence: "official_journal",
    };
  }
  if (nature === "gpai") {
    return {
      agreed: "Already applicable (since 2 August 2025)",
      original: "2 August 2025",
      note: "GPAI model obligations, including systemic-risk models under Article 51, have been in application since 2 August 2025 under the general timetable. Check Article 111 for pre-existing models.",
      confidence: "official_journal",
    };
  }
  if (nature === "standalone" && annexArea !== "none") {
    return {
      agreed: "2 December 2027",
      original: "2 August 2026",
      note: "Stand-alone Annex III high-risk obligations, including Article 26 deployer duties and the Article 27 FRIA where it applies, run from 2 December 2027. Check transitional provisions in Article 111 for existing systems.",
      confidence: "official_journal",
    };
  }
  return {
    agreed: "Depends on classification",
    original: "2 August 2026",
    note: "If the system is not Annex III high-risk, core high-risk obligations may not apply. Article 50 transparency may still apply, and Article 4 on AI literacy applies in its form as amended by the Omnibus.",
    confidence: "official_journal",
  };
}

export function runScenarioEngine(input: ScenarioInput): ScenarioResult {
  const { nature, annexArea, role } = input;
  const dl = resolveDeadline(nature, annexArea);
  const isHighRisk = nature === "standalone" && annexArea !== "none";
  const reviewArticle27 =
    isHighRisk && annexArea !== "critical_infra" && role !== "provider";

  const scenarios: Scenario[] = [];

  // Scenario A — the enacted baseline
  scenarios.push({
    id: "in_force",
    label: "Enacted timeline (Regulation (EU) 2026/1744)",
    trigger:
      "The Digital Omnibus on AI entered into force on 27 July 2026, amending the application dates in Article 113 of the AI Act. These are fixed calendar dates.",
    likelihood: "in-force",
    deadline: dl.agreed,
    deadlineNote: dl.note,
    exposure:
      "This is the operative timeline, not a projection. The AI Act remains in force throughout: Article 5 prohibitions and Article 4 on AI literacy already apply, and the deferral of high-risk obligations is not a pause on governance.",
    sourceIds: ["oj", "aiact", "ec"],
  });

  // Scenario B — Article 27 FRIA scope
  if (reviewArticle27) {
    scenarios.push({
      id: "fria_scope",
      label: "Check Article 27 applicability to this deployment",
      trigger:
        "Verify the deployer’s status as a body governed by public law or a private entity providing public services, or a specific Annex III point 5(b) or 5(c) use. The broad sector alone cannot establish scope.",
      likelihood: "interpretive",
      deadline: dl.agreed,
      deadlineNote:
        "Check Article 6(2) status, the Annex III point 2 exclusion and Article 111 transitions.",
      exposure:
        "Record the deployer, intended purpose and supporting evidence before determining the obligation.",
      sourceIds: ["aiact", "ec"],
    });
  }

  // Scenario C — Strict national interpretation
  if (nature === "standalone" || nature === "unsure")
    scenarios.push({
      id: "strict",
      label: "Strict national interpretation",
      trigger: `A protective supervisory authority reads borderline scope expansively, pulling your system into Annex III${annexArea === "none" ? " despite an arguable exemption" : ""}.`,
      likelihood: "interpretive",
      deadline: dl.agreed,
      deadlineNote:
        "Classification, not calendar, is the risk here. A stricter reading can reclassify a system you believed was out of scope.",
      exposure: "Reassess applicable duties and record any missing evidence.",
      sourceIds: ["ec", "aesia"],
    });

  // Scenario D — Pro-innovation / sandbox
  scenarios.push({
    id: "proinnovation",
    label: "Pro-innovation / sandbox path",
    trigger:
      "You operate within a regulatory sandbox (Art. 57-61) or a Member State applies the AI Act's SME and innovation measures (Art. 62).",
    likelihood: "interpretive",
    deadline: dl.agreed,
    deadlineNote:
      "Sandbox participation can provide supervised runway and clearer expectations, but does not remove the underlying obligations.",
    exposure:
      "Check eligibility and the applicable sandbox plan with the competent authority.",
    sourceIds: ["ec"],
  });

  const comparisons: DivergencePoint[] = [
    {
      question: "Which classification checks still need evidence?",
      positions: [
        {
          stance: "Annex III and Article 6(2)",
          basis:
            "Compare the intended use to a specific listed use. Sector alone does not determine classification.",
          weight: "contested",
        },
        {
          stance: "Article 6(3) and (4)",
          basis:
            "If relying on an exception, check harm, significant influence and the statutory conditions. Profiling by an Annex III system excludes this exception. Document the assessment.",
          weight: "contested",
        },
      ],
    },
  ];
  const robustActions = [
    "Record intended use, role, applicable law, dates of first placement and first use, and significant changes. Check Articles 6, 111 and 113.",
    role === "provider"
      ? "Check the applicable provider duties under Article 16."
      : "Check the applicable deployer duties under Article 26.",
    reviewArticle27
      ? "Review Article 27 scope, including the deployer and precise use."
      : "Reassess if the role or intended use changes.",
    "Check Article 50 for relevant transparency duties, independently of high-risk classification.",
  ];
  return {
    headline:
      "Conditional review · confirm the classification and transitional rules",
    personalDeadline: dl.agreed,
    deadlineConfidence: dl.note,
    confidenceLevel: dl.confidence,
    scenarios,
    comparisons,
    robustActions,
    caveat:
      "AEGIS review prompts · 15 December 2026. Scenario assumptions are hypothetical. This tool cannot determine applicability or replace legal review.",
  };
}
