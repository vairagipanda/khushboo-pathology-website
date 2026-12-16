export type Service = {
  id: string;
  name: string;
  short: string;
  tests: string[];
  icon:
    | "blood"
    | "sugar"
    | "thyroid"
    | "heart"
    | "liver"
    | "kidney"
    | "urine"
    | "vitamin"
    | "fever"
    | "hormone"
    | "package"
    | "home";
};

export const SERVICES: Service[] = [
  {
    id: "blood-tests",
    name: "Blood Tests & Haematology",
    short:
      "Routine and specialised blood investigations performed with calibrated analysers and double-checked reporting.",
    tests: ["CBC", "ESR", "Blood Group", "Peripheral Smear", "Haemoglobin", "Platelet Count"],
    icon: "blood",
  },
  {
    id: "diabetes",
    name: "Diabetes Profile",
    short:
      "Complete sugar monitoring for diagnosis and long-term control, with fasting-friendly early morning slots.",
    tests: ["FBS", "PPBS", "RBS", "HbA1c", "Insulin (Fasting)", "Urine Sugar"],
    icon: "sugar",
  },
  {
    id: "thyroid",
    name: "Thyroid Profile",
    short:
      "Sensitive assays for thyroid screening and follow-up, reported with age-appropriate reference ranges.",
    tests: ["TSH", "T3", "T4", "FT3 / FT4", "Anti-TPO"],
    icon: "thyroid",
  },
  {
    id: "lipid",
    name: "Lipid Profile & Cardiac Risk",
    short:
      "Cholesterol and cardiac risk markers to help you and your physician stay ahead of heart disease.",
    tests: ["Total Cholesterol", "HDL / LDL", "Triglycerides", "VLDL", "CRP"],
    icon: "heart",
  },
  {
    id: "liver",
    name: "Liver Function Test (LFT)",
    short:
      "A complete picture of liver health — enzymes, proteins and bilirubin — in a single panel.",
    tests: ["SGPT / SGOT", "Bilirubin", "Alkaline Phosphatase", "Total Protein", "Albumin"],
    icon: "liver",
  },
  {
    id: "kidney",
    name: "Kidney Function Test (KFT)",
    short:
      "Renal panels for routine screening, hypertension follow-up and pre-medication checks.",
    tests: ["Urea", "Creatinine", "Uric Acid", "Electrolytes (Na/K/Cl)", "eGFR"],
    icon: "kidney",
  },
  {
    id: "urine-stool",
    name: "Urine & Stool Examination",
    short:
      "Routine and microscopic examination with careful, same-day reporting for most samples.",
    tests: ["Urine Routine", "Urine Culture*", "Pregnancy Test (UPT)", "Stool Routine", "Occult Blood"],
    icon: "urine",
  },
  {
    id: "vitamins",
    name: "Vitamin & Nutrition Panel",
    short:
      "Identify deficiencies behind fatigue, hair fall and bone pain before they become bigger problems.",
    tests: ["Vitamin D", "Vitamin B12", "Iron Studies", "Ferritin", "Calcium"],
    icon: "vitamin",
  },
  {
    id: "fever",
    name: "Fever Panel & Infections",
    short:
      "Rapid, reliable work-up for seasonal and persistent fevers so treatment can start sooner.",
    tests: ["Dengue NS1 / IgM", "Malaria", "Typhoid (Widal)", "CRP", "Blood Culture*"],
    icon: "fever",
  },
  {
    id: "hormones",
    name: "Hormone & Fertility Tests",
    short:
      "Hormonal assays for reproductive health, PCOS work-ups and antenatal care, handled with privacy.",
    tests: ["Beta hCG", "Prolactin", "FSH / LH", "Testosterone", "AMH*"],
    icon: "hormone",
  },
  {
    id: "packages",
    name: "Preventive Health Packages",
    short:
      "Curated full-body check-ups that bundle the essential tests at sensible, transparent prices.",
    tests: ["Basic Health Check", "Executive Package", "Senior Citizen", "Women's Wellness", "Pre-Employment"],
    icon: "package",
  },
  {
    id: "home-collection",
    name: "Home Sample Collection",
    short:
      "A trained phlebotomist visits your home at your chosen slot — hygienic, punctual and at no extra hassle.",
    tests: ["Doorstep Collection", "Fixed Time Slots", "Sealed Sterile Kits", "Reports on WhatsApp"],
    icon: "home",
  },
];

export const TIME_SLOTS = [
  "7:00 – 8:00 AM",
  "8:00 – 9:00 AM",
  "9:00 – 10:00 AM",
  "10:00 – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 – 1:00 PM",
  "4:00 – 5:00 PM",
  "5:00 – 6:00 PM",
  "6:00 – 7:00 PM",
  "7:00 – 8:00 PM",
] as const;

/** 24h start hour of each slot — used to hide slots already past for today */
export const SLOT_START_HOUR: Record<(typeof TIME_SLOTS)[number], number> = {
  "7:00 – 8:00 AM": 7,
  "8:00 – 9:00 AM": 8,
  "9:00 – 10:00 AM": 9,
  "10:00 – 11:00 AM": 10,
  "11:00 AM – 12:00 PM": 11,
  "12:00 – 1:00 PM": 12,
  "4:00 – 5:00 PM": 16,
  "5:00 – 6:00 PM": 17,
  "6:00 – 7:00 PM": 18,
  "7:00 – 8:00 PM": 19,
};
