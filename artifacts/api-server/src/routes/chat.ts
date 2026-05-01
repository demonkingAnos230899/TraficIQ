import { Router } from "express";
import { ChatQueryBody } from "@workspace/api-zod";
import { getLawsForJurisdiction } from "../data/traffic-data.js";

const router = Router();

type TrafficLaw = {
  id: string;
  category: string;
  title: string;
  description: string;
  section: string;
  severity: "minor" | "moderate" | "serious";
  minFine: number;
  maxFine: number;
  currency: string;
  pointsDeducted?: number;
  imprisonmentMonths?: number;
  source: string;
  layerType: "national" | "state" | "local";
};

function detectIntent(message: string): {
  keywords: string[];
  violationType?: string;
  jurisdiction?: { country?: string; state?: string; city?: string };
} {
  const lower = message.toLowerCase();
  const keywords: string[] = [];
  let violationType: string | undefined;
  let country: string | undefined;
  let state: string | undefined;
  let city: string | undefined;

  if (lower.includes("speed") || lower.includes("fast") || lower.includes("limit")) {
    keywords.push("Speed");
    violationType = "Speeding";
  }
  if (lower.includes("helmet")) {
    keywords.push("Helmet");
    violationType = "No Helmet";
  }
  if (lower.includes("seatbelt") || lower.includes("seat belt")) {
    keywords.push("Safety");
    violationType = "No Seatbelt";
  }
  if (lower.includes("drunk") || lower.includes("alcohol") || lower.includes("dui") || lower.includes("drink")) {
    keywords.push("Drunk Driving");
    violationType = "Drunk Driving";
  }
  if (lower.includes("red light") || lower.includes("signal")) {
    keywords.push("Traffic Signals");
    violationType = "Red Light";
  }
  if (lower.includes("phone") || lower.includes("mobile") || lower.includes("call")) {
    keywords.push("Mobile Phone");
    violationType = "Mobile Phone";
  }
  if (lower.includes("license") || lower.includes("licence")) {
    keywords.push("Documentation");
    violationType = "No License";
  }
  if (lower.includes("insurance")) {
    keywords.push("Documentation");
    violationType = "No Insurance";
  }
  if (lower.includes("park")) {
    keywords.push("Parking");
    violationType = "Illegal Parking";
  }
  if (lower.includes("wrong side") || lower.includes("wrong lane") || lower.includes("overtake")) {
    keywords.push("Lane Discipline");
    violationType = "Wrong Side";
  }
  if (lower.includes("compound") || lower.includes("impound") || lower.includes("seize")) {
    keywords.push("Compounding");
    violationType = "Compounding";
  }
  if (lower.includes("overload") || lower.includes("passenger")) {
    keywords.push("Overloading");
    violationType = "Overloading";
  }

  if (lower.includes("mumbai") || lower.includes("bombay")) {
    city = "Mumbai";
    state = "Maharashtra";
    country = "India";
  } else if (lower.includes("delhi") || lower.includes("new delhi")) {
    city = "Delhi";
    state = "Delhi";
    country = "India";
  } else if (lower.includes("bangalore") || lower.includes("bengaluru")) {
    city = "Bengaluru";
    state = "Karnataka";
    country = "India";
  } else if (lower.includes("gujarat")) {
    state = "Gujarat";
    country = "India";
  } else if (lower.includes("maharashtra")) {
    state = "Maharashtra";
    country = "India";
  } else if (lower.includes("india") || lower.includes("indian")) {
    country = "India";
  } else if (lower.includes("uae") || lower.includes("dubai") || lower.includes("abu dhabi")) {
    country = "UAE";
    if (lower.includes("dubai")) city = "Dubai";
    if (lower.includes("abu dhabi")) city = "Abu Dhabi";
  } else if (lower.includes("uk") || lower.includes("england") || lower.includes("britain")) {
    country = "UK";
  } else if (lower.includes("usa") || lower.includes("america") || lower.includes("california") || lower.includes("new york")) {
    country = "USA";
  }

  return {
    keywords,
    violationType,
    jurisdiction: { country, state, city },
  };
}

function buildResponse(
  message: string,
  countryCode: string,
  stateCode?: string,
  _cityCode?: string
): {
  reply: string;
  sources: Array<{ section: string; title: string }>;
  relatedLaws: TrafficLaw[];
  suggestedQuestions: string[];
} {
  const intent = detectIntent(message);
  const laws = getLawsForJurisdiction(countryCode, stateCode);
  const relatedLaws: TrafficLaw[] = [];
  const sources: Array<{ section: string; title: string }> = [];

  if (intent.keywords.length > 0) {
    for (const keyword of intent.keywords) {
      const matched = laws.filter(
        (l) => l.category.toLowerCase().includes(keyword.toLowerCase())
      );
      relatedLaws.push(...matched.slice(0, 2));
    }
  }

  const dedupedLaws = relatedLaws.filter(
    (v, i, a) => a.findIndex((t) => t.id === v.id) === i
  ).slice(0, 3);

  for (const law of dedupedLaws) {
    sources.push({ section: law.section, title: law.title });
  }

  let reply = "";

  const cityLabel = intent.jurisdiction?.city ?? (stateCode ? stateCode : countryCode);

  if (dedupedLaws.length > 0) {
    const law = dedupedLaws[0];
    const fineText =
      law.minFine === law.maxFine
        ? `${law.currency} ${law.minFine.toLocaleString()}`
        : `${law.currency} ${law.minFine.toLocaleString()} to ${law.maxFine.toLocaleString()}`;

    reply = `Based on ${law.source}, here's what you need to know about ${law.title} in ${cityLabel}:\n\n`;
    reply += `Fine: ${fineText}`;
    if (law.pointsDeducted && law.pointsDeducted > 0) {
      reply += ` | Points deducted: ${law.pointsDeducted}`;
    }
    if (law.imprisonmentMonths && law.imprisonmentMonths > 0) {
      reply += ` | Imprisonment: up to ${law.imprisonmentMonths} month(s)`;
    }
    reply += `\n\nLegal reference: ${law.section}\n\n`;
    reply += law.description;

    if (dedupedLaws.length > 1) {
      reply += "\n\nThere are also related rules:\n";
      for (const l of dedupedLaws.slice(1)) {
        reply += `- ${l.title} (${l.section}): ${l.currency} ${l.minFine.toLocaleString()}–${l.maxFine.toLocaleString()}\n`;
      }
    }
  } else {
    reply = `I can help you with traffic laws in ${cityLabel}. Please ask about specific violations like speeding, helmet rules, drunk driving, red light violations, or other traffic offenses. You can also specify a city or state for local rules.`;
  }

  const suggested = [
    "What is the fine for drunk driving in India?",
    "Can police compound my vehicle in Gujarat?",
    "What documents should I carry while driving?",
    "What are the speed limits in Mumbai?",
    "How do I pay a traffic challan online?",
    "What happens if I drive without a helmet?",
  ].filter((q) => !message.toLowerCase().includes(q.toLowerCase().slice(0, 20))).slice(0, 3);

  return {
    reply,
    sources,
    relatedLaws: dedupedLaws,
    suggestedQuestions: suggested,
  };
}

router.post("/chat", (req, res) => {
  const parsed = ChatQueryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
    return;
  }

  const { message, jurisdictionContext } = parsed.data;
  const countryCode = jurisdictionContext?.countryCode ?? "IN";
  const stateCode = jurisdictionContext?.stateCode;
  const cityCode = jurisdictionContext?.cityCode;

  const result = buildResponse(message, countryCode, stateCode, cityCode);
  res.json(result);
});

export default router;
