"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, CheckCircle, Clock, Shield, Star } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_CREDIT_SCORE } from "@/lib/mock-data";
import { CREDIT_TIERS } from "@/constants";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Credit score page — view score, breakdown, and loan eligibility.
 * Visual design emphasizes progress and achievement (gamification).
 */
export default function CreditPage() {
  const credit = MOCK_CREDIT_SCORE;
  const tier = CREDIT_TIERS.find(
    (t) => credit.score >= t.min && credit.score <= t.max
  );

  // Color based on score tier
  const scoreColor = credit.score >= 700
    ? "text-emerald-500"
    : credit.score >= 500
    ? "text-primary"
    : "text-amber-500";

  const ringColor = credit.score >= 700
    ? "stroke-emerald-500"
    : credit.score >= 500
    ? "stroke-primary"
    : "stroke-amber-500";

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-lg animate-fade-in">
        <div>
          <h1 className="text-lg font-bold">Credit Score 📊</h1>
          <p className="text-xs text-muted-foreground">Built from your remittance history</p>
        </div>

        {/* Score Card */}
        <Card className="animate-scale-in">
          <CardContent className="flex flex-col items-center pt-8 pb-6">
            <div className="relative flex h-36 w-36 items-center justify-center">
              <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-muted/50"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="6"
                  strokeDasharray={`${(credit.score / 1000) * 264} 264`}
                  strokeLinecap="round"
                  className={ringColor}
                />
              </svg>
              <div className="text-center">
                <p className={`text-4xl font-bold ${scoreColor}`}>{credit.score}</p>
                <p className="text-xs text-muted-foreground">/1000</p>
              </div>
            </div>
            <Badge className="mt-4 text-sm px-3 py-1">
              {tier?.label === "Very Good" ? "⭐ " : ""}{tier?.label ?? "Unknown"}
            </Badge>
            <p className="mt-2 text-xs text-muted-foreground">
              Based on {credit.totalTransfers} consistent transfers
            </p>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        <Card className="animate-slide-up">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Score Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  Consistency
                </span>
                <span className="font-bold">{credit.consistencyPct}%</span>
              </div>
              <Progress value={credit.consistencyPct} className="h-2" />
              <p className="text-[11px] text-muted-foreground">How regular your transfers are</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
                  Savings Ratio
                </span>
                <span className="font-bold">{credit.savingsRatio}%</span>
              </div>
              <Progress value={credit.savingsRatio} className="h-2" />
              <p className="text-[11px] text-muted-foreground">Percentage saved from each transfer</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                  Transfer Frequency
                </span>
                <span className="font-bold">
                  {credit.totalTransfers}/6 months
                </span>
              </div>
              <Progress
                value={(credit.totalTransfers / 6) * 100}
                className="h-2"
              />
              <p className="text-[11px] text-muted-foreground">Number of transfers in scoring period</p>
            </div>
          </CardContent>
        </Card>

        {/* Loan Eligibility */}
        <Card className="animate-slide-up">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Micro-Loan Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            {credit.eligible ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    You are eligible! 🎉
                  </span>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Max loan</span>
                    <span className="font-bold">
                      {formatCurrency(credit.maxLoanAmount, "IDR")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Interest</span>
                    <span className="font-medium text-emerald-500">1%/month</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">vs Pinjol</span>
                    <span className="font-medium text-destructive line-through">5-10%/month</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Collateral</span>
                    <span className="font-medium">Future remittance</span>
                  </div>
                </div>
                <ConfirmDialog
                  trigger={
                    <Button className="mt-2 w-full" size="lg">
                      <Star className="mr-1.5 h-4 w-4" />
                      Apply for Loan
                    </Button>
                  }
                  title="Apply for Micro-Loan"
                  description={`You are applying for a loan up to ${formatCurrency(credit.maxLoanAmount, "IDR")} at 1%/month interest. Your future remittance stream will be used as collateral.`}
                  confirmLabel="Apply Now"
                  onConfirm={() => {}}
                />
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Keep sending consistently to unlock micro-loans. You need at
                  least 3 months of transfers and a score above 600.
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress to eligibility</span>
                    <span>{credit.score}/600</span>
                  </div>
                  <Progress
                    value={(credit.score / 600) * 100}
                    className="h-2"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
