import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Heart, MessageCircle, Share2, Bookmark, UserPlus } from "lucide-react";
import type { PerformanceRecord } from "@/lib/types";

export function StatsOverview({ records }: { records: PerformanceRecord[] }) {
  const total = records.length;
  const avgViews = total > 0
    ? Math.round(records.reduce((sum, r) => sum + r.views, 0) / total)
    : 0;
  const avgLikes = total > 0
    ? Math.round(records.reduce((sum, r) => sum + r.likes, 0) / total)
    : 0;
  const avgComments = total > 0
    ? Math.round(records.reduce((sum, r) => sum + r.comments, 0) / total)
    : 0;
  const totalShares = records.reduce((sum, r) => sum + r.shares, 0);
  const totalSaves = records.reduce((sum, r) => sum + r.saves, 0);
  const totalNewFollowers = records.reduce((sum, r) => sum + r.new_followers, 0);

  const stats = [
    { label: "총 콘텐츠", value: total, icon: Eye, suffix: "개" },
    { label: "평균 조회수", value: avgViews.toLocaleString(), icon: Eye, suffix: "" },
    { label: "평균 좋아요", value: avgLikes.toLocaleString(), icon: Heart, suffix: "" },
    { label: "평균 댓글", value: avgComments.toLocaleString(), icon: MessageCircle, suffix: "" },
    { label: "총 공유", value: totalShares.toLocaleString(), icon: Share2, suffix: "" },
    { label: "총 저장", value: totalSaves.toLocaleString(), icon: Bookmark, suffix: "" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-3 text-center">
            <stat.icon className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
            <p className="text-lg font-bold">
              {stat.value}{stat.suffix}
            </p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
