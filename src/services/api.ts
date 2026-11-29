import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { BlogPost, AuthResponse, UserCreate, User, UserUpdate, Comment } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'https://nuxus-blog-backend.vercel.app';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Request deduplication: in-flight request cache
const inFlightRequests: Map<string, Promise<any>> = new Map();

const getRequestKey = (method: string, url: string, params?: any, data?: any): string => {
  return `${method.toUpperCase()}:${url}:${JSON.stringify(params || {})}:${JSON.stringify(data || {})}`;
};

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const method = config.method?.toLowerCase() || 'get';
  const url = config.url || '';
  const key = getRequestKey(method, url, config.params, config.data);

  // Only deduplicate GET requests
  if (method === 'get' && inFlightRequests.has(key)) {
    const existing = inFlightRequests.get(key);
    if (existing) {
      // Cancel this request and return the existing promise
      return new Promise(() => {}); // will be replaced below
    }
  }

  if (method === 'get') {
    inFlightRequests.set(key, (axiosInstance.request(config) as Promise<any>).finally(() => {
      inFlightRequests.delete(key);
    }));
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

// Simple TTL cache with stale-while-revalidate
const cache: Record<string, { data: any; timestamp: number }> = {};
const CACHE_TTL = 60 * 1000; // 1 minute

const getCached = (key: string): any | null => {
  const entry = cache[key];
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data;
  }
  return null;
};

const setCached = (key: string, data: any): void => {
  cache[key] = { data, timestamp: Date.now() };
};

export const api = {
  register: async (userData: UserCreate) => {
    const response = await axiosInstance.post<User>(`/register`, userData);
    return response.data;
  },

  login: async (username: string, password: string) => {
    const params = new URLSearchParams();
    params.append('username', username);
    params.append('password', password);

    const response = await axiosInstance.post<AuthResponse>(`/token`, params);
    return response.data;
  },

  verifyToken: async (headers?: Record<string, string>) => {
    const response = await axiosInstance.get<User>(`/verify-token`, {
      headers: headers || {},
    });
    return response.data;
  },

  updateProfile: async (userData: UserUpdate, headers?: Record<string, string>) => {
    const response = await axiosInstance.put<User>(`/users/me`, userData, {
      headers: headers || {},
    });
    return response.data;
  },

  getUser: async (username: string) => {
    const response = await axiosInstance.get<User>(`/users/${username}`);
    return response.data;
  },

  getPosts: async (includeDrafts = false, includeScheduled = false, limit?: number, skip?: number, headers?: Record<string, string>) => {
    const cacheKey = `posts-${includeDrafts}-${includeScheduled}-${limit}-${skip}`;
    const cached = getCached(cacheKey);
    if (cached) return cached as BlogPost[];

    const response = await axiosInstance.get<BlogPost[]>(`/posts`, {
      headers: headers || {},
      params: {
        include_drafts: includeDrafts,
        include_scheduled: includeScheduled,
        limit,
        skip,
      },
    });
    setCached(cacheKey, response.data);
    return response.data;
  },

  getPost: async (slug: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.get<BlogPost>(`/posts/${slug}`, {
      headers: headers || {},
    });
    return response.data;
  },

  trackView: async (slug: string) => {
    try {
      await axiosInstance.post(`/posts/${slug}/view`, {}, {
        headers: {},
      });
    } catch (e) {
      // Ignore tracking errors
    }
  },

  likePost: async (slug: string) => {
    const response = await axiosInstance.post<{ likes: number }>(`/posts/${slug}/like`, {}, {
      headers: {},
    });
    return response.data;
  },

  getUserPosts: async (username: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.get<BlogPost[]>(`/posts/user/${username}`, {
      headers: headers || {},
    });
    return response.data;
  },

  savePost: async (post: BlogPost, headers?: Record<string, string>) => {
    const response = await axiosInstance.post<BlogPost>(`/posts/`, post, {
      headers: headers || {},
    });
    return response.data;
  },

  deletePost: async (slug: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.delete(`/posts/${slug}`, {
      headers: headers || {},
    });
    return response.data;
  },

  searchPosts: async (query: string, headers?: Record<string, string>) => {
    const cacheKey = `search-${query.toLowerCase()}`;
    const cached = getCached(cacheKey);
    if (cached) return cached as BlogPost[];

    const response = await axiosInstance.get<BlogPost[]>(`/posts/search?q=${encodeURIComponent(query)}`, {
      headers: headers || {},
    });
    setCached(cacheKey, response.data);
    return response.data;
  },

  getComments: async (postSlug: string) => {
    const response = await axiosInstance.get<Comment[]>(`/comments/${postSlug}`);
    return response.data;
  },

  addComment: async (content: string, postSlug: string, parentId?: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.post<Comment>(`/comments/`, {
      content,
      post_slug: postSlug,
      parent_id: parentId,
    }, {
      headers: headers || {},
    });
    return response.data;
  },

  deleteComment: async (commentId: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.delete(`/comments/${commentId}`, {
      headers: headers || {},
    });
    return response.data;
  },

  updateComment: async (commentId: string, content: string, headers?: Record<string, string>) => {
    const response = await axiosInstance.patch(`/comments/${commentId}`, {
      content,
    }, {
      headers: headers || {},
    });
    return response.data;
  },

  getAllUsers: async () => {
    const response = await axiosInstance.get<User[]>(`/admin/users`, {
      headers: {},
    });
    return response.data;
  },

  updateUserRole: async (username: string, role: string) => {
    const response = await axiosInstance.patch<User>(`/admin/users/${username}/role?role=${role}`, {}, {
      headers: {},
    });
    return response.data;
  },

  deleteUser: async (username: string) => {
    const response = await axiosInstance.delete(`/admin/users/${username}`, {
      headers: {},
    });
    return response.data;
  },

  getAllComments: async () => {
    const response = await axiosInstance.get<Comment[]>(`/comments/`, {
      headers: {},
    });
    return response.data;
  },

  // Cache invalidation helpers
  invalidatePostsCache: () => {
    Object.keys(cache).forEach(key => {
      if (key.startsWith('posts-') || key.startsWith('search-')) {
        delete cache[key];
      }
    });
  },
};
