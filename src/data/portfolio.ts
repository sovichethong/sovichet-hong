export interface CapabilityItem {
  id: string;
  index: string;
  label: string;
  title: string;
  detail: string;
  highlights: string[];
}

export interface RoleEntry {
  title: string;
  dateRange: string;
  bullets: string[];
  /** Longer version for the resume PDF. The site shows `bullets`. */
  resumeBullets: string[];
  tags: string[];
}

export interface CompanyEntry {
  company: string;
  location: string;
  span: string;
  current: boolean;
  roles: RoleEntry[];
}

export type DetailSection =
  | { label: string; type: "text"; content: string }
  | { label: string; type: "list"; items: string[] }
  | { label: string; type: "tags"; items: string[] };

export interface ProjectItem {
  id: string;
  name: string;
  organization: string;
  summary: string;
  primaryStack: string;
  flow: string[];
  sections: DetailSection[];
}

export interface StackLayer {
  layer: string;
  highlight?: boolean;
  muted?: boolean;
  items: string[];
}

// The repo name is the base path on GitHub Pages; next.config.ts reads the same value.
export const BASE_PATH = "/sovichet-hong";
export const RESUME_FILE = "Hong-Sovichet-Resume.pdf";
export const SITE_URL = `https://sovichethong.github.io${BASE_PATH}`;

export const PROFILE = {
  name: "Hong Sovichet",
  initials: "HS",
  role: "Senior Backend Developer",
  company: "Wing Bank",
  location: "Phnom Penh, Cambodia",
  availability: "Open to Senior Backend Engineer roles",
  remoteNote: "Phnom Penh, Cambodia (available remotely)",
  education: "MSc IT, University of Puthisastra",
  yearsExperience: "7+",
  systemsBuilt: "20+",
  linkedinUrl: "https://www.linkedin.com/in/sovichet-hong/",
  linkedinHandle: "linkedin.com/in/sovichet-hong",
  cvSummary:
    "Senior Backend Developer at Wing Bank with 7+ years building backend services. Builds secure APIs for mobile banking and POS systems. Specialized in Java and Spring Boot microservices, authentication (OAuth2, JWT, digital signatures, WSO2), and payment integration with Bakong and KHQR.",
  heroSummary:
    "Senior Backend Developer at Wing Bank designing reliable APIs and microservices.",
  aboutStatement: "I build backend systems designed for reliability and trust.",
  aboutBio:
    "I currently work at Wing Bank as a Senior Backend Developer, focused on microservices, APIs, and backend security. Earlier in my career, I built backend services across logistics, HR, payroll, geospatial urban data, and real-time GPS tracking.",
};

export const PROFILE_LEDGER = [
  { label: "Experience", value: "7+ years, 20+ production systems" },
  { label: "Education", value: PROFILE.education },
  { label: "Focus", value: "Microservices, APIs, System Security, AI Research & Coding" },
  { label: "Location", value: PROFILE.location },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: "Secure by default",
    text: "Access boundaries, data integrity, and defensive design are built into services from day one.",
  },
  {
    title: "Written down",
    text: "Clear technical documentation and diagrams so engineering teams stay aligned without guesswork.",
  },
  {
    title: "Calm releases",
    text: "Thorough peer reviews, deliberate migrations, and predictable rollouts in production.",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "architecture",
    index: "1",
    label: "Service architecture",
    title: "Java & Spring Boot Microservices",
    detail:
      "Modular service boundaries, versioned REST APIs, and maintainable domain design built to grow.",
    highlights: [
      "Versioned REST APIs with explicit domain boundaries",
      "Multi-datasource routing across PostgreSQL and Oracle",
      "Automated package and architecture checks across teams",
    ],
  },
  {
    id: "security",
    index: "2",
    label: "Security & identity",
    title: "Enterprise API & Identity Boundaries",
    detail:
      "Defensive access controls, compliance-minded design, centralized secrets, and disciplined peer code reviews.",
    highlights: [
      "OAuth2, JWT, and strict partner authentication boundaries",
      "Secrets isolated from application logic and source control",
      "Compliance-aligned logging and traceable audit trails",
    ],
  },
  {
    id: "data",
    index: "3",
    label: "Data & integrations",
    title: "Relational Data & Partner Systems",
    detail:
      "PostgreSQL, Oracle, PostGIS geospatial queries, and reliable partner integrations.",
    highlights: [
      "Relational schema design for PostgreSQL, Oracle, and MySQL",
      "PostGIS spatial querying for regional sustainability data",
      "Live WebSocket telemetry and automated Telegram alerting",
    ],
  },
  {
    id: "delivery",
    index: "4",
    label: "Delivery & docs",
    title: "Documentation & Calm Production Rollouts",
    detail:
      "Clear integration diagrams, service contracts, peer code reviews, and predictable production deployments.",
    highlights: [
      "Architecture workflow diagrams aligning product and engineering",
      "Clear API documentation for internal and outsourced teams",
      "Linux, Docker, AWS, and Apache Tomcat production operations",
    ],
  },
];

export const EXPERIENCES: CompanyEntry[] = [
  {
    company: "Wing Bank",
    location: "Phnom Penh, Cambodia",
    span: "Sep 2022 to Present",
    current: true,
    roles: [
      {
        title: "Senior Backend Developer",
        dateRange: "Aug 2025 to Present",
        bullets: [
          "Design and build backend microservices and REST APIs with Java and Spring Boot",
          "Work on authentication and API security",
          "Write technical documentation and diagrams, and lead code reviews",
          "Support integration, testing, and production releases",
        ],
        resumeBullets: [
          "Developed microservice APIs for digital mobile banking with Java and Spring Boot",
          "Secured mobile banking transactions with JWT and digital signatures",
          "Integrated sign-in with WSO2 Identity Server and WSO2 API Manager",
          "Customized WSO2 Identity Server login flows to meet business security requirements",
          "Contributed to the SMS gateway service that sends one-time verification codes",
          "Supported new banking projects, including secure payments and partner integrations",
          "Produced sequence and workflow diagrams to align developers and stakeholders",
          "Reviewed code for quality and supported teams through integration and rollout",
        ],
        tags: ["Java", "Spring Boot", "Microservices", "REST API", "API Security"],
      },
      {
        title: "Backend Developer",
        dateRange: "Sep 2022 to Jul 2025",
        bullets: [
          "Built and maintained backend APIs and new features",
          "Investigated production issues and reviewed code before deployment",
          "Wrote API documentation and process flow diagrams",
        ],
        resumeBullets: [
          "Built new features and APIs for digital mobile banking",
          "Built and maintained Bakong local payments for mobile banking and POS machines",
          "Worked on KHQR payment services and integrations with banking partners",
          "Investigated logs and resolved customer issues in production",
          "Documented each feature's API and process flow, and checked code before deployment",
        ],
        tags: ["Java", "Spring Boot", "REST API", "SQL"],
      },
    ],
  },
  {
    company: "I4DI / USAID",
    location: "Phnom Penh, Cambodia",
    span: "Jan 2022 to Sep 2022",
    current: false,
    roles: [
      {
        title: "Backend Developer",
        dateRange: "Jan 2022 to Sep 2022",
        bullets: [
          "Built new features for the Tech for Green Cities web portal and mobile app, a USAID project",
          "Implemented PostGIS geometry queries with Spring Boot, PostgreSQL, and native JPA queries",
          "Built API endpoints that track user activity across the platform",
          "Prepared quarterly analysis reports for stakeholders and the project manager",
        ],
        resumeBullets: [
          "Built features for Tech for Green Cities, a USAID web portal and mobile app",
          "Queried location data by geometry with PostGIS, PostgreSQL, and native JPA queries",
          "Built API endpoints that track user activity across the platform",
          "Maintained the project's Spring Boot APIs and coordinated updates with the team",
          "Prepared quarterly analysis reports for stakeholders and the project manager",
        ],
        tags: ["Java", "Spring Boot", "PostgreSQL", "PostGIS", "JPA", "REST API"],
      },
    ],
  },
  {
    company: "Udaya Technology",
    location: "Phnom Penh, Cambodia",
    span: "Jan 2020 to Jan 2022",
    current: false,
    roles: [
      {
        title: "API Developer",
        dateRange: "Jan 2020 to Jan 2022",
        bullets: [
          "Built APIs for Logistics, HRMS, Medical Records, GPS Tracker, and E-commerce, serving web and mobile apps",
          "Wrote MySQL data access with MyBatis and documented APIs for an outsourced team",
          "Integrated Telegram Bot notifications for operational alerts",
          "Planned tasks and timelines, fixed production bugs, and deployed to Apache Tomcat",
        ],
        resumeBullets: [
          "Built APIs for logistics, HRMS, medical records, GPS tracking, and e-commerce, serving web and mobile apps",
          "Wrote MySQL queries with MyBatis and managed the project databases",
          "Built and documented an API service for an outsourced team",
          "Integrated Telegram Bot notifications for operational alerts",
          "Maintained existing software, and found and fixed bugs",
          "Set priorities and timelines, and assigned tasks to finish on time",
          "Configured and deployed applications to Apache Tomcat",
        ],
        tags: ["Java", "Spring Boot", "MySQL", "MyBatis", "Telegram Bot", "Apache Tomcat"],
      },
    ],
  },
];

// Shown only on the resume PDF.
export const PAYMENT_SKILLS: StackLayer = {
  layer: "Payments",
  items: ["Bakong", "KHQR", "SMS gateway"],
};

export const EARLY_EXPERIENCE = [
  {
    title: "API Developer Intern",
    company: "Udaya Technology",
    span: "Oct 2019 to Jan 2020",
    bullets: [
      "Built practice APIs with Spring Boot, MySQL, and Maven",
      "Practised advanced SQL queries and learned the basics of React",
    ],
  },
  {
    title: "Web Design Intern",
    company: "Cambodia Scholarship Center",
    span: "Jun 2019 to Oct 2019",
    bullets: [
      "Built responsive websites with HTML, CSS, and Bootstrap",
      "Designed website graphics in Photoshop and learned UI prototyping in Figma",
    ],
  },
];

export const EDUCATION = [
  { school: "University of Puthisastra", degree: "Master of Science in Information Technology", span: "2023 to 2026" },
  { school: "Royal University of Phnom Penh", degree: "Bachelor of Computer Science", span: "2017 to 2021" },
  { school: "Pannasastra University of Cambodia", degree: "English language program", span: "2017 to 2020" },
];

export const TRAINING = [
  { name: "Web applications with HTML, CSS, Bootstrap, JavaScript, jQuery, and PHP", provider: "ETEC IT Training Center", span: "Mar 2019 to Jul 2019" },
  { name: "C and C++ programming", provider: "ANT Technology Training Center", span: "Jan 2019 to Mar 2019" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "hrmanagement",
    name: "Human Resource Management",
    organization: "Udaya Technology",
    summary:
      "Enterprise HR platform covering employee records, payroll processing, provident funds, leave requests, and performance history.",
    primaryStack: "Spring Boot, React, Redux",
    flow: ["React UI", "Custom Data Table", "Spring Boot API", "Payroll & PF Engine"],
    sections: [
      {
        label: "The challenge",
        type: "text",
        content:
          "Enterprise companies needed a single platform to manage the full employee lifecycle, replacing fragmented spreadsheet-based processes across HR and finance teams.",
      },
      {
        label: "Approach",
        type: "text",
        content:
          "Built a full-stack system with a React frontend and Spring Boot backend covering employee records, payslip generation, deposits and withdrawals, provident fund tracking, and monthly and yearly payroll exports.",
      },
      {
        label: "Engineering focus",
        type: "list",
        items: [
          "Built a custom table component using direct DOM updates to avoid heavy re-renders on large datasets",
          "Implemented calculation logic running vertically and horizontally across payroll fields with conditional rules",
          "Added monthly and yearly payroll report generation with export support",
        ],
      },
      {
        label: "Tech stack",
        type: "tags",
        items: ["React", "Redux Thunk", "React Bootstrap", "Spring Boot"],
      },
    ],
  },
  {
    id: "gpstracking",
    name: "GPS Tracking System",
    organization: "Udaya Technology",
    summary:
      "Real-time fleet monitoring platform with live WebSocket telemetry, geofence zones, and instant Telegram alerts.",
    primaryStack: "Spring Boot, WebSocket, React Query",
    flow: ["GPS Devices", "WebSocket Stream", "Spring Boot", "Geofence Rules", "UI & Telegram"],
    sections: [
      {
        label: "The challenge",
        type: "text",
        content:
          "Fleet and asset managers needed live visibility into device locations, custom geographic zones, and immediate alerts whenever a device left an assigned area.",
      },
      {
        label: "Approach",
        type: "text",
        content:
          "Built a real-time monitoring dashboard streaming location, speed, and altitude over WebSocket, paired with map-based zone drawing and dual alerting via in-app notifications and Telegram.",
      },
      {
        label: "Engineering focus",
        type: "list",
        items: [
          "Used React Query to cache and distribute live WebSocket location updates without redundant refetches",
          "Kept live device updates responsive across views in real time",
          "Implemented geofence detection triggering both UI and Telegram alerts",
        ],
      },
      {
        label: "Tech stack",
        type: "tags",
        items: ["React", "Chakra UI", "React Query", "Spring Boot", "WebSocket"],
      },
    ],
  },
  {
    id: "payroll",
    name: "Payroll Management System",
    organization: "Udaya Technology",
    summary:
      "Automated payroll engine evaluating multi-condition salary rules, deductions, bonuses, and provident fund contributions.",
    primaryStack: "Spring Boot, React, Redux",
    flow: ["HR Inputs", "Rule Engine", "Validation Checks", "Approval & Payslips"],
    sections: [
      {
        label: "The challenge",
        type: "text",
        content:
          "Processing monthly payroll across a large workforce involved interacting variables including base salary, credit deductions, allowances, provident fund contributions, bonuses, and per-employee exceptions.",
      },
      {
        label: "Approach",
        type: "text",
        content:
          "Designed a Spring Boot payroll engine evaluating multi-condition salary rules per employee, paired with a React interface for HR teams to review, adjust, and approve runs before finalization.",
      },
      {
        label: "Engineering focus",
        type: "list",
        items: [
          "Modeled conditional payroll rules as composable calculation logic instead of rigid branches",
          "Added validation safeguards to catch calculation edge cases before payroll finalization",
          "Supported per-case overrides without disrupting the standard payroll flow",
        ],
      },
      {
        label: "Tech stack",
        type: "tags",
        items: ["React", "Redux Thunk", "React Bootstrap", "Spring Boot"],
      },
    ],
  },
  {
    id: "greencities",
    name: "Tech for Green Cities",
    organization: "USAID Project",
    summary:
      "Environmental monitoring backend for a USAID urban sustainability project featuring PostGIS geospatial queries and stakeholder reporting.",
    primaryStack: "Java, Spring Boot, PostgreSQL, PostGIS",
    flow: ["Web & Mobile Clients", "Spring Boot API", "PostGIS Queries", "Stakeholder Reports"],
    sections: [
      {
        label: "The challenge",
        type: "text",
        content:
          "A USAID-funded urban sustainability initiative needed a backend capable of storing and querying location-based environmental data by geographic area rather than flat tables.",
      },
      {
        label: "Approach",
        type: "text",
        content:
          "Extended a Spring Boot and PostgreSQL stack with PostGIS geospatial queries so the platform could answer proximity and regional queries reliably.",
      },
      {
        label: "Engineering focus",
        type: "list",
        items: [
          "Implemented PostGIS geospatial querying for location-based features",
          "Built activity-tracking endpoints to support program reporting",
          "Prepared recurring stakeholder reports translating system data into program insights",
        ],
      },
      {
        label: "Tech stack",
        type: "tags",
        items: ["Java", "Spring Boot", "PostgreSQL", "PostGIS", "JPA"],
      },
    ],
  },
  {
    id: "logistics",
    name: "Logistics & HRMS Platform",
    organization: "Udaya Technology",
    summary:
      "Multi-domain enterprise API suite covering Logistics, HR, Medical Records, and GPS tracking with Telegram notifications.",
    primaryStack: "Java, Spring Boot, MySQL, MyBatis",
    flow: ["Web & Mobile Apps", "Domain API Suite", "MyBatis & MySQL", "Telegram Alerts"],
    sections: [
      {
        label: "The challenge",
        type: "text",
        content:
          "Multiple business domains needed consistent backend APIs serving web and mobile apps built by internal and outsourced teams.",
      },
      {
        label: "Approach",
        type: "text",
        content:
          "Built and maintained a suite of domain APIs sharing consistent data access and deployment patterns, with clear documentation written for external partner developers.",
      },
      {
        label: "Engineering focus",
        type: "list",
        items: [
          "Delivered APIs across multiple business domains with shared architectural conventions",
          "Added automated operational alerts via Telegram bot integration",
          "Maintained API documentation to keep distributed teams aligned",
        ],
      },
      {
        label: "Tech stack",
        type: "tags",
        items: ["Java", "Spring Boot", "MySQL", "MyBatis", "Telegram Bot"],
      },
    ],
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    layer: "Primary stack",
    highlight: true,
    items: ["Java", "Spring Boot", "Microservices", "WSO2 IS", "WSO2 APIM", "PostgreSQL"],
  },
  {
    layer: "Languages and frameworks",
    items: ["Java", "Spring Boot", "Spring Security", "JavaScript", "PHP", "C/C++"],
  },
  {
    layer: "Identity and security",
    items: ["WSO2 Identity Server", "WSO2 API Manager", "OAuth2", "JWT", "Digital Signature"],
  },
  {
    layer: "Databases",
    items: ["PostgreSQL", "Oracle", "MySQL", "PostGIS"],
  },
  {
    layer: "Cloud and delivery",
    items: ["AWS", "Docker", "Linux", "Git", "GitLab", "Apache Tomcat"],
  },
  {
    layer: "Tools",
    items: ["MyBatis", "JPA", "Maven", "Power BI", "Figma"],
  },
  {
    layer: "Exploring next",
    muted: true,
    items: ["Kubernetes", "Redis", "Kafka", "GraphQL", "Terraform"],
  },
];
