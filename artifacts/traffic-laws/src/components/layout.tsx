import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { SosPanel } from "./sos-panel";
import { OfflineBanner } from "./offline-banner";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <OfflineBanner />
      <Navbar />
      <main className="flex-1 pb-24 px-4 w-full max-w-screen-xl mx-auto">
        {children}
      </main>
      <SosPanel />
    </div>
  );
}
