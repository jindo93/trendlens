"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { AccountCard } from "@/components/benchmark/account-card";
import { AddAccountDialog } from "@/components/benchmark/add-account-dialog";
import { InsightCard } from "@/components/benchmark/insight-card";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { extractJSON } from "@/lib/utils";
import type { BenchmarkAccount, BenchmarkAnalysisResponse } from "@/lib/types";

export default function BenchmarkPage() {
  const supabase = createClient();
  const [accounts, setAccounts] = useState<BenchmarkAccount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<BenchmarkAccount | null>(null);
  const [analysis, setAnalysis] = useState<BenchmarkAnalysisResponse | null>(null);

  const fetchAccounts = useCallback(async () => {
    setIsLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setIsLoading(false);
      return;
    }

    const { data } = await supabase
      .from("benchmark_accounts")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setAccounts((data as BenchmarkAccount[]) || []);
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  const handleAdd = async (data: {
    account_handle: string;
    platform: string;
    account_name: string;
    notes: string;
  }) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("benchmark_accounts").insert({
      user_id: user.id,
      ...data,
    });

    if (error) {
      if (error.code === "23505") {
        toast.error("이미 등록된 계정입니다.");
      } else {
        toast.error("계정 추가에 실패했습니다.");
      }
    } else {
      toast.success("계정이 추가되었습니다.");
      fetchAccounts();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("benchmark_accounts")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("삭제에 실패했습니다.");
    } else {
      toast.success("계정이 삭제되었습니다.");
      setAccounts((prev) => prev.filter((a) => a.id !== id));
      if (selectedAccount?.id === id) {
        setSelectedAccount(null);
        setAnalysis(null);
      }
    }
  };

  const handleAnalyze = async (account: BenchmarkAccount) => {
    setSelectedAccount(account);
    setAnalysis(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/benchmark/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountHandle: account.account_handle,
          platform: account.platform,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "분석에 실패했습니다.");
      }

      const fullText = await response.text();
      const parsed = extractJSON<BenchmarkAnalysisResponse>(fullText);
      if (parsed?.account_summary) {
        setAnalysis(parsed);
        toast.success("분석이 완료되었습니다!");
      } else {
        toast.error("AI 응답을 파싱할 수 없습니다.");
      }
    } catch {
      toast.error("분석에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">계정 벤치마커</h1>
          <p className="text-muted-foreground mt-1">
            성공 계정을 AI로 분석하고 벤치마킹하세요
          </p>
        </div>
        <AddAccountDialog onAdd={handleAdd} />
      </div>

      {isLoading && <LoadingSkeleton count={3} />}

      {!isLoading && accounts.length === 0 && (
        <EmptyState
          icon={<Search className="h-12 w-12" />}
          title="벤치마크할 계정을 추가하세요"
          description="성공 계정의 콘텐츠 전략을 AI로 분석하고 벤치마킹 포인트를 제안받으세요."
        />
      )}

      {!isLoading && accounts.length > 0 && (
        <div className="space-y-3">
          {accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onAnalyze={handleAnalyze}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {isAnalyzing && (
        <div>
          <h2 className="text-lg font-semibold mb-4">
            @{selectedAccount?.account_handle} 분석 중...
          </h2>
          <LoadingSkeleton count={3} />
        </div>
      )}

      {!isAnalyzing && analysis && selectedAccount && (
        <div>
          <h2 className="text-lg font-semibold mb-4">
            @{selectedAccount.account_handle} 분석 결과
          </h2>
          <InsightCard
            analysis={analysis}
            accountHandle={selectedAccount.account_handle}
          />
        </div>
      )}
    </div>
  );
}
