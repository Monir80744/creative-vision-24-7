import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { formatTimeAgo } from "../hooks/useNewsData";
import type { NewsArticle } from "../types/news";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "compact" | "horizontal";
  index?: number;
}

export function NewsCard({
  article,
  variant = "default",
  index = 0,
}: NewsCardProps) {
  if (variant === "compact") {
    return (
      <Link
        to="/article/$id"
        params={{ id: article.id.toString() }}
        className="flex gap-3 group py-3 border-b border-border last:border-0 hover:bg-secondary/30 px-2 -mx-2 rounded-sm transition-colors"
        data-ocid={`news.compact_item.${index}`}
      >
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-16 h-12 object-cover rounded-sm shrink-0"
        />
        <div className="min-w-0">
          <span className="category-label block mb-1">
            {article.categoryLabel}
          </span>
          <h4 className="text-foreground text-sm font-bengali font-semibold leading-snug line-clamp-2 group-hover:text-[#cc0000] transition-colors">
            {article.title}
          </h4>
          <span className="text-muted-foreground text-xs font-body mt-1 block">
            {formatTimeAgo(article.timestamp)}
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link
        to="/article/$id"
        params={{ id: article.id.toString() }}
        className="flex gap-4 group bg-card border border-border rounded-sm overflow-hidden hover:border-[#cc0000]/40 transition-all news-card-hover"
        data-ocid={`news.horizontal_item.${index}`}
      >
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-36 h-24 object-cover shrink-0"
        />
        <div className="p-3 min-w-0">
          <span className="category-label block mb-1">
            {article.categoryLabel}
          </span>
          <h3 className="text-foreground text-sm font-bengali font-semibold leading-snug line-clamp-2 group-hover:text-[#cc0000] transition-colors">
            {article.title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground text-xs font-body">
            <Clock size={11} />
            <span>{formatTimeAgo(article.timestamp)}</span>
          </div>
        </div>
      </Link>
    );
  }

  // default card
  return (
    <Link
      to="/article/$id"
      params={{ id: article.id.toString() }}
      className="group bg-card border border-border rounded-sm overflow-hidden flex flex-col news-card-hover hover:border-[#cc0000]/40 transition-all"
      data-ocid={`news.card.${index}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {article.isBreaking && (
          <span className="absolute top-2 left-2 bg-[#cc0000] text-white text-[10px] font-bold px-2 py-0.5 font-body uppercase tracking-widest">
            ব্রেকিং
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <span className="category-label block mb-1.5">
          {article.categoryLabel}
        </span>
        <h3 className="text-foreground font-bengali font-semibold text-base leading-snug line-clamp-2 mb-2 group-hover:text-[#cc0000] transition-colors">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm font-bengali leading-relaxed line-clamp-2 flex-1">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-body">
            <Clock size={11} />
            <span>{formatTimeAgo(article.timestamp)}</span>
          </div>
          <span className="text-muted-foreground text-xs font-body">
            {article.author}
          </span>
        </div>
      </div>
    </Link>
  );
}
