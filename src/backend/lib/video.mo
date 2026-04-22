import Debug "mo:core/Debug";
import List  "mo:core/List";
import Types "../types/video";

module {
  public type VideoItem  = Types.VideoItem;
  public type VideoId    = Types.VideoId;
  public type Category   = Types.Category;
  public type LiveStream = Types.LiveStream;

  /// Add a video item; returns it with assigned id.
  public func addVideo(
    videos       : List.List<VideoItem>,
    nextId       : Nat,
    title        : Text,
    thumbnailUrl : Text,
    videoUrl     : Text,
    category     : Category,
  ) : VideoItem {
    Debug.todo()
  };

  /// Return all videos in a given category.
  public func getByCategory(
    videos   : List.List<VideoItem>,
    category : Category,
  ) : [VideoItem] {
    Debug.todo()
  };

  /// Return all videos.
  public func getAll(videos : List.List<VideoItem>) : [VideoItem] {
    Debug.todo()
  };

  /// Delete a video by id.
  public func deleteVideo(
    videos : List.List<VideoItem>,
    id     : VideoId,
  ) : () {
    Debug.todo()
  };
};
