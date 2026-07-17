import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut as firebaseSignOut 
} from 'firebase/auth';
import { auth } from '../../../lib/firebaseClient';

const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async (): Promise<{ success: boolean; email?: string | null; error?: string }> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Strict validation: Only razincraft142@gmail.com can access the admin dashboard
    if (user.email === 'razincraft142@gmail.com') {
      return { success: true, email: user.email };
    } else {
      // Force sign out unauthorized email
      await firebaseSignOut(auth);
      return { 
        success: false, 
        error: 'অননুমোদিত ইমেইল! শুধুমাত্র razincraft142@gmail.com লগইন করতে পারবেন।' 
      };
    }
  } catch (error: any) {
    console.error('Google Sign-in error:', error);
    return { success: false, error: 'গুগল লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।' };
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
