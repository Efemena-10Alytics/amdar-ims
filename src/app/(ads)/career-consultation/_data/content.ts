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
    name: "Efemena Ikpro",
    title: "Co-Founder, Amdari",
    image: "/landing-pages/job-lab/coaches/efemena.jpg",
  },
  {
    name: "Omowunmi Victoria Samson",
    title: "Co-Founder and CTBO, Amdari",
    image: "/landing-pages/job-lab/coaches/omowunmi.jpg",
  },
  {
    name: "Blessing Enagbare",
    title: "Customer Experience Operations Lead, Amdari",
    image: "/landing-pages/job-lab/coaches/blessing.jpg",
  },
] as const;

export const LESSONS = [
  "Why your CV isn't getting callbacks",
  "How to get shortlisted, fast",
  "How to answer the questions that decide offers",
  "Your next step to getting hired",
] as const;

export const OUTCOMES = [
  {
    title: "A CV that gets callbacks",
    text: "Your CV rebuilt live to pass the screening and show the results employers look for.",
    tags: ["ATS keywords", "Impact bullets", "UK format"],
  },
  {
    title: "A LinkedIn recruiters find",
    text: "The headline, skills and keywords that put you in recruiter searches.",
    tags: ["Headline", "Keywords", "Recruiter search"],
  },
  {
    title: "Jobs before everyone else",
    text: "Where UK roles are posted first, and how to find sponsor-ready employers.",
    tags: ["Hidden job market", "Sponsor register", "Job alerts"],
  },
  {
    title: "Applications that get shortlisted",
    text: "Tailor every application in minutes so it matches the job advert.",
    tags: ["Tailoring", "Cover letters", "Supporting statements"],
  },
  {
    title: "Answers that win the offer",
    text: "Answer competency and technical questions with proof from real work.",
    tags: ["STAR method", "Competency questions", "Your project stories"],
  },
  {
    title: "Your next step to getting hired",
    text: "Leave with a clear plan for the next 30 days of your job search.",
    tags: ["30-day plan", "Live Q&A", "Coach feedback"],
  },
] as const;

export const PAIN_POINTS = [
  "Your CV isn't getting past the first screening.",
  "You've sent hundreds of applications and heard nothing back.",
  "You get interviews, but never the offer.",
  "You need a role that can sponsor you, and time is running out.",
] as const;

export const FAQS = [
  {
    question: "Is Job Lab really free?",
    answer:
      "Yes. It's free, live and online, on Saturdays. Register, then confirm your seat on WhatsApp.",
  },
  {
    question: "Who is Job Lab for?",
    answer:
      "Anyone job-hunting in tech in the UK, Europe or North America: whether you're switching career, just finished a course, or getting interviews but no offers.",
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

export type VideoProvider = "youtube" | "drive";

export interface StoryItem {
  image: string;
  name: string;
  role: string;
  context: string;
  videoId: string;
  videoProvider: VideoProvider;
  helpedBy: string;
  quote: string;
}

export const STORIES: StoryItem[] = [
  {
    image: "/landing-pages/job-lab/stories/toyin.jpg",
    name: "Toyin",
    role: "Project Manager",
    context: "From aviation",
    videoId: "17W05oRFGEQR0zP9WHNWQVAhhIAsm4vy3",
    videoProvider: "drive",
    helpedBy: "Her reference letter",
    quote:
      "They told me they were considering two people, but my references actually nailed it for me.",
  },
  {
    image: "/landing-pages/job-lab/stories/opeyemiw.jpg",
    name: "Opeyemi",
    role: "Data Analyst",
    context: "UK, after a master’s",
    videoId: "dMKMkTqA1_E",
    videoProvider: "youtube",
    helpedBy: "End-to-end UK projects",
    quote:
      "After my master's I applied and got no response at all. Now I get calls from recruiters, because the projects we do are end-to-end.",
  },
  {
    image: "/landing-pages/job-lab/stories/sandra.jpg",
    name: "Sandra",
    role: "Data Protection Paralegal",
    context: "GRC and data protection",
    videoId: "1r0HQS1hldtH7TJ7Dnew26Z2b1yo48jQb",
    videoProvider: "drive",
    helpedBy: "Real compliance work and a CV revamp",
    quote:
      "In my interview I could refer to ISO, GDPR and NIST. And the CV from the Amdari CV revamp is the CV I used for this application.",
  },
  {
    image: "/landing-pages/job-lab/stories/elijah.jpg",
    name: "Elijah",
    role: "Asset and Project Officer",
    context: "Social housing sector",
    videoId: "lTw-yw9e3yo",
    videoProvider: "youtube",
    helpedBy: "UK work experience",
    quote:
      "The hardest part was convincing UK employers that you can do it. The icing on the cake was that UK work experience.",
  },
  {
    image: "/landing-pages/job-lab/stories/martha.jpg",
    name: "Martha",
    role: "People HR Advisor",
    context: "University Hospitals of North Midlands NHS Trust",
    videoId: "10TgGMjH7XrvmlCCni40lSN6Xk6DeSmFl",
    videoProvider: "drive",
    helpedBy: "Real client projects as interview examples",
    quote:
      "We worked on real company projects, using Excel and data to recommend solutions to clients. In my interview, that was exactly what I used as my examples.",
  },
  {
    image: "/landing-pages/job-lab/stories/chinenye.jpg",
    name: "Chinenye",
    role: "Project Manager",
    context: "UK Civil Service",
    videoId: "JP_mL0e3_0I",
    videoProvider: "youtube",
    helpedBy: "Hands-on industry tools",
    quote:
      "I worked on various projects and learned Trello, Asana, Confluence and Jira. That's what I needed to land the job.",
  },
  {
    image: "/landing-pages/job-lab/stories/pedro.jpg",
    name: "Pedro",
    role: "OT Security Specialist",
    context: "Sponsored role",
    videoId: "BW9-LKtVsP4",
    videoProvider: "youtube",
    helpedBy: "CV rebuild and interview prep",
    quote:
      "The CV rebuild got me far more interviews, and interview prep helped me predict the questions.",
  },
  {
    image: "/landing-pages/job-lab/stories/abike.jpg",
    name: "Abike",
    role: "Housing Delivery Project Coordinator",
    context: "West Northamptonshire Council",
    videoId: "1oWbRRq9CkXtC_tYy0jhUcNgkdy93YQg6",
    videoProvider: "drive",
    helpedBy: "Practical, industry-specific projects",
    quote:
      "When they asked about my experience I could show them: I know what I'm doing, and I'll deliver.",
  },
  {
    image: "/landing-pages/job-lab/stories/lanre.jpg",
    name: "Lanre",
    role: "Business Analyst",
    context: "From banking into tech",
    videoId: "1QKUQmkoLFq8yK4sGFEdmcIeksTUDq2MD",
    videoProvider: "drive",
    helpedBy: "SQL and Power BI projects",
    quote:
      "That data experience made me stand out as a technical BA, not just a regular BA, and that is what got me the role.",
  },
  {
    image: "/landing-pages/job-lab/stories/anita.jpg",
    name: "Anita",
    role: "Senior Business Analyst",
    context: "Business analysis",
    videoId: "OzipG-7I3bU",
    videoProvider: "youtube",
    helpedBy: "Working like a consultant",
    quote:
      "I could defend my projects, the tools, the cost and the benefits. The only reaction I got was 'this is the person we want.'",
  },
  {
    image: "/landing-pages/job-lab/stories/mbabah.jpg",
    name: "Mbabah",
    role: "Pricing and Data Science Analyst",
    context: "Hour-and-a-half technical interview",
    videoId: "1SPXa4pyoegmqIqceiIjqyzzDFFLQXaLZ",
    videoProvider: "drive",
    helpedBy: "A real project team",
    quote:
      "I wasn't talking like someone who had only done personal projects. I was talking like someone who had worked in a real team.",
  },
];
