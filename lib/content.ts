export const SITE_URL = "https://www.vinod.codes";

export const PROFILE = {
  firstName: "Vinodkumar",
  lastName: "Kadli",
  role: "Full-stack & AI engineer",
  location: "Bengaluru, India",
  intro: "I build AI agents, full-stack products, and interactive experiences, from evaluated content pipelines and MCP tools to real-time web games.",
  bio: "I’m a full-stack and AI engineer based in Bengaluru. My recent work includes evidence-grounded content generation, model evaluation, MCP-based agents, browser privacy, and WebGL games. I enjoy connecting the user experience to the APIs, databases, and background workers behind it.",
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
  discipline: "AI & data" | "Web & systems" | "Games & graphics";
  visual:
    | { kind: "image"; source: string; alt: string; caption?: string; framed?: boolean }
    | { kind: "voice" }
    | { kind: "dubloop" }
    | { kind: "results"; label: string; metrics: { value: string; label: string }[] };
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

export const DUBLOOP: FeaturedProject = {
  slug: "dubloop",
  title: "DubLoop",
  category: "AI content & game generation",
  discipline: "AI & data",
  description: "An AI content engine that turns trending topics into playable mini-games, validates them before publication, and learns which generation strategies work through player feedback.",
  result: "75% publication acceptance in a 20-topic live benchmark",
  role: "Independent engineering prototype",
  visual: { kind: "dubloop" },
  tools: ["Next.js", "Python", "FastAPI", "PostgreSQL", "Celery", "Redis", "Groq", "scikit-learn"],
  github: "https://github.com/vinodkadli7022/Dubloop",
  live: "https://dublooop.vercel.app/",
  problem: "Automatically generated educational games need reliable facts, valid structure and playable mechanics. Publishing raw model output can introduce mistakes and gives developers little evidence about what to improve.",
  approach: [
    { title: "Ground game generation", description: "The pipeline discovers and scores topics, retrieves evidence, and generates one of four structured game formats through a pluggable model provider." },
    { title: "Evaluate before publication", description: "Six gates check schema, factuality, playability, difficulty, duplication, and safety. Recoverable defects can trigger bounded repair attempts." },
    { title: "Learn from player interaction", description: "Trusted React components render games and the server scores them. An idempotent event pipeline records engagement, and a Thompson Sampling optimizer adjusts strategy weights while separating real and synthetic events." },
  ],
  outcome: "In a documented 20-topic live Groq benchmark, the evaluated pipeline accepted 15 games for publication and improved the average quality score from 45.5 to 91.0. This small benchmark also reported higher latency (33.1 seconds versus 11.6 seconds) and some conservative factuality false alarms.",
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  DUBLOOP,
  {
    slug: "twiggy-genie",
    title: "Twiggy Genie",
    category: "MCP commerce agent",
    discipline: "AI & data",
    description: "A conversational food-ordering prototype that searches menus, applies diet, allergen and budget constraints, and streams simulated order updates.",
    result: "3,000 dishes · eight shared MCP tools",
    role: "Engineering prototype",
    visual: { kind: "results", label: "Simulated commerce catalogue", metrics: [
      { value: "3,000", label: "Dishes" },
      { value: "8", label: "Typed MCP tools" },
    ] },
    tools: ["Python", "Starlette", "MCP", "SQLite", "Server-sent events", "JavaScript"],
    github: "https://github.com/vinodkadli7022/Twiggy-genie",
    live: "https://twiggy-genie-3gyp.onrender.com/",
    problem: "Food assistants need to handle ambiguous requests while enforcing dietary restrictions, budgets, and the exact contents of an order across browser chat and external tool clients.",
    approach: [
      { title: "Share the commerce contract", description: "The browser and Streamable HTTP MCP endpoint call the same eight typed tools for searching, cart edits, checkout previews, tracking, and cancellation." },
      { title: "Validate each proposed action", description: "A local planner interprets supported requests, while the commerce layer enforces profile constraints. Cart previews require explicit, short-lived confirmation before an order can be placed." },
      { title: "Stream order activity", description: "User-owned carts and order records persist in SQLite, and server-sent events deliver simulated kitchen milestones to the browser." },
    ],
    outcome: "The project supports a bundled catalogue of 3,000 dishes from 120 restaurants across six Indian cities. Its hosted demo uses simulated orders, and the documented setup works with the local planner without a model key.",
  },
  {
    slug: "gravity-break",
    title: "Gravity Break",
    category: "3D parkour game",
    discipline: "Games & graphics",
    description: "A browser-based rooftop time trial with gravity inversion, momentum-based jumps, dashes, and three courses.",
    result: "Three courses · offline playable build",
    role: "Game development project",
    visual: { kind: "image", source: "/projects/gravity-break.webp", alt: "Gravity Break's rooftop city artwork", caption: "Original menu artwork from Gravity Break." },
    tools: ["Three.js", "WebGL 2", "TypeScript", "Vite", "Web Audio"],
    github: "https://github.com/vinodkadli7022/Gravity-break",
    live: "https://gravity-break.vercel.app/",
    problem: "A first-person time trial needs readable routes, responsive movement and camera behavior that remains manageable when gravity reverses.",
    approach: [
      { title: "Tune movement and simulation", description: "The game uses a fixed 120 Hz simulation, buffered jumps, a short grace period after stepping off a platform, and a timed dash cooldown." },
      { title: "Guide players through 3D routes", description: "Instanced skyline geometry, colored takeoff strips and transfer rings communicate jumps and gravity flips. Three courses introduce increasingly varied gaps." },
      { title: "Support different controls", description: "Keyboard, mouse and touch input share the movement system. Field of view, look sensitivity and reduced-motion settings adjust the presentation." },
    ],
    outcome: "Gravity Break ships as both a web build and a standalone offline HTML game, with local personal bests and automated movement and course simulations.",
  },
  {
    slug: "deep-below",
    title: "Deep Below",
    category: "Underwater exploration game",
    discipline: "Games & graphics",
    description: "A WebGL submarine expedition where players use sonar, manage oxygen, recover relics, and escape an underwater hunter.",
    result: "Four exploration zones · deterministic gameplay tests",
    role: "Game development project",
    visual: { kind: "image", source: "/projects/deep-below.webp", alt: "In-game submarine camera capture during a Deep Below dive", caption: "A dive captured with the in-game camera." },
    tools: ["JavaScript", "Three.js", "WebGL 2", "Vite", "Web Audio"],
    github: "https://github.com/vinodkadli7022/DEEP-BELOW-Underwater-exploration",
    live: "https://deep-below-underwater-exploration.vercel.app/",
    problem: "An exploration game needs navigable environments and resource-management systems that make discovery and escape meaningful.",
    approach: [
      { title: "Model the dive", description: "The simulation manages sonar pulses, relic gates, oxygen, damage, salvage and the hunter’s response to a detected ping." },
      { title: "Render the underwater world", description: "The game layers photographic backgrounds with real-time geometry for the submarine, creatures and ruins, and includes desktop and touch controls." },
      { title: "Test the expedition", description: "Deterministic simulations exercise resource handling, upgrades, sonar mechanics and the complete escape sequence." },
    ],
    outcome: "Players can complete a four-zone expedition, save in-game photos, and keep upgrades and expedition notes locally. A standalone HTML build supports offline play.",
  },
  {
    slug: "veilbrowse",
    title: "VeilBrowse",
    category: "Browser agent privacy",
    discipline: "AI & data",
    description: "A browser-native privacy firewall that sanitizes DOM and visual context locally before passing it to an agent and validates proposed browser actions.",
    result: "23 synthetic test cases evaluated",
    role: "Privacy research prototype",
    visual: { kind: "results", label: "Synthetic privacy benchmark", metrics: [
      { value: "23", label: "Test cases" },
      { value: "13", label: "Sensitive regions redacted" },
    ] },
    tools: ["TypeScript", "Browser extensions", "DOM scanning", "Local OCR", "Computer vision"],
    github: "https://github.com/vinodkadli7022/VeilBrowse",
    problem: "Browser agents can inadvertently expose field values and visual personal information when sending webpage context to a reasoning service. Proposed actions can also target sensitive elements.",
    approach: [
      { title: "Scan context locally", description: "DOM heuristics and visual detection identify sensitive regions before the browser constructs a representation for the agent." },
      { title: "Apply a privacy boundary", description: "The local redaction layer masks sensitive context and strips sensitive URL parameters. The outbound request uses a typed, sanitized envelope." },
      { title: "Validate proposed actions", description: "Separate schema and contextual checks reject unsupported actions and sensitive targets before browser execution. The documented prototype uses a local mock reasoning provider." },
    ],
    outcome: "The documented 23-case synthetic benchmark reported no classification errors and all 13 sensitive regions redacted. These results apply to the benchmark cases and do not establish general PII detection performance.",
  },
  {
    slug: "aegis-risk-engine",
    title: "Aegis Risk Engine",
    category: "Applied ML · Fraud risk",
    discipline: "AI & data",
    description: "A merchant fraud-risk prototype that scores transactions, surfaces explaining signals, and routes uncertain cases into a reversible review workflow.",
    result: "Evaluated on 20,000 held-out IEEE-CIS rows",
    role: "Applied engineering prototype",
    visual: { kind: "results", label: "IEEE-CIS held-out test", metrics: [
      { value: "42.2%", label: "PR-AUC" },
      { value: "59.4%", label: "Recall" },
    ] },
    tools: ["TypeScript", "React", "Express", "Cost-sensitive thresholding", "Risk attributions"],
    github: "https://github.com/vinodkadli7022/aegis-risk-engine",
    problem: "Merchants need to screen suspicious transactions while limiting unnecessary intervention on legitimate orders and explaining the evidence behind a risk score.",
    approach: [
      { title: "Score and explain", description: "A shared inference module exposes a risk score and SHAP-style attributions through an Express API and a React review console." },
      { title: "Apply a cost-sensitive policy", description: "The workflow supports automatic approval, human review or a request for more evidence. The operating threshold is selected using validation data." },
      { title: "Document the benchmark", description: "The methodology page reports threshold sweeps, calibration and limitations. The IEEE-CIS fraud label is used as a loss proxy." },
    ],
    outcome: "The project reports 42.2% PR-AUC on its 20,000-row held-out set. At the selected threshold, recall was 59.4% and precision was 16.0%, illustrating the trade-off involved in fraud screening.",
  },
  VOICE_KHATA,
  {
    slug: "compliance-ai",
    title: "ComplianceAI",
    category: "Compliance tooling",
    discipline: "Web & systems",
    description: "A license dashboard for Indian small businesses, with document storage, renewal reminders, and tools for chartered accountants.",
    result: "Open Innovation winner · NMIT Hacks 2026",
    role: "Backend development and interface redesign · Team of three",
    visual: { kind: "image", source: "/projects/compliance-dashboard.webp", alt: "ComplianceAI demo dashboard showing the license summary and upcoming renewals for a sample restaurant", caption: "ComplianceAI demo with sample restaurant data.", framed: true },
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
    visual: { kind: "results", label: "RAGTruth test set", metrics: [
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
    title: "DigiWallet",
    category: "Event-driven backend",
    description: "A Java wallet-services project with account, transaction and notification components connected through event-driven messaging.",
    result: "Wallet creation, transfers and email notifications",
    tools: ["Java", "Spring Boot", "Kafka", "Redis", "MySQL"],
    github: "https://github.com/vinodkadli7022/Digiwallet",
  },
  {
    title: "AmazonHelp Support Agent",
    category: "Agent evaluation & retrieval",
    description: "A first-response assistant prototype that classifies support requests, drafts responses from similar historical conversations, and escalates sensitive cases. Built using a public customer-support dataset.",
    result: "11 intent classes · 200 hand-audited evaluation examples",
    tools: ["Python", "TF-IDF", "Rules-based routing", "Pytest"],
    github: "https://github.com/vinodkadli7022/amazon-agent",
  },
  {
    title: "ChatStream",
    category: "Real-time messaging",
    description: "A messaging application with optimistic updates, reconnect queues, delivery receipts, member-checked WebSockets, and server-side text and image moderation.",
    result: "Two-session split-screen demonstration",
    tools: ["TypeScript", "React", "Express", "Socket.IO", "Prisma", "SQLite"],
    github: "https://github.com/vinodkadli7022/chit-chat",
  },
  {
    title: "Wall Calendar",
    category: "Interactive frontend",
    description: "A responsive calendar with animated month transitions, date-range selection, keyboard navigation, local notes and light/dark themes.",
    result: "Persistent notes and range selection",
    tools: ["Next.js", "TypeScript", "Framer Motion", "CSS Modules"],
    github: "https://github.com/vinodkadli7022/calendar-event",
    live: "https://calendar-event-red.vercel.app/",
  },
  {
    title: "VedaAI",
    category: "AI education tools",
    description: "An assessment and question-paper generator for teachers with background AI generation, streamed job progress and PDF export.",
    result: "Full-stack assessment creation workflow",
    tools: ["Next.js", "Express", "MongoDB", "BullMQ", "Redis", "Gemini", "WebSockets"],
    github: "https://github.com/vinodkadli7022/Veda-AI-assign",
    live: "https://veda-ai-assign-frontend.vercel.app/",
  },
  {
    title: "Sports Injury Classification",
    category: "Applied machine learning",
    description: "A classification study using historical football data to distinguish ligament injuries from other injuries, comparing decision trees, random forests and naive Bayes.",
    result: "1,134 labeled injury records in the documented dataset",
    tools: ["Python", "Pandas", "scikit-learn", "imbalanced-learn"],
    github: "https://github.com/vinodkadli7022/sports-injury-predication",
  },
  {
    title: "Heart Disease Classification",
    category: "Applied machine learning",
    description: "An educational binary-classification study using clinical attributes, feature engineering, model comparison and evaluation.",
    result: "Reproducible training and evaluation script",
    tools: ["Python", "Pandas", "NumPy", "scikit-learn"],
    github: "https://github.com/vinodkadli7022/Heart-Diseases-Predictor",
  },
  {
    title: "Leave Management System",
    category: "Full-stack business application",
    description: "An employee and employer portal with role-based authentication, leave requests and approval workflows.",
    result: "JWT authentication and a role-based REST API",
    tools: ["Vue 3", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/vinodkadli7022/Leave-manage",
  },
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
  { label: "Languages", items: "Python, TypeScript, JavaScript, Java, C++" },
  { label: "Backend", items: "FastAPI, Starlette, Node.js, Express, Spring Boot" },
  { label: "AI & retrieval", items: "MCP, RAG, multi-agent orchestration, FAISS, BM25, model evaluation, scikit-learn" },
  { label: "Data", items: "PostgreSQL, SQLite, MySQL, MongoDB, Supabase, pgvector, Neo4j" },
  { label: "Async systems", items: "Celery, Kafka, Redis, BullMQ, Socket.IO, server-sent events" },
  { label: "Frontend & graphics", items: "React, Next.js, Vue.js, Tailwind CSS, Three.js, WebGL 2" },
  { label: "Infrastructure", items: "Docker, GitHub Actions, Render, Vercel, Git" },
];
