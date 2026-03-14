"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flame,
  Search,
  Sparkles,
  CalendarDays,
  BarChart3,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  Flame,
  Search,
  Sparkles,
  CalendarDays,
  BarChart3,
  Settings,
};

const navItems = [
  { href: "/trends", label: "트렌드 레이더", icon: "Flame" as const },
  { href: "/benchmark", label: "벤치마커", icon: "Search" as const },
  {
    href: "/reframe",
    label: "리프레이머",
    icon: "Sparkles" as const,
    highlight: true,
  },
  { href: "/calendar", label: "캘린더", icon: "CalendarDays" as const },
  { href: "/performance", label: "성과분석", icon: "BarChart3" as const },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col md:fixed md:inset-y-0 border-r bg-card">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <span className="font-bold text-lg">TrendLens</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                item.highlight && !isActive && "text-primary font-semibold"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        <div className="my-4">
          <div className="border-t" />
        </div>

        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/settings"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          <Settings className="h-4 w-4" />
          설정
        </Link>
      </nav>
    </aside>
  );
}
