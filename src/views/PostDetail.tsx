import React from 'react';
import { useParams } from 'react-router-dom';
import { usePostStore } from '../stores/postStore';
import Navigation from '../components/Navigation';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = usePostStore((state) => state.posts.find((p) => p.id === id));

  if (!post) {
    return <div className="max-w-2xl mx-auto p-4 text-red-600">Post not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <article className="prose prose-lg bg-white p-6 rounded shadow">
        {post.text} <br/>
        {post.userid}
      </article>
    </main>
    </div>
  );
};

export default PostDetail;