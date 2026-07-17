import { Timestamp } from 'firebase/firestore';

export interface Video {
  id: string;
  title: string;
  url: string;
  type: 'long' | 'short';
  isPopular: boolean;
  createdAt: Timestamp;
}
