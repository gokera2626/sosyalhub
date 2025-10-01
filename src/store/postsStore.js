import { create } from 'zustand';
import { POSTIZ_CONFIG } from '@/lib/config';

export const usePostsStore = create((set, get) => ({
  posts: [],
  isLoading: false,
  error: null,

  getPosts: async (params = {}) => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      const queryString = new URLSearchParams(params).toString();
      
      const response = await fetch(
        `${POSTIZ_CONFIG.url}/api/posts?${queryString}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        }
      );
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Postlar yüklenemedi');
      }
  
      set({ 
        posts: data,
        isLoading: false,
        error: null,
      });
  
      return { success: true, data };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  createPost: async (postData) => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`${POSTIZ_CONFIG.url}/api/posts`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
        credentials: 'include',
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Post oluşturulamadı');
      }
  
      await get().getPosts();
      set({ isLoading: false, error: null });
  
      return { success: true, data };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  deletePost: async (postId) => {
    try {
      set({ isLoading: true, error: null });
      const token = localStorage.getItem('auth_token');
      
      const response = await fetch(`${POSTIZ_CONFIG.url}/api/posts/${postId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });
  
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Post silinemedi');
      }
  
      await get().getPosts();
      set({ isLoading: false, error: null });
      return { success: true };
    } catch (error) {
      set({ 
        error: error.message,
        isLoading: false,
      });
      return { success: false, error: error.message };
    }
  },

  updatePost: async (id, updates) => {
    set({ isLoading: true });
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      posts: state.posts.map(post => 
        post.id === id ? { ...post, ...updates } : post
      ),
      isLoading: false
    }));
    
    return { success: true };
  },

  getPostsByStatus: (status) => {
    return get().posts.filter(post => post.status === status);
  },

  getUpcomingPosts: (limit = 5) => {
    return get().posts
      .filter(post => post.status === 'scheduled')
      .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
      .slice(0, limit);
  }
}));