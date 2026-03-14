import { streamText } from "ai";
import { model } from "@/lib/ai/client";
import {
  PERFORMANCE_INSIGHT_SYSTEM,
  buildPerformanceInsightPrompt,
} from "@/lib/ai/prompts/performance-insight";
import { createClient } from "@/lib/supabase/server";
import { NICHES } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("niche, custom_niche")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return new Response("Profile not found", { status: 404 });
    }

    const body = await request.json();
    const records = body.records || [];

    if (records.length < 5) {
      return new Response("최소 5개의 성과 기록이 필요합니다.", {
        status: 400,
      });
    }

    const nicheLabel =
      profile.custom_niche ||
      NICHES.find((n) => n.value === profile.niche)?.label ||
      profile.niche;

    const userPrompt = buildPerformanceInsightPrompt(records, nicheLabel);

    const result = streamText({
      model,
      system: PERFORMANCE_INSIGHT_SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Performance API error:", error);
    return new Response("성과 인사이트 생성에 실패했습니다.", { status: 500 });
  }
}
