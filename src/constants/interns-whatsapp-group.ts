type ProgramKey =
  | "business_analysis"
  | "data_analytics"
  | "data_engineering"
  | "data_science"
  | "devops"
  | "ethical_hacking"
  | "grc"
  | "project_management"
  | "soc";

type CohortMonthKey =
  | "january"
  | "february"
  | "march"
  | "april"
  | "may"
  | "june"
  | "july"
  | "august"
  | "september"
  | "october"
  | "november"
  | "december";

const COHORT_MONTH_KEYS: CohortMonthKey[] = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const COHORT_MONTH_PATTERN_KEYS = [...COHORT_MONTH_KEYS].sort(
  (a, b) => b.length - a.length,
);

const INTERNS_WHATSAPP_GROUPS: Partial<
  Record<CohortMonthKey, Partial<Record<ProgramKey, string>>>
> = {
  june: {
    business_analysis:
      "https://chat.whatsapp.com/9sH8n7l2mLh1Xo5qj3u9bP?mode=gi_t",
    data_analytics:
      "https://chat.whatsapp.com/IfhrVcPBbM10227jli2S0b?mode=gi_t",
    data_engineering:
      "https://chat.whatsapp.com/G3c34zhT40L6vWvXVgWreL?mode=gi_t",
    data_science: "https://chat.whatsapp.com/IYqKx5Y3xAKETczpzSnZv1?mode=gi_t",
    devops: "https://chat.whatsapp.com/IXSIdOk0sU4E74N66JqLED?mode=gi_t",
    grc: "https://chat.whatsapp.com/FIrYDHKRWk99G8U8ZbWk9m?mode=gi_t",
    project_management: "https://chat.whatsapp.com/DzxpHbDM9dYEhb0dEH6ZS8",
    soc: "https://chat.whatsapp.com/ClRLSJDCx2g0dhCcFvRwDW?mode=gi_t",
  },
  july: {
    business_analysis:
      "https://chat.whatsapp.com/JjUBxL8KoaRB8JKqGwb9n4?s=cl&p=i&ilr=4",
    data_analytics:
      "https://chat.whatsapp.com/J6gc284xy2Q5f2WvZb45Nm?s=cl&p=i&ilr=4",
    data_engineering:
      "https://chat.whatsapp.com/CTYrcbTz1HgGijM7GbRnSi?s=cl&p=i&ilr=4",
    data_science:
      "https://chat.whatsapp.com/EVA97OLCOnc24tV94d08EL?s=cl&p=i&ilr=4",
    devops: "https://chat.whatsapp.com/EpBBf9tSPB5A8N12wR1I8r?s=cl&p=i&ilr=4",
    grc: "https://chat.whatsapp.com/JA4Ql86TRUm3gaxwOI8tTy?s=cl&p=i&ilr=4",
    project_management:
      "https://chat.whatsapp.com/DeyvLAvzwgG6M3Q2mvs5fA?s=cl&p=i&ilr=4",
    soc: "https://chat.whatsapp.com/Cz6uahPGYs18fXDnhpXFqj?s=cl&p=i&ilr=4",
  },
  august: {
    business_analysis:
      "https://chat.whatsapp.com/Hqthbj6xYldC64azPJIFnf?s=cl&p=i&ilr=4&amv=0",
    data_analytics:
      "https://chat.whatsapp.com/CClVRBU7JMUFIqW3IO8dFi?s=cl&p=i&ilr=4&amv=0",
    data_science:
      "https://chat.whatsapp.com/KlrIKOacVVr99ZbkR6p28s?s=cl&p=i&ilr=4&amv=0",
    grc: "https://chat.whatsapp.com/G8RdryHLaVaL3j5b2CY2to?s=cl&p=i&ilr=4&amv=0",
    project_management:
      "https://chat.whatsapp.com/GE0Hg5fyrZK2Kqb0CPISic?s=cl&p=i&ilr=4&amv=0",
    soc: "https://chat.whatsapp.com/GNZYL4LVOVyH9rvTeATasw?s=cl&p=i&ilr=4&amv=0",
  },
  september: {
    business_analysis:
      "https://chat.whatsapp.com/EdxxU6mLGPzIO2HSjcwhMH?mode=gi_t",
    data_analytics:
      "https://chat.whatsapp.com/CgkkAfpDfAG4Wq0IMEEx06?mode=gi_t",
    data_science: "https://chat.whatsapp.com/J8mQ3lorwsmLIOpKzTSIw9?mode=gi_t",
    grc: "https://chat.whatsapp.com/GCX1uxh54prlxjXIL6WreH?mode=gi_t",
    project_management:
      "https://chat.whatsapp.com/Hc5qGi1JWOd4K0xnG0T5c4?mode=gi_t",
    soc: "https://chat.whatsapp.com/GNNQIgYWG7Ilj2AyEieYA7?mode=gi_t",
  },
  october: {
    business_analysis:
      "https://chat.whatsapp.com/GZbHDgQh0tIE6ndatkVM8y?mode=gi_t",
    data_analytics:
      "https://chat.whatsapp.com/KC6pMUYaM6p5sxf5lwEo8g?mode=gi_t",
    data_engineering:
      "https://chat.whatsapp.com/C1sdfiOzXRf3PSWtXg5esO?mode=gi_t",
    data_science: "https://chat.whatsapp.com/DDDBQk2Lx0vKQoHpa4Lc2H?mode=gi_t",
    grc: "https://chat.whatsapp.com/lnkLFAfgd3S94zHSBwNIFU?mode=gi_t",
    project_management:
      "https://chat.whatsapp.com/K2eoyVBoxusAS5VzKiuCLB?mode=gi_t",
    soc: "https://chat.whatsapp.com/KsnW816iUyX6IS5z1TcAhq?mode=gi_t",
  },
  november: {
    business_analysis: "https://chat.whatsapp.com/IFmxgWibUD7JGwpQkzIPIY",
    data_analytics: "https://chat.whatsapp.com/DmhR3DZrXAUJSqAEe7jaqm",
    data_engineering: "https://chat.whatsapp.com/GgCEGX1fJhWIFoFoojodYS",
    data_science: "https://chat.whatsapp.com/KXHF8zMowGDSX1LfqqqX45",
    grc: "https://chat.whatsapp.com/BZ6rtR9DIsOAzz5aRVLtTp",
    project_management: "https://chat.whatsapp.com/CuLeLzL1yz8FgTMWBgvcEC",
    soc: "https://chat.whatsapp.com/LyPJFaXi3MeBEAYIBbm8AD",
  },
  december: {
    business_analysis:
      "https://chat.whatsapp.com/JG2LrAc7SN34EAp59InqLI?s=cl&p=i&mlu=4&ilr=4&iam=2",
    data_analytics:
      "https://chat.whatsapp.com/KW4Quh1kgCYKYePVZ9pv6x?s=cl&p=i&mlu=4&ilr=4&iam=2",
    data_engineering:
      "https://chat.whatsapp.com/F3940Fp83vwDXaXqDUyOmF?s=cl&p=i&mlu=4&ilr=4&iam=2",
    data_science:
      "https://chat.whatsapp.com/JxC7KYs1qFpFaG7AJhxb6G?s=cl&p=i&mlu=4&ilr=4&iam=2",
    ethical_hacking:
      "https://chat.whatsapp.com/GvFWGlqxBLc232JknwdC4h?s=cl&p=i&iam=2",
    grc: "https://chat.whatsapp.com/Et3OPJfAMQK0bD3LipnsXR?s=cl&p=i&mlu=4&ilr=4&iam=2",
    project_management:
      "https://chat.whatsapp.com/Dgn38POAXFM13IxXDd0ykX?s=cl&p=i&mlu=4&ilr=4&iam=2",
    soc: "https://chat.whatsapp.com/D7MIHpcTfQt2pPbEipJgSD?s=cl&p=i&mlu=4&ilr=4&iam=2",
  },
};

type ProgramRef = {
  slug?: string | null;
  title?: string | null;
  intern_title?: string | null;
  internship_title?: string | null;
};

type CohortRef = {
  name?: string | null;
  month?: string | null;
  year?: string | null;
  start_date?: string | null;
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getProgramHaystack(program?: ProgramRef | null): string {
  if (!program) return "";

  const internshipTitle =
    program.intern_title?.trim() ?? program.internship_title?.trim() ?? "";
  const title = program.title?.trim() ?? "";
  const slug = program.slug?.replace(/-/g, " ").trim() ?? "";

  return normalizeText(`${internshipTitle} ${title} ${slug}`);
}

function resolveProgramKey(program?: ProgramRef | null): ProgramKey | null {
  const haystack = getProgramHaystack(program);
  if (!haystack) return null;

  if (
    haystack.includes("business analysis") ||
    haystack.includes("business analyst")
  ) {
    return "business_analysis";
  }

  if (
    haystack.includes("data engineering") ||
    haystack.includes("data engineer")
  ) {
    return "data_engineering";
  }

  if (
    haystack.includes("data science") ||
    haystack.includes("data scientist")
  ) {
    return "data_science";
  }

  if (
    haystack.includes("data analytics") ||
    haystack.includes("data analyst") ||
    haystack.includes("data analysis")
  ) {
    return "data_analytics";
  }

  if (
    haystack.includes("project management") ||
    haystack.includes("project manager")
  ) {
    return "project_management";
  }

  if (haystack.includes("devops") || haystack.includes("dev ops")) {
    return "devops";
  }

  if (
    haystack.includes("ethical hacking") ||
    haystack.includes("ethical hacker") ||
    haystack.includes("penetration testing")
  ) {
    return "ethical_hacking";
  }

  if (haystack.includes("grc")) {
    return "grc";
  }

  if (
    haystack.includes("soc") ||
    haystack.includes("security operations") ||
    haystack.includes("app and cloud security") ||
    haystack.includes("cloud security")
  ) {
    return "soc";
  }

  return null;
}

function matchCohortMonthInText(value: string): CohortMonthKey | null {
  const normalized = normalizeText(value);
  if (!normalized) return null;

  for (const month of COHORT_MONTH_PATTERN_KEYS) {
    const pattern = new RegExp(`(^|\\s)${month}(\\s|$)`);
    if (pattern.test(normalized)) return month;
  }

  return null;
}

function resolveCohortMonthKey(
  cohort?: CohortRef | null,
): CohortMonthKey | null {
  if (!cohort) return null;

  const fromMonth = cohort.month ? matchCohortMonthInText(cohort.month) : null;
  if (fromMonth) return fromMonth;

  const fromName = cohort.name ? matchCohortMonthInText(cohort.name) : null;
  if (fromName) return fromName;

  if (cohort.start_date?.trim()) {
    const date = new Date(`${cohort.start_date.trim()}T12:00:00`);
    if (!Number.isNaN(date.getTime())) {
      return COHORT_MONTH_KEYS[date.getMonth()] ?? null;
    }
  }

  return null;
}

/** Resolves the interns WhatsApp community link for a cohort + program enrollment. */
export function getInternsWhatsappGroupUrl(
  program?: ProgramRef | null,
  cohort?: CohortRef | null,
): string | null {
  const cohortMonth = resolveCohortMonthKey(cohort);
  const programKey = resolveProgramKey(program);

  if (!cohortMonth || !programKey) return null;

  return INTERNS_WHATSAPP_GROUPS[cohortMonth]?.[programKey] ?? null;
}
