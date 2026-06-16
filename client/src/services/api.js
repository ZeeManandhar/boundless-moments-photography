import {
  galleryImages,
  portfolioItems,
  services,
  teamMembers,
  testimonials
} from '../data/demoData.js';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const fallbacks = {
  portfolio: portfolioItems,
  gallery: galleryImages,
  services,
  team: teamMembers,
  testimonials
};

async function request(path, options = {}) {
  const token = localStorage.getItem('bm_admin_token');
  const headers = options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export async function getPublicResource(resource) {
  try {
    const data = await request(`/${resource}`);
    return data.items || data;
  } catch (error) {
    return fallbacks[resource] || [];
  }
}

export const api = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
  me: () => request('/auth/me'),
  dashboard: () => request('/dashboard'),
  list: (resource) => request(`/${resource}`),
  create: (resource, payload, hasFile = false) =>
    request(`/${resource}`, {
      method: 'POST',
      body: hasFile ? payload : JSON.stringify(payload)
    }),
  update: (resource, id, payload, hasFile = false) =>
    request(`/${resource}/${id}`, {
      method: 'PUT',
      body: hasFile ? payload : JSON.stringify(payload)
    }),
  remove: (resource, id) =>
    request(`/${resource}/${id}`, {
      method: 'DELETE'
    }),
  submitContact: (payload) =>
    request('/contacts', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  submitBooking: (payload) =>
    request('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
};
