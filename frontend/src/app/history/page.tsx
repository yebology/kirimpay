import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CheckCircle, Clock, XCircle } from "lucide-react";
import { formatToken, formatRelativeTime } from "@/lib/format";
import { MOCK_TRANSFERS } from "@/lib/mock-data";
import { TRANSFER_STATUS } from "@/constants";

/**
 * Transfer history page — list of all past transfers with status.
 */
export default function HistoryPage() {
  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-lg animate-fade-in">
        <div>
          <h1 className="text-lg font-bold">Transfer History</h1>
          <p className="text-xs text-muted-foreground">
            All your past transfers and their status
          </p>
        </div>

        <div className="space-y-2">
          {MOCK_TRANSFERS.map((tx, index) => {
            const status = TRANSFER_STATUS[tx.status];
            const StatusIcon = tx.status === "completed"
              ? CheckCircle
              : tx.status === "failed"
              ? XCircle
              : Clock;
            const statusColor = tx.status === "completed"
              ? "text-emerald-500"
              : tx.status === "failed"
              ? "text-destructive"
              : "text-amber-500";

            return (
              <Card
                key={tx.id}
                className="hover:shadow-sm transition-shadow animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <ArrowUpRight className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {formatToken(tx.amount, tx.currency)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatRelativeTime(tx.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusIcon className={`h-3.5 w-3.5 ${statusColor}`} />
                    <div className="text-right">
                      <Badge variant="secondary" className="text-[10px]">
                        {status.label}
                      </Badge>
                      <p className="mt-1 text-[10px] text-muted-foreground font-mono">
                        {tx.txHash.slice(0, 8)}...
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {MOCK_TRANSFERS.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <ArrowUpRight className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">No transfers yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Send your first remittance to get started!
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
