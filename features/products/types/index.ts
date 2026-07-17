import { Timestamp } from 'firebase/firestore';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  isActive: boolean;
  createdAt: Timestamp;
}
