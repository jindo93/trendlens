"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Users } from "lucide-react";

interface ReframeFormProps {
  contextType?: "direct" | "trend" | "benchmark";
  contextLabel?: string;
  initialText?: string;
  onSubmit: (additionalRequest: string) => void;
  isLoading: boolean;
}

export function ReframeForm({
  contextType = "direct",
  contextLabel,
  initialText = "",
  onSubmit,
  isLoading,
}: ReframeFormProps) {
  const [additionalRequest, setAdditionalRequest] = useState(initialText);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(additionalRequest);
  };

  const contextIcon =
    contextType === "trend" ? (
      <TrendingUp className="h-4 w-4" />
    ) : contextType === "benchmark" ? (
      <Users className="h-4 w-4" />
    ) : (
      <Sparkles className="h-4 w-4" />
    );

  const contextBadgeText =
    contextType === "trend"
      ? "트렌드 기반"
      : contextType === "benchmark"
        ? "벤치마크 기반"
        : "내 채널 맞춤";

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          {contextIcon}
          <Badge variant="secondary">{contextBadgeText}</Badge>
          {contextLabel && (
            <span className="text-sm text-muted-foreground">
              {contextLabel}
            </span>
          )}
        </div>
        <CardTitle className="text-lg">콘텐츠 아이디어 생성</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Textarea
              placeholder="특별히 원하는 주제나 방향이 있다면 입력하세요 (선택사항)"
              value={additionalRequest}
              onChange={(e) => setAdditionalRequest(e.target.value)}
              rows={3}
            />
          </div>
          <Button type="submit" className="w-full gap-2" disabled={isLoading}>
            <Sparkles className="h-4 w-4" />
            {isLoading ? "아이디어를 생성하고 있어요..." : "콘텐츠 아이디어 생성"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
