import { QUESTIONS } from "./content";

export interface BotMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

interface Intent {
  id: string;
  keywords: string[];
  phrases: string[];
  answer: string;
  more?: string;
  suggestions: string[];
}

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being", "do", "does", "did",
  "i", "you", "your", "me", "my", "we", "our", "it", "its", "about", "on", "in", "of", "for",
  "to", "with", "at", "from", "by", "and", "or", "how", "what", "which", "who", "when", "where",
  "can", "could", "would", "should", "tell", "give", "show", "have", "has", "had", "any", "some",
  "please", "that", "this", "there", "them", "their", "he", "his", "she", "her", "work", "worked"
]);

const GENERIC_TOKENS = new Set([
  "ai", "bi", "ml", "data", "microsoft", "power", "work", "role", "current", "now", "today",
  "project", "projects", "report", "reports", "analytics", "business", "intelligence", "agent",
  "agents", "automation", "training", "contact"
]);

const INTENTS: Intent[] = QUESTIONS.map((item, idx) => {
  const id = `q${idx}`;
  const baseKeywords = item.tags
    .flatMap((t) => t.split(/[\s-]+/))
    .filter((w) => w.length > 2 && !GENERIC_TOKENS.has(w));
  const aliasMap: Record<number, string[]> = {
    0: ["currently", "now", "today", "day job", "title", "manager", "cbre", "microsoft", "account"],
    1: ["agent", "agents", "orchestrate", "orchestrating", "parent", "specialized", "domain", "conversational", "nl", "natural", "language", "12"],
    2: ["askops", "employee", "faq", "knowledge", "booking", "service", "selfservice", "copilot"],
    3: ["sustainai", "hackathon", "prize", "second", "2nd", "food", "waste", "canteen", "planet", "prototype", "occupancy"],
    4: ["python", "forecast", "forecasting", "energy", "xgboost", "lightgbm", "15", "buildings", "pandas", "model", "actuals"],
    5: ["automation", "automate", "power", "platform", "forms", "teams", "outlook", "digest", "7", "workflow", "reusable"],
    6: ["handover", "handovers", "11", "dashboard", "dashboards", "dax", "traceability", "refresh", "governance", "documentation"],
    7: ["training", "trained", "adoption", "enablement", "350", "24", "curriculum", "literacy", "teach", "workshop", "responsible"],
    8: ["certification", "certified", "certificate", "dp600", "dp-600", "fabric", "education", "vit", "vellore", "gpa", "vahani", "scholarship", "degree", "btech"],
    9: ["projects", "project", "keymaster", "responsible", "academy", "sand", "signal", "robot", "mri", "ludo", "github", "live", "side"],
    10: ["contact", "email", "hire", "linkedin", "reach", "talk", "message", "phone", "resume", "cv"]
  };
  return {
    id,
    keywords: Array.from(new Set([...baseKeywords, ...(aliasMap[idx] || [])])),
    phrases: [],
    answer: item.a,
    suggestions: []
  };
});

const MORE: Record<number, string> = {
  0: "Day to day that means defining KPIs, cleaning data with Power Query, writing DAX, checking reconciliation and refresh behaviour, and making sure the AI layer sits on governed semantic models — not loose spreadsheets.",
  1: "The parent agent routes a business question to the right domain specialist, each backed by a governed semantic model and consistent KPI definitions. That's why answers come with context instead of just a number.",
  2: "The flow is: collect recurring employee questions → curate an approved knowledge base → design Copilot Studio conversations → connect service and booking paths → test the common journeys and refine weak responses.",
  3: "Important caveat: SustainAI Copilot was a prototype for the hackathon. It won second prize for the concept, but we didn't measure actual food-waste savings, so we don't claim any percentage.",
  4: "The model uses seasonal and building-level features on monthly historical utility data. Actuals and forecasts are deliberately kept as separate series so predictions can be checked against what was really consumed.",
  5: "Examples include Forms + Teams event-request notifications with separate delivery checks, a scheduled Outlook digest that turns relevant messages into structured updates, and reusable flows for extraction and reconciliation.",
  6: "Each handover documents source traceability, Power Query transformations, DAX measure logic and refresh steps — so the next owner isn't reverse-engineering someone else's work.",
  7: "The 24 sessions cover prompting, responsible AI, Microsoft 365 Copilot and agent thinking. The curriculum is reusable, so the enablement outlasts any single workshop.",
  8: "He also completed Pandas and Salesforce (PwC) training, presented a 2023 conference paper on digital transformation for business sustainability, and was one of 50 Vahani national merit scholars.",
  9: "Live links: KeyMaster (typing studio), Responsible AI Academy (8-module learning journey) and Sand & Signal (webcam art with local pose tracking). The rest range from a canteen billing system to an MRI CNN classifier.",
  10: "You can also use the contact form at the bottom of this page, or connect on LinkedIn and GitHub. Links are right there in the Contact section."
};

const SUGGESTIONS = [
  "What is the Enterprise BI Agent?",
  "Tell me about SustainAI",
  "What has been handed over?",
  "How do you use Python?",
  "What certifications do you have?",
  "Which side projects are live?",
  "How can I contact you?"
];

const FOLLOWUP_SUGGESTIONS: Record<number, string[]> = {
  0: ["What is the Enterprise BI Agent?", "How do you drive AI adoption?"],
  1: ["Tell me about AskOps", "What has been handed over?"],
  2: ["How can I contact you?", "What is the Enterprise BI Agent?"],
  3: ["How do you use Python?", "What certifications do you have?"],
  4: ["What has been handed over?", "What about automation?"],
  5: ["How do you drive AI adoption?", "What is the Enterprise BI Agent?"],
  6: ["What about automation?", "How do you use Python?"],
  7: ["What certifications do you have?", "How can I contact you?"],
  8: ["Which side projects are live?", "What do you do right now?"],
  9: ["Tell me about SustainAI", "How can I contact you?"],
  10: ["What do you do right now?", "Which side projects are live?"]
};

const ALIASES: Record<string, string> = {
  bi: "business intelligence",
  ai: "ai",
  ml: "machine learning",
  dp600: "dp-600",
  "dp 600": "dp-600",
  cbre: "cbre",
  ms: "microsoft",
  "m365": "microsoft 365",
  copilot: "copilot",
  "power bi": "power bi",
  "power automate": "power automate",
  fabric: "fabric",
  "data agent": "data agent",
  "data agents": "data agent",
  "12 agents": "12",
  "350": "350",
  "24 sessions": "24",
  "11 dashboards": "11",
  "15 buildings": "15"
};

const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, "'").trim();

const tokenize = (text: string) =>
  normalize(text)
    .replace(/[^a-z0-9+#\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .map((w) => w.replace(/^-+|-+$/g, ""));

export interface BotReply {
  text: string;
  suggestions: string[];
  topic: number | null;
}

export function getBotReply(rawQuery: string, lastTopic: number | null): BotReply {
  const q = normalize(rawQuery);
  const tokens = tokenize(q);
  const tokenSet = new Set(tokens);

  // Greetings & small talk
  if (/^(hi|hey|hello|yo|hiya|good (morning|afternoon|evening))[\s!.]*$/.test(q)) {
    return {
      text: "Hey! I'm Yashwanth's portfolio bot. I can walk you through his AI agents, Power BI & Fabric work, automations, Python forecasting, hackathon project, or background. What are you curious about?",
      suggestions: SUGGESTIONS.slice(0, 4),
      topic: lastTopic
    };
  }
  if (/^(thanks|thank you|cheers|appreciate it|nice|cool|awesome)[!\s.]*$/.test(q)) {
    return {
      text: "Glad it helped! Ask me anything else about the work — or head to the Contact section if you'd like to reach Yashwanth directly.",
      suggestions: ["What do you do right now?", "How can I contact you?"],
      topic: lastTopic
    };
  }
  if (/what can you (do|answer|ask)|help me|capabilities|who are you/.test(q)) {
    return {
      text: "I'm a small browser-based bot grounded entirely in this portfolio (no live connection to Yashwanth, no external AI API). Ask me about his Enterprise BI Agent, AskOps, SustainAI, Power Platform automations, Python forecasting, DP-600 certification, or how to get in touch.",
      suggestions: SUGGESTIONS.slice(0, 4),
      topic: lastTopic
    };
  }

  // Follow-up on previous topic
  const isFollowup =
    /^(tell me more|more|go on|elaborate|expand|why|how so|and then|what about that|more on that|details)[\s?!.]*$/.test(q) ||
    (tokenSet.has("more") && lastTopic !== null && tokens.length <= 4);
  if (isFollowup && lastTopic !== null && MORE[lastTopic]) {
    return {
      text: MORE[lastTopic],
      suggestions: FOLLOWUP_SUGGESTIONS[lastTopic],
      topic: lastTopic
    };
  }

  // Score every intent with word-boundary and phrase matching
  const scores = INTENTS.map((intent, idx) => {
    let score = 0;
    for (const kw of intent.keywords) {
      const k = normalize(kw);
      if (!k) continue;
      if (k.includes(" ") || k.includes("-")) {
        if (q.includes(k)) score += 4;
      } else if (tokenSet.has(k)) {
        score += 5;
      } else if (k.length >= 5) {
        for (const t of tokens) {
          if (t.length >= 5 && (t.startsWith(k.slice(0, 5)) || k.startsWith(t.slice(0, 5)))) {
            score += 1;
            break;
          }
        }
      }
    }
    for (const [alias, canonical] of Object.entries(ALIASES)) {
      const a = normalize(alias);
      if (intent.keywords.includes(canonical)) {
        if (a.includes(" ") ? q.includes(a) : tokenSet.has(a)) score += 4;
      }
    }
    return { idx, score };
  }).sort((a, b) => b.score - a.score);

  const primary = scores[0];
  if (!primary || primary.score < 3) {
    return {
      text: "I only know what's in Yashwanth's portfolio, so I'd rather say that than invent an answer. Try asking about his 12 Fabric data agents, AskOps, SustainAI, automations, DP-600, or how to contact him.",
      suggestions: SUGGESTIONS.slice(0, 4),
      topic: null
    };
  }

  // Combine a strong secondary topic when the question spans two areas
  const secondary = scores[1];
  let text = INTENTS[primary.idx].answer;
  if (secondary && secondary.score >= 5 && secondary.score >= primary.score * 0.65 && secondary.idx !== primary.idx) {
    text += "\n\nAlso, on that: " + INTENTS[secondary.idx].answer;
  }

  return {
    text,
    suggestions: FOLLOWUP_SUGGESTIONS[primary.idx] || SUGGESTIONS.slice(0, 3),
    topic: primary.idx
  };
}

export const INITIAL_SUGGESTIONS = SUGGESTIONS;
