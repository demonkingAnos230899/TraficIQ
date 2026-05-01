import { Router } from "express";
import {
  GetLawsQueryParams,
  SimplifyLawParams,
  GetLawSummaryQueryParams,
} from "@workspace/api-zod";
import { getLawsForJurisdiction, LAWS_DB } from "../data/traffic-data.js";

const router = Router();

router.get("/laws", (req, res) => {
  const parsed = GetLawsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "countryCode is required" });
    return;
  }
  const { countryCode, stateCode, cityCode, category } = parsed.data;

  const laws = getLawsForJurisdiction(countryCode, stateCode, cityCode, category);

  const countryNames: Record<string, string> = {
    IN: "India", UAE: "United Arab Emirates", US: "United States", UK: "United Kingdom",
  };
  const actNames: Record<string, string> = {
    IN: "Motor Vehicles (Amendment) Act 2019",
    UAE: "Federal Traffic Law No. 21 of 1995 (amended)",
    US: "Uniform Vehicle Code + State Motor Vehicle Laws",
    UK: "Road Traffic Act 1988 (as amended)",
  };

  res.json({
    laws,
    jurisdiction: {
      countryCode,
      countryName: countryNames[countryCode] ?? countryCode,
      stateName: stateCode,
      cityName: cityCode,
      primaryAct: actNames[countryCode] ?? "Local Traffic Law",
    },
  });
});

router.post("/laws/:lawId/simplify", (req, res) => {
  const parsed = SimplifyLawParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "lawId is required" });
    return;
  }
  const { lawId } = parsed.data;

  const allLaws = Object.values(LAWS_DB).flat();
  const law = allLaws.find((l) => l.id === lawId);

  if (!law) {
    res.status(404).json({ error: "Law not found" });
    return;
  }

  const simplifications: Record<string, string> = {
    "IN-001": "If you drive faster than the speed limit, you'll get fined between Rs 1,000 and Rs 2,000. You'll also lose points on your license.",
    "IN-002": "Driving drunk is a very serious crime. You'll pay Rs 10,000–15,000, lose license points, and could go to jail for up to 6 months.",
    "IN-003": "Always wear a helmet when riding a two-wheeler. No helmet = Rs 1,000 fine and 3 months without a license.",
    "IN-004": "Buckle up whenever you're in a car. Not wearing a seatbelt costs Rs 1,000.",
    "IN-005": "Never drive through a red light. It costs Rs 5,000–10,000 and 2 penalty points.",
    "IN-006": "You must have a valid driving license whenever you drive. Driving without one can cost up to Rs 10,000 and land you in jail for up to 3 months.",
    "IN-007": "Your vehicle must have valid insurance at all times. No insurance = fine of Rs 2,000–4,000 and possible jail.",
    "IN-008": "Don't use your phone while driving. It costs Rs 1,000–5,000 and you lose 2 license points.",
    "IN-009": "Always drive on the correct side of the road. Wrong-side driving is very dangerous and costs Rs 5,000–10,000.",
    "IN-010": "Don't carry more passengers than your vehicle is registered for. Overloading costs Rs 1,000–2,000.",
    "IN-011": "Your vehicle must pass the pollution test. Driving a polluting vehicle can cost Rs 1,000–10,000.",
    "IN-012": "Racing or doing stunts on public roads is illegal. It costs Rs 5,000–10,000 and could mean jail for up to a year.",
    "IN-013": "Don't park in no-parking areas. Your vehicle may be towed and you'll pay Rs 500–1,000.",
    "IN-014": "Always move aside for ambulances, fire trucks, and police vehicles with sirens on. Not doing so costs Rs 10,000.",
    "IN-015": "Your vehicle needs a valid PUC (pollution check) certificate. Without it, you face a fine of Rs 1,000–10,000.",
  };

  const simplified = simplifications[lawId]
    ?? `In simple terms: ${law.title}. This rule requires you to follow ${law.section}. The fine is ${law.currency} ${law.minFine}${law.maxFine !== law.minFine ? ` to ${law.maxFine}` : ""}. ${law.description}`;

  res.json({ simplified, original: law.description });
});

router.get("/laws/summary", (req, res) => {
  const parsed = GetLawSummaryQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "countryCode is required" });
    return;
  }
  const { countryCode, stateCode } = parsed.data;

  const laws = getLawsForJurisdiction(countryCode, stateCode);

  const categoryCounts: Record<string, number> = {};
  let minor = 0, moderate = 0, serious = 0;
  let maxFine = 0;
  let currency = "INR";

  for (const law of laws) {
    categoryCounts[law.category] = (categoryCounts[law.category] ?? 0) + 1;
    if (law.severity === "minor") minor++;
    else if (law.severity === "moderate") moderate++;
    else if (law.severity === "serious") serious++;
    if (law.maxFine > maxFine) {
      maxFine = law.maxFine;
      currency = law.currency;
    }
  }

  const categories = Object.entries(categoryCounts).map(([name, count]) => ({ name, count }));

  res.json({
    totalLaws: laws.length,
    categories,
    severityBreakdown: { minor, moderate, serious },
    maxFine,
    currency,
  });
});

export default router;
