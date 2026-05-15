"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wallet, LogOut } from "lucide-react";
import { truncateAddress } from "@/lib/format";
import { ThemeToggle } from "./theme-toggle";
import { useWallet } from "@/components/providers/wallet-provider";

/**
 * Top header with logo, theme toggle, and wallet connection.
 */
export function Header() {
  const { address, isConnected, connect, disconnect } = useWallet();

  return (
    <header className="sticky top-0 z-40 border-b bg-card/80 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">
            💸 KirimPay
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isConnected && address ? (
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" className="text-xs">
                <Wallet className="mr-1.5 h-3.5 w-3.5" />
                {truncateAddress(address)}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={disconnect}
                aria-label="Disconnect wallet"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={connect}>
              <Wallet className="mr-1.5 h-4 w-4" />
              Connect
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
