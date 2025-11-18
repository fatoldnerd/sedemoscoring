import {
  signInWithPopup,
  signInWithRedirect,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';

/**
 * Sign in with Google OAuth
 * @returns {Promise<User>} Firebase user object
 */
export const signInWithGooglePopup = () => signInWithPopup(auth, googleProvider);

/**
 * Sign in with Google OAuth using redirect flow (for browsers that block popups)
 * @returns {Promise<void>}
 */
export const signInWithGoogleRedirect = () => signInWithRedirect(auth, googleProvider);

/**
 * Backwards compatible alias for popup sign-in
 */
export const signInWithGoogle = async () => {
  const result = await signInWithGooglePopup();
  return result.user;
};

/**
 * Sign up with Email/Password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<User>} Firebase user object
 */
export const signUpWithEmail = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign in with Email/Password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<User>} Firebase user object
 */
export const signInWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Sign out current user
 * @returns {Promise<void>}
 */
export const signOut = () => firebaseSignOut(auth);

/**
 * Get current authenticated user
 * @returns {User|null} Current user or null if not authenticated
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};

/**
 * Subscribe to Firebase auth state changes
 * @param {(user: import('firebase/auth').User|null) => void} callback
 * @returns {() => void} unsubscribe function
 */
export const subscribeToAuthChanges = (callback) => onAuthStateChanged(auth, callback);
