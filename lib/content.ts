export const SITE_URL = "https://www.vinod.codes";

export const PROFILE = {
  firstName: "Vinodkumar",
  lastName: "Kadli",
  role: "Full-stack & AI engineer",
  location: "Bengaluru, India",
  intro: "I build the interfaces people use and the systems behind them, from voice apps and search to APIs and multi-agent workflows.",
  bio: "I’m a full-stack engineer based in Bengaluru. My work spans React interfaces, Python services, and the background workers and databases that keep them running. Lately I’ve focused on multi-agent workflows and retrieval systems.",
};

export const CONTACT_LINKS = {
  email: "vinodkumarkadli7022@gmail.com",
  github: "https://github.com/vinodkadli7022",
  linkedin: "https://www.linkedin.com/in/vinodkumar-kadli-b40b91293",
  resume: "https://drive.google.com/file/d/1XDyx_Po-VDWR7odIzqaY9rteSsI7uIcw/view?usp=sharing",
};

export interface Project {
  title: string;
  category: string;
  description: string;
  result: string;
  tools: string[];
  github?: string;
  live?: string;
}

export interface FeaturedProject extends Project {
  slug: string;
  discipline: "AI & data" | "Web & systems";
  visual:
    | { kind: "image"; source: string; alt: string }
    | { kind: "voice" }
    | { kind: "results"; metrics: { value: string; label: string }[] };
  role: string;
  problem: string;
  approach: { title: string; description: string }[];
  outcome: string;
}

export const VOICE_KHATA: FeaturedProject = {
  slug: "voice-khata",
  title: "Voice Khata",
  category: "Speech AI · Mobile web",
  discipline: "AI & data",
  description: "A voice-first ledger for Indian shopkeepers to record credit, collect payments, and track stock in the language they use at the counter.",
  result: "Great Indian AI Internship Challenge",
  role: "Solo build for the Gnani.ai challenge",
  visual: { kind: "voice" },
  tools: ["React PWA", "FastAPI", "PostgreSQL", "Gnani Prisma STT", "Gnani Timbre TTS"],
  problem: "Typing customer names and amounts can interrupt service at a busy shop counter. A voice interface has to make entries easier while giving the owner a chance to catch recognition errors.",
  approach: [
    { title: "Capture speech from a mobile app", description: "The React PWA sends audio to FastAPI. Gnani’s speech recognition transcribes the command and a rules-based extractor identifies the customer, intent, and amount." },
    { title: "Confirm before writing", description: "The backend keeps the proposed entry pending until the shopkeeper confirms by voice or tap. The ledger stores amounts in integer paise and records corrections as reversal entries." },
    { title: "Make the ledger useful between transactions", description: "The prototype covers stock updates, shareable payment reminders, and a spoken daily briefing." },
  ],
  outcome: "The challenge prototype connects multilingual speech input to a ledger with explicit confirmation. The app designs shown here use fictional shop data.",
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  VOICE_KHATA,
  {
    slug: "compliance-ai",
    title: "ComplianceAI",
    category: "Compliance tooling",
    discipline: "Web & systems",
    description: "A license dashboard for Indian small businesses, with document storage, renewal reminders, and tools for chartered accountants.",
    result: "Open Innovation winner · NMIT Hacks 2026",
    role: "Backend development and interface redesign · Team of three",
    visual: { kind: "image", source: "/projects/compliance-dashboard.webp", alt: "ComplianceAI demo dashboard showing the license summary and upcoming renewals for a sample restaurant" },
    tools: ["React", "Supabase", "Gemini", "Tesseract.js", "Resend"],
    github: "https://github.com/vinodkadli7022/compilance_ai",
    live: "https://compilance-ai.onrender.com/",
    problem: "Small business owners and their chartered accountants need a shared view of compliance documents and renewals. Owners also need control over who can see the material they store.",
    approach: [
      { title: "Build the backend services", description: "I worked on API routes and services for document extraction, renewals, and reminders, along with the database schema and persistence fixes." },
      { title: "Help owners get to the right workspace", description: "I redesigned the landing, onboarding, and business selector screens. Owners get a document vault and can share records with their accountant through the compliance workspace." },
    ],
    outcome: "Our three-person team built the project in 48 hours and won the Open Innovation track at NMIT Hacks 2026. The dashboard shown here is the project’s sample restaurant demo.",
  },
  {
    slug: "rag-hallucination",
    title: "RAG Hallucination Detection",
    category: "Applied ML research",
    discipline: "AI & data",
    description: "An evidence-aware verifier that checks individual claims against retrieved passages and can defer uncertain judgments.",
    result: "Evaluated on a held-out RAGTruth test set",
    role: "University research project · Four-person team",
    live: "https://hallucination-ac5g.onrender.com/",
    visual: { kind: "results", metrics: [
      { value: "91.89%", label: "Test accuracy" },
      { value: "18,657", label: "Held-out claims" },
    ] },
    tools: ["Python", "DeBERTa-v3", "Gradient boosting", "RAGTruth", "FastAPI"],
    problem: "RAG answers can contain unsupported claims even when relevant evidence is available. The team studied how to identify those claims and decide when a prediction is too uncertain to return.",
    approach: [
      { title: "Split the benchmark by source", description: "We kept sources separate across training, tuning, calibration, and testing to avoid evaluating on material the model had already seen." },
      { title: "Combine semantic and tabular signals", description: "The project combines a DeBERTa cross-encoder with a gradient-boosted model that uses 48 features, including lexical overlap and entity and number grounding." },
      { title: "Calibrate and defer", description: "The research compares global and evidence-conditioned calibration, and uses a confidence threshold to defer low-confidence predictions." },
    ],
    outcome: "The team’s documented test run reported 91.89% accuracy and 85.63% ROC-AUC for the evidence-conditioned model on 18,657 held-out RAGTruth claims.",
  },
  {
    slug: "genius-ai",
    title: "GeniusAI",
    category: "Multi-agent AI",
    discipline: "AI & data",
    description: "A recruiting copilot that turns candidate research into evidence-linked scorecards and drafts outreach for recruiter review.",
    result: "Recruiter approval before outreach",
    role: "Solo build",
    visual: { kind: "image", source: "/projects/genius-ai.webp", alt: "" },
    tools: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "pgvector", "React"],
    github: "https://github.com/vinodkadli7022/Recruiting-Agent",
    problem: "Recruiters reviewing an engineering candidate may need to cross-check a résumé, public repositories, and a role-specific rubric before they can explain a recommendation or draft a useful follow-up.",
    approach: [
      { title: "Queue the research", description: "A FastAPI endpoint accepts a résumé upload or signed webhook. Celery workers process the job through Redis so intake can return while agents work in the background." },
      { title: "Connect claims to sources", description: "A research agent gathers public technical evidence. A reasoning agent links its scorecard to that evidence and records what it could not verify." },
      { title: "Pause for review", description: "A recruiter can approve, edit, or reject the prepared outreach. The action agent runs only after approval, and the project defaults to a dry run." },
    ],
    outcome: "The copilot brings intake, candidate research, review, and follow-up into one workflow. The recruiter retains control over consequential actions.",
  },
  {
    slug: "ilap",
    title: "ILAP",
    category: "Identity & access",
    discipline: "Web & systems",
    description: "An identity lifecycle platform for onboarding, role changes, and offboarding, with role-based access and an audit trail.",
    result: "Finalist · Srijin Atos 2026",
    role: "Hackathon project",
    visual: { kind: "image", source: "/projects/ilap.webp", alt: "" },
    tools: ["React", "Node.js", "Express", "MongoDB", "RBAC"],
    github: "https://github.com/vinodkadli7022/IAM-lifecycle",
    live: "https://iam-lifecycle-96hg.vercel.app/",
    problem: "When someone joins a company, switches teams, or leaves, their permissions need to change with them. Ticket-based handoffs make it hard to see who granted access and whether it was removed.",
    approach: [
      { title: "Model the employee lifecycle", description: "The MVP groups provisioning, role changes, and offboarding into guided workflows managers can start from a conversational interface." },
      { title: "Make access changes traceable", description: "Permission templates bundle access by role. Role-based checks restrict the available actions, and MongoDB stores audit records for changes." },
    ],
    outcome: "The prototype reached the Srijin Atos 2026 finals. Its demo lets visitors try separate employee and manager views and inspect how an onboarding action appears in the audit log.",
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    title: "KCET All-in-One",
    category: "Education tools",
    description: "A Next.js project that brings rank estimation, past-paper practice, and college discovery into one KCET resource.",
    result: "Search, filter, and compare colleges",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://kcet-all-in-one.vercel.app/",
  },
  {
    title: "Candidate Search Engine",
    category: "Information retrieval",
    description: "An offline search engine that combines FAISS vector search with BM25 keyword retrieval through Reciprocal Rank Fusion.",
    result: "1,732 profiles indexed offline",
    tools: ["Python", "FAISS", "BM25", "RRF"],
    github: "https://github.com/vinodkadli7022/candidate-search-engine",
  },
  {
    title: "Plagiarism Detection System",
    category: "Document similarity",
    description: "A full-stack similarity tool that compares documents using k-gram shingling and Jaccard similarity.",
    result: "Under 12 ms for similarity on 10,000-word documents",
    tools: ["TypeScript", "k-gram hashing", "Jaccard similarity"],
    github: "https://github.com/vinodkadli7022/plagiarism-detection-system",
    live: "https://plagiarism-detection-system-steel.vercel.app/",
  },
  {
    title: "AuctionX-2",
    category: "Real-time applications",
    description: "A multiplayer cricket auction with live bids and a synchronized auction room.",
    result: "Multi-user state sync under 80 ms",
    tools: ["React", "Node.js", "Real-time state sync"],
    github: "https://github.com/vinodkadli7022/AuctionX-2",
    live: "https://auction-x-2.vercel.app/",
  },
  {
    title: "TERRITORIA",
    category: "Multiplayer game",
    description: "A territory strategy game on a 50 × 50 grid with concurrent player state over WebSockets.",
    result: "WebSocket distribution through Redis Pub/Sub",
    tools: ["React", "Vite", "Socket.IO", "Redis"],
    github: "https://github.com/vinodkadli7022/TERRITORIA",
    live: "https://territoria-blond.vercel.app/",
  },
];

export const INDUSTRIAL_PROJECT = {
  result: "Finalist · Ascent Scaler Hackathon",
  title: "Industrial Operations Brain",
  description: "A multi-agent system for industrial operations, with a dashboard, AI Daily Brief, machine digital twins, an expert copilot, a knowledge graph, and a compliance agent.",
  tools: ["Gemini 2.0 Flash", "Groq Llama 3.3 70B", "bge-small-en-v1.5", "Neo4j Aura", "Supabase pgvector", "Render", "Vercel"],
};

export const EXPERIENCE = [
  {
    years: "2026",
    role: "Full-Stack Engineer Intern",
    company: "Saarthi",
    description: "Built and shipped production FastAPI microservices.",
  },
  {
    years: "2023 — 2027",
    role: "B.Tech, Computer Science & Engineering",
    company: "M.S. Ramaiah University of Applied Sciences, Bengaluru",
    description: "8.9 CGPA. Coursework in compilers, full-stack development, and applied economics.",
  },
];

export const HONORS = [
  { award: "Winner", event: "NMIT Hacks 2026", description: "ComplianceAI · Open Innovation track" },
  { award: "Finalist", event: "Srijin Atos 2026", description: "Identity Lifecycle Automation Platform" },
  { award: "Finalist", event: "Ascent Scaler Hackathon", description: "Industrial Operations Brain" },
];

export const STACK = [
  { label: "Languages", items: "Python, TypeScript, JavaScript, C++" },
  { label: "Backend", items: "FastAPI, Node.js, Express, Celery, Redis" },
  { label: "AI & retrieval", items: "RAG, multi-agent orchestration, FAISS, BM25" },
  { label: "Data", items: "PostgreSQL, Supabase, pgvector, Neo4j, MongoDB" },
  { label: "Frontend", items: "React, Next.js, Vue.js, Tailwind CSS" },
  { label: "Infrastructure", items: "Docker, Render, Vercel, Git" },
];
