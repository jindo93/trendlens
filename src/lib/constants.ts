export const NICHES = [
  { value: "beauty", label: "뷰티 / 스킨케어" },
  { value: "fashion", label: "패션 / 스타일" },
  { value: "food", label: "푸드 / 요리" },
  { value: "lifestyle", label: "라이프스타일 / 일상" },
  { value: "education", label: "교육 / 정보 / 자기계발" },
  { value: "fitness", label: "피트니스 / 건강" },
  { value: "travel", label: "여행" },
  { value: "tech", label: "테크 / IT" },
  { value: "custom", label: "직접 입력" },
] as const;

export const TONES = [
  { value: "friendly", label: "친근한", emoji: "😊" },
  { value: "professional", label: "전문적인", emoji: "🎯" },
  { value: "humorous", label: "유머러스한", emoji: "😄" },
  { value: "emotional", label: "감성적인", emoji: "💫" },
] as const;

export const VALUE_TYPES = [
  { value: "interest", label: "관심", emoji: "👀", color: "blue" },
  { value: "utility", label: "도움", emoji: "💡", color: "green" },
  { value: "entertainment", label: "재미", emoji: "🎉", color: "amber" },
  { value: "inspiration", label: "영감", emoji: "✨", color: "purple" },
] as const;

export const PLATFORMS = [
  { value: "instagram", label: "Instagram Reels", emoji: "📸" },
  { value: "tiktok", label: "TikTok", emoji: "🎵" },
  { value: "both", label: "둘 다", emoji: "📱" },
] as const;

export const FOLLOWER_RANGES = [
  { value: "1k-10k", label: "1,000 ~ 10,000" },
  { value: "10k-50k", label: "10,000 ~ 50,000" },
  { value: "50k-100k", label: "50,000 ~ 100,000" },
  { value: "100k+", label: "100,000+" },
] as const;

export const LOADING_MESSAGES = [
  "🔍 최신 트렌드를 검색하고 있어요...",
  "📊 인기 콘텐츠 패턴을 분석 중이에요...",
  "✨ 내 채널에 맞게 아이디어를 만들고 있어요...",
  "📝 후킹 캡션과 해시태그를 다듬고 있어요...",
];

export const CALENDAR_STATUS = [
  { value: "draft", label: "초안", color: "gray" },
  { value: "ready", label: "준비 완료", color: "blue" },
  { value: "published", label: "게시됨", color: "green" },
] as const;

export const NAV_ITEMS = [
  { href: "/trends", label: "트렌드 레이더", icon: "Flame" },
  { href: "/benchmark", label: "벤치마커", icon: "Search" },
  { href: "/reframe", label: "리프레이머", icon: "Sparkles", highlight: true },
  { href: "/calendar", label: "캘린더", icon: "CalendarDays" },
  { href: "/performance", label: "성과분석", icon: "BarChart3" },
] as const;
