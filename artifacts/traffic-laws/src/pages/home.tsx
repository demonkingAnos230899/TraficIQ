import { Link } from "wouter";
import { BookOpen, Calculator, MessageSquare, History, AlertTriangle, Scale, ShieldCheck } from "lucide-react";
import { useJurisdictionStore } from "@/hooks/use-jurisdiction";
import { useGetLawSummary, getGetLawSummaryQueryKey } from "@workspace/api-client-react";
import { useOffline } from "@/hooks/use-offline";
import { JurisdictionSelector } from "@/components/jurisdiction-selector";
import { useViolations } from "@/hooks/use-violations";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { countryCode, stateCode } = useJurisdictionStore();
  const isOffline = useOffline();
  const { totalFines, violations } = useViolations();

  const { data: summary, isLoading } = useGetLawSummary(
    { countryCode, stateCode },
    { query: { enabled: !isOffline && !!countryCode, queryKey: getGetLawSummaryQueryKey({ countryCode, stateCode }) } }
  );

  return (
    <div className="py-6 space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground uppercase">TrafficIQ</h1>
        <p className="text-muted-foreground font-medium text-lg uppercase tracking-wider">Your Digital Legal Companion</p>
      </div>

      <JurisdictionSelector />

      <div className="grid grid-cols-2 gap-4">
        <Button asChild className="h-24 flex flex-col gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md hover-elevate border-2 border-primary-border" data-testid="link-laws">
          <Link href="/laws">
            <BookOpen className="h-8 w-8" />
            <span className="text-sm uppercase tracking-wider">Browse Laws</span>
          </Link>
        </Button>
        <Button asChild className="h-24 flex flex-col gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold shadow-md hover-elevate border-2 border-secondary-border" data-testid="link-challan">
          <Link href="/challan">
            <Calculator className="h-8 w-8" />
            <span className="text-sm uppercase tracking-wider">Calculate Fine</span>
          </Link>
        </Button>
        <Button asChild className="h-24 flex flex-col gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold shadow-md hover-elevate border-2 border-secondary-border" data-testid="link-chat">
          <Link href="/chat">
            <MessageSquare className="h-8 w-8" />
            <span className="text-sm uppercase tracking-wider">AI Legal Help</span>
          </Link>
        </Button>
        <Button asChild className="h-24 flex flex-col gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold shadow-md hover-elevate border-2 border-secondary-border" data-testid="link-history">
          <Link href="/history">
            <History className="h-8 w-8" />
            <span className="text-sm uppercase tracking-wider">My History</span>
          </Link>
        </Button>
      </div>

      <div className="bg-card border-2 border-card-border p-5 rounded-xl shadow-md space-y-4">
        <div className="flex items-center justify-between border-b-2 border-border pb-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <h2 className="text-lg font-bold text-card-foreground uppercase">Violation Status</h2>
          </div>
        </div>
        
        <div className="flex justify-between items-center bg-background border-2 border-border p-4 rounded-lg">
          <div>
            <p className="text-sm font-bold text-muted-foreground uppercase">Pending Fines</p>
            <p className="text-3xl font-extrabold text-destructive">₹{totalFines}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-muted-foreground uppercase">Violations</p>
            <p className="text-3xl font-extrabold text-foreground">{violations.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-card border-2 border-card-border p-5 rounded-xl shadow-md space-y-4">
        <div className="flex items-center justify-between border-b-2 border-border pb-2">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-card-foreground uppercase">Law Summary</h2>
          </div>
        </div>

        {isLoading && !isOffline ? (
          <div className="space-y-3">
            <Skeleton className="h-16 w-full rounded-md" />
            <Skeleton className="h-16 w-full rounded-md" />
          </div>
        ) : summary ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-background border-2 border-border p-3 rounded-lg flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-foreground">{summary.totalLaws}</span>
                <span className="text-xs font-bold text-muted-foreground uppercase">Active Laws</span>
              </div>
              <div className="bg-background border-2 border-border p-3 rounded-lg flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-destructive">₹{summary.maxFine}</span>
                <span className="text-xs font-bold text-muted-foreground uppercase">Max Fine</span>
              </div>
            </div>
            
            <div className="bg-background border-2 border-border p-3 rounded-lg">
              <h3 className="text-xs font-bold text-muted-foreground uppercase mb-3 flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Severity Breakdown
              </h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-success">Minor</span>
                    <span>{summary.severityBreakdown.minor}</span>
                  </div>
                  <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-success" style={{ width: `${(summary.severityBreakdown.minor / summary.totalLaws) * 100}%` }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-warning">Moderate</span>
                    <span>{summary.severityBreakdown.moderate}</span>
                  </div>
                  <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-warning" style={{ width: `${(summary.severityBreakdown.moderate / summary.totalLaws) * 100}%` }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-destructive">Serious</span>
                    <span>{summary.severityBreakdown.serious}</span>
                  </div>
                  <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-destructive" style={{ width: `${(summary.severityBreakdown.serious / summary.totalLaws) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground font-bold">
            Data unavailable. Check jurisdiction.
          </div>
        )}
      </div>
    </div>
  );
}
