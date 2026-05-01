import { useJurisdictionStore } from "@/hooks/use-jurisdiction";
import { 
  useGetCountries, 
  useGetStates, 
  useGetCities,
  getGetStatesQueryKey,
  getGetCitiesQueryKey
} from "@workspace/api-client-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin } from "lucide-react";
import { useOffline } from "@/hooks/use-offline";

export function JurisdictionSelector() {
  const { countryCode, stateCode, cityCode, setJurisdiction } = useJurisdictionStore();
  const isOffline = useOffline();

  const { data: countriesData, isLoading: isLoadingCountries } = useGetCountries({
    query: { enabled: !isOffline }
  });
  
  const { data: statesData, isLoading: isLoadingStates } = useGetStates(
    { countryCode },
    { query: { enabled: !isOffline && !!countryCode, queryKey: getGetStatesQueryKey({ countryCode }) } }
  );

  const { data: citiesData, isLoading: isLoadingCities } = useGetCities(
    { countryCode, stateCode: stateCode || "" },
    { query: { enabled: !isOffline && !!countryCode && !!stateCode, queryKey: getGetCitiesQueryKey({ countryCode, stateCode: stateCode || "" }) } }
  );

  const countries = countriesData?.countries || [];
  const states = statesData?.states || [];
  const cities = citiesData?.cities || [];

  return (
    <div className="bg-card border-2 border-card-border p-4 rounded-xl shadow-md space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="text-primary h-5 w-5" />
        <h2 className="text-lg font-bold text-card-foreground tracking-tight uppercase">Select Jurisdiction</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Country */}
        <div className="space-y-2">
          <Label className="text-xs uppercase font-bold text-muted-foreground">Country</Label>
          {isLoadingCountries ? (
            <Skeleton className="h-12 w-full rounded-md" />
          ) : (
            <Select 
              value={countryCode} 
              onValueChange={(val) => setJurisdiction(val, undefined, undefined)}
              disabled={isOffline}
            >
              <SelectTrigger className="h-12 border-2 border-input text-base font-bold bg-background" data-testid="select-country">
                <SelectValue placeholder="Select Country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((c) => (
                  <SelectItem key={c.code} value={c.code} className="font-medium text-base">
                    {c.flag} {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* State */}
        <div className="space-y-2">
          <Label className="text-xs uppercase font-bold text-muted-foreground">State</Label>
          {isLoadingStates && !!countryCode && !isOffline ? (
            <Skeleton className="h-12 w-full rounded-md" />
          ) : (
            <Select 
              value={stateCode || "all"} 
              onValueChange={(val) => setJurisdiction(countryCode, val === "all" ? undefined : val, undefined)}
              disabled={isOffline || !countryCode || states.length === 0}
            >
              <SelectTrigger className="h-12 border-2 border-input text-base font-bold bg-background" data-testid="select-state">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-medium text-base">All States</SelectItem>
                {states.map((s) => (
                  <SelectItem key={s.code} value={s.code} className="font-medium text-base">
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* City */}
        <div className="space-y-2">
          <Label className="text-xs uppercase font-bold text-muted-foreground">City</Label>
          {isLoadingCities && !!stateCode && !isOffline ? (
            <Skeleton className="h-12 w-full rounded-md" />
          ) : (
            <Select 
              value={cityCode || "all"} 
              onValueChange={(val) => setJurisdiction(countryCode, stateCode, val === "all" ? undefined : val)}
              disabled={isOffline || !stateCode || cities.length === 0}
            >
              <SelectTrigger className="h-12 border-2 border-input text-base font-bold bg-background" data-testid="select-city">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-medium text-base">All Cities</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c.code} value={c.code} className="font-medium text-base">
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>
    </div>
  );
}
