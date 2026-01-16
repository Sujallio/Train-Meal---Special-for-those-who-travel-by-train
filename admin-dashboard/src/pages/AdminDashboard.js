import React, { useState, useEffect } from 'react';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRestaurants: 145,
    activeRestaurants: 132,
    totalOrders: 8234,
    todayOrders: 234,
    totalRevenue: 2345000,
    todayRevenue: 45000,
    totalUsers: 5678,
    activeUsers: 4234,
    totalStations: 50
  });

  const [recentOrders, setRecentOrders] = useState([
    { id: 1, orderId: 'ORD001', restaurant: 'Delhi Diner', amount: 450, status: 'delivered', time: '2 hours ago' },
    { id: 2, orderId: 'ORD002', restaurant: 'Biryani House', amount: 650, status: 'delivering', time: '1 hour ago' },
    { id: 3, orderId: 'ORD003', restaurant: 'Pizza Corner', amount: 380, status: 'accepted', time: '30 mins ago' },
    { id: 4, orderId: 'ORD004', restaurant: 'Chai Express', amount: 220, status: 'pending', time: '15 mins ago' }
  ]);

  const [recentRestaurants, setRecentRestaurants] = useState([
    { id: 1, name: 'Delhi Diner', status: 'verified', date: '2024-01-15' },
    { id: 2, name: 'Biryani House', status: 'verified', date: '2024-01-14' },
    { id: 3, name: 'Pizza Corner', status: 'pending', date: '2024-01-13' }
  ]);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome to TrainMeal Administration Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon restaurants">🍽️</div>
          <div className="stat-content">
            <h3>Total Restaurants</h3>
            <p className="stat-value">{stats.totalRestaurants}</p>
            <p className="stat-subtext">{stats.activeRestaurants} active</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon orders">📦</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-value">{stats.totalOrders}</p>
            <p className="stat-subtext">{stats.todayOrders} today</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon revenue">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">₹{(stats.totalRevenue / 100000).toFixed(1)}L</p>
            <p className="stat-subtext">₹{stats.todayRevenue} today</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon users">👥</div>
          <div className="stat-content">
            <h3>Total Users</h3>
            <p className="stat-value">{stats.totalUsers}</p>
            <p className="stat-subtext">{stats.activeUsers} active</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon stations">🚂</div>
          <div className="stat-content">
            <h3>Railway Stations</h3>
            <p className="stat-value">{stats.totalStations}</p>
            <p className="stat-subtext">Connected</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="admin-recent-section">
        <div className="admin-recent-orders">
          <h2>Recent Orders</h2>
          <div className="admin-orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Restaurant</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">#{order.orderId}</td>
                    <td>{order.restaurant}</td>
                    <td>₹{order.amount}</td>
                    <td>
                      <span className={`status-badge ${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-recent-restaurants">
          <h2>Recent Restaurant Registrations</h2>
          <div className="restaurants-list">
            {recentRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-item">
                <div className="restaurant-info">
                  <h3>{restaurant.name}</h3>
                  <p>{restaurant.date}</p>
                </div>
                <span className={`status-badge ${restaurant.status}`}>
                  {restaurant.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="admin-quick-actions">
        <h2>Quick Actions</h2>
        <div className="admin-actions-grid">
          <button className="admin-action-btn">
            <span>✅</span>
            <span>Approve Restaurants</span>
          </button>
          <button className="admin-action-btn">
            <span>⚠️</span>
            <span>View Issues</span>
          </button>
          <button className="admin-action-btn">
            <span>📊</span>
            <span>View Reports</span>
          </button>
          <button className="admin-action-btn">
            <span>⚙️</span>
            <span>System Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
