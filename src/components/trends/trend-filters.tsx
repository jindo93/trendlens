"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface TrendFiltersProps {
  platformFilter: string;
  onPlatformChange: (value: string) => void;
  valueTypeFilter: string;
  onValueTypeChange: (value: string) => void;
}

export function TrendFilters({
  platformFilter,
  onPlatformChange,
  valueTypeFilter,
  onValueTypeChange,
}: TrendFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="space-y-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          플랫폼
        </span>
        <ToggleGroup
          value={[platformFilter]}
          onValueChange={(v) => {
            const val = v[v.length - 1];
            if (val) onPlatformChange(val);
          }}
          size="sm"
        >
          <ToggleGroupItem value="all">전체</ToggleGroupItem>
          <ToggleGroupItem value="instagram">📸 Instagram</ToggleGroupItem>
          <ToggleGroupItem value="tiktok">🎵 TikTok</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="space-y-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          가치유형
        </span>
        <ToggleGroup
          value={[valueTypeFilter]}
          onValueChange={(v) => {
            const val = v[v.length - 1];
            if (val) onValueTypeChange(val);
          }}
          size="sm"
        >
          <ToggleGroupItem value="all">전체</ToggleGroupItem>
          <ToggleGroupItem value="interest">👀 관심</ToggleGroupItem>
          <ToggleGroupItem value="utility">💡 도움</ToggleGroupItem>
          <ToggleGroupItem value="entertainment">🎉 재미</ToggleGroupItem>
          <ToggleGroupItem value="inspiration">✨ 영감</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}
