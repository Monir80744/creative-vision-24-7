import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type VideoId = bigint;
export interface VideoItem {
    id: VideoId;
    title: string;
    thumbnailUrl: string;
    category: Category;
    videoUrl: string;
}
export type ArticleId = bigint;
export interface Article {
    id: ArticleId;
    title: string;
    content: string;
    thumbnailUrl: string;
    isBreaking: boolean;
    isFeatured: boolean;
    timestamp: Timestamp;
    category: Category;
}
export interface LiveStream {
    title: string;
    isLive: boolean;
    streamUrl: string;
}
export enum Category {
    entertainment = "entertainment",
    crime = "crime",
    national = "national",
    international = "international",
    talkShow = "talkShow",
    politics = "politics"
}
export interface backendInterface {
    addArticle(title: string, content: string, category: Category, thumbnailUrl: string, isBreaking: boolean, isFeatured: boolean): Promise<ArticleId>;
    addVideo(title: string, thumbnailUrl: string, videoUrl: string, category: Category): Promise<VideoId>;
    deleteArticle(id: ArticleId): Promise<void>;
    deleteVideo(id: VideoId): Promise<void>;
    getAllVideos(): Promise<Array<VideoItem>>;
    getArticlesByCategory(category: Category): Promise<Array<Article>>;
    getBreakingHeadlines(): Promise<Array<string>>;
    getFeaturedArticle(): Promise<Article | null>;
    getLatestArticles(count: bigint): Promise<Array<Article>>;
    getLiveStream(): Promise<LiveStream>;
    getVideosByCategory(category: Category): Promise<Array<VideoItem>>;
    setLiveStream(stream: LiveStream): Promise<void>;
}
