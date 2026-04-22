export type CategoryKey =
  | "national"
  | "international"
  | "crime"
  | "politics"
  | "entertainment"
  | "talkShow"
  | "sports"
  | "economy";

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: CategoryKey;
  categoryLabel: string;
  timestamp: number;
  thumbnailUrl: string;
  isBreaking: boolean;
  isFeatured: boolean;
  author: string;
  readTime: number;
}

export interface VideoItem {
  id: number;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  category: CategoryKey;
  duration: string;
  views: number;
  publishedAt: number;
}

export interface LiveStream {
  streamUrl: string;
  title: string;
  isLive: boolean;
  viewerCount: number;
  program: string;
}

export interface Category {
  key: CategoryKey;
  label: string;
  labelBn: string;
  href: string;
}

export const CATEGORIES: Category[] = [
  { key: "national", label: "National", labelBn: "জাতীয়", href: "/national" },
  { key: "politics", label: "Politics", labelBn: "রাজনীতি", href: "/politics" },
  { key: "economy", label: "Economy", labelBn: "অর্থনীতি", href: "/economy" },
  {
    key: "international",
    label: "International",
    labelBn: "আন্তর্জাতিক",
    href: "/international",
  },
  { key: "sports", label: "Sports", labelBn: "খেলাধুলা", href: "/sports" },
  {
    key: "entertainment",
    label: "Entertainment",
    labelBn: "বিনোদন",
    href: "/entertainment",
  },
  { key: "crime", label: "Crime", labelBn: "অপরাধ", href: "/crime" },
  { key: "talkShow", label: "Talk Show", labelBn: "টক শো", href: "/talk-show" },
];

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  national: "জাতীয়",
  politics: "রাজনীতি",
  economy: "অর্থনীতি",
  international: "আন্তর্জাতিক",
  sports: "খেলাধুলা",
  entertainment: "বিনোদন",
  crime: "অপরাধ",
  talkShow: "টক শো",
};
