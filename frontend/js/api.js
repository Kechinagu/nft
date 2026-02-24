// API Configuration
const API_URL = 'http://localhost:5000/api';

// Utility Functions
const api = {
  async request(endpoint, method = 'GET', data = null) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const options = {
      method,
      headers
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${API_URL}${endpoint}`, options);
      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error || 'API request failed');
      }

      return json;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  auth: {
    register: (data) => api.request('/auth/register', 'POST', data),
    login: (data) => api.request('/auth/login', 'POST', data),
    getProfile: () => api.request('/auth/profile'),
    updateProfile: (data) => api.request('/auth/profile', 'PUT', data)
  },

  wallet: {
    connect: (data) => api.request('/wallet/connect', 'POST', data),
    getWallets: () => api.request('/wallet/list'),
    addFunds: (data) => api.request('/wallet/add-funds', 'POST', data),
    withdraw: (data) => api.request('/wallet/withdraw', 'POST', data)
  },

  investments: {
    getPlans: () => api.request('/investments/plans'),
    create: (data) => api.request('/investments/create', 'POST', data),
    getMyInvestments: () => api.request('/investments/my-investments'),
    claimReturns: (data) => api.request('/investments/claim-returns', 'POST', data)
  },

  loans: {
    apply: (data) => api.request('/loans/apply', 'POST', data),
    getMyLoans: () => api.request('/loans/my-loans'),
    pay: (data) => api.request('/loans/pay', 'POST', data)
  },

  dashboard: {
    getUser: () => api.request('/dashboard/user'),
    getStats: () => api.request('/dashboard/stats')
  }
};

// Auth Manager
const auth = {
  login: (email, password) => api.auth.login({ email, password }),
  
  register: (email, password, fullName, phone = '') => 
    api.auth.register({ email, password, fullName, phone }),

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    window.location.href = '/';
  },

  isLoggedIn: () => !!localStorage.getItem('token'),

  setToken: (token, userId) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
  }
};

// UI Notifications
const notify = {
  show: (message, type = 'info') => {
    const alertClass = `alert-${type}`;
    const alertHTML = `<div class="alert ${alertClass}">${message}</div>`;
    const alertContainer = document.getElementById('alert-container');

    if (!alertContainer) {
      const container = document.createElement('div');
      container.id = 'alert-container';
      container.style.position = 'fixed';
      container.style.top = '80px';
      container.style.right = '20px';
      container.style.zIndex = '999';
      container.style.maxWidth = '400px';
      document.body.appendChild(container);
    }

    document.getElementById('alert-container').innerHTML += alertHTML;

    setTimeout(() => {
      const alerts = document.querySelectorAll('.alert');
      if (alerts.length > 0) {
        alerts[0].remove();
      }
    }, 4000);
  },

  success: (message) => notify.show(message, 'success'),
  error: (message) => notify.show(message, 'error'),
  info: (message) => notify.show(message, 'info')
};

// Format Currency
const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Format Date
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Check Authentication
const requireAuth = () => {
  if (!auth.isLoggedIn()) {
    window.location.href = '/pages/login.html';
  }
};

// Export for global use
window.api = api;
window.auth = auth;
window.notify = notify;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.requireAuth = requireAuth;
