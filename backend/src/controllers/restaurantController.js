/**
 * Restaurant Controller
 * Handles restaurant-related operations
 */

// Demo data
let restaurants = [
  {
    id: 'rest_001',
    name: 'Test Restaurant',
    email: 'restaurant@trainmeal.com',
    phoneNumber: '9876543210',
    address: 'Platform 1, Central Station',
    city: 'Mumbai',
    cuisineType: 'Multi-cuisine',
    operatingHours: { open: '06:00', close: '22:00' },
    deliveryRadius: 5,
    minimumOrder: 50,
    isActive: true,
    rating: 4.5,
    totalRatings: 320,
    stationId: 'station_001',
    stationName: 'Central Station',
    image: null,
    description: 'Authentic multi-cuisine restaurant serving fresh meals to train passengers.',
    fssaiLicense: 'FSSAI-12345678',
    preparationTime: '20-30 mins',
    menu: [
      { id: 'item_001', name: 'Biryani', price: 250, category: 'Main Course', isAvailable: true, isVeg: false, description: 'Aromatic rice with tender meat' },
      { id: 'item_002', name: 'Butter Chicken', price: 320, category: 'Main Course', isAvailable: true, isVeg: false, description: 'Creamy tomato-based chicken curry' },
      { id: 'item_003', name: 'Paneer Tikka', price: 280, category: 'Starters', isAvailable: true, isVeg: true, description: 'Grilled cottage cheese with spices' },
      { id: 'item_004', name: 'Masala Dosa', price: 120, category: 'South Indian', isAvailable: true, isVeg: true, description: 'Crispy rice crepe with potato filling' },
      { id: 'item_005', name: 'Cold Coffee', price: 80, category: 'Beverages', isAvailable: true, isVeg: true, description: 'Chilled coffee with cream' }
    ]
  },
  {
    id: 'rest_002',
    name: 'Delhi Delights',
    email: 'delhi@trainmeal.com',
    phoneNumber: '9876543211',
    address: 'Platform 3, Delhi Central',
    city: 'Delhi',
    cuisineType: 'North Indian',
    operatingHours: { open: '07:00', close: '23:00' },
    deliveryRadius: 3,
    minimumOrder: 100,
    isActive: true,
    rating: 4.2,
    totalRatings: 195,
    stationId: 'station_002',
    stationName: 'Delhi Central',
    image: null,
    description: 'Best North Indian cuisine at Delhi Railway Station.',
    fssaiLicense: 'FSSAI-87654321',
    preparationTime: '15-25 mins',
    menu: [
      { id: 'item_101', name: 'Chole Bhature', price: 150, category: 'Main Course', isAvailable: true, isVeg: true, description: 'Spiced chickpeas with fried bread' },
      { id: 'item_102', name: 'Tandoori Chicken', price: 350, category: 'Starters', isAvailable: true, isVeg: false, description: 'Clay oven roasted chicken' },
      { id: 'item_103', name: 'Lassi', price: 60, category: 'Beverages', isAvailable: true, isVeg: true, description: 'Traditional punjabi yogurt drink' }
    ]
  }
];

const getRestaurants = (req, res) => {
  const { stationId, city, cuisineType } = req.query;
  let filtered = [...restaurants];

  if (stationId) {
    filtered = filtered.filter(r => r.stationId === stationId);
  }
  if (city) {
    filtered = filtered.filter(r => r.city.toLowerCase() === city.toLowerCase());
  }
  if (cuisineType) {
    filtered = filtered.filter(r => r.cuisineType.toLowerCase().includes(cuisineType.toLowerCase()));
  }

  res.status(200).json({
    status: 'success',
    total: filtered.length,
    data: filtered
  });
};

const searchRestaurants = (req, res) => {
  const { query, stationId, veg } = req.query;
  let filtered = [...restaurants].filter(r => r.isActive);

  if (stationId) {
    filtered = filtered.filter(r => r.stationId === stationId);
  }

  if (query) {
    const term = query.toLowerCase();
    filtered = filtered.filter(r =>
      r.name.toLowerCase().includes(term) ||
      r.cuisineType.toLowerCase().includes(term) ||
      r.city.toLowerCase().includes(term) ||
      (r.menu && r.menu.some(item => item.name.toLowerCase().includes(term)))
    );
  }

  if (veg === 'true') {
    filtered = filtered.map(r => ({
      ...r,
      menu: r.menu ? r.menu.filter(item => item.isVeg) : []
    }));
  }

  res.status(200).json({
    status: 'success',
    total: filtered.length,
    data: filtered
  });
};

const getRestaurantById = (req, res) => {
  const { id } = req.params;
  const restaurant = restaurants.find(r => r.id === id);

  if (!restaurant) {
    return res.status(404).json({
      status: 'error',
      message: 'Restaurant not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: restaurant
  });
};

const updateRestaurant = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const restaurantIndex = restaurants.findIndex(r => r.id === id);

  if (restaurantIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Restaurant not found'
    });
  }

  restaurants[restaurantIndex] = {
    ...restaurants[restaurantIndex],
    ...updates,
    id: restaurants[restaurantIndex].id // Preserve ID
  };

  res.status(200).json({
    status: 'success',
    message: 'Restaurant updated successfully',
    data: restaurants[restaurantIndex]
  });
};

const getStats = (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    status: 'success',
    data: {
      restaurantId: id,
      todayOrders: 24,
      todayEarnings: 3840,
      totalOrders: 485,
      totalEarnings: 68500,
      averageRating: 4.5,
      totalRatings: 320,
      pendingOrders: 3,
      activeOrders: 5,
      completedToday: 16,
      cancelledToday: 1
    }
  });
};

const updateOperatingHours = (req, res) => {
  const { id } = req.params;
  const { operatingHours } = req.body;

  const restaurantIndex = restaurants.findIndex(r => r.id === id);
  if (restaurantIndex === -1) {
    return res.status(404).json({ status: 'error', message: 'Restaurant not found' });
  }

  restaurants[restaurantIndex].operatingHours = operatingHours;

  res.status(200).json({
    status: 'success',
    message: 'Operating hours updated',
    data: restaurants[restaurantIndex]
  });
};

module.exports = {
  restaurants,
  getRestaurants,
  searchRestaurants,
  getRestaurantById,
  updateRestaurant,
  getStats,
  updateOperatingHours
};
