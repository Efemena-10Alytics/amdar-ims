export const ZOHO_TECH_CAREER_URL =
  "https://forms.zohopublic.com/amdariinc1/form/CybersecurityTechCareer/formperma/6zvA71kDHuOnalbyNjS-k6D616_DQ8T7i2M_caKKKbA/htmlRecords/submit";

// This Zoho form is shared with /cybersecurity, so tag the source to keep the
// two pages' leads distinguishable in Zoho.
export const ZOHO_TECH_CAREER_REFERRER = "portfolio-session";

export interface OptionItem {
  value: string;
  label: string;
}

export type QuestionOption = string | OptionItem;

// Exact option values from Zoho UK Tech Career session Dropdown3
export const TECH_CAREER_OPTIONS: string[] = [
  "Data Analytics",
  "Project Management",
  "Business Analysis",
  "Data Science",
  "Cybersecurity",
  "GRC",
];

export interface TechCareerQuestion {
  key: "country" | "visa" | "soon" | "referralSource";
  type: "text" | "chips";
  label: string;
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
  options?: QuestionOption[];
}

// Step 2 questions matching the remaining mandatory fields in Zoho UK Tech Career session
export const TECH_CAREER_QUESTIONS: TechCareerQuestion[] = [
  {
    key: "country",
    type: "text",
    label: "Country",
    placeholder: "Country of residence",
    autoComplete: "country-name",
    maxLength: 255,
  },
  {
    key: "visa",
    type: "chips",
    label: "Your current visa type",
    options: [
      "Short-Term Study Visa",
      "Student visa",
      "Dependent visa",
      "Skilled worker visa",
    ],
  },
  {
    key: "soon",
    type: "chips",
    label: "How soon would you like to land a job in the UK?",
    options: [
      { value: "within a month", label: "Within a month" },
      "1-3 months",
      "Just exploring for now",
    ],
  },
  {
    key: "referralSource",
    type: "chips",
    label: "Where did you hear about us?",
    options: [
      "Facebook/Instagram Ads",
      "Faloh",
      "Tiktok Ads",
      "Youtube",
      "Google",
      "Family and friends",
    ],
  },
];

export interface CountryDial {
  code: string;
  name: string;
  dial: string;
}

export const COUNTRY_CODES: CountryDial[] = [
  { code: "gb", name: "United Kingdom", dial: "+44" },
  { code: "ca", name: "Canada", dial: "+1" },
  { code: "ie", name: "Ireland", dial: "+353" },
  { code: "us", name: "United States", dial: "+1" },
  { code: "ng", name: "Nigeria", dial: "+234" },
  { code: "gh", name: "Ghana", dial: "+233" },
  { code: "ke", name: "Kenya", dial: "+254" },
  { code: "za", name: "South Africa", dial: "+27" },
  { code: "zw", name: "Zimbabwe", dial: "+263" },
  { code: "zm", name: "Zambia", dial: "+260" },
  { code: "ug", name: "Uganda", dial: "+256" },
  { code: "cm", name: "Cameroon", dial: "+237" },
  { code: "rw", name: "Rwanda", dial: "+250" },
  { code: "in", name: "India", dial: "+91" },
  { code: "pk", name: "Pakistan", dial: "+92" },
  { code: "ph", name: "Philippines", dial: "+63" },
  { code: "ae", name: "United Arab Emirates", dial: "+971" },
  { code: "sa", name: "Saudi Arabia", dial: "+966" },
  { code: "qa", name: "Qatar", dial: "+974" },
  { code: "de", name: "Germany", dial: "+49" },
  { code: "fr", name: "France", dial: "+33" },
  { code: "nl", name: "Netherlands", dial: "+31" },
  { code: "be", name: "Belgium", dial: "+32" },
  { code: "es", name: "Spain", dial: "+34" },
  { code: "it", name: "Italy", dial: "+39" },
  { code: "pt", name: "Portugal", dial: "+351" },
  { code: "pl", name: "Poland", dial: "+48" },
  { code: "se", name: "Sweden", dial: "+46" },
  { code: "no", name: "Norway", dial: "+47" },
  { code: "dk", name: "Denmark", dial: "+45" },
  { code: "fi", name: "Finland", dial: "+358" },
  { code: "ch", name: "Switzerland", dial: "+41" },
  { code: "at", name: "Austria", dial: "+43" },
  { code: "au", name: "Australia", dial: "+61" },
  { code: "nz", name: "New Zealand", dial: "+64" },
];
