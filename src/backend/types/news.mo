import CommonTypes "common";

module {
  public type ArticleId = CommonTypes.ArticleId;
  public type Category  = CommonTypes.Category;
  public type Timestamp = CommonTypes.Timestamp;

  public type Article = {
    id           : ArticleId;
    title        : Text;   // Bengali title
    content      : Text;   // Bengali content
    category     : Category;
    timestamp    : Timestamp;
    thumbnailUrl : Text;
    isBreaking   : Bool;
    isFeatured   : Bool;
  };
};
