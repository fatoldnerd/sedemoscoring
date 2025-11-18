import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider } from './AuthContext';
import { useAuth } from '../hooks/useAuth';
import {
  signInWithGooglePopup,
  signInWithGoogleRedirect,
  signInWithEmail,
  signOut,
  subscribeToAuthChanges
} from '../services/authService';

vi.mock('../config/firebase', () => ({
  auth: {},
  db: {},
}));

vi.mock('../services/authService', () => ({
  subscribeToAuthChanges: vi.fn((callback) => {
    callback(null);
    return vi.fn();
  }),
  signInWithGooglePopup: vi.fn(() => Promise.resolve()),
  signInWithGoogleRedirect: vi.fn(() => Promise.resolve()),
  signInWithEmail: vi.fn(() => Promise.resolve()),
  signOut: vi.fn(() => Promise.resolve()),
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  getDoc: vi.fn(),
  setDoc: vi.fn(),
  serverTimestamp: vi.fn(),
}));

const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

describe('AuthProvider', () => {
  it('exposes login/logout helpers backed by authService', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      await result.current.loginWithGoogle();
    });
    expect(signInWithGooglePopup).toHaveBeenCalled();

    await act(async () => {
      await result.current.loginWithGoogle('redirect');
    });
    expect(signInWithGoogleRedirect).toHaveBeenCalled();

    await act(async () => {
      await result.current.loginWithEmail('user@example.com', 'password123');
    });
    expect(signInWithEmail).toHaveBeenCalledWith('user@example.com', 'password123');

    await act(async () => {
      await result.current.logout();
    });
    expect(signOut).toHaveBeenCalled();

    expect(subscribeToAuthChanges).toHaveBeenCalled();
  });
});

