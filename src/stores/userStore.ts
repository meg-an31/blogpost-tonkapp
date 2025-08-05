import { sync, DocumentId } from "@tonk/keepsync";
import { create } from "zustand";
import { User } from "./authStore";

/*
export interface User {
  id: string;
  username: string;
  email?: string;
  createdAt: string;
  lastLoginAt?: string;
}
*/ 

// Define the data structure
interface AllUsersData {
  users: User[];
}

/**
 * Color scheme interface
 */
export interface ColorScheme {
    backgroundColor: string;
    textColor: string;
  }

// Define the store state
interface UsersState extends AllUsersData {
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  
  // Theme actions
  updateColorScheme: (scheme: Partial<ColorScheme>, user: User) => void;
}

/**
 * Default color scheme
 */
export const DEFAULT_COLOR_SCHEME: ColorScheme = {
    backgroundColor: '#ffffff',
    textColor: '#000000'
  };

// Create a synced store for todos
export const useUserStore = create<UsersState>(
  sync(
    (set) => ({
        users: [],
        addUser : (user: User) => {
            set((state) => ({
                users: [...state.users, user],
              }));
        },
        updateUser : (user: User) => {
            set((state) => ({
                users: state.users.map((u) => u.id === user.id ? user : u),
              }));
        },
        deleteUser : (id: string) => {
            set((state) => ({
                users: state.users.filter((user) => user.id !== id),
            }));
        },

    // Update color scheme
    updateColorScheme: (scheme: Partial<ColorScheme>, user: User) => {
      user.colorScheme = {
          ...user.colorScheme,
          ...scheme
        };
        set((state) => ({
            users: state.users.map((u) => u.id === user.id ? user : u),
          }));
      },
    }
  ),
    {
      // Unique document ID for this store
      docId: "profiles_colours" as DocumentId,
    }
  )
);