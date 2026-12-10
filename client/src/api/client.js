const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getToken() {
  return localStorage.getItem('hs_token') || '';
}

export function setToken(token) {
  if (token) {
    localStorage.setItem('hs_token', token);
  } else {
    localStorage.removeItem('hs_token');
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Something went wrong');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  // Auth
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
  updateProfile: (payload) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  toggleBookmark: (providerId) => request(`/auth/bookmarks/${providerId}`, { method: 'POST' }),
  markNotificationsRead: () => request('/auth/notifications/read', { method: 'PATCH' }),

  // Providers
  getProviders: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, v);
    });
    const query = qs.toString();
    return request(`/providers${query ? `?${query}` : ''}`);
  },
  getProvider: (id) => request(`/providers/${id}`),
  createProviderListing: (payload) => request('/providers', { method: 'POST', body: JSON.stringify(payload) }),
  addReview: (providerId, payload) =>
    request(`/providers/${providerId}/reviews`, { method: 'POST', body: JSON.stringify(payload) }),

  // Bookings
  getBookings: () => request('/bookings'),
  createBooking: (payload) => request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  updateBookingStatus: (bookingId, payload) =>
    request(`/bookings/${bookingId}/status`, { method: 'PATCH', body: JSON.stringify(payload) }),

  // Messages
  getThreads: () => request('/messages/threads'),
  getMessages: (providerId) => request(`/messages/${providerId}`),
  sendMessage: (providerId, text) =>
    request(`/messages/${providerId}`, { method: 'POST', body: JSON.stringify({ text }) }),
};
