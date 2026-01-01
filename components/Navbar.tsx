import React, { useState, useRef, useEffect } from 'react';
import { Search, Upload, Bell, Moon, Sun, Menu, LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateHome?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  isDarkMode, 
  toggleTheme, 
  user, 
  onLoginClick, 
  onLogout,
  onNavigateToAdmin,
  onNavigateHome
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="p-2 -ml-2 rounded-md lg:hidden text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              <Menu size={24} />
            </button>
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={onNavigateHome}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                D
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white hidden sm:block">
                DesignHub
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-full leading-5 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                placeholder="Search for inspiration..."
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {user ? (
              <>
                <button className="p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 rounded-full transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900"></span>
                </button>

                <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
                  <Upload size={16} />
                  <span>Upload</span>
                </button>

                {/* User Dropdown */}
                <div className="relative" ref={menuRef}>
                  <div 
                    className="h-9 w-9 rounded-full bg-gradient-to-br from-pink-400 to-indigo-500 p-0.5 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                    <img 
                      className="h-full w-full rounded-full object-cover border-2 border-white dark:border-gray-900" 
                      src={user.avatar} 
                      alt="User avatar" 
                    />
                  </div>

                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                        {user.isAdmin && <span className="mt-1 inline-block text-[10px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 px-2 py-0.5 rounded-full font-bold uppercase">Admin</span>}
                      </div>

                      <div className="py-1">
                        {user.isAdmin && (
                          <button 
                            onClick={() => {
                              if(onNavigateToAdmin) onNavigateToAdmin();
                              setIsMenuOpen(false);
                            }}
                            className="flex w-full items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            <LayoutDashboard size={16} className="mr-2" />
                            Admin Dashboard
                          </button>
                        )}
                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                          <UserIcon size={16} className="mr-2" />
                          Profile
                        </a>
                      </div>

                      <div className="border-t border-gray-100 dark:border-gray-700 pt-1">
                        <button 
                          onClick={() => {
                            onLogout();
                            setIsMenuOpen(false);
                          }}
                          className="flex w-full items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10"
                        >
                          <LogOut size={16} className="mr-2" />
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                 <button 
                  onClick={onLoginClick}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Log In
                </button>
                <button 
                   onClick={onLoginClick}
                   className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-full shadow-lg shadow-indigo-200 dark:shadow-none transition-all"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;