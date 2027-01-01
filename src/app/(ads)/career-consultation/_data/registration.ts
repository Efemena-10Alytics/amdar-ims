export const ZOHO_JOB_LAB_URL =
  "https://forms.zohopublic.com/amdariinc1/form/UKJobLab1/formperma/-BAkpRKF9gmK4wOEJ56dUPEjDhg7TDK3r7xS4f9yt3o/htmlRecords/submit";

// Tag source so leads remain distinguishable in Zoho.
export const ZOHO_JOB_LAB_REFERRER = "career-consultation";

export interface OptionItem {
  value: string;
  label: string;
}

export type QuestionOption = string | OptionItem;

// Exact option values from Zoho UK Job Lab 2027 Dropdown2 ("Which career path are you interested in?")
export const JOB_LAB_CAREERS: QuestionOption[] = [
  "AI-Powered Data Analytics",
  "Analytics Engineering",
  "Data Science and AI",
  "Business Analysis & Digital Transformation",
  "Construction Project Management",
  {
    value: "Agile project & Delivery Management",
    label: "Agile Project & Delivery Management",
  },
  "IT Audit, Risk & Assurance",
  "Security Operations & Threat Intelligence",
  "GRC & AI Governance",
];

export type JobLabQuestionKey =
  | "visa"
  | "sponsor"
  | "course"
  | "help"
  | "soon"
  | "clarity"
  | "callTime"
  | "contactMethod"
  | "referralSource";

export interface JobLabQuestion {
  key: JobLabQuestionKey;
  label: string;
  options: QuestionOption[];
}

// Step 2 questions matching the remaining mandatory fields in Zoho UK Job Lab 2027 (index-4.html)
export const JOB_LAB_QUESTIONS: JobLabQuestion[] = [
  {
    key: "visa",
    label: "Your current visa status?",
    options: [
      "Short-Term Study Visa",
      "Student Visa",
      "Dependent Visa",
      "Skilled worker visa",
      "Citizen/Settled",
    ],
  },
  {
    key: "sponsor",
    label: "Will you need visa sponsorship from an employer?",
    options: ["Yes", "No"],
  },
  {
    key: "course",
    label: "Have you completed a course or certification in tech?",
    options: ["Yes", "In Progress", "No"],
  },
  {
    key: "help",
    label: "What do you need help with most right now?",
    options: [
      "Gaining work experience",
      "Landing interviews",
      "Switching career",
      "Getting sponsored",
      "Learning the skills",
    ],
  },
  {
    key: "soon",
    label: "How soon do you need to land a tech job in the UK?",
    options: [
      { value: "within 2 weeks", label: "Within 2 weeks" },
      { value: "within a month", label: "Within a month" },
      "1-3 months",
      "Just exploring for now",
    ],
  },
  {
    key: "clarity",
    label: "Would you like to book a free Clarity session before Saturday?",
    options: ["Yes", "I will wait"],
  },
  {
    key: "callTime",
    label: "When is the best time to call you?",
    options: [
      "Weekdays Morning (8am-12pm)",
      {
        value: "Weekdays afternoon (12pm -5pm)",
        label: "Weekdays Afternoon (12pm-5pm)",
      },
      {
        value: "Weekdays evening (5pm-9pm)",
        label: "Weekdays Evening (5pm-9pm)",
      },
      "Weekends Morning (8am-12pm)",
      {
        value: "Weekends afternoon (12pm -5pm)",
        label: "Weekends Afternoon (12pm-5pm)",
      },
      {
        value: "Weekends evening (5pm-9pm)",
        label: "Weekends Evening (5pm-9pm)",
      },
    ],
  },
  {
    key: "contactMethod",
    label: "How would you like to be contacted?",
    options: [
      "Phone Call",
      { value: "Whatsapp", label: "WhatsApp" },
      "Email",
    ],
  },
  {
    key: "referralSource",
    label: "How did you hear about us?",
    options: [
      { value: "Facebook/Instagram ads", label: "Facebook/Instagram Ads" },
      "TikTok Ads",
      "Google",
      "Family and Friends",
      "Faloh",
    ],
  },
];

export interface CountryDial {
  code: string;
  name: string;
  dial: string;
}

export const COUNTRIES: CountryDial[] = [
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
