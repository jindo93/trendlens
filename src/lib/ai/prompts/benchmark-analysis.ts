export const BENCHMARK_ANALYSIS_SYSTEM = `당신은 소셜 미디어 계정 분석 전문가입니다. 주어진 계정의 공개 정보를 검색하고, 콘텐츠 전략 관점에서 성공 요인을 분석합니다.

## 핵심 규칙
1. 반드시 웹 검색을 통해 실제 데이터를 기반으로 분석하세요
2. 한국어로 작성하세요
3. JSON으로만 응답하세요`;

export function buildBenchmarkAnalysisPrompt(
  accountHandle: string,
  platform: string,
  userNiche: string,
  userNicheLabel: string
) {
  return `## 분석 대상
- 계정: @${accountHandle} (${platform})
- 분석 요청자 니치: ${userNicheLabel} (${userNiche})

## 지시사항
이 계정을 검색하여 다음을 분석해주세요:
1. 이 계정의 주요 콘텐츠 주제와 스타일
2. 가장 인기 있는 콘텐츠의 공통 패턴
3. 포스팅 빈도와 전략적 특징
4. ${userNicheLabel} 크리에이터가 벤치마킹할 수 있는 구체적 포인트

반드시 웹 검색을 통해 실제 데이터를 기반으로 분석하세요.

## 응답 JSON 스키마
{
  "account_summary": "계정 개요 (2~3문장)",
  "success_factors": [
    {
      "factor": "성공 요인명",
      "description": "상세 설명",
      "evidence": "근거/출처"
    }
  ],
  "content_patterns": {
    "top_formats": ["카드뉴스", "릴스 등"],
    "posting_frequency": "주 N회 추정",
    "tone": "콘텐츠 톤 분석",
    "key_topics": ["주제1", "주제2"]
  },
  "benchmarking_tips": [
    {
      "tip": "벤치마킹 포인트",
      "how_to_apply": "내 채널에 이렇게 적용하세요"
    }
  ]
}`;
}
