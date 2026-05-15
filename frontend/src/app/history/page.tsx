import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import { formatToken, formatRelativeTime } from "@/lib/format";
import { MOCK_TRANSFERS } from "@/lib/mock-data";
import { TRANSFER_STATUS } from "@/constants";

/**
 * Transfer history page — list of all past transfers.
 */
export default function HistoryPage() {
  return (
    <AppShell>
      <div className="space-y-4 md:mx-auto md:max-w-lg">
        <h1 className="text-lg font-bold">Transfer History</h1>
        <p className="text-sm text-muted-foreground">
          All your past transfers and their split details.
        </p>

        <div className="space-y-2">
          {MOCK_TRANSFERS.map((tx) => {
            const status = TRANSFER_STATUS[tx.status];
            return (
              <Card key={tx.id}>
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
                        {formatRelativeTime(tx.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-[10px]">
                      {status.label}
                    </Badge>
                    <p className="mt-1 text-[10px] text-muted-foreground font-mono">
                      {tx.txHash.slice(0, 8)}...
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {MOCK_TRANSFERS.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-sm text-muted-foreground">
              No transfers yet. Send your first remittance!
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
