// ============================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file to update the site.
// ============================================================

export const profile = {
  name: "Aman Chaudhary",
  handle: "aman", // shown in the logo as "aman.dev"
  lede:
    "AI engineer building and evaluating LLM systems: agent memory, retrieval and evals, plus the full-stack apps around them. Open to AI/ML, GenAI and full-stack roles.",
  // Hero pills. `href` makes a pill a link (e.g. scroll to a section).
  pills: [
    { text: "Immediate joiner", blink: true },
    { text: "Paper accepted · NetCrypt 2026", href: "#research" },
  ],
  email: "amanchaudharyy01@gmail.com",
  // Put your resume at public/resume.pdf. Set to "" to hide the Resume button (GitHub button shows instead).
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/amn-00",
    linkedin: "https://linkedin.com/in/aman-chaudhary-dev",
    leetcode: "https://leetcode.com/u/amanchaudharyy01",
  },
  // FUT-style player card in the hero. Keep ratings modest and defensible.
  card: {
    name: "AMAN",
    rating: 94,
    position: "AI ENGINEER",
    stats: [
      { label: "PY", value: 92, full: "Python" },
      { label: "LLM", value: 90, full: "LLM apps & tool use" },
      { label: "RAG", value: 88, full: "Retrieval & embeddings" },
      { label: "MEM", value: 89, full: "Agent memory systems" },
      { label: "EVAL", value: 86, full: "Evals & benchmarks" },
      { label: "DSA", value: 88, full: "Data structures & algorithms" },
    ],
  },
  // Terminal (stats section): each entry is a command and the lines it prints each entry is a command and the lines it prints
  terminal: [
    { cmd: "whoami", out: ["Aman Chaudhary · AI engineer (LLM systems + full-stack)"] },
    { cmd: "ls ~/projects", out: ["lethe/  pr-review-agent/  devpulse/  sentiment/  real-estate/"] },
    { cmd: "cat lethe/README.md", out: ["Long-term memory for LLM agents.", "97% on held-out tests with 88% fewer memories."] },
    { cmd: "pytest -q lethe", out: ["✓ 49 passed"] },
    { cmd: "npm test --prefix devpulse", out: ["✓ 17 integration tests passed"] },
    { cmd: "status", out: ["open to work · immediate joiner"] },
  ],
};

export const navLinks = [
  { label: "What I bring", href: "#bring" },
  { label: "Projects", href: "#work" },
  { label: "Stats", href: "#stats" },
  { label: "Contact", href: "#contact" },
];

// "How I play" tactics board: three moves, left to right on the pitch.
export const gamePlan = [
  {
    no: 1,
    move: "Build",
    title: "Agents, RAG and full-stack apps",
    text: "LLM agents with long-term memory, retrieval with hallucination guards, and the FastAPI and Next.js apps around them.",
    proof: "lethe · DevPulse",
  },
  {
    no: 2,
    move: "Measure",
    title: "Evals before claims",
    text: "Baselines, held-out tests, an LLM judge and repeated runs with confidence intervals.",
    proof: "97% with 88% fewer memories",
  },
  {
    no: 3,
    move: "Ship",
    title: "Tested and live",
    text: "CI on every push and real deploys",
    proof: "66 tests in CI · 4 live demos",
  },
];

// Filter chips. Each project's `cat` must match one of these keys.
export const categories = [
  { key: "all", label: "All work" },
  { key: "ai", label: "AI / ML" },
  { key: "full", label: "Full-Stack" },
  { key: "back", label: "Backend" },
];

export const projects = [
  {
    title: "lethe",
    badge: "Flagship",
    cat: "ai",
    desc: "Long-term memory for LLM agents. It pulls durable facts out of chats, keeps a small active set in ChromaDB, archives the weakest memories and reloads them when a question needs them. Benchmarked against 4 baselines.",
    stat: "97% accuracy · 88% fewer memories",
    tags: ["Python", "FastAPI", "ChromaDB", "Groq", "49 tests"],
    links: [
      { label: "Live demo", href: "https://lethe-agent-memory.onrender.com" },
      { label: "Code", href: "https://github.com/amn-00/lethe-agent-memory" },
    ],
  },
  {
    title: "PR Review Agent",
    badge: "Flagship",
    cat: "ai",
    desc: "GitHub App that reviews pull requests. Three parallel LLM lanes flag candidate issues, then a hand-written tool-using agent checks each one against the repo and posts only confirmed findings as inline comments.",
    stat: "False positives 0.48 → 0.22/PR · 14/16 bugs caught",
    tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Groq"],
    links: [
      { label: "See a review", href: "https://github.com/amn-00/pr-agent-playground/pull/6" },
      { label: "Code", href: "https://github.com/amn-00/pr-review-agent" },
    ],
  },
  {
    title: "DevPulse",
    badge: "Flagship",
    cat: "full",
    desc: "Async standup and blocker tracker. Groq LLaMA turns updates into structured daily standup summaries, with JWT auth, a PostgreSQL schema and Redis caching.",
    stat: "17 Jest/Supertest tests in CI",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "GitHub Actions"],
    links: [
      { label: "Live demo", href: "https://devpulse-kappa-rouge.vercel.app" },
      { label: "Code", href: "https://github.com/amn-00/devpulse" },
    ],
  },
  {
    title: "Sentiment Analyzer",
    cat: "ai",
    desc: "Benchmarked TF-IDF + logistic regression against DistilBERT. TF-IDF hit 93.3% at 0.03 ms per input, 259× faster, so it serves in production with DistilBERT as the accuracy upgrade path.",
    stat: "93.3% · 0.03 ms/input · 259× faster",
    tags: ["Flask", "Scikit-learn", "DistilBERT", "Docker"],
    links: [
      { label: "Live demo", href: "https://sentiment-analysis-nlp-rrme.onrender.com" },
      { label: "Code", href: "https://github.com/amn-00/sentiment-analysis-nlp" },
    ],
  },
  {
    title: "Real Estate Valuation",
    cat: "ai",
    desc: "Property price model tuned with GridSearchCV and served through a Streamlit app.",
    stat: "R² 0.82 · RMSE −32.8%",
    tags: ["XGBoost", "GridSearchCV", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://real-estate-price-predictor-zbeesxpajdfgcuy6bgemu2.streamlit.app" },
      { label: "Code", href: "https://github.com/amn-00/real-estate-price-predictor" },
    ],
  },
  {
    title: "Diagnostics Booking API",
    cat: "back",
    desc: "Backend for booking diagnostic tests, with a mock payments flow.",
    stat: "REST API",
    tags: ["Backend", "Payments flow"],
    links: [{ label: "Code", href: "https://github.com/amn-00/eve-diagnostics-booking-api" }],
  },
];

// "Background" box. Groups show in this order. icon: "scroll" | "cap" | "lens" | "badge" | "star"
export const background = [
  {
    group: "Research",
    id: "research",
    items: [
      { icon: "scroll", title: "Thesis accepted at NetCrypt 2026, JNU", text: "Hybrid ACO-GA smart contract optimization: 36% faster convergence, 11% better fitness and 41% lower risk vs pure ACO" },
    ],
  },
  {
    group: "Education",
    items: [
      { icon: "cap", title: "Integrated B.Tech + M.Tech CS (AI & Robotics)", text: "Gautam Buddha University, 2021–2026" },
    ],
  },
  {
    group: "Experience",
    items: [
      { icon: "lens", title: "Cyber security intern, Amroha Police · Jun–Jul 2025", text: "OSINT on 10+ cybercrime cases; found 3+ web vulnerabilities (XSS, IDOR) via bug bounties" },
    ],
  },
  {
    group: "Certifications",
    items: [
      { icon: "badge", title: "Supervised Machine Learning", text: "DeepLearning.AI & Stanford (Andrew Ng) · plus Kaggle Intermediate ML and NPTEL Blockchain" },
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "SQL"] },
  { group: "AI / LLM", items: ["LLMs", "RAG", "Agent memory", "LLM evals", "LLM-as-judge", "Vector search", "ChromaDB", "FastEmbed", "Groq", "Hugging Face"] },
  { group: "ML", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "OpenCV", "Pandas", "NumPy"] },
  { group: "Web & APIs", items: ["FastAPI", "Flask", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Redis"] },
  { group: "Cloud & infra", items: ["Docker", "AWS", "GitHub Actions", "pytest", "Linux", "Render", "Vercel"] },
];
