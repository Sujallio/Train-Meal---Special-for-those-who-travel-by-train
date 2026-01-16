/**
 * Menu Controller
 * Handles menu items management
 */

// Demo data
let menuItems = [
  {
    id: 'item_001',
    restaurantId: 'rest_001',
    name: 'Biryani',
    description: 'Fragrant rice with meat',
    price: 250,
    category: 'Main Course',
    spiceLevel: 'Medium',
    availability: true,
    image: '/images/biryani.jpg',
    preparationTime: 20
  },
  {
    id: 'item_002',
    restaurantId: 'rest_001',
    name: 'Butter Chicken',
    description: 'Tender chicken in creamy sauce',
    price: 320,
    category: 'Curries',
    spiceLevel: 'Mild',
    availability: true,
    image: '/images/butter-chicken.jpg',
    preparationTime: 25
  },
  {
    id: 'item_003',
    restaurantId: 'rest_001',
    name: 'Paneer Tikka',
    description: 'Grilled cottage cheese',
    price: 280,
    category: 'Appetizers',
    spiceLevel: 'Spicy',
    availability: true,
    image: '/images/paneer-tikka.jpg',
    preparationTime: 15
  }
];

const getMenuItems = (req, res) => {
  const { restaurantId } = req.query;

  let items = menuItems;

  if (restaurantId) {
    items = items.filter(item => item.restaurantId === restaurantId);
  }

  res.status(200).json({
    status: 'success',
    total: items.length,
    data: items
  });
};

const getMenuItemById = (req, res) => {
  const { id } = req.params;
  const item = menuItems.find(m => m.id === id);

  if (!item) {
    return res.status(404).json({
      status: 'error',
      message: 'Menu item not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: item
  });
};

const createMenuItem = (req, res) => {
  const { restaurantId, name, description, price, category, spiceLevel, availability } = req.body;

  if (!restaurantId || !name || !price || !category) {
    return res.status(400).json({
      status: 'error',
      message: 'Missing required fields'
    });
  }

  const newItem = {
    id: 'item_' + Date.now(),
    restaurantId,
    name,
    description,
    price,
    category,
    spiceLevel,
    availability: availability !== false,
    image: '/images/default.jpg',
    preparationTime: 20
  };

  menuItems.push(newItem);

  res.status(201).json({
    status: 'success',
    message: 'Menu item created successfully',
    data: newItem
  });
};

const updateMenuItem = (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const itemIndex = menuItems.findIndex(m => m.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Menu item not found'
    });
  }

  menuItems[itemIndex] = {
    ...menuItems[itemIndex],
    ...updates,
    id: menuItems[itemIndex].id
  };

  res.status(200).json({
    status: 'success',
    message: 'Menu item updated successfully',
    data: menuItems[itemIndex]
  });
};

const deleteMenuItem = (req, res) => {
  const { id } = req.params;
  const itemIndex = menuItems.findIndex(m => m.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Menu item not found'
    });
  }

  menuItems.splice(itemIndex, 1);

  res.status(200).json({
    status: 'success',
    message: 'Menu item deleted successfully'
  });
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};
