import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const platformConfig: Record<string, { label: string; emoji: string; className: string }> = {
  instagram: {
    label: "Instagram",
    emoji: "📸",
    className: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950 dark:text-pink-300 dark:border-pink-800",
  },
  tiktok: {
    label: "TikTok",
    emoji: "🎵",
    className: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950 dark:text-cyan-300 dark:border-cyan-800",
  },
};

export function PlatformBadge({
  platform,
  className,
}: {
  platform: string;
  className?: string;
}) {
  const config = platformConfig[platform];
  if (!config) return null;

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.emoji} {config.label}
    </Badge>
  );
}
