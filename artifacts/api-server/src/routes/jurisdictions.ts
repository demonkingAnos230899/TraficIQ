import { Router } from "express";
import { COUNTRIES, STATES, CITIES } from "../data/traffic-data.js";
import {
  GetStatesQueryParams,
  GetCitiesQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/jurisdictions/countries", (_req, res) => {
  res.json({ countries: COUNTRIES });
});

router.get("/jurisdictions/states", (req, res) => {
  const parsed = GetStatesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "countryCode is required" });
    return;
  }
  const { countryCode } = parsed.data;
  const states = STATES[countryCode] ?? [];
  res.json({ states });
});

router.get("/jurisdictions/cities", (req, res) => {
  const parsed = GetCitiesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "countryCode and stateCode are required" });
    return;
  }
  const { stateCode } = parsed.data;
  const cities = CITIES[stateCode] ?? [];
  res.json({ cities });
});

export default router;
