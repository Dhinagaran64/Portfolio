import * as SiIcons from "react-icons/si";
import {
  Network,
  Building2,
  GitBranch,
  Sparkles,
  Workflow,
  Bot,
  Cloud,
  Code2,
  Braces,
  Layout,
  Database,
  GitCommitHorizontal,
  Github,
  Send,
  Wallet
} from "lucide-react";

/**
 * Resolves a brand icon from react-icons/si by trying a list of possible
 * export names (Simple Icons occasionally renames/removes exports between
 * versions). Falls back to a safe lucide-react icon if none match, so a
 * naming mismatch can never crash the build.
 */
function si(candidateNames, fallbackIcon) {
  for (const candidate of candidateNames) {
    if (SiIcons[candidate]) return SiIcons[candidate];
  }
  return fallbackIcon;
}

const Icons = {
  laravel: si(["SiLaravel"], Code2),
  php: si(["SiPhp"], Code2),
  react: si(["SiReact"], Braces),
  javascript: si(["SiJavascript"], Braces),
  html: si(["SiHtml5", "SiHtml"], Layout),
  css: si(["SiCss3", "SiCss"], Layout),
  bootstrap: si(["SiBootstrap"], Layout),
  jquery: si(["SiJquery"], Braces),
  mysql: si(["SiMysql"], Database),
  redis: si(["SiRedis"], Database),
  docker: si(["SiDocker"], Cloud),
  git: si(["SiGit"], GitCommitHorizontal),
  github: si(["SiGithub"], Github),
  bitbucket: si(["SiBitbucket"], GitCommitHorizontal),
  postman: si(["SiPostman"], Send),
  stripe: si(["SiStripe"], Braces),
};

export const skillGroups = [
  {
    id: "backend",
    title: "Backend",
    eyebrow: "01",
    description: "Core server-side systems and API design.",
    items: [
      { name: "Laravel", icon: Icons.laravel, desc: "Primary framework for SaaS product development." },
      { name: "PHP", icon: Icons.php, desc: "Application logic and service-layer engineering." },
      { name: "REST APIs", icon: Network, desc: "Versioned, documented APIs for internal & partner use." },
      { name: "Multi-Tenant Architecture", icon: Building2, desc: "Isolated tenant data models at scale." },
      { name: "MVC", icon: GitBranch, desc: "Structured, maintainable application architecture." },
      { name: "Stripe Payment Gateway", icon: Wallet, desc: "Integrated secure payment processing, subscriptions, and webhook-based billing workflows." },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    eyebrow: "02",
    description: "Interfaces that consume the APIs I build.",
    items: [
      // { name: "React", icon: Icons.react, desc: "Component-driven dashboards and admin panels." },
      { name: "JavaScript", icon: Icons.javascript, desc: "Client-side logic and DOM interactivity." },
      { name: "HTML", icon: Icons.html, desc: "Semantic, accessible markup." },
      { name: "CSS", icon: Icons.css, desc: "Responsive layout and theming." },
      { name: "Bootstrap", icon: Icons.bootstrap, desc: "Rapid, consistent UI scaffolding." },
      { name: "jQuery", icon: Icons.jquery, desc: "Legacy DOM manipulation & AJAX flows." },
    ],
  },
  {
    id: "database",
    title: "Database",
    eyebrow: "03",
    description: "Data modeling, caching, and persistence.",
    items: [
      { name: "MySQL", icon: Icons.mysql, desc: "Relational schema design and query optimization." },
      { name: "Redis", icon: Icons.redis, desc: "Queues, caching, and rate limiting." },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    eyebrow: "04",
    description: "Infrastructure for storage and delivery.",
    items: [
      { name: "AWS", icon: Cloud, desc: "Object storage for media and documents." },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    eyebrow: "05",
    description: "Shipping, versioning, and collaboration tooling.",
    items: [
      { name: "Docker", icon: Icons.docker, desc: "Containerized local & production environments." },
      { name: "Git", icon: Icons.git, desc: "Source control and branching strategy." },
      { name: "GitHub", icon: Icons.github, desc: "Code review and CI collaboration." },
      { name: "Bitbucket", icon: Icons.bitbucket, desc: "Enterprise repository hosting & pipelines." },
      { name: "Postman", icon: Icons.postman, desc: "API testing, mocking, and documentation." },
    ],
  },
  {
    id: "ai",
    title: "AI & Integrations",
    eyebrow: "06",
    description: "Intelligent features layered into production systems.",
    items: [
      { name: "AssemblyAI", icon: Sparkles, desc: "Speech-to-text pipelines for call analytics." },
      { name: "Anthropic Claude", icon: Bot, desc: "LLM-powered summarization & automation." },
      { name: "Stripe", icon: Icons.stripe, desc: "Subscription billing and payment workflows." },
      { name: "Workflow Automation", icon: Workflow, desc: "Event-driven pipelines across services." },
    ],
  },
];
