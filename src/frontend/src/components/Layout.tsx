import type { ReactNode } from "react";
import { useNewsData } from "../hooks/useNewsData";
import { BreakingNewsTicker } from "./BreakingNewsTicker";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
  showTicker?: boolean;
}

export function Layout({ children, showTicker = true }: LayoutProps) {
  const { breakingHeadlines } = useNewsData();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      {showTicker && <BreakingNewsTicker headlines={breakingHeadlines} />}
      <main className="flex-1 bg-background">{children}</main>
      <Footer />
    </div>
  );
}
