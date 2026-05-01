import { Router } from "express";
import { CalculateChallanBody, GetViolationTypesQueryParams } from "@workspace/api-zod";
import { getChallanForViolation, VIOLATION_TYPES } from "../data/traffic-data.js";

const router = Router();

router.post("/challan/calculate", (req, res) => {
  const parsed = CalculateChallanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
    return;
  }

  const { violationCode, vehicleType, countryCode, stateCode, cityCode, isRepeatOffense } = parsed.data;

  const result = getChallanForViolation(
    violationCode,
    vehicleType,
    countryCode,
    stateCode,
    isRepeatOffense ?? false
  );

  if (!result) {
    res.status(404).json({ error: "Violation type not found" });
    return;
  }

  res.json(result);
});

router.get("/challan/violations", (req, res) => {
  const parsed = GetViolationTypesQueryParams.safeParse(req.query);
  const countryCode = parsed.success ? parsed.data.countryCode : undefined;

  const violations = VIOLATION_TYPES.filter((v) => {
    if (!countryCode) return true;
    if (countryCode !== "IN") {
      return !["NO_PUC", "OVERLOADING"].includes(v.code);
    }
    return true;
  });

  res.json({ violations });
});

export default router;
