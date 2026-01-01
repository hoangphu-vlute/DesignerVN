import { DesignPost, User } from './types';

export const CATEGORIES = ['All', 'UI/UX', 'Typography', 'Branding', 'Illustration', '3D Art', 'Mobile', 'Web'];

export const TOOLS = ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Blender', 'Cinema 4D', 'Sketch'];

export const MOCK_USERS: User[] = [
  { id: 'u0', name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/100/100', role: 'System Admin', email: 'admin@designhub.com', isAdmin: true },
  { id: 'u1', name: 'Alex Morgan', avatar: 'https://picsum.photos/seed/u1/100/100', role: 'Product Designer', email: 'alex@designhub.com' },
  { id: 'u2', name: 'Sarah Jenkins', avatar: 'https://picsum.photos/seed/u2/100/100', role: 'Illustrator', email: 'sarah@designhub.com' },
  { id: 'u3', name: 'David Chen', avatar: 'https://picsum.photos/seed/u3/100/100', role: '3D Artist', email: 'david@designhub.com' },
  { id: 'u4', name: 'Emily White', avatar: 'https://picsum.photos/seed/u4/100/100', role: 'Brand Strategist', email: 'emily@designhub.com' },
];

export const MOCK_POSTS: DesignPost[] = [
  {
    id: 'p1',
    title: 'Fintech Dashboard Redesign',
    description: 'A clean, minimalist approach to financial data visualization. Focused on accessibility and dark mode clarity.',
    imageUrl: 'https://picsum.photos/seed/finance/800/600',
    author: MOCK_USERS[1],
    likes: 1240,
    views: 8500,
    category: 'UI/UX',
    tools: ['Figma', 'After Effects'],
    tags: ['Dashboard', 'Finance', 'Dark Mode'],
    createdAt: '2 hours ago',
    comments: [
      { id: 'c1', user: MOCK_USERS[2], content: 'Love the color palette!', createdAt: '1 hour ago' }
    ]
  },
  {
    id: 'p2',
    title: 'Neon Cyberpunk Typography',
    description: 'Experimental typography poster using custom glowing shaders.',
    imageUrl: 'https://picsum.photos/seed/neon/600/900',
    author: MOCK_USERS[2],
    likes: 856,
    views: 3200,
    category: 'Typography',
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Cyberpunk', 'Poster', 'Glow'],
    createdAt: '5 hours ago',
    comments: []
  },
  {
    id: 'p3',
    title: 'Eco Friendly Brand Identity',
    description: 'Complete branding kit for a sustainable coffee startup.',
    imageUrl: 'https://picsum.photos/seed/coffee/800/800',
    author: MOCK_USERS[4],
    likes: 2100,
    views: 12000,
    category: 'Branding',
    tools: ['Illustrator', 'InDesign'],
    tags: ['Branding', 'Logo', 'Green'],
    createdAt: '1 day ago',
    comments: []
  },
  {
    id: 'p4',
    title: 'Abstract 3D Shapes',
    description: 'Daily render exploring glass textures and light refraction.',
    imageUrl: 'https://picsum.photos/seed/3d/700/700',
    author: MOCK_USERS[3],
    likes: 3400,
    views: 15000,
    category: '3D Art',
    tools: ['Blender', 'Cycles'],
    tags: ['Abstract', 'Render', 'Glass'],
    createdAt: '3 hours ago',
    comments: []
  },
  {
    id: 'p5',
    title: 'Travel App Concept',
    description: 'Mobile application interface for booking spontaneous trips.',
    imageUrl: 'https://picsum.photos/seed/travel/400/800',
    author: MOCK_USERS[1],
    likes: 920,
    views: 4500,
    category: 'Mobile',
    tools: ['Figma'],
    tags: ['App', 'Travel', 'iOS'],
    createdAt: '6 hours ago',
    comments: []
  },
  {
    id: 'p6',
    title: 'Vintage Book Cover',
    description: 'Reimagining classic literature with a modern vintage aesthetic.',
    imageUrl: 'https://picsum.photos/seed/book/600/800',
    author: MOCK_USERS[2],
    likes: 430,
    views: 2100,
    category: 'Illustration',
    tools: ['Procreate'],
    tags: ['Book', 'Vintage', 'Texture'],
    createdAt: '12 hours ago',
    comments: []
  },
    {
    id: 'p7',
    title: 'SaaS Landing Page',
    description: 'High converting landing page for a new AI tool.',
    imageUrl: 'https://picsum.photos/seed/saas/900/600',
    author: MOCK_USERS[1],
    likes: 1500,
    views: 6700,
    category: 'Web',
    tools: ['Figma', 'Webflow'],
    tags: ['Landing Page', 'SaaS', 'Clean'],
    createdAt: '2 days ago',
    comments: []
  },
];

export const TRENDING_TAGS = ['Minimalist', 'Glassmorphism', 'AI Art', 'Retro', 'Pastel', 'Brutalism'];
