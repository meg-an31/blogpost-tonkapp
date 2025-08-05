import React from 'react';
import PostViewer from '../components/PostViewer';
import Navigation from '../components/Navigation';
import { Post, usePostStore } from '../stores/postStore';

const Browse: React.FC = () => {
    const {posts} = usePostStore();
  return (
    <div className="min-h-screen bg-gray-50">
    <Navigation />
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Browse Posts</h1>
      <div className="overflow-y-auto max-h-[60vh]">
        <PostViewer posts={posts} />
      </div>
    </main>
    </div>
  );
};

export default Browse;