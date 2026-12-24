export type Project = {
  slug: string;
  name: string;
  category: string;
  oneLiner: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  liveUrl?: string;
  relatedService: string;
  stack: string[];
  overview: string[];
  problem: string[];
  goals: string[];
  role: string[];
  solution: string[];
  architecture: string[];
  features: string[];
  challenges: string[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "docextract-ai",
    name: "DocuExtract AI",
    category: "AI Document Extraction Software",
    oneLiner:
      "Turns invoices, receipts, bank statements and payslips into clean Excel and CSV files, so finance data entry takes seconds instead of manual typing.",
    seoTitle: "DocuExtract AI Case Study | AI Invoice Extraction Software",
    seoDescription:
      "Case study: DocuExtract AI, an AI document extraction tool that converts invoices, receipts, bank statements and payslips into Excel and CSV using Next.js and LLM APIs.",
    keywords: [
      "AI invoice extraction software",
      "document extraction AI",
      "invoice to Excel converter",
      "receipt scanner API",
    ],
    liveUrl: "https://invoiceextractor-snowy.vercel.app/",
    relatedService: "ai-automation",
    stack: ["Next.js", "TypeScript", "LLM APIs", "Excel/CSV export", "Vercel"],
    overview: [
      "DocuExtract AI is a live AI product I built to remove one of the most repetitive jobs in small business finance: typing invoice, receipt, bank statement and payslip data into spreadsheets by hand.",
      "A user uploads a document, the system reads it with LLM-powered extraction, structures the fields, and returns a clean Excel or CSV file that is ready for accounting, reporting or further processing.",
    ],
    problem: [
      "Businesses receive financial documents in many formats: photographed receipts, PDF invoices, bank statements and payslips. The data inside them is valuable, but getting it into a spreadsheet usually means slow, error-prone manual entry.",
      "Generic OCR tools often return raw text, not structured rows and columns, so someone still has to clean and reformat everything before it can be used.",
    ],
    goals: [
      "Extract structured fields, not just raw text, from common financial documents.",
      "Support invoices, receipts, bank statements and payslips in one simple flow.",
      "Export directly to Excel and CSV so the output drops straight into existing workflows.",
      "Keep the experience simple enough that a non-technical user can use it without training.",
    ],
    role: [
      "I designed and built DocuExtract AI end to end: product flow, Next.js frontend, extraction logic with LLM APIs, structured output handling and Excel/CSV generation, and deployment on Vercel.",
    ],
    solution: [
      "The product focuses on one clear workflow: upload a document, review the extracted structure, download Excel or CSV. Behind that simplicity, the extraction layer prompts LLM APIs to return consistent, structured fields for each document type instead of free-form text.",
      "Different document types are handled with type-aware extraction, so an invoice returns vendor, dates, line items and totals, while a bank statement returns transaction rows that map naturally to spreadsheet columns.",
    ],
    architecture: [
      "Next.js application with a clean upload and results interface, deployed on Vercel for fast global access.",
      "LLM API extraction layer that converts document content into structured JSON fields per document type.",
      "Export layer that turns structured fields into downloadable Excel and CSV files.",
      "Validation of extracted values before export, so numbers and dates land in the spreadsheet in usable formats.",
    ],
    features: [
      "Invoice extraction to Excel and CSV",
      "Receipt extraction for expense tracking",
      "Bank statement conversion to transaction rows",
      "Payslip data extraction",
      "Structured fields instead of raw OCR text",
      "Simple upload, extract and download flow",
    ],
    challenges: [
      "Financial documents vary wildly in layout, so extraction had to be robust to format differences rather than tied to fixed templates.",
      "LLM output must be consistent and machine-readable; careful prompt design and output validation were needed so spreadsheets never receive malformed data.",
      "Amounts, dates and totals need care: a small extraction error in finance data is worse than no extraction, so the flow keeps the user able to review before downloading.",
    ],
    outcome: [
      "DocuExtract AI is live and publicly usable today. It demonstrates the exact kind of AI automation I build for clients: a painful manual process replaced by a simple product that produces structured, business-ready output.",
      "If your team spends hours copying data from documents into spreadsheets, I can build the same kind of extraction pipeline for your document types and your workflow.",
    ],
  },
  {
    slug: "hp-happen",
    name: "HP Happen",
    category: "Exam Preparation Platform Development",
    oneLiner:
      "A Swedish exam preparation platform I helped take from zero to a live product used by thousands of students, working on referrals, the exam module, Stripe payments, real-time rooms and performance.",
    seoTitle: "HP Happen Case Study | Exam Preparation Platform Development",
    seoDescription:
      "Case study: HP Happen, a Swedish exam preparation platform where I worked on the referral system, exam module, Stripe payments, socket-based rooms, streaks, backend query optimization and bug fixing across every module.",
    keywords: [
      "exam preparation platform development",
      "e-learning platform developer",
      "education web app development",
    ],
    liveUrl: "https://www.hpappen.se",
    relatedService: "web-app-development",
    stack: [
      "Full stack web development",
      "Stripe payments",
      "Socket programming",
      "Backend query optimization",
    ],
    overview: [
      "HP Happen is a Swedish exam preparation platform that helps students prepare for the Swedish university aptitude test with large exercise banks, mock tests and progress analysis.",
      "I worked on HP Happen as a full stack developer in an in-house team of four developers, two QA engineers and one team lead. We took the product from zero to a live platform that today serves thousands of users and runs reliably in production.",
    ],
    problem: [
      "Students preparing for a high-stakes aptitude test need more than static material. They need structured practice, realistic mock tests and clear feedback on where they are improving and where they are weak.",
      "Building that as a reliable product means the platform must handle large amounts of exercise content, student progress data and a smooth practice experience without friction.",
    ],
    goals: [
      "Give students a structured, motivating way to practise for the exam.",
      "Support mock tests and progress analysis so students can see improvement over time.",
      "Keep the platform fast and reliable for regular daily practice sessions.",
    ],
    role: [
      "I worked as a full stack developer on the in-house team (four developers, two QA, one team lead). My work covered the referral system, the exam module, Stripe payment integration, overall website performance and backend query optimization.",
      "I also handled bug fixing across every module of the app after testing, including fixes in the streaks feature and the real-time rooms built with socket programming, and I responded to client queries about the product.",
    ],
    solution: [
      "We built the platform from zero into a complete product: student-facing practice experience, exercise and mock test flows, progress views, referrals, payments and gamified streaks and rooms that keep students coming back daily.",
      "My focus was making every module work reliably together: fixing bugs found in testing, optimizing slow backend queries, improving overall performance, and making sure payments through Stripe worked smoothly for students.",
    ],
    architecture: [
      "Full stack web application developed and maintained by an in-house product team.",
      "Real-time rooms using socket programming, with streaks to keep daily practice habits alive.",
      "Stripe payment integration for student subscriptions and purchases.",
      "Backend query optimization and performance work across the whole application.",
      "Team workflow with QA testing, bug fixing after every test cycle, and direct responses to client queries.",
    ],
    features: [
      "Large bank of practice exercises and exam module",
      "Mock tests that simulate exam conditions",
      "Referral system for student growth",
      "Stripe payments",
      "Daily streaks and real-time study rooms",
      "Progress analysis for students",
    ],
    challenges: [
      "Education products live or die on trust and reliability: students prepare against a fixed exam date, so the platform has to be stable, fast and correct.",
      "With many modules interacting, referrals, payments, streaks, rooms and exams, bugs could hide anywhere. Systematic bug fixing after testing, plus backend query optimization, kept the whole app dependable as users grew.",
    ],
    outcome: [
      "HP Happen grew from zero into a live platform used by thousands of students, running reliably in production. It is the project that taught me how to own quality across an entire product, not just one feature.",
      "If you are building an education, training or content platform, I can help you design, build and stabilize the same kind of product.",
    ],
  },
  {
    slug: "sky-trade-auction",
    name: "Sky Trade Auction",
    category: "Auction Platform Development",
    oneLiner:
      "An online auction platform where I worked on the frontend, building a clean and user-friendly interface for buyers and sellers.",
    seoTitle: "Sky Trade Auction Case Study | Auction Platform Development",
    seoDescription:
      "Case study: Sky Trade Auction, an online auction platform where I worked on the frontend and built a user-friendly UI for listings and bidding.",
    keywords: [
      "auction platform development",
      "online bidding website developer",
      "marketplace web app development",
    ],
    liveUrl: "https://skyautoauction.com/",
    relatedService: "web-app-development",
    stack: ["Frontend development", "User-friendly UI development"],
    overview: [
      "Sky Trade Auction is an online auction platform where vehicles and goods are listed and sold through bidding, bringing buyers and sellers together in one structured marketplace.",
      "I worked on Sky Trade Auction in an in-house team of four developers, two QA engineers and one team lead. My focus was the frontend: building a user-friendly interface that makes listings and bidding simple to follow.",
    ],
    problem: [
      "Auction businesses need a platform that handles listings, bidding and buyer-seller trust in one place. Manual or offline processes are slow, hard to scale and difficult for buyers to follow.",
      "A bidding platform also has to feel responsive and reliable: when an auction is closing, users need confidence that the system reflects the real state of bids.",
    ],
    goals: [
      "Provide a clear online home for auction listings and bidding.",
      "Make it easy for buyers to discover lots and take part in auctions.",
      "Keep the platform dependable during active bidding.",
    ],
    role: [
      "I worked on the frontend of Sky Trade Auction in the in-house team (four developers, two QA, one team lead), building the user-friendly UI that buyers and sellers use every day.",
    ],
    solution: [
      "My work focused on making the interface clear and easy: listings that are simple to browse, lot details that are easy to scan, and a bidding experience users can follow without confusion.",
      "Dedicated QA in the team meant auction flows were tested carefully, which is essential when real money and closing times are involved.",
    ],
    architecture: [
      "Frontend built for clarity and ease of use across the auction experience.",
      "Team workflow with code review, QA testing and a team lead coordinating delivery.",
      "Marketplace structure: listings, bidding and user accounts at its core.",
    ],
    features: [
      "Auction listings with lot details",
      "Online bidding flow",
      "Buyer and seller accounts",
      "Structured marketplace experience",
    ],
    challenges: [
      "Auction platforms are trust products: buyers and sellers must believe listings are accurate and bids are handled fairly and reliably.",
      "Time-sensitive bidding flows demand careful handling so the experience stays clear and dependable under activity.",
    ],
    outcome: [
      "Sky Trade Auction is a live auction platform. Building it with a full product team deepened my experience with marketplace-style products where reliability and clarity directly affect revenue.",
      "If you need a marketplace, booking or bidding platform, I can help you scope, build and launch it with the same care.",
    ],
  },
  {
    slug: "tcp-pricing-app",
    name: "TCP Pricing App",
    category: "Customer Clustering and Machine Learning",
    oneLiner:
      "A K-Means clustering pipeline at DevGate that groups weekly orders and baskets, turning raw commerce data into segments the business can price and plan around.",
    seoTitle: "TCP Pricing App Case Study | Customer Clustering Machine Learning",
    seoDescription:
      "Case study: TCP Pricing App at DevGate, a Python, Pandas and scikit-learn K-Means pipeline clustering weekly orders and baskets from Adobe Analytics and SharePoint inventory data.",
    keywords: [
      "customer clustering machine learning",
      "K-Means clustering pipeline",
      "Python data pipeline developer",
      "basket analysis",
    ],
    relatedService: "ai-automation",
    stack: ["Python", "Pandas", "scikit-learn", "K-Means", "Adobe Analytics data", "SharePoint data"],
    overview: [
      "The TCP Pricing App work at DevGate focused on understanding customer ordering behaviour: grouping weekly orders and baskets into meaningful segments so pricing and planning decisions rest on data instead of guesswork.",
      "I built a K-Means clustering pipeline in Python that processes commerce data from Adobe Analytics and inventory data held in SharePoint, and produces customer and basket segments on a weekly cycle.",
    ],
    problem: [
      "Raw order data does not explain itself. Thousands of weekly orders and baskets hide patterns: which customers behave alike, which baskets look similar, and where pricing decisions will actually have an effect.",
      "The data also lived in different places, with analytics data in Adobe Analytics and inventory information in SharePoint, so it first had to be brought together and cleaned before any analysis was possible.",
    ],
    goals: [
      "Segment weekly orders and baskets into clear, usable clusters.",
      "Combine analytics and inventory data into one dependable pipeline.",
      "Make the process repeatable on a weekly cycle instead of a one-off analysis.",
    ],
    role: [
      "As an AI Engineer at DevGate, I built the clustering pipeline: data preparation with Pandas, K-Means modelling with scikit-learn, and the weekly order and basket segmentation logic.",
    ],
    solution: [
      "The pipeline ingests weekly order and basket data, prepares features with Pandas, and applies K-Means clustering to group similar orders and baskets into segments.",
      "Inventory context from SharePoint and behaviour data from Adobe Analytics are joined into the process, so clusters reflect both what customers do and what the business stocks.",
    ],
    architecture: [
      "Python data pipeline using Pandas for cleaning, joining and feature preparation.",
      "scikit-learn K-Means clustering for weekly order and basket segmentation.",
      "Data inputs from Adobe Analytics and SharePoint DOM inventory sources.",
      "Repeatable weekly run design so segments stay current as new orders arrive.",
    ],
    features: [
      "Weekly order clustering",
      "Basket segmentation",
      "Adobe Analytics and SharePoint data integration",
      "Repeatable Python pipeline",
    ],
    challenges: [
      "Real commerce data is messy: missing values, inconsistent formats and data spread across systems all had to be handled before clustering could be trusted.",
      "Choosing features and cluster counts that produce segments a business team can actually interpret, not just mathematically neat groups.",
    ],
    outcome: [
      "The pipeline turned raw weekly order data into structured customer and basket segments the business could reason about for pricing decisions.",
      "It is a good example of practical machine learning I deliver: not a demo model, but a repeatable pipeline connected to real business data and a real decision.",
    ],
  },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  intro: string;
  price: string;
  priceNote: string;
  timeline: string;
  whoFor: string[];
  problems: string[];
  deliverables: string[];
  process: string[];
  relatedProjects: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "ai-chatbot-development",
    name: "AI Chatbot Development",
    short:
      "Custom AI chatbots for your website or product that answer customer questions, capture leads and support your team around the clock.",
    seoTitle: "Hire an AI Chatbot Developer | Custom AI Chatbot for Business",
    seoDescription:
      "Hire Tayyab Ali, an AI chatbot developer building custom AI chatbots for businesses: website chat, lead capture, customer support automation and product assistants. From $1,500.",
    keywords: [
      "AI chatbot development services",
      "hire AI chatbot developer",
      "custom AI chatbot for business",
      "website chatbot developer",
    ],
    headline: "Hire an AI chatbot developer who ships",
    intro:
      "I build custom AI chatbots trained on your business: your services, your documents, your tone. Your visitors get instant, accurate answers, and you get qualified leads instead of missed enquiries.",
    price: "from $1,500",
    priceNote: "50% to start, 50% on launch. Final quote fixed before work begins.",
    timeline: "Typically 2 to 4 weeks",
    whoFor: [
      "Businesses losing enquiries outside working hours",
      "Clinics, agencies, real estate and service companies with repetitive questions",
      "SaaS products that want an in-app AI assistant",
      "Founders who want lead capture that works while they sleep",
    ],
    problems: [
      "Visitors leave because nobody answers their question in time",
      "Your team repeats the same answers all day",
      "Generic chatbots give wrong or embarrassing replies",
      "Leads arrive without the details you need to qualify them",
    ],
    deliverables: [
      "Chatbot trained on your website, documents and FAQs",
      "Website chat widget matched to your brand",
      "Lead capture with name, contact and requirement details",
      "Human handover path to email or WhatsApp",
      "Analytics on common questions and conversations",
      "Source code, documentation and launch support",
    ],
    process: [
      "Discovery call to understand your customers and top questions",
      "Content preparation from your site and documents",
      "Build, tone tuning and accuracy testing with real questions",
      "Launch on your site with monitoring and improvements",
    ],
    relatedProjects: ["docextract-ai"],
    faqs: [
      {
        q: "Will the chatbot make up wrong answers?",
        a: "The chatbot is grounded in your own content and instructed to say it does not know rather than guess, with a handover path to a human. We test it together with real customer questions before launch.",
      },
      {
        q: "Can it capture leads and send them to me?",
        a: "Yes. It can collect name, email or phone and what the visitor needs, then send the lead to your email or CRM so you can follow up fast.",
      },
      {
        q: "How long does an AI chatbot take to build?",
        a: "A focused website chatbot typically takes 2 to 4 weeks including content preparation, testing and launch.",
      },
    ],
  },
  {
    slug: "rag-development",
    name: "RAG Development Services",
    short:
      "Chat with your documents: RAG systems and LangGraph agents that answer from your knowledge base with sources, not guesses.",
    seoTitle: "RAG Development Services | LangGraph Developer and AI Agents",
    seoDescription:
      "RAG development services by Tayyab Ali: LangGraph agents, vector search with Qdrant, and chat-with-your-documents systems that answer with sources. Hire a RAG developer remotely.",
    keywords: [
      "RAG development services",
      "LangGraph developer",
      "AI agent development",
      "chat with your documents",
      "hire RAG developer",
    ],
    headline: "RAG systems and AI agents, built properly",
    intro:
      "I build retrieval-augmented generation systems that let your team or customers ask questions across your documents, policies, manuals and data, and get answers grounded in your sources with citations.",
    price: "from $2,500",
    priceNote: "Scoped per project with fixed milestones. 50% to start, 50% on launch.",
    timeline: "Typically 3 to 6 weeks",
    whoFor: [
      "Companies with large document libraries staff must search manually",
      "Support teams answering from manuals, policies and past tickets",
      "Products that need an AI assistant over customer data",
      "Founders building AI agents with tool calling and workflows",
    ],
    problems: [
      "Knowledge is buried in PDFs, drives and wikis nobody can search well",
      "Generic AI answers are not grounded in your actual documents",
      "New staff take months to learn where answers live",
      "Support answers are slow or inconsistent",
    ],
    deliverables: [
      "Document ingestion pipeline: chunking, embeddings and indexing",
      "Vector search with Qdrant or Pinecone",
      "LangGraph agent workflows with tool calling where needed",
      "Chat interface with source citations",
      "Access control design for sensitive documents",
      "Evaluation checks for answer quality before launch",
    ],
    process: [
      "Audit your documents and define the questions the system must answer",
      "Design chunking, embeddings and retrieval for your content type",
      "Build the RAG pipeline and agent workflow",
      "Test answer quality against real questions, tune, then launch",
    ],
    relatedProjects: ["docextract-ai", "tcp-pricing-app"],
    faqs: [
      {
        q: "What is RAG in simple words?",
        a: "RAG connects an AI model to your own documents. When someone asks a question, the system first finds the relevant passages in your content, then answers using those passages, so replies are based on your facts and can cite sources.",
      },
      {
        q: "Which vector database do you use?",
        a: "I work with Qdrant and Pinecone and recommend based on your scale, hosting preference and budget.",
      },
      {
        q: "Can the agent take actions, not just answer?",
        a: "Yes. With LangGraph and tool calling, agents can look up records, call your APIs and complete multi-step tasks with guardrails and human approval where needed.",
      },
    ],
  },
  {
    slug: "ai-automation",
    name: "AI Automation Services",
    short:
      "AI workflow automation that removes repetitive manual work: document processing, data extraction, reporting and internal tools.",
    seoTitle: "AI Automation Consultant | AI Workflow Automation Services",
    seoDescription:
      "AI automation consultant Tayyab Ali builds workflow automation for businesses: document extraction, data pipelines, reporting and internal AI tools. From $2,500.",
    keywords: [
      "AI automation consultant",
      "AI workflow automation services",
      "document processing automation",
      "business process automation AI",
    ],
    headline: "Automate the work your team should not be doing by hand",
    intro:
      "If your team copies data between documents, spreadsheets and systems, I can automate it. I build AI pipelines and internal tools that process documents, extract structured data and produce reports automatically.",
    price: "from $2,500",
    priceNote: "Fixed scope and price before work starts. Retainer support from $300/month.",
    timeline: "Typically 2 to 6 weeks depending on scope",
    whoFor: [
      "Finance and operations teams drowning in document data entry",
      "Businesses with repetitive reporting and spreadsheet work",
      "Teams moving data between tools by copy and paste",
      "Founders who want AI leverage without hiring a full AI team",
    ],
    problems: [
      "Hours lost typing invoice and document data into spreadsheets",
      "Reports assembled manually every week",
      "Data scattered across tools that do not talk to each other",
      "Errors from manual handling of important numbers",
    ],
    deliverables: [
      "Document extraction pipelines to Excel, CSV or your database",
      "Automated reporting and data processing jobs",
      "API integrations between your existing tools",
      "Internal dashboards and tools for your team",
      "Monitoring, error handling and documentation",
      "Handover training so your team can run it confidently",
    ],
    process: [
      "Map the manual process and measure where time is lost",
      "Design the automation with human review where accuracy matters",
      "Build and test against your real documents and data",
      "Launch, monitor and refine with your team",
    ],
    relatedProjects: ["docextract-ai", "tcp-pricing-app"],
    faqs: [
      {
        q: "What kinds of documents can you extract data from?",
        a: "Invoices, receipts, bank statements, payslips, forms and similar business documents. My live product DocuExtract AI shows this working end to end.",
      },
      {
        q: "Will automation replace my team?",
        a: "It removes the repetitive part of their work so they can focus on judgement, customers and growth. Human review steps stay where accuracy matters.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes, retainer support starts from $300 per month for monitoring, improvements and new automation requests.",
      },
    ],
  },
  {
    slug: "web-app-development",
    name: "Web App and MVP Development",
    short:
      "Full stack web apps and MVPs with Next.js, React, Node.js and Python, built direct with the developer and ready to launch.",
    seoTitle: "Next.js Developer for Startups | Full Stack MVP Developer",
    seoDescription:
      "Hire Tayyab Ali, a Next.js and full stack MVP developer for startups: React, Node.js, Python and AI features, from idea to launched product. Web apps from $2,500.",
    keywords: [
      "Next.js developer for startups",
      "full stack MVP developer",
      "MERN stack developer remote",
      "hire full stack developer",
    ],
    headline: "From idea to launched web app, without the agency overhead",
    intro:
      "I help founders and businesses build web apps and MVPs with Next.js, React, Node.js and Python, including AI features where they add real value. You work direct with the developer building your product.",
    price: "from $2,500",
    priceNote: "Milestone-based payments for larger builds. You own the source code.",
    timeline: "MVP typically 4 to 8 weeks",
    whoFor: [
      "Founders validating an idea with a real product",
      "Businesses replacing spreadsheets with a proper web app",
      "Teams that need a full stack developer without a long hiring process",
      "Products adding AI features to an existing platform",
    ],
    problems: [
      "Agencies are slow, expensive and hard to communicate with",
      "Freelancers disappear or deliver code nobody can maintain",
      "Your MVP scope keeps growing and nothing launches",
      "You need AI features but your current stack cannot support them",
    ],
    deliverables: [
      "Product scoping: the smallest version that proves value",
      "Next.js and React frontend with responsive design",
      "Node.js, Express or FastAPI backend with REST APIs",
      "MongoDB, SQL and Prisma data layer",
      "Authentication, payments and third-party integrations as needed",
      "Deployment on Vercel or your cloud, with documentation",
    ],
    process: [
      "Scope the MVP together and agree fixed milestones",
      "Build in weekly visible increments with demos",
      "Test, refine and prepare launch essentials",
      "Launch, handover source code and support",
    ],
    relatedProjects: ["hp-happen", "sky-trade-auction", "docextract-ai"],
    faqs: [
      {
        q: "Do I own the source code?",
        a: "Yes. On final payment the complete source code, documentation and deployment access are handed over to you.",
      },
      {
        q: "Can you add AI features to my existing app?",
        a: "Yes. Chatbots, document extraction, search and automation can be added to existing React, Next.js or Node.js products.",
      },
      {
        q: "How do payments work for larger projects?",
        a: "Larger builds are split into milestones. You pay 50% to start the first milestone and the balance as milestones are delivered and approved.",
      },
    ],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign Services",
    short:
      "Conversion-focused website redesigns that turn visitors into enquiries, with modern design, fast loading and clear calls to action.",
    seoTitle: "Website Redesign Services | Conversion Focused Web Design",
    seoDescription:
      "Website redesign services by Tayyab Ali: modern, fast, conversion-focused redesigns for businesses that want more enquiries from their website. From £950.",
    keywords: [
      "website redesign services",
      "conversion focused web design",
      "small business website redesign",
      "hire web designer developer",
    ],
    headline: "A website redesign that earns enquiries, not just compliments",
    intro:
      "Many business websites look dated, load slowly and hide the contact button. I redesign websites around one goal: turning your visitors into enquiries, calls and customers.",
    price: "from £950",
    priceNote: "50% to start, 50% on launch. AI chatbot can be added to any redesign.",
    timeline: "Typically 2 to 3 weeks",
    whoFor: [
      "Local and service businesses with an outdated website",
      "Companies getting traffic but few enquiries",
      "Businesses whose site looks untrustworthy on mobile",
      "Owners who want design and development in one place",
    ],
    problems: [
      "Visitors do not trust the site enough to contact you",
      "The site is slow or broken on phones, where most visitors are",
      "Services and prices are unclear, so people leave",
      "There is no obvious next step for an interested visitor",
    ],
    deliverables: [
      "Audit of your current site: design, speed, content and conversion",
      "Modern redesign matched to your brand",
      "Clear service pages with strong calls to action",
      "Mobile-first, fast-loading build",
      "Contact form, WhatsApp and email paths that work",
      "Basic SEO setup: titles, descriptions, sitemap and analytics-ready",
    ],
    process: [
      "Audit your current website and competitors",
      "Design direction agreed with you before building",
      "Build, content placement and mobile testing",
      "Launch with checks on forms, links and speed",
    ],
    relatedProjects: ["hp-happen", "sky-trade-auction"],
    faqs: [
      {
        q: "Will I lose my Google rankings in a redesign?",
        a: "The redesign keeps your important pages and URLs planned carefully, with redirects where addresses change, plus proper titles, descriptions and sitemap so search engines understand the new site.",
      },
      {
        q: "Can you add an AI chatbot to the new website?",
        a: "Yes, and it is a popular combination: a redesigned site that answers questions and captures leads around the clock.",
      },
      {
        q: "How long does a redesign take?",
        a: "Most small business redesigns take 2 to 3 weeks from agreed design direction to launch.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
