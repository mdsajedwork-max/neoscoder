export interface JobPosition {
  id: string;
  slug?: string;
  numericId?: string | number;
  title: string;
  department?: string;
  location?: string;
  type?: string;
  requirement: string;
  skills?: string[];
  salaryRange?: string;
  heroImage?: string;
  buildingImage?: string;
  companyOverview?: string;
  jobSummary?: string;
  responsibilities?: string[];
  requirements?: string[];
  benefits?: string[];
  education?: string;
  experience?: string;
  vacancy?: number;
}

export interface JoinCard {
  title: string;
  description: string;
  image: string;
}

export interface VisitArea {
  id: string;
  title: string;
  description: string;
  image: string;
}

// Rules drive both what the section shows and what the request form validates.
export interface VisitRules {
  minStudents: number;
  maxStudents: number;
  minNoticeDays: number;
  studentsPerFaculty: number; // at least 1 faculty per this many students
  visitDays: number[]; // 0 = Sunday ... 6 = Saturday
  visitDaysLabel: string;
  hours: string;
  responseDays: number;
}

const CMS = "https://neoscms.blob.core.windows.net/media/";

export const careerData = {
  hero: {
    title: "JOIN OUR TEAM AND BUILD THE FUTURE TOGETHER",
    description:
      "At NeosCoder, we empower developers, designers, and innovators to build cutting-edge digital platforms. Explore active opportunities to join our team in Dhaka.",
    gallery: [
      "/career_1.webp",
      "/career_2.webp",
      "/career_3.webp",
      "/career-6.webp",

    ],
  },
  joinSection: {
    title: "JOIN OUR TEAM AND BUILD THE FUTURE TOGETHER",
    description:
      "We bring together curious minds, diverse perspectives, and a shared drive to solve meaningful technology challenges across software, data, security, and enterprise infrastructure.",
    cards: [
      {
        title: "JOIN OUR TEAM AND HELP US CREATE A BRIGHTER FUTURE TOGETHER!",
        description:
          "Collaborate with leading engineers, designers, and domain experts on high-impact products.",
        image: "/career-person.webp",
      },
      {
        title: "JOIN US TO CREATE A BRIGHTER FUTURE!",
        description:
          "Develop scalable microservices, secure infrastructures, and state-of-the-art enterprise platforms.",
        image: "/career-5.webp",
      },
    ] as JoinCard[],
  },
  positionsSection: {
    title: "OPEN POSITIONS AVAILABLE",
    description: "Explore our current career opportunities and join us in building next-generation technology solutions.",
    image: "/career-4.webp",
    jobs: [] as JobPosition[],
  },
  // Call to action above the footer (styled like the home "Neos letter" card).
  ctaSection: {
    heading: "Don't see the right role?",
    description: "New positions open regularly. Follow us for updates and be the first to apply.",
    image: "/career-person.webp",
    buttonText: "Follow on LinkedIn",
    href: "https://www.linkedin.com/company/neoscoder",
  },
  // Industry visit requests (Career page, above Open Positions). No backend: the form only collects
  // and confirms. Title and rules are placeholders agreed in planning -- confirm with HR.
  industryVisit: {
    eyebrow: "FOR UNIVERSITIES & FACULTY",
    title: "INDUSTRY VISIT // LIVE ACCESS",
    description: "Bring your students to see real production lines, plants and software teams at work.",
    areas: [
      {
        id: "production",
        title: "Production",
        description: "Walk the factory floor and see how products are made, packed and shipped.",
        image: CMS + "1751274139953_3._TSM_Development_Program.webp",
      },
      {
        id: "plants",
        title: "Plants & ETP",
        description: "Effluent treatment, CO2 and recycling plants, explained by the people who run them.",
        image: CMS + "1751274747571_Akij_College_of_Home_Economics_of_Food_and_Nutrition_Department_(3).webp",
      },
      {
        id: "software",
        title: "Software & IT",
        description: "Meet the teams building our enterprise software, from MABI to HRIS.",
        image: "/join-team.webp",
      },
    ] as VisitArea[],
    rules: {
      minStudents: 10,
      maxStudents: 60,
      minNoticeDays: 14,
      studentsPerFaculty: 25,
      visitDays: [0, 1, 2, 3, 4],
      visitDaysLabel: "Sunday – Thursday",
      hours: "10:00 AM – 3:00 PM",
      responseDays: 5,
    } as VisitRules,
    ctaLabel: "Request a visit",
  },
};

const companyOverview =
  "NeosCoder is committed to empowering businesses with innovative, scalable software and managed service solutions. Join a passionate team shaping the future of web, app, database, and network technologies!";

const mockJob = (j: Omit<JobPosition, "id" | "requirement" | "companyOverview" | "buildingImage">): JobPosition => ({
  ...j,
  id: j.slug!,
  requirement: `${j.experience} | Vacancy: ${j.vacancy} | ${j.location}`,
  buildingImage: "/about-hero.webp",
  companyOverview,
});

// Static mock jobs (no backend). Edit this list to change Career listings.
careerData.positionsSection.jobs = [
  mockJob({
    slug: "database-administrator",
    title: "Database Administrator",
    department: "Infrastructure",
    location: "Dhaka",
    type: "Full Time",
    vacancy: 1,
    experience: "3+ years",
    education: "B.Sc. in CSE or related field",
    salaryRange: "Negotiable (based on experience)",
    heroImage: "/career_1.webp",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "Failover", "Scripting"],
    jobSummary: "Own the reliability, performance and security of our production databases.",
    responsibilities: ["Administer and tune production databases", "Design backup, replication and failover", "Automate routine operations with scripts"],
    requirements: ["Strong SQL and query optimization skills", "Hands-on HA/DR experience", "Linux administration basics"],
    benefits: ["Festival bonuses", "Health coverage", "Learning budget"],
  }),
  mockJob({
    slug: "software-engineer-typescript",
    title: "Software Engineer (TypeScript)",
    department: "Engineering",
    location: "Dhaka",
    type: "Full Time",
    vacancy: 2,
    experience: "2+ years",
    education: "B.Sc. in CSE or related field",
    salaryRange: "Negotiable (based on experience)",
    heroImage: "/career_2.webp",
    skills: ["TypeScript", "Python", "NestJS", "FastAPI", "Kafka", "Docker", "Kubernetes"],
    jobSummary: "Build scalable microservices and enterprise platforms used across our product line.",
    responsibilities: ["Design and build backend services", "Write clean, tested TypeScript", "Collaborate on architecture and code reviews"],
    requirements: ["Solid TypeScript/Node.js experience", "Familiarity with containers", "Good understanding of REST and messaging"],
    benefits: ["Festival bonuses", "Health coverage", "Flexible hours"],
  }),
  mockJob({
    slug: "security-engineer",
    title: "Security Engineer",
    department: "Security",
    location: "Dhaka",
    type: "Full Time",
    vacancy: 1,
    experience: "3+ years",
    education: "B.Sc. in CSE or related field",
    salaryRange: "Negotiable (based on experience)",
    heroImage: "/career_3.webp",
    skills: ["Penetration Testing", "OWASP", "SIEM", "M365 Hardening", "Entra ID", "CEH"],
    jobSummary: "Protect our infrastructure and products through testing, monitoring and hardening.",
    responsibilities: ["Run penetration tests and vulnerability assessments", "Operate SIEM and respond to incidents", "Harden cloud and M365 environments"],
    requirements: ["Practical offensive/defensive security experience", "Knowledge of OWASP Top 10", "Relevant certification is a plus"],
    benefits: ["Festival bonuses", "Health coverage", "Certification support"],
  }),
  mockJob({
    slug: "project-manager",
    title: "Project Manager",
    department: "Delivery",
    location: "Dhaka",
    type: "Full Time",
    vacancy: 1,
    experience: "4+ years",
    education: "Bachelor's degree in any discipline",
    salaryRange: "Negotiable (based on experience)",
    heroImage: "/career-4.webp",
    skills: ["Agile / Scrum", "Sprint Planning", "Backend Architecture", "PMP", "Risk Management"],
    jobSummary: "Lead software delivery from planning to launch across cross-functional teams.",
    responsibilities: ["Plan sprints and track delivery", "Manage stakeholders and risks", "Keep teams unblocked and aligned"],
    requirements: ["Proven software project delivery", "Strong Agile/Scrum practice", "Excellent communication"],
    benefits: ["Festival bonuses", "Health coverage", "Leadership training"],
  }),
];
