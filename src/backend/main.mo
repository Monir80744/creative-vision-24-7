import List       "mo:core/List";
import NewsLib    "lib/news";
import VideoLib   "lib/video";
import VideoTypes "types/video";
import NewsApi    "mixins/news-api";
import VideoApi   "mixins/video-api";

actor {
  // ── News state ──────────────────────────────────────────────────────────
  let articles      = List.empty<NewsLib.Article>();
  var nextArticleId : Nat = 0;

  // ── Video / Live TV state ───────────────────────────────────────────────
  let videos        = List.empty<VideoLib.VideoItem>();
  var nextVideoId   : Nat = 0;
  var liveStream    : VideoTypes.LiveStream = {
    streamUrl = "";
    title     = "Creative Vision 24-7 Live";
    isLive    = false;
  };

  include NewsApi(articles, nextArticleId);
  include VideoApi(videos, nextVideoId, liveStream);
};
