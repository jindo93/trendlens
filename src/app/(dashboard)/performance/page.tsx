"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { PerformanceForm } from "@/components/performance/performance-form";
import { StatsOverview } from "@/components/performance/stats-overview";
import { ValueTypeChart } from "@/components/performance/value-type-chart";
import { AiInsights } from "@/components/performance/ai-insights";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";
import type { PerformanceRecord } from "@/lib/types";

export default function PerformancePage() {
  const supabase = createClient();
  const [records, setRecords] = useState<PerformanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRecords = useCallback(async () => {
    setIsLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setIsLoading(false);
      return;
    }

    const { data } = await supabase
      .from("performance_records")
      .select("*")
      .eq("user_id", user.id)
      .order("published_at", { ascending: false });

    setRecords((data as PerformanceRecord[]) || []);
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleAdd = async (data: {
    platform: string;
    post_url: string;
    published_at: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    new_followers: number;
    notes: string;
  }) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("performance_records").insert({
      user_id: user.id,
      ...data,
    });

    if (error) {
      toast.error("성과 기록 추가에 실패했습니다.");
    } else {
      toast.success("성과 기록이 추가되었습니다.");
      fetchRecords();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("performance_records")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("삭제에 실패했습니다.");
    } else {
      toast.success("기록이 삭제되었습니다.");
      setRecords((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">성과 분석</h1>
          <p className="text-muted-foreground mt-1">
            콘텐츠 성과를 기록하고 AI 인사이트를 받아보세요
          </p>
        </div>
        <PerformanceForm onAdd={handleAdd} />
      </div>

      {isLoading && <LoadingSkeleton count={3} />}

      {!isLoading && records.length === 0 && (
        <EmptyState
          icon={<BarChart3 className="h-12 w-12" />}
          title="아직 성과 데이터가 없어요"
          description="콘텐츠 게시 후 성과를 기록하면 AI가 패턴을 분석해드립니다."
        />
      )}

      {!isLoading && records.length > 0 && (
        <>
          <StatsOverview records={records} />
          <ValueTypeChart records={records} />
          <AiInsights records={records} />

          {/* Record List */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">기록 목록</h3>
            {records.map((record) => (
              <Card key={record.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {record.platform === "instagram"
                            ? "📸 Instagram"
                            : "🎵 TikTok"}
                        </Badge>
                        {record.published_at && (
                          <span className="text-xs text-muted-foreground">
                            {formatDate(record.published_at)}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm mt-2">
                        <span>
                          조회 <strong>{record.views.toLocaleString()}</strong>
                        </span>
                        <span>
                          좋아요 <strong>{record.likes.toLocaleString()}</strong>
                        </span>
                        <span>
                          댓글 <strong>{record.comments.toLocaleString()}</strong>
                        </span>
                        <span>
                          공유 <strong>{record.shares.toLocaleString()}</strong>
                        </span>
                        <span>
                          저장 <strong>{record.saves.toLocaleString()}</strong>
                        </span>
                      </div>
                      {record.notes && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {record.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {record.post_url && (
                        <a
                          href={record.post_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center h-8 w-8 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => handleDelete(record.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
