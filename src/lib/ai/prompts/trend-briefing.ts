export const TREND_BRIEFING_SYSTEM = `한국 소셜 미디어 트렌드 분석가. 웹 검색으로 실시간 트렌드를 파악하고, 한국어 JSON으로만 응답.`;

export function buildTrendBriefingPrompt(niche: string, nicheLabel: string, platform: string) {
  const platformLabel = platform === "both" ? "인스타그램 릴스 + 틱톡" : platform === "instagram" ? "인스타그램 릴스" : "틱톡";
  return `${nicheLabel} ${platformLabel} 최신 트렌드를 검색하고, 급상승 중인 트렌드 5개를 아래 JSON으로 응답.

{"summary":"동향 요약 2문장","trends":[{"title":"트렌드명","description":"설명 1~2문장","source":"출처","momentum":"rising|hot|steady","hashtags":["#태그"],"value_type":"interest|utility|entertainment|inspiration","platforms":["instagram","tiktok"],"content_formats":["포맷"]}]}`;
}
