const commission = "European Commission";
const news = "https://digital-strategy.ec.europa.eu/en/news/";
const dpc = "Data Protection Commission · Ireland";
const press = "https://www.dataprotection.ie/en/news-media/press-releases/";
export const publicRecords = [
  {
    topic: "dsa",
    date: "2026-11-06",
    status: "Preliminary findings",
    author: commission,
    title: "TikTok · Repeated recommendations",
    fact: "The Commission raised concerns about repeated exposure to harmful content in the For You feed, including risks to minors related to mental health and body image. The announcement describes a preliminary view.",
    question:
      "After one interaction, which recommendations follow? Record the sequence and any controls offered to change it.",
    url:
      news +
      "commission-preliminarily-finds-tiktoks-you-feed-breach-digital-services-act-harmful-rabbit-holes",
  },
  {
    topic: "dsa",
    date: "2026-10-08",
    status: "Provider report updated",
    author: "Pinterest",
    title: "Pinterest · Revised transparency report",
    fact: "Pinterest lists an updated report covering January to June 2026 alongside an earlier file for the same period.",
    question:
      "Which version supports the figure you are citing? Record the file and the reporting period separately.",
    url: "https://policy.pinterest.com/en/digital-services-act-transparency",
  },
  {
    topic: "dsa",
    date: "2026-08-31",
    status: "Designation",
    author: commission,
    title: "ChatGPT, Reddit and Roblox · Different service categories",
    fact: "The Commission designated ChatGPT as a very large online search engine and Reddit and Roblox as very large online platforms. Designation alone establishes no infringement.",
    question:
      "Which service and functionality does the designation cover in your case?",
    url:
      news +
      "commission-designates-chatgpt-reddit-roblox-under-digital-services-act",
  },
  {
    topic: "dsa",
    date: "2026-08-31",
    status: "Provider report announcement",
    author: "TikTok",
    title: "TikTok · Moderation in the first half of 2026",
    fact: "TikTok announced its seventh DSA transparency report covering 1 January through 30 June 2026. Its announcement discusses moderation, including content removals and appeals.",
    question:
      "Can the published measures distinguish exposure among minors from aggregate moderation activity?",
    url: "https://newsroom.tiktok.com/digital-services-act-our-seventh-transparency-report-on-content-moderation-in-europe?lang=en-150",
  },
  {
    topic: "dsa",
    date: "2026-07-24",
    status: "Preliminary findings",
    author: commission,
    title: "TikTok · Account visibility",
    fact: "The Commission set out preliminary concerns about who can see posts from minors’ public accounts and how TikTok recommends content from 16–17-year-olds. This publication does not decide the case.",
    question:
      "Before publishing, can a child tell which people may discover the account or see the post?",
    url:
      news +
      "commission-preliminary-finds-tiktok-breach-digital-services-act-failing-ensure-safe-accounts-minors",
  },
  {
    topic: "policy",
    date: "2026-09-17",
    status: "Proposal",
    author: commission,
    title: "EU KIDS Act · Children’s access to digital services",
    fact: "The Commission proposed measures addressing risks to minors from online services and AI systems. This entry describes the proposal at publication.",
    question:
      "Which service features would fall within the proposed scope? Check the legislative file for subsequent changes before relying on the proposal.",
    url: "https://digital-strategy.ec.europa.eu/en/library/proposal-eu-kids-act-eu-keeping-internet-digital-spaces-accountable-and-trustworthy",
  },
  {
    topic: "decisions",
    date: "2023-09-15",
    status: "Decision announcement",
    author: dpc,
    title: "TikTok · Default settings and family pairing",
    fact: "The Irish authority announced its GDPR decision of 1 September 2023. Its inquiry examined the processing of children’s data from 31 July to 31 December 2020, including account defaults and family pairing.",
    question:
      "Who could change the visibility of a child’s account? Document the version and date of each setting you check.",
    url: press + "DPC-announces-345-million-euro-fine-of-TikTok",
  },
  {
    topic: "decisions",
    date: "2022-09-15",
    status: "Decision announcement",
    author: dpc,
    title: "Instagram · Contact details and account defaults",
    fact: "The Irish authority examined public disclosure of children’s contact details on business accounts and the default visibility of personal accounts held by children.",
    question:
      "Which fields become public when an account changes type? Check the screen the child sees before confirming.",
    url:
      press + "data-protection-commission-announces-decision-instagram-inquiry",
  },
  {
    topic: "edtech",
    date: "2026-12-09",
    status: "Official guidance updated",
    author: "Parcoursup · France",
    title: "Parcoursup · Who ranks the applications?",
    fact: "Parcoursup explains that the platform itself does not assess applications. Admissions committees at the programmes examine applications and the programmes send their rankings to Parcoursup.",
    question:
      "If an applicant challenges a ranking, which programme can review the assessment? Identify the actual tool used at that stage before considering AI Act classification.",
    url: "https://www.parcoursup.gouv.fr/decouvrir-parcoursup/le-vrai-du-faux-sur-parcoursup-1794",
  },
] as const;
