"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ValueTypeBadge } from "@/components/shared/value-type-badge";
import { PlatformBadge } from "@/components/shared/platform-badge";
import { CopyButton } from "@/components/shared/copy-button";
import {
  Heart,
  MoreVertical,
  CalendarPlus,
  Bookmark,
  Trash2,
  Copy,
  Lightbulb,
  MapPin,
} from "lucide-react";
import type { ReframeIdea, ValueType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface IdeaCardProps {
  idea: ReframeIdea;
  platform: string;
  onSave?: () => void;
  onAddToCalendar?: () => void;
}

export function IdeaCard({ idea, platform, onSave, onAddToCalendar }: IdeaCardProps) {
  const [saved, setSaved] = useState(false);

  const handleCopyAll = async () => {
    const text = `${idea.title}

${idea.concept}

${idea.hook_caption}

콘텐츠 구성:
${idea.content_structure.map((s, i) => `${i + 1}. ${s}`).join("\n")}

${idea.hashtags.join(" ")}

💡 ${idea.platform_tip}
📌 출처: ${idea.trend_source}`;

    await navigator.clipboard.writeText(text);
    toast.success("전체 내용이 복사되었습니다.");
  };

  const handleSave = () => {
    setSaved(true);
    onSave?.();
    toast.success("아이디어가 저장되었습니다.");
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ValueTypeBadge type={idea.value_type as ValueType} />
            <PlatformBadge platform={platform} />
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleSave}
            >
              <Heart
                className={cn(
                  "h-4 w-4",
                  saved && "fill-red-500 text-red-500"
                )}
              />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent">
                <MoreVertical className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onAddToCalendar}>
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  캘린더에 추가
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSave}>
                  <Bookmark className="mr-2 h-4 w-4" />
                  아이디어 저장
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleCopyAll}>
                  <Copy className="mr-2 h-4 w-4" />
                  전체 복사
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <h3 className="text-lg font-semibold mt-2">{idea.title}</h3>
        <p className="text-sm text-muted-foreground">{idea.concept}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 후킹 캡션 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">
              후킹 캡션
            </span>
            <CopyButton text={idea.hook_caption} />
          </div>
          <div className="rounded-md bg-muted/50 p-3 text-sm whitespace-pre-wrap">
            {idea.hook_caption}
          </div>
        </div>

        <Separator />

        {/* 콘텐츠 구성안 */}
        <div>
          <span className="text-xs font-medium text-muted-foreground mb-2 block">
            콘텐츠 구성안
          </span>
          <ol className="space-y-1.5">
            {idea.content_structure.map((item, index) => (
              <li
                key={index}
                className="flex gap-2 text-sm"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <Separator />

        {/* 해시태그 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">
              해시태그
            </span>
            <CopyButton text={idea.hashtags.join(" ")} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {idea.hashtags.map((tag, index) => (
              <span
                key={index}
                className="text-xs text-primary hover:underline cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 팁 & 출처 */}
        <div className="space-y-1.5 text-xs text-muted-foreground">
          {idea.platform_tip && (
            <div className="flex items-start gap-1.5">
              <Lightbulb className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-500" />
              <span>{idea.platform_tip}</span>
            </div>
          )}
          {idea.trend_source && (
            <div className="flex items-start gap-1.5">
              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-500" />
              <span>출처: {idea.trend_source}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5"
          onClick={onAddToCalendar}
        >
          <CalendarPlus className="h-3.5 w-3.5" />
          캘린더에 추가
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5"
          onClick={handleCopyAll}
        >
          <Copy className="h-3.5 w-3.5" />
          전체 복사
        </Button>
      </CardFooter>
    </Card>
  );
}
