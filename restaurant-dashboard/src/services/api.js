// API Service Layer for Restaurant Dashboard
// Handles all backend API calls with proper error handling

const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to get authorization headers
const getHeaders = () => {
  const token = localStorage.getItem('restaurantToken');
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
  login: async (email, password, userType = 'restaurant') => {
    try {
      const response = await apiCall(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          userType
        })
      });

      console.log('Auth response:', response);
      
      if (!response) {
        throw new Error('No response from authentication service');
      }

      if (response.token) {
        localStorage.setItem('restaurantToken', response.token);
        localStorage.setItem('restaurantUser', JSON.stringify(response.user));
      }

      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('restaurantToken');
    localStorage.removeItem('restaurantUser');
    return { status: 'success', message: 'Logged out successfully' };
  },

  register: async (userData) => {
    return apiCall(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('restaurantUser');
    return user ? JSON.parse(user) : null;
  }
};

// ============================================================
// Restaurant Service
// ============================================================
export const restaurantService = {
  getProfile: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId || 'rest_001'}`);
  },

  updateProfile: async (restaurantId, data) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId || 'rest_001'}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  updateRestaurant: async (data, restaurantId) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId || 'rest_001'}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  updateOperatingHours: async (operatingHours, restaurantId) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId || 'rest_001'}/operating-hours`, {
      method: 'PUT',
      body: JSON.stringify({ operatingHours })
    });
  },

  getStats: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/restaurants/${restaurantId || 'rest_001'}/stats`);
  },

  getAll: async () => {
    return apiCall(`${API_BASE_URL}/restaurants`);
  }
};

// ============================================================
// Orders Service
// ============================================================
export const orderService = {
  getOrders: async (restaurantId, status = null) => {
    let url = `${API_BASE_URL}/orders?restaurantId=${restaurantId || 'rest_001'}`;
    if (status) {
      url += `&status=${status}`;
    }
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
  },

  createOrder: async (orderData) => {
    return apiCall(`${API_BASE_URL}/orders`, {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  },

  getOrdersByStatus: async (restaurantId, status) => {
    return apiCall(`${API_BASE_URL}/orders?restaurantId=${restaurantId}&status=${status}`);
  }
};

// ============================================================
// Menu Service
// ============================================================
export const menuService = {
  getMenuItems: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/menu?restaurantId=${restaurantId || 'rest_001'}`);
  },

  getMenuItemById: async (itemId) => {
    return apiCall(`${API_BASE_URL}/menu/${itemId}`);
  },

  createMenuItem: async (restaurantId, itemData) => {
    return apiCall(`${API_BASE_URL}/menu`, {
      method: 'POST',
      body: JSON.stringify({
        restaurantId: restaurantId || 'rest_001',
        ...itemData
      })
    });
  },

  addMenuItem: async (itemData, restaurantId) => {
    return apiCall(`${API_BASE_URL}/menu`, {
      method: 'POST',
      body: JSON.stringify({
        restaurantId: restaurantId || 'rest_001',
        ...itemData
      })
    });
  },

  updateMenuItem: async (itemId, itemData) => {
    return apiCall(`${API_BASE_URL}/menu/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(itemData)
    });
  },

  deleteMenuItem: async (itemId) => {
    return apiCall(`${API_BASE_URL}/menu/${itemId}`, {
      method: 'DELETE'
    });
  },

  toggleAvailability: async (itemId, availability) => {
    return apiCall(`${API_BASE_URL}/menu/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ availability })
    });
  }
};

// ============================================================
// Earnings Service
// ============================================================
export const earningsService = {
  getEarnings: async (restaurantId, period = 'daily') => {
    return apiCall(`${API_BASE_URL}/earnings?restaurantId=${restaurantId}&period=${period}`);
  },

  getPayoutHistory: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/earnings/payout?restaurantId=${restaurantId}`);
  },

  getPayouts: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/earnings/payout?restaurantId=${restaurantId || 'rest_001'}`);
  },

  requestPayout: async (amount, restaurantId) => {
    return apiCall(`${API_BASE_URL}/earnings/payout`, {
      method: 'POST',
      body: JSON.stringify({ amount, restaurantId: restaurantId || 'rest_001' })
    });
  },

  getTaxDetails: async (restaurantId) => {
    return apiCall(`${API_BASE_URL}/earnings/tax?restaurantId=${restaurantId}`);
  },

  getEarningsTrends: async (restaurantId, days = 30) => {
    return apiCall(`${API_BASE_URL}/earnings/trends?restaurantId=${restaurantId}&days=${days}`);
  }
};

// ============================================================
// Stations Service
// ============================================================
export const stationService = {
  getStations: async () => {
    return apiCall(`${API_BASE_URL}/stations`);
  },

  getStationById: async (stationId) => {
    return apiCall(`${API_BASE_URL}/stations/${stationId}`);
  },

  getStationRestaurants: async (stationId) => {
    return apiCall(`${API_BASE_URL}/stations/${stationId}/restaurants`);
  }
};

export default {
  authService,
  restaurantService,
  orderService,
  menuService,
  earningsService,
  stationService
};
