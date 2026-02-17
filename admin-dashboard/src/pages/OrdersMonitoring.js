import React, { useState, useEffect } from 'react';
import { orderMonitoringService } from '../services/api';
import '../styles/OrdersMonitoring.css';

const OrdersMonitoring = () => {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const status = statusFilter !== 'all' ? statusFilter : null;
      const response = await orderMonitoringService.getOrders(status, searchTerm);
      setOrders(response.data || []);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
    setLoading(false);
  };

  const handleSearch = () => {
    fetchOrders();
  };

  const filteredOrders = orders.filter(o => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return o.id?.toLowerCase().includes(term) ||
           o.restaurantName?.toLowerCase().includes(term) ||
           o.passengerName?.toLowerCase().includes(term) ||
           o.trainNumber?.toLowerCase().includes(term);
  });

  const stats = {
    total: orders.length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    preparing: orders.filter(o => o.status === 'preparing' || o.status === 'accepted').length,
    pending: orders.filter(o => o.status === 'pending').length,
    totalRevenue: orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  };

  return (
    <div className="orders-monitoring">
      <div className="monitoring-header">
        <h1>Orders Monitoring</h1>
        <p>Track all orders across the platform</p>
      </div>

      {/* Stats */}
      <div className="monitoring-stats">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-value">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Delivered</h3>
          <p className="stat-value">{stats.delivered}</p>
        </div>
        <div className="stat-card">
          <h3>Active</h3>
          <p className="stat-value">{stats.preparing}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-value">{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">\u20B9{stats.totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="monitoring-controls">
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="search-input"
        />

        <div className="filter-buttons">
          {['all', 'pending', 'accepted', 'preparing', 'ready', 'delivered'].map(status => (
            <button
              key={status}
              className={'filter-btn ' + (statusFilter === status ? 'active' : '')}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="monitoring-table">
        {loading ? (
          <div className="loading">Loading orders...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Restaurant</th>
                <th>Passenger</th>
                <th>Train</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">#{order.id?.slice(-6)}</td>
                    <td>{order.restaurantName || 'Unknown'}</td>
                    <td>{order.passengerName || 'Guest'}</td>
                    <td>{order.trainNumber || 'N/A'}</td>
                    <td>\u20B9{(order.totalAmount || 0).toLocaleString()}</td>
                    <td>
                      <span className={'status-badge ' + order.status}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-data">No orders found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default OrdersMonitoring;
