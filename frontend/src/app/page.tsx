import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  TrendingUp,
  PiggyBank,
  Send,
  Clock,
  Shield,
} from "lucide-react";
import { formatCurrency, formatToken } from "@/lib/format";
import {
  MOCK_CREDIT_SCORE,
  MOCK_SAVINGS_VAULT,
  MOCK_TRANSFERS,
} from "@/lib/mock-data";
import { MOCK_EXCHANGE_RATE } from "@/constants";
import Link from "next/link";

/**
 * Home page — dashboard overview showing balance, quick actions,
 * recent transfers, and key metrics.
 */
export default function HomePage() {
  const balance = 2000;

  return (
    <AppShell>
      <div className="space-y-5 animate-fade-in">
        {/* Balance Card — gradient hero */}
        <Card className="balance-gradient text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/20" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/10" />
          </div>
          <CardContent className="relative pt-6 pb-5">
            <p className="text-sm font-medium opacity-90">💰 Your Balance</p>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {formatToken(balance, "kUSDC")}
            </p>
            <p className="mt-1 text-sm opacity-75">
              ≈ {formatCurrency(balance * MOCK_EXCHANGE_RATE, "IDR")}
            </p>
            <div className="mt-5 flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
                nativeButton={false}
                render={<Link href="/send" />}
              >
                <Send className="mr-1.5 h-4 w-4" />
                Send
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
                nativeButton={false}
                render={<Link href="/savings" />}
              >
                <PiggyBank className="mr-1.5 h-4 w-4" />
                Save
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up">
          <Card className="group hover:shadow-md transition-shadow">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-3.5 w-3.5 text-primary" />
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {MOCK_CREDIT_SCORE.score}
              </p>
              <p className="text-xs text-muted-foreground">Credit Score</p>
              <Badge
                variant={MOCK_CREDIT_SCORE.eligible ? "default" : "secondary"}
                className="mt-2 text-[10px]"
              >
                {MOCK_CREDIT_SCORE.eligible ? "✓ Loan Ready" : "Building"}
              </Badge>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-md transition-shadow">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10">
                  <PiggyBank className="h-3.5 w-3.5 text-emerald-500" />
                </div>
              </div>
              <p className="mt-2 text-lg font-bold truncate">
                {formatCurrency(MOCK_SAVINGS_VAULT.balance, "IDR")}
              </p>
              <p className="text-xs text-muted-foreground">Savings</p>
              <Badge variant="secondary" className="mt-2 text-[10px]">
                {Math.round(
                  (MOCK_SAVINGS_VAULT.balance /
                    MOCK_SAVINGS_VAULT.targetAmount) *
                    100
                )}
                % of goal
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Features highlight — for new users */}
        <Card className="border-dashed animate-slide-up">
          <CardContent className="pt-4 pb-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <span className="text-[11px] text-muted-foreground leading-tight">5 sec transfer</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10">
                  <Shield className="h-4 w-4 text-emerald-500" />
                </div>
                <span className="text-[11px] text-muted-foreground leading-tight">Auto-split</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/10">
                  <TrendingUp className="h-4 w-4 text-amber-500" />
                </div>
                <span className="text-[11px] text-muted-foreground leading-tight">Build credit</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transfers */}
        <div className="animate-slide-up">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Recent Transfers</h2>
            <Link
              href="/history"
              className="text-xs text-primary font-medium hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {MOCK_TRANSFERS.slice(0, 3).map((tx) => (
              <Card key={tx.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <ArrowUpRight className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {formatToken(tx.amount, tx.currency)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      tx.status === "completed" ? "default" : "secondary"
                    }
                    className="text-[10px]"
                  >
                    {tx.status === "completed" ? "✓ Sent" : "Processing..."}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
