"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowDown, Zap, CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_EXCHANGE_RATE } from "@/constants";
import { MOCK_SPLIT_RULE } from "@/lib/mock-data";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Send money page — input amount, preview split, confirm transfer.
 * Designed to feel as simple as GoPay/OVO for TKI users.
 */
export default function SendPage() {
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"input" | "preview" | "success">("input");

  const numAmount = parseFloat(amount) || 0;
  const idrAmount = numAmount * MOCK_EXCHANGE_RATE;

  function handlePreview() {
    if (numAmount > 0) setStep("preview");
  }

  function handleConfirm() {
    setStep("success");
  }

  function handleReset() {
    setAmount("");
    setStep("input");
  }

  // Success state — celebratory
  if (step === "success") {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center gap-4 pt-12 animate-fade-in">
          {/* Success icon with animation */}
          <div className="relative animate-bounce-in">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 dark:bg-emerald-500/20">
              <CheckCircle className="h-10 w-10 text-emerald-500" />
            </div>
            <div className="absolute -top-1 -right-1 animate-bounce">
              <Sparkles className="h-5 w-5 text-amber-400" />
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-xl font-bold">Transfer Sent! 🎉</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Money is on its way home
            </p>
          </div>

          {/* Amount summary */}
          <Card className="w-full animate-slide-up">
            <CardContent className="pt-4 pb-4">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Total sent</p>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(idrAmount, "IDR")}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  ≈ {numAmount} kUSDC • Fee {"<"} $0.01
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Split breakdown */}
          <div className="w-full space-y-2 animate-slide-up">
            <p className="text-xs font-medium text-muted-foreground px-1">Split to:</p>
            {MOCK_SPLIT_RULE.recipients.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{r.label}</span>
                  <span className="text-xs text-muted-foreground">({r.percentage}%)</span>
                </div>
                <span className="text-sm font-bold">
                  {formatCurrency(idrAmount * (r.percentage / 100), "IDR")}
                </span>
              </div>
            ))}
          </div>

          <Button onClick={handleReset} className="mt-4 w-full" size="lg">
            Send Again
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-md animate-fade-in">
        <div>
          <h1 className="text-lg font-bold">Send Money</h1>
          <p className="text-xs text-muted-foreground">Instant • Fee {"<"} $0.01 • Auto-split</p>
        </div>

        {/* Amount Input */}
        <Card>
          <CardContent className="pt-6">
            <Label htmlFor="amount" className="text-xs text-muted-foreground">
              You send
            </Label>
            <div className="mt-3 flex items-center gap-3">
              <Input
                id="amount"
                type="number"
                inputMode="decimal"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-3xl font-bold border-none shadow-none px-3 py-2 h-auto focus-visible:ring-0"
              />
              <Badge variant="outline" className="shrink-0 text-xs">
                kUSDC
              </Badge>
            </div>

            <div className="my-4 flex justify-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <ArrowDown className="h-4 w-4 text-primary" />
              </div>
            </div>

            <Label className="text-xs text-muted-foreground">
              They receive (total)
            </Label>
            <p className="mt-1 text-2xl font-bold">
              {numAmount > 0 ? formatCurrency(idrAmount, "IDR") : "Rp 0"}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
                <Zap className="h-3 w-3" />
                Best rate
              </span>
              <span>1 kUSDC = {MOCK_EXCHANGE_RATE.toLocaleString()} kIDRX</span>
            </div>
          </CardContent>
        </Card>

        {/* Split Preview */}
        {numAmount > 0 && step === "input" && (
          <Card className="animate-slide-up">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Auto-Split Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {MOCK_SPLIT_RULE.recipients.map((r) => (
                <div key={r.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm">{r.label}</span>
                    <span className="text-xs text-muted-foreground">
                      ({r.percentage}%)
                    </span>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatCurrency(idrAmount * (r.percentage / 100), "IDR")}
                  </span>
                </div>
              ))}
              <Separator className="my-2" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Network fee</span>
                <span className="text-emerald-500 font-medium">{"< $0.01 ✓"}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Button */}
        {step === "input" && (
          <Button
            onClick={handlePreview}
            disabled={numAmount <= 0}
            className="w-full"
            size="lg"
          >
            Preview Transfer
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}

        {step === "preview" && (
          <div className="space-y-2 animate-slide-up">
            <ConfirmDialog
              trigger={
                <Button className="w-full" size="lg">
                  Confirm & Send
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              }
              title="Confirm Transfer"
              description={`You are sending ${numAmount} kUSDC (≈ ${formatCurrency(idrAmount, "IDR")}). Funds will be auto-split to your recipients. This action cannot be undone.`}
              confirmLabel="Send Now"
              onConfirm={handleConfirm}
            />
            <Button
              onClick={() => setStep("input")}
              variant="ghost"
              className="w-full"
            >
              ← Back
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
