// All of the site's content lives here. Edit this file to update your info.

export const profile = {
  name: "Prashant Singh",
  firstName: "Prashant",
  role: "Developer & Programmer",
  tagline:
    "SDE intern at JestyCRM, building WhatsApp automation, RAG chatbots and AI calling.",
  siteUrl: "https://www.prashantsh.in",
  description:
    "Prashant Singh is a full stack developer building backend services, AI agents and voice assistants. SDE intern at JestyCRM and national semi-finalist at Adobe University Hackathon 2026.",
  resume:
    "https://drive.google.com/file/d/1Ocz2VJiibD07I_DhY5N5xiRpQbo82mVh/view",
  linkedin: "https://linkedin.com/in/prashant7023",
  github: "https://github.com/prashant7023",
  x: "https://x.com/prashantsh7023",
};

export type Project = {
  title: string;
  about: string;
  stack: string[];
  /** A screenshot in /public. Projects without a UI can show `output` instead. */
  img?: string;
  /** Real program output, shown in place of a screenshot. */
  output?: string;
  liveLink?: string;
  gitLink?: string;
};

// The first project is shown large. The rest sit in a two-column grid,
// so an odd total (5, 7, 9) fills every row.
export const projects: Project[] = [
  {
    title: "AU Saathi: Banking Voice Agent",
    about:
      "Built for the AUreka hackathon. It answers a bank's phone line in Hindi, English or Hinglish, and server code, not the AI, decides every action. It passed 467 of 468 scripted test conversations.",
    stack: ["Pipecat", "FastAPI", "OpenAI", "Sarvam", "Plivo", "React", "PostgreSQL", "AWS"],
    img: "/au-saathi.webp",
    liveLink: "https://au-sathi.prashantsh.in",
    gitLink: "https://github.com/prashant7023/multilingual-voice-agent",
  },
  {
    title: "AlgoTrace: Algorithm Execution Visualizer",
    about:
      "Paste your Python or C++ solution and watch it run step by step. It detects linked lists, trees, graphs and DP tables from live objects and draws them as they change.",
    stack: ["Go", "Python", "React", "TypeScript", "GDB/MI2", "Monaco"],
    img: "/algotrace.webp",
    liveLink: "https://algorithm-tracing.vercel.app/",
    gitLink: "https://github.com/prashant7023/algorithm-problem-visualization",
  },
  {
    title: "Jira Ticket Evaluator: AI PR Reviewer",
    about:
      "An agent that reads a Jira ticket, inspects the linked pull request and checks each requirement. Every verdict comes with a confidence score and the evidence behind it.",
    stack: ["Python", "Anthropic SDK", "MCP", "Jira API", "GitHub API"],
    // Shortened from a real run (ticket DEV-7).
    output: `{
  "overall_verdict": "Pass",
  "confidence": 0.95,
  "tools_used": [
    "get_pull_request",
    "get_pull_request_files"
  ],
  "requirements": [{
    "text": "Implement addition functionality",
    "status": "Pass",
    "evidence": ["jira.js:4", "jira.js:7"]
  }]
}`,
    gitLink: "https://github.com/prashant7023/Jira-Ticket-Evaluator",
  },
  {
    title: "Crawler Knowledge Base: RAG Chatbot",
    about:
      "Point it at a website or upload PDFs, Word files and spreadsheets, then ask questions. Answers cite the source they came from, and it says so when the answer isn't there.",
    stack: ["Python", "FastAPI", "OpenAI", "Chroma Cloud", "SQLite", "Trafilatura"],
    img: "/crawler-bot.webp",
    gitLink: "https://github.com/prashant7023/crawler-knowledgebase-bot",
  },
  {
    title: "AarogyaLok: Smart Healthcare Platform",
    about:
      "A hackathon team project that puts symptom triage, OPD queues, medicine reminders and health records in one app. Emergency rules check every AI answer and can only raise the urgency.",
    stack: ["Node.js", "Express", "MongoDB", "Socket.io", "React", "Groq", "Firebase"],
    // Shortened from a real run of the emergency rules, with the AI offline.
    output: `// chest pain, sweating, pain in left arm
{
  "severity": "severe",
  "urgency_level": "Emergency",
  "can_home_care": false,
  "red_flags": [
    "Possible heart attack (chest pain with
     breathlessness / sweating / arm or jaw pain)"
  ],
  "home_advice": "Call 108 (ambulance) or 112 now"
}`,
    liveLink: "https://aarogyalok-healthcare.vercel.app",
    gitLink: "https://github.com/prashant7023/aarogyalok-healthcare",
  },
  {
    title: "MediHut: Medicine Delivery Platform",
    about:
      "A web and React Native app with live order tracking, prescription uploads and an inventory backend, plus a WhatsApp chatbot for order status and support.",
    stack: ["Node.js", "React", "React Native", "Socket.io", "Supabase", "AWS"],
    img: "/medihut.png",
    liveLink: "https://medihut.in",
  },
  {
    title: "TwinBot: AI Digital Twin",
    about:
      "2nd Runner-Up at HackCrux (LNMIIT GDG). A locally hosted assistant that automates Gmail and Google Calendar and runs Wikipedia-backed research.",
    stack: ["Next.js", "Node.js", "LangChain", "Llama 3", "Ollama"],
    img: "/twinbot.png",
    liveLink: "https://chatbot-ggxq.vercel.app/",
    gitLink: "https://github.com/prashant7023/twin-bot",
  },
];

export type Job = {
  logo: string;
  title: string;
  company: string;
  type: string;
  duration: string;
  points: string[];
};

export const experience: Job[] = [
  {
    logo: "/jesty_crm_logo.jpg",
    title: "SDE Intern",
    company: "JestyCRM",
    type: "Gurugram, India (Hybrid)",
    duration: "May 2026 - Present",
    points: [
      "Built the WhatsApp Business API service on Meta Cloud API, covering messaging, template management and webhook-driven automation for client businesses.",
      "Developed a RAG chatbot (FastAPI + LLMs) that answers customer queries from each tenant's own knowledge base, so routine questions are resolved without a human agent.",
      "Built multi-tenant CRM backend services with JWT auth, per-tenant data isolation and analytics, and shipped an AI Call Assistant on top of WebRTC calling.",
    ],
  },
  {
    logo: "/medzown_logo.jpg",
    title: "Full Stack Engineer Intern",
    company: "Medzown",
    type: "United States (Remote)",
    duration: "Nov 2025 - May 2026",
    points: [
      "Built a versioned, schema-driven intake form engine for a 12-section clinical questionnaire, plus clinical trial search and matching APIs in a separate NestJS microservice.",
      "Built event-driven care-team automations (DocuSign consent alerts, appointment reminders) and server-side filtering, search and export on the AG Grid patient grid.",
    ],
  },
  {
    logo: "/kartavya-logo.jpeg",
    title: "Backend Developer Intern",
    company: "Kartavya Technology",
    type: "Bengaluru, India (Remote)",
    duration: "Jun 2025 - Nov 2025",
    points: [
      "Built Node.js microservices communicating through Kafka events, with Redis caching on high-traffic endpoints, so each service could be deployed and scaled independently.",
      "Containerised services with Docker and set up CI/CD pipelines deploying to AWS ECS via ECR, with EC2 and S3.",
    ],
  },
  {
    logo: "/curezip-logo.png",
    title: "Software Developer Intern",
    company: "CureZip",
    type: "Gurugram, India (Hybrid)",
    duration: "Feb 2025 - July 2025",
    points: [
      "Developed a pharmacy quick-commerce platform (web and app) for medicine orders, prescription uploads and live order tracking.",
    ],
  },
  {
    logo: "/buildspace_logo.jpeg",
    title: "Nights & Weekends S5 Apprentice",
    company: "Buildspace",
    type: "Remote",
    duration: "Aug 2024 - Nov 2024",
    points: [
      "Built a social marketplace using AI APIs such as Gemini 1.5 Pro, and an e-commerce platform.",
    ],
  },
];

export const about = [
  "I'm a full stack developer in the final year of my B.Tech, and I like building backends and AI agents that take manual work off people's hands. I wrote my first lines of code in late 2023 and haven't stopped since.",
  "Right now I'm an SDE intern at JestyCRM, working on WhatsApp automation, RAG chatbots and AI calling. Before that I built clinical trial tools at Medzown and Kafka-based microservices at Kartavya Technology. My own projects include a voice agent that answers a bank's phone line in Hindi, English and Hinglish.",
  "I also enjoy competitive programming, with 400+ problems solved across LeetCode, Codeforces and CodeChef, and hackathons, where I've twice been a national semi-finalist.",
];

export const codingProfiles = [
  { site: "LeetCode", note: "Rating 1709, 370 solved", href: "https://leetcode.com/u/prashant7023/" },
  { site: "CodeChef", note: "Rating 1617", href: "https://www.codechef.com/users/prashantsh7023" },
  { site: "Codeforces", note: "Algorithmic challenges", href: "https://codeforces.com/profile/prashant7023" },
] as const;

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go", "C++", "SQL"] },
  { group: "Backend", items: ["Node.js", "Express.js", "NestJS", "FastAPI", "REST APIs", "Microservices", "Socket.io", "WebRTC"] },
  { group: "AI & LLM", items: ["RAG", "Voice agents (Pipecat)", "LangChain", "Anthropic SDK", "MCP", "OpenAI API", "Ollama", "Gemini API", "Chroma"] },
  { group: "Frontend", items: ["React.js", "Next.js", "React Native", "Redux", "Zustand", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Firebase", "Kafka"] },
  { group: "Cloud & DevOps", items: ["AWS (ECS, ECR, EC2, S3)", "Docker", "CI/CD", "Git"] },
];

export const achievements = [
  { title: "Adobe University Hackathon 2026", result: "National Semi-Finalist, top 45 of 300,000+ student teams" },
  { title: "Flipkart GRiD 7.0", result: "National Semi-Finalist" },
  { title: "HackCrux, LNMIIT GDG", result: "2nd Runner-Up with TwinBot" },
];

export const education = {
  school: "Rajasthan Technical University, Kota",
  degree: "B.Tech in Computer Science and Engineering",
  years: "2023 - 2027 (expected)",
  grade: "CGPA 8.43 / 10",
};
