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
    rating: 4.5
  }
];

const getRestaurants = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: restaurants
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
      totalRatings: 320
    }
  });
};

module.exports = {
  getRestaurants,
  getRestaurantById,
  updateRestaurant,
  getStats
};
