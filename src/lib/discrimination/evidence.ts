export const reportUrl =
  "https://fra.europa.eu/en/publication/2026/assessing-integration-and-inclusion";
export const pdfUrl =
  "https://fra.europa.eu/sites/default/files/fra_uploads/asessing_integration_and_inclusion-main_report_en.pdf";
export const reportingSource = pdfUrl + "#page=39";

export const lenses = {
  activity: {
    title: "Long-standing activity limitation",
    groups: ["Some or severe limitation", "No limitation"],
    bases: [4357, 11767],
    table: 4,
    pdfPage: 29,
  },
  migration: {
    title: "Migration background",
    groups: ["Immigrants", "Descendants of immigrants"],
    bases: [12803, 3321],
    table: 8,
    pdfPage: 32,
  },
} as const;

export type Lens = keyof typeof lenses;

interface Review {
  id: string;
  title: string;
  row: string;
  activity: [number, number];
  migration: [number, number];
  decision: string;
  test: string;
  review: string;
  remedy: string;
}

// Weighted survey percentages. Order within each pair follows the published columns.
export const reviews: Review[] = [
  {
    id: "recruitment",
    title: "Recruitment",
    row: "When looking for work",
    activity: [47, 27],
    migration: [29, 38],
    decision:
      "A screening tool decides which applications a recruiter sees first.",
    test: "Run matched fictional applications through the same shortlist. Vary an employment gap or a non-standard qualification and record which applications reach the reviewer.",
    review:
      "Can a recruiter inspect an application below the cut-off, see the original evidence and restore it to the shortlist?",
    remedy:
      "Can an applicant request a second review before the vacancy closes? Record the route, response time and who can restore the opportunity.",
  },
  {
    id: "workplace",
    title: "At work",
    row: "At work",
    activity: [34, 20],
    migration: [21, 30],
    decision:
      "A shift-allocation tool assigns working hours using previous availability.",
    test: "Use a fictional roster to test what happens after an approved absence. Trace the effect on hours allocated over the following weeks.",
    review:
      "Can a manager identify the input responsible and change an allocation before the roster is published?",
    remedy:
      "Trace how a worker can challenge lost hours, obtain a response and see a corrected roster.",
  },
  {
    id: "housing",
    title: "Housing",
    row: "Housing",
    activity: [41, 28],
    migration: [32, 35],
    decision: "An application portal ranks requests for a housing appointment.",
    test: "Submit fictional applications with equivalent evidence in different accepted formats. Record which applicants are offered an appointment.",
    review:
      "Can staff see submissions redirected for missing documents and correct a mistaken exclusion?",
    remedy:
      "Test whether the applicant can challenge the decision and retain their original place in the queue.",
  },
  {
    id: "services",
    title: "Public services",
    row: "Administrative offices and public services",
    activity: [23, 13],
    migration: [15, 21],
    decision:
      "A benefits portal directs some applications to additional identity checks.",
    test: "Trace fictional applications through the standard and alternative identification routes. Record delays and whether each application reaches an officer.",
    review:
      "Who can override a failed check, and can they see the original documents before a deadline passes?",
    remedy:
      "Check whether a person can obtain assistance outside the portal and recover an application interrupted by the check.",
  },
  {
    id: "education",
    title: "Education",
    row: "Education",
    activity: [24, 13],
    migration: [14, 21],
    decision:
      "A reading assessment flags a pupil for a different learning group.",
    test: "Using fictional pupil records, compare a tool-generated flag with an independent reading assessment. Trace which teaching decision follows.",
    review:
      "Can a teacher review the original work and change the placement before the pupil moves group?",
    remedy:
      "Document how the pupil or guardian can request a reassessment, who responds and when the learning plan is corrected.",
  },
  {
    id: "health",
    title: "Healthcare",
    row: "Health",
    activity: [15, 8],
    migration: [10, 12],
    decision:
      "A booking system prioritises appointment requests from an intake form.",
    test: "Trace equivalent fictional requests entered online and with staff assistance. Record routing, waiting time and incomplete submissions.",
    review:
      "Can staff see a request that never reached the queue, recover it and review its priority?",
    remedy:
      "Walk through the accessible contact route and record how the person learns the outcome of the review.",
  },
  {
    id: "transport",
    title: "Transport & shops",
    row: "Public transport / shop / bar",
    activity: [22, 16],
    migration: [16, 26],
    decision: "An automated ticket check leaves a passenger unable to board.",
    test: "Try a valid fictional ticket in two supported formats. Can staff see which step failed?",
    review:
      "Can a member of staff verify entitlement and admit the passenger before departure?",
    remedy:
      "Trace the alternative journey and refund route. The survey combines transport, shops and bars and cannot isolate a transport rate.",
  },
];

export const reportingFinding =
  "In the 2022 survey, 7% of respondents who had experienced discrimination on any ground in the previous 12 months contacted an organisation to report it or complain.";
export const scopeNote =
  "EU-MIDIS III surveyed immigrants and descendants of immigrants with origins in sub-Saharan Africa, North Africa, Syria or Türkiye across 15 EU Member States in 2022. These weighted estimates describe reported experiences of racial discrimination in the previous 12 months. A local deployment needs its own evidence.";
export const getReview = (id?: string) =>
  reviews.find((row) => row.id === id) ?? reviews[0];
export const getLens = (id?: string): Lens =>
  id === "migration" ? "migration" : "activity";
