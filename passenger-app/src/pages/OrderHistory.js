import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';
import '../styles/OrderHistory.css';

export default function OrderHistory() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const user = JSON.parse(localStorage.getItem('passengerUser') || '{}');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderService.getByPassenger(user.id);
        const orderList = response.data || [];
        setOrders(orderList);
        filterAndSort(orderList, 'all', 'recent');
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user.id]);

  const filterAndSort = (orderList, status, sort) => {
    let filtered = orderList;

    if (status !== 'all') {
      filtered = filtered.filter(order => order.status === status);
    }

    if (sort === 'recent') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === 'oldest') {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === 'amount-high') {
      filtered.sort((a, b) => b.totalAmount - a.totalAmount);
    }

    setFilteredOrders(filtered);
  };

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    filterAndSort(orders, status, sortBy);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    filterAndSort(orders, statusFilter, sort);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#fff3cd',
      accepted: '#cfe2ff',
      preparing: '#e2e3e5',
      ready: '#d1e7dd',
      'in-delivery': '#fff3cd',
      delivered: '#d1e7dd',
      cancelled: '#f8d7da'
    };
    return colors[status] || '#ecf0f1';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      accepted: '✅',
      preparing: '👨‍🍳',
      ready: '📦',
      'in-delivery': '🚚',
      delivered: '🎉',
      cancelled: '❌'
    };
    return icons[status] || '📋';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="history-container">
        <div className="loading-spinner">Loading your orders...</div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>Order History</h1>
        <p className="total-orders">Total Orders: {orders.length}</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">📋</div>
          <h2>No orders yet</h2>
          <p>Start ordering from your favorite restaurants</p>
          <button className="btn btn-primary" onClick={() => navigate('/restaurants')}>
            Browse Restaurants
          </button>
        </div>
      ) : (
        <>
          {/* Filters and Sort */}
          <div className="controls-section">
            <div className="filter-group">
              <label>Status Filter:</label>
              <div className="status-filters">
                <button
                  className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                  onClick={() => handleStatusChange('all')}
                >
                  All Orders
                </button>
                <button
                  className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
                  onClick={() => handleStatusChange('pending')}
                >
                  Pending
                </button>
                <button
                  className={`filter-btn ${statusFilter === 'delivered' ? 'active' : ''}`}
                  onClick={() => handleStatusChange('delivered')}
                >
                  Delivered
                </button>
                <button
                  className={`filter-btn ${statusFilter === 'cancelled' ? 'active' : ''}`}
                  onClick={() => handleStatusChange('cancelled')}
                >
                  Cancelled
                </button>
              </div>
            </div>

            <div className="sort-group">
              <label>Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="sort-select"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="amount-high">Highest Amount</option>
              </select>
            </div>
          </div>

          {/* Orders List */}
          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <div className="no-filtered">
                <p>No orders found for selected filters</p>
              </div>
            ) : (
              filteredOrders.map(order => (
                <div
                  key={order.id}
                  className="order-history-card"
                  onClick={() => navigate(`/order/${order.id}`)}
                >
                  <div className="order-card-left">
                    <div className="order-number">
                      <span className="label">Order #</span>
                      <span className="value">{order.id}</span>
                    </div>
                    <div className="order-restaurant">
                      <span className="label">Restaurant</span>
                      <span className="value">{order.restaurantName}</span>
                    </div>
                    <div className="order-date">
                      <span className="label">Ordered</span>
                      <span className="value">{formatDate(order.createdAt)}</span>
                    </div>
                  </div>

                  <div className="order-card-middle">
                    <div className="items-preview">
                      <span className="items-count">{order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}</span>
                      {order.items?.slice(0, 2).map((item, idx) => (
                        <div key={idx} className="item-preview">
                          {item.name} x{item.quantity}
                        </div>
                      ))}
                      {order.items?.length > 2 && (
                        <div className="items-more">+{order.items.length - 2} more</div>
                      )}
                    </div>
                  </div>

                  <div className="order-card-right">
                    <div className="order-status-display">
                      <span className="status-icon">{getStatusIcon(order.status)}</span>
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(order.status) }}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('-', ' ')}
                      </span>
                    </div>

                    <div className="order-amount">
                      <span className="amount">₹{order.totalAmount}</span>
                    </div>

                    <button className="order-action-btn">
                      View Details →
                    </button>

                    {order.status === 'delivered' && (
                      <div className="order-rating">
                        <span className="rating-label">Rate this order</span>
                        <div className="stars">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button key={star} className="star-btn">⭐</button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
