import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Play, Radio, TrendingUp } from "lucide-react";
import { Layout } from "../components/Layout";
import { NewsCard } from "../components/NewsCard";
import {
  formatTimeAgo,
  useLiveStream,
  useNewsData,
} from "../hooks/useNewsData";

export function HomePage() {
  const { featuredArticle, latestArticles, breakingArticles } = useNewsData();
  const liveStream = useLiveStream();
  const gridArticles = latestArticles
    .filter((a) => a.id !== featuredArticle.id)
    .slice(0, 8);
  const sidebarArticles = latestArticles.slice(0, 6);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        {/* Hero + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Featured Article - large */}
          <div className="lg:col-span-3">
            <div
              className="relative bg-card border border-border rounded-sm overflow-hidden group news-card-hover"
              data-ocid="home.featured_article"
            >
              <div className="relative">
                <img
                  src={featuredArticle.thumbnailUrl}
                  alt={featuredArticle.title}
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute top-0 left-0 right-0 h-1 red-accent-bar" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-[#cc0000] text-white text-[10px] font-bold px-2 py-0.5 font-body uppercase tracking-widest">
                      ব্রেকিং নিউজ
                    </span>
                    <span className="category-label">
                      {featuredArticle.categoryLabel}
                    </span>
                  </div>
                  <h1 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight mb-3 font-bengali">
                    {featuredArticle.title}
                  </h1>
                  <p className="text-white/80 text-sm font-bengali leading-relaxed line-clamp-2 mb-4">
                    {featuredArticle.excerpt}
                  </p>
                  <Link
                    to="/article/$id"
                    params={{ id: featuredArticle.id.toString() }}
                    className="inline-flex items-center gap-2 bg-[#cc0000] hover:bg-red-700 text-white text-sm font-bold px-4 py-2 rounded-sm transition-colors font-bengali"
                    data-ocid="home.featured_read_more"
                  >
                    বিস্তারিত পড়ুন
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            {/* Breaking news panel */}
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              <div className="bg-[#cc0000] px-3 py-2 flex items-center gap-2">
                <Radio size={13} className="text-white animate-pulse" />
                <span className="text-white font-bold text-xs font-body uppercase tracking-widest">
                  ব্রেকিং নিউজ
                </span>
              </div>
              <div className="p-3">
                {breakingArticles.map((article, i) => (
                  <Link
                    key={article.id}
                    to="/article/$id"
                    params={{ id: article.id.toString() }}
                    className="flex items-start gap-2 py-2.5 border-b border-border last:border-0 group"
                    data-ocid={`home.breaking_item.${i + 1}`}
                  >
                    <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-[#cc0000]" />
                    <p className="text-sm font-bengali text-foreground group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular articles */}
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              <div className="px-3 py-2 border-b border-border flex items-center gap-2">
                <TrendingUp size={13} className="text-[#cc0000]" />
                <span className="text-foreground font-bold text-xs font-body uppercase tracking-wide">
                  জনপ্রিয়
                </span>
              </div>
              <div className="p-3">
                {sidebarArticles.slice(0, 4).map((article, i) => (
                  <Link
                    key={article.id}
                    to="/article/$id"
                    params={{ id: article.id.toString() }}
                    className="block py-2.5 border-b border-border last:border-0 group"
                    data-ocid={`home.popular_item.${i + 1}`}
                  >
                    <p className="text-sm font-bengali text-foreground group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </p>
                    <span className="text-muted-foreground text-xs font-body mt-1 block">
                      {formatTimeAgo(article.timestamp)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Live TV thumbnail */}
            <Link
              to="/live-tv"
              className="relative block bg-card border border-border rounded-sm overflow-hidden group news-card-hover"
              data-ocid="home.live_tv_widget"
            >
              <img
                src="/assets/generated/news-studio-hero.dim_1400x600.jpg"
                alt="সরাসরি সম্প্রচার"
                className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#cc0000] animate-pulse" />
                    <span className="text-white font-bold text-xs font-body uppercase tracking-widest">
                      সরাসরি
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#cc0000]/90 mx-auto">
                    <Play
                      size={16}
                      fill="white"
                      className="text-white ml-0.5"
                    />
                  </div>
                </div>
              </div>
              <div className="p-2 bg-black">
                <p className="text-white text-xs font-bengali line-clamp-1">
                  {liveStream.program}
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-0.5 w-8 red-accent-bar" />
          <h2 className="text-foreground font-display font-bold text-xl tracking-tight font-bengali">
            সর্বশেষ খবর
          </h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* News Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          data-ocid="home.news_grid"
        >
          {gridArticles.map((article, i) => (
            <NewsCard key={article.id} article={article} index={i + 1} />
          ))}
        </div>

        {/* Category sections */}
        {[
          { label: "রাজনীতি", key: "politics" as const, href: "/politics" },
          {
            label: "আন্তর্জাতিক",
            key: "international" as const,
            href: "/international",
          },
        ].map((section) => {
          const sectionArticles = latestArticles
            .filter((a) => a.category === section.key)
            .slice(0, 3);
          if (!sectionArticles.length) return null;
          return (
            <div key={section.key} className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-0.5 w-8 red-accent-bar" />
                  <h2 className="text-foreground font-display font-bold text-xl tracking-tight font-bengali">
                    {section.label}
                  </h2>
                </div>
                <Link
                  to={section.href as "/politics"}
                  className="text-[#cc0000] text-sm font-bengali hover:underline flex items-center gap-1"
                  data-ocid={`home.${section.key}_more_link`}
                >
                  আরও দেখুন <ChevronRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sectionArticles.map((article, i) => (
                  <NewsCard key={article.id} article={article} index={i + 1} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
