import { useParams } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { NewsCard } from "../components/NewsCard";
import { useNewsData } from "../hooks/useNewsData";
import type { CategoryKey } from "../types/news";
import { CATEGORIES } from "../types/news";

const routeToCategoryKey: Record<string, CategoryKey> = {
  national: "national",
  international: "international",
  crime: "crime",
  politics: "politics",
  entertainment: "entertainment",
  "talk-show": "talkShow",
  sports: "sports",
  economy: "economy",
};

interface CategoryPageProps {
  categorySlug: string;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const { getArticlesByCategory } = useNewsData();
  const categoryKey = routeToCategoryKey[categorySlug] ?? "national";
  const categoryMeta = CATEGORIES.find((c) => c.key === categoryKey);
  const articles = getArticlesByCategory(categoryKey);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        {/* Category header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
          <div className="h-8 w-1.5 red-accent-bar rounded-sm" />
          <h1 className="text-foreground font-display font-bold text-2xl font-bengali">
            {categoryMeta?.labelBn ?? categorySlug}
          </h1>
          <span className="text-muted-foreground text-sm font-body ml-2">
            {articles.length}টি সংবাদ
          </span>
        </div>

        {articles.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="category.empty_state"
          >
            <div className="text-6xl mb-4">📰</div>
            <h2 className="text-foreground font-bengali text-xl font-semibold mb-2">
              কোনো সংবাদ নেই
            </h2>
            <p className="text-muted-foreground font-bengali">
              এই বিভাগে এখনো কোনো সংবাদ প্রকাশিত হয়নি।
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            data-ocid="category.articles_grid"
          >
            {articles.map((article, i) => (
              <NewsCard key={article.id} article={article} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
