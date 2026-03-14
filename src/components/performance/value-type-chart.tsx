"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VALUE_TYPES } from "@/lib/constants";
import type { PerformanceRecord } from "@/lib/types";

interface ValueTypeChartProps {
  records: PerformanceRecord[];
}

const VALUE_TYPE_COLORS: Record<string, string> = {
  interest: "bg-blue-500",
  utility: "bg-green-500",
  entertainment: "bg-amber-500",
  inspiration: "bg-purple-500",
};

export function ValueTypeChart({ records }: ValueTypeChartProps) {
  // Group records by value_type (from linked idea or default)
  const grouped = records.reduce<
    Record<string, { count: number; avgViews: number; avgLikes: number; avgComments: number }>
  >((acc, r) => {
    // Use a default if no idea linked
    const type = "unknown";
    if (!acc[type]) {
      acc[type] = { count: 0, avgViews: 0, avgLikes: 0, avgComments: 0 };
    }
    acc[type].count += 1;
    acc[type].avgViews += r.views;
    acc[type].avgLikes += r.likes;
    acc[type].avgComments += r.comments;
    return acc;
  }, {});

  // Calculate averages
  Object.keys(grouped).forEach((key) => {
    const g = grouped[key];
    g.avgViews = Math.round(g.avgViews / g.count);
    g.avgLikes = Math.round(g.avgLikes / g.count);
    g.avgComments = Math.round(g.avgComments / g.count);
  });

  // For the chart, show platform-based breakdown instead
  const platformStats = records.reduce<
    Record<string, { count: number; totalViews: number; totalLikes: number; totalComments: number }>
  >((acc, r) => {
    const p = r.platform;
    if (!acc[p]) {
      acc[p] = { count: 0, totalViews: 0, totalLikes: 0, totalComments: 0 };
    }
    acc[p].count += 1;
    acc[p].totalViews += r.views;
    acc[p].totalLikes += r.likes;
    acc[p].totalComments += r.comments;
    return acc;
  }, {});

  const maxViews = Math.max(
    ...Object.values(platformStats).map((s) => s.totalViews),
    1
  );

  const engagementByPlatform = Object.entries(platformStats).map(
    ([platform, stats]) => {
      const engagementRate =
        stats.totalViews > 0
          ? (((stats.totalLikes + stats.totalComments) / stats.totalViews) * 100).toFixed(1)
          : "0";
      return {
        platform,
        ...stats,
        avgViews: Math.round(stats.totalViews / stats.count),
        avgLikes: Math.round(stats.totalLikes / stats.count),
        engagementRate,
      };
    }
  );

  if (records.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">플랫폼별 성과 비교</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {engagementByPlatform.map((item) => (
          <div key={item.platform} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">
                {item.platform === "instagram" ? "📸 Instagram" : "🎵 TikTok"}
              </span>
              <span className="text-muted-foreground">
                {item.count}개 · 참여율 {item.engagementRate}%
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-12">조회</span>
                <div className="flex-1 h-4 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{
                      width: `${(item.totalViews / maxViews) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-mono w-16 text-right">
                  {item.avgViews.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-12">좋아요</span>
                <div className="flex-1 h-4 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full transition-all"
                    style={{
                      width: `${(item.totalLikes / maxViews) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs font-mono w-16 text-right">
                  {item.avgLikes.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}

        {records.length >= 3 && (
          <div className="pt-3 border-t">
            <h4 className="text-sm font-medium mb-2">가치유형별 분포</h4>
            <div className="flex gap-2 flex-wrap">
              {VALUE_TYPES.map((vt) => {
                const count = records.filter(() => false).length; // Would need idea linkage
                return (
                  <div
                    key={vt.value}
                    className="flex items-center gap-1.5 text-xs"
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${VALUE_TYPE_COLORS[vt.value]}`}
                    />
                    <span>
                      {vt.emoji} {vt.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              * 아이디어와 연결된 성과 기록이 쌓이면 가치유형별 분석이 가능합니다.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
