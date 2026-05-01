import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useViolations } from "@/hooks/use-violations";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { History as HistoryIcon, Plus, Download, Trash2, Calendar, FileText, IndianRupee } from "lucide-react";
import { useJurisdictionStore } from "@/hooks/use-jurisdiction";

const formSchema = z.object({
  date: z.string().min(1, "Date is required"),
  violationType: z.string().min(1, "Violation type is required"),
  vehicleType: z.string().min(1, "Vehicle type is required"),
  jurisdiction: z.string().min(1, "Jurisdiction is required"),
  fineAmount: z.coerce.number().min(0, "Fine must be positive"),
  courtDate: z.string().optional(),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function History() {
  const { violations, addViolation, removeViolation, totalFines } = useViolations();
  const { countryCode, stateCode, cityCode } = useJurisdictionStore();
  const [open, setOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      violationType: "",
      vehicleType: "two_wheeler",
      jurisdiction: [countryCode, stateCode, cityCode].filter(Boolean).join(", "),
      fineAmount: 0,
      courtDate: "",
      notes: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    addViolation({
      ...values,
      currency: "INR", // Hardcoded for this context
    });
    setOpen(false);
    form.reset();
  };

  const handleExport = () => {
    if (violations.length === 0) return;
    
    const headers = ["Date", "Violation", "Vehicle", "Jurisdiction", "Fine", "Court Date", "Notes"];
    const csvContent = [
      headers.join(","),
      ...violations.map(v => [
        v.date,
        `"${v.violationType}"`,
        v.vehicleType,
        `"${v.jurisdiction}"`,
        v.fineAmount,
        v.courtDate || "",
        `"${v.notes || ""}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `trafficiq_violations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-6 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase flex items-center gap-2 mb-2">
            <HistoryIcon className="h-8 w-8 text-primary" />
            My History
          </h1>
          <div className="dashed-yellow-divider my-4 w-48"></div>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={handleExport}
          className="border-2 mb-4"
          disabled={violations.length === 0}
          title="Export as CSV"
        >
          <Download className="h-5 w-5" />
        </Button>
      </div>

      <div className="bg-card border-2 border-destructive p-6 rounded-xl shadow-lg flex flex-col items-center justify-center text-center">
        <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Pending Fines</span>
        <span className="text-5xl font-black text-destructive flex items-center justify-center">
          <IndianRupee className="h-8 w-8 mr-1" />
          {totalFines}
        </span>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold uppercase tracking-wider">Logged Violations</h2>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="font-bold uppercase tracking-wider border-2" data-testid="btn-add-violation">
              <Plus className="h-4 w-4 mr-2" />
              Log Manual
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-card border-2 border-border">
            <DialogHeader>
              <DialogTitle className="uppercase font-extrabold text-xl">Log Violation</DialogTitle>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} className="border-2 font-bold" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="violationType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Violation Type</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Speeding, Red Light" {...field} className="border-2 font-bold" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="vehicleType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Vehicle</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Car, Bike" {...field} className="border-2 font-bold" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="fineAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Fine Amount (₹)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} className="border-2 font-bold" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="jurisdiction"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Jurisdiction</FormLabel>
                      <FormControl>
                        <Input {...field} className="border-2 font-bold" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="courtDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Court Date (Optional)</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} className="border-2 font-bold" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase text-muted-foreground">Notes (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} className="border-2 font-bold" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" className="w-full h-12 uppercase font-black text-lg border-2 mt-4" data-testid="btn-submit-violation">
                  Save Record
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {violations.length === 0 ? (
        <div className="bg-card border-2 border-card-border p-8 rounded-xl text-center shadow-md">
          <HistoryIcon className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <h3 className="text-xl font-bold text-foreground uppercase mb-2">No Violations Logged</h3>
          <p className="text-muted-foreground font-medium">You have a clean record! Keep driving safely.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {violations.map((v) => (
            <div key={v.id} className="bg-card border-2 border-card-border p-4 rounded-xl shadow-md space-y-3 relative">
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                onClick={() => removeViolation(v.id)}
                data-testid={`btn-delete-violation-${v.id}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              
              <div className="pr-8">
                <h3 className="font-bold text-lg text-card-foreground leading-tight uppercase">{v.violationType}</h3>
                <p className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1 mt-1">
                  <Calendar className="h-3 w-3" />
                  {v.date} • {v.vehicleType}
                </p>
              </div>
              
              <div className="bg-background border-2 border-border p-3 rounded-lg flex justify-between items-center">
                <span className="text-xs font-bold text-muted-foreground uppercase">Fine Amount</span>
                <span className="text-xl font-black text-destructive flex items-center">
                  <IndianRupee className="h-4 w-4 mr-1" />
                  {v.fineAmount}
                </span>
              </div>
              
              {(v.courtDate || v.notes || v.jurisdiction) && (
                <div className="grid grid-cols-2 gap-2 text-xs bg-muted/50 p-3 rounded-lg border-2 border-muted-border">
                  <div className="col-span-2">
                    <span className="text-muted-foreground font-bold uppercase block mb-0.5 flex items-center gap-1">
                      <HistoryIcon className="h-3 w-3" /> Jurisdiction
                    </span>
                    <span className="font-bold text-foreground">{v.jurisdiction}</span>
                  </div>
                  
                  {v.courtDate && (
                    <div className="col-span-2 mt-2 pt-2 border-t-2 border-border/50">
                      <span className="text-warning font-bold uppercase block mb-0.5 flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> Court Date
                      </span>
                      <span className="font-bold text-foreground">{v.courtDate}</span>
                    </div>
                  )}
                  
                  {v.notes && (
                    <div className="col-span-2 mt-2 pt-2 border-t-2 border-border/50">
                      <span className="text-muted-foreground font-bold uppercase block mb-0.5 flex items-center gap-1">
                        <FileText className="h-3 w-3" /> Notes
                      </span>
                      <span className="font-medium text-foreground italic">{v.notes}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
