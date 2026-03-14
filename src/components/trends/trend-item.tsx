"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ValueTypeBadge } from "@/components/shared/value-type-badge";
import { Sparkles } from "lucide-react";
import type { TrendItem as TrendItemType, ValueType } from "@/lib/types";

const momentumMap = {
  hot: { label: "급상승", emoji: "🔥" },
  rising: { label: "상승", emoji: "📈" },
  steady: { label: "유지", emoji: "➡️" },
};

export function TrendItem({ trend }: { trend: TrendItemType }) {
  const router = useRouter();
  const momentum = momentumMap[trend.momentum] || momentumMap.steady;

  const handleReframe = () => {
    const params = new URLSearchParams({
      source: "trend",
      label: trend.title,
      trendTitle: trend.title,
      trendDescription: trend.description,
      trendHashtags: trend.hashtags.join(","),
    });
    router.push(`/reframe?${params.toString()}`);
  };

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <ValueTypeBadge type={trend.value_type as ValueType} />
            <Badge variant="outline" className="text-xs">
              {momentum.emoji} {momentum.label}
            </Badge>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">{trend.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {trend.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {trend.hashtags.map((tag, i) => (
            <span key={i} className="text-xs text-primary">
              {tag}
            </span>
          ))}
        </div>

        {trend.content_formats && trend.content_formats.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {trend.content_formats.map((format, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {format}
              </Badge>
            ))}
          </div>
        )}

        <Button
          variant="outline"
          size="sm"
          className="w-full gap-1.5"
          onClick={handleReframe}
        >
          <Sparkles className="h-3.5 w-3.5" />
          이 트렌드로 콘텐츠 만들기
        </Button>
      </CardContent>
    </Card>
  );
}
