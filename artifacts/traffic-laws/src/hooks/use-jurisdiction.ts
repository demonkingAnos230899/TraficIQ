import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface JurisdictionState {
  countryCode: string;
  stateCode: string | undefined;
  cityCode: string | undefined;
  setJurisdiction: (countryCode: string, stateCode?: string, cityCode?: string) => void;
}

export const useJurisdictionStore = create<JurisdictionState>()(
  persist(
    (set) => ({
      countryCode: "IN", // Default to India
      stateCode: undefined,
      cityCode: undefined,
      setJurisdiction: (countryCode, stateCode, cityCode) => set({ countryCode, stateCode, cityCode }),
    }),
    {
      name: "trafficiq_jurisdiction",
    }
  )
);
