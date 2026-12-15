export const cases = [
  {
    key: "recruitment",
    tag: "01 / Hypothetical screening tool",
    title: "Who sees the CVs that never make the shortlist?",
    intro:
      "A recruiter reads only the top-ranked applications. Find out whether a qualified applicant who falls below the cut-off can still get a fair review before the job closes.",
    sources: [
      [
        "In EU-MIDIS III, 47% of respondents with some or severe long-standing activity limitation reported racial discrimination when looking for work in the previous 12 months. The figure was 27% for those without a limitation.",
        "FRA · 2022 survey · Table 4 · PDF p. 29",
        "https://fra.europa.eu/sites/default/files/fra_uploads/asessing_integration_and_inclusion-main_report_en.pdf#page=29",
      ],
      [
        "The French data protection authority explains why simply approving a recommendation may fall short of meaningful human review.",
        "CNIL · GDPR Article 22 FAQ · Q6–9 · 11 Dec 2026",
        "https://www.cnil.fr/fr/decisions-automatisees-quelles-regles",
      ],
    ],
    limit:
      "The survey covered selected populations across 15 EU countries. The figures do not establish an effect of AI or explain the gap. The screening example is fictional.",
    link: [
      "Open the survey comparisons",
      "/rights-graph/discrimination?sector=recruitment&lens=activity",
    ],
    tests: [
      [
        "Reproduce an exclusion",
        "In a test environment, compare two fictional applications with equivalent qualifications. Change only the format of a date. Does either record disappear from the shortlist?",
        "Record the input difference, software version, threshold and two outcomes.",
      ],
      [
        "Check who can intervene",
        "Ask a reviewer to locate the lower-ranked file, inspect the original CV and restore it to the shortlist.",
        "Record the role, information visible, action taken and time available.",
      ],
      [
        "Check whether the opportunity survives",
        "Follow a fictional request for a second review from receipt to the revised shortlist. Can the applicant still be considered before the vacancy closes?",
        "Compare the response time with the closing deadline. Record what changed.",
      ],
    ],
  },
  {
    key: "clearview",
    tag: "02 / Belgium · Clearview AI · Public record",
    title: "An authority ordered action. Can we verify what changed?",
    intro:
      "Follow the Belgian police oversight report from a search count attributed to the vendor to the steps the police were ordered to take. Decide what you can safely cite.",
    sources: [
      [
        "The report attributes a figure of 78 searches to information from Clearview. The source of a count matters when reconstructing police use.",
        "COC · DIO21006 · §15 and note 44 · PDF p. 9",
        "https://www.controleorgaan.be/files/DIO21006_Toezichtrapport_Clearview_N_00050443.pdf#page=9",
      ],
      [
        "The oversight body directed federal police to take steps to have photos and biometric data removed and to provide evidence of compliance within two months of notification.",
        "COC · Corrective measure 1 · PDF p. 16",
        "https://www.controleorgaan.be/files/DIO21006_Toezichtrapport_Clearview_N_00050443.pdf#page=16",
      ],
    ],
    limit:
      "The direction alone cannot establish that the vendor deleted the data. A later record could change the assessment.",
    link: ["Read the four police cases", "/research/police-facial-recognition"],
    tests: [
      [
        "Attribute the count",
        "Who supplied the number? What independent record would allow the count to be checked?",
        "Separate vendor correspondence from independently recorded activity.",
      ],
      [
        "Identify the duty",
        "Which party received the direction? Which acts and which evidence did the authority request?",
        "Record the measure, date of notification if known, and time limit.",
      ],
      [
        "Trace the follow-up",
        "Does a subsequent record confirm the request, its execution and the scope of deletion separately?",
        "Cite each record. Leave any unverified step open.",
      ],
    ],
  },
  {
    key: "glasses",
    tag: "03 / Smart glasses · Hypothetical encounter",
    title: "How does a bystander know whom to contact?",
    intro:
      "Someone wearing smart glasses uses a translation feature nearby. Test the route available to a person who has no account, no app and no access to the device.",
    sources: [
      [
        "The European Data Protection Board explains that bystanders may be unaware of data processing, including when a wearer uses translation or AI features.",
        "EDPB · Statement 01/2026 · §§20–22 · 13 Oct 2026",
        "https://www.edpb.europa.eu/system/files/2026-11/20261013_edpb_012026_statement_smart-glasses_en.pdf#page=4",
      ],
      [
        "The Board recommends considering several ways of informing people, including information available at the time of processing.",
        "EDPB · Statement 01/2026 · §§23–24",
        "https://www.edpb.europa.eu/system/files/2026-11/20261013_edpb_012026_statement_smart-glasses_en.pdf#page=4",
      ],
    ],
    limit:
      "This statement gives guidance across products. It does not establish how a particular device behaves or who is responsible in every situation.",
    link: ["Read the smart glasses file", "/rights-graph/smart-glasses"],
    tests: [
      [
        "Notice",
        "Using a fictional walkthrough, identify what the bystander can learn at the moment the feature is used.",
        "Record which operation is apparent and which remains unclear.",
      ],
      [
        "Identify the responsible party",
        "Can a person without an account find a contact for this specific operation?",
        "Record the public route and any step that requires signing in.",
      ],
      [
        "Test the reply",
        "Using a mock request, trace what information would be required to locate the event and explain the response.",
        "Distinguish receipt, investigation, decision and follow-up.",
      ],
    ],
  },
] as const;
