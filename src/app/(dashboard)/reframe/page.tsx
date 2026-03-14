"use client";

import { Suspense, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { ReframeForm } from "@/components/reframe/reframe-form";
import { IdeaCard } from "@/components/reframe/idea-card";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { toast } from "sonner";
import { extractJSON, stripCitations } from "@/lib/utils";
import type { ReframeResponse, ReframeIdea } from "@/lib/types";
import type { ReframeContext } from "@/lib/ai/prompts/content-reframe";

function ReframeContent() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [ideas, setIdeas] = useState<ReframeIdea[]>([]);
  const [trendContext, setTrendContext] = useState<string>("");

  // Determine context from URL params
  const contextType = (searchParams.get("source") as "trend" | "benchmark") || "direct";
  const contextLabel = searchParams.get("label") || undefined;

  // Build pre-fill text from URL params (strip citation tags)
  const initialText = (() => {
    if (contextType === "trend") {
      const title = stripCitations(searchParams.get("trendTitle") || "");
      const desc = stripCitations(searchParams.get("trendDescription") || "");
      const hashtags = stripCitations(searchParams.get("trendHashtags") || "");
      const parts = [];
      if (title) parts.push(`트렌드: ${title}`);
      if (desc) parts.push(desc);
      if (hashtags) parts.push(`해시태그: ${hashtags}`);
      return parts.join("\n");
    }
    if (contextType === "benchmark") {
      const handle = stripCitations(searchParams.get("accountHandle") || "");
      const factors = stripCitations(searchParams.get("successFactors") || "");
      const tips = stripCitations(searchParams.get("tips") || "");
      const parts = [];
      if (handle) parts.push(`벤치마크 계정: ${handle}`);
      if (factors) parts.push(`성공 요인: ${factors}`);
      if (tips) parts.push(`팁: ${tips}`);
      return parts.join("\n");
    }
    return "";
  })();

  const handleSubmit = useCallback(
    async (additionalRequest: string) => {
      setIsLoading(true);
      setIdeas([]);
      setTrendContext("");

      try {
        let context: ReframeContext;

        if (contextType === "trend") {
          context = {
            type: "trend",
            trendTitle: searchParams.get("trendTitle") || "",
            trendDescription: searchParams.get("trendDescription") || "",
            trendHashtags: searchParams.get("trendHashtags")?.split(",") || [],
            additionalRequest,
          };
        } else if (contextType === "benchmark") {
          context = {
            type: "benchmark",
            accountHandle: searchParams.get("accountHandle") || "",
            successFactors: searchParams.get("successFactors") || "",
            tips: searchParams.get("tips") || "",
            additionalRequest,
          };
        } else {
          context = {
            type: "direct",
            additionalRequest,
          };
        }

        const response = await fetch("/api/reframe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ context }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || "AI 응답 생성에 실패했습니다.");
        }

        const fullText = await response.text();
        const parsed = extractJSON<ReframeResponse>(fullText);

        if (parsed && parsed.ideas) {
          setIdeas(parsed.ideas);
          setTrendContext(parsed.trend_context || "");
          toast.success(`${parsed.ideas.length}개의 아이디어가 생성되었습니다!`);
        } else {
          toast.error(
            "AI 응답을 파싱할 수 없습니다. 다시 시도해주세요."
          );
        }
      } catch (error) {
        console.error("Reframe error:", error);
        toast.error("아이디어 생성에 실패했습니다. 다시 시도해주세요.");
      } finally {
        setIsLoading(false);
      }
    },
    [contextType, searchParams]
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI 콘텐츠 리프레이머</h1>
        <p className="text-muted-foreground mt-1">
          내 채널에 맞는 독창적인 콘텐츠 아이디어를 AI가 만들어드립니다
        </p>
      </div>

      <ReframeForm
        contextType={contextType}
        contextLabel={contextLabel}
        initialText={initialText}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />

      {isLoading && <LoadingSkeleton count={3} />}

      {!isLoading && trendContext && (
        <div className="rounded-lg bg-muted/50 p-4 text-sm">
          <p className="font-medium mb-1">아이디어 생성 배경</p>
          <p className="text-muted-foreground">{trendContext}</p>
        </div>
      )}

      {!isLoading && ideas.length > 0 && (
        <div className="space-y-4">
          {ideas.map((idea, index) => (
            <IdeaCard
              key={index}
              idea={idea}
              platform="instagram"
              onAddToCalendar={() => {
                toast.info("캘린더 기능은 곧 추가됩니다!");
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReframePage() {
  return (
    <Suspense fallback={<LoadingSkeleton count={3} />}>
      <ReframeContent />
    </Suspense>
  );
}
