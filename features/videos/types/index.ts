export interface YoutubeThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface YoutubeThumbnails {
  default?: YoutubeThumbnail;
  medium?: YoutubeThumbnail;
  high?: YoutubeThumbnail;
  standard?: YoutubeThumbnail;
  maxres?: YoutubeThumbnail;
}

export interface YoutubeVideoSnippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: YoutubeThumbnails;
  channelTitle: string;
  tags?: string[];
  categoryId: string;
  liveBroadcastContent: string;
}

export interface YoutubeVideoContentDetails {
  duration: string;     // ISO 8601 duration e.g. "PT15M30S"
  dimension: string;    // "2d" | "3d"
  definition: string;   // "hd" | "sd"
  caption: string;      // "true" | "false"
  licensedContent: boolean;
  projection: string;
}

export interface YoutubeVideoStatistics {
  viewCount: string;
  likeCount: string;
  favoriteCount: string;
  commentCount: string;
}

export interface Video {
  id: string;
  snippet: YoutubeVideoSnippet;
  contentDetails: YoutubeVideoContentDetails;
  statistics: YoutubeVideoStatistics;
  isShort?: boolean;
  viewCountNum?: number;
  likeCountNum?: number;
  commentCountNum?: number;
  favoriteCountNum?: number;
}

