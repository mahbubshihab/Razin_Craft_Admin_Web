import { Timestamp } from 'firebase/firestore';

export interface Registration {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  age: number;
  fathersName: string;
  mothersName: string;
  fathersProfession?: string;
  mothersProfession?: string;
  eventName: string;
  location: string;
  submittedAt: Timestamp;
}
