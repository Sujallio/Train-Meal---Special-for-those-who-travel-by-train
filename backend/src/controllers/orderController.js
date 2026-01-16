/**
 * Order Controller
 * Handles order-related operations
 */

// Demo data
let orders = [
  {
    id: 'order_001',
    restaurantId: 'rest_001',
    passengerId: 'pass_001',
    items: [
      { itemId: 'item_001', name: 'Biryani', quantity: 2, price: 250 },
      { itemId: 'item_002', name: 'Butter Chicken', quantity: 1, price: 320 }
    ],
    totalAmount: 820,
    status: 'delivered',
    stationId: 'station_001',
    trainNumber: '12345',
    deliveryTime: '30 mins',
    createdAt: new Date(Date.now() - 3600000),
    completedAt: new Date(Date.now() - 1800000)
  },
  {
    id: 'order_002',
    restaurantId: 'rest_001',
    passengerId: 'pass_002',
    items: [
      { itemId: 'item_003', name: 'Paneer Tikka', quantity: 1, price: 280 }
    ],
    totalAmount: 280,
    status: 'pending',
    stationId: 'station_001',
    trainNumber: '12346',
    deliveryTime: '25 mins',
    createdAt: new Date()
  }
];

const getOrders = (req, res) => {
  const { restaurantId, status } = req.query;
  
  let filtered = orders;
  
  if (restaurantId) {
    filtered = filtered.filter(o => o.restaurantId === restaurantId);
  }
  
  if (status) {
    filtered = filtered.filter(o => o.status === status);
  }

  res.status(200).json({
    status: 'success',
    total: filtered.length,
    data: filtered
  });
};

const getOrderById = (req, res) => {
  const { id } = req.params;
  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({
      status: 'error',
      message: 'Order not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: order
  });
};

const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['pending', 'accepted', 'preparing', 'ready', 'in-delivery', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid status'
    });
  }

  const orderIndex = orders.findIndex(o => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Order not found'
    });
  }

  orders[orderIndex].status = status;
  if (status === 'delivered') {
    orders[orderIndex].completedAt = new Date();
  }

  res.status(200).json({
    status: 'success',
    message: 'Order status updated',
    data: orders[orderIndex]
  });
};

const createOrder = (req, res) => {
  const { restaurantId, items, totalAmount, stationId, trainNumber } = req.body;

  if (!restaurantId || !items || !totalAmount) {
    return res.status(400).json({
      status: 'error',
      message: 'Missing required fields'
    });
  }

  const newOrder = {
    id: 'order_' + Date.now(),
    restaurantId,
    passengerId: 'pass_' + Date.now(),
    items,
    totalAmount,
    status: 'pending',
    stationId,
    trainNumber,
    deliveryTime: '30 mins',
    createdAt: new Date()
  };

  orders.push(newOrder);

  res.status(201).json({
    status: 'success',
    message: 'Order created successfully',
    data: newOrder
  });
};

module.exports = {
  getOrders,
  getOrderById,
  updateOrderStatus,
  createOrder
};
