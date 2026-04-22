import Debug      "mo:core/Debug";
import List       "mo:core/List";
import VideoLib   "../lib/video";
import VideoTypes "../types/video";

mixin (
  videos      : List.List<VideoLib.VideoItem>,
  nextVideoId : Nat,
  liveStream  : VideoTypes.LiveStream,
) {
  // ── Live TV ─────────────────────────────────────────────────────────────

  public query func getLiveStream() : async VideoTypes.LiveStream {
    Debug.todo()
  };

  public shared func setLiveStream(stream : VideoTypes.LiveStream) : async () {
    Debug.todo()
  };

  // ── Videos ──────────────────────────────────────────────────────────────

  public query func getVideosByCategory(category : VideoTypes.Category) : async [VideoLib.VideoItem] {
    Debug.todo()
  };

  public query func getAllVideos() : async [VideoLib.VideoItem] {
    Debug.todo()
  };

  public shared func addVideo(
    title        : Text,
    thumbnailUrl : Text,
    videoUrl     : Text,
    category     : VideoTypes.Category,
  ) : async VideoLib.VideoId {
    Debug.todo()
  };

  public shared func deleteVideo(id : VideoLib.VideoId) : async () {
    Debug.todo()
  };
};
