/**
 * Amdari's own vacancies, from the API's public careers endpoints
 * (`GET /hr/jobs`). Distinct from `src/features/jobs`, which is the external
 * tech job board.
 */

export type CareersRole = {
  id: number;
  slug: string;
  title: string;
  detail_title: string;
  department: string;
  employment_type: string | null;
  workplace: string | null;
  location: string | null;
  experience_level: string | null;
  years_experience: string | null;
  openings: number;
  work_days: string | null;
  work_time: string | null;
  show_salary: boolean;
  /** Absent entirely unless the role publishes its band. */
  salary?: { min: string | null; max: string | null; currency: string | null };
  about_role: string | null;
  sections: { heading: string; bullets: string[] }[];
  deadline: string | null;
  status: string;
  is_accepting_applications: boolean;
  application_settings: {
    require_cv: boolean;
    require_portfolio_link: boolean;
    ask_cover_letter: boolean;
  };
  created_at: string | null;
  updated_at: string | null;
};

export type OpenRolesResponse = {
  jobs: CareersRole[];
  /** Built from the roles actually open, so the chips never show empty ones. */
  departments: string[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more_pages: boolean;
  };
};

/** Everything the two-step apply form collects. */
export type ApplicationInput = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  location: string;
  linkedin_url?: string;
  years_experience?: string;
  availability_start?: string;
  remote_available?: string;
  salary_expectation?: string;
  nysc_status?: string;
  relevant_experience?: string;
  relevant_skills?: string;
  industry_experience?: string;
  edtech_familiarity?: string;
  cover_letter?: string;
  portfolio_link?: string;
  cv?: File | null;
  video?: File | null;
  portfolio_file?: File | null;
  confirm_accurate?: boolean;
};
