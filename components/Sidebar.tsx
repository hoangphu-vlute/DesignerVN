import React from 'react';
import { MOCK_USERS, TRENDING_TAGS } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <div className="hidden lg:block w-80 shrink-0 space-y-8 pl-4">
      {/* Top Designers */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Top Designers</h3>
        <ul className="space-y-4">
          {MOCK_USERS.map((user) => (
            <li key={user.id} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">{user.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user.role}</p>
                </div>
              </div>
              <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                Follow
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Trending Tags */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/50 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Trending Tags</h3>
        <div className="flex flex-wrap gap-2">
          {TRENDING_TAGS.map((tag) => (
            <span 
              key={tag} 
              className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-all"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
      
      {/* Promo/Ad Space */}
      <div className="rounded-2xl p-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
        <h3 className="font-bold text-lg mb-2 relative z-10">Pro Membership</h3>
        <p className="text-indigo-100 text-sm mb-4 relative z-10">Get unlimited downloads and exclusive assets.</p>
        <button className="w-full py-2 bg-white text-indigo-600 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors relative z-10">
          Upgrade Now
        </button>
      </div>
    </div>
  );
};

export default Sidebar;