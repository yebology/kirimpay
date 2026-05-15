"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Send,
  GitBranch,
  PiggyBank,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Send", href: "/send", icon: Send },
  { label: "Rules", href: "/rules", icon: GitBranch },
  { label: "Savings", href: "/savings", icon: PiggyBank },
  { label: "Credit", href: "/credit", icon: TrendingUp },
];

/**
 * Navigation bar.
 * Mobile: fixed bottom bar.
 * Desktop (md+): horizontal top nav inside header area.
 */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile: fixed bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/80 backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs transition-colors",
                  isActive
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn("h-5 w-5", isActive && "stroke-[2.5]")}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop: horizontal nav below header */}
      <nav className="hidden md:block border-b bg-card/50">
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-1 px-4 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
