export const caseStudies = [
  {
    id: "heycx",
    title: "HeyCX",
    category: "Enterprise Lead Management Platform",
    accent: "accent",
    problem:
      "Sales teams were manually reviewing hours of recorded calls to extract leads, objections, and follow-up actions — a slow process that delayed pipeline decisions and lost context between calls.",
    solution:
      "We built a backend pipeline that ingests call recordings, transcribes them automatically, and uses an LLM to extract structured lead data, sentiment, and next steps — surfaced directly inside the CRM within minutes of a call ending.",
    contribution:
      "Owned the backend end-to-end: API design, transcription pipeline, AI summarization layer, queue architecture, and multi-tenant access control for the feature.",
    architecture: [
      "Laravel REST API orchestrating the ingestion → transcription → summarization pipeline",
      "Redis-backed job queues to decouple long-running transcription from request/response cycles",
      "AssemblyAI for speech-to-text, Anthropic Claude for structured extraction and summarization",
      "Tenant-scoped data isolation enforced at the query layer",
    ],
    tech: ["Laravel", "MySQL", "Redis", "AssemblyAI", "Anthropic Claude", "Docker"],
    impact: [
      { label: "Manual review time", value: "↓ significant reduction" },
      { label: "Lead data available", value: "within minutes of call end" },
      { label: "Tenants supported", value: "multi-tenant from day one" },
    ],
    features: [
      "Automated call transcription pipeline",
      "AI-generated call summaries & sentiment tags",
      "Structured lead extraction into CRM records",
      "Role-based access across tenant workspaces",
    ],
  },
  {
    id: "ektie-crm",
    title: "Ektie CRM",
    category: "Multi-Tenant CRM SaaS",
    accent: "warm",
    problem:
      "The business needed a CRM product that could serve many customer organizations from a single codebase, each with isolated data, independent billing, and custom automation rules — without duplicating infrastructure per client.",
    solution:
      "We designed a multi-tenant architecture with strict data boundaries per organization, layered a Stripe-based billing system on top, and built a configurable automation engine so customers could define their own trigger-based workflows without engineering involvement.",
    contribution:
      "Led backend architecture decisions for tenancy, implemented the full Stripe billing lifecycle, and designed the automation engine's rule and trigger model.",
    architecture: [
      "Tenant-aware data layer ensuring complete isolation between customer accounts",
      "Stripe integration handling subscriptions, proration, upgrades, and webhook reconciliation",
      "Custom workflow-automation engine driven by configurable triggers and actions",
      "REST endpoints powering analytics dashboards for pipeline and revenue reporting",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Stripe", "REST APIs", "AWS S3"],
    impact: [
      { label: "Architecture", value: "single codebase, many tenants" },
      { label: "Billing", value: "fully automated subscription lifecycle" },
      { label: "Automation", value: "customer-configurable, no-code triggers" },
    ],
    features: [
      "Multi-tenant data isolation",
      "Stripe subscription billing & webhook handling",
      "Configurable workflow automation engine",
      "Revenue & pipeline analytics dashboard",
    ],
  },
  {
    id: "kt-school",
    title: "KT School",
    category: "Learning Management System",
    accent: "accent",
    problem:
      "The institution needed a system to manage course content, enrolment, and progress tracking for students, instructors, and administrators — each with different permissions and workflows.",
    solution:
      "We built a Learning Management System with role-based access control, structured course and enrolment management, and an optimized data layer to keep the experience responsive as concurrent usage grew.",
    contribution:
      "Delivered the backend architecture, database schema, and role-based permission system, and set up the team's Git branching and review workflow.",
    architecture: [
      "MVC-structured Laravel application separating course, enrolment, and user domains",
      "Role-based access control for students, instructors, and administrators",
      "Optimized MySQL schema and indexed queries for concurrent course access",
      "Git-based branching strategy with structured code review",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery", "Git"],
    impact: [
      { label: "Roles supported", value: "students, instructors, admins" },
      { label: "Query performance", value: "optimized for concurrent use" },
      { label: "Team workflow", value: "structured Git review process" },
    ],
    features: [
      "Course creation and content management",
      "Student enrolment and progress tracking",
      "Role-based access control",
      "Instructor and admin management panels",
    ],
  },
];
