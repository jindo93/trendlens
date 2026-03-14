"use client";

import { useState, useEffect } from "react";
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
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { LogOut, Save } from "lucide-react";
import { NICHES, TONES, PLATFORMS, FOLLOWER_RANGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Profile } from "@/lib/types";

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [displayName, setDisplayName] = useState("");
  const [platform, setPlatform] = useState("");
  const [niche, setNiche] = useState("");
  const [customNiche, setCustomNiche] = useState("");
  const [channelDescription, setChannelDescription] = useState("");
  const [selectedTones, setSelectedTones] = useState<string[]>([]);
  const [followerCount, setFollowerCount] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (data) {
        const profile = data as Profile;
        setDisplayName(profile.display_name || "");
        setPlatform(profile.platform || "");
        setNiche(profile.niche || "");
        setCustomNiche(profile.custom_niche || "");
        setChannelDescription(profile.channel_description || "");
        setSelectedTones(profile.tones || []);
        setFollowerCount(profile.follower_count || "");
      }
      setLoading(false);
    };
    loadProfile();
  }, [supabase]);

  const toggleTone = (tone: string) => {
    setSelectedTones((prev) =>
      prev.includes(tone) ? prev.filter((t) => t !== tone) : [...prev, tone]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        platform,
        niche: niche === "custom" ? "custom" : niche,
        custom_niche: niche === "custom" ? customNiche : null,
        channel_description: channelDescription,
        tones: selectedTones,
        follower_count: followerCount,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      toast.error("저장에 실패했습니다.");
    } else {
      toast.success("프로필이 업데이트되었습니다.");
    }
    setSaving(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-6">설정</h1>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 w-20 bg-muted rounded" />
                  <div className="h-10 bg-muted rounded" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold">설정</h1>

      <Card>
        <CardHeader>
          <CardTitle>채널 프로필</CardTitle>
          <CardDescription>
            AI가 맞춤 콘텐츠를 제안하는 데 사용됩니다
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="displayName">디스플레이 네임</Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>주요 플랫폼</Label>
              <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
                <SelectTrigger>
                  <SelectValue />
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

            <div className="space-y-2">
              <Label>니치 (분야)</Label>
              <Select value={niche} onValueChange={(v) => v && setNiche(v)}>
                <SelectTrigger>
                  <SelectValue />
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

            <div className="space-y-2">
              <Label htmlFor="channelDescription">채널 한 줄 설명</Label>
              <Textarea
                id="channelDescription"
                value={channelDescription}
                onChange={(e) => setChannelDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>콘텐츠 톤</Label>
              <div className="flex flex-wrap gap-2">
                {TONES.map((tone) => (
                  <Badge
                    key={tone.value}
                    variant={
                      selectedTones.includes(tone.value) ? "default" : "outline"
                    }
                    className={cn(
                      "cursor-pointer select-none transition-colors",
                      selectedTones.includes(tone.value) ? "" : "hover:bg-accent"
                    )}
                    onClick={() => toggleTone(tone.value)}
                  >
                    {tone.emoji} {tone.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>팔로워 규모</Label>
              <Select
                value={followerCount}
                onValueChange={(v) => v && setFollowerCount(v)}
              >
                <SelectTrigger>
                  <SelectValue />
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

            <Button type="submit" className="w-full gap-2" disabled={saving}>
              <Save className="h-4 w-4" />
              {saving ? "저장 중..." : "변경사항 저장"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>계정</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            className="w-full gap-2"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            로그아웃
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
