"use client";

import { Header } from "./header";
import { BottomNav } from "./bottom-nav";

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Main app shell with header, content area, and bottom navigation.
 * Responsive: mobile (bottom nav) / desktop (horizontal top nav).
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <BottomNav />
      <main className="mx-auto w-full max-w-md flex-1 px-4 pb-20 pt-4 md:max-w-2xl lg:max-w-4xl md:pb-8">
        {children}
      </main>
    </div>
  );
}
