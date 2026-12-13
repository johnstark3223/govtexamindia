// Sample data only. Replace with real records when a data source is connected.
export type Scope = "central" | "state";

type Base = {
  id: string;
  title: string;
  org: string;
  post: string;
  scope: Scope;
  /** "All India" for central exams, the state name otherwise. */
  state: string;
  vacancies: number;
};

export type FormItem = Base & {
  startDate: string;
  lastDate: string;
  qualification: string;
  fee: string;
  ageLimit: string;
};

export type AdmitItem = Base & {
  availableFrom: string;
  examDate: string;
  /** "exam-city" means only the exam city slip is out, not the admit card. */
  stage: "admit-card" | "exam-city";
};

export type AnswerKeyItem = Base & {
  releasedOn: string;
  examDate: string;
  keyType: "Provisional" | "Final";
  objectionTill?: string;
};

export type ResultItem = Base & {
  declaredOn: string;
  examDate: string;
  stage: string;
};

export const forms: FormItem[] = [
  {
    id: "ssc-cgl-2026",
    title: "SSC CGL 2026",
    org: "Staff Selection Commission",
    post: "Group B & C Posts",
    scope: "central",
    state: "All India",
    vacancies: 14582,
    startDate: "2026-11-25",
    lastDate: "2026-12-24",
    qualification: "Graduate",
    fee: "₹100 (Gen/OBC), Nil (SC/ST/Women)",
    ageLimit: "18–32 years",
  },
  {
    id: "ibps-clerk-xvi",
    title: "IBPS Clerk XVI",
    org: "Institute of Banking Personnel Selection",
    post: "Customer Service Associate",
    scope: "central",
    state: "All India",
    vacancies: 6128,
    startDate: "2026-11-20",
    lastDate: "2026-12-16",
    qualification: "Graduate",
    fee: "₹850 (Gen/OBC), ₹175 (SC/ST)",
    ageLimit: "20–28 years",
  },
  {
    id: "up-police-constable-2026",
    title: "UP Police Constable Bharti 2026",
    org: "UP Police Recruitment & Promotion Board",
    post: "Constable (Civil Police)",
    scope: "state",
    state: "Uttar Pradesh",
    vacancies: 19220,
    startDate: "2026-12-05",
    lastDate: "2027-01-10",
    qualification: "12th pass",
    fee: "₹400",
    ageLimit: "18–25 years",
  },
  {
    id: "rrb-ntpc-2026",
    title: "RRB NTPC Graduate Level 2026",
    org: "Railway Recruitment Board",
    post: "Station Master, Goods Guard, Clerk",
    scope: "central",
    state: "All India",
    vacancies: 8113,
    startDate: "2026-12-01",
    lastDate: "2027-01-05",
    qualification: "Graduate",
    fee: "₹500 (Gen/OBC), ₹250 (SC/ST/Women)",
    ageLimit: "18–33 years",
  },
  {
    id: "bpsc-tre-4",
    title: "Bihar BPSC TRE 4.0",
    org: "Bihar Public Service Commission",
    post: "School Teacher (Class 1–12)",
    scope: "state",
    state: "Bihar",
    vacancies: 25000,
    startDate: "2026-12-10",
    lastDate: "2027-01-15",
    qualification: "Graduate with B.Ed / D.El.Ed",
    fee: "₹750",
    ageLimit: "21–37 years",
  },
  {
    id: "rsmssb-patwari-2026",
    title: "Rajasthan Patwari Bharti 2026",
    org: "Rajasthan Staff Selection Board",
    post: "Patwari",
    scope: "state",
    state: "Rajasthan",
    vacancies: 3705,
    startDate: "2026-11-28",
    lastDate: "2026-12-27",
    qualification: "Graduate with computer certificate",
    fee: "₹600 (Gen), ₹400 (Reserved)",
    ageLimit: "18–40 years",
  },
  {
    id: "upsc-nda-1-2027",
    title: "UPSC NDA & NA (I) 2027",
    org: "Union Public Service Commission",
    post: "Army, Navy & Air Force Cadets",
    scope: "central",
    state: "All India",
    vacancies: 406,
    startDate: "2026-12-09",
    lastDate: "2026-12-30",
    qualification: "12th pass",
    fee: "₹100 (Gen/OBC), Nil (SC/ST/Women)",
    ageLimit: "16.5–19.5 years",
  },
  {
    id: "mppsc-sse-2027",
    title: "MPPSC State Service Exam 2027",
    org: "Madhya Pradesh Public Service Commission",
    post: "Deputy Collector, DSP & others",
    scope: "state",
    state: "Madhya Pradesh",
    vacancies: 158,
    startDate: "2026-12-12",
    lastDate: "2027-01-11",
    qualification: "Graduate",
    fee: "₹500 (Gen), ₹250 (Reserved)",
    ageLimit: "21–40 years",
  },
];

export const admitCards: AdmitItem[] = [
  {
    id: "ssc-chsl-tier1-admit",
    title: "SSC CHSL 2026 Tier I",
    org: "Staff Selection Commission",
    post: "LDC, JSA, DEO",
    scope: "central",
    state: "All India",
    vacancies: 3131,
    availableFrom: "2026-12-08",
    examDate: "2026-12-18",
    stage: "admit-card",
  },
  {
    id: "rrb-group-d-admit",
    title: "RRB Group D 2026",
    org: "Railway Recruitment Board",
    post: "Track Maintainer, Helper, Pointsman",
    scope: "central",
    state: "All India",
    vacancies: 32438,
    availableFrom: "2026-12-10",
    examDate: "2026-12-22",
    stage: "exam-city",
  },
  {
    id: "uppsc-pcs-pre-admit",
    title: "UPPSC PCS Prelims 2026",
    org: "Uttar Pradesh Public Service Commission",
    post: "SDM, DSP, BDO & others",
    scope: "state",
    state: "Uttar Pradesh",
    vacancies: 220,
    availableFrom: "2026-12-06",
    examDate: "2026-12-20",
    stage: "admit-card",
  },
  {
    id: "sbi-po-mains-admit",
    title: "SBI PO Mains 2026",
    org: "State Bank of India",
    post: "Probationary Officer",
    scope: "central",
    state: "All India",
    vacancies: 541,
    availableFrom: "2026-12-11",
    examDate: "2026-12-19",
    stage: "admit-card",
  },
  {
    id: "mp-police-constable-admit",
    title: "MP Police Constable 2026",
    org: "MP Employees Selection Board",
    post: "Constable (GD)",
    scope: "state",
    state: "Madhya Pradesh",
    vacancies: 7500,
    availableFrom: "2026-12-12",
    examDate: "2026-12-28",
    stage: "exam-city",
  },
  {
    id: "haryana-cet-admit",
    title: "Haryana CET Group C 2026",
    org: "Haryana Staff Selection Commission",
    post: "Group C Posts",
    scope: "state",
    state: "Haryana",
    vacancies: 12000,
    availableFrom: "2026-12-09",
    examDate: "2026-12-21",
    stage: "admit-card",
  },
];

export const answerKeys: AnswerKeyItem[] = [
  {
    id: "ssc-mts-key",
    title: "SSC MTS & Havaldar 2026",
    org: "Staff Selection Commission",
    post: "Multi Tasking Staff, Havaldar",
    scope: "central",
    state: "All India",
    vacancies: 8326,
    releasedOn: "2026-12-11",
    examDate: "2026-11-24",
    keyType: "Provisional",
    objectionTill: "2026-12-16",
  },
  {
    id: "ctet-dec-key",
    title: "CTET December 2026",
    org: "Central Board of Secondary Education",
    post: "Teacher Eligibility (Paper I & II)",
    scope: "central",
    state: "All India",
    vacancies: 0,
    releasedOn: "2026-12-12",
    examDate: "2026-12-06",
    keyType: "Provisional",
    objectionTill: "2026-12-15",
  },
  {
    id: "rpsc-ras-pre-key",
    title: "RPSC RAS Prelims 2026",
    org: "Rajasthan Public Service Commission",
    post: "RAS, RPS & allied services",
    scope: "state",
    state: "Rajasthan",
    vacancies: 733,
    releasedOn: "2026-12-07",
    examDate: "2026-11-29",
    keyType: "Final",
  },
  {
    id: "bihar-police-key",
    title: "Bihar Police Constable 2026",
    org: "Central Selection Board of Constable",
    post: "Constable",
    scope: "state",
    state: "Bihar",
    vacancies: 19838,
    releasedOn: "2026-12-10",
    examDate: "2026-11-30",
    keyType: "Provisional",
    objectionTill: "2026-12-17",
  },
  {
    id: "ibps-po-pre-key",
    title: "IBPS PO Prelims 2026",
    org: "Institute of Banking Personnel Selection",
    post: "Probationary Officer",
    scope: "central",
    state: "All India",
    vacancies: 4455,
    releasedOn: "2026-12-05",
    examDate: "2026-11-21",
    keyType: "Final",
  },
  {
    id: "mahatet-key",
    title: "Maharashtra TET 2026",
    org: "Maharashtra State Council of Examination",
    post: "Teacher Eligibility (Paper I & II)",
    scope: "state",
    state: "Maharashtra",
    vacancies: 0,
    releasedOn: "2026-12-09",
    examDate: "2026-11-22",
    keyType: "Provisional",
    objectionTill: "2026-12-14",
  },
];

export const results: ResultItem[] = [
  {
    id: "upsc-cse-mains-result",
    title: "UPSC Civil Services Mains 2026",
    org: "Union Public Service Commission",
    post: "IAS, IPS, IFS & others",
    scope: "central",
    state: "All India",
    vacancies: 979,
    declaredOn: "2026-12-09",
    examDate: "2026-09-18",
    stage: "Mains",
  },
  {
    id: "ssc-gd-final-result",
    title: "SSC GD Constable 2026",
    org: "Staff Selection Commission",
    post: "Constable (General Duty)",
    scope: "central",
    state: "All India",
    vacancies: 39481,
    declaredOn: "2026-12-11",
    examDate: "2026-08-05",
    stage: "Final",
  },
  {
    id: "up-lekhpal-result",
    title: "UPSSSC Lekhpal 2026",
    org: "UP Subordinate Services Selection Commission",
    post: "Rajasva Lekhpal",
    scope: "state",
    state: "Uttar Pradesh",
    vacancies: 7994,
    declaredOn: "2026-12-08",
    examDate: "2026-09-27",
    stage: "Written",
  },
  {
    id: "rrb-alp-cbt2-result",
    title: "RRB ALP CBT 2 2026",
    org: "Railway Recruitment Board",
    post: "Assistant Loco Pilot",
    scope: "central",
    state: "All India",
    vacancies: 9970,
    declaredOn: "2026-12-04",
    examDate: "2026-10-12",
    stage: "CBT 2",
  },
  {
    id: "bpsc-70-pre-result",
    title: "BPSC 72nd CCE Prelims",
    org: "Bihar Public Service Commission",
    post: "SDM, DSP & allied services",
    scope: "state",
    state: "Bihar",
    vacancies: 1250,
    declaredOn: "2026-12-12",
    examDate: "2026-10-25",
    stage: "Prelims",
  },
  {
    id: "gpsc-class12-result",
    title: "GPSC Class 1 & 2 Prelims 2026",
    org: "Gujarat Public Service Commission",
    post: "Deputy Collector, DySP & others",
    scope: "state",
    state: "Gujarat",
    vacancies: 244,
    declaredOn: "2026-12-06",
    examDate: "2026-10-18",
    stage: "Prelims",
  },
];
