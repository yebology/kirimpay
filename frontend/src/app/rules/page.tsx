"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { GitBranch, Plus, Check } from "lucide-react";
import { MOCK_SPLIT_RULE } from "@/lib/mock-data";
import { formatPercentage } from "@/lib/format";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/**
 * Split rules page — view and configure auto-split percentages.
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

  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-md">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">Split Rules</h1>
          <Badge variant={MOCK_SPLIT_RULE.isActive ? "default" : "secondary"}>
            {MOCK_SPLIT_RULE.isActive ? "Active" : "Inactive"}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground">
          Every transfer is automatically split according to these rules. Set
          once, runs forever.
        </p>

        {/* Current Rules */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <GitBranch className="h-4 w-4 text-primary" />
              Split Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recipients.map((r) => (
              <div key={r.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{r.label}</Label>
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
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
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
              </span>
            </div>

            {!isValid && editing && (
              <p className="text-xs text-destructive">
                Total must equal 100%. Currently {totalPercentage}%.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        {editing ? (
          <div className="space-y-2">
            <ConfirmDialog
              trigger={
                <Button disabled={!isValid} className="w-full">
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
