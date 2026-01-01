export interface User {
  id: string;
  name: string;
  avatar: string;
  role?: string;
  email?: string;
  isAdmin?: boolean;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  createdAt: string;
}

export interface DesignPost {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  author: User;
  likes: number;
  views: number;
  category: string;
  tools: string[];
  tags: string[];
  comments: Comment[];
  createdAt: string;
}

export type Category = 'All' | 'UI/UX' | 'Typography' | 'Branding' | 'Illustration' | '3D Art' | 'Mobile' | 'Web';

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}