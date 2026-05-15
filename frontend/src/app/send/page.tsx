"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowDown, Zap, CheckCircle } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_EXCHANGE_RATE } from "@/constants";
import { MOCK_SPLIT_RULE } from "@/lib/mock-data";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Send money page — input amount, preview split, confirm transfer.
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

  if (step === "success") {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center gap-4 pt-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 dark:bg-emerald-500/20">
            <CheckCircle className="h-8 w-8 text-emerald-500" />
          </div>
          <h1 className="text-xl font-bold">Transfer Sent!</h1>
          <p className="text-center text-sm text-muted-foreground">
            {formatCurrency(idrAmount, "IDR")} has been split and sent to your
            recipients.
          </p>
          <div className="mt-2 w-full space-y-2">
            {MOCK_SPLIT_RULE.recipients.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-lg bg-muted px-4 py-2"
              >
                <span className="text-sm">{r.label}</span>
                <span className="text-sm font-medium">
                  {formatCurrency(idrAmount * (r.percentage / 100), "IDR")}
                </span>
              </div>
            ))}
          </div>
          <Button onClick={handleReset} className="mt-4 w-full">
            Send Again
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-md">
        <h1 className="text-lg font-bold">Send Money</h1>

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
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-2xl font-bold border-none shadow-none px-3 py-2 h-auto focus-visible:ring-0"
              />
              <Badge variant="outline" className="shrink-0">
                kUSDC
              </Badge>
            </div>

            <div className="my-4 flex justify-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <ArrowDown className="h-4 w-4" />
              </div>
            </div>

            <Label className="text-xs text-muted-foreground">
              They receive (total)
            </Label>
            <p className="mt-1 text-2xl font-bold">
              {numAmount > 0 ? formatCurrency(idrAmount, "IDR") : "Rp 0"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Rate: 1 kUSDC = {MOCK_EXCHANGE_RATE.toLocaleString()} kIDRX
            </p>
          </CardContent>
        </Card>

        {/* Split Preview */}
        {numAmount > 0 && step === "input" && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Auto-Split Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {MOCK_SPLIT_RULE.recipients.map((r) => (
                <div key={r.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm">{r.label}</span>
                    <span className="text-xs text-muted-foreground">
                      ({r.percentage}%)
                    </span>
                  </div>
                  <span className="text-sm font-medium">
                    {formatCurrency(idrAmount * (r.percentage / 100), "IDR")}
                  </span>
                </div>
              ))}
              <Separator className="my-2" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Network fee</span>
                <span>{"< $0.01"}</span>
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
          </Button>
        )}

        {step === "preview" && (
          <div className="space-y-2">
            <ConfirmDialog
              trigger={
                <Button className="w-full" size="lg">
                  Confirm & Send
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
              Back
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
