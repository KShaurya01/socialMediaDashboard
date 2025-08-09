// User types
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  avatar?: string;
  phone?: string;
  website?: string;
  company?: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address?: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}

// Post types
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
  reactions?: {
    likes: number;
    dislikes: number;
    love: number;
    haha: number;
    wow: number;
    sad: number;
    angry: number;
  };
  tags?: string[];
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Comment types
export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
  userId?: number;
}

// Authentication types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  PostDetail: { postId: number };
  CreatePost: undefined;
  Profile: { userId: number };
  Settings: undefined;
};

export type MainTabParamList = {
  Feed: undefined;
  Search: undefined;
  Create: undefined;
  Notifications: undefined;
  Profile: undefined;
};

// Form types
export interface CreatePostForm {
  title: string;
  body: string;
  tags: string[];
  imageUrl?: string;
}

// Analytics types
export interface AnalyticsData {
  totalPosts: number;
  totalUsers: number;
  engagementRate: number;
  topPosts: Post[];
  userGrowth: {
    date: string;
    users: number;
  }[];
  postActivity: {
    date: string;
    posts: number;
  }[];
}

// UI State types
export interface UIState {
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  searchQuery: string;
  selectedFilters: string[];
}

// Theme types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
}
