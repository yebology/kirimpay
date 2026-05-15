import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PiggyBank, Lock, TrendingUp, Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_SAVINGS_VAULT } from "@/lib/mock-data";

/**
 * Savings vault page — view balance, progress toward goal, yield status.
 */
export default function SavingsPage() {
  const vault = MOCK_SAVINGS_VAULT;
  const progressPct = Math.round(
    (vault.balance / vault.targetAmount) * 100
  );
  const lockDate = new Date(vault.lockUntil);
  const isLocked = lockDate > new Date();

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-lg">
        <h1 className="text-lg font-bold">Savings Vault</h1>

        {/* Balance Card */}
        <Card className="bg-primary text-white">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5 opacity-80" />
              <span className="text-sm opacity-80">Total Saved</span>
            </div>
            <p className="mt-2 text-3xl font-bold">
              {formatCurrency(vault.balance, "IDR")}
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs opacity-80">
                <span>Goal: {formatCurrency(vault.targetAmount, "IDR")}</span>
                <span>{progressPct}%</span>
              </div>
              <Progress value={progressPct} className="mt-1.5 h-2 [&_[data-slot=progress-track]]:bg-white/20 [&_[data-slot=progress-indicator]]:bg-white" />
            </div>
          </CardContent>
        </Card>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Lock</span>
              </div>
              <p className="mt-1 text-sm font-medium">
                {isLocked ? "Locked" : "Unlocked"}
              </p>
              <p className="text-xs text-muted-foreground">
                Until{" "}
                {lockDate.toLocaleDateString("id-ID", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Yield</span>
              </div>
              <p className="mt-1 text-sm font-medium">
                {vault.yieldEnabled ? "Active" : "Off"}
              </p>
              <p className="text-xs text-muted-foreground">
                {vault.yieldEnabled ? "via Blend Protocol" : "Enable to earn"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                1
              </div>
              <p className="text-sm text-muted-foreground">
                30% of every transfer auto-deposits here via smart contract
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                2
              </div>
              <p className="text-sm text-muted-foreground">
                Funds are time-locked until your goal date — no impulse
                withdrawals
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                3
              </div>
              <p className="text-sm text-muted-foreground">
                Optional yield via Blend Protocol earns passive income on your
                savings
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Button variant="outline" className="w-full" disabled={isLocked}>
          {isLocked ? (
            <>
              <Lock className="mr-1.5 h-4 w-4" />
              Locked until{" "}
              {lockDate.toLocaleDateString("id-ID", { month: "short", year: "numeric" })}
            </>
          ) : (
            "Withdraw"
          )}
        </Button>
      </div>
    </AppShell>
  );
}
