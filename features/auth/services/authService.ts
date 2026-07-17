import { signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '../../../lib/firebaseClient';
import { LoginCredentials } from '../types';

export const loginAdmin = async (credentials: LoginCredentials): Promise<boolean> => {
  try {
    await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
    return true;
  } catch (error) {
    console.error('Auth login error:', error);
    return false;
  }
};

export const logoutAdmin = async (): Promise<boolean> => {
  try {
    await firebaseSignOut(auth);
    return true;
  } catch (error) {
    console.error('Auth logout error:', error);
    return false;
  }
};
