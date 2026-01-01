import React from 'react';
import { Heart, Eye } from 'lucide-react';
import { DesignPost } from '../types';

interface DesignCardProps {
  post: DesignPost;
  onClick: (post: DesignPost) => void;
}

const DesignCard: React.FC<DesignCardProps> = ({ post, onClick }) => {
  return (
    <div 
      className="group relative mb-6 break-inside-avoid rounded-2xl bg-white dark:bg-gray-800 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-indigo-900/10 border border-gray-100 dark:border-gray-700/50"
      onClick={() => onClick(post)}
    >
      <div className="relative overflow-hidden">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
           <h3 className="text-white font-semibold text-lg line-clamp-1">{post.title}</h3>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img 
              src={post.author.avatar} 
              alt={post.author.name} 
              className="w-6 h-6 rounded-full object-cover" 
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate max-w-[100px]">
              {post.author.name}
            </span>
          </div>
          
          <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-1 hover:text-red-500 transition-colors">
              <Heart size={14} className="group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye size={14} />
              <span>{Math.floor(post.views / 1000)}k</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;