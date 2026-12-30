export const NAV_LINKS = [
  { id: "story", label: "Story" },
  { id: "crafts", label: "Crafts" },
  { id: "work", label: "Work" },
  { id: "principles", label: "Principles" },
  { id: "journey", label: "Journey" },
  { id: "ask", label: "Ask" },
  { id: "contact", label: "Contact" }
];

export const MARQUEE_WORDS = [
  "AI AGENTS",
  "MICROSOFT FABRIC",
  "COPILOT STUDIO",
  "POWER BI",
  "POWER AUTOMATE",
  "PYTHON FORECASTING",
  "DATA GOVERNANCE",
  "ENABLEMENT",
  "RESPONSIBLE AI"
];

export const ARTIFACTS: { sketch: string; caption: string; note: string; tint: string }[] = [
  { sketch: "nodes", caption: "Twelve little agents", note: "One conversation, governed answers", tint: "#F2DDD4" },
  { sketch: "keyboard", caption: "Mechanical keys", note: "KeyMaster started as a typing test", tint: "#E5E9DF" },
  { sketch: "cup", caption: "Filter coffee", note: "Most architecture happens with one nearby", tint: "#EFE4D2" },
  { sketch: "compass", caption: "Robotics compass", note: "VIT Vellore, 2020—2024", tint: "#E2E7EC" },
  { sketch: "chart", caption: "A messy KPI map", note: "Every clean dashboard begins here", tint: "#F2DDD4" },
  { sketch: "headphones", caption: "Twenty-four sessions", note: "~350 colleagues trained along the way", tint: "#E5E9DF" },
  { sketch: "seed", caption: "SustainAI", note: "2nd prize at Build for the Planet", tint: "#EFE4D2" },
  { sketch: "shoe", caption: "Long walks", note: "Where the best models finally click", tint: "#E2E7EC" }
];

export const CRAFTS = [
  {
    number: "01",
    title: "Agents & Intelligence",
    italic: "Answers you can trust.",
    body: "I design AI agents that sit on top of governed data instead of guesses. A parent agent orchestrating 12 specialized Microsoft Fabric data agents, an employee assistant in Copilot Studio grounded in an approved knowledge base, and a hackathon predictive concept that knew enough not to claim savings it hadn't measured.",
    proofs: ["12 Fabric data agents", "AskOps in Copilot Studio", "SustainAI · 2nd prize"]
  },
  {
    number: "02",
    title: "Analytics That Hold Up",
    italic: "Not just pretty charts.",
    body: "KPI definitions, Power Query transformations, DAX logic, reconciliation and refresh governance — the unglamorous work that makes a dashboard trustworthy six months after launch. I also build Python forecasting workflows with XGBoost and LightGBM, keeping actuals and forecasts separate so predictions can be checked against reality.",
    proofs: ["11 documented handovers", "15 buildings forecast", "DP-600 certified"]
  },
  {
    number: "03",
    title: "Automation & Adoption",
    italic: "Tools people actually use.",
    body: "The best system dies if nobody adopts it. I build reusable Power Platform automations for extraction, reconciliation, notifications and reporting, and I teach the people around me — a 24-session AI literacy curriculum covering prompting, responsible AI and Microsoft 365 Copilot for roughly 350 colleagues.",
    proofs: ["7+ reusable automations", "24-session curriculum", "~350 colleagues trained"]
  }
];

export const CASE_STUDY_META: Record<string, { summary: string; metric: string; domain: string }> = {
  "Enterprise BI Agent (Fabric Data Agents)": {
    summary: "From hunting across separate reporting models to asking a question in plain language and getting a grounded answer.",
    metric: "12 data agents",
    domain: "AI / Fabric"
  },
  "AskOps – Employee Assistant": {
    summary: "A Copilot Studio front door for everyday workplace questions, approved answers and booking paths.",
    metric: "Approved knowledge",
    domain: "AI / Copilot Studio"
  },
  "SustainAI Copilot (Microsoft Hackathon – 2nd Prize)": {
    summary: "A predictive agent concept for canteen preparation quantities using occupancy signals and historical demand.",
    metric: "2nd prize",
    domain: "Hackathon / Prototype"
  },
  "Energy Demand Forecasting (Python)": {
    summary: "Building-level demand forecasts across 15 buildings, with actuals kept separate for honest comparison.",
    metric: "15 buildings",
    domain: "Python / ML"
  },
  "Enterprise Reporting & Handover": {
    summary: "A centralized reporting hub with traceable sources, consistent KPI logic and real documentation for the next owner.",
    metric: "11 handovers",
    domain: "BI / Governance"
  },
  "AI & Workflow Automation": {
    summary: "Small, reusable automations that quietly remove repetitive extraction, reconciliation and notification work.",
    metric: "7+ automations",
    domain: "Power Platform"
  },
  "AI Adoption & Enablement": {
    summary: "A practical, repeatable AI literacy curriculum — prompting, responsible AI, Copilot and agent thinking.",
    metric: "~350 trained",
    domain: "Enablement"
  }
};

export const LAB_SUMMARIES: Record<string, string> = {
  "KeyMaster – Typing Speed Test & Practice Studio": "A full typing studio with five test modes, weak-key drills, an AI coach and a four-game arcade.",
  "Responsible AI Academy": "An 8-module constellation-shaped learning journey with quizzes, themes and generative ambient study music.",
  "Sand & Signal – Interactive Webcam Art": "Two camera-driven browser art pieces powered by local pose tracking — nothing leaves your device.",
  "Canteen automation system": "Inventory control and billing automation that cut manual errors in canteen operations by 40%.",
  "Smart Rider Safety System using Arduino": "An Arduino IoT safety device with accelerometer, GPS and GSM that broadcasts distress coordinates.",
  "Night Patrolling Robot System Using Raspberry Pi": "An autonomous surveillance robot with obstacle avoidance and live video streaming.",
  "Brain Disease classification along with age estimation from MRI": "A TensorFlow/Keras CNN classifying brain pathology and estimating age from MRI scans.",
  "Ludo Game – Multi-Theme Android App": "A native Android Ludo game in Kotlin with switchable themes and full multiplayer turn flow."
};

export const PRINCIPLES = [
  {
    no: "I",
    statement: "Ground the answer in the data.",
    detail: "An agent is only as credible as the semantic model behind it. Governed KPIs first, conversational UX second."
  },
  {
    no: "II",
    statement: "Ship the handover, not just the dashboard.",
    detail: "If the next owner can't trace a measure or refresh a dataset, the work isn't finished."
  },
  {
    no: "III",
    statement: "A prototype is a promise, not a metric.",
    detail: "SustainAI won second prize as a concept. We didn't claim food-waste savings we never measured."
  },
  {
    no: "IV",
    statement: "Make the useful thing obvious.",
    detail: "Obvious beats clever, whether it's an employee FAQ, a forecast review, or a Power Automate flow."
  },
  {
    no: "V",
    statement: "Teach people while you build.",
    detail: "A 24-session curriculum and ~350 trained colleagues outlast any single dashboard I ship."
  }
];

export const TIMELINE = [
  {
    year: "2024 — Now",
    title: "DI & BI Assistant Manager",
    org: "CBRE · Microsoft Account",
    body: "Enterprise BI delivery, Fabric & Copilot Studio agents, Power Platform automation, governance and AI adoption across operational reporting domains."
  },
  {
    year: "2026",
    title: "Microsoft Certified: Fabric Analytics Engineer",
    org: "DP-600 · Valid Oct 2026 – Oct 2027",
    body: "Verified credential covering Microsoft Fabric data engineering and analytics workloads."
  },
  {
    year: "2024",
    title: "2nd Prize · Build for the Planet",
    org: "Microsoft Hackathon · SustainAI Copilot",
    body: "Predictive agent concept combining occupancy signals and historical demand to recommend preparation quantities."
  },
  {
    year: "2023",
    title: "Conference presentation",
    org: "Digital Transformation for Business Sustainability",
    body: "Presented work on how digital technologies affect sustainable business practices, alongside data security and change-resistance challenges."
  },
  {
    year: "2021",
    title: "Data Analyst & Visualization Specialist (Intern)",
    org: "Telasar Solutions",
    body: "Power BI reporting and data validation for real-estate datasets; reported 20% improved approvals, 20% fewer discrepancies and 75% lower processing time."
  },
  {
    year: "2020 — 2024",
    title: "B.Tech Computer Science (Robotics)",
    org: "Vellore Institute of Technology · GPA 8.6/10",
    body: "Coursework in data analysis, machine learning, AI, robotics and software engineering. Vahani national merit scholar (one of 50)."
  }
];

export const QUESTIONS: { q: string; a: string; tags: string[] }[] = [
  {
    q: "What do you do right now?",
    a: "I'm a DI & BI Assistant Manager at CBRE on the Microsoft account. My work spans enterprise reporting, Microsoft Fabric data agents, Copilot Studio assistants, Power Platform automation and AI adoption for stakeholders.",
    tags: ["role", "cbre", "microsoft", "work", "current", "job"]
  },
  {
    q: "What is the Enterprise BI Agent?",
    a: "A parent agent orchestrating 12 specialized Microsoft Fabric data agents across reporting domains. Each domain is grounded in governed semantic models and consistent KPI definitions, so stakeholders can ask business questions in natural language and get contextual narratives instead of hunting through dashboards.",
    tags: ["agent", "fabric", "bi", "12", "semantic", "kpi", "ai"]
  },
  {
    q: "Tell me about AskOps.",
    a: "AskOps is a Copilot Studio employee assistant I built around an approved FAQ knowledge base and conversational service/booking paths. I gathered recurring questions, structured the knowledge and tested common employee journeys.",
    tags: ["askops", "copilot", "employee", "assistant", "faq", "service"]
  },
  {
    q: "How did SustainAI win second prize?",
    a: "SustainAI Copilot was my Microsoft Build for the Planet hackathon entry. It combined occupancy signals, historical orders and leftover measurements with contextual demand factors to estimate demand and recommend preparation quantities. It won second prize as a prototype — measured food-waste savings are not claimed.",
    tags: ["hackathon", "sustainai", "prize", "food", "waste", "canteen", "predictive"]
  },
  {
    q: "What's your Python forecasting experience?",
    a: "I built a building-level energy demand forecasting workflow across 15 buildings using Pandas, XGBoost and LightGBM with seasonal and building-level features. Actuals and forecasts are kept separate so predictions can be compared with observed consumption — supporting planning, not claiming savings.",
    tags: ["python", "forecast", "energy", "xgboost", "lightgbm", "15", "ml", "building"]
  },
  {
    q: "What have you shipped in Power Platform?",
    a: "7+ reusable automations for extraction, reconciliation, reporting and communication; Forms + Teams event-request notifications with delivery checks; a scheduled Outlook digest; plus Power BI governance, SharePoint structures and Copilot Studio flows.",
    tags: ["automation", "power", "platform", "automate", "forms", "teams", "outlook", "workflow"]
  },
  {
    q: "How much has your reporting work been handed over?",
    a: "I prepared structured technical handover references for 11 dashboards — documenting source traceability, Power Query transformations, DAX measures and refresh steps so new owners can maintain them confidently.",
    tags: ["handover", "11", "dashboard", "power bi", "dax", "governance", "documentation"]
  },
  {
    q: "What do you do for AI adoption?",
    a: "I designed a 24-session AI literacy curriculum covering prompting, responsible AI and Microsoft AI tools, and delivered hands-on training on Microsoft 365 Copilot and workflow automation for approximately 350 colleagues.",
    tags: ["training", "enablement", "adoption", "350", "24", "curriculum", "copilot", "teach"]
  },
  {
    q: "What certifications and education do you have?",
    a: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), valid Oct 2026–Oct 2027. B.Tech in Computer Science with Robotics specialization from VIT Vellore (2020–2024), GPA 8.6/10. Also Pandas and Salesforce (PwC) training, and a Vahani national merit scholarship (one of 50 nationwide).",
    tags: ["certification", "dp-600", "fabric", "education", "vit", "gpa", "vahani", "scholarship"]
  },
  {
    q: "Which side projects are live?",
    a: "KeyMaster (typing speed studio), Responsible AI Academy (gamified 8-module learning journey), and Sand & Signal (webcam-driven browser art with local pose tracking) are live on GitHub Pages. I've also built a canteen automation system, Arduino rider safety device, Raspberry Pi patrolling robot, MRI CNN classifier and an Android Ludo game.",
    tags: ["projects", "keymaster", "responsible ai", "sand", "signal", "robot", "mri", "ludo", "github"]
  },
  {
    q: "How can I contact you?",
    a: "Email yashwanthtadikonda@gmail.com, connect on LinkedIn (linkedin.com/in/yashwanthtadikonda), or use the contact form at the bottom of this page.",
    tags: ["contact", "email", "hire", "linkedin", "reach", "talk", "message"]
  }
];
