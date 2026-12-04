export const siteConfig = {
  name: "Shahid Khan Swati",
  brand: "Shahid",
  title: "Full Stack & AI Engineer",
  tagline:
    "Building intelligent, production-ready web products with clean architecture and thoughtful UX.",
  email: "shahidkhanswati029@gmail.com",
  phone: "+92 3231501511",
  github: "https://github.com/shahidkhanswati029",
  location: "Pakistan",
  years: "2+",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/ai", label: "AI Work" },
  { href: "/contact", label: "Contact" },
];

export const about = {
  intro:
    "I'm a Full Stack Software Engineer with 2+ years of experience delivering reliable products for national and international teams across Fintech, E-commerce, Education, and Legal-tech.",
  focus:
    "I specialize in MERN/PERN stacks, Next.js applications, and AI-assisted product features — from secure REST APIs and optimized databases to LLM-powered workflows that make products feel smarter.",
  highlights: [
    { label: "Years building", value: "2+" },
    { label: "Live products", value: "3+" },
    { label: "Stacks", value: "MERN · PERN · AI" },
  ],
};

export const experiences = [
  {
    company: "Petalnex Pvt Ltd",
    location: "Pakistan",
    role: "Associate Software Engineer",
    period: "Jun 2025 – Present",
    highlights: [
      "Shipping MERN and PERN applications across Fintech, E-commerce, and Education domains with production-grade reliability.",
      "Containerizing services with Docker to accelerate environment setup and smooth deployments across Development, Staging, and Production.",
      "Collaborating in code reviews and system design discussions to raise code quality and design scalable solutions.",
      "Exploring AI-assisted features — prompt-driven flows, smart search, and automation hooks — to improve product UX.",
    ],
  },
  {
    company: "NLC",
    location: "Pakistan",
    role: "Jr Software Engineer",
    period: "Feb 2024 – Aug 2024",
    highlights: [
      "Built full-stack mini products with MERN and PERN stacks, delivering practical solutions across multiple domains.",
      "Applied caching strategies and query optimizations that improved page load times and overall responsiveness.",
      "Practiced security fundamentals: environment variables, input validation, and vulnerability-aware code reviews.",
      "Contributed to schema design and query tuning for faster, more reliable data retrieval.",
    ],
  },
  {
    company: "Freelance",
    location: "Remote",
    role: "Software Developer",
    period: "Sep 2021 – Aug 2023",
    highlights: [
      "Designed and customized responsive websites for small clients with clean layouts and smooth UX.",
      "Partnered with clients to clarify requirements and ship on time with clear communication.",
      "Created lightweight documentation and handover notes for easy maintenance and updates.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "ShadCN",
      "Redux",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "RBAC",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    title: "AI & Intelligent Systems",
    items: [
      "OpenAI API",
      "LangChain",
      "Vercel AI SDK",
      "Prompt Engineering",
      "RAG Pipelines",
      "Embeddings",
      "Chat UX",
      "AI Automation",
    ],
  },
  {
    title: "Tooling & Quality",
    items: ["Git", "GitHub", "Docker", "Jest", "CI basics", "Query Optimization"],
  },
];

export const projects = [
  {
    title: "Online Dispute Resolution System",
    short: "ODRS",
    url: "https://odrs.petalwebdev.com",
    role: "Backend Developer",
    tags: ["Node.js", "Express", "MongoDB", "JWT", "RBAC"],
    description:
      "Judiciary Online Dispute Resolution platform with secure, scalable REST APIs for case management, hearings, and judicial workflows.",
    points: [
      "Designed MongoDB/Mongoose models for cases, hearings, and role-based judicial flows.",
      "Implemented JWT authentication and RBAC for multiple judicial roles.",
      "Hardened validation and error handling for data integrity and safe frontend integration.",
    ],
    accent: "teal",
  },
  {
    title: "Islamic Savings Center",
    short: "ISC",
    url: "https://islamicsavingscenter.com",
    role: "Full Stack",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Caching"],
    description:
      "Full-stack savings platform with stronger query performance, caching, and a smoother frontend experience.",
    points: [
      "Improved PostgreSQL queries and added caching for faster responses.",
      "Strengthened Next.js frontend structure and loading performance.",
      "Raised overall stability, usability, and application quality.",
    ],
    accent: "ember",
  },
  {
    title: "MohitDecodes",
    short: "MD",
    url: "https://mohitdecodes.com",
    role: "Frontend Engineer",
    tags: ["React", "Tailwind", "Animation", "Theming"],
    description:
      "Promotional website for a YouTube brand with theme switching, animated hero copy, and polished responsive viewing.",
    points: [
      "Built the UI in React and Tailwind with a clean promotional layout.",
      "Added theme switching for accessibility and personalization.",
      "Shipped animated hero text and seamless desktop-to-mobile experience.",
    ],
    accent: "ink",
  },
  {
    title: "AI Knowledge Copilot",
    short: "AI",
    url: "/ai",
    role: "AI Full Stack",
    tags: ["Next.js", "OpenAI", "RAG", "Embeddings"],
    description:
      "Concept-to-build AI assistant pattern: retrieve domain knowledge, ground LLM answers, and stream conversational UX for support and onboarding flows.",
    points: [
      "Designed RAG-style retrieval with embeddings for grounded responses.",
      "Built streaming chat UX patterns suited for product support use cases.",
      "Focused on safe prompts, clear citations, and production-friendly API design.",
    ],
    accent: "teal",
    featured: true,
  },
];

export const aiCapabilities = [
  {
    title: "Conversational Product UX",
    detail:
      "Streaming chat interfaces, suggested actions, and guardrailed prompts that feel native inside real applications.",
  },
  {
    title: "RAG & Knowledge Search",
    detail:
      "Document ingestion, embeddings, and retrieval pipelines so answers stay grounded in your content — not generic guesses.",
  },
  {
    title: "Automation Workflows",
    detail:
      "AI-assisted triage, summarization, and content generation wired into Node.js backends and existing business logic.",
  },
  {
    title: "Safe Integration Patterns",
    detail:
      "API design, rate limits, validation, and observability so AI features ship with the same care as core product systems.",
  },
];

export const education = {
  degree: "B.S. in Computer Sciences",
  school: "Hazara University, Mansehra, Pakistan",
};
