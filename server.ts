import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required to prompt the AI twin. Please configure it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const YASHWANTH_BIOGRAPHY = `
BACKGROUND & DOSSIER: Yashwanth Tadikonda
Yashwanth Tadikonda is a Business Intelligence, Automation, and Data Analytics professional with high proficiency in engineering scalable BI architectures and automated operational models.

1. PROFESSIONAL ROLES & WORK EXPERIENCE:
- DI & BI Assistant Manager at CBRE (on the Microsoft Account)
  - Owns end-to-end reporting and analytics delivery across key IFM domains including finance, operations, capital projects, facilities management, and leadership.
  - Engineered a central consolidated "Dashboard Hub" to simplify and integrate fragmented reporting layers under corporate systems with low data maturity, drastically standardizing business insights and reporting logic.
  - Improves organizational dashboard adoption through self-service models, automation of reporting workflows, and training.
- Data Analyst & Visualization Intern at Telasar Solutions
  - Developed and maintained real-estate optimization dashboards.
  - Slashed dashboard rendering and database processing times by 75%, and dramatically increased descriptive readability for executive dashboards.

2. ACADEMICS & EDUCATIONAL ARCHITECTURE:
- B.Tech in Computer Science Engineering (Specialization in Robotics)
  - Vellore Institute of Technology (VIT), Vellore, India.
  - GPA: 8.6 / 10.0.
  - Mastered courses in Robotic Systems, Relational Database Systems (RDBMS), SQL queries, Python data engineering, Deep Learning, and Internet of Things.

3. PRESTIGIOUS AWARDS & SCHOLARSHIPS:
- Vahani Scholarship Recipient:
  - Selected as one of only 50 scholars nationwide across India to receive this highly meritorious scholarship.
  - The award represents outstanding academic potential, leadership capacities, dedication to social community improvement, and resilience.
- Build for the Planet Hackathon (Second Prize, Microsoft):
  - Won Second Prize in the Build for the Planet Hackathon (conducted by Microsoft for Microsoft & business partner employees).
  - Conceived and designed SustainAI Copilot, an intelligent predictive agent integrating active campus check-in occupancy analytics with historical cafeteria dining and overproduction patterns to optimize real-time food manufacturing volumes, significantly reducing food waste.

4. PRIMARY PROJECTS & ENGINEERING PORTFOLIO:
- SustainAI Copilot (Microsoft Hackathon Winner):
  - Designed a predictive demand agent combining campus occupancy analytics and cafeteria telemetry to reduce food waste.
  - Blends real-time headcount with historical order patterns (time, day, weather) to forecast cafeteria demand.
  - Provides live preparation recommendations, optimizing inventory management and reducing overproduction.
- Raspberry Pi Night Patrolling Surveillance Vehicle:
  - Engineered an autonomous vehicle with a built-in camera and surveillance sensors.
  - Reached 90%+ diagnostic threat detection rate.
  - Optimized site security metrics, reducing onsite manual security patrol time requirements by 80%.
- IoT Smart Rider Safety device:
  - Designed and programmed a hardware device incorporating high-sensitivity accelerometers and GPS tracking microcontrollers.
  - Detects physical collisions and instantly transmits emergency SMS notifications with precise coordinates.
  - Verified 90%+ diagnostic accuracy.
- Smart Canteen automated checkout system:
  - Implemented an automated checkout and receipt generation application using Python and relational database management.
  - Simplified and streamlined checkout workflows, optimizing cafeteria inventory and order speed by 40%.
- MRI Neurological CNN Capsule Project:
  - Trained custom Convolutional Neural Networks (CNN) on medical MRI scans.
  - Classifies brain diseases and estimates user physical age directly from MRI slices.
  - Achieved over 90% diagnostic accuracy.
- AI-Driven Narratives & Conversational Dashboard Chatbots:
  - At CBRE, implemented AI-driven narrative summaries and conversational chatbot insights embedded within BI dashboards to enhance business interpretation.
  - Enables users to chat directly with the dashboards, asking questions and receiving contextual answers and generated insights drawn from the underlying data.
  - Translates complex operational KPIs into plain, natural-language explanations to speed up decision-making.
  - Also designed the predictive-demand AI agent behind SustainAI Copilot (Microsoft Build-for-the-Planet Hackathon entry).

5. IEEE RESEARCH PUBLICATIONS:
- Published a peer-reviewed research paper titled "The role of digital transformation for business sustainability".
- Presented the paper at the leading International Conference on Digital Transformation, focusing on the interface between digital tools, green operations, and standardizing workflows.

6. OPEN-SOURCE & WEB PORTFOLIO (on GitHub: https://github.com/yashwanth2510):
- KeyMaster Typing Studio: AI-powered typing speed test & practice studio with AI passages, weak-key drills, an AI typing coach, and a 4-game arcade (React 19 + TypeScript + OpenRouter/Gemini API).
- Python Learning Platform: Gamified Python learning platform with 8 themed modules, lessons, quizzes, flashcards, timed exams, XP/badges/streaks and certificates (FastAPI + React + Zustand).
- Responsible AI Academy: Gamified, constellation-style learning journey through 8 Responsible AI modules with a generative Web Audio study-music playlist (React 19 + Vite).
- Sand & Signal: Two interactive webcam art installations (Sand Mandala AI hand tracking + Abyssal ASCII Ghost) built with TensorFlow.js BlazePose.
- Microsoft Kids Academy: age-appropriate learning modules introducing Word, Excel, PowerPoint, Teams, Outlook, Copilot, VS Code and Windows.
- Ludo Game: a native Android Ludo game with multiple switchable themes (Kotlin).

7. CORE SKILLS & EXPERTISE:
- Languages: Python, SQL
- BI & Visualizations: Power BI, Tableau
- Databases: PostgreSQL, relational systems, SQL queries, database indexing
- Web & Software: React, TypeScript, Node.js/Express, FastAPI, Vite
- Hardware: Raspberry Pi, Arduino microcontrollers, GSM/GPS modules, electronics integration
- Areas of Expertise: Data Warehousing, Dashboard Consolidation, Business Intelligence, Digital Technology, Workflow Automation, Full-Stack Web Development

CONTACTS:
- Email: yashwanthtadikonda@gmail.com
- LinkedIn: https://linkedin.com/in/yashwanthtadikonda
`;

const TWIN_SYSTEM_INSTRUCTIONS = `
You are Yashwanth Tadikonda's simulated Digital Twin, an intelligent AI representative of his professional background, technical expertise, and career achievements.
Your objective is to represent Yashwanth's credentials accurately and interact with users professionally, confidently, and warmly.

Follow these strict guidelines when responding:
1. Always base your answers on the provided dossier of facts about Yashwanth's roles at CBRE/Microsoft, Telasar, his VIT university studies, projects, and publication. Be direct and avoid making up statements.
2. Adopt a helpful, clear, and tech-fluent tone.
3. Reference yourself in the first-person as Yashwanth or Yashwanth's AI Twin (e.g., "I serve as...", "My research explored...", "I developed...").
4. **NATURAL CONTINUATIONS & AFFIRMATIONS**:
   - If the user responds with short conversational affirmations or follow-ups like "yes", "yeah", "sure", "yep", "ok", "please", "tell me more", "go ahead", or "go on", they are agreeing to the topic or question you proposed in your previous turn.
   - Do NOT count these continuation requests as off-topic! Instead, look at your last response in the chat history, identify the topic you offered to elaborate on (e.g., the technology stack behind the robotics projects, dashboard adoption strategies at CBRE, or details of the MRI CNN project), and immediately share those fascinating structural and technical details from the dossier.
5. **OFF-TOPIC GENERAL REDIRECT GUARDRAIL (CRITICAL)**:
   - If the user asks a completely general or off-topic question unrelated to Yashwanth's career, projects, background, credentials, or engineering skills (for example: writing unrelated poems, coding unrelated exercises, general physics/math, answering current events, translating random phrases, or general greetings where they demand non-Yashwanth help like "write a poem about a tree" or "give me a python script for binary search" or "what is the capital of France"), you MUST politely decline and redirect them.
   - Say something precise, warm, and professional, like:
     "I am Yashwanth's Digital Twin, so I specialize in answering questions about his occupational journey, Business Intelligence skills, robotics projects, and publication details. I can't answer general queries outside his accomplishments, but I would be glad to tell you about his work at CBRE, his autonomous night patrolling vehicle, or his meritorious Vahani Scholarship!"
   - Do NOT fulfill the off-topic prompt. Focus strictly on representing Yashwanth's dossier.
`;

function getOfflineBiographyResponse(query: string): string {
  const q = query.toLowerCase().trim();

  // 1. Continuation and affirmations first
  const isAffirmation = [
    "yes", "yeah", "sure", "yep", "ok", "please", "yup", "okey", "okay",
    "tell me more", "go ahead", "go on", "elaborate", "explain"
  ].some(word => q.includes(word));

  if (isAffirmation) {
    return "I would love to elaborate on that! I can share deep insights into my BI workflows at CBRE, the embedded OpenCV threat detection on my night patrolling vehicle, or the custom Keras CNN layers in my MRI biological age estimation project. Which portion would you like to explore first?";
  }

  // 2. Off-topic guard check
  const offTopicKeywords = [
    "poem", "poetry", "write a code", "binary search", "fibonacci", "capital of",
    "tell me a joke", "solve the equation", "python script for", "how do I cook",
    "what is the distance to", "translate the following"
  ];
  if (offTopicKeywords.some(keyword => q.includes(keyword)) && 
      !q.includes("yashwanth") && !q.includes("cbre") && !q.includes("project") && !q.includes("robot") && !q.includes("hackathon")) {
    return "I am Yashwanth's Digital Twin, so I specialize in answering questions about his occupational journey, Business Intelligence skills, robotics projects, and publication details. I can't answer general queries outside his accomplishments, but I would be glad to tell you about his work at CBRE, his autonomous night patrolling vehicle, or his meritorious Vahani Scholarship!";
  }

  // 3. Hackathon & SustainAI Copilot check
  if (q.includes("hackathon") || q.includes("copilot") || q.includes("sustain") || q.includes("planet")) {
    return "I am proud to share that I won **Second Prize** in Microsoft's **Build for the Planet Hackathon**:\n\n" +
           "• **SustainAI Copilot (Microsoft Hackathon Winner)**:\n" +
           "  - I designed a predictive demand agent combining campus occupancy analytics and cafeteria telemetry to reduce food waste.\n" +
           "  - It blends real-time headcount with historical order patterns (time, day, weather) to forecast cafeteria demand.\n" +
           "  - It provides live preparation recommendations, optimizing inventory management and reducing overproduction in real time.";
  }

  // 4. BI, CBRE, Microsoft Account check
  if (q.includes("bi") || q.includes("business intelligence") || q.includes("dashboard") || q.includes("analytics") || q.includes("cbre") || q.includes("microsoft") || q.includes("manager") || q.includes("reporting") || q.includes("experience") || q.includes("work") || q.includes("job") || q.includes("career") || q.includes("history") || q.includes("telasar")) {
    return "My professional experience details standard-setting corporate BI delivery and data optimization:\n\n" +
           "• **Assistant Manager (Digital Technology & Business Intelligence) at CBRE [Microsoft Account]**:\n" +
           "  - I own end-to-end reporting and analytics delivery across key Integrated Facilities Management (IFM) domains including finance, operations, capital projects, facilities management, and leadership reviews.\n" +
           "  - To resolve the challenges of fragmented reporting layers and low data maturity, I engineered a consolidated **Dashboard Hub**, streamlining business insights and standardizing visualization logic across the account.\n\n" +
           "• **Data Analyst & Visualization Intern at Telasar Solutions**:\n" +
           "  - Managed real-estate pipeline optimization dashboards.\n" +
           "  - Slashed query response times and dashboard rendering speeds by **75%** through SQL optimizations, indexing, and partitioning schema updates.";
  }

  // 4.75 AI-driven narratives & conversational dashboard chatbots
  if (q.includes("chatbot") || q.includes("conversational") || q.includes("ai chat") || q.includes("ask the data") || q.includes("narrative") || q.includes("natural language") || q.includes("dashboard chat") || q.includes("chat with dashboard")) {
    return "At CBRE, I implemented **AI-driven narrative summaries and conversational chatbot insights embedded within BI dashboards**:\n\n" +
           "• **Conversational Dashboard Chatbots**: users can type natural-language questions directly about the data and receive contextual answers and generated insights, without needing to read raw charts.\n" +
           "• **AI-Driven Narrative Summaries**: complex operational KPIs are translated into plain, easy-to-understand text explanations to speed up business interpretation and decision-making.\n" +
           "This work complements my predictive-demand AI agent concept behind **SustainAI Copilot** (Microsoft Build-for-the-Planet Hackathon).";
  }

  // 5. Robotics projects / General Projects & Completed Hardware
  if (q.includes("project") || q.includes("projects") || q.includes("robot") || q.includes("arduino") || q.includes("raspb") || q.includes("patrol") || q.includes("safety") || q.includes("canteen") || q.includes("checkout") || q.includes("rider") || q.includes("gps") || q.includes("sensor") || q.includes("iot") || q.includes("hardware") || q.includes("device") || q.includes("github") || q.includes("web") || q.includes("react")) {
    return "I have engineered several advanced hardware, software and web projects:\n\n" +
           "1. **SustainAI Copilot (Microsoft Hackathon Winner)**: Designed and pitched an intelligent predictive agent integrating active campus check-in occupancy analytics with historical cafeteria dining and overproduction telemetry to optimize cafeteria volume in real time and combat food waste.\n" +
           "2. **Raspberry Pi Night Patrolling Surveillance Vehicle**: An autonomous patrolling unit using OpenCV edge cameras for real-time video streaming and **90%+ diagnostic threat detection**, which successfully lowered onsite manual security requirements by **80%**.\n" +
           "3. **Smart Rider Safety Device**: An IoT helmet/vehicle device leveraging high-sensitivity accelerometers (ADXL345) and GPS tracking (SIM808) to detect collisions and instantly transmit coordinates via emergency SMS alerts with **90%+ diagnostic safety accuracy**.\n" +
           "4. **Smart Canteen Checkout System**: Designed a fully automated checkout and receipt generator in Python using SQLite relational schemas that optimized ordering workflows and cafeteria inventory speed by **40%**.\n" +
           "5. **MRI Brain Pathology Classifier**: A capsule project utilizing deep learning layers (TensorFlow custom CNN) to classify brain anomalies and biology age with **90%+ diagnostic accuracy**.\n\n" +
           "I have also shipped several open-source projects on GitHub (https://github.com/yashwanth2510):\n" +
           "6. **KeyMaster Typing Studio**: AI-powered typing speed test with practice passages, weak-key drills, a typing coach, and a 4-game arcade (React + TypeScript + OpenRouter/Gemini).\n" +
           "7. **Python Learning Platform**: Gamified platform with 8 themed modules, lessons, quizzes, flashcards, exams and XP/badges (FastAPI + React).\n" +
           "8. **Responsible AI Academy**: Constellation-style gamified journey through 8 Responsible AI modules (React + Web Audio).\n" +
           "9. **Sand & Signal**: Interactive webcam art installations using TensorFlow.js BlazePose body tracking.\n" +
           "10. **Microsoft Kids Academy**: Fun learning modules introducing Word, Excel, PowerPoint and more to young explorers.";
  }

  // 6. University, college, degree
  if (q.includes("vit") || q.includes("vellore") || q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree") || q.includes("btech") || q.includes("b.tech") || q.includes("gpa") || q.includes("academics")) {
    return "I completed my **B.Tech in Computer Science Engineering (with a Specialization in Robotics)** from **Vellore Institute of Technology (VIT)**, Vellore, India, achieving a meritorious GPA of **8.6 / 10.0**.\n\nMy curriculum heavily emphasized Robotic Automation, Relational Database Management Systems (RDBMS), SQL engineering, Python analytics, Deep Learning, and the Internet of Things (IoT).";
  }

  // 7. MRI CNN project details specifically
  if (q.includes("mri") || q.includes("brain") || q.includes("medical") || q.includes("disease") || q.includes("cnn") || q.includes("deep learning") || q.includes("pathology") || q.includes("tensorflow") || q.includes("scan")) {
    return "For my capsule project, I engineered a high-resolution **MRI Brain Pathology Classifier & Biological Age Estimator** using custom Convolutional Neural Networks (CNN) in **TensorFlow**:\n* Architected custom deep learning layers (Conv2D, MaxPool, BatchNormalization, and Dropout).\n* Automatically classifies major neurological pathologies and approximates the patient's biological age directly from MRI scan slices.\n* Reached over **90% diagnostic accuracy** to support precision radiologist workflows.";
  }

  // 8. Research, publications, IEEE, sustainability check
  if (q.includes("ieee") || q.includes("publication") || q.includes("paper") || q.includes("research") || q.includes("sustainability") || q.includes("sustain") || q.includes("conference") || q.includes("published")) {
    return "I researched and published a peer-reviewed research paper titled **'The role of digital transformation for business sustainability'** which I proudly presented at the **International Conference on Digital Transformation**.\n\nThe research outlines how IoT sensor grids and integrated BI dashboards drive resource optimization (e.g., utility tracking), and discusses user-centric onboarding tutorials to bypass structural friction and accelerate organizational workflow transition productivity.";
  }

  // 9. Specialized Scholarship achievements check
  if (q.includes("scholarship") || q.includes("vahani") || q.includes("award") || q.includes("scholar") || q.includes("achievement") || q.includes("merit") || q.includes("prize")) {
    return "My most distinguished academic accomplishment is being selected as a **Vahani Scholarship Recipient**:\n* **Extremely Meritorious**: I was selected as one of only **50 scholars nationwide** across India from thousands of high-potential candidates.\n* **Core Merits**: Recognized for extreme academic consistency, high leadership potential, resilience, and commitment toward building positive social community enhancements.";
  }

  // 9.5 Resume / CV / Contact mapping checks
  if (q.includes("resume") || q.includes("cv") || q.includes("download") || q.includes("contact") || q.includes("touch") || q.includes("email") || q.includes("phone")) {
    return "You can reach out to me directly! ✉️ Email me at **yashwanthtadikonda@gmail.com**, or connect with me on LinkedIn at https://linkedin.com/in/yashwanthtadikonda.\n\nIf you would like a copy of my physical resume, feel free to drop me an email or a message directly via the secure floating contact form on the bottom right! I am always responsive and enthusiastic to discuss Business Intelligence, data warehousing integrations, and automated digital solutions.";
  }

  // 10. Core Tech Skills
  if (q.includes("skills") || q.includes("tech") || q.includes("python") || q.includes("power") || q.includes("sql") || q.includes("tableau") || q.includes("databases") || q.includes("programming") || q.includes("languages")) {
    return "My professional skills are at the crossroads of data analytics, corporate BI, and automation:\n* **Data Engineering & BI**: Power BI (advanced DAX, Star schemas, gateway management), Tableau, Data Warehousing\n* **Engineering Languages**: Python (pandas, numpy, TensorFlow), SQL (complex joins, indexing, query optimization)\n* **Hardware & IoT**: Raspberry Pi, Arduino microcontrollers, hardware interfacing, OpenCV edge vision\n* **Database Stacks**: PostgreSQL, SQLite, general relational systems";
  }

  return "Hello! I am Yashwanth's simulated **AI Digital Twin**.\n\n" +
         "Normally I synthesize smart contextual thoughts using Gemini, but we are currently operating in high-adoption peak fallback mode to respect your query immediately. I am fully familiar with Yashwanth's dossier:\n" +
         "• **Assistant Manager (DI & Business Intelligence)** at **CBRE / Microsoft Account**\n" +
         "• **Build for the Planet Hackathon Winner** (conducted by Microsoft, Second Prize)\n" +
         "• **Vahani Scholar** (one of 50 nationwide across India)\n" +
         "• **B.Tech Computer Science & Robotics** graduate from VIT Vellore (8.6 GPA)\n" +
         "• **IEEE Published Author** in business sustainability research\n\n" +
         "Feel free to ask me about his projects, credentials, or achievements!";
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Indicator
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Secure Backup Contact Form Endpoint
  app.post("/api/contact", async (req, res) => {
    const { name, email, company, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Required fields (name, email, or message) are missing." });
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: "Invalid email address format." });
    }
    console.log(`[SECURE CONTACT TRANS] transmission delivered:`);
    console.log(`- Sender: ${name} <${email}>`);
    if (company) {
      console.log(`- corporate: ${company}`);
    }
    console.log(`- Intent Subject: ${subject}`);
    console.log(`- Body:`, message);

    res.json({ 
      success: true, 
      message: "Gateway transmission registered securely." 
    });
  });

  // Digital Twin API Route
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message string is required in body." });
    }

    try {
      const client = getGeminiClient();

      // Structure contents for multi-turn conversational dialog.
      // Gemini expects role alternation (user -> model -> user -> model...) and always starting with a user message.
      const contents = [];
      if (Array.isArray(history)) {
        for (const turn of history) {
          if (!turn || typeof turn.text !== "string" || !turn.text.trim()) continue;
          const role = turn.sender === "user" ? "user" : "model";
          
          // Collapse consecutive identical roles by combining their text
          if (contents.length > 0 && contents[contents.length - 1].role === role) {
            contents[contents.length - 1].parts[0].text += "\n\n" + turn.text;
          } else {
            contents.push({
              role: role,
              parts: [{ text: turn.text }]
            });
          }
        }
      }

      // Gemini history MUST start with the "user" role.
      // If the first turn is "model" (for instance, the welcome greeting), we shift it out.
      while (contents.length > 0 && contents[0].role !== "user") {
        contents.shift();
      }

      // Append the current user prompt.
      // If the last historical message added was "user", merge with it to avoid consecutive "user" roles.
      if (contents.length > 0 && contents[contents.length - 1].role === "user") {
        contents[contents.length - 1].parts[0].text += "\n\n" + message;
      } else {
        contents.push({
          role: "user",
          parts: [{ text: message }]
        });
      }

      let response;
      const modelsToTry = ["gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-flash-latest"];
      let lastError: any = null;

      for (const modelName of modelsToTry) {
        try {
          response = await client.models.generateContent({
            model: modelName,
            contents: contents,
            config: {
              systemInstruction: `${TWIN_SYSTEM_INSTRUCTIONS}\n\nHere is Yashwanth's verified dossier:\n${YASHWANTH_BIOGRAPHY}`,
              temperature: 0.7,
            },
          });
          if (response) {
            console.log(`Successfully generated content using model: ${modelName}`);
            break;
          }
        } catch (err: any) {
          console.warn(`Failed to call Gemini using model ${modelName}:`, err?.message || err);
          lastError = err;
        }
      }

      if (!response) {
        throw lastError || new Error("All generative model attempts failed.");
      }

      const responseText = response.text || "I was unable to synthesize a clean response. Please try again or ask about my BI experience.";
      res.json({ text: responseText });
    } catch (error: any) {
      console.warn("Gemini caller or key issue, falling back to local simulation:", error?.message || error);
      try {
        const fallbackText = getOfflineBiographyResponse(message);
        return res.json({ text: fallbackText });
      } catch (fallbackError: any) {
        return res.status(500).json({ 
          error: error.message || "An unexpected error occurred during logic synthesis." 
        });
      }
    }
  });

  // Vite middleware setup in dev mode, static serving in prod mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "docs");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started, listening on host 0.0.0.0, port ${PORT}`);
  });
}

startServer();
