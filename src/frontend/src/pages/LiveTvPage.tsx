import { Clock, Eye, Play, Radio } from "lucide-react";
import { Layout } from "../components/Layout";
import { NewsCard } from "../components/NewsCard";
import { useLiveStream, useNewsData } from "../hooks/useNewsData";

export function LiveTvPage() {
  const liveStream = useLiveStream();
  const { latestArticles } = useNewsData();
  const sidebarArticles = latestArticles.slice(0, 6);

  return (
    <Layout showTicker={false}>
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live player area */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 w-8 red-accent-bar" />
              <h1 className="text-foreground font-display font-bold text-xl font-bengali">
                সরাসরি সম্প্রচার
              </h1>
              {liveStream.isLive && (
                <span className="flex items-center gap-1.5 bg-[#cc0000] text-white text-xs font-bold px-2 py-0.5 font-body uppercase tracking-widest rounded-sm">
                  <Radio size={10} className="animate-pulse" />
                  LIVE
                </span>
              )}
            </div>

            {/* Player */}
            <div
              className="relative bg-black rounded-sm overflow-hidden border border-border"
              style={{ aspectRatio: "16/9" }}
              data-ocid="live_tv.player"
            >
              <img
                src="/assets/generated/news-studio-hero.dim_1400x600.jpg"
                alt="সরাসরি সম্প্রচার"
                className="w-full h-full object-cover opacity-70"
              />
              {/* Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <button
                  type="button"
                  className="flex items-center justify-center w-16 h-16 rounded-full bg-[#cc0000] hover:bg-red-700 transition-colors shadow-2xl"
                  aria-label="ভিডিও চালু করুন"
                  data-ocid="live_tv.play_button"
                >
                  <Play size={24} fill="white" className="text-white ml-1" />
                </button>
                <p className="text-white/80 text-sm font-bengali mt-3">
                  ক্লিক করুন সরাসরি দেখতে
                </p>
              </div>

              {/* Live badge overlay */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/70 px-3 py-1.5 rounded-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#cc0000] animate-pulse" />
                <span className="text-white font-bold text-xs font-body uppercase tracking-widest">
                  সরাসরি
                </span>
              </div>

              {/* Viewer count */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/70 px-3 py-1.5 rounded-sm backdrop-blur-sm">
                <Eye size={12} className="text-white/70" />
                <span className="text-white/70 text-xs font-body">
                  {liveStream.viewerCount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Stream info */}
            <div
              className="mt-4 bg-card border border-border rounded-sm p-4"
              data-ocid="live_tv.stream_info"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-foreground font-bold font-bengali text-lg mb-1">
                    {liveStream.title}
                  </h2>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1 font-bengali">
                      <Clock size={12} />
                      {liveStream.program}
                    </span>
                    <span className="flex items-center gap-1 font-body">
                      <Eye size={12} />
                      {liveStream.viewerCount.toLocaleString()} দর্শক
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-[#cc0000] text-white text-xs font-bold px-3 py-1.5 rounded-sm font-body shrink-0">
                  <Radio size={11} className="animate-pulse" />
                  LIVE
                </div>
              </div>
            </div>

            {/* TV Schedule */}
            <div className="mt-6">
              <h3 className="text-foreground font-bold text-base font-body uppercase tracking-wide mb-4 flex items-center gap-2">
                <div className="h-0.5 w-6 red-accent-bar" />
                আজকের অনুষ্ঠান সূচি
              </h3>
              <div className="bg-card border border-border rounded-sm overflow-hidden">
                {[
                  { time: "০৮:০০", program: "সকালের সংবাদ", type: "সংবাদ" },
                  { time: "১০:০০", program: "দেশ ও জাতি", type: "টক শো" },
                  { time: "১২:০০", program: "দুপুরের সংবাদ", type: "সংবাদ" },
                  {
                    time: "১৪:০০",
                    program: "বিশেষ প্রতিবেদন",
                    type: "ডকুমেন্টারি",
                  },
                  { time: "১৭:০০", program: "বিকেলের খবর", type: "সংবাদ" },
                  {
                    time: "২০:০০",
                    program: "সন্ধ্যার সংবাদ",
                    type: "সংবাদ",
                    isActive: true,
                  },
                  { time: "২১:০০", program: "আলোচনা অনুষ্ঠান", type: "টক শো" },
                  { time: "২৩:০০", program: "রাতের সংবাদ", type: "সংবাদ" },
                ].map((item) => (
                  <div
                    key={item.time}
                    className={`flex items-center justify-between px-4 py-3 border-b border-border last:border-0 ${item.isActive ? "bg-[#cc0000]/10 border-l-2 border-l-[#cc0000]" : ""}`}
                    data-ocid={`live_tv.schedule_item.${item.time}`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-body text-sm font-bold tabular-nums ${item.isActive ? "text-[#cc0000]" : "text-muted-foreground"}`}
                      >
                        {item.time}
                      </span>
                      <span
                        className={`font-bengali text-sm font-medium ${item.isActive ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {item.program}
                      </span>
                    </div>
                    <span className="text-xs font-body text-muted-foreground">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-foreground font-bold text-sm uppercase tracking-wide font-body mb-4 flex items-center gap-2">
              <div className="h-0.5 w-6 red-accent-bar" />
              সর্বশেষ সংবাদ
            </h3>
            <div className="flex flex-col gap-3">
              {sidebarArticles.map((article, i) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  variant="horizontal"
                  index={i + 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
