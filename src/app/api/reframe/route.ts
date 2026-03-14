import { streamText } from "ai";
import { model, webSearchTool } from "@/lib/ai/client";
import {
  CONTENT_REFRAME_SYSTEM,
  buildReframePrompt,
  type ReframeContext,
} from "@/lib/ai/prompts/content-reframe";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";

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
      .select("*")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return new Response("Profile not found", { status: 404 });
    }

    const body = await request.json();
    const context: ReframeContext = body.context || { type: "direct" };

    const userPrompt = buildReframePrompt(profile as Profile, context);

    const result = streamText({
      model,
      system: CONTENT_REFRAME_SYSTEM,
      messages: [{ role: "user", content: userPrompt }],
      tools: {
        web_search: webSearchTool,
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Reframe API error:", error);
    return new Response("AI 응답 생성에 실패했습니다. 다시 시도해주세요.", {
      status: 500,
    });
  }
}
