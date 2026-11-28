type Credential = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category: "Technical" | "Leadership & training" | "Recognition";
};

export const certificates: Credential[] = [
  { id: "cswp", title: "SOLIDWORKS Design Professional (CSWP)", issuer: "Dassault Systèmes", date: "31 Dec 2025", category: "Technical" },
  { id: "cswa", title: "SOLIDWORKS Design Associate (CSWA)", issuer: "Dassault Systèmes", date: "26 Dec 2025", category: "Technical" },
  { id: "digital-fabrication", title: "Digital Fabrication", issuer: "Creativa · ITIDA, TIEC & KAAF", date: "27 May 2025", category: "Technical" },
  { id: "cad-cam", title: "CAD/CAM · 14 hours", issuer: "Creativa · ITIDA, TIEC & KAAF", date: "17 Nov 2024", category: "Technical" },
  { id: "scurt-aero-head", title: "SCU Racing Team Aerodynamics Head Appreciation", issuer: "Faculty of Engineering, Suez Canal University", category: "Recognition" },
  { id: "eccat-motor", title: "Student Research Conference · Fourth Place", issuer: "ECCAT · Smart Motor Health Monitoring", date: "2025–2026", category: "Recognition" },
  { id: "aakruti-2024", title: "AAKRUTI Global Certificate of Excellence", issuer: "Dassault Systèmes", date: "2024", category: "Recognition" },
  { id: "eccatronics-2024", title: "Eccatronics Certificate of Achievement", issuer: "Eccatronics · Suez Canal University", date: "2023–2024", category: "Recognition" },
  { id: "solidworks-udemy", title: "Mechanical Design via SOLIDWORKS", issuer: "Udemy · 7 hours", date: "2 Jul 2025", category: "Technical" },
  { id: "aspire", title: "Aspire Leaders Program", issuer: "Aspire Institute · 40 hours", date: "Sep 2026", category: "Leadership & training" },
  { id: "gen-ai-education", title: "Gen AI for Education · Technical Enablement Week", issuer: "Egypt University of Informatics", date: "23–31 Aug 2026", category: "Leadership & training" },
  { id: "undp-y4s", title: "Youth for Sustainability Internship", issuer: "United Nations Development Programme", category: "Leadership & training" },
  { id: "ebtekar", title: "Ebtekar Agri-Green Business Bootcamp", issuer: "GIZ Egypt · Chemonics Egypt", date: "Nov 2025", category: "Leadership & training" },
  { id: "ieee-hr", title: "IEEE Student Branch · HR Team", issuer: "IEEE SCU Student Branch", date: "2023–2024", category: "Leadership & training" },
];
