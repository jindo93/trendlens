// ─── Database Table Types ───

export interface Profile {
  id: string;
  display_name: string | null;
  platform: "instagram" | "tiktok" | "both";
  niche: string;
  custom_niche: string | null;
  channel_description: string;
  tones: string[];
  follower_count: "1k-10k" | "10k-50k" | "50k-100k" | "100k+";
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface BenchmarkAccount {
  id: string;
  user_id: string;
  platform: "instagram" | "tiktok";
  account_handle: string;
  account_name: string | null;
  niche: string | null;
  notes: string | null;
  created_at: string;
}

export interface TrendBriefing {
  id: string;
  niche: string;
  platform: string;
  summary: string;
  trends: TrendItem[];
  generated_at: string;
  expires_at: string;
}

export interface TrendItem {
  title: string;
  description: string;
  source: string;
  momentum: "rising" | "hot" | "steady";
  hashtags: string[];
  value_type: ValueType;
  platforms: string[];
  content_formats: string[];
}

export interface ContentIdea {
  id: string;
  user_id: string;
  briefing_id: string | null;
  title: string;
  value_type: ValueType;
  concept: string;
  hook_caption: string;
  content_structure: string[];
  hashtags: string[];
  trend_source: string | null;
  platform_tip: string | null;
  platform: string;
  status: "new" | "saved" | "scheduled" | "published" | "archived";
  created_at: string;
}

export interface CalendarEntry {
  id: string;
  user_id: string;
  idea_id: string | null;
  title: string;
  platform: string;
  scheduled_date: string;
  scheduled_time: string | null;
  status: "draft" | "ready" | "published";
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PerformanceRecord {
  id: string;
  user_id: string;
  idea_id: string | null;
  calendar_entry_id: string | null;
  platform: string;
  post_url: string | null;
  published_at: string | null;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  new_followers: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface GenerationHistory {
  id: string;
  user_id: string;
  generation_type: "trend_briefing" | "reframe" | "benchmark_analysis";
  input_context: Record<string, unknown> | null;
  output_result: Record<string, unknown> | null;
  user_rating: number | null;
  was_used: boolean;
  created_at: string;
}

// ─── Value Types ───

export type ValueType = "interest" | "utility" | "entertainment" | "inspiration";
export type Platform = "instagram" | "tiktok" | "both";
export type Momentum = "rising" | "hot" | "steady";

// ─── AI Response Types ───

export interface TrendBriefingResponse {
  summary: string;
  trends: TrendItem[];
}

export interface BenchmarkAnalysisResponse {
  account_summary: string;
  success_factors: {
    factor: string;
    description: string;
    evidence: string;
  }[];
  content_patterns: {
    top_formats: string[];
    posting_frequency: string;
    tone: string;
    key_topics: string[];
  };
  benchmarking_tips: {
    tip: string;
    how_to_apply: string;
  }[];
}

export interface ReframeResponse {
  trend_context: string;
  ideas: ReframeIdea[];
}

export interface ReframeIdea {
  title: string;
  value_type: ValueType;
  concept: string;
  hook_caption: string;
  content_structure: string[];
  hashtags: string[];
  trend_source: string;
  platform_tip: string;
}

export interface PerformanceInsightResponse {
  overall_analysis: string;
  best_performing_type: string;
  patterns: {
    pattern: string;
    evidence: string;
    recommendation: string;
  }[];
  next_content_suggestions: string[];
}
