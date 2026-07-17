import { Timestamp } from 'firebase/firestore';

export interface Winner {
  id: string;
  name: string;
  eventName: string;
  prize: string;
  announcedAt: string; // date format yyyy-mm-dd
  createdAt: Timestamp;
}
