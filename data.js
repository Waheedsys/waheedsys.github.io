// ============================================================
//  EDIT THIS FILE to update your portfolio. Nothing else needed.
//  The `log` command updates itself every day from GitHub.
// ============================================================
window.PROFILE = {
  name: "Syed Waheed",
  handle: "waheedsys",
  host: "cachyos",
  role: "Backend & AI engineer · Python · Rust",
  location: "",                        // optional, e.g. "Hyderabad, India · open to remote"
  status: "Open to work: backend / AI / systems roles",

  about: [
    "I build backend systems and AI agents in Python, and storage engines in Rust.",
    "Open-source contributor: merged PRs in Django, discord.js and OpenFGA.",
    "I learn by building from scratch and writing down every bug I hit.",
    "Daily driver: Arch-based Linux (CachyOS), Neovim/VS Code, QEMU VMs.",
  ],

  opensource: [
    { repo: "django/django",      title: "Fixed #32923: Refactored out Field._clean_bound_field()",              url: "https://github.com/django/django/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "django/django",      title: "Fixed #33481: Clarified remove_stale_contenttypes data loss warning",   url: "https://github.com/django/django/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "discordjs/discord.js", title: "fix(Guild): type error with permissionOverwrites",                    url: "https://github.com/discordjs/discord.js/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "openfga/js-sdk",     title: "fix: error correctly if apiUrl is not provided",                       url: "https://github.com/openfga/js-sdk/pulls?q=is%3Apr+author%3AWaheedsys" },
  ],

  skills: {
    languages: ["Python", "Rust", "TypeScript", "JavaScript", "C++"],
    backend:   ["FastAPI", "Django", "Node.js/Express", "Socket.io", "REST", "SSE"],
    ai:        ["LangGraph", "LangChain", "MCP", "Langfuse", "NumPy", "PyTorch"],
    data:      ["Elasticsearch", "Redis", "Kafka", "MongoDB", "MySQL"],
    systems:   ["Linux", "git", "binary formats", "QEMU/KVM"],
  },

  projects: [
    {
      name: "gateway",
      url: "https://github.com/Waheedsys/gateway",
      tag: "Python · FastAPI · LLM infra",
      summary: "LLM agent gateway with autonomous tool calling, memory, caching and observability.",
      points: [
        "LangGraph ReAct agent (think → act → observe → respond) with MCP tools bound automatically",
        "Elasticsearch for conversations, messages, inference logs + BM25 context retrieval",
        "SSE streaming, Redis response cache, async event bus, Kafka; OpenRouter + Anthropic providers",
        "24h inference statistics endpoint and external log ingestion",
      ],
    },
    {
      name: "jagent",
      url: "https://github.com/Waheedsys/jagent",
      tag: "Python · LangGraph · AI agent",
      summary: "Job-outreach agent: scores job fit, tailors the resume, finds and verifies contacts, drafts the email.",
      points: [
        "Multi-node LangGraph pipeline with a human-review step before anything is sent",
        "Pluggable contact providers (Hunter, Prospeo) behind a router; email verification",
        "Structured LLM output for fit scoring, Langfuse tracing, PDF rendering",
      ],
    },
    {
      name: "biteasy",
      url: "https://github.com/Waheedsys/biteasy",
      tag: "Rust · storage engine",
      summary: "An append-only key/value store built from scratch (Bitcask-style).",
      points: [
        "Own binary record format: 25-byte header (key_len, value_len, timestamp, tombstone) + key + value",
        "In-memory hash index rebuilt by replaying the log on open; O(1) reads with a single seek",
        "Tombstone deletes, buffered writes, Store trait + FileStore impl, round-trip tests",
      ],
    },
    {
      name: "Simple-Neural-Network",
      url: "https://github.com/Waheedsys/Simple-Neural-Network",
      tag: "Python · NumPy",
      summary: "MNIST digit classifier from scratch: forward/backprop and gradient descent with only NumPy.",
      points: [],
    },
    {
      name: "Realtime-Chat-Application",
      url: "https://github.com/Waheedsys/Realtime-Chat-Application-main",
      tag: "TypeScript · Next.js · Socket.io",
      summary: "Real-time chat with rooms, usernames and active-user tracking.",
      points: [],
    },
  ],

  links: {
    github:   "https://github.com/Waheedsys",
    linkedin: "https://www.linkedin.com/in/syed-waheed-851405229",
    medium:   "https://medium.com/@waheedsyed291",
    email:    "",                        // TODO: the email you want recruiters to use
    resume:   "",                        // TODO: put resume.pdf in this folder and write "resume.pdf"
  },
};
