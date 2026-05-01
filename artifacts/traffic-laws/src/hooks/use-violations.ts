import { useLocalStorage } from "./use-local-storage";

export interface Violation {
  id: string;
  date: string;
  violationType: string;
  vehicleType: string;
  jurisdiction: string;
  fineAmount: number;
  currency: string;
  courtDate?: string;
  notes?: string;
}

export function useViolations() {
  const [violations, setViolations] = useLocalStorage<Violation[]>("trafficiq_violations", []);

  const addViolation = (violation: Omit<Violation, "id">) => {
    const newViolation: Violation = {
      ...violation,
      id: Math.random().toString(36).substring(2, 9),
    };
    setViolations((prev) => [newViolation, ...prev]);
    return newViolation;
  };

  const removeViolation = (id: string) => {
    setViolations((prev) => prev.filter((v) => v.id !== id));
  };

  const totalFines = violations.reduce((sum, v) => sum + (Number(v.fineAmount) || 0), 0);

  return {
    violations,
    addViolation,
    removeViolation,
    totalFines,
  };
}
