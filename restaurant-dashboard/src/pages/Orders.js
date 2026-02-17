import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { orderService } from '../services/api';
import '../styles/Orders.css';

const Orders = () => {
  const { showNotification, restaurant } = useRestaurant();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, [statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      const status = statusFilter !== 'all' ? statusFilter : null;
      const response = await orderService.getOrders(restaurantId, status);
      setOrders(response.data || []);
    } catch (err) {
      showNotification('Failed to fetch orders', 'error');
    }
    setLoading(false);
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      showNotification('Order updated to ' + newStatus, 'success');
      fetchOrders();
      setSelectedOrder(null);
    } catch (err) {
      showNotification('Failed to update order', 'error');
    }
  };

  const filteredOrders = orders.filter(order =>
    order.id?.includes(searchTerm) || 
    order.passengerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.trainNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Orders Management</h1>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search by Order ID or Customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        {['all', 'pending', 'accepted', 'preparing', 'ready', 'delivered'].map(status => (
          <button
            key={status}
            className={'filter-btn ' + (statusFilter === status ? 'active' : '')}
            onClick={() => setStatusFilter(status)}
          >
            {status === 'all' ? 'All Orders' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="orders-container">
        {/* Orders List */}
        <div className="orders-list">
          {loading ? (
            <div className="loading">Loading orders...</div>
          ) : filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className={'order-card ' + order.status}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="order-header">
                  <span className="order-id">#{order.id?.slice(-6)}</span>
                  <span className={'status-badge ' + order.status}>
                    {order.status}
                  </span>
                </div>
                <div className="order-customer">
                  <p><strong>{order.passengerName || 'Guest'}</strong></p>
                  <p>Train: {order.trainNumber || 'N/A'}</p>
                </div>
                <div className="order-details">
                  <p>{order.items?.length || 0} items</p>
                  <p>\u20B9{order.totalAmount?.toLocaleString() || 0}</p>
                </div>
                <div className="order-time">
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
            ))
          ) : (
            <div className="no-orders">No orders found</div>
          )}
        </div>

        {/* Order Details */}
        {selectedOrder && (
          <div className="order-details-panel">
            <div className="details-header">
              <h2>Order Details</h2>
              <button onClick={() => setSelectedOrder(null)}>\u2715</button>
            </div>

            <div className="details-content">
              {/* Customer Info */}
              <div className="info-section">
                <h3>Customer Information</h3>
                <p><strong>Name:</strong> {selectedOrder.passengerName || 'Guest'}</p>
                <p><strong>Order ID:</strong> {selectedOrder.id}</p>
              </div>

              {/* Order Items */}
              <div className="info-section">
                <h3>Order Items</h3>
                <div className="items-list">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="item">
                      <span>{item.name}</span>
                      <span>\u00D7{item.quantity}</span>
                      <span>\u20B9{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Train & Station Info */}
              <div className="info-section">
                <h3>Train Information</h3>
                <p><strong>Train:</strong> {selectedOrder.trainNumber}</p>
                <p><strong>Coach:</strong> {selectedOrder.coachNumber}</p>
                <p><strong>Seat:</strong> {selectedOrder.seatNumber || 'N/A'}</p>
                <p><strong>Station:</strong> {selectedOrder.stationName || 'N/A'}</p>
              </div>

              {/* Pricing */}
              <div className="info-section">
                <h3>Pricing</h3>
                <p><strong>Total Amount:</strong> \u20B9{selectedOrder.totalAmount?.toLocaleString()}</p>
                <p><strong>Payment:</strong> {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})</p>
              </div>

              {/* Special Instructions */}
              {selectedOrder.specialInstructions && (
                <div className="info-section">
                  <h3>Special Instructions</h3>
                  <p>{selectedOrder.specialInstructions}</p>
                </div>
              )}

              {/* Status Update */}
              <div className="info-section">
                <h3>Update Status</h3>
                <div className="status-buttons">
                  {selectedOrder.status === 'pending' && (
                    <button 
                      className="btn-accept"
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'accepted')}
                    >
                      Accept
                    </button>
                  )}
                  {selectedOrder.status === 'accepted' && (
                    <button 
                      className="btn-preparing"
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'preparing')}
                    >
                      Start Preparing
                    </button>
                  )}
                  {selectedOrder.status === 'preparing' && (
                    <button 
                      className="btn-ready"
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'ready')}
                    >
                      Mark Ready
                    </button>
                  )}
                  {selectedOrder.status === 'ready' && (
                    <button 
                      className="btn-delivered"
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'delivered')}
                    >
                      Mark Delivered
                    </button>
                  )}
                  {!['delivered', 'cancelled'].includes(selectedOrder.status) && (
                    <button 
                      className="btn-cancel"
                      onClick={() => handleUpdateStatus(selectedOrder.id, 'cancelled')}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
