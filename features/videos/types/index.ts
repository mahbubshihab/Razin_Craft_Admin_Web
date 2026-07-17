import { Timestamp } from 'firebase/firestore';

export interface VideoThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface VideoThumbnails {
  default?: VideoThumbnail;
  medium?: VideoThumbnail;
  high?: VideoThumbnail;
  standard?: VideoThumbnail;
  maxres?: VideoThumbnail;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  type: 'long' | 'short';
  isPopular: boolean;
  createdAt: Timestamp;
  
  // Extended YouTube API Analytics & Metadata
  description?: string;
  publishedAt?: string; // ISO date string
  thumbnails?: VideoThumbnails;
  duration?: string;     // ISO 8601 duration e.g. "PT15M30S"
  definition?: string;   // "hd" | "sd"
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  tags?: string[];
}
