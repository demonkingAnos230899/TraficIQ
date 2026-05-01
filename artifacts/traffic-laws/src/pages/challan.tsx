import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useJurisdictionStore } from "@/hooks/use-jurisdiction";
import { 
  useGetViolationTypes, 
  useCalculateChallan,
  getGetViolationTypesQueryKey,
  ChallanResult,
  ChallanRequestVehicleType,
  ChallanResultSeverity
} from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Calculator, AlertTriangle, ShieldCheck, CreditCard, Scale, Calendar } from "lucide-react";
import { useOffline } from "@/hooks/use-offline";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  violationCode: z.string().min(1, "Select a violation type"),
  vehicleType: z.enum(["two_wheeler", "car", "commercial", "other"]),
  isRepeatOffense: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

function SeverityBadge({ severity }: { severity: ChallanResultSeverity }) {
  switch(severity) {
    case 'minor':
      return <Badge className="bg-success text-success-foreground border-2 border-transparent uppercase font-bold tracking-wider">Minor</Badge>;
    case 'moderate':
      return <Badge className="bg-warning text-warning-foreground border-2 border-transparent uppercase font-bold tracking-wider">Moderate</Badge>;
    case 'serious':
      return <Badge className="bg-destructive text-destructive-foreground border-2 border-transparent uppercase font-bold tracking-wider">Serious</Badge>;
  }
}

export default function ChallanCalculator() {
  const { countryCode, stateCode, cityCode } = useJurisdictionStore();
  const isOffline = useOffline();
  const [result, setResult] = useState<ChallanResult | null>(null);

  const { data: violationsData, isLoading: isLoadingViolations } = useGetViolationTypes(
    { countryCode },
    { query: { enabled: !isOffline && !!countryCode, queryKey: getGetViolationTypesQueryKey({ countryCode }) } }
  );

  const calculateMutation = useCalculateChallan();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      violationCode: "",
      vehicleType: "two_wheeler",
      isRepeatOffense: false,
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const data = await calculateMutation.mutateAsync({
        data: {
          ...values,
          countryCode,
          stateCode,
          cityCode,
        }
      });
      setResult(data);
    } catch (error) {
      console.error(error);
    }
  };

  const violations = violationsData?.violations || [];

  return (
    <div className="py-6 space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase flex items-center gap-2 mb-2">
          <Calculator className="h-8 w-8 text-primary" />
          Fine Calculator
        </h1>
        <div className="dashed-yellow-divider my-4"></div>
      </div>

      <div className="bg-card border-2 border-card-border p-5 rounded-xl shadow-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="violationCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Violation Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isOffline || isLoadingViolations}>
                    <FormControl>
                      <SelectTrigger className="h-14 border-2 border-input font-bold bg-background text-base" data-testid="select-violation">
                        <SelectValue placeholder="Select Violation" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {violations.map((v) => (
                        <SelectItem key={v.code} value={v.code} className="font-medium text-base">
                          {v.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="vehicleType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Vehicle Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isOffline}>
                    <FormControl>
                      <SelectTrigger className="h-14 border-2 border-input font-bold bg-background text-base" data-testid="select-vehicle">
                        <SelectValue placeholder="Select Vehicle" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="two_wheeler" className="font-medium text-base">Two Wheeler</SelectItem>
                      <SelectItem value="car" className="font-medium text-base">Car</SelectItem>
                      <SelectItem value="commercial" className="font-medium text-base">Commercial Vehicle</SelectItem>
                      <SelectItem value="other" className="font-medium text-base">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isRepeatOffense"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border-2 border-input bg-background p-4 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base font-bold uppercase">Repeat Offense</FormLabel>
                    <p className="text-xs text-muted-foreground font-medium">Have you been fined for this before?</p>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isOffline}
                      data-testid="switch-repeat"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-black uppercase tracking-wider border-2" 
              disabled={isOffline || calculateMutation.isPending}
              data-testid="btn-calculate"
            >
              {calculateMutation.isPending ? "Calculating..." : "Calculate Fine"}
            </Button>
          </form>
        </Form>
      </div>

      {calculateMutation.isPending ? (
        <div className="bg-card border-2 border-card-border p-5 rounded-xl shadow-md space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : result ? (
        <div className="bg-card border-2 border-primary p-5 rounded-xl shadow-lg space-y-5 animate-in slide-in-from-bottom-4">
          <div className="flex justify-between items-start">
            <h2 className="text-xl font-black uppercase leading-tight text-card-foreground pr-2">
              {result.violationTitle}
            </h2>
            <SeverityBadge severity={result.severity} />
          </div>

          <div className="bg-background border-2 border-border p-4 rounded-lg flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold text-muted-foreground uppercase mb-1">Fine Amount</span>
            <span className="text-4xl font-black text-destructive">{result.currency} {result.fineAmount}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-background border-2 border-border p-3 rounded-lg">
              <span className="text-muted-foreground font-bold uppercase text-xs block mb-1 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" /> Penalty Points
              </span>
              <span className="font-bold text-foreground text-lg">{result.pointsDeducted || 0} pts</span>
            </div>
            
            {result.imprisonmentMonths && result.imprisonmentMonths > 0 ? (
              <div className="bg-background border-2 border-border p-3 rounded-lg">
                <span className="text-muted-foreground font-bold uppercase text-xs block mb-1 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Jail Time
                </span>
                <span className="font-bold text-destructive text-lg">{result.imprisonmentMonths} mo</span>
              </div>
            ) : (
              <div className="bg-background border-2 border-border p-3 rounded-lg">
                <span className="text-muted-foreground font-bold uppercase text-xs block mb-1 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Jail Time
                </span>
                <span className="font-bold text-foreground text-lg">None</span>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t-2 border-dashed border-border">
            <div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2 flex items-center gap-1">
                <Scale className="h-4 w-4" /> Legal Procedure
              </h4>
              <p className="text-sm font-medium">{result.legalProcedure}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2 flex items-center gap-1">
                <CreditCard className="h-4 w-4" /> Payment Methods
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.paymentMethods?.map(method => (
                  <Badge key={method} variant="outline" className="border-2 font-bold uppercase text-xs">
                    {method}
                  </Badge>
                )) || <span className="text-sm font-medium">Standard options</span>}
              </div>
            </div>

            {result.courtDate && (
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2 flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-warning" /> Court Appearance
                </h4>
                <p className="text-sm font-bold text-warning">{result.courtDate}</p>
              </div>
            )}

            {result.notes && (
              <div className="bg-muted p-3 rounded-lg border-2 border-muted-border">
                <p className="text-sm font-medium text-muted-foreground">{result.notes}</p>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
