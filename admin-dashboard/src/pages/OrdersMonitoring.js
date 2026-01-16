import React, { useState } from 'react';
import '../styles/OrdersMonitoring.css';

const OrdersMonitoring = () => {
  const [orders, setOrders] = useState([
    { id: 1, orderId: 'ORD001', restaurant: 'Delhi Diner', passenger: 'John Doe', train: '12345', amount: 450, status: 'delivered', date: '2024-01-20 10:30' },
    { id: 2, orderId: 'ORD002', restaurant: 'Biryani House', passenger: 'Jane Smith', train: '12346', amount: 650, status: 'delivering', date: '2024-01-20 11:00' },
    { id: 3, orderId: 'ORD003', restaurant: 'Pizza Corner', passenger: 'Mike Wilson', train: '12347', amount: 380, status: 'preparing', date: '2024-01-20 11:15' },
    { id: 4, orderId: 'ORD004', restaurant: 'Chai Express', passenger: 'Sarah Brown', train: '12348', amount: 220, status: 'pending', date: '2024-01-20 11:30' },
    { id: 5, orderId: 'ORD005', restaurant: 'Tandoori Kitchen', passenger: 'Robert Lee', train: '12349', amount: 520, status: 'accepted', date: '2024-01-20 11:45' }
  ]);

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(o => {
    const statusMatch = statusFilter === 'all' || o.status === statusFilter;
    const searchMatch = o.orderId.includes(searchTerm) || 
                       o.restaurant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       o.passenger.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && searchMatch;
  });

  const stats = {
    total: orders.length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    delivering: orders.filter(o => o.status === 'delivering').length,
    pending: orders.filter(o => o.status === 'pending').length,
    totalRevenue: orders.reduce((sum, o) => sum + o.amount, 0)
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
          <h3>In Transit</h3>
          <p className="stat-value">{stats.delivering}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-value">{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">₹{stats.totalRevenue}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="monitoring-controls">
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setStatusFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'accepted' ? 'active' : ''}`}
            onClick={() => setStatusFilter('accepted')}
          >
            Accepted
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'preparing' ? 'active' : ''}`}
            onClick={() => setStatusFilter('preparing')}
          >
            Preparing
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'delivering' ? 'active' : ''}`}
            onClick={() => setStatusFilter('delivering')}
          >
            Delivering
          </button>
          <button 
            className={`filter-btn ${statusFilter === 'delivered' ? 'active' : ''}`}
            onClick={() => setStatusFilter('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="monitoring-table">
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.orderId}</td>
                  <td>{order.restaurant}</td>
                  <td>{order.passenger}</td>
                  <td>{order.train}</td>
                  <td>₹{order.amount}</td>
                  <td>
                    <span className={`status-badge ${order.status}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                  <td>
                    <button className="btn-view">View</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersMonitoring;
