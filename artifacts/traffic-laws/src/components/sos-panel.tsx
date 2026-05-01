import { ShieldAlert, PhoneCall, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SosPanel() {
  const findHospital = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          window.open(`https://www.google.com/maps/search/nearest+hospital/@${latitude},${longitude},15z`, '_blank');
        },
        () => {
          window.open(`https://www.google.com/maps/search/nearest+hospital`, '_blank');
        }
      );
    } else {
      window.open(`https://www.google.com/maps/search/nearest+hospital`, '_blank');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-red-600 dark:bg-red-900 border-t-4 border-primary p-2 z-50 shadow-lg pb-safe">
      <div className="max-w-md mx-auto flex gap-2 justify-between items-center">
        <Button 
          variant="destructive" 
          className="flex-1 flex flex-col items-center justify-center py-2 h-auto rounded-md bg-red-700 hover:bg-red-800 text-white border-2 border-white/20 shadow-md font-bold"
          asChild
          data-testid="sos-police"
        >
          <a href="tel:112">
            <ShieldAlert className="h-6 w-6 mb-1" />
            <span className="text-xs uppercase tracking-wider">Police (112)</span>
          </a>
        </Button>
        <Button 
          variant="destructive" 
          className="flex-1 flex flex-col items-center justify-center py-2 h-auto rounded-md bg-red-700 hover:bg-red-800 text-white border-2 border-white/20 shadow-md font-bold"
          asChild
          data-testid="sos-accident"
        >
          <a href="tel:1073">
            <PhoneCall className="h-6 w-6 mb-1" />
            <span className="text-xs uppercase tracking-wider">Accident (1073)</span>
          </a>
        </Button>
        <Button 
          variant="destructive" 
          className="flex-1 flex flex-col items-center justify-center py-2 h-auto rounded-md bg-red-700 hover:bg-red-800 text-white border-2 border-white/20 shadow-md font-bold"
          onClick={findHospital}
          data-testid="sos-hospital"
        >
          <Plus className="h-6 w-6 mb-1" />
          <span className="text-xs uppercase tracking-wider">Hospital</span>
        </Button>
      </div>
    </div>
  );
}
