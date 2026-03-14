"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlatformBadge } from "@/components/shared/platform-badge";
import { Sparkles, Trash2 } from "lucide-react";
import type { BenchmarkAccount } from "@/lib/types";
import { formatRelativeTime } from "@/lib/utils";

interface AccountCardProps {
  account: BenchmarkAccount;
  onAnalyze: (account: BenchmarkAccount) => void;
  onDelete: (id: string) => void;
}

export function AccountCard({ account, onAnalyze, onDelete }: AccountCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">@{account.account_handle}</span>
              <PlatformBadge platform={account.platform} />
            </div>
            {account.account_name && (
              <p className="text-sm text-muted-foreground">
                {account.account_name}
              </p>
            )}
            {account.notes && (
              <p className="text-xs text-muted-foreground">{account.notes}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {formatRelativeTime(account.created_at)} 추가
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => onAnalyze(account)}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI 분석
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(account.id)}
            >
              <Trash2 className="h-3.5 w-3.5 text-destructive" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
