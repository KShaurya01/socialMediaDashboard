import { User, Post, Comment, PaginatedResponse } from '../types';
import { 
  API_BASE_URLS, 
  JSON_PLACEHOLDER_ENDPOINTS, 
  DUMMY_JSON_ENDPOINTS,
  API_CONFIG 
} from '../constants/api';

// Generic API request function
const apiRequest = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<T> => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// JSONPlaceholder API functions
export const jsonPlaceholderApi = {
  // Get all users
  getUsers: async (): Promise<User[]> => {
    return apiRequest<User[]>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.USERS}`);
  },

  // Get user by ID
  getUserById: async (id: number): Promise<User> => {
    return apiRequest<User>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.USER_BY_ID(id)}`);
  },

  // Get all posts
  getPosts: async (): Promise<Post[]> => {
    return apiRequest<Post[]>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POSTS}`);
  },

  // Get post by ID
  getPostById: async (id: number): Promise<Post> => {
    return apiRequest<Post>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POST_BY_ID(id)}`);
  },

  // Get posts by user ID
  getPostsByUserId: async (userId: number): Promise<Post[]> => {
    const posts = await apiRequest<Post[]>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POSTS}`);
    return posts.filter(post => post.userId === userId);
  },

  // Get all comments
  getComments: async (): Promise<Comment[]> => {
    return apiRequest<Comment[]>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.COMMENTS}`);
  },

  // Get comments by post ID
  getCommentsByPostId: async (postId: number): Promise<Comment[]> => {
    return apiRequest<Comment[]>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.COMMENTS_BY_POST(postId)}`);
  },

  // Create new post
  createPost: async (post: Omit<Post, 'id'>): Promise<Post> => {
    return apiRequest<Post>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POSTS}`, {
      method: 'POST',
      body: JSON.stringify(post),
    });
  },

  // Update post
  updatePost: async (id: number, post: Partial<Post>): Promise<Post> => {
    return apiRequest<Post>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POST_BY_ID(id)}`, {
      method: 'PUT',
      body: JSON.stringify(post),
    });
  },

  // Delete post
  deletePost: async (id: number): Promise<void> => {
    return apiRequest<void>(`${API_BASE_URLS.JSON_PLACEHOLDER}${JSON_PLACEHOLDER_ENDPOINTS.POST_BY_ID(id)}`, {
      method: 'DELETE',
    });
  },
};

// DummyJSON API functions
export const dummyJsonApi = {
  // Get all users with rich data
  getUsers: async (): Promise<PaginatedResponse<User>> => {
    return apiRequest<PaginatedResponse<User>>(`${API_BASE_URLS.DUMMY_JSON}${DUMMY_JSON_ENDPOINTS.USERS}`);
  },

  // Get user by ID
  getUserById: async (id: number): Promise<User> => {
    return apiRequest<User>(`${API_BASE_URLS.DUMMY_JSON}${DUMMY_JSON_ENDPOINTS.USER_BY_ID(id)}`);
  },

  // Get all posts with reactions
  getPosts: async (): Promise<PaginatedResponse<Post>> => {
    return apiRequest<PaginatedResponse<Post>>(`${API_BASE_URLS.DUMMY_JSON}${DUMMY_JSON_ENDPOINTS.POSTS}`);
  },

  // Get post by ID
  getPostById: async (id: number): Promise<Post> => {
    return apiRequest<Post>(`${API_BASE_URLS.DUMMY_JSON}${DUMMY_JSON_ENDPOINTS.POST_BY_ID(id)}`);
  },

  // Search posts
  searchPosts: async (query: string): Promise<PaginatedResponse<Post>> => {
    return apiRequest<PaginatedResponse<Post>>(`${API_BASE_URLS.DUMMY_JSON}${DUMMY_JSON_ENDPOINTS.POSTS_SEARCH}?q=${encodeURIComponent(query)}`);
  },
};

// Combined API service
export const apiService = {
  // User operations
  getUsers: async (): Promise<User[]> => {
    try {
      // Try DummyJSON first for richer data
      const response = await dummyJsonApi.getUsers();
      return response.data;
    } catch (error) {
      // Fallback to JSONPlaceholder
      return jsonPlaceholderApi.getUsers();
    }
  },

  getUserById: async (id: number): Promise<User> => {
    try {
      return await dummyJsonApi.getUserById(id);
    } catch (error) {
      return jsonPlaceholderApi.getUserById(id);
    }
  },

  // Post operations
  getPosts: async (): Promise<Post[]> => {
    try {
      const response = await dummyJsonApi.getPosts();
      return response.data;
    } catch (error) {
      return jsonPlaceholderApi.getPosts();
    }
  },

  getPostById: async (id: number): Promise<Post> => {
    try {
      return await dummyJsonApi.getPostById(id);
    } catch (error) {
      return jsonPlaceholderApi.getPostById(id);
    }
  },

  getPostsByUserId: async (userId: number): Promise<Post[]> => {
    return jsonPlaceholderApi.getPostsByUserId(userId);
  },

  createPost: async (post: Omit<Post, 'id'>): Promise<Post> => {
    return jsonPlaceholderApi.createPost(post);
  },

  updatePost: async (id: number, post: Partial<Post>): Promise<Post> => {
    return jsonPlaceholderApi.updatePost(id, post);
  },

  deletePost: async (id: number): Promise<void> => {
    return jsonPlaceholderApi.deletePost(id);
  },

  // Comment operations
  getComments: async (): Promise<Comment[]> => {
    return jsonPlaceholderApi.getComments();
  },

  getCommentsByPostId: async (postId: number): Promise<Comment[]> => {
    return jsonPlaceholderApi.getCommentsByPostId(postId);
  },

  // Search operations
  searchPosts: async (query: string): Promise<Post[]> => {
    try {
      const response = await dummyJsonApi.searchPosts(query);
      return response.data;
    } catch (error) {
      // Fallback: filter posts from JSONPlaceholder
      const posts = await jsonPlaceholderApi.getPosts();
      return posts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.body.toLowerCase().includes(query.toLowerCase())
      );
    }
  },
};
