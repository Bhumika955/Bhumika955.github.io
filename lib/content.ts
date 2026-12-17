import type { Tint } from "./tints";
export const profile = {
  name: "Bhumika Banke",
  title: "MERN / Full Stack Developer",
  email: "bhumikabanke2509@gmail.com",
  github: "https://github.com/Bhumika955",
  linkedin: "https://www.linkedin.com/in/bhumika-banke-bb72b6262/",
  portfolio: "https://bhumika955.github.io/",
  resume: "/Bhumika_Banke_Full_Stack_Developer_Resume.pdf",
  location: "Indore, Madhya Pradesh, India",
  status: "Open to full-time Full Stack / MERN roles",
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Job = {
  role: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  tint: Tint;
  summary: string;
  points: string[];
  stack: string[];
  project?: string; 
};

export const experience: Job[] = [
  {
    role: "MERN Full Stack Developer Intern",
    company: "Quest Digiflex Private Limited",
    place: "Indore, M.P.",
    period: "Oct 2026 – Present",
    current: true,
    tint: "sage",
    summary: "Building RentLESS, a rental property platform with Landlord, Tenant and Admin portals.",
    points: [
      "Built 10+ property rental features and screens (listings, tenancy management, dashboards, documents) across the Landlord, Tenant and Admin portals of RentLESS.",
      "Delivered end-to-end tenancy workflows across 5 stages: application, review and approval, setup, agreement generation and tenancy management.",
      "Implemented 8+ listing validations and business rules covering mandatory property details, room configurations, EPC ratings, council tax bands and pricing conditions.",
      "Resolved 10+ API, data-mapping and frontend-backend integration bugs.",
      "Contributed to 5+ backend API workflows for property applications, approvals, tenancy records and user workflows in Python, FastAPI and PostgreSQL.",
      "Developed document management with agreement PDF generation, in-app viewing and storage integration.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "REST APIs"],
    project: "rentless",
  },
  {
    role: "Software Development Engineer Intern",
    company: "LabelLift",
    place: "Bhopal, M.P.",
    period: "Oct 2025 – Mar 2026",
    tint: "lav",
    summary: "Dashboard, wallet and transaction interfaces, and 10+ REST API integrations.",
    points: [
      "Integrated 10+ RESTful APIs for real-time transaction processing, wallet management and dashboard workflows, rendering the data in React.js and Next.js frontends.",
      "Built 8+ reusable React components and responsive dashboard, wallet and transaction interfaces with Next.js, TypeScript and Tailwind CSS.",
      "Supported stable releases through Agile sprints, PR-based code reviews, bug fixes and documentation.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs"],
    project: "labellift",
  },
  {
    role: "Web Developer Intern",
    company: "Hackveda Solutions Pvt. Ltd.",
    place: "Bhopal, M.P.",
    period: "Jun 2025 – Sep 2025",
    tint: "peach",
    summary: "A doctor search web application built with Next.js.",
    points: ["Developed responsive frontend interfaces using Next.js.", "Implemented doctor search functionality with an intuitive user interface.", "Improved user experience through reusable UI components and responsive layouts."],
    stack: ["React.js", "Next.js", "JavaScript", " Bootstrap", "Tailwind CSS"],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Kind = "Full Stack" | "Frontend" | "AI apps" | "Web3";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  kinds: Kind[];
  tint: Tint;
  role: string; // short line shown on card hover
  period?: string;
  status?: string;
  layout: "split" | "wide" | "stack"; // different case-study compositions
  body: "side" | "stacked";
  views: number; // how many illustrative UI sketches exist for this project
  stack: string[];
  overview: string;
  problem: string;
  solution: string;
  contribution: string[];
  features: string[];
  build: string[]; // development details
  highlights: string[]; // implementation highlights
  github?: string;
  live?: string; // deploy hone par link yahan daalo
  note?: string; 
  screenshots?: string[]; 
};

export const projects: Project[] = [
  {
    slug: "rentless",
    title: "RentLESS",
    tagline: "A rental property platform with Landlord, Tenant and Admin portals.",
    kinds: ["Full Stack"],
    tint: "sage",
    role: "Company project at Quest Digiflex",
    period: "Oct 2026 – Present",
    status: "In development",
    layout: "split",
    body: "side",
    views: 2,
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "REST APIs"],
    overview:
      "RentLESS is a property rental platform I work on as a MERN Full Stack Developer Intern at Quest Digiflex. It has three portals for landlords, tenants and admins that covers listings, tenancy management, dashboards and documents.",
    problem:
      "Renting a property involves several people and several steps. A landlord lists a property, a tenant applies, someone reviews and approves it, an agreement is drawn up and the tenancy has to be managed afterwards. Each step has its own rules and its own screens.",
    solution:
      "One platform where each role gets its own portal and a tenancy moves through five stages: application, review and approval, setup, agreement generation and tenancy management.",
    contribution: [
      "Built 10+ property rental features and screens across the Landlord, Tenant and Admin portals.",
      "Delivered the tenancy workflow across its 5 stages with duration and rent data integrated with REST APIs.",
      "Implemented 8+ listing validations and business rules.",
      "Resolved 10+ API, data-mapping and frontend-backend integration bugs.",
      "Contributed to 5+ backend API workflows in Python, FastAPI and PostgreSQL.",
      "Developed document management: agreement PDF generation, in-app viewing and storage integration.",
    ],
    features: [
      "Separate Landlord, Tenant and Admin portals",
      "Property listings with validation rules",
      "A five-stage tenancy workflow",
      "Dashboards for each role",
      "Agreement PDFs, viewable inside the app",
    ],
    build: [
      "Frontend in React.js, TypeScript and Tailwind CSS.",
      "Backend workflows in Python and FastAPI with PostgreSQL for property applications, approvals and tenancy records.",
      "Frontend and backend talk over REST APIs.",
    ],
    highlights: [
      "Listing rules cover mandatory property details, room configurations, EPC ratings, council tax bands and pricing conditions.",
      "Documents go from a generated agreement PDF to in-app viewing with storage integration behind it.",
    ],
    live: "https://rentless.questdigiflex.com/",
    note: "RentLESS is a company codebase, so there is no public repository but has live link. The visuals on this page are illustrative sketches of the interface, not screenshots.",
  },
  {
    slug: "interviewiq",
    title: "InterviewIQ",
    tagline: "Resume and job description in a personalized AI-powered interview preparation report out.",
    kinds: ["Full Stack", "AI apps"],
    tint: "rose",
    role: "Personal project, MERN and Gemini API",
    period: "Aug 2026 – Present",
    status: "In progress",
    layout: "wide",
    body: "stacked",
    views: 2,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Gemini API", "Puppeteer"],
    overview:
      "InterviewIQ is a MERN app that turns a resume, a job description and a short self-description into an interview report generated by the Gemini API.",
    problem:
      "Preparing for a specific interview usually means guessing which questions to practise and which gaps to work on.",
    solution:
      "The report is built around the actual role: technical and behavioural questions, a skill-gap analysis, a preparation plan and a match score. Reports are saved, so they can be reopened later or exported as a PDF.",
    contribution: [
      "Integrated the Gemini API to generate reports with 5 sections from a resume, job description and self-description.",
      "Built the MERN app with JWT authentication (register, login, logout) and 5+ protected routes and API endpoints.",
      "Designed 2+ MongoDB schemas and 5+ CRUD operations for the report history module.",
      "Added PDF export by converting reports to HTML and rendering them with Puppeteer.",
    ],
    features: [
      "Register, login and logout with JWT",
      "Interview reports from a resume, job description and self-description",
      "Technical and behavioural questions, skill gaps, preparation plan, match score",
      "Report history you can reopen",
      "PDF export",
    ],
    build: [
      "React.js frontend, Node.js and Express.js API, MongoDB for storage.",
      "Protected routes on both the client and the API.",
    ],
    highlights: [
      "PDF export renders the report as HTML first then prints it with Puppeteer.So, the PDF matches what you see in the app.",
    ],
    github: "https://github.com/Bhumika955/Genai-fullstack-app",
    live: "https://genai-fullstack-app.vercel.app/",
    note: "The visuals on this page are illustrative sketches of the interface, not screenshots.",
  },
  {
    slug: "talentai-nexus",
    title: "TalentAI-Nexus",
    tagline: "Spot fake job posts, then practise the interview with AI feedback.",
    kinds: ["AI apps"],
    tint: "lav",
    role: "Personal project, Next.js and Groq API",
    period: "Feb 2026 – Jul 2026",
    layout: "stack",
    body: "side",
    views: 2,
    stack: ["Next.js", "React.js", "TypeScript", "Redux", "Tailwind CSS", "Groq API"],
    overview:
      "TalentAI-Nexus is an AI career platform for freshers. It checks job posts for signs of a scam and runs company-specific mock interviews with feedback on every answer.",
    problem:
      "Freshers apply to a lot of postings and some of them are not real. Then comes the interview, usually with little feedback on how an answer actually landed.",
    solution:
      "A job post goes through a Groq-powered check that returns a legitimacy score with red and green flags. For practice, the app runs a mock interview and gives per-answer feedback, an ideal answer and a score.",
    contribution: [
      "Integrated the Groq API for scam job detection with red and green flags and a legitimacy score.",
      "Built interview simulation and company-specific preparation workflows with real-time feedback, scoring and session tracking in React.js and Next.js.",
      "Implemented authentication, 4+ protected routes, Redux state management and persistent sessions.",
    ],
    features: [
      "Legitimacy score with red and green flags for job posts",
      "Company-specific interview preparation",
      "AI mock interviews with per-answer feedback, ideal answers and scoring",
      "Session tracking and persistent sessions",
    ],
    build: [
      "Next.js and React.js with TypeScript and Tailwind CSS.",
      "Redux for state with sessions that persist.",
      "Groq API for both the scam check and the interview feedback.",
    ],
    highlights: ["Authentication with 4+ protected routes keeps each user's sessions and results separate."],
    github: "https://github.com/Bhumika955/TalentAI-Nexus",
    note: "The visuals on this page are illustrative sketches of the interface, not screenshots. There is no live demo yet.",
  },
  {
    slug: "ai-spend-audit",
    title: "AI Spend Audit",
    tagline: "A free tool that audits a team's AI tool spending in 60 seconds.",
    kinds: ["Full Stack", "AI apps"],
    tint: "sky",
    role: "Personal project, Lead-generation tool built for Credex",
    layout: "split",
    body: "stacked",
    views: 1,
    stack: ["Next.js", "TypeScript", "Supabase", "Groq API", "Jest", "Vercel"],
    overview:
      "AI Spend Audit is a free tool that audits a team's AI tool spending in about a minute. It was built as a lead-generation asset for Credex, for engineering managers and startup founders who pay for several AI tools at once.",
    problem: "Teams that subscribe to multiple AI tools rarely check whether they are on the right plans.",
    solution:
      "Enter the tools and plans, and the app returns an audit with a short summary written by a Llama 3.1 model running on Groq.",
    contribution: [
      "Built the Next.js app, with the frontend and API routes in one deployment.",
      "Stored data in Supabase (Postgres).",
      "Used the Groq API to write the summary paragraph.",
      "Added Jest tests, and deployed it on Vercel.",
    ],
    features: ["A 60-second audit of AI tool spending", "An AI-written summary"],
    build: ["Next.js and TypeScript, Supabase for the database, Groq for the summary, Jest and ESLint for checks."],
    highlights: [],
    github: "https://github.com/Bhumika955/ai-spend-audit",
    live: "https://ai-spend-audit-five.vercel.app/",
    note: "The visual on this page is an illustrative sketch of the interface, not a screenshot.",
  },
  {
    slug: "labellift",
    title: "LabelLift",
    tagline: "Dashboard, wallet and transaction screens for a music distribution platform.",
    kinds: ["Frontend"],
    tint: "lav",
    role: "Internship project at LabelLift",
    period: "Oct 2025 – Mar 2026",
    status: "Shipped, company product",
    layout: "stack",
    body: "side",
    views: 1,
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    overview:
      "LabelLift is a music distribution platform where artists and labels release their music, manage it and get paid. It also offers a white-label option, so other companies can run their own distribution service. I worked on its frontend as a Software Development Engineer Intern.",
    problem:
      "Artists and labels need one place to see their account: what is happening on the dashboard, what is in the wallet and which transactions went through. That data comes from many backend services and has to stay accurate on screen.",
    solution:
      "Frontend screens for the dashboard, wallet and transactions, built from reusable components and connected to the backend over REST APIs.",
    contribution: [
      "Built 8+ reusable React components and responsive dashboard, wallet and transaction interfaces with Next.js, TypeScript and Tailwind CSS.",
      "Integrated 10+ RESTful APIs for real-time transaction processing, wallet management and dashboard workflows, rendering the data in React.js and Next.js frontends.",
      "Supported stable releases through Agile sprints, PR-based code reviews, bug fixes and documentation.",
    ],
    features: ["Dashboard screens", "Wallet management screens", "Transaction screens", "Responsive layouts"],
    build: [
      "Frontend in React.js and Next.js with TypeScript and Tailwind CSS.",
      "Reusable components shared across the dashboard, wallet and transaction screens.",
      "All data comes from the backend over REST APIs.",
    ],
    highlights: [],
    live: "https://labellift.in/",
    note: "LabelLift is a company product and the code is private, so there is no repository. The link goes to the public LabelLift website. The visual on this page is an illustrative sketch, not a screenshot.",
  },
  {
    slug: "store-rating-app",
    title: "Store Rating App",
    tagline: "A store rating platform with Admin, Store Owner and User roles.",
    kinds: ["Full Stack"],
    tint: "peach",
    role: "Personal project, React, Express and PostgreSQL",
    layout: "stack",
    body: "stacked",
    views: 1,
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Neon"],
    overview:
      "A full-stack store rating platform with role-based access control. Admins, store owners and regular users each see a different side of the same data.",
    problem:
      "Ratings are only useful if the right people see the right things: owners want their ratings, admins want oversight, users want to rate.",
    solution: "Three roles with their own access, dynamic ratings and analytics, backed by PostgreSQL on Neon.",
    contribution: [
      "Built the React frontend and the Node.js and Express API.",
      "Implemented role-based access control for Admin, Store Owner and User.",
      "Modelled the data in PostgreSQL, hosted on Neon.",
    ],
    features: ["Role-based access: Admin, Store Owner, User", "Dynamic ratings", "Analytics"],
    build: ["React.js frontend, Node.js and Express.js backend, PostgreSQL (Neon)."],
    highlights: [],
    github: "https://github.com/Bhumika955/Store-rating-app",
    live: "https://store-rating-app-delta-roan.vercel.app",
    note: "The visual on this page is an illustrative sketch of the interface, not a screenshot.",
  },
  {
    slug: "amazon-clone",
    title: "Amazon Clone",
    tagline: "A feature-rich Amazon-inspired storefront with interactive shopping experiences and persistent cart management.",
    kinds: ["Frontend"],
    tint: "rose",
    role: "Personal project, Next.js and Zustand",
    layout: "wide",
    body: "side",
    views: 1,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Lucide icons"],
    overview:
      "A high-fidelity Amazon-inspired e-commerce frontend featuring dynamic navigation, persistent cart management, interactive shopping experiences and multiple dedicated storefront sections.",
    problem: "A learning project: how do the App Router, client state and a real shop layout fit together?",
    solution: "Developed a multi-page storefront with reusable components, Zustand-powered cart persistence, interactive coupon mechanics and dedicated shopping experiences.",
    contribution: [
      "Designed and developed a multi-page Amazon-inspired storefront using Next.js App Router and TypeScript.",
      "Implemented persistent cart management with Zustand, including quantity updates and coupon discount functionality.",
      "Built reusable navigation components, categorized drawers, dynamic cart indicators and responsive layouts.",
      "Developed interactive shopping experiences across Prime Video, Today's Deals, Coupons, Gift Cards, Registry and Customer Service."],
    features: ["Multi-page storefront", "Persistent cart with Zustand", "Dynamic navigation and cart updates", "Interactive shopping experiences", "Deals, coupons and gift card workflows"],
    build: ["Next.js (App Router), TypeScript, Tailwind CSS, Zustand, Lucide icons."],
    highlights: [],
    github: "https://github.com/Bhumika955/Amazon-clone",
    live: "https://amazon-clone-sooty-iota.vercel.app",
    note: "The visual on this page is an illustrative sketch of the interface, not a screenshot.",
  },
  {
    slug: "home-renovation-marketplace",
    title: "Home Renovation Marketplace",
    tagline: "A decentralized marketplace for renovation services on Stellar.",
    kinds: ["Web3"],
    tint: "sky",
    role: "Personal project, Rust and Soroban",
    layout: "split",
    body: "stacked",
    views: 1,
    stack: ["Rust", "Soroban", "Stellar", "Smart contracts"],
    overview:
      "A decentralized app that connects homeowners with trusted renovation professionals. A Soroban smart contract on Stellar lets users list, find and manage renovation services.",
    problem: "Finding a renovation professional usually means trusting a middleman to keep the listings honest.",
    solution:
      "The listings live in a smart contract, so listing, finding and managing services is transparent and decentralized.",
    contribution: [
      "Developed a decentralized home renovation service marketplace using Soroban and Stellar.",
      "Implemented smart contract functionality for creating and managing service listings.",
      "Built service deactivation functionality for listing owners.",
      "Implemented service lookup by ID and total service count tracking.",
      "Worked with Stellar smart contract deployment and contract integration."],
    features: ["Decentralized service listings", "Service activation and deactivation", "Service lookup by ID", "On-chain service count tracking", "Soroban smart contract integration"],
    build: ["Rust with Soroban in a Cargo workspace with the contract under contracts."],
    highlights: [],
    github: "https://github.com/Bhumika955/Home-Renovation-Service-Marketplace-soroban",
    note: "The visual on this page is an illustrative diagram, not a screenshot. There is no frontend or live demo for this one.",
  },
];

export const smallBuilds = [
  { title: "Theme Changer", href: "https://github.com/Bhumika955/theme-changer", note: "Switch between colour themes with smooth transitions." },
  { title: "Password Generator", href: "https://github.com/Bhumika955/password-generator", note: "Random passwords with custom length and character sets." },
  { title: "Photo Gallery", href: "https://github.com/Bhumika955/photo-gallery", note: "A responsive gallery with filtering and animation." },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; usedIn: string };
export type SkillGroup = { group: string; tint: Tint; items: Skill[] };

export const skills: SkillGroup[] = [
  {
    group: "Frontend",
    tint: "sky",
    items: [
      { name: "React.js", usedIn: "RentLESS, LabelLift, InterviewIQ, TalentAI-Nexus, Store Rating App" },
      { name: "Next.js", usedIn: "LabelLift, Hackveda, TalentAI-Nexus, AI Spend Audit, Amazon Clone" },
      { name: "JavaScript", usedIn: "Every project and internship, including ES6+ at LabelLift" },
      { name: "TypeScript", usedIn: "RentLESS, LabelLift, TalentAI-Nexus, AI Spend Audit" },
      { name: "Tailwind CSS", usedIn: "RentLESS, LabelLift, TalentAI-Nexus, Amazon Clone" },
      { name: "HTML", usedIn: "All web work, and the smaller builds" },
      { name: "CSS", usedIn: "All web work, and the smaller builds" },
    ],
  },
  {
    group: "State",
    tint: "lav",
    items: [
      { name: "Redux Toolkit", usedIn: "TalentAI-Nexus" },
      { name: "Zustand", usedIn: "Amazon Clone" },
    ],
  },
  {
    group: "Backend",
    tint: "sage",
    items: [
      { name: "Node.js", usedIn: "InterviewIQ, Store Rating App" },
      { name: "Express.js", usedIn: "InterviewIQ, Store Rating App" },
      { name: "REST APIs", usedIn: "10+ integrated at LabelLift, plus RentLESS and the full-stack projects" },
      { name: "Python and FastAPI", usedIn: "Backend API workflows in RentLESS" },
    ],
  },
  {
    group: "Database",
    tint: "peach",
    items: [
      { name: "MongoDB", usedIn: "InterviewIQ: report history with 2+ schemas" },
      { name: "PostgreSQL", usedIn: "RentLESS, Store Rating App (Neon), AI Spend Audit (Supabase)" },
    ],
  },
  {
    group: "Auth, APIs and AI",
    tint: "rose",
    items: [
      { name: "JWT Authentication", usedIn: "InterviewIQ: register, login, logout, 5+ protected routes" },
      { name: "API Integration", usedIn: "LabelLift and RentLESS frontends against REST backends" },
      { name: "Gemini API", usedIn: "InterviewIQ: interview report generation" },
      { name: "Groq API", usedIn: "TalentAI-Nexus scam checks and feedback, AI Spend Audit summaries" },
    ],
  },
  {
    group: "Tools",
    tint: "sky",
    items: [
      { name: "Git and GitHub", usedIn: "Daily, including PR-based code reviews at LabelLift" },
      { name: "Postman", usedIn: "Testing API endpoints" },
      { name: "Vercel", usedIn: "Hosting for most of my deployed projects" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const journey = [
  { when: "2022", title: "Started B.Tech in Computer Science", text: "At Oriental Institute of Science and Technology, Bhopal (RGPV). Graduating in 2026 with a CGPA of 8.34." },
  { when: "Jun 2025", title: "First internship, Hackveda Solutions", text: "Web Developer Intern. I worked on a doctor search web app built with Next.js." },
  { when: "Oct 2025", title: "LabelLift", text: "Software Development Engineer Intern. Dashboards, wallet and transaction screens, and 10+ REST API integrations." },
  { when: "2026", title: "Projects with a backend", text: "InterviewIQ, TalentAI-Nexus and a few more: JWT auth, databases and AI APIs, so the whole stack was mine to figure out." },
  { when: "Oct 2026", title: "Quest Digiflex", text: "MERN Full Stack Developer Intern, building the RentLESS rental platform across frontend and backend." },
];

export const approach = [
  {
    title: "Get the rules right first",
    text: "A lot of my work on RentLESS is validation and business rules: listing details, room configurations, EPC ratings, pricing conditions. A screen is only as good as the rules behind it.",
  },
  {
    title: "Build a component once",
    text: "At LabelLift I built 8+ reusable React components for the dashboard, wallet and transaction screens. The second screen should be faster than the first.",
  },
  {
    title: "Keep the integration simple",
    text: "Many of the bugs I fix sit between frontend and backend: a field named differently, data mapped wrongly. I try to catch those early and keep the contract between the two plain.",
  },
  {
    title: "Review and write it down",
    text: "I work in Agile sprints with PR-based reviews, and I write documentation as I go. It makes releases calmer for everyone.",
  },
];

export const education = [
  { school: "Oriental Institute of Science and Technology", detail: "B.Tech, Computer Science · CGPA 8.34", years: "2022 – 2026" },
  { school: "Daisy Dales Senior Secondary School, Indore", detail: "Class XII · 80.6%", years: "2022" },
];
