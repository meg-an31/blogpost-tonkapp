import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../../stores/postStore';

/**
 * Props for the PostViewer component.
 */
export interface PostViewerProps {
  /** Array of posts to display */
  posts: Post[];
}

/**
 * A component that displays a list of post titles.
 * Clicking a title navigates to the full post view.
 *
 * @example
 * <PostViewer posts={[{ id: '1', title: 'Hello', content: 'World' }]} />
 */
const PostViewer: React.FC<PostViewerProps> = ({ posts }) => (
  <div className="max-w-2xl mx-auto p-4">
    <ul className="space-y-4">
      {posts.map((post) => (
        <li key={post.id}>
          <Link
            to={`/posts/${post.id}`}
            className="block px-4 py-3 bg-white rounded shadow hover:bg-blue-50 transition-colors text-lg font-medium text-blue-700"
            aria-label={`View post: ${post.text}`}
          >
            {post.text} {post.id}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default PostViewer;