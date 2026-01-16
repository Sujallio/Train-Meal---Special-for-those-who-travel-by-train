/**
 * API Service Layer for Admin Dashboard
 * Handles all admin backend API calls
 */

const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to get authorization headers
const getHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Helper function for API calls
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getHeaders(),
        ...options.headers
      }
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// ============================================================
// Authentication Service
// ============================================================
export const authService = {
  login: async (email, password) => {
    try {
      const response = await apiCall(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          userType: 'admin'
        })
      });

      if (response.token) {
        localStorage.setItem('adminToken', response.token);
        localStorage.setItem('adminUser', JSON.stringify(response.user));
      }

      return response;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    return { status: 'success', message: 'Logged out successfully' };
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('adminUser');
    return user ? JSON.parse(user) : null;
  }
};

// ============================================================
// Admin Dashboard Service
// ============================================================
export const adminService = {
  getDashboardStats: async () => {
    return apiCall(`${API_BASE_URL}/admin/stats`);
  },

  getAnalytics: async (period = 'daily') => {
    return apiCall(`${API_BASE_URL}/admin/analytics?period=${period}`);
  }
};

// ============================================================
// Restaurant Management Service
// ============================================================
export const restaurantManagementService = {
  getRestaurants: async (status = null) => {
    let url = `${API_BASE_URL}/admin/restaurants`;
    if (status) {
      url += `?status=${status}`;
    }
    return apiCall(url);
  },

  getRestaurantById: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId}`);
  },

  approveRestaurant: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/admin/restaurants/${restaurantId}/approve`, {
      method: 'POST'
    });
  },

  suspendRestaurant: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/admin/restaurants/${restaurantId}/suspend`, {
      method: 'POST'
    });
  },

  updateRestaurant: async (restaurantId, data) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }
};

// ============================================================
// Orders Monitoring Service
// ============================================================
export const orderMonitoringService = {
  getOrders: async (status = null, searchTerm = '') => {
    let url = `${API_BASE_URL}/orders`;
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (searchTerm) params.append('search', searchTerm);
    if (params.toString()) url += `?${params.toString()}`;
    return apiCall(url);
  },

  getOrderById: async (orderId) => {
    return apiCall(`${API_BASE_URL}/orders/${orderId}`);
  },

  updateOrderStatus: async (orderId, status) => {
    return apiCall(`${API_BASE_URL}/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  }
};

// ============================================================
// Stations Management Service
// ============================================================
export const stationManagementService = {
  getStations: async () => {
    return apiCall(`${API_BASE_URL}/stations`);
  },

  getStationById: async (stationId) => {
    return apiCall(`${API_BASE_URL}/stations/${stationId}`);
  },

  createStation: async (stationData) => {
    return apiCall(`${API_BASE_URL}/stations`, {
      method: 'POST',
      body: JSON.stringify(stationData)
    });
  },

  updateStation: async (stationId, data) => {
    return apiCall(`${API_BASE_URL}/stations/${stationId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }
};

// ============================================================
// Users Management Service
// ============================================================
export const userManagementService = {
  getUsers: async (role = null, status = null) => {
    let url = `${API_BASE_URL}/admin/users`;
    const params = new URLSearchParams();
    if (role) params.append('role', role);
    if (status) params.append('status', status);
    if (params.toString()) url += `?${params.toString()}`;
    return apiCall(url);
  },

  getUserById: async (userId) => {
    return apiCall(`${API_BASE_URL}/users/${userId}`);
  },

  updateUser: async (userId, data) => {
    return apiCall(`${API_BASE_URL}/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  disableUser: async (userId) => {
    return apiCall(`${API_BASE_URL}/users/${userId}/disable`, {
      method: 'POST'
    });
  }
};

export default {
  authService,
  adminService,
  restaurantManagementService,
  orderMonitoringService,
  stationManagementService,
  userManagementService
};
