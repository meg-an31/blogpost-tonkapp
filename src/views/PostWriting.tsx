import React, { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { submitPost } from '../modules/posts';
import Navigation from '../components/Navigation';
import { useSessionStore } from '../stores/sessionStore';
import { usePostStore, Post } from '../stores/postStore';

/**
 * PostWriting view component
 * 
 * A view for creating and writing posts with text input and validation.
 * 
 * @example
 * <PostWriting />
 */
const PostWriting: React.FC = () => {
  const currentUser = useSessionStore((state) => state.currentUser);
  const [postText, setPostText] = useState('');
  const [postTitle, setPostTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const {addPost} = usePostStore();

  /**
   * Validates the post text for security issues
   */
  const validatePostText = (text: string): { isValid: boolean; error?: string } => {
    // Check for HTML tags
    const htmlTagRegex = /<[^>]*>/g;
    if (htmlTagRegex.test(text)) {
      return { isValid: false, error: 'HTML tags are not allowed for security reasons.' };
    }

    // Check for script tags (case insensitive)
    const scriptRegex = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
    if (scriptRegex.test(text)) {
      return { isValid: false, error: 'Script tags are not allowed for security reasons.' };
    }

    // Check for JavaScript events
    const jsEventRegex = /on\w+\s*=/gi;
    if (jsEventRegex.test(text)) {
      return { isValid: false, error: 'JavaScript events are not allowed for security reasons.' };
    }

    // Check for iframe tags
    const iframeRegex = /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi;
    if (iframeRegex.test(text)) {
      return { isValid: false, error: 'Iframe tags are not allowed for security reasons.' };
    }

    // Check for object tags
    const objectRegex = /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi;
    if (objectRegex.test(text)) {
      return { isValid: false, error: 'Object tags are not allowed for security reasons.' };
    }

    // Check for embed tags
    const embedRegex = /<embed\b[^>]*>/gi;
    if (embedRegex.test(text)) {
      return { isValid: false, error: 'Embed tags are not allowed for security reasons.' };
    }

    // Check for excessive length (prevent DOS attacks)
    if (text.length > 10000) {
      return { isValid: false, error: 'Post text is too long. Maximum 10,000 characters allowed.' };
    }

    // Check for empty or whitespace-only text
    if (!text.trim()) {
      return { isValid: false, error: 'Post text cannot be empty.' };
    }

    return { isValid: true };
  };

  /**
   * Handles post submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      setError('You must be logged in to create a post.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      // Validate the post text
      const validation = validatePostText(postText);
      if (!validation.isValid) {
        setError(validation.error || 'Invalid post text.');
        return;
      }
      if (!postTitle.trim()) {
        setError('Post title cannot be empty.');
        return;
      }

      // Call the submit subroutine
      const result = await submitPost(currentUser.id, postText.trim());
      
      if (result) {
        const newPost = {
          userid: currentUser.id,
          id: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          title: postTitle.trim(),
          text: postText.trim(),
          comments: [], 
        };
        addPost(newPost); 
        setSuccess('Post submitted successfully!');
        setPostText(''); // Clear the form
        setPostTitle(''); // Clear the title
      } else {
        setError('Failed to submit post.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Post submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  //document.documentElement.style.setProperty('--all-text-color', colorScheme.textColor);
    //document.documentElement.style.setProperty('--all-bg-color', colorScheme.backgroundColor);
    //document.documentElement.style.setProperty('--all-text-color', currentUser.colorScheme.textColor);
    //document.documentElement.style.setProperty('--all-bg-color', currentUser.colorScheme.backgroundColor);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="p-4 md:p-6 lg:p-8">
        <section className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Post Writing</h1>
              <p className="text-gray-600 mt-2">
                Upload your posts here.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Post Title Input */}
              <div>
                <label htmlFor="postTitle" className="block text-sm font-medium text-gray-700 mb-2">
                  Post Title
                </label>
                <input
                  id="postTitle"
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Enter a title for your post"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  maxLength={200}
                  disabled={isSubmitting}
                  required
                />
                <div className="mt-1 text-sm text-gray-500">
                  {postTitle.length}/200 characters
                </div>
              </div>
              {/* Post Text Input */}
              <div>
                <label htmlFor="postText" className="block text-sm font-medium text-gray-700 mb-2">
                  Write your post
                </label>
                <textarea
                  id="postText"
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder="Write your post here..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical"
                  rows={8}
                  maxLength={10000}
                  disabled={isSubmitting}
                />
                <div className="mt-1 text-sm text-gray-500">
                  {postText.length}/10,000 characters
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        {error}
                      </h3>
                    </div>
                  </div>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="rounded-md bg-green-50 p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">
                        {success}
                      </h3>
                    </div>
                  </div>
                </div>
              )}
              <div>
              <p>Be careful! Once writing has been uploaded it cannot be deleted.</p>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                
                <button
                  type="submit"
                  disabled={isSubmitting || !postText.trim() || !postTitle.trim()}
                  className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Post'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PostWriting; 