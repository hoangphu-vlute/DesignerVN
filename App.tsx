import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CategoryFilter from './components/CategoryFilter';
import Sidebar from './components/Sidebar';
import DesignCard from './components/DesignCard';
import PostModal from './components/PostModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import { MOCK_POSTS, MOCK_USERS } from './constants';
import { DesignPost, User } from './types';

function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPost, setSelectedPost] = useState<DesignPost | null>(null);
  
  // Data State
  const [posts, setPosts] = useState<DesignPost[]>(MOCK_POSTS);
  const [filteredPosts, setFilteredPosts] = useState<DesignPost[]>(MOCK_POSTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);

  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // View State
  const [view, setView] = useState<'home' | 'admin'>('home');

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Filter Logic
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(post => post.category === selectedCategory));
    }
  }, [selectedCategory, posts]);

  // Auth Handlers
  const handleLogin = (email: string, name?: string) => {
    // Mock Login Logic
    if (email.includes('admin')) {
      // Find admin user in mock data or create one
      const adminUser = users.find(u => u.isAdmin) || {
         id: 'admin',
         name: 'System Admin',
         email: 'admin@designhub.com',
         avatar: 'https://picsum.photos/seed/admin/100/100',
         isAdmin: true,
         role: 'Administrator'
      };
      setCurrentUser(adminUser);
      setView('admin'); // Redirect admin immediately
    } else {
      // Regular user logic
      const existingUser = users.find(u => u.email === email);
      const userToLogin = existingUser || {
        id: `user-${Date.now()}`,
        name: name || 'New User',
        email: email,
        avatar: `https://picsum.photos/seed/${email}/100/100`,
        role: 'Designer',
        isAdmin: false
      };
      
      if (!existingUser) {
        setUsers([...users, userToLogin]);
      }
      
      setCurrentUser(userToLogin);
      setView('home');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  };

  const handleDeletePost = (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updatedPosts = posts.filter(p => p.id !== postId);
      setPosts(updatedPosts);
      if (selectedPost && selectedPost.id === postId) {
        setSelectedPost(null);
      }
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300`}>
      <Navbar 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
        user={currentUser}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onNavigateToAdmin={() => setView('admin')}
        onNavigateHome={() => setView('home')}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        
        {view === 'admin' && currentUser?.isAdmin ? (
          <AdminDashboard 
            posts={posts} 
            users={users} 
            onDeletePost={handleDeletePost} 
          />
        ) : (
          <div className="flex flex-col lg:flex-row animate-in fade-in duration-300">
            {/* Main Feed Content */}
            <div className="flex-1 min-w-0">
              {/* Header Area */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                  Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Inspiration</span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400">The world’s best design portfolio community.</p>
                
                <div className="mt-6 border-b border-gray-200 dark:border-gray-800">
                  <CategoryFilter 
                    selectedCategory={selectedCategory} 
                    onSelectCategory={setSelectedCategory} 
                  />
                </div>
              </div>

              {/* Masonry Grid */}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {filteredPosts.map((post) => (
                  <DesignCard 
                    key={post.id} 
                    post={post} 
                    onClick={setSelectedPost} 
                  />
                ))}
              </div>

              {filteredPosts.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-gray-500 dark:text-gray-400 text-lg">No designs found in this category.</p>
                  <button 
                    onClick={() => setSelectedCategory('All')}
                    className="mt-4 text-indigo-600 font-medium hover:underline"
                  >
                    View all designs
                  </button>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <Sidebar />
          </div>
        )}
      </main>

      {/* Modals */}
      {selectedPost && (
        <PostModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;