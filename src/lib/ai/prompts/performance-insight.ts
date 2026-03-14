import type { PerformanceRecord, ContentIdea } from "@/lib/types";

export const PERFORMANCE_INSIGHT_SYSTEM = `당신은 소셜 미디어 콘텐츠 성과 분석 전문가입니다. 크리에이터의 콘텐츠 성과 데이터를 분석하여 패턴을 발견하고, 다음 콘텐츠 전략을 제안합니다.

## 핵심 규칙
1. 데이터에 기반한 구체적 분석을 제공하세요
2. 실행 가능한 추천을 제공하세요
3. 반드시 한국어로 작성하세요
4. JSON으로만 응답하세요`;

export function buildPerformanceInsightPrompt(
  records: (PerformanceRecord & { idea?: ContentIdea | null })[],
  niche: string
) {
  const recordsSummary = records.map((r) => ({
    title: r.idea?.title || "제목 없음",
    value_type: r.idea?.value_type || "unknown",
    platform: r.platform,
    views: r.views,
    likes: r.likes,
    comments: r.comments,
    shares: r.shares,
    saves: r.saves,
    new_followers: r.new_followers,
    published_at: r.published_at,
  }));

  return `## 크리에이터 정보
- 니치: ${niche}
- 총 분석 대상: ${records.length}개 콘텐츠

## 성과 데이터
${JSON.stringify(recordsSummary, null, 2)}

## 분석 요청
위 성과 데이터를 분석하여 다음을 파악해주세요:
1. 전체 성과 분석 요약
2. 가장 성과가 좋은 콘텐츠 가치 유형
3. 발견된 패턴 (최소 3개)
4. 다음에 만들면 좋을 콘텐츠 제안 (3~5개)

## 응답 JSON 스키마
{
  "overall_analysis": "전체 성과 분석 요약",
  "best_performing_type": "가장 성과가 좋은 가치 유형",
  "patterns": [
    {
      "pattern": "발견된 패턴",
      "evidence": "근거",
      "recommendation": "다음 콘텐츠에 이렇게 적용하세요"
    }
  ],
  "next_content_suggestions": [
    "다음에 이런 콘텐츠를 만들어보세요: ..."
  ]
}`;
}
