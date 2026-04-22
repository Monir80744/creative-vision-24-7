module {
  public type ArticleId = Nat;
  public type VideoId = Nat;
  public type Timestamp = Int;

  public type Category = {
    #national;       // জাতীয়
    #international;  // আন্তর্জাতিক
    #crime;          // অপরাধ
    #politics;       // রাজনীতি
    #entertainment;  // বিনোদন
    #talkShow;       // টক শো
  };
};
