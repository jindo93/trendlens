import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";

export function TrendBriefingCard({
  summary,
  generatedAt,
}: {
  summary: string;
  generatedAt?: string;
}) {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">트렌드 브리핑 요약</CardTitle>
          </div>
          {generatedAt && (
            <Badge variant="secondary" className="text-xs">
              {generatedAt}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{summary}</p>
      </CardContent>
    </Card>
  );
}
