"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sparkles, CheckCircle, Lightbulb } from "lucide-react";
import type { BenchmarkAnalysisResponse } from "@/lib/types";

interface InsightCardProps {
  analysis: BenchmarkAnalysisResponse;
  accountHandle: string;
}

export function InsightCard({ analysis, accountHandle }: InsightCardProps) {
  const router = useRouter();

  const handleReframe = () => {
    const params = new URLSearchParams({
      source: "benchmark",
      label: `@${accountHandle} 벤치마크 기반`,
      accountHandle,
      successFactors: analysis.success_factors
        .map((f) => f.factor)
        .join(", "),
      tips: analysis.benchmarking_tips
        .map((t) => t.tip)
        .join(", "),
    });
    router.push(`/reframe?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      {/* 요약 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">계정 분석 요약</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{analysis.account_summary}</p>
        </CardContent>
      </Card>

      {/* 성공 요인 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            성공 요인
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {analysis.success_factors.map((factor, i) => (
            <div key={i} className="space-y-1">
              <p className="text-sm font-medium">{factor.factor}</p>
              <p className="text-xs text-muted-foreground">
                {factor.description}
              </p>
              <p className="text-xs text-muted-foreground italic">
                근거: {factor.evidence}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 콘텐츠 패턴 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">콘텐츠 패턴</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              주요 포맷
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {analysis.content_patterns.top_formats.map((f, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {f}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              포스팅 빈도
            </p>
            <p className="text-sm">{analysis.content_patterns.posting_frequency}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">톤</p>
            <p className="text-sm">{analysis.content_patterns.tone}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              주요 주제
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {analysis.content_patterns.key_topics.map((t, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 벤치마킹 포인트 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            벤치마킹 포인트
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {analysis.benchmarking_tips.map((tip, i) => (
            <div key={i} className="space-y-1">
              <p className="text-sm font-medium">{tip.tip}</p>
              <p className="text-xs text-muted-foreground">
                {tip.how_to_apply}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button className="w-full gap-2" onClick={handleReframe}>
        <Sparkles className="h-4 w-4" />
        이 인사이트로 콘텐츠 만들기
      </Button>
    </div>
  );
}
