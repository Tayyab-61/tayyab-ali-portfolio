export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://tayyabali.dev"
).replace(/\/$/, "");

export const site = {
  name: "Tayyab Ali",
  role: "AI Engineer and Full Stack Developer",
  location: "Rawalpindi, Pakistan",
  email: "tayyab.dev61@gmail.com",
  phoneDisplay: "+92 333 5576831",
  whatsapp:
    "https://wa.me/923335576831?text=" +
    encodeURIComponent(
      "Hi Tayyab, I found your portfolio and I would like to discuss a project with you."
    ),
  linkedin: "https://linkedin.com/in/tayyabali61",
  github: "https://github.com/Tayyab-61",
  x: "https://x.com/TayyabAliDev",
  resume: "/tayyab-ali-resume.pdf",
  photo: "/tayyab-ali.jpg",
  tagline: "I build AI products and web apps that ship.",
  description:
    "Tayyab Ali is an AI Engineer and Full Stack Developer who helps startups and businesses launch AI chatbots, RAG systems, AI automation and web apps. Remote worldwide, direct with the developer, no agency middleman.",
};

export const skills = {
  ai: [
    "LLM Integration",
    "RAG",
    "LangGraph",
    "LangChain",
    "Qdrant",
    "Prompt Engineering",
    "AI Agents",
  ],
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express", "Python", "FastAPI", "REST APIs"],
  data: ["MongoDB", "SQL", "Prisma", "Docker", "Vercel", "Git"],
};

export const skillStrip = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "LangGraph",
  "Qdrant",
  "MongoDB",
];

export const experience = [
  {
    company: "DevGate",
    title: "AI Engineer",
    period: "May 2026 to Dec 2026",
    summary:
      "Built AI-powered applications and automation workflows, including LLM integrations, RAG systems, LangGraph agents with tool calling, and a K-Means customer clustering pipeline for weekly order and basket analysis.",
  },
  {
    company: "TechInn360",
    title: "Full Stack Developer",
    period: "Full stack product development",
    summary:
      "Built and shipped full stack web applications with React, Next.js, Node.js and modern databases as part of in-house product teams.",
  },
  {
    company: "Code Experts",
    title: "MERN Developer, Remote",
    period: "Remote",
    summary:
      "Developed MERN stack features end to end, from database design and REST APIs to responsive React interfaces.",
  },
];

export const processSteps = [
  {
    title: "Understand",
    text: "A short call or message exchange to understand your problem, your users and what success looks like. No pressure, no obligation.",
  },
  {
    title: "Clear proposal",
    text: "You get a written scope, fixed milestones, timeline and price before any work starts. 50% to start, 50% on launch.",
  },
  {
    title: "Build with updates",
    text: "I build in small, visible steps and share progress regularly, so you always know where your project stands.",
  },
  {
    title: "Ship and support",
    text: "Launch, source code handover and documentation, plus support after launch so you are never left alone with the product.",
  },
];

export const homeFaqs = [
  {
    q: "How much does an AI chatbot or web app cost?",
    a: "AI chatbots start from $1,500, AI automation and web apps from $2,500, and website redesigns from £950. The final price depends on scope, and you get a fixed quote before work starts. Payment is 50% to start and 50% on launch, with milestones for larger projects.",
  },
  {
    q: "How long will my project take?",
    a: "A focused AI chatbot typically takes 2 to 4 weeks, a web app or MVP 4 to 8 weeks, and a website redesign 2 to 3 weeks. Your proposal includes a clear timeline before you commit.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes. If your project is confidential, I am happy to sign an NDA before we discuss details, and your data and source code stay yours.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. I can join your existing team as the AI or full stack developer, work in your tools and repos, and hand over clean, documented code.",
  },
  {
    q: "What happens after launch?",
    a: "You receive the full source code and handover notes. Ongoing support and improvements are available on a monthly retainer from $300 per month, or as small fixed-scope tasks.",
  },
  {
    q: "Where are you based and what timezone do you work in?",
    a: "I am based in Rawalpindi, Pakistan (PKT, UTC+5) and work remotely with clients worldwide. I overlap with European and Gulf business hours easily and schedule calls to suit US clients too.",
  },
];
