"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { TrendBriefingCard } from "@/components/trends/trend-briefing-card";
import { TrendItem } from "@/components/trends/trend-item";
import { TrendFilters } from "@/components/trends/trend-filters";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Flame, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { extractJSON, formatRelativeTime } from "@/lib/utils";
import type { TrendBriefingResponse, TrendItem as TrendItemType } from "@/lib/types";

export default function TrendsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [trends, setTrends] = useState<TrendItemType[]>([]);
  const [generatedAt, setGeneratedAt] = useState<string>("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [valueTypeFilter, setValueTypeFilter] = useState("all");

  const filteredTrends = useMemo(() => {
    return trends.filter((trend) => {
      if (platformFilter !== "all" && !trend.platforms?.includes(platformFilter)) {
        return false;
      }
      if (valueTypeFilter !== "all" && trend.value_type !== valueTypeFilter) {
        return false;
      }
      return true;
    });
  }, [trends, platformFilter, valueTypeFilter]);

  const handleGenerate = async () => {
    setIsLoading(true);
    setSummary("");
    setTrends([]);

    try {
      const response = await fetch("/api/trends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: "both" }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "브리핑 생성에 실패했습니다.");
      }

      const fullText = await response.text();
      const parsed = extractJSON<TrendBriefingResponse>(fullText);
      if (parsed?.trends) {
        setSummary(parsed.summary || "");
        setTrends(parsed.trends);
        setGeneratedAt(formatRelativeTime(new Date()));
        toast.success(`${parsed.trends.length}개의 트렌드가 발견되었습니다!`);
      } else {
        toast.error("AI 응답을 파싱할 수 없습니다. 다시 시도해주세요.");
      }
    } catch {
      toast.error("트렌드 브리핑 생성에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">트렌드 레이더</h1>
          <p className="text-muted-foreground mt-1">
            AI가 내 니치의 최신 트렌드를 실시간으로 검색합니다
          </p>
        </div>
        <Button onClick={handleGenerate} disabled={isLoading} className="gap-2">
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          {trends.length > 0 ? "새로 생성" : "브리핑 생성"}
        </Button>
      </div>

      {summary && <TrendBriefingCard summary={summary} generatedAt={generatedAt} />}

      {trends.length > 0 && (
        <TrendFilters
          platformFilter={platformFilter}
          onPlatformChange={setPlatformFilter}
          valueTypeFilter={valueTypeFilter}
          onValueTypeChange={setValueTypeFilter}
        />
      )}

      {isLoading && <LoadingSkeleton count={5} />}

      {!isLoading && filteredTrends.length > 0 && (
        <div className="space-y-3">
          {filteredTrends.map((trend, index) => (
            <TrendItem key={index} trend={trend} />
          ))}
        </div>
      )}

      {!isLoading && trends.length === 0 && (
        <EmptyState
          icon={<Flame className="h-12 w-12" />}
          title="트렌드 브리핑을 생성해보세요"
          description="AI가 내 니치에 맞는 최신 소셜 미디어 트렌드를 검색하고 분석합니다."
          action={
            <Button onClick={handleGenerate} className="gap-2">
              <Flame className="h-4 w-4" />새 트렌드 브리핑 생성
            </Button>
          }
        />
      )}
    </div>
  );
}
