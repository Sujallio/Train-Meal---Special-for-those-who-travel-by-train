/**
 * Admin Controller
 * Handles admin dashboard operations
 */

let restaurants = [
  {
    id: 'rest_001',
    name: 'Test Restaurant',
    email: 'restaurant@trainmeal.com',
    status: 'verified',
    city: 'Mumbai',
    rating: 4.5,
    totalOrders: 485,
    joinDate: '2024-01-15'
  },
  {
    id: 'rest_002',
    name: 'Pizza Palace',
    email: 'pizza@trainmeal.com',
    status: 'pending',
    city: 'Delhi',
    rating: 4.2,
    totalOrders: 320,
    joinDate: '2024-02-20'
  }
];

let users = [
  { id: 'pass_001', email: 'user1@email.com', role: 'passenger', status: 'active', joinDate: '2024-01-10' },
  { id: 'pass_002', email: 'user2@email.com', role: 'passenger', status: 'active', joinDate: '2024-02-05' },
  { id: 'del_001', email: 'delivery@email.com', role: 'delivery', status: 'active', joinDate: '2024-01-20' }
];

const getDashboardStats = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      totalRestaurants: 156,
      totalOrders: 12450,
      totalRevenue: 2845000,
      totalUsers: 5230,
      totalStations: 45,
      pendingApprovals: 8,
      activeOrders: 234,
      systemUptime: 99.8
    }
  });
};

const getRestaurants = (req, res) => {
  const { status } = req.query;
  
  let filtered = restaurants;
  if (status) {
    filtered = filtered.filter(r => r.status === status);
  }

  res.status(200).json({
    status: 'success',
    total: filtered.length,
    data: filtered
  });
};

const approveRestaurant = (req, res) => {
  const { id } = req.params;
  
  const restaurantIndex = restaurants.findIndex(r => r.id === id);
  
  if (restaurantIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Restaurant not found'
    });
  }

  restaurants[restaurantIndex].status = 'verified';

  res.status(200).json({
    status: 'success',
    message: 'Restaurant approved successfully',
    data: restaurants[restaurantIndex]
  });
};

const suspendRestaurant = (req, res) => {
  const { id } = req.params;
  
  const restaurantIndex = restaurants.findIndex(r => r.id === id);
  
  if (restaurantIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Restaurant not found'
    });
  }

  restaurants[restaurantIndex].status = 'suspended';

  res.status(200).json({
    status: 'success',
    message: 'Restaurant suspended successfully',
    data: restaurants[restaurantIndex]
  });
};

const getUsers = (req, res) => {
  const { role, status } = req.query;
  
  let filtered = users;
  
  if (role) {
    filtered = filtered.filter(u => u.role === role);
  }
  
  if (status) {
    filtered = filtered.filter(u => u.status === status);
  }

  res.status(200).json({
    status: 'success',
    total: filtered.length,
    data: filtered
  });
};

const getAnalytics = (req, res) => {
  const { period } = req.query;

  const generateTrendData = (days) => {
    const data = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split('T')[0],
        orders: Math.floor(Math.random() * 500) + 100,
        revenue: Math.floor(Math.random() * 150000) + 50000
      });
    }
    return data;
  };

  const periodDays = period === 'weekly' ? 7 : period === 'monthly' ? 30 : 365;

  res.status(200).json({
    status: 'success',
    data: {
      trends: generateTrendData(periodDays),
      topRestaurants: [
        { name: 'Test Restaurant', orders: 485, revenue: 68500 },
        { name: 'Pizza Palace', orders: 320, revenue: 45600 }
      ],
      topCities: [
        { city: 'Mumbai', orders: 3500, revenue: 525000 },
        { city: 'Delhi', orders: 2800, revenue: 420000 }
      ]
    }
  });
};

module.exports = {
  getDashboardStats,
  getRestaurants,
  approveRestaurant,
  suspendRestaurant,
  getUsers,
  getAnalytics
};
