import { streamText } from "ai";
import { lightModel, lightWebSearchTool } from "@/lib/ai/client";
import {
  TREND_BRIEFING_SYSTEM,
  buildTrendBriefingPrompt,
} from "@/lib/ai/prompts/trend-briefing";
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
      .select("niche, custom_niche, platform")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return new Response("Profile not found", { status: 404 });
    }

    const body = await request.json();
    const platformFilter = body.platform || profile.platform || "both";

    const nicheLabel =
      profile.custom_niche ||
      NICHES.find((n) => n.value === profile.niche)?.label ||
      profile.niche;

    const userPrompt = buildTrendBriefingPrompt(
      profile.niche,
      nicheLabel,
      platformFilter
    );

    const result = streamText({
      model: lightModel,
      system: TREND_BRIEFING_SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
      tools: {
        web_search: lightWebSearchTool,
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Trends API error:", error);
    return new Response("트렌드 브리핑 생성에 실패했습니다.", { status: 500 });
  }
}
