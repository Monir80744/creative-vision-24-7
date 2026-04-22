import Debug    "mo:core/Debug";
import List     "mo:core/List";
import NewsLib  "../lib/news";
import NewsTypes "../types/news";

mixin (
  articles   : List.List<NewsLib.Article>,
  nextArticleId : Nat,
) {
  // ── Read ────────────────────────────────────────────────────────────────

  public query func getArticlesByCategory(category : NewsTypes.Category) : async [NewsLib.Article] {
    Debug.todo()
  };

  public query func getLatestArticles(count : Nat) : async [NewsLib.Article] {
    Debug.todo()
  };

  public query func getBreakingHeadlines() : async [Text] {
    Debug.todo()
  };

  public query func getFeaturedArticle() : async ?NewsLib.Article {
    Debug.todo()
  };

  // ── Write ───────────────────────────────────────────────────────────────

  public shared func addArticle(
    title        : Text,
    content      : Text,
    category     : NewsTypes.Category,
    thumbnailUrl : Text,
    isBreaking   : Bool,
    isFeatured   : Bool,
  ) : async NewsLib.ArticleId {
    Debug.todo()
  };

  public shared func deleteArticle(id : NewsLib.ArticleId) : async () {
    Debug.todo()
  };
};
