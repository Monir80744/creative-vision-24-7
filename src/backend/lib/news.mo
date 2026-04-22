import Debug "mo:core/Debug";
import List  "mo:core/List";
import Types "../types/news";

module {
  public type Article   = Types.Article;
  public type ArticleId = Types.ArticleId;
  public type Category  = Types.Category;

  /// Add a new article; returns assigned id.
  public func addArticle(
    articles     : List.List<Article>,
    nextId       : Nat,
    title        : Text,
    content      : Text,
    category     : Category,
    thumbnailUrl : Text,
    isBreaking   : Bool,
    isFeatured   : Bool,
  ) : Article {
    Debug.todo()
  };

  /// Return all articles in a given category, newest first.
  public func getByCategory(
    articles : List.List<Article>,
    category : Category,
  ) : [Article] {
    Debug.todo()
  };

  /// Return the N most recent articles across all categories.
  public func getLatest(
    articles : List.List<Article>,
    count    : Nat,
  ) : [Article] {
    Debug.todo()
  };

  /// Return breaking-news headline texts for the ticker.
  public func getBreakingHeadlines(articles : List.List<Article>) : [Text] {
    Debug.todo()
  };

  /// Return the single featured article, or null.
  public func getFeatured(articles : List.List<Article>) : ?Article {
    Debug.todo()
  };

  /// Delete an article by id.
  public func deleteArticle(
    articles : List.List<Article>,
    id       : ArticleId,
  ) : () {
    Debug.todo()
  };
};
