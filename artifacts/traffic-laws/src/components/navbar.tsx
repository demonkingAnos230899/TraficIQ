import { Link, useLocation } from "wouter";
import { Home, BookOpen, Calculator, MessageSquare, History, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/laws", label: "Laws", icon: BookOpen },
    { href: "/challan", label: "Challan", icon: Calculator },
    { href: "/chat", label: "AI Chat", icon: MessageSquare },
    { href: "/history", label: "History", icon: History },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-4">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">
              TrafficIQ
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium hide-scrollbar overflow-x-auto max-w-[calc(100vw-8rem)] sm:max-w-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "transition-colors hover:text-foreground/80 flex items-center space-x-2 whitespace-nowrap min-h-[48px] py-2",
                    location === item.href ? "text-foreground border-b-2 border-primary" : "text-foreground/60"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
