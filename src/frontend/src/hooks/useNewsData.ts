import { useMemo } from "react";
import type {
  CategoryKey,
  LiveStream,
  NewsArticle,
  VideoItem,
} from "../types/news";

const MOCK_ARTICLES: NewsArticle[] = [
  {
    id: 1,
    title: "ঢাকায় নতুন মেট্রো রেল রুটের উদ্বোধন: যাতায়াতে বৈপ্লবিক পরিবর্তন",
    excerpt:
      "রাজধানী ঢাকায় নতুন মেট্রো রেল রুটের উদ্বোধন করা হয়েছে। এই রুটটি চালু হওয়ায় ঢাকার যানজট পরিস্থিতির উল্লেখযোগ্য উন্নতি হবে বলে কর্তৃপক্ষ আশা প্রকাশ করেছে।",
    content:
      "রাজধানী ঢাকায় নতুন মেট্রো রেল রুটের উদ্বোধন করা হয়েছে। প্রধানমন্ত্রী আজ সকালে আনুষ্ঠানিকভাবে এই রুটটি উদ্বোধন করেন। মেট্রোরেল কর্তৃপক্ষ জানিয়েছে, নতুন রুটটি উত্তরা থেকে মতিঝিল পর্যন্ত বিস্তৃত এবং এতে মোট ১৬টি স্টেশন রয়েছে। প্রতিদিন প্রায় পাঁচ লাখ যাত্রী এই রুটে যাতায়াত করতে পারবেন।",
    category: "national",
    categoryLabel: "জাতীয়",
    timestamp: Date.now() - 1000 * 60 * 30,
    thumbnailUrl: "/assets/generated/dhaka-metro-rail.dim_800x500.jpg",
    isBreaking: true,
    isFeatured: true,
    author: "করিম আহমেদ",
    readTime: 4,
  },
  {
    id: 2,
    title: "জাতীয় নির্বাচনের তফসিল ঘোষণার প্রস্তুতি চলছে",
    excerpt:
      "নির্বাচন কমিশন আসন্ন জাতীয় সংসদ নির্বাচনের তফসিল ঘোষণার প্রস্তুতি নিচ্ছে। সূত্র জানায়, আগামী মাসেই তফসিল ঘোষণা হতে পারে।",
    content:
      "নির্বাচন কমিশন সূত্রে জানা গেছে, আসন্ন দ্বাদশ জাতীয় সংসদ নির্বাচনের তফসিল ঘোষণার চূড়ান্ত প্রস্তুতি চলছে। প্রধান নির্বাচন কমিশনার সংবাদমাধ্যমকে জানিয়েছেন, সকল প্রস্তুতি প্রায় সম্পন্ন।",
    category: "politics",
    categoryLabel: "রাজনীতি",
    timestamp: Date.now() - 1000 * 60 * 60,
    thumbnailUrl: "/assets/generated/bangladesh-parliament.dim_800x500.jpg",
    isBreaking: true,
    isFeatured: false,
    author: "রহিমা বেগম",
    readTime: 3,
  },
  {
    id: 3,
    title: "বৈদেশিক মুদ্রার রিজার্ভে ইতিবাচক ধারা অব্যাহত",
    excerpt:
      "বাংলাদেশ ব্যাংকের তথ্য অনুযায়ী দেশের বৈদেশিক মুদ্রার রিজার্ভ বৃদ্ধি পাচ্ছে। রপ্তানি আয় ও রেমিট্যান্স প্রবাহ বৃদ্ধিই এর মূল কারণ।",
    content:
      "বাংলাদেশ ব্যাংকের সর্বশেষ তথ্য অনুযায়ী দেশের বৈদেশিক মুদ্রার রিজার্ভ ধারাবাহিকভাবে বৃদ্ধি পাচ্ছে। গত মাসের তুলনায় এই মাসে রিজার্ভ ৫০ কোটি ডলার বেড়েছে।",
    category: "economy",
    categoryLabel: "অর্থনীতি",
    timestamp: Date.now() - 1000 * 60 * 90,
    thumbnailUrl: "/assets/generated/dhaka-economy.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "আরিফ হোসেন",
    readTime: 5,
  },
  {
    id: 4,
    title: "ইউক্রেন যুদ্ধের সর্বশেষ পরিস্থিতি: আলোচনার সম্ভাবনা",
    excerpt:
      "ইউক্রেন-রাশিয়া যুদ্ধের সর্বশেষ পরিস্থিতিতে কূটনৈতিক আলোচনার নতুন সম্ভাবনা দেখা দিয়েছে। আন্তর্জাতিক মধ্যস্থতাকারীরা উভয় পক্ষের সাথে বৈঠক করছেন।",
    content:
      "ইউক্রেন যুদ্ধের দ্বিতীয় বছরে প্রবেশ করতে গিয়ে আন্তর্জাতিক সম্প্রদায় একটি কূটনৈতিক সমাধানের পথ খুঁজছে। জাতিসংঘ মহাসচিব উভয় পক্ষকে আলোচনার টেবিলে ফিরে আসার আহ্বান জানিয়েছেন।",
    category: "international",
    categoryLabel: "আন্তর্জাতিক",
    timestamp: Date.now() - 1000 * 60 * 120,
    thumbnailUrl: "/assets/generated/international-news.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "সালমা খাতুন",
    readTime: 6,
  },
  {
    id: 5,
    title: "এশিয়া কাপ ক্রিকেটে বাংলাদেশের দুর্দান্ত সম্ভাবনা",
    excerpt:
      "আসন্ন এশিয়া কাপ ক্রিকেট টুর্নামেন্টে বাংলাদেশ দলের সম্ভাবনা উজ্জ্বল। দলে নতুন মুখ ও অভিজ্ঞ খেলোয়াড়দের সমন্বয় দলকে শক্তিশালী করেছে।",
    content:
      "আসন্ন এশিয়া কাপ ক্রিকেটে বাংলাদেশ দলের সম্ভাবনা নিয়ে ক্রিকেট বিশেষজ্ঞরা আশাবাদী। দলের অধিনায়ক জানিয়েছেন, দল এবারের টুর্নামেন্টে শিরোপা জয়ের লক্ষ্যে প্রস্তুতি নিচ্ছে।",
    category: "sports",
    categoryLabel: "খেলাধুলা",
    timestamp: Date.now() - 1000 * 60 * 150,
    thumbnailUrl: "/assets/generated/bangladesh-cricket.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "নাসির উদ্দিন",
    readTime: 3,
  },
  {
    id: 6,
    title: "ঢাকায় সংঘবদ্ধ চাঁদাবাজ চক্র গ্রেফতার, উদ্ধার বিপুল অর্থ",
    excerpt:
      "রাজধানী ঢাকায় র‍্যাব অভিযানে বড় চাঁদাবাজ চক্র গ্রেফতার হয়েছে। অভিযানে বিপুল পরিমাণ নগদ অর্থ ও অস্ত্র উদ্ধার করা হয়েছে।",
    content:
      "র‍্যাব-১০ ঢাকার মিরপুর এলাকায় অভিযান চালিয়ে একটি সংঘবদ্ধ চাঁদাবাজ চক্রের ৮ সদস্যকে গ্রেফতার করেছে। তাদের কাছ থেকে নগদ ১৫ লাখ টাকা, দুটি অবৈধ অস্ত্র ও বিপুল পরিমাণ কার্তুজ উদ্ধার করা হয়েছে।",
    category: "crime",
    categoryLabel: "অপরাধ",
    timestamp: Date.now() - 1000 * 60 * 180,
    thumbnailUrl: "/assets/generated/news-studio-hero.dim_1400x600.jpg",
    isBreaking: true,
    isFeatured: false,
    author: "মিজান রহমান",
    readTime: 4,
  },
  {
    id: 7,
    title: "ঢাকা আন্তর্জাতিক চলচ্চিত্র উৎসবে বাংলাদেশের জয়",
    excerpt:
      "ঢাকা আন্তর্জাতিক চলচ্চিত্র উৎসবে বাংলাদেশের চলচ্চিত্র সেরা পুরস্কার অর্জন করেছে। পরিচালক ও অভিনয়শিল্পীরা এই অর্জনে অত্যন্ত খুশি।",
    content:
      "এবারের ঢাকা আন্তর্জাতিক চলচ্চিত্র উৎসবে বাংলাদেশের 'নদীর নাম মধুমতি' চলচ্চিত্রটি সেরা চলচ্চিত্রের পুরস্কার জিতেছে। পরিচালক রাফি মাহমুদ এই পুরস্কারকে বাংলাদেশের চলচ্চিত্র শিল্পের জন্য গর্বের মুহূর্ত বলে অভিহিত করেছেন।",
    category: "entertainment",
    categoryLabel: "বিনোদন",
    timestamp: Date.now() - 1000 * 60 * 240,
    thumbnailUrl: "/assets/generated/entertainment-news.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "তানিয়া আক্তার",
    readTime: 3,
  },
  {
    id: 8,
    title: "বিশেষ আলোচনা: বাংলাদেশের অর্থনৈতিক ভবিষ্যৎ",
    excerpt:
      "দেশের শীর্ষস্থানীয় অর্থনীতিবিদরা আলোচনা করেছেন আগামী দশকে বাংলাদেশের অর্থনীতির সম্ভাবনা ও চ্যালেঞ্জ নিয়ে।",
    content:
      "Creative Vision 24-7 এর বিশেষ আলোচনা অনুষ্ঠানে দেশের বিশিষ্ট অর্থনীতিবিদরা বাংলাদেশের আর্থিক ভবিষ্যৎ নিয়ে গভীর আলোচনা করেছেন। তারা মনে করেন, সঠিক পরিকল্পনা ও বাস্তবায়নে ২০৪১ সালের মধ্যে বাংলাদেশ উন্নত রাষ্ট্রে পরিণত হতে পারে।",
    category: "talkShow",
    categoryLabel: "টক শো",
    timestamp: Date.now() - 1000 * 60 * 300,
    thumbnailUrl: "/assets/generated/talk-show.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "শাহেদ কামাল",
    readTime: 8,
  },
  {
    id: 9,
    title: "গণভবনে বিদেশি কূটনীতিকদের সাথে প্রধানমন্ত্রীর বৈঠক",
    excerpt:
      "প্রধানমন্ত্রী গণভবনে বিভিন্ন দেশের কূটনীতিকদের সাথে দ্বিপাক্ষিক সম্পর্ক উন্নয়ন ও বিনিয়োগ নিয়ে বৈঠক করেছেন।",
    content:
      "প্রধানমন্ত্রী আজ গণভবনে ২০টি দেশের রাষ্ট্রদূত ও কূটনীতিকদের সাথে বৈঠক করেছেন। বৈঠকে বাংলাদেশে বিদেশি বিনিয়োগ আকর্ষণ, দ্বিপাক্ষিক বাণিজ্য বৃদ্ধি এবং কূটনৈতিক সম্পর্ক জোরদার করার বিষয়ে আলোচনা হয়েছে।",
    category: "politics",
    categoryLabel: "রাজনীতি",
    timestamp: Date.now() - 1000 * 60 * 360,
    thumbnailUrl: "/assets/generated/bangladesh-parliament.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "রফিকুল ইসলাম",
    readTime: 4,
  },
  {
    id: 10,
    title: "রোহিঙ্গা সংকট: বাংলাদেশের মানবিক অবদানের আন্তর্জাতিক স্বীকৃতি",
    excerpt:
      "রোহিঙ্গা শরণার্থীদের আশ্রয় দেওয়ায় বাংলাদেশের প্রশংসা করেছে জাতিসংঘ। আন্তর্জাতিক সম্প্রদায় এই মানবিক উদ্যোগকে সাধুবাদ জানিয়েছে।",
    content:
      "জাতিসংঘ শরণার্থী সংস্থা (ইউএনএইচসিআর) বাংলাদেশের রোহিঙ্গা আশ্রয় নীতির প্রশংসা করে বিশেষ স্বীকৃতি প্রদান করেছে। বাংলাদেশ বিশ্বের বৃহত্তম শরণার্থী শিবির পরিচালনা করছে।",
    category: "international",
    categoryLabel: "আন্তর্জাতিক",
    timestamp: Date.now() - 1000 * 60 * 420,
    thumbnailUrl: "/assets/generated/international-news.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "নাজমুন নাহার",
    readTime: 5,
  },
  {
    id: 11,
    title: "সাইবার অপরাধ: ডিজিটাল প্রতারণায় মোকাবেলায় নতুন আইন",
    excerpt:
      "ডিজিটাল প্রতারণা ও সাইবার অপরাধ রোধে সরকার নতুন আইন প্রণয়নের উদ্যোগ নিয়েছে। এই আইনে কঠোর শাস্তির বিধান থাকবে।",
    content:
      "সাইবার অপরাধের ক্রমবর্ধমান প্রবণতা রোধে সরকার একটি কঠোর আইন প্রণয়নের পরিকল্পনা গ্রহণ করেছে। আইনমন্ত্রী জানিয়েছেন, নতুন আইনে সাইবার প্রতারণার জন্য সর্বোচ্চ ১০ বছরের কারাদণ্ডের বিধান রাখা হবে।",
    category: "crime",
    categoryLabel: "অপরাধ",
    timestamp: Date.now() - 1000 * 60 * 480,
    thumbnailUrl: "/assets/generated/news-studio-hero.dim_1400x600.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "বাহার উদ্দিন",
    readTime: 4,
  },
  {
    id: 12,
    title: "বাংলাদেশ-ভারত সম্পর্ক: নতুন অধ্যায়ের সূচনা",
    excerpt:
      "বাংলাদেশ ও ভারতের মধ্যে নতুন দ্বিপাক্ষিক চুক্তি স্বাক্ষরিত হয়েছে। এই চুক্তি দুই দেশের সম্পর্ককে নতুন উচ্চতায় নিয়ে যাবে বলে মনে করা হচ্ছে।",
    content:
      "বাংলাদেশ ও ভারত সরকারের মধ্যে কানেক্টিভিটি, বাণিজ্য এবং সাংস্কৃতিক বিনিময় সংক্রান্ত একটি নতুন দ্বিপাক্ষিক চুক্তি স্বাক্ষরিত হয়েছে। উভয় দেশের পররাষ্ট্রমন্ত্রী এই চুক্তিকে ঐতিহাসিক বলে আখ্যায়িত করেছেন।",
    category: "international",
    categoryLabel: "আন্তর্জাতিক",
    timestamp: Date.now() - 1000 * 60 * 540,
    thumbnailUrl: "/assets/generated/international-news.dim_800x500.jpg",
    isBreaking: false,
    isFeatured: false,
    author: "ফারজানা ইসলাম",
    readTime: 5,
  },
];

const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 1,
    title: "মেট্রো রেলের নতুন রুট: সরাসরি উদ্বোধন অনুষ্ঠান",
    thumbnailUrl: "/assets/generated/dhaka-metro-rail.dim_800x500.jpg",
    videoUrl: "#",
    category: "national",
    duration: "45:22",
    views: 128500,
    publishedAt: Date.now() - 1000 * 60 * 30,
  },
  {
    id: 2,
    title: "বাংলাদেশের ক্রিকেট: এশিয়া কাপের প্রস্তুতি",
    thumbnailUrl: "/assets/generated/bangladesh-cricket.dim_800x500.jpg",
    videoUrl: "#",
    category: "sports",
    duration: "32:15",
    views: 95200,
    publishedAt: Date.now() - 1000 * 60 * 120,
  },
  {
    id: 3,
    title: "অর্থনৈতিক বিশ্লেষণ: রিজার্ভ পরিস্থিতি ও ভবিষ্যৎ",
    thumbnailUrl: "/assets/generated/dhaka-economy.dim_800x500.jpg",
    videoUrl: "#",
    category: "economy",
    duration: "28:40",
    views: 62300,
    publishedAt: Date.now() - 1000 * 60 * 200,
  },
  {
    id: 4,
    title: "বিশেষ সাক্ষাৎকার: পররাষ্ট্রমন্ত্রীর সাথে আলাপ",
    thumbnailUrl: "/assets/generated/talk-show.dim_800x500.jpg",
    videoUrl: "#",
    category: "talkShow",
    duration: "55:10",
    views: 41800,
    publishedAt: Date.now() - 1000 * 60 * 300,
  },
  {
    id: 5,
    title: "ঢাকা চলচ্চিত্র উৎসব: পুরস্কার বিতরণী অনুষ্ঠান",
    thumbnailUrl: "/assets/generated/entertainment-news.dim_800x500.jpg",
    videoUrl: "#",
    category: "entertainment",
    duration: "1:02:33",
    views: 88600,
    publishedAt: Date.now() - 1000 * 60 * 400,
  },
  {
    id: 6,
    title: "রোহিঙ্গা সংকট: কক্সবাজার থেকে বিশেষ প্রতিবেদন",
    thumbnailUrl: "/assets/generated/international-news.dim_800x500.jpg",
    videoUrl: "#",
    category: "international",
    duration: "38:55",
    views: 73400,
    publishedAt: Date.now() - 1000 * 60 * 500,
  },
];

const LIVE_STREAM: LiveStream = {
  streamUrl: "#",
  title: "Creative Vision 24-7 সরাসরি সম্প্রচার",
  isLive: true,
  viewerCount: 42380,
  program: "সন্ধ্যার সংবাদ",
};

const BREAKING_HEADLINES: string[] = [
  "জাতীয় নির্বাচনের তফসিল ঘোষণার প্রস্তুতি চলছে",
  "ঢাকায় নতুন মেট্রো রেল রুটের উদ্বোধন",
  "বৈদেশিক মুদ্রার রিজার্ভে ইতিবাচক ধারা অব্যাহত",
  "র‍্যাব অভিযানে চাঁদাবাজ চক্র গ্রেফতার",
  "এশিয়া কাপে বাংলাদেশের প্রস্তুতি চূড়ান্ত",
  "বাংলাদেশ-ভারত নতুন দ্বিপাক্ষিক চুক্তি স্বাক্ষর",
];

export function useNewsData() {
  const featuredArticle = useMemo(
    () => MOCK_ARTICLES.find((a) => a.isFeatured) ?? MOCK_ARTICLES[0],
    [],
  );

  const breakingArticles = useMemo(
    () => MOCK_ARTICLES.filter((a) => a.isBreaking),
    [],
  );

  const latestArticles = useMemo(
    () => [...MOCK_ARTICLES].sort((a, b) => b.timestamp - a.timestamp),
    [],
  );

  const getArticlesByCategory = (category: CategoryKey) =>
    MOCK_ARTICLES.filter((a) => a.category === category);

  const getArticleById = (id: number) => MOCK_ARTICLES.find((a) => a.id === id);

  return {
    articles: MOCK_ARTICLES,
    featuredArticle,
    breakingArticles,
    latestArticles,
    getArticlesByCategory,
    getArticleById,
    breakingHeadlines: BREAKING_HEADLINES,
  };
}

export function useLiveStream(): LiveStream {
  return LIVE_STREAM;
}

export function useVideoData() {
  const getAllVideos = () => MOCK_VIDEOS;
  const getVideosByCategory = (category: CategoryKey) =>
    MOCK_VIDEOS.filter((v) => v.category === category);

  return { videos: MOCK_VIDEOS, getAllVideos, getVideosByCategory };
}

export function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days} দিন আগে`;
  if (hours > 0) return `${hours} ঘণ্টা আগে`;
  if (mins > 0) return `${mins} মিনিট আগে`;
  return "এইমাত্র";
}

export function formatViewCount(count: number): string {
  if (count >= 100000) return `${(count / 100000).toFixed(1)} লক্ষ`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
}
