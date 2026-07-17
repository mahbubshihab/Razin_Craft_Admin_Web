import { Timestamp } from 'firebase/firestore';

export interface Product {
  id: string;
  name: string;
  description: string;
  price?: string;
  regularPrice?: string;
  sellPrice?: string;
  isActive: boolean;
  imageUrl?: string;
  createdAt: Timestamp;
}
