import { useState, useEffect } from "react";
import { useJurisdictionStore } from "@/hooks/use-jurisdiction";
import { 
  useGetLaws, 
  getGetLawsQueryKey,
  useSimplifyLaw,
  TrafficLaw,
  TrafficLawSeverity
} from "@workspace/api-client-react";
import { useOffline } from "@/hooks/use-offline";
import { useLawCacheStore, getJurisdictionKey } from "@/hooks/use-law-cache";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Scale, ChevronDown, ChevronUp, Zap, FileText, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

function SeverityBadge({ severity }: { severity: TrafficLawSeverity }) {
  switch(severity) {
    case 'minor':
      return <Badge className="bg-success text-success-foreground border-2 border-transparent uppercase font-bold tracking-wider">Minor</Badge>;
    case 'moderate':
      return <Badge className="bg-warning text-warning-foreground border-2 border-transparent uppercase font-bold tracking-wider">Moderate</Badge>;
    case 'serious':
      return <Badge className="bg-destructive text-destructive-foreground border-2 border-transparent uppercase font-bold tracking-wider">Serious</Badge>;
  }
}

function LawCard({ law }: { law: TrafficLaw }) {
  const [expanded, setExpanded] = useState(false);
  const [simplifiedText, setSimplifiedText] = useState<string | null>(null);
  
  const simplifyMutation = useSimplifyLaw();

  const handleSimplify = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (simplifiedText) {
      setSimplifiedText(null);
      return;
    }
    
    try {
      const result = await simplifyMutation.mutateAsync({ lawId: law.id });
      setSimplifiedText(result.simplified);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div 
      className={cn(
        "bg-card border-2 border-card-border p-4 rounded-xl shadow-md cursor-pointer transition-all duration-200",
        expanded ? "ring-2 ring-primary" : "hover:border-primary/50"
      )}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-col items-center justify-center bg-background border-2 border-primary rounded-full h-12 w-12 shrink-0">
          <span className="text-xs font-bold text-foreground">LIMIT</span>
          <span className="text-sm font-black text-foreground">{law.maxFine > 999 ? '1k+' : law.maxFine}</span>
        </div>
        <div className="flex-1 px-3">
          <h3 className="font-bold text-lg text-card-foreground leading-tight">{law.title}</h3>
          <p className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1 mt-1">
            <Scale className="h-3 w-3" />
            {law.source} • {law.section}
          </p>
        </div>
        <SeverityBadge severity={law.severity} />
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t-2 border-dashed border-border space-y-4 animate-in slide-in-from-top-2">
          <div className="bg-background/50 p-3 rounded-lg border-2 border-border">
            <h4 className="text-xs font-bold text-muted-foreground uppercase mb-1 flex items-center gap-1">
              <FileText className="h-3 w-3" /> Official Text
            </h4>
            <p className="text-sm text-foreground">{law.description}</p>
          </div>

          {simplifiedText && (
            <div className="bg-primary/10 p-3 rounded-lg border-2 border-primary">
              <h4 className="text-xs font-bold text-primary uppercase mb-1 flex items-center gap-1">
                <Zap className="h-3 w-3" /> Plain English
              </h4>
              <p className="text-sm text-foreground font-medium">{simplifiedText}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-sm bg-background border-2 border-border p-3 rounded-lg">
            <div>
              <span className="text-muted-foreground font-bold uppercase text-xs block">Fine</span>
              <span className="font-bold text-foreground">{law.currency} {law.minFine} - {law.maxFine}</span>
            </div>
            <div>
              <span className="text-muted-foreground font-bold uppercase text-xs block">Points</span>
              <span className="font-bold text-destructive">{law.pointsDeducted || 0} pts</span>
            </div>
            {law.imprisonmentMonths && law.imprisonmentMonths > 0 && (
              <div className="col-span-2 mt-1">
                <span className="text-muted-foreground font-bold uppercase text-xs block">Jail Time</span>
                <span className="font-bold text-destructive">{law.imprisonmentMonths} months</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-2">
            <Badge variant="outline" className="uppercase text-[10px] font-bold border-2 border-muted-foreground/30">
              {law.layerType} Layer
            </Badge>
            
            <Button 
              size="sm" 
              variant="outline" 
              onClick={handleSimplify}
              disabled={simplifyMutation.isPending}
              className="border-2 font-bold uppercase tracking-wider text-xs h-8"
              data-testid={`btn-simplify-${law.id}`}
            >
              {simplifyMutation.isPending ? "Simplifying..." : simplifiedText ? "Hide Simple" : "Simplify Text"}
              <Zap className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>
      )}
      
      <div className="flex justify-center mt-2 opacity-50">
        {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </div>
    </div>
  );
}

export default function LawsBrowser() {
  const { countryCode, stateCode, cityCode } = useJurisdictionStore();
  const isOffline = useOffline();
  const { cachedLaws, setCachedLaws, getCachedLaws } = useLawCacheStore();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const { data, isLoading } = useGetLaws(
    { countryCode, stateCode, cityCode, category: selectedCategory },
    { 
      query: { 
        enabled: !isOffline && !!countryCode, 
        queryKey: getGetLawsQueryKey({ countryCode, stateCode, cityCode, category: selectedCategory }) 
      } 
    }
  );

  const jurisdictionKey = getJurisdictionKey(countryCode, stateCode, cityCode);
  
  useEffect(() => {
    if (data?.laws && !isOffline) {
      setCachedLaws(jurisdictionKey, data.laws);
    }
  }, [data, isOffline, jurisdictionKey, setCachedLaws]);

  const lawsToDisplay = isOffline ? getCachedLaws(jurisdictionKey) || [] : data?.laws || [];
  
  const categories = Array.from(new Set(lawsToDisplay.map(l => l.category)));

  return (
    <div className="py-6 space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase flex items-center gap-2 mb-2">
          <BookOpen className="h-8 w-8 text-primary" />
          Traffic Laws
        </h1>
        <div className="dashed-yellow-divider my-4"></div>
      </div>

      {lawsToDisplay.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          <Button 
            variant={selectedCategory === undefined ? "default" : "outline"} 
            size="sm"
            onClick={() => setSelectedCategory(undefined)}
            className="rounded-full font-bold uppercase tracking-wider border-2"
          >
            All
          </Button>
          {categories.map(cat => (
            <Button 
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"} 
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className="rounded-full font-bold uppercase tracking-wider border-2 whitespace-nowrap"
            >
              {cat}
            </Button>
          ))}
        </div>
      )}

      {isLoading && !isOffline ? (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      ) : lawsToDisplay.length > 0 ? (
        <div className="space-y-4">
          {lawsToDisplay.map(law => (
            <LawCard key={law.id} law={law} />
          ))}
        </div>
      ) : (
        <div className="bg-card border-2 border-card-border p-8 rounded-xl text-center shadow-md">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <h3 className="text-xl font-bold text-foreground uppercase mb-2">No Laws Found</h3>
          <p className="text-muted-foreground font-medium">Try changing your jurisdiction or category filter.</p>
        </div>
      )}
    </div>
  );
}
