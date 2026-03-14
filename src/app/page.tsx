import Link from "next/link";
import { Sparkles, Flame, Search, CalendarDays, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: Flame,
    title: "트렌드 레이더",
    description: "AI가 실시간 트렌드를 검색하고 내 니치에 맞는 브리핑을 생성합니다.",
  },
  {
    icon: Search,
    title: "계정 벤치마커",
    description: "성공 계정의 콘텐츠 전략을 AI로 분석하고 벤치마킹 포인트를 제안받으세요.",
  },
  {
    icon: Sparkles,
    title: "AI 리프레이머",
    description: "트렌드와 벤치마크 인사이트를 내 채널 스타일에 맞게 리프레이밍합니다.",
  },
  {
    icon: CalendarDays,
    title: "콘텐츠 캘린더",
    description: "생성된 아이디어를 주간/월간 캘린더로 관리하고 실행까지 이어가세요.",
  },
  {
    icon: BarChart3,
    title: "성과 분석",
    description: "콘텐츠 성과를 기록하면 AI가 패턴을 분석하고 다음 전략을 제안합니다.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg">TrendLens</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                로그인
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">시작하기</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            트렌드를 발견하고
            <br />
            <span className="text-primary">나만의 콘텐츠</span>로 만드세요
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
            AI가 실시간 트렌드를 분석하고, 성공 계정을 벤치마킹하며,
            내 채널에 맞는 콘텐츠 아이디어를 생성합니다.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                무료로 시작하기
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            10K~100K 팔로워 크리에이터를 위한 AI 콘텐츠 전략 플랫폼
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30 px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">
            Discover → Reframe → Execute
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border bg-background p-6 space-y-3"
              >
                <feature.icon className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16">
        <div className="max-w-lg mx-auto text-center space-y-4">
          <h2 className="text-2xl font-bold">
            지금 바로 시작하세요
          </h2>
          <p className="text-muted-foreground">
            AI와 함께 더 스마트하게 콘텐츠를 기획하세요.
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2">
              무료로 시작하기
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3 w-3" />
            <span>TrendLens</span>
          </div>
          <span>AI-Powered Content Strategy Platform</span>
        </div>
      </footer>
    </div>
  );
}
