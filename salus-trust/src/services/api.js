const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function getHeaders(isFormData = false) {
  const headers = { 'Accept': 'application/json' };
  const token = localStorage.getItem('admin_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...getHeaders(options.body instanceof FormData),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}

const api = {
  // Auth
  login: async (email, password) => {
    return request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout: async () => {
    return request('/logout', { method: 'POST' });
  },

  forgotPassword: async (email) => {
    return request('/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  resetPassword: async (email, token, password, passwordConfirmation) => {
    return request('/reset-password', {
      method: 'POST',
      body: JSON.stringify({
        email,
        token,
        password,
        password_confirmation: passwordConfirmation,
      }),
    });
  },

  // Blog Posts
  getPosts: async () => {
    const data = await request('/posts');
    return data.data || data;
  },

  getPublishedPosts: async () => {
    const data = await request('/posts/published');
    return data.data || data;
  },

  getPost: async (slug) => {
    return request(`/posts/${slug}`);
  },

  createPost: async (formData, imageFile) => {
    const body = new FormData();
    body.append('title', formData.title);
    body.append('content', formData.content);
    body.append('category', formData.category);
    body.append('excerpt', formData.excerpt || '');
    body.append('status', formData.status);
    if (imageFile) {
      body.append('image', imageFile);
    } else if (formData.image_url) {
      body.append('image_url', formData.image_url);
    }
    return request('/posts', { method: 'POST', body });
  },

  updatePost: async (id, formData, imageFile) => {
    const body = new FormData();
    body.append('title', formData.title);
    body.append('content', formData.content);
    body.append('category', formData.category);
    body.append('excerpt', formData.excerpt || '');
    body.append('status', formData.status);
    body.append('_method', 'PUT');
    if (imageFile) {
      body.append('image', imageFile);
    } else if (formData.image_url) {
      body.append('image_url', formData.image_url);
    }
    return request(`/posts/${id}`, { method: 'POST', body });
  },

  deletePost: async (id) => {
    return request(`/posts/${id}`, { method: 'DELETE' });
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    return request('/dashboard/stats');
  },

  // Categories
  getCategories: async () => {
    const data = await request('/categories');
    return data.data || data;
  },

  createCategory: async (name) => {
    return request('/categories', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  },

  updateCategory: async (id, name) => {
    return request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
  },

  deleteCategory: async (id) => {
    return request(`/categories/${id}`, { method: 'DELETE' });
  },

  // Contact Entries
  submitContactForm: async (formData) => {
    return request('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  },

  getContactEntries: async () => {
    const data = await request('/contact-entries');
    return data.data || data;
  },

  markContactEntryRead: async (id) => {
    return request(`/contact-entries/${id}/read`, { method: 'PATCH' });
  },

  deleteContactEntry: async (id) => {
    return request(`/contact-entries/${id}`, { method: 'DELETE' });
  },

  // Team Members
  getTeamMembers: async () => {
    const data = await request('/team-members');
    return data.data || data;
  },

  createTeamMember: async (formData, imageFile) => {
    const body = new FormData();
    body.append('name', formData.name);
    body.append('role', formData.role);
    body.append('category', formData.category);
    body.append('sort_order', formData.sort_order || 0);
    if (imageFile) body.append('image', imageFile);
    else if (formData.image_url) body.append('image_url', formData.image_url);
    return request('/team-members', { method: 'POST', body });
  },

  updateTeamMember: async (id, formData, imageFile) => {
    const body = new FormData();
    body.append('name', formData.name);
    body.append('role', formData.role);
    body.append('category', formData.category);
    body.append('sort_order', formData.sort_order || 0);
    body.append('_method', 'PUT');
    if (imageFile) body.append('image', imageFile);
    else if (formData.image_url) body.append('image_url', formData.image_url);
    return request(`/team-members/${id}`, { method: 'POST', body });
  },

  deleteTeamMember: async (id) => {
    return request(`/team-members/${id}`, { method: 'DELETE' });
  },

  // Providers
  getProviders: async () => {
    const data = await request('/providers');
    return data.data || data;
  },

  createProvider: async (formData) => {
    return request('/providers', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  },

  updateProvider: async (id, formData) => {
    return request(`/providers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(formData),
    });
  },

  deleteProvider: async (id) => {
    return request(`/providers/${id}`, { method: 'DELETE' });
  },

  importProviders: async (providers) => {
    return request('/providers/import', {
      method: 'POST',
      body: JSON.stringify({ providers }),
    });
  },

  // Provider Types
  getProviderTypes: async () => {
    const data = await request('/provider-types');
    return data.data || data;
  },

  createProviderType: async (name) => {
    return request('/provider-types', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  },

  updateProviderType: async (id, name) => {
    return request(`/provider-types/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
  },

  deleteProviderType: async (id) => {
    return request(`/provider-types/${id}`, { method: 'DELETE' });
  },

  // Brands
  getBrands: async () => {
    const data = await request('/brands');
    return data.data || data;
  },

  createBrand: async (formData, logoFile) => {
    const body = new FormData();
    body.append('name', formData.name);
    body.append('sort_order', formData.sort_order || 0);
    if (logoFile) body.append('logo', logoFile);
    else if (formData.logo_url) body.append('logo_url', formData.logo_url);
    return request('/brands', { method: 'POST', body });
  },

  updateBrand: async (id, formData, logoFile) => {
    const body = new FormData();
    body.append('name', formData.name);
    body.append('sort_order', formData.sort_order || 0);
    body.append('_method', 'PUT');
    if (logoFile) body.append('logo', logoFile);
    else if (formData.logo_url) body.append('logo_url', formData.logo_url);
    return request(`/brands/${id}`, { method: 'POST', body });
  },

  deleteBrand: async (id) => {
    return request(`/brands/${id}`, { method: 'DELETE' });
  },

  // Portfolio
  getPortfolioItems: async () => {
    const data = await request('/portfolio');
    return data.data || data;
  },

  createPortfolioItem: async (formData, imageFile) => {
    const body = new FormData();
    body.append('title', formData.title);
    body.append('description', formData.description);
    body.append('sort_order', formData.sort_order || 0);
    if (imageFile) body.append('image', imageFile);
    else if (formData.image_url) body.append('image_url', formData.image_url);
    return request('/portfolio', { method: 'POST', body });
  },

  updatePortfolioItem: async (id, formData, imageFile) => {
    const body = new FormData();
    body.append('title', formData.title);
    body.append('description', formData.description);
    body.append('sort_order', formData.sort_order || 0);
    body.append('_method', 'PUT');
    if (imageFile) body.append('image', imageFile);
    else if (formData.image_url) body.append('image_url', formData.image_url);
    return request(`/portfolio/${id}`, { method: 'POST', body });
  },

  deletePortfolioItem: async (id) => {
    return request(`/portfolio/${id}`, { method: 'DELETE' });
  },

  // FAQs
  getFaqs: async () => {
    const data = await request('/faqs');
    return data.data || data;
  },

  createFaq: async (formData) => {
    return request('/faqs', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  },

  updateFaq: async (id, formData) => {
    return request(`/faqs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(formData),
    });
  },

  deleteFaq: async (id) => {
    return request(`/faqs/${id}`, { method: 'DELETE' });
  },

  // Users
  getUsers: async () => {
    const data = await request('/users');
    return data.data || data;
  },

  createUser: async (formData) => {
    return request('/users', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  },

  updateUser: async (id, formData) => {
    return request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(formData),
    });
  },

  deleteUser: async (id) => {
    return request(`/users/${id}`, { method: 'DELETE' });
  },

  // Settings
  getSettings: async () => {
    return request('/settings');
  },

  updateSettings: async (settings) => {
    return request('/settings', {
      method: 'PUT',
      body: JSON.stringify({ settings }),
    });
  },

  sendTestEmail: async (to) => {
    return request('/settings/test-email', {
      method: 'POST',
      body: JSON.stringify({ to }),
    });
  },

  // Account Management
  updateProfile: async (name, email) => {
    return request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, email }),
    });
  },

  updatePassword: async (currentPassword, password, passwordConfirmation) => {
    return request('/user/password', {
      method: 'PUT',
      body: JSON.stringify({
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation,
      }),
    });
  },
};

export default api;
