"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { GitBranch, Plus, Check, Zap } from "lucide-react";
import { MOCK_SPLIT_RULE } from "@/lib/mock-data";
import { formatPercentage } from "@/lib/format";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Split rules page — view and configure auto-split percentages.
 * Simple slider UI for TKI users — no complex forms.
 */
export default function RulesPage() {
  const [recipients, setRecipients] = useState(MOCK_SPLIT_RULE.recipients);
  const [editing, setEditing] = useState(false);

  const totalPercentage = recipients.reduce((sum, r) => sum + r.percentage, 0);
  const isValid = totalPercentage === 100;

  function handleSliderChange(id: string, value: number | readonly number[]) {
    const numValue = Array.isArray(value) ? value[0] : value;
    setRecipients((prev) =>
      prev.map((r) => (r.id === id ? { ...r, percentage: numValue } : r))
    );
  }

  // Color per recipient for visual distinction
  const colors = ["bg-primary", "bg-emerald-500", "bg-amber-500", "bg-purple-500"];

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-md animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold">Split Rules ⚡</h1>
            <p className="text-xs text-muted-foreground">Set once, runs forever</p>
          </div>
          <Badge variant={MOCK_SPLIT_RULE.isActive ? "default" : "secondary"}>
            {MOCK_SPLIT_RULE.isActive ? "✓ Active" : "Inactive"}
          </Badge>
        </div>

        {/* Visual split bar */}
        <Card className="animate-slide-up">
          <CardContent className="pt-4 pb-4">
            <div className="flex h-4 w-full overflow-hidden rounded-full">
              {recipients.map((r, i) => (
                <div
                  key={r.id}
                  className={`${colors[i % colors.length]} transition-all duration-300`}
                  style={{ width: `${r.percentage}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
              {recipients.map((r, i) => (
                <span key={r.id} className="flex items-center gap-1">
                  <span className={`inline-block h-2 w-2 rounded-full ${colors[i % colors.length]}`} />
                  {r.label} {r.percentage}%
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Explanation */}
        <div className="flex items-start gap-2 rounded-lg bg-primary/5 px-3 py-2.5">
          <Zap className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Every time you send money, it's automatically split to these recipients. No manual work needed.
          </p>
        </div>

        {/* Current Rules */}
        <Card className="animate-slide-up">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <GitBranch className="h-4 w-4 text-primary" />
              Split Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {recipients.map((r, i) => (
              <div key={r.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${colors[i % colors.length]}`} />
                    <Label className="text-sm font-medium">{r.label}</Label>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    {formatPercentage(r.percentage)}
                  </span>
                </div>
                {editing ? (
                  <Slider
                    value={[r.percentage]}
                    onValueChange={(v) => handleSliderChange(r.id, v)}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                ) : (
                  <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colors[i % colors.length]} transition-all duration-500`}
                      style={{ width: `${r.percentage}%` }}
                    />
                  </div>
                )}
              </div>
            ))}

            <Separator />

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total</span>
              <span
                className={`text-sm font-bold ${isValid ? "text-emerald-500" : "text-destructive"}`}
              >
                {formatPercentage(totalPercentage)}
                {isValid && " ✓"}
              </span>
            </div>

            {!isValid && editing && (
              <p className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2">
                ⚠️ Total must equal 100%. Currently {totalPercentage}%.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        {editing ? (
          <div className="space-y-2 animate-slide-up">
            <ConfirmDialog
              trigger={
                <Button disabled={!isValid} className="w-full" size="lg">
                  <Check className="mr-1.5 h-4 w-4" />
                  Save Rules
                </Button>
              }
              title="Save Split Rules"
              description="Your new split percentages will apply to all future transfers. Make sure the total equals 100%."
              confirmLabel="Save"
              onConfirm={() => setEditing(false)}
            />
            <Button
              onClick={() => {
                setRecipients(MOCK_SPLIT_RULE.recipients);
                setEditing(false);
              }}
              variant="ghost"
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => setEditing(true)}
            variant="outline"
            className="w-full"
            size="lg"
          >
            Edit Percentages
          </Button>
        )}

        {/* Add Recipient */}
        <Button variant="ghost" className="w-full text-muted-foreground">
          <Plus className="mr-1.5 h-4 w-4" />
          Add Recipient
        </Button>
      </div>
    </AppShell>
  );
}
