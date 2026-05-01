import { useOffline } from "@/hooks/use-offline";
import { AlertTriangle } from "lucide-react";

export function OfflineBanner() {
  const isOffline = useOffline();

  if (!isOffline) return null;

  return (
    <div className="bg-warning text-warning-foreground px-4 py-2 flex items-center justify-center gap-2 font-medium z-50 sticky top-0">
      <AlertTriangle className="h-5 w-5" />
      <span>You're offline — showing cached data</span>
    </div>
  );
}
