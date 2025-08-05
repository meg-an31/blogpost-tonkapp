import { sync, DocumentId } from "@tonk/keepsync";
import { create } from "zustand";
import { User } from "./authStore";
import { Int } from "@automerge/automerge";

/*
export interface User {
  id: string;
  username: string;
  email?: string;
  createdAt: string;
  lastLoginAt?: string;
}
*/ 

export interface Comment {
    start: Int;
    end: Int;
    comment: string; 
    userid: string; 
}

export interface Post {
    userid: string;
    id: string; 
    title: string;
    text: string;
    comments: Comment[]; 
}

// Define the data structure
interface AllPostData {
  posts: Post[];
}


// Define the store state
interface PostState extends AllPostData {
    addPost: (post: Post) => void; 
    //viewPostsByUser: (user: User) => Post; 
}

// Create a synced store for todos
export const usePostStore = create<PostState>(
  sync(
    (set) => ({
        posts: [],
        addPost : (post: Post) => {
            set((state) => ({
                posts: [...state.posts, post],
              }));
        },
    }
  ),
    {
      // Unique document ID for this store
      docId: "post_basic" as DocumentId,
    }
  )
);