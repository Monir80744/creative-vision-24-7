import { Clock, Eye, Play } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import {
  formatTimeAgo,
  formatViewCount,
  useVideoData,
} from "../hooks/useNewsData";
import type { CategoryKey } from "../types/news";
import { CATEGORIES } from "../types/news";

const videoCategories = [
  { key: "all" as const, label: "সকল" },
  ...CATEGORIES.map((c) => ({ key: c.key, label: c.labelBn })),
];

export function VideoGalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | "all">(
    "all",
  );
  const { videos } = useVideoData();

  const filteredVideos =
    activeCategory === "all"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-0.5 w-8 red-accent-bar" />
          <h1 className="text-foreground font-display font-bold text-2xl font-bengali">
            ভিডিও গ্যালারি
          </h1>
        </div>

        {/* Category filter tabs */}
        <div
          className="flex flex-wrap gap-2 mb-6"
          data-ocid="video_gallery.category_filter"
        >
          {videoCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key as CategoryKey | "all")}
              className={`px-4 py-2 text-sm font-bengali rounded-sm transition-colors ${
                activeCategory === cat.key
                  ? "bg-[#cc0000] text-white font-bold"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[#cc0000]/40"
              }`}
              data-ocid={`video_gallery.filter.${cat.key}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Video grid */}
        {filteredVideos.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="video_gallery.empty_state"
          >
            <div className="text-6xl mb-4">🎬</div>
            <h2 className="text-foreground font-bengali text-xl font-semibold mb-2">
              কোনো ভিডিও নেই
            </h2>
            <p className="text-muted-foreground font-bengali">
              এই বিভাগে এখনো কোনো ভিডিও প্রকাশিত হয়নি।
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="video_gallery.grid"
          >
            {filteredVideos.map((video, i) => (
              <div
                key={video.id}
                className="group bg-card border border-border rounded-sm overflow-hidden news-card-hover hover:border-[#cc0000]/40 transition-all"
                data-ocid={`video_gallery.item.${i + 1}`}
              >
                {/* Thumbnail */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "16/9" }}
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <button
                      type="button"
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-[#cc0000]/90 hover:bg-[#cc0000] transition-colors opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-200"
                      aria-label="ভিডিও চালু করুন"
                      data-ocid={`video_gallery.play_button.${i + 1}`}
                    >
                      <Play
                        size={18}
                        fill="white"
                        className="text-white ml-0.5"
                      />
                    </button>
                  </div>
                  {/* Duration badge */}
                  <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-body px-1.5 py-0.5 rounded-sm">
                    {video.duration}
                  </span>
                </div>

                {/* Info */}
                <div className="p-3">
                  <span className="category-label block mb-1.5">
                    {CATEGORIES.find((c) => c.key === video.category)
                      ?.labelBn ?? video.category}
                  </span>
                  <h3 className="text-foreground font-bengali font-semibold text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[#cc0000] transition-colors">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-3 text-muted-foreground text-xs font-body">
                    <span className="flex items-center gap-1">
                      <Eye size={11} />
                      {formatViewCount(video.views)} ভিউ
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {formatTimeAgo(video.publishedAt)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
