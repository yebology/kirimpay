import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PiggyBank, Lock, TrendingUp, Target, Sparkles } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_SAVINGS_VAULT } from "@/lib/mock-data";

/**
 * Savings vault page — view balance, progress toward goal, yield status.
 * Designed to motivate TKI to keep saving (gamification-lite).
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
      <div className="space-y-4 md:mx-auto md:max-w-lg animate-fade-in">
        <div>
          <h1 className="text-lg font-bold">Savings Vault 🏦</h1>
          <p className="text-xs text-muted-foreground">Your money grows here, safely locked</p>
        </div>

        {/* Balance Card */}
        <Card className="balance-gradient text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/20" />
          </div>
          <CardContent className="relative pt-6 pb-5">
            <div className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5 opacity-90" />
              <span className="text-sm font-medium opacity-90">Total Saved</span>
            </div>
            <p className="mt-2 text-3xl font-bold">
              {formatCurrency(vault.balance, "IDR")}
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs opacity-80">
                <span className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  Goal: {formatCurrency(vault.targetAmount, "IDR")}
                </span>
                <span className="font-bold">{progressPct}%</span>
              </div>
              <Progress value={progressPct} className="mt-2 h-2.5 [&_[data-slot=progress-track]]:bg-white/20 [&_[data-slot=progress-indicator]]:bg-white rounded-full" />
            </div>
            {progressPct >= 50 && (
              <p className="mt-2 text-xs opacity-80 flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Great progress! Keep going 💪
              </p>
            )}
          </CardContent>
        </Card>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up">
          <Card className="hover:shadow-sm transition-shadow">
            <CardContent className="pt-4 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/10 mb-2">
                <Lock className="h-4 w-4 text-amber-500" />
              </div>
              <p className="text-sm font-bold">
                {isLocked ? "🔒 Locked" : "🔓 Unlocked"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Until{" "}
                {lockDate.toLocaleDateString("id-ID", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-sm transition-shadow">
            <CardContent className="pt-4 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 mb-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
              <p className="text-sm font-bold">
                {vault.yieldEnabled ? "📈 Active" : "Off"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {vault.yieldEnabled ? "Earning via Blend" : "Enable to earn"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <Card className="animate-slide-up">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                1
              </div>
              <div>
                <p className="text-sm font-medium">Auto-deposit</p>
                <p className="text-xs text-muted-foreground">
                  30% of every transfer goes here automatically
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                2
              </div>
              <div>
                <p className="text-sm font-medium">Time-locked</p>
                <p className="text-xs text-muted-foreground">
                  Can't withdraw until goal date — no impulse spending
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                3
              </div>
              <div>
                <p className="text-sm font-medium">Earn yield</p>
                <p className="text-xs text-muted-foreground">
                  Optional: earn passive income via Blend Protocol
                </p>
              </div>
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
