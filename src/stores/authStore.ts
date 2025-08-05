import { create } from 'zustand';
import { ColorScheme, DEFAULT_COLOR_SCHEME } from './userStore';
import { useSessionStore } from './sessionStore';

/**
 * Represents a user in the system
 */
export interface User {
  id: string;
  username: string;
  email?: string;
  createdAt: string;
  lastLoginAt?: string;
  colorScheme: ColorScheme;
}

export interface registerReturn {
  arr?: User,
  success: boolean
}

/**
 * Authentication state interface
 */
interface AuthState {
  // Authentication status
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  // Authentication actions
  login: (username: string, password: string, users: User[]) => Promise<boolean>;
  register: (username: string, password: string, users: User[], email?: string) => Promise<registerReturn>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // Login function
  login: async (username: string, password: string, users: User[]) => {
    set({ isLoading: true, error: null });
    try {
      const user = users.find(u => u.username === username);
      if (!user) {
        set({ isLoading: false, error: 'User not found' });
        return false;
      }
      // For demo purposes, accept any password for existing users
      const updatedUser = {
        ...user,
        lastLoginAt: new Date().toISOString()
      };
      await updateUserInternal(updatedUser);
      // Set user in session store
      useSessionStore.getState().setCurrentUser(updatedUser);
      set({
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
      return true;
    } catch (error) {
      set({ isLoading: false, error: 'Login failed. Please try again.' });
      return false;
    }
  },

  // Register function
  register: async (username: string, password: string, users: User[], email?: string) => {
    set({ isLoading: true, error: null });
    try {
      if (users.some(u => u.username === username)) {
        set({ isLoading: false, error: 'Username already exists' });
        return { arr: null, success: false };
      }
      const newUser: User = {
        id: generateUserId(),
        username,
        email,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        colorScheme: DEFAULT_COLOR_SCHEME
      };
      await addUserInternal(newUser);
      // Set user in session store
      useSessionStore.getState().setCurrentUser(newUser);
      set({
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
      return { arr: newUser, success: true };
    } catch (error) {
      set({ isLoading: false, error: 'Registration failed. Please try again.' });
      return { arr: null, success: false };
    }
  },

  // Logout function
  logout: () => {
    set({
      isAuthenticated: false,
      error: null
    });
    useSessionStore.getState().logout();
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  }
}));

// Helper functions for user storage (localStorage-based, not keepsync)
async function getUsersInternal(): Promise<User[]> {
  try {
    const usersJson = localStorage.getItem('auth_users');
    return usersJson ? JSON.parse(usersJson) : [];
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
}

async function addUserInternal(user: User): Promise<void> {
  try {
    const users = await getUsersInternal();
    users.push(user);
    localStorage.setItem('auth_users', JSON.stringify(users));
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
}

async function updateUserInternal(user: User): Promise<void> {
  try {
    const users = await getUsersInternal();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem('auth_users', JSON.stringify(users));
    }
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

function generateUserId(): string {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

