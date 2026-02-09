

export type PageType = 
  | 'home' 
  | 'wild-feed' 
  | 'nerd-circles' 
  | 'species-library' 
  | 'field-notes' 
  | 'field-trips' 
  | 'turning-pages' 
  | 'find-trails' 
  | 'get-involved' 
  | 'about' 
  | 'habitat' 
  | 'direct-notes';

export interface User {
  id: string;
  name: string;
  email?: string;
  avatar: string;
  coverImage: string;
  isOnline: boolean;
  habitatSummary: string;
  speciesOfInterest?: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  unreadCount: number;
  messages: Message[];
}

export interface Sighting {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  image?: string;
  video?: string;
  createdAt: number; 
  likes: number;
  comments: Comment[];
}

export interface FieldNote {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
  createdAt: number;
}

export interface Comment {
  id: string;
  authorName: string;
  content: string;
  timestamp: string;
}

export interface Trail {
  id: string;
  name: string;
  distance: string;
  description: string;
  tags: string[];
  imageUrl: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Free' | 'For Sale' | 'Classic' | 'Featured';
  price?: string;
  coverImage: string;
  summary: string;
  readLink?: string;
  sellerId?: string;
  sellerName?: string;
}

/**
 * Shared database constants for IndexedDB persistence
 */
export const DB_NAME = 'NatureNerdsDB';
export const STORE_NAME = 'AppData';
