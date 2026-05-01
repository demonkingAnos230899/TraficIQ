import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TrafficLaw } from "@workspace/api-client-react";

export interface LawCacheState {
  cachedLaws: Record<string, TrafficLaw[]>; // Keyed by jurisdiction key (e.g., IN-KA-CHN)
  setCachedLaws: (jurisdictionKey: string, laws: TrafficLaw[]) => void;
  getCachedLaws: (jurisdictionKey: string) => TrafficLaw[] | undefined;
}

export const useLawCacheStore = create<LawCacheState>()(
  persist(
    (set, get) => ({
      cachedLaws: {},
      setCachedLaws: (jurisdictionKey, laws) => 
        set((state) => ({
          cachedLaws: { ...state.cachedLaws, [jurisdictionKey]: laws }
        })),
      getCachedLaws: (jurisdictionKey) => get().cachedLaws[jurisdictionKey],
    }),
    {
      name: "trafficiq_cached_laws",
    }
  )
);

export const getJurisdictionKey = (countryCode: string, stateCode?: string, cityCode?: string) => {
  return [countryCode, stateCode, cityCode].filter(Boolean).join('-');
};
