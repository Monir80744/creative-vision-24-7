import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Facebook,
  Share2,
  Twitter,
  User,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { NewsCard } from "../components/NewsCard";
import { formatTimeAgo, useNewsData } from "../hooks/useNewsData";

interface ArticlePageProps {
  articleId: string;
}

export function ArticlePage({ articleId }: ArticlePageProps) {
  const { getArticleById, latestArticles } = useNewsData();
  const article = getArticleById(Number.parseInt(articleId, 10));
  const related = latestArticles
    .filter(
      (a) =>
        a.id !== Number.parseInt(articleId, 10) &&
        a.category === article?.category,
    )
    .slice(0, 4);

  if (!article) {
    return (
      <Layout>
        <div
          className="container mx-auto px-4 py-24 text-center"
          data-ocid="article.not_found"
        >
          <div className="text-6xl mb-4">📰</div>
          <h1 className="text-foreground font-display text-2xl font-bold mb-4 font-bengali">
            সংবাদটি খুঁজে পাওয়া যায়নি
          </h1>
          <Link
            to="/"
            className="text-[#cc0000] hover:underline font-bengali"
            data-ocid="article.back_home_link"
          >
            হোমপেজে ফিরুন
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main article */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-bengali mb-4 transition-colors"
              data-ocid="article.back_button"
            >
              <ArrowLeft size={14} />
              হোমপেজ
            </Link>

            <div
              className="bg-card border border-border rounded-sm overflow-hidden"
              data-ocid="article.content"
            >
              <div className="h-1 red-accent-bar" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant="destructive"
                    className="bg-[#cc0000] text-white text-[10px] font-body uppercase tracking-widest rounded-sm"
                  >
                    {article.categoryLabel}
                  </Badge>
                  {article.isBreaking && (
                    <Badge className="bg-black border border-[#cc0000] text-[#cc0000] text-[10px] font-body uppercase tracking-widest rounded-sm">
                      ব্রেকিং
                    </Badge>
                  )}
                </div>

                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight mb-4 font-bengali">
                  {article.title}
                </h1>

                <div className="flex items-center gap-4 mb-5 text-muted-foreground text-sm">
                  <div className="flex items-center gap-1.5 font-body">
                    <User size={13} />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-body">
                    <Clock size={13} />
                    <span>{formatTimeAgo(article.timestamp)}</span>
                  </div>
                  <span className="font-body">{article.readTime} মিনিট পড়া</span>
                </div>

                <Separator className="mb-5 bg-border" />

                <img
                  src={article.thumbnailUrl}
                  alt={article.title}
                  className="w-full h-64 md:h-80 object-cover rounded-sm mb-6"
                />

                <div className="prose prose-invert max-w-none">
                  <p className="text-foreground font-bengali text-lg leading-[1.9] mb-4 font-medium">
                    {article.excerpt}
                  </p>
                  <p className="text-muted-foreground font-bengali text-base leading-[1.9]">
                    {article.content}
                  </p>
                  <p className="text-muted-foreground font-bengali text-base leading-[1.9] mt-4">
                    এই সংবাদটি সম্পর্কে আরও বিস্তারিত তথ্যের জন্য আমাদের প্রতিনিধিরা
                    সংশ্লিষ্ট সূত্রের সাথে যোগাযোগ করছেন। সর্বশেষ আপডেটের জন্য Creative
                    Vision 24-7 এর সাথেই থাকুন।
                  </p>
                </div>

                <Separator className="my-5 bg-border" />

                {/* Share */}
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground text-sm font-bengali">
                    শেয়ার করুন:
                  </span>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-[#cc0000] text-sm transition-colors"
                    aria-label="Facebook"
                    data-ocid="article.share_facebook"
                  >
                    <Facebook size={16} />
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-[#cc0000] text-sm transition-colors"
                    aria-label="Twitter"
                    data-ocid="article.share_twitter"
                  >
                    <Twitter size={16} />
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-[#cc0000] text-sm transition-colors"
                    aria-label="Share"
                    data-ocid="article.share_general"
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - related */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-sm overflow-hidden sticky top-24">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-foreground font-bold text-sm uppercase tracking-wide font-body">
                  সম্পর্কিত সংবাদ
                </h3>
              </div>
              <div className="p-4 flex flex-col gap-0">
                {related.map((rel, i) => (
                  <Link
                    key={rel.id}
                    to="/article/$id"
                    params={{ id: rel.id.toString() }}
                    className="flex gap-3 group py-3 border-b border-border last:border-0"
                    data-ocid={`article.related_item.${i + 1}`}
                  >
                    <img
                      src={rel.thumbnailUrl}
                      alt={rel.title}
                      className="w-16 h-12 object-cover rounded-sm shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bengali text-foreground group-hover:text-[#cc0000] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </p>
                      <span className="text-muted-foreground text-xs font-body mt-1 block">
                        {formatTimeAgo(rel.timestamp)}
                      </span>
                    </div>
                  </Link>
                ))}
                {related.length === 0 && (
                  <p className="text-muted-foreground text-sm font-bengali py-4 text-center">
                    কোনো সম্পর্কিত সংবাদ নেই
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
