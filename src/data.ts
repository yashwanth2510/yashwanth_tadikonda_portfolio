import { Job, Education, Project, Certificate, Publication } from "./types";

export const JOBS: Job[] = [
  {
    role: "DI & BI Assistant Manager",
    company: "CBRE – Microsoft Account",
    duration: "11/2024 – Present",
    highlights: [
      "Lead end-to-end enterprise BI delivery across operational reporting domains, including KPI definitions, Power Query transformations, DAX logic, reconciliation and refresh governance.",
      "Designed and delivered a natural-language Enterprise BI Agent using Microsoft Fabric data agents, giving stakeholders conversational access to governed reporting and KPI context.",
      "Built AskOps, a Copilot Studio employee assistant that combines an approved FAQ knowledge base with conversational service and booking paths.",
      "Developed practical low-code solutions with Power Automate, SharePoint, Forms, Outlook and Teams, including reporting, notifications, extraction and reconciliation workflows.",
      "Prepared structured technical handovers for 11 dashboards so new owners could understand source traceability, measures and refresh steps.",
      "Drove AI adoption through a 24-session AI literacy curriculum and hands-on enablement for approximately 350 colleagues."
    ]
  },
  {
    role: "Data Analyst & Visualization Specialist (Internship)",
    company: "Telasar Solutions",
    duration: "08/2021 – 11/2021",
    highlights: [
      "Built Power BI reporting for complex real estate datasets, improving stakeholder visibility and supporting approvals (20% improved approvals reported).",
      "Implemented data validation and quality checks with cross-functional teams, reducing discrepancies (20% fewer discrepancies reported).",
      "Redesigned reporting workflows to accelerate delivery and reduce processing effort (75% lower processing time reported)."
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.Tech - Computer Science (Specialization in Robotics)",
    school: "Vellore Institute of Technology",
    duration: "2020 – 2024",
    details: "Major in Computer Science; specialization in Robotics",
    gpa: "GPA: 8.6 / 10",
    coursework: [
      "Data Analysis",
      "Software Engineering",
      "Machine Learning",
      "Robotics",
      "Artificial Intelligence"
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  { name: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)", url: "https://learn.microsoft.com/en-gb/users/yashwanthtadikonda/credentials/89980377FAF68D21" },
  { name: "Pandas" },
  { name: "Salesforce Training (PwC)" }
];

export const PROJECTS: Project[] = [
  {
    title: "Enterprise BI Agent (Fabric Data Agents)",
    duration: "",
    highlights: [
      "Business teams needed a simpler way to find answers across separate operational reporting models.",
      "Designed a parent agent with specialized Fabric data agents for individual reporting domains (12 data agents).",
      "Structured business questions around governed semantic models, consistent KPI definitions and contextual answers.",
      "Used conversational narratives to make operational metrics easier to interpret."
    ],
    tech: ["Microsoft Fabric", "Copilot Studio", "Power BI", "Semantic models"]
  },
  {
    title: "AskOps – Employee Assistant",
    duration: "",
    highlights: [
      "Employees needed an easier way to locate answers to common workplace questions and access services.",
      "Collected recurring questions and organized an approved knowledge base.",
      "Designed conversational flows in Copilot Studio and connected relevant service request or booking paths.",
      "Tested common user journeys and refined responses for practical employee needs."
    ],
    tech: ["Copilot Studio", "Microsoft 365", "Power Automate", "Knowledge sources"]
  },
  {
    title: "SustainAI Copilot (Microsoft Hackathon – 2nd Prize)",
    duration: "",
    highlights: [
      "Designed a predictive agent combining occupancy signals, historical orders and leftover measurements with contextual demand factors.",
      "Estimated demand and recommended preparation quantities to help reduce overproduction.",
      "Presented the concept at Microsoft’s Build for the Planet hackathon and awarded second prize.",
      "Prototype concept; measured food-waste savings are not claimed."
    ],
    tech: ["Predictive Analytics", "AI Agents", "Occupancy Data", "Demand Forecasting"]
  },
  {
    title: "Energy Demand Forecasting (Python)",
    duration: "",
    highlights: [
      "Built a building-level forecasting workflow across 15 buildings to support future consumption planning and review.",
      "Prepared historical utility and building data with consistent monthly periods and building identifiers.",
      "Built Python forecasting workflows using XGBoost and LightGBM with seasonal and building-level inputs.",
      "Separated actuals and forecasts so predictions can be compared with observed consumption."
    ],
    tech: ["Python", "Pandas", "XGBoost", "LightGBM", "Time-series features"]
  },
  {
    title: "Enterprise Reporting & Handover",
    duration: "",
    highlights: [
      "Built a centralized reporting hub spanning operational service areas with consistent KPIs and source traceability.",
      "Defined KPI logic and validation checks, documented source transformations, DAX measures and refresh steps.",
      "Prepared structured technical handover references for 11 dashboards for new report owners."
    ],
    tech: ["Power BI", "DAX", "Power Query", "SharePoint", "Data governance"]
  },
  {
    title: "AI & Workflow Automation",
    duration: "",
    highlights: [
      "Identified repetitive steps and reusable automation patterns for extraction, reconciliation, reporting and communication.",
      "Built event-request notifications using Forms and Teams, with separate successful delivery checks.",
      "Developed a scheduled Outlook digest that summarizes relevant messages into structured updates.",
      "Delivered 7+ reusable automations that simplify information capture, notifications and recurring reporting."
    ],
    tech: ["Power Automate", "Copilot Studio", "Microsoft Forms", "Outlook", "Teams"]
  },
  {
    title: "AI Adoption & Enablement",
    duration: "",
    highlights: [
      "Designed a 24-session AI literacy curriculum covering prompting, responsible AI and Microsoft AI tools.",
      "Delivered practical training on Microsoft 365 Copilot and workflow automation.",
      "Created learning resources and supported stakeholders as they applied the concepts.",
      "Trained approximately 350 colleagues with a reusable curriculum to support ongoing AI adoption."
    ],
    tech: ["Microsoft 365 Copilot", "Responsible AI", "Copilot Studio", "Facilitation"]
  },
  {
    title: "KeyMaster – Typing Speed Test & Practice Studio",
    url: "https://yashwanth2510.github.io/keymaster-typing-speed/",
    duration: "",
    highlights: [
      "Built a full typing-speed studio with Time, Words, Quotes, Code and AI Topic test modes with live WPM/accuracy tracking.",
      "Integrated AI-powered practice passages, weak-key drills and an AI typing coach via OpenRouter (Gemini fallback).",
      "Engineered a four-game typing arcade, real recorded mechanical-keyboard sound playback, daily streaks and a stats hub."
    ],
    tech: ["React 19", "TypeScript", "Vite", "Express", "OpenRouter API", "Web Audio"]
  },
  {
    title: "Responsible AI Academy",
    url: "https://yashwanth2510.github.io/responsible-ai-academy/",
    duration: "",
    highlights: [
      "Designed a gamified, constellation-style learning journey covering 8 Responsible AI modules from foundations to governance.",
      "Built interactive lessons, scored quizzes, a thematic progression system and dual Cosmic/Day visual themes.",
      "Composed a generative ambient study-music playlist via the Web Audio API with zero audio files and zero backend."
    ],
    tech: ["React 19", "Vite", "Web Audio API", "GitHub Actions", "localStorage"]
  },
  {
    title: "Sand & Signal – Interactive Webcam Art",
    url: "https://yashwanth2510.github.io/sand-and-signal/",
    duration: "",
    highlights: [
      "Built two camera-driven browser art installations: a Sand Mandala (AI hand tracking) and an Abyssal ASCII Ghost.",
      "Used TensorFlow.js BlazePose (33-body keypoints) with MoveNet fallback to map the body into glowing ASCII glyphs.",
      "All image processing runs locally in-browser at ~60 FPS with zero uploads for full privacy."
    ],
    tech: ["TensorFlow.js", "BlazePose", "MediaPipe", "Canvas 2D", "JavaScript"]
  },
  {
    title: "Canteen automation system",
    duration: "",
    highlights: [
      "Engineered an automated inventory control and billing system, reducing manual errors in canteen operations by 40%.",
      "Automates real-time stock updates, tracks daily sales, and speeds up monthly invoice generation tasks."
    ],
    tech: ["Python", "Relational Database", "UI Design", "Database management"]
  },
  {
    title: "Smart Rider Safety System using Arduino",
    duration: "",
    highlights: [
      "Designed an IoT rider safety device integrating accelerometer, GPS, and GSM modules using Arduino.",
      "Accurately detects structural accidents and broadcasts automated distress GPS coordinates to emergency contacts.",
      "Awarded 'Innovative Project' at the Tech Show for potential real-world road safety impact."
    ],
    tech: ["Arduino", "IoT Sensors", "GPS", "GSM Module", "Robotics"]
  },
  {
    title: "Night Patrolling Robot System Using Raspberry Pi",
    duration: "",
    highlights: [
      "Engineered an autonomous surveillance robot with live obstacle avoidance and continuous video streaming.",
      "Improved local surveillance coverage by 40% with over 90% success in threat alerts.",
      "Reduced physical security hours by 80% using Raspberry Pi and automated low-power sensor arrays."
    ],
    tech: ["Raspberry Pi", "Surveillance Protocols", "Computer Vision", "Robotics", "Sensors"]
  },
  {
    title: "Brain Disease classification along with age estimation from MRI",
    duration: "",
    highlights: [
      "Developed a deep learning CNN model to classify brain pathology and estimate patient age from MRI scans.",
      "Achieved 90%+ classification accuracy, significantly improving diagnostic consistency and treatment planning.",
      "Built a fully functional deployment pipeline in Python leveraging TensorFlow/Keras layers."
    ],
    tech: ["Python", "TensorFlow/Keras", "CNN (Deep Learning)", "Medical Imaging", "AI/ML"]
  },
  {
    title: "Ludo Game – Multi-Theme Android App",
    url: "https://github.com/yashwanth2510/Ludo-Game",
    duration: "",
    highlights: [
      "Developed a native Android Ludo game supporting multiple switchable themes.",
      "Implemented full game-board logic, dice mechanics and multi-player turn flow in Kotlin.",
      "Engineered a themed, polished UI deliverable on Android Studio with Gemini-powered app scaffolding."
    ],
    tech: ["Kotlin", "Android Studio", "Game Logic", "Theming", "Mobile UI"]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "The role of digital transformation for business sustainability",
    date: "01/2023",
    highlights: [
      "Presented at the International Conference on Digital Transformation for Business Sustainability.",
      "Highlighted the impact of digital technologies on sustainable business practices, raising operational efficiency and customer engagement.",
      "Identified critical challenges such as data security and resistance to change."
    ]
  }
];

export const TECHNICAL_SKILLS = [
  { name: "Power BI, DAX & Power Query", category: "Data & BI" },
  { name: "Microsoft Fabric & Semantic Models", category: "Data & BI" },
  { name: "Python (Pandas, XGBoost, LightGBM)", category: "Programming" },
  { name: "SQL (basic) & Data Modeling", category: "Programming" },
  { name: "Copilot Studio & Azure AI Foundry", category: "AI & Agents" },
  { name: "Microsoft 365 Copilot & Responsible AI", category: "AI & Agents" },
  { name: "Power Automate, Forms, SharePoint, Teams", category: "Automation" },
  { name: "Stakeholder Consulting & Enablement", category: "Consulting" }
];

export const KEY_ACHIEVEMENTS = [
  "Won second prize at Microsoft’s Build for the Planet Hackathon for SustainAI Copilot, a predictive agent concept combining occupancy signals and historical demand to recommend preparation quantities (prototype; waste savings not measured).",
  "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), valid Oct 2026–Oct 2027.",
  "Trained approximately 350 colleagues and designed a 24-session AI literacy curriculum covering responsible AI, prompting, Microsoft 365 Copilot and agent development.",
  "Vahani national merit scholarship recipient (one of 50 nationwide)."
];
