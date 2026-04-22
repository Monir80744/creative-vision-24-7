import CommonTypes "common";

module {
  public type VideoId  = CommonTypes.VideoId;
  public type Category = CommonTypes.Category;

  public type VideoItem = {
    id           : VideoId;
    title        : Text;
    thumbnailUrl : Text;
    videoUrl     : Text;
    category     : Category;
  };

  public type LiveStream = {
    streamUrl   : Text;
    title       : Text;
    isLive      : Bool;
  };
};
