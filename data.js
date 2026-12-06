// ============================================================
//  EDIT THIS FILE to update your portfolio. Nothing else needed.
//  The `log` command updates itself every day from GitHub.
// ============================================================
window.PROFILE = {
  name: "Syed Waheed",
  handle: "waheedsys",
  host: "cachyos",
  role: "Backend & AI infrastructure engineer · Python · Go · Rust",
  location: "",                        // optional, e.g. "Hyderabad, India · open to remote"
  status: "Open to work: backend / AI infrastructure / systems roles",

  about: [
    "I own the AI infrastructure at Smart Food Safe: Langflow, LiteLLM and AI agents running in production.",
    "I build backend systems and AI agents in Python and Go, and storage engines and container runtimes in Rust.",
    "Open-source contributor: merged PRs in Django, discord.js and OpenFGA.",
    "I learn by building from scratch and writing down every bug I hit.",
    "Daily driver: Arch-based Linux (CachyOS), Neovim/VS Code, QEMU VMs.",
  ],

  experience: [
    {
      company: "Smart Food Safe",
      role: "Software Development Engineer (Full Stack & AI)",
      dates: "Jun 2025 – present · Bengaluru",
      points: [
        "Brought the company's AI infrastructure in end to end, including AI microservices; introduced Langflow and LiteLLM and now own and maintain the stack",
        "Self-hosted LiteLLM on an Azure VM as the central LLM gateway (model routing) and integrated it for LLM usage billing",
        "Built and shipped AI agents into production for real users: an agent per product module, customer-support bots and new AI features",
        "Building a Docs Agent for document creation, summarization and review over product guides",
        "Stripe Checkout payments and webhooks; REST APIs and workflows for Task, Incident and Help & Support modules; microservices on Kubernetes and AWS",
      ],
    },
    {
      company: "Zopsmart",
      role: "SDE Intern (Backend)",
      dates: "Dec 2024 – Feb 2025",
      points: [
        "Cloud audit and permission systems for AWS and GCP: security vulnerabilities down 35%, zero compliance violations",
        "Backend and caching optimizations cut API response times by 28%; automated test pipelines shortened QA from 5 days to 3",
      ],
    },
  ],

  opensource: [
    { repo: "django/django",      title: "Fixed #32923: Refactored out Field._clean_bound_field()",              url: "https://github.com/django/django/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "django/django",      title: "Fixed #33481: Clarified remove_stale_contenttypes data loss warning",   url: "https://github.com/django/django/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "discordjs/discord.js", title: "fix(Guild): type error with permissionOverwrites",                    url: "https://github.com/discordjs/discord.js/pulls?q=is%3Apr+author%3AWaheedsys" },
    { repo: "openfga/js-sdk",     title: "fix: error correctly if apiUrl is not provided",                       url: "https://github.com/openfga/js-sdk/pulls?q=is%3Apr+author%3AWaheedsys" },
  ],

  skills: {
    languages: ["Python", "Go", "Rust", "TypeScript", "JavaScript", "C++", "SQL"],
    backend:   ["FastAPI", "Django", "Node.js/Express", "Socket.io", "REST", "SSE", "Stripe"],
    ai:        ["LangGraph", "LangChain", "Langflow", "LiteLLM", "MCP", "RAG", "Langfuse", "PyTorch", "QLoRA"],
    data:      ["PostgreSQL", "pgvector", "Elasticsearch", "Redis", "Kafka", "RabbitMQ", "MongoDB", "MySQL"],
    cloud:     ["AWS", "Azure", "GCP", "Kubernetes", "Docker"],
    systems:   ["Linux internals", "namespaces/cgroups", "binary formats", "QEMU/KVM", "git"],
  },

  projects: [
    {
      name: "gateway",
      url: "https://github.com/Waheedsys/gateway",
      tag: "Python · FastAPI · LLM infra",
      summary: "LLM agent gateway with autonomous tool calling, memory, caching and observability.",
      points: [
        "LangGraph ReAct agent (think → act → observe → respond) with MCP tools bound automatically",
        "Semantic search with all-MiniLM-L6-v2 embeddings (384-dim) + kNN; SQF Quality Code RAG assistant with a 3,000-token context budget",
        "Elasticsearch for conversations, messages, inference logs + BM25 context retrieval",
        "SSE streaming, Redis response cache, async event bus, Kafka; OpenRouter + Anthropic providers",
        "24h inference statistics endpoint and external log ingestion",
      ],
    },
    {
      name: "llm-gateway-go",
      url: "",
      tag: "Go · Redis · RabbitMQ · pgvector",
      summary: "LLM API gateway in Go.",
      points: [
        "SSE streaming, Redis token-bucket rate limiting, RabbitMQ event bus",
        "Semantic caching with pgvector; OpenRouter + Anthropic provider abstraction; storage migrated from PostgreSQL to Elasticsearch",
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
      name: "mini container runtime (in progress)",
      url: "",
      tag: "Rust · Linux",
      summary: "A small container runtime from scratch: namespaces, cgroups v2, pivot_root and overlayfs, with run, ps, exec and stop.",
      points: [],
    },
    {
      name: "Qwen-7B QLoRA fine-tune",
      url: "",
      tag: "Python · PyTorch",
      summary: "QLoRA fine-tuning of a Qwen-7B model, published on Hugging Face.",
      points: [],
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
    resume:   "resume.pdf",              // copy of ~/projects/resume/resume.pdf without the phone number
  },
};
