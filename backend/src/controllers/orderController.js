/**
 * Order Controller
 * Handles order-related operations
 */

// Demo data - richer for better frontend display
let orders = [
  {
    id: 'order_001',
    restaurantId: 'rest_001',
    restaurantName: 'Test Restaurant',
    passengerId: 'pass_001',
    passengerName: 'Test Passenger',
    items: [
      { itemId: 'item_001', name: 'Biryani', quantity: 2, price: 250 },
      { itemId: 'item_002', name: 'Butter Chicken', quantity: 1, price: 320 }
    ],
    totalAmount: 820,
    status: 'delivered',
    stationId: 'station_001',
    stationName: 'Central Station',
    trainNumber: '12345',
    coachNumber: 'S5',
    seatNumber: '42',
    deliveryTime: '30 mins',
    paymentMethod: 'online',
    paymentStatus: 'completed',
    specialInstructions: 'Extra spicy please',
    rating: 4,
    review: 'Great food!',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    acceptedAt: new Date(Date.now() - 3500000).toISOString(),
    preparingAt: new Date(Date.now() - 3000000).toISOString(),
    readyAt: new Date(Date.now() - 2400000).toISOString(),
    deliveredAt: new Date(Date.now() - 1800000).toISOString(),
    completedAt: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: 'order_002',
    restaurantId: 'rest_001',
    restaurantName: 'Test Restaurant',
    passengerId: 'pass_001',
    passengerName: 'Test Passenger',
    items: [
      { itemId: 'item_003', name: 'Paneer Tikka', quantity: 1, price: 280 }
    ],
    totalAmount: 280,
    status: 'pending',
    stationId: 'station_001',
    stationName: 'Central Station',
    trainNumber: '12346',
    coachNumber: 'B2',
    seatNumber: '15',
    deliveryTime: '25 mins',
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    createdAt: new Date().toISOString()
  },
  {
    id: 'order_003',
    restaurantId: 'rest_001',
    restaurantName: 'Test Restaurant',
    passengerId: 'pass_001',
    passengerName: 'Test Passenger',
    items: [
      { itemId: 'item_001', name: 'Biryani', quantity: 1, price: 250 },
      { itemId: 'item_003', name: 'Paneer Tikka', quantity: 2, price: 280 }
    ],
    totalAmount: 810,
    status: 'preparing',
    stationId: 'station_002',
    stationName: 'Delhi Central',
    trainNumber: '12347',
    coachNumber: 'A1',
    seatNumber: '8',
    deliveryTime: '20 mins',
    paymentMethod: 'upi',
    paymentStatus: 'completed',
    createdAt: new Date(Date.now() - 900000).toISOString(),
    acceptedAt: new Date(Date.now() - 600000).toISOString(),
    preparingAt: new Date(Date.now() - 300000).toISOString()
  },
  {
    id: 'order_004',
    restaurantId: 'rest_001',
    restaurantName: 'Test Restaurant',
    passengerId: 'pass_002',
    passengerName: 'Another Passenger',
    items: [
      { itemId: 'item_002', name: 'Butter Chicken', quantity: 2, price: 320 }
    ],
    totalAmount: 640,
    status: 'accepted',
    stationId: 'station_001',
    stationName: 'Central Station',
    trainNumber: '12348',
    coachNumber: 'S3',
    seatNumber: '22',
    deliveryTime: '35 mins',
    paymentMethod: 'online',
    paymentStatus: 'completed',
    createdAt: new Date(Date.now() - 1200000).toISOString(),
    acceptedAt: new Date(Date.now() - 900000).toISOString()
  },
  {
    id: 'order_005',
    restaurantId: 'rest_001',
    restaurantName: 'Test Restaurant',
    passengerId: 'pass_001',
    passengerName: 'Test Passenger',
    items: [
      { itemId: 'item_001', name: 'Biryani', quantity: 3, price: 250 }
    ],
    totalAmount: 750,
    status: 'delivered',
    stationId: 'station_001',
    stationName: 'Central Station',
    trainNumber: '12340',
    coachNumber: 'S1',
    seatNumber: '5',
    deliveryTime: '25 mins',
    paymentMethod: 'online',
    paymentStatus: 'completed',
    rating: 5,
    review: 'Amazing biryani!',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    deliveredAt: new Date(Date.now() - 84600000).toISOString(),
    completedAt: new Date(Date.now() - 84600000).toISOString()
  }
];

const getOrders = (req, res) => {
  const { restaurantId, status, passengerId, search } = req.query;
  
  let filtered = [...orders];
  
  if (restaurantId) {
    filtered = filtered.filter(o => o.restaurantId === restaurantId);
  }
  
  if (passengerId) {
    filtered = filtered.filter(o => o.passengerId === passengerId);
  }
  
  if (status && status !== 'all') {
    filtered = filtered.filter(o => o.status === status);
  }

  if (search) {
    const term = search.toLowerCase();
    filtered = filtered.filter(o => 
      o.id.toLowerCase().includes(term) ||
      o.trainNumber?.toLowerCase().includes(term) ||
      o.passengerName?.toLowerCase().includes(term) ||
      o.restaurantName?.toLowerCase().includes(term)
    );
  }

  // Sort by most recent first
  filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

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

  const now = new Date().toISOString();
  orders[orderIndex].status = status;
  
  if (status === 'accepted') orders[orderIndex].acceptedAt = now;
  if (status === 'preparing') orders[orderIndex].preparingAt = now;
  if (status === 'ready') orders[orderIndex].readyAt = now;
  if (status === 'delivered') {
    orders[orderIndex].deliveredAt = now;
    orders[orderIndex].completedAt = now;
  }
  if (status === 'cancelled') {
    orders[orderIndex].cancelledAt = now;
  }

  res.status(200).json({
    status: 'success',
    message: 'Order status updated',
    data: orders[orderIndex]
  });
};

const createOrder = (req, res) => {
  const { restaurantId, items, totalAmount, stationId, trainNumber, coachNumber, seatNumber, paymentMethod, specialInstructions } = req.body;

  if (!restaurantId || !items || !totalAmount) {
    return res.status(400).json({
      status: 'error',
      message: 'Missing required fields'
    });
  }

  const newOrder = {
    id: 'order_' + Date.now(),
    restaurantId,
    restaurantName: 'Test Restaurant',
    passengerId: req.user?.id || 'pass_' + Date.now(),
    passengerName: req.user?.name || 'Guest',
    items,
    totalAmount,
    status: 'pending',
    stationId: stationId || 'station_001',
    stationName: 'Central Station',
    trainNumber: trainNumber || 'N/A',
    coachNumber: coachNumber || 'N/A',
    seatNumber: seatNumber || 'N/A',
    deliveryTime: '30 mins',
    paymentMethod: paymentMethod || 'cod',
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
    specialInstructions: specialInstructions || '',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  res.status(201).json({
    status: 'success',
    message: 'Order placed successfully',
    data: newOrder
  });
};

const cancelOrder = (req, res) => {
  const { id } = req.params;
  const orderIndex = orders.findIndex(o => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({
      status: 'error',
      message: 'Order not found'
    });
  }

  if (['delivered', 'cancelled'].includes(orders[orderIndex].status)) {
    return res.status(400).json({
      status: 'error',
      message: 'Cannot cancel this order'
    });
  }

  orders[orderIndex].status = 'cancelled';
  orders[orderIndex].cancelledAt = new Date().toISOString();
  orders[orderIndex].cancellationReason = req.body.reason || 'Cancelled by user';

  res.status(200).json({
    status: 'success',
    message: 'Order cancelled successfully',
    data: orders[orderIndex]
  });
};

module.exports = {
  getOrders,
  getOrderById,
  updateOrderStatus,
  createOrder,
  cancelOrder
};
