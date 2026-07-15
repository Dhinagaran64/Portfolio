export const experience = [
  {
    id: "exp-3",
    role: "Associate Software Developer",
    company: "Madgeek",
    initials: "MG",
    duration: "2023 — Present",
    location: "Bangalore, India",
    achievements: [
      "Architected the core lead-management API powering HeyCX's enterprise call-analytics platform.",
      "Integrated AssemblyAI transcription and Claude-based summarization into the call pipeline, cutting manual review time significantly.",
      "Designed Redis-backed queues to process high-volume call events without blocking primary request threads.",
      "Built role-based access control shared across multiple enterprise tenant workspaces.",
      "Built multi-tenant REST APIs across 10+ enterprise workspaces with dedicated DB isolation for HeyCX and Ektie CRM, ensuring zero cross-tenantdata leakage.",
      "Delivered Stripe billing/subscription module and queue-based background processing, keeping API response times under 200ms."
    ],
    tech: ["Laravel", "MySQL", "Redis", "AssemblyAI", "Anthropic Claude", "Docker"],
  },
  {
    id: "exp-1",
    role: "Full Stack Developer",
    company: "Brightnodes",
    initials: "BN",
    duration: "2023 — 2024",
    location: "Bangalore, India",
    achievements: [
      "Designed RESTful API layer and database schema for an LMS, covering course creation, progress tracking, and role-based access (Admin/Client/Staff/Student).",
      "Implemented role-based access for students, instructors, and administrators.",
      "Optimized MySQL schema and queries to support growing concurrent course usage.",
      "Set up Git-based branching workflow and code review process for a small engineering team.",
      "Resolved 50+ post-deployment bugs, improving stability and cutting support tickets by 25%."
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery", "Git"],
  },
];
