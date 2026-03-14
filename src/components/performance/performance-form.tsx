"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { Plus } from "lucide-react";

interface PerformanceFormProps {
  onAdd: (data: {
    platform: string;
    post_url: string;
    published_at: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    new_followers: number;
    notes: string;
  }) => void;
}

export function PerformanceForm({ onAdd }: PerformanceFormProps) {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState("instagram");
  const [postUrl, setPostUrl] = useState("");
  const [publishedAt, setPublishedAt] = useState("");
  const [views, setViews] = useState("");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");
  const [saves, setSaves] = useState("");
  const [newFollowers, setNewFollowers] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAdd({
      platform,
      post_url: postUrl,
      published_at: publishedAt || new Date().toISOString(),
      views: parseInt(views) || 0,
      likes: parseInt(likes) || 0,
      comments: parseInt(comments) || 0,
      shares: parseInt(shares) || 0,
      saves: parseInt(saves) || 0,
      new_followers: parseInt(newFollowers) || 0,
      notes,
    });

    setPostUrl("");
    setViews("");
    setLikes("");
    setComments("");
    setShares("");
    setSaves("");
    setNewFollowers("");
    setNotes("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="gap-2" />}>
        <Plus className="h-4 w-4" />
        성과 기록 추가
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>성과 기록 추가</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>플랫폼</Label>
            <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="instagram">📸 Instagram</SelectItem>
                <SelectItem value="tiktok">🎵 TikTok</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="postUrl">게시물 URL (선택)</Label>
            <Input
              id="postUrl"
              placeholder="https://..."
              value={postUrl}
              onChange={(e) => setPostUrl(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="publishedAt">게시일</Label>
            <Input
              id="publishedAt"
              type="date"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="views">조회수</Label>
              <Input
                id="views"
                type="number"
                placeholder="0"
                value={views}
                onChange={(e) => setViews(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="likes">좋아요</Label>
              <Input
                id="likes"
                type="number"
                placeholder="0"
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comments">댓글</Label>
              <Input
                id="comments"
                type="number"
                placeholder="0"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shares">공유</Label>
              <Input
                id="shares"
                type="number"
                placeholder="0"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="saves">저장</Label>
              <Input
                id="saves"
                type="number"
                placeholder="0"
                value={saves}
                onChange={(e) => setSaves(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newFollowers">신규 팔로워</Label>
              <Input
                id="newFollowers"
                type="number"
                placeholder="0"
                value={newFollowers}
                onChange={(e) => setNewFollowers(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">메모 (선택)</Label>
            <Textarea
              id="notes"
              placeholder="이 콘텐츠에 대한 메모"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
            />
          </div>

          <DialogFooter>
            <Button type="submit">기록 추가</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
