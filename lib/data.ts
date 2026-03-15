export const meta = {
  name: "Kshitiz Bartaria",
  firstName: "Kshitiz",
  lastName: "Bartaria",
  role: "Software Engineer",
  tagline: "Building intelligent systems at the intersection of AI, security, and infrastructure.",
  email: "bartaria.kshitiz02@gmail.com",
  phone: "+91-7060088852",
  location: "Noida, India",
  resumeUrl: "/resume.pdf",
  githubUsername: "kshzz24",
};

export const links = {
  github: "https://github.com/kshzz24",
  linkedin: "https://linkedin.com/in/kshitiz-bartaria",
  leetcode: "https://leetcode.com/kshzz24",
  email: "mailto:bartaria.kshitiz02@gmail.com",
};

export interface Project {
  id: number;
  name: string;
  subtitle: string;
  tech: string[];
  description: string;
  highlights: string[];
  github: string;
  live?: string;
  year: string;
  featured?: boolean;
  bgImage?: string;
  fgImage?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Hermes",
    subtitle: "AI Coding Agent CLI",
    tech: ["Python", "AsyncIO", "OpenAI API", "Rich TUI"],
    description:
      "An autonomous coding agent that handles 100+ tool-use turns with streaming LLM, smart context compaction, and loop detection.",
    highlights: [
      "11 tools + 2 subagent orchestrators with dynamic discovery",
      "3-layer security: command patterns, approval policies, path-sandboxing",
      "Lifecycle hooks with stdio/SSE transport",
    ],
    github: "https://github.com/kshzz24/hermes",
    year: "2025",
    featured: true,
    bgImage: "/images/hermes.png",
  },
  {
    id: 2,
    name: "NodeBase",
    subtitle: "Workflow Automation Platform",
    tech: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "Inngest"],
    description:
      "Drag-and-drop workflow builder with conditional branching, parallel execution, and multi-AI provider support.",
    highlights: [
      "GPT-4, Claude, Gemini integration with streaming",
      "Webhooks, forms, Stripe triggers, and async execution",
      "SaaS with Polar payments and Better Auth",
    ],
    github: "https://github.com/kshzz24/workflow-automation",
    live: "https://workflow-automation-nine.vercel.app/login",
    year: "Dec 2024",
    bgImage: "/images/workflow-nodebase-1.png",
    fgImage: "/images/worklfow-nodebase-2.png",
  },
  {
    id: 3,
    name: "MyTube",
    subtitle: "Video Streaming Platform",
    tech: ["Next.js", "TypeScript", "tRPC", "Mux", "PostgreSQL", "DrizzleORM"],
    description:
      "Full-stack video platform with adaptive bitrate streaming, real-time transcoding, and creator analytics.",
    highlights: [
      "Threaded comments, reactions, and infinite scroll",
      "50% faster queries via CTE-based DrizzleORM patterns",
    ],
    github: "https://github.com/kshzz24/my-tube",
    live: "https://my-tube-pearl.vercel.app/",
    year: "Nov 2024",
    bgImage: "/images/my-tube-3.png",
    fgImage: "/images/my-tube-2.png",
  },
];

export interface SkillGroup {
  domain: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { domain: "Languages", items: ["Python", "JavaScript", "TypeScript", "C/C++", "SQL"] },
  {
    domain: "Backend",
    items: [
      "Django", "DRF", "Node.js", "Express.js", "tRPC",
      "Prisma", "DrizzleORM", "Microservices", "RESTful APIs", "WebSockets", "SSE",
    ],
  },
  {
    domain: "Frontend",
    items: ["React.js", "Next.js", "React Flow", "Zustand", "Server Components", "SSR/SSG", "D3.js"],
  },
  {
    domain: "GenAI & ML",
    items: [
      "LLM Orchestration", "RAG Pipelines", "Multi-Agent Systems",
      "Vertex AI", "OpenAI API", "LangChain", "Vector Search", "MCP Protocol", "Prompt Engineering",
    ],
  },
  { domain: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"] },
  { domain: "Cloud & DevOps", items: ["AWS", "Kubernetes", "Docker", "CI/CD", "Vercel", "Inngest"] },
  { domain: "Tools", items: ["Git", "GitHub", "GitLab", "Jira", "Postman", "Figma"] },
];

export interface Job {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
}

export const experience: Job[] = [
  {
    id: 1,
    company: "SecLogic Technologies",
    role: "Software Engineer",
    period: "Aug 2024 - Present",
    location: "Noida, India",
    type: "Full-time",
    highlights: [
      "Built a multi-agent AI system that coordinates 4 LLMs to catch AWS threats in real-time across 695+ rule patterns",
      "Engineered a RAG pipeline that grounds AI decisions with live data from Elasticsearch, MongoDB, and Redis — processes 10K+ events daily",
      "Shipped a Kubernetes module with report processing and APIs, orchestrating containers across 10+ production clusters",
    ],
  },
  {
    id: 2,
    company: "SecLogic Technologies",
    role: "SDE Intern",
    period: "Apr 2024 - Jul 2024",
    location: "Noida, India",
    type: "Internship",
    highlights: [
      "Built a notification service (99.9% uptime) handling 5K+ daily notifications with retry logic and dead-letter queuing",
      "Trimmed 15+ legacy deps, added code splitting — 30% smaller bundles, 80% faster builds",
    ],
  },
];

export interface Achievement {
  platform: string;
  badge: string;
  rating: number;
  detail: string;
  extra?: string;
  handle: string;
  url: string;
}

export const achievements: Achievement[] = [
  {
    platform: "Codeforces",
    badge: "Specialist",
    rating: 1429,
    detail: "Top 10% globally",
    handle: "_kshitiz91_",
    url: "https://codeforces.com/profile/_kshitiz91_",
  },
  {
    platform: "LeetCode",
    badge: "Knight",
    rating: 2018,
    detail: "Top 2.5% worldwide",
    extra: "Rank 489 / 21,482 in international contest",
    handle: "kshzz24",
    url: "https://leetcode.com/kshzz24",
  },
  {
    platform: "CodeChef",
    badge: "3-Star",
    rating: 1665,
    detail: "Peak rating",
    handle: "nullifier",
    url: "https://codechef.com/users/nullifier",
  },
];

export const education = {
  institution: "JSS Academy of Technical Education, AKTU",
  degree: "B.Tech — Computer Science & Engineering",
  period: "2020 - 2024",
  location: "Delhi-NCR, India",
};

export const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "5+", label: "Projects Shipped" },
  { value: "1400+", label: "Codeforces Rating" },
  { value: "2K+", label: "LeetCode Rating" },
];

export const aboutBio = [
  "Software engineer with 2+ years of experience, currently building AI-powered security systems at SecLogic Technologies. I work where machine learning meets distributed systems meets product design.",
  "I like building things that are both technically deep and genuinely useful — multi-agent AI pipelines that process thousands of security events, drag-and-drop dashboards that make complex data click instantly.",
];

export const aboutQuote =
  "I build at the intersection of AI and infrastructure — where the hardest problems live and the most interesting solutions emerge.";

export const neofetchData = {
  os: "Arch Linux (btw)",
  editor: "VS Code / Neovim",
  languages: "C++, Python, TypeScript, Go",
  shell: "zsh + oh-my-zsh",
  terminal: "Alacritty",
  uptime: "2+ yrs in dev",
  repos: "15+",
  cfRating: "1400+",
  lcRating: "1800+",
};

export const gitLogStory = [
  { hash: "a1b2c3d", tag: "HEAD -> main", date: "2025", message: "feat: shipped Hermes — AI coding agent CLI" },
  { hash: "e4f5g6h", tag: null, date: "2024", message: "feat: shipped MyTube — full-stack video platform" },
  { hash: "i7j8k9l", tag: null, date: "2024", message: "feat: built NodeBase — workflow automation engine" },
  { hash: "m0n1o2p", tag: null, date: "2023", message: "achievement: crossed 1400+ on Codeforces" },
  { hash: "q3r4s5t", tag: null, date: "2023", message: "feat: solved 500+ problems on LeetCode" },
  { hash: "u6v7w8x", tag: null, date: "2022", message: "init: started B.Tech at Jaypee Institute" },
];

export const readmeContent = `# Kshitiz Bartaria

Software Engineer building intelligent systems at the intersection of AI, security, and infrastructure.

## Sections
- about       — Bio and background
- experience  — Work history
- projects    — Featured builds
- skills      — Tech stack
- achievements — Competitive programming
- github      — Contribution heatmap
- contact     — Get in touch
`;
