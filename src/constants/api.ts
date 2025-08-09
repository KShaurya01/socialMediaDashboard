// API Base URLs
export const API_BASE_URLS = {
  JSON_PLACEHOLDER: 'https://jsonplaceholder.typicode.com',
  DUMMY_JSON: 'https://dummyjson.com',
} as const;

// JSONPlaceholder Endpoints
export const JSON_PLACEHOLDER_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
  COMMENTS: '/comments',
  POST_BY_ID: (id: number) => `/posts/${id}`,
  USER_BY_ID: (id: number) => `/users/${id}`,
  COMMENTS_BY_POST: (postId: number) => `/posts/${postId}/comments`,
} as const;

// DummyJSON Endpoints
export const DUMMY_JSON_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
  POSTS_SEARCH: '/posts/search',
  USER_BY_ID: (id: number) => `/users/${id}`,
  POST_BY_ID: (id: number) => `/posts/${id}`,
} as const;

// API Configuration
export const API_CONFIG = {
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
} as const;

// Mock Users for Authentication (since JSONPlaceholder doesn't have auth)
export const MOCK_USERS = [
  {
    id: 1,
    email: 'john@example.com',
    password: 'password123',
    name: 'John Doe',
    username: 'johndoe',
  },
  {
    id: 2,
    email: 'jane@example.com',
    password: 'password123',
    name: 'Jane Smith',
    username: 'janesmith',
  },
  {
    id: 3,
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    username: 'admin',
  },
] as const;
