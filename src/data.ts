import { Job, Education, Project, Certificate, Publication } from "./types";

export const JOBS: Job[] = [
  {
    role: "DI & BI Assistant Manager",
    company: "CBRE – Microsoft Account",
    duration: "11/2024 – Present",
    highlights: [
      "Own end-to-end BI delivery across enterprise IFM domains including finance, projects, work orders, transport, events, and operational KPIs.",
      "Translate stakeholder requirements into analytical datasets, ensuring correct grain, logic consistency, and KPI definitions.",
      "Design and maintain executive-level and operational dashboards supporting strategic and day-to-day decision-making.",
      "Built a centralized Dashboard Hub, consolidating multiple BI assets into a single access layer and significantly improving stakeholder adoption.",
      "Standardized and re-engineered data models and reporting structures for teams with low data maturity, improving accuracy, scalability, and performance.",
      "Perform data QA and reconciliation to ensure alignment with source-of-truth systems.",
      "Developed automated reporting workflows, reducing manual effort and improving refresh reliability.",
      "Implemented AI-driven narrative summaries and conversational chatbot insights embedded within dashboards to enhance business interpretation.",
      "Led data governance and data quality training sessions for operational teams, enabling sustainable analytics ownership."
    ]
  },
  {
    role: "Data Analyst & Visualization Specialist (Internship)",
    company: "Telasar Solutions",
    duration: "08/2021 – 11/2021",
    highlights: [
      "Built Power BI dashboards for complex real estate datasets, improving stakeholder insights and increasing project approval rates by 20%.",
      "Partnered with cross-functional teams to implement data validation and QA protocols, reducing data discrepancies by 20%.",
      "Re-architected reporting data flows, achieving a 75% reduction in data processing time and accelerating insight delivery."
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.Tech - Computer Science (Specialization in Robotics)",
    school: "Vellore Institute of Technology",
    duration: "07/2020 – 06/2024",
    details: "Major in Computer Science; Minors in Robotics",
    gpa: "Cumulative GPA: 8.6/10",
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
  { name: "Pandas" },
  { name: "CSS" },
  { name: "Bootstrap" },
  { name: "HTML" },
  { name: "Salesforce Training Conducted by PwC" }
];

export const PROJECTS: Project[] = [
  {
    title: "SustainAI Copilot (Microsoft Hackathon Winner)",
    duration: "", // Projects timeline visual removed
    highlights: [
      "Designed a predictive demand agent combining campus occupancy analytics and cafeteria telemetry to reduce food waste.",
      "Blends real-time headcount with historical order patterns (time, day, weather) to forecast cafeteria demand.",
      "Provides live preparation recommendations, optimizing inventory management and reducing overproduction."
    ],
    tech: ["AI Agents", "Predictive Demand", "Analytics Orchestration", "Real-time Optimization"]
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
    title: "KeyMaster – Typing Speed Test & Practice Studio",
    url: "https://github.com/yashwanth2510/keymaster-typing-speed",
    duration: "",
    highlights: [
      "Built a full typing-speed studio with Time, Words, Quotes, Code and AI Topic test modes with live WPM/accuracy tracking.",
      "Integrated AI-powered practice passages, weak-key drills and an AI typing coach via OpenRouter (Gemini fallback).",
      "Engineered a four-game typing arcade, real recorded mechanical-keyboard sound playback, daily streaks and a stats hub.",
      "Deployed a full-stack Express backend on Render plus a frontend-only GitHub Pages mirror."
    ],
    tech: ["React 19", "TypeScript", "Vite", "Express", "OpenRouter API", "Gemini API", "Web Audio", "Recharts"]
  },
  {
    title: "Python Learning Platform",
    url: "https://github.com/yashwanth2510/python-learning-platform",
    duration: "",
    highlights: [
      "Created a themed, gamified Python learning platform with 8 modules (Space, Jungle, Ocean, Crystal, Robot, Library, Toolbox, Wizard).",
      "Delivered theory lessons, Monaco-editor practice, quizzes, spaced-repetition flashcards, timed exams and rich resources.",
      "Implemented a full gamification stack (XP, levels, badges, streaks, leaderboards, certificates) with JWT auth.",
      "Architected a FastAPI backend with SQLAlchemy 2.0, Pydantic v2, Alembic migrations and a React 18 + Zustand frontend."
    ],
    tech: ["FastAPI", "Python", "SQLAlchemy", "React 18", "TypeScript", "Zustand", "Monaco Editor", "Tailwind CSS"]
  },
  {
    title: "Responsible AI Academy",
    url: "https://github.com/yashwanth2510/responsible-ai-academy",
    duration: "",
    highlights: [
      "Designed a gamified, constellation-style learning journey covering 8 Responsible AI modules from foundations to governance.",
      "Built interactive lessons, scored quizzes, a thematic progression system and dual Cosmic/Day visual themes.",
      "Composed a generative ambient study-music playlist via the Web Audio API with zero audio files and zero backend.",
      "Deployed to GitHub Pages with GitHub Actions CI/CD. Fully private, localStorage-only browser experience."
    ],
    tech: ["React 19", "Vite", "Web Audio API", "GitHub Actions", "CSS", "localStorage"]
  },
  {
    title: "Sand & Signal – Interactive Webcam Art",
    url: "https://github.com/yashwanth2510/sand-and-signal",
    duration: "",
    highlights: [
      "Built two camera-driven browser art installations: a Sand Mandala (AI hand tracking) and an Abyssal ASCII Ghost.",
      "Used TensorFlow.js BlazePose (33-body keypoints) with MoveNet fallback to map the body into glowing ASCII glyphs.",
      "All image processing runs locally in-browser at ~60 FPS with zero uploads for full privacy.",
      "Shipped as a single self-contained, build-free HTML file deployable to GitHub Pages."
    ],
    tech: ["TensorFlow.js", "BlazePose", "MediaPipe", "Canvas 2D", "JavaScript", "GitHub Pages"]
  },
  {
    title: "Microsoft Kids Academy",
    url: "https://github.com/yashwanth2510/kids-microsoft-academy",
    duration: "",
    highlights: [
      "Created a fun, age-appropriate learning academy introducing Word, Excel, PowerPoint, Teams, OneDrive, Outlook, Copilot, VS Code and Windows.",
      "Built modular kid-friendly lessons (kids-word-academy, kids-windows-academy) with progress-friendly navigation.",
      "Designed gamified, colorful UI to make Microsoft tools approachable for young explorers."
    ],
    tech: ["HTML", "CSS", "JavaScript", "EdTech", "Child-friendly UI"]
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
  },
  {
    title: "AI-Driven Narratives & Conversational Dashboard Chatbots",
    duration: "",
    highlights: [
      "Implemented AI-driven narrative summaries and conversational chatbot insights embedded within BI dashboards to enhance business interpretation (CBRE – Microsoft Account).",
      "Enables users to chat directly with the dashboards by asking questions and receiving contextual answers and generated insights drawn from the underlying data.",
      "Reduces the effort needed to interpret complex operational KPIs by translating them into plain, natural-language explanations.",
      "Complements the predictive-demand AI agent concept behind SustainAI Copilot (Microsoft Build-for-the-Planet Hackathon runner-up entry)."
    ],
    tech: ["AI-Driven Narratives", "Conversational Chatbots", "Dashboard Insights", "Natural Language", "BI"]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "The role of digital transformation for business sustainability",
    date: "01/2023",
    highlights: [
      "The research paper was presented at the International Conference on Digital Transformation for Business Sustainability.",
      "Highlighted the impact of digital technologies on sustainable business practices, raising operational efficiency and customer engagement.",
      "Identified critical challenges such as data security and resistance to change."
    ]
  }
];

export const TECHNICAL_SKILLS = [
  { name: "Data Visualization (Power BI, Tableau)", category: "Data Science" },
  { name: "Python, R, and Advanced Query Modeling", category: "Programming" },
  { name: "Artificial Intelligence and Machine Learning", category: "AI & ML" },
  { name: "Robotics", category: "Hardware & Automation" },
  { name: "UI/UX Design", category: "Product Design" }
];

export const KEY_ACHIEVEMENTS = [
  "Won Second Prize in the Build for the Planet Hackathon (conducted by Microsoft for Microsoft & business partner employees). Conceived and designed SustainAI Copilot, an intelligent predictive agent integrating active campus check-in occupancy analytics with historical cafeteria dining and overproduction patterns to optimize real-time food manufacturing volumes, significantly reducing food waste.",
  "One of the 50 recipients of the Vahani scholarship based on the meritorious academic track record."
];
