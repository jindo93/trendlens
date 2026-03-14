"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Lightbulb, ArrowRight } from "lucide-react";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { extractJSON } from "@/lib/utils";
import type { PerformanceRecord, PerformanceInsightResponse } from "@/lib/types";

interface AiInsightsProps {
  records: PerformanceRecord[];
}

export function AiInsights({ records }: AiInsightsProps) {
  const [insights, setInsights] = useState<PerformanceInsightResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canGenerate = records.length >= 5;

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/performance/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "인사이트 생성 실패");
      }

      const fullText = await response.text();
      const parsed = extractJSON<PerformanceInsightResponse>(fullText);
      if (parsed?.overall_analysis) {
        setInsights(parsed);
      } else {
        setError("AI 응답을 분석할 수 없습니다. 다시 시도해주세요.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "인사이트 생성에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!canGenerate) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <Sparkles className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm font-medium">AI 인사이트</p>
          <p className="text-xs text-muted-foreground mt-1">
            최소 5개의 성과 기록이 필요합니다. (현재 {records.length}개)
          </p>
          <div className="w-full bg-muted rounded-full h-2 mt-3">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${Math.min((records.length / 5) * 100, 100)}%` }}
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <div>
        <h3 className="text-lg font-semibold mb-3">AI 인사이트 생성 중...</h3>
        <LoadingSkeleton count={2} />
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6 text-center space-y-3">
          <p className="text-sm text-destructive">{error}</p>
          <Button variant="outline" size="sm" onClick={handleGenerate}>
            다시 시도
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!insights) {
    return (
      <Card>
        <CardContent className="p-6 text-center space-y-3">
          <Sparkles className="h-8 w-8 mx-auto text-primary mb-2" />
          <p className="text-sm font-medium">
            {records.length}개의 성과 데이터로 AI 인사이트를 생성할 수 있어요!
          </p>
          <Button onClick={handleGenerate} className="gap-2">
            <Sparkles className="h-4 w-4" />
            AI 인사이트 생성
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">AI 성과 인사이트</h3>
        <Button variant="outline" size="sm" onClick={handleGenerate} className="gap-1">
          <Sparkles className="h-3 w-3" />
          다시 분석
        </Button>
      </div>

      {/* Overall Analysis */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            전체 분석
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {insights.overall_analysis}
          </p>
          {insights.best_performing_type && (
            <Badge variant="secondary" className="mt-2">
              최고 성과: {insights.best_performing_type}
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Patterns */}
      {insights.patterns && insights.patterns.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              발견된 패턴
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.patterns.map((p, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-sm font-medium">{p.pattern}</p>
                  <p className="text-xs text-muted-foreground">{p.evidence}</p>
                  <div className="flex items-start gap-1 mt-1">
                    <ArrowRight className="h-3 w-3 text-primary mt-0.5 shrink-0" />
                    <p className="text-xs text-primary">{p.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Content Suggestions */}
      {insights.next_content_suggestions &&
        insights.next_content_suggestions.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                다음 콘텐츠 제안
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {insights.next_content_suggestions.map((suggestion, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-primary font-medium shrink-0">
                      {i + 1}.
                    </span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
    </div>
  );
}
