"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";
import { NICHES, TONES, PLATFORMS, FOLLOWER_RANGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  const [displayName, setDisplayName] = useState("");
  const [platform, setPlatform] = useState("");
  const [niche, setNiche] = useState("");
  const [customNiche, setCustomNiche] = useState("");
  const [channelDescription, setChannelDescription] = useState("");
  const [selectedTones, setSelectedTones] = useState<string[]>([]);
  const [followerCount, setFollowerCount] = useState("");

  const toggleTone = (tone: string) => {
    setSelectedTones((prev) =>
      prev.includes(tone) ? prev.filter((t) => t !== tone) : [...prev, tone]
    );
  };

  const isValid =
    displayName &&
    platform &&
    niche &&
    (niche !== "custom" || customNiche) &&
    channelDescription &&
    selectedTones.length > 0 &&
    followerCount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("로그인이 필요합니다.");
      router.push("/login");
      return;
    }

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: displayName,
      platform,
      niche: niche === "custom" ? "custom" : niche,
      custom_niche: niche === "custom" ? customNiche : null,
      channel_description: channelDescription,
      tones: selectedTones,
      follower_count: followerCount,
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      toast.error("프로필 저장에 실패했습니다. 다시 시도해주세요.");
    } else {
      toast.success("프로필이 설정되었습니다!");
      router.push("/reframe");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">TrendLens</span>
          </div>
          <CardTitle>채널 프로필 설정</CardTitle>
          <CardDescription>
            AI가 맞춤 콘텐츠 전략을 제안할 수 있도록
            <br />
            채널 정보를 알려주세요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 디스플레이 네임 */}
            <div className="space-y-2">
              <Label htmlFor="displayName">디스플레이 네임</Label>
              <Input
                id="displayName"
                placeholder="채널명 또는 닉네임"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>

            {/* 플랫폼 */}
            <div className="space-y-2">
              <Label>주요 플랫폼</Label>
              <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="플랫폼을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {PLATFORMS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.emoji} {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* 니치 */}
            <div className="space-y-2">
              <Label>니치 (분야)</Label>
              <Select value={niche} onValueChange={(v) => v && setNiche(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="분야를 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {NICHES.map((n) => (
                    <SelectItem key={n.value} value={n.value}>
                      {n.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {niche === "custom" && (
                <Input
                  placeholder="분야를 직접 입력하세요"
                  value={customNiche}
                  onChange={(e) => setCustomNiche(e.target.value)}
                  className="mt-2"
                />
              )}
            </div>

            {/* 채널 설명 */}
            <div className="space-y-2">
              <Label htmlFor="channelDescription">채널 한 줄 설명</Label>
              <Textarea
                id="channelDescription"
                placeholder="예: 민감성 피부를 위한 스킨케어 정보를 쉽고 재미있게 전달하는 채널"
                value={channelDescription}
                onChange={(e) => setChannelDescription(e.target.value)}
                rows={3}
                required
              />
            </div>

            {/* 톤 */}
            <div className="space-y-2">
              <Label>콘텐츠 톤 (복수 선택 가능)</Label>
              <div className="flex flex-wrap gap-2">
                {TONES.map((tone) => (
                  <Badge
                    key={tone.value}
                    variant={
                      selectedTones.includes(tone.value) ? "default" : "outline"
                    }
                    className={cn(
                      "cursor-pointer select-none transition-colors",
                      selectedTones.includes(tone.value)
                        ? ""
                        : "hover:bg-accent"
                    )}
                    onClick={() => toggleTone(tone.value)}
                  >
                    {tone.emoji} {tone.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 팔로워 규모 */}
            <div className="space-y-2">
              <Label>팔로워 규모</Label>
              <Select value={followerCount} onValueChange={(v) => v && setFollowerCount(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="팔로워 수를 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {FOLLOWER_RANGES.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={!isValid || loading}
            >
              {loading ? "저장 중..." : "시작하기"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
