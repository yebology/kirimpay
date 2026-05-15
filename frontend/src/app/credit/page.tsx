"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, CheckCircle, Clock, Shield } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_CREDIT_SCORE } from "@/lib/mock-data";
import { CREDIT_TIERS } from "@/constants";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Credit score page — view score, breakdown, and loan eligibility.
 */
export default function CreditPage() {
  const credit = MOCK_CREDIT_SCORE;
  const tier = CREDIT_TIERS.find(
    (t) => credit.score >= t.min && credit.score <= t.max
  );

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-lg">
        <h1 className="text-lg font-bold">Credit Score</h1>

        {/* Score Card */}
        <Card>
          <CardContent className="flex flex-col items-center pt-8 pb-6">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-muted"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={`${(credit.score / 1000) * 264} 264`}
                  strokeLinecap="round"
                  className="text-primary"
                />
              </svg>
              <div className="text-center">
                <p className="text-3xl font-bold">{credit.score}</p>
                <p className="text-xs text-muted-foreground">/1000</p>
              </div>
            </div>
            <Badge className="mt-4">{tier?.label ?? "Unknown"}</Badge>
            <p className="mt-2 text-xs text-muted-foreground">
              Based on {credit.totalTransfers} transfers
            </p>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Score Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  Consistency
                </span>
                <span className="font-medium">{credit.consistencyPct}%</span>
              </div>
              <Progress value={credit.consistencyPct} className="h-1.5" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
                  Savings Ratio
                </span>
                <span className="font-medium">{credit.savingsRatio}%</span>
              </div>
              <Progress value={credit.savingsRatio} className="h-1.5" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                  Transfer Frequency
                </span>
                <span className="font-medium">
                  {credit.totalTransfers}/6 months
                </span>
              </div>
              <Progress
                value={(credit.totalTransfers / 6) * 100}
                className="h-1.5"
              />
            </div>
          </CardContent>
        </Card>

        {/* Loan Eligibility */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Micro-Loan Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            {credit.eligible ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-500">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    You are eligible!
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Max loan amount</span>
                  <span className="font-bold">
                    {formatCurrency(credit.maxLoanAmount, "IDR")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Interest rate</span>
                  <span className="font-medium">1%/month</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Collateral</span>
                  <span className="font-medium">Future remittance stream</span>
                </div>
                <ConfirmDialog
                  trigger={
                    <Button className="mt-2 w-full">Apply for Loan</Button>
                  }
                  title="Apply for Micro-Loan"
                  description={`You are applying for a loan up to ${formatCurrency(credit.maxLoanAmount, "IDR")} at 1%/month interest. Your future remittance stream will be used as collateral.`}
                  confirmLabel="Apply Now"
                  onConfirm={() => {}}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Keep sending consistently to unlock micro-loans. You need at
                  least 3 months of transfers and a score above 600.
                </p>
                <Progress
                  value={(credit.score / 600) * 100}
                  className="h-1.5"
                />
                <p className="text-xs text-muted-foreground">
                  {credit.score}/600 required
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
