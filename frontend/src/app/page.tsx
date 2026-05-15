import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  TrendingUp,
  PiggyBank,
  Send,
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
      <div className="space-y-6">
        {/* Balance Card */}
        <Card className="bg-primary text-white">
          <CardContent className="pt-6">
            <p className="text-sm opacity-80">Your Balance</p>
            <p className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
              {formatToken(balance, "kUSDC")}
            </p>
            <p className="mt-1 text-sm opacity-70">
              ≈ {formatCurrency(balance * MOCK_EXCHANGE_RATE, "IDR")}
            </p>
            <div className="mt-4 flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                render={<Link href="/send" />}
              >
                <Send className="mr-1.5 h-4 w-4" />
                Send
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                render={<Link href="/savings" />}
              >
                <PiggyBank className="mr-1.5 h-4 w-4" />
                Save
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats + Recent Transfers: side by side on desktop */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">
                    Credit Score
                  </span>
                </div>
                <p className="mt-1 text-xl font-bold">
                  {MOCK_CREDIT_SCORE.score}
                </p>
                <Badge variant="secondary" className="mt-1 text-[10px]">
                  {MOCK_CREDIT_SCORE.eligible ? "Loan Eligible" : "Building"}
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-2">
                  <PiggyBank className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Savings</span>
                </div>
                <p className="mt-1 text-xl font-bold">
                  {formatCurrency(MOCK_SAVINGS_VAULT.balance, "IDR")}
                </p>
                <Badge variant="secondary" className="mt-1 text-[10px]">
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

          {/* Recent Transfers */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recent Transfers</h2>
              <Link
                href="/history"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                View all
              </Link>
            </div>
            <div className="space-y-2">
              {MOCK_TRANSFERS.slice(0, 3).map((tx) => (
                <Card key={tx.id}>
                  <CardContent className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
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
                      {tx.status === "completed" ? "✓" : "..."}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
