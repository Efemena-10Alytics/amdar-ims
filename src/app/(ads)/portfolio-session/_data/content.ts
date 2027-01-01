export interface CareerProgramme {
  title: string;
  job: string;
  zohoCareer: string;
  tools: string[];
  hiringIn: string;
}

export interface CareerUnit {
  id: string;
  name: string;
  programmes: CareerProgramme[];
}

export const UNITS: CareerUnit[] = [
  {
    id: "data",
    name: "Data and AI Systems",
    programmes: [
      {
        title: "AI-Powered Data Analytics",
        job: "Data Analyst",
        zohoCareer: "AI-Powered Data Analytics",
        tools: ["SQL", "Excel", "Power BI", "Tableau", "Python"],
        hiringIn: "Retail, banking, the NHS",
      },
      {
        title: "Data Science and Applied AI",
        job: "Data Scientist",
        zohoCareer: "Data Science and AI",
        tools: ["Python", "SQL", "scikit-learn", "Azure ML", "LLM APIs"],
        hiringIn: "Insurance, fintech, energy",
      },
      {
        title: "Analytics Engineering",
        job: "Analytics Engineer",
        zohoCareer: "Analytics Engineering",
        tools: ["SQL", "dbt", "Snowflake", "BigQuery", "GitHub Actions"],
        hiringIn: "Retail, banking, the NHS",
      },
    ],
  },
  {
    id: "bpt",
    name: "Business and Project Transformation",
    programmes: [
      {
        title: "Business Analysis and Digital Transformation",
        job: "Business Analyst",
        zohoCareer: "Business Analysis & Digital Transformation",
        tools: ["Jira", "Confluence", "Visio", "Power BI", "SQL"],
        hiringIn: "Insurance, banking, the NHS",
      },
      {
        title: "Agile Project and Delivery Management",
        job: "Agile Delivery Manager",
        zohoCareer: "Agile project & Delivery Management",
        tools: ["Jira", "Confluence", "MS Project", "Power BI", "Scrum"],
        hiringIn: "Tech, banking, the NHS",
      },
      {
        title: "Construction Project Management",
        job: "Construction Project Manager",
        zohoCareer: "Construction Project Management",
        tools: [
          "MS Project",
          "Primavera P6",
          "Procore",
          "NEC contracts",
          "Excel",
        ],
        hiringIn: "Housing, infrastructure, energy",
      },
      {
        title: "Financial Analysis and Planning",
        job: "Financial Analyst",
        zohoCareer: "Business Analysis & Digital Transformation",
        tools: ["Excel", "Financial modelling", "Power BI", "SQL", "Anaplan"],
        hiringIn: "Retail, SaaS, public sector",
      },
    ],
  },
  {
    id: "drs",
    name: "Digital Risk Security",
    programmes: [
      {
        title: "GRC and AI Governance",
        job: "GRC Analyst",
        zohoCareer: "GRC & AI Governance",
        tools: ["ISO 27001", "UK GDPR", "NIST AI RMF", "OneTrust", "SOC 2"],
        hiringIn: "Banking, insurance, healthcare",
      },
      {
        title: "SOC and Threat Intelligence",
        job: "SOC Analyst",
        zohoCareer: "Security Operations & Threat Intelligence",
        tools: [
          "Splunk",
          "Microsoft Sentinel",
          "CrowdStrike",
          "MITRE ATT&CK",
          "Wireshark",
        ],
        hiringIn: "Banking, retail, government",
      },
      {
        title: "IT Audit, Risk and Assurance",
        job: "IT Auditor",
        zohoCareer: "IT Audit, Risk & Assurance",
        tools: ["ITGC testing", "COBIT", "ISO 27001", "SQL", "AuditBoard"],
        hiringIn: "Banking, insurance, audit firms",
      },
    ],
  },
];

export const EMPLOYERS = [
  "NHS",
  "UK Civil Service",
  "HMRC",
  "Ministry of Defence",
  "Ministry of Justice",
  "Deloitte",
  "KPMG",
  "HSBC",
  "Accenture",
  "Amazon",
  "BBC",
  "Bupa",
  "National Grid",
  "Manchester City Council",
  "United Nations",
] as const;

export const COACHES = [
  {
    name: "Mariam",
    field: "Data Analytics",
    image: "/landing-pages/tech-career/coaches/mariam.jpg",
  },
  {
    name: "Daniel",
    field: "Data Science",
    image: "/landing-pages/tech-career/coaches/danielo.jpg",
  },
  {
    name: "Julius",
    field: "Data Science",
    image: "/landing-pages/tech-career/coaches/julius.jpg",
  },
  {
    name: "Ayojesu",
    field: "Data Engineering",
    image: "/landing-pages/tech-career/coaches/ayojesu.jpg",
  },
  {
    name: "Damilare",
    field: "Financial Analytics",
    image: "/landing-pages/tech-career/coaches/damilare.jpg",
  },
  {
    name: "Oluchi",
    field: "Business Analysis",
    image: "/landing-pages/tech-career/coaches/oluchi.jpg",
  },
  {
    name: "Tolu",
    field: "Business Analysis",
    image: "/landing-pages/tech-career/coaches/tolub.jpg",
  },
  {
    name: "Hope",
    field: "Project Management",
    image: "/landing-pages/tech-career/coaches/hope.jpg",
  },
  {
    name: "Femi",
    field: "Project Management",
    image: "/landing-pages/tech-career/coaches/femi.jpg",
  },
  {
    name: "Fortune",
    field: "SOC",
    image: "/landing-pages/tech-career/coaches/fortune.jpg",
  },
  {
    name: "Rahmon",
    field: "GRC",
    image: "/landing-pages/tech-career/coaches/rahmon.jpg",
  },
  {
    name: "Sarah",
    field: "GRC",
    image: "/landing-pages/tech-career/coaches/sarah.jpg",
  },
] as const;

export type VideoProvider = "youtube" | "drive";

export interface TechCareerStory {
  name: string;
  role: string;
  context: string;
  videoId: string;
  videoProvider: VideoProvider;
  helped: string;
  quote: string;
  image: string;
}

export const STORIES: TechCareerStory[] = [
  {
    name: "Toyin",
    role: "Project Manager",
    context: "From aviation",
    videoId: "17W05oRFGEQR0zP9WHNWQVAhhIAsm4vy3",
    videoProvider: "drive",
    helped: "Her reference letter",
    quote:
      "They told me they were considering two people, but my references actually nailed it for me.",
    image: "/landing-pages/tech-career/stories/toyin.jpg",
  },
  {
    name: "Opeyemi",
    role: "Data Analyst",
    context: "UK, after a master’s",
    videoId: "dMKMkTqA1_E",
    videoProvider: "youtube",
    helped: "End-to-end UK projects",
    quote:
      "After my master's I applied and got no response at all. Now I get calls from recruiters, because the projects we do are end-to-end.",
    image: "/landing-pages/tech-career/stories/opeyemiw.jpg",
  },
  {
    name: "Sandra",
    role: "Data Protection Paralegal",
    context: "GRC and data protection",
    videoId: "1r0HQS1hldtH7TJ7Dnew26Z2b1yo48jQb",
    videoProvider: "drive",
    helped: "Real compliance work and a CV revamp",
    quote:
      "In my interview I could refer to ISO, GDPR and NIST. And the CV from the Amdari CV revamp is the CV I used for this application.",
    image: "/landing-pages/tech-career/stories/sandra.jpg",
  },
  {
    name: "Elijah",
    role: "Asset and Project Officer",
    context: "Social housing sector",
    videoId: "lTw-yw9e3yo",
    videoProvider: "youtube",
    helped: "UK work experience",
    quote:
      "The hardest part was convincing UK employers that you can do it. The icing on the cake was that UK work experience.",
    image: "/landing-pages/tech-career/stories/elijah.jpg",
  },
  {
    name: "Martha",
    role: "People HR Advisor",
    context: "University Hospitals of North Midlands NHS Trust",
    videoId: "10TgGMjH7XrvmlCCni40lSN6Xk6DeSmFl",
    videoProvider: "drive",
    helped: "Real client projects as interview examples",
    quote:
      "We worked on real company projects, using Excel and data to recommend solutions to clients. In my interview, that was exactly what I used as my examples.",
    image: "/landing-pages/tech-career/stories/martha.jpg",
  },
  {
    name: "Chinenye",
    role: "Project Manager",
    context: "UK Civil Service",
    videoId: "JP_mL0e3_0I",
    videoProvider: "youtube",
    helped: "Hands-on industry tools",
    quote:
      "I worked on various projects and learned Trello, Asana, Confluence and Jira. That's what I needed to land the job.",
    image: "/landing-pages/tech-career/stories/chinenye.jpg",
  },
  {
    name: "Pedro",
    role: "OT Security Specialist",
    context: "Sponsored role",
    videoId: "BW9-LKtVsP4",
    videoProvider: "youtube",
    helped: "CV rebuild and interview prep",
    quote:
      "The CV rebuild got me far more interviews, and interview prep helped me predict the questions.",
    image: "/landing-pages/tech-career/stories/pedro.jpg",
  },
  {
    name: "Abike",
    role: "Housing Delivery Project Coordinator",
    context: "West Northamptonshire Council",
    videoId: "1oWbRRq9CkXtC_tYy0jhUcNgkdy93YQg6",
    videoProvider: "drive",
    helped: "Practical, industry-specific projects",
    quote:
      "When they asked about my experience I could show them: I know what I'm doing, and I'll deliver.",
    image: "/landing-pages/tech-career/stories/abike.jpg",
  },
  {
    name: "Lanre",
    role: "Business Analyst",
    context: "From banking into tech",
    videoId: "1QKUQmkoLFq8yK4sGFEdmcIeksTUDq2MD",
    videoProvider: "drive",
    helped: "SQL and Power BI projects",
    quote:
      "That data experience made me stand out as a technical BA, not just a regular BA, and that is what got me the role.",
    image: "/landing-pages/tech-career/stories/lanre.jpg",
  },
  {
    name: "Anita",
    role: "Senior Business Analyst",
    context: "Business analysis",
    videoId: "OzipG-7I3bU",
    videoProvider: "youtube",
    helped: "Working like a consultant",
    quote:
      "I could defend my projects, the tools, the cost and the benefits. The only reaction I got was 'this is the person we want.'",
    image: "/landing-pages/tech-career/stories/anita.jpg",
  },
  {
    name: "Mbabah",
    role: "Pricing and Data Science Analyst",
    context: "Hour-and-a-half technical interview",
    videoId: "1SPXa4pyoegmqIqceiIjqyzzDFFLQXaLZ",
    videoProvider: "drive",
    helped: "A real project team",
    quote:
      "I wasn't talking like someone who had only done personal projects. I was talking like someone who had worked in a real team.",
    image: "/landing-pages/tech-career/stories/mbabah.jpg",
  },
];

export const FAQS = [
  {
    question: "Is the session really free?",
    answer:
      "Yes. It's free and online. Register, then confirm your seat on WhatsApp.",
  },
  {
    question: "I don't have a tech background. Is this for me?",
    answer:
      "Yes. People we've helped came from accounting, banking, aviation, care and healthcare, and got hired.",
  },
  {
    question: "Do you guarantee a job or visa sponsorship?",
    answer:
      "No one honestly can. Employers decide on hiring and sponsorship. We guarantee the work, the support, and that we keep going with you until you're hired.",
  },
  {
    question: "What happens after I register?",
    answer:
      "We take you to WhatsApp to confirm your seat, and a member of the Amdari team contacts you at the time you choose.",
  },
] as const;
