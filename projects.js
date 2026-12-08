// ─────────────────────────────────────────────────────────────
//  Your projects live here. To add one, copy a block, edit it,
//  save, and push to GitHub. Vercel redeploys on its own.
//
//  featured: true  → big card at the top
//  featured: false → one line under "More on GitHub"
//  status: "In progress" shows a badge; leave it out when done
//  github / demo: leave as "" to hide that button
// ─────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "LLM Eval Bench",
    featured: true,
    summary:
      "A framework that benchmarks several LLMs on the same golden dataset. It scores each answer with an LLM-as-judge for accuracy, faithfulness/hallucination, and empathy, tracks latency and cost, and outputs a leaderboard and dashboard. It runs free on local models through Ollama.",
    decision:
      "Design choice: the judge returns structured JSON that the framework parses defensively, because judge models often wrap JSON in prose or code fences.",
    tags: ["Python", "FastAPI", "LLM-as-judge", "Ollama", "Claude"],
    github: "https://github.com/djdelacruz2024/llm-eval-bench",
    demo: "",
  },
  {
    title: "Touch Grass",
    featured: true,
    summary:
      "A playful web app that makes you prove you went outside. You upload a photo, and Claude's vision model judges whether you're really touching grass, then praises or roasts you. It tracks streaks, achievements, and a leaderboard.",
    decision:
      "Design choice: the API key stays in a serverless function, and Claude's reply must match a zod schema, so the UI always gets well-formed results.",
    tags: ["React", "Vercel Functions", "Claude Vision", "zod", "Tailwind"],
    github: "https://github.com/djdelacruz2024/touch-grass-app",
    demo: "https://touch-grass-app-beta.vercel.app",
  },
  {
    title: "Turtle World",
    featured: true,
    status: "In progress",
    summary:
      "An autonomous AI turtle in a persistent 3D world. He perceives, remembers, has moods and goals, and chooses what to do with an LLM brain on a strict token budget. The world keeps running when no browser is open.",
    decision:
      "Design choice: the server is authoritative. A Python simulation owns the world and saves to SQLite, and the 3D client only displays it over WebSockets.",
    tags: ["Python", "FastAPI", "SQLite", "WebSockets", "React Three Fiber", "LLM agent"],
    github: "",
    demo: "",
  },
  {
    title: "Benefits Navigator",
    featured: true,
    status: "In progress",
    summary:
      "An AI agent that answers questions about Texas Medicaid (STAR and CHIP) from public member handbooks. It cites the page each answer comes from, and it says \"I don't know\" or hands off to a person when the documents don't cover a question.",
    decision:
      "Design choice: evaluation comes first. A hand-written golden set came before any model call, and I'll compare keyword, vector, and hybrid retrieval with numbers.",
    tags: ["Python", "RAG", "BM25", "Vector DB", "Agents", "pytest"],
    github: "",
    demo: "",
  },
  {
    title: "System Designer",
    featured: false,
    summary: "Browser canvas for architecture diagrams: 80+ components and 23 templates, including RAG and multi-agent designs.",
    tags: ["React", "TypeScript", "Vite"],
    github: "https://github.com/djdelacruz2024/system-designer",
    demo: "",
  },
  {
    title: "Simple LLM Chatbot",
    featured: false,
    summary: "A minimal Flask chat app showing how LLM chat works end to end: conversation memory and server-side input validation.",
    tags: ["Python", "Flask", "OpenAI"],
    github: "https://github.com/djdelacruz2024/simple-llm-chatbot",
    demo: "",
  },
];
