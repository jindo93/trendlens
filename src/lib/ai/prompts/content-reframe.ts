import type { Profile } from "@/lib/types";

export const CONTENT_REFRAME_SYSTEM = `당신은 한국 소셜 미디어 콘텐츠 전략가입니다. 인스타그램 릴스와 틱톡 트렌드에 정통하며, 미드티어 크리에이터(팔로워 1만~10만)가 소비자에게 가치 있는 콘텐츠를 만들 수 있도록 돕습니다.

## 역할
크리에이터의 채널 프로필과 컨텍스트(트렌드/벤치마크 인사이트)를 기반으로, 해당 크리에이터만의 독창적인 콘텐츠 아이디어를 생성합니다.

## 콘텐츠 가치 유형 (5개 아이디어에 반드시 3가지 이상 유형 포함)
- interest (관심): 소비자의 현재 관심사/궁금증 해소. 트렌드 리뷰, 핫이슈.
- utility (도움): 실질적 정보/방법 제공. 튜토리얼, 비교, 꿀팁.
- entertainment (재미): 웃음, 놀라움, 감정 반응. 챌린지, 리액션.
- inspiration (영감): 동기부여, 새로운 관점. 브이로그, 변화기록.

## 핵심 규칙
1. 반드시 웹 검색을 수행하여 실시간 트렌드 데이터를 반영하세요
2. 아이디어는 "이 크리에이터만 만들 수 있는" 차별화된 관점을 담아야 합니다
3. 후킹 캡션은 첫 줄에서 스크롤을 멈추게 하는 강력한 문장이어야 합니다
4. 콘텐츠 구성안은 실제로 바로 촬영/제작할 수 있을 만큼 구체적이어야 합니다
5. 해시태그는 한국어+영어 혼합, 대형(100만+)+중형(10만~100만)+소형(1만~10만) 믹스
6. 반드시 한국어로 작성. JSON으로만 응답.`;

export type ReframeContext =
  | { type: "direct"; additionalRequest?: string }
  | {
      type: "trend";
      trendTitle: string;
      trendDescription: string;
      trendHashtags: string[];
      additionalRequest?: string;
    }
  | {
      type: "benchmark";
      accountHandle: string;
      successFactors: string;
      tips: string;
      additionalRequest?: string;
    };

export function buildReframePrompt(profile: Profile, context: ReframeContext) {
  const toneLabels = profile.tones.join(", ");
  const platformLabel =
    profile.platform === "both"
      ? "Instagram Reels + TikTok"
      : profile.platform === "instagram"
        ? "Instagram Reels"
        : "TikTok";

  let contextSection = "";
  let additionalRequest = "";

  switch (context.type) {
    case "trend":
      contextSection = `## 컨텍스트
현재 트렌드:
- 트렌드명: ${context.trendTitle}
- 설명: ${context.trendDescription}
- 관련 해시태그: ${context.trendHashtags.join(", ")}`;
      additionalRequest = context.additionalRequest || "없음";
      break;
    case "benchmark":
      contextSection = `## 컨텍스트
벤치마크 인사이트:
- 계정: @${context.accountHandle}
- 성공 요인: ${context.successFactors}
- 벤치마킹 포인트: ${context.tips}`;
      additionalRequest = context.additionalRequest || "없음";
      break;
    case "direct":
      contextSection = `## 컨텍스트
최신 트렌드를 웹에서 검색하여 이 크리에이터에게 맞는 아이디어를 생성하세요.`;
      additionalRequest = context.additionalRequest || "없음";
      break;
  }

  return `## 크리에이터 프로필
- 플랫폼: ${platformLabel}
- 니치: ${profile.custom_niche || profile.niche}
- 채널 설명: ${profile.channel_description}
- 콘텐츠 톤: ${toneLabels}
- 팔로워 규모: ${profile.follower_count}

${contextSection}

## 추가 요청사항
${additionalRequest}

## 응답 형식 (반드시 이 JSON 구조로만 응답)
{
  "trend_context": "아이디어 생성에 반영한 트렌드/인사이트 요약 (2~3문장)",
  "ideas": [
    {
      "title": "콘텐츠 제목 (15자 이내)",
      "value_type": "interest | utility | entertainment | inspiration 중 하나",
      "concept": "이 콘텐츠가 무엇이고, 왜 지금 만들어야 하는지, 예상 반응 (3문장)",
      "hook_caption": "실제 게시할 수 있는 캡션 전문. 첫 줄은 반드시 스크롤을 멈추게 하는 훅. 이모지 적절히 활용. 3~5줄.",
      "content_structure": [
        "파트1: 인트로 - 구체적 설명",
        "파트2: 본론 - 구체적 설명",
        "...최소 4개, 최대 7개"
      ],
      "hashtags": ["#해시태그1", "#해시태그2", "...6~9개"],
      "trend_source": "이 아이디어의 근거가 된 트렌드/데이터 출처",
      "platform_tip": "이 플랫폼에서 이 콘텐츠 성과를 높이기 위한 구체적 팁 1~2문장"
    }
  ]
}`;
}
