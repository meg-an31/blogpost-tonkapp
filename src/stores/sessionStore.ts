import { create } from 'zustand';
import type { User } from './authStore';
import { getCurrentUser, saveCurrentUser, clearCurrentUser } from '../utils/session';

/**
 * Session state and actions for managing the current logged-in user.
 */
interface SessionState {
  /** The currently logged-in user, or null if not logged in */
  currentUser: User | null;
  /** Set the current user and persist to localStorage */
  setCurrentUser: (user: User | null) => void;
  /** Log out the user and clear from localStorage */
  logout: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentUser: getCurrentUser(),
  setCurrentUser: (user) => {
    set({ currentUser: user });
    if (user) saveCurrentUser(user);
    else clearCurrentUser();
  },
  logout: () => {
    set({ currentUser: null });
    clearCurrentUser();
  }
}));