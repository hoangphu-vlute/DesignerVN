import React from 'react';
import { X, Heart, Eye, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { DesignPost } from '../types';

interface PostModalProps {
  post: DesignPost | null;
  onClose: () => void;
}

const PostModal: React.FC<PostModalProps> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left: Image (Scrollable) */}
        <div className="w-full md:w-2/3 bg-gray-100 dark:bg-gray-950 overflow-y-auto no-scrollbar max-h-[40vh] md:max-h-full">
            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-auto object-contain"
            />
        </div>

        {/* Right: Info (Scrollable) */}
        <div className="w-full md:w-1/3 flex flex-col bg-white dark:bg-gray-900 border-l border-gray-100 dark:border-gray-800">
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight mb-2">
                  {post.title}
                </h2>
                <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                  <span>{post.createdAt}</span>
                  <span>•</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">{post.category}</span>
                </div>
              </div>
            </div>

            {/* Author */}
            <div className="flex items-center space-x-3 mb-8 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-white">{post.author.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Available for hire</p>
              </div>
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
                Follow
              </button>
            </div>

            {/* Description */}
            <div className="prose dark:prose-invert prose-sm mb-8">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {post.description}
              </p>
            </div>

            {/* Tools */}
            <div className="mb-8">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Tools Used</h4>
              <div className="flex flex-wrap gap-2">
                {post.tools.map(tool => (
                  <span key={tool} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-md">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Comments Preview */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Comments</h4>
              {post.comments.length > 0 ? (
                post.comments.map(comment => (
                  <div key={comment.id} className="mb-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-sm dark:text-gray-200">{comment.user.name}</span>
                      <span className="text-xs text-gray-400">{comment.createdAt}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{comment.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">No comments yet. Be the first!</p>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 md:p-6 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 sticky bottom-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-pink-50 dark:hover:bg-pink-900/20 text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 rounded-lg transition-colors group">
                  <Heart size={18} className="group-hover:fill-pink-600 transition-colors" />
                  <span className="font-medium">{post.likes}</span>
                </button>
                <button className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 transition-colors">
                   <Bookmark size={18} />
                </button>
              </div>
              
              <div className="flex items-center gap-2">
                 <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <Share2 size={18} />
                 </button>
                 <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-indigo-200 dark:shadow-none">
                   Get in touch
                 </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;