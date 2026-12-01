// AEGIS Research Paper 01, v1.0. Public record examined through 27 October 2026.
export const policeCases: { id: string; source: string; name: string; visible: string; established: string; extent: string; correction: string }[] = [
  {
    id: "clearview-sweden",
    source: "https://www.imy.se/tillsyner/polismyndigheten/",
    name: "Sweden · Clearview AI",
    visible: "Supervisor acted after media reports, February 2020.",
    established: "Breaches found in February 2021. The SEK 2.5 million penalty was annulled on appeal in November 2022.",
    extent: "Extent rests on police replies. The supervisor could not determine what happened to the uploaded data.",
    correction: "Orders documented. Execution and status after appeal not established.",
  },
  {
    id: "clearview-belgium",
    source: "https://www.controleorgaan.be/files/DIO21006_Toezichtrapport_Clearview_N_00050443.pdf",
    name: "Belgium · Clearview AI",
    visible: "Supervisor acted after press, March 2020. A first inquiry was closed on an answer later found incorrect.",
    established: "Unlawful use established in February 2022, after a second press report.",
    extent: "No logs in police databases. The 78-search figure came from the vendor and could not be verified.",
    correction: "Deletion request and proof ordered. Execution not established.",
  },
  {
    id: "brussels-airport",
    source: "https://www.controleorgaan.be/files/DIO19005_Onderzoek_LPABRUNAT_Gezichtsherkenning_Publiek_N.PDF",
    name: "Belgium · Brussels Airport",
    visible: "Supervisor learned of the system from the police commissioner-general’s press interview, July 2019. It states it was not aware of it.",
    established: "No legal basis for a biometric database.",
    extent: "No logs or alert figures reported.",
    correction: "Biometric processing halted, September 2019. Deletion of snapshots not established.",
  },
  {
    id: "briefcam-france",
    source: "https://cnil.fr/fr/utilisation-briefcam-logiciels-analyse-video-par-etat-communes-la-cnil-prononce-plusieurs-mises-en-demeure",
    name: "France · BriefCam facial function",
    visible: "Controls followed the Disclose investigation, November 2023.",
    established: "One use outside the legal framework.",
    extent: "Logs expired after 365 days. The count rests on the services’ declarations.",
    correction: "Formal notices, November 2024. Execution not established.",
  },
];
