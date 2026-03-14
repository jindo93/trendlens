import { streamText } from "ai";
import { model, webSearchTool } from "@/lib/ai/client";
import {
  BENCHMARK_ANALYSIS_SYSTEM,
  buildBenchmarkAnalysisPrompt,
} from "@/lib/ai/prompts/benchmark-analysis";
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
    const { accountHandle, platform } = body;

    if (!accountHandle || !platform) {
      return new Response("Account handle and platform required", {
        status: 400,
      });
    }

    const nicheLabel =
      profile.custom_niche ||
      NICHES.find((n) => n.value === profile.niche)?.label ||
      profile.niche;

    const userPrompt = buildBenchmarkAnalysisPrompt(
      accountHandle,
      platform,
      profile.niche,
      nicheLabel
    );

    const result = streamText({
      model,
      system: BENCHMARK_ANALYSIS_SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
      tools: {
        web_search: webSearchTool,
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Benchmark API error:", error);
    return new Response("벤치마크 분석에 실패했습니다.", { status: 500 });
  }
}
