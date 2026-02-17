import React, { useState, useEffect } from 'react';
import { adminService, orderMonitoringService, restaurantManagementService } from '../services/api';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentRestaurants, setRecentRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, restaurantsRes] = await Promise.all([
        adminService.getDashboardStats(),
        orderMonitoringService.getOrders(),
        restaurantManagementService.getRestaurants()
      ]);
      if (statsRes.data) setStats(statsRes.data);
      if (ordersRes.data) setRecentOrders(ordersRes.data.slice(0, 5));
      if (restaurantsRes.data) setRecentRestaurants(restaurantsRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome to TrainMeal Administration Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon restaurants">\uD83C\uDF7D\uFE0F</div>
          <div className="stat-content">
            <h3>Total Restaurants</h3>
            <p className="stat-value">{stats.totalRestaurants || 0}</p>
            <p className="stat-subtext">{stats.pendingApprovals || 0} pending</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon orders">\uD83D\uDCE6</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <p className="stat-value">{(stats.totalOrders || 0).toLocaleString()}</p>
            <p className="stat-subtext">{stats.activeOrders || 0} active</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon revenue">\uD83D\uDCB0</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">\u20B9{((stats.totalRevenue || 0) / 100000).toFixed(1)}L</p>
            <p className="stat-subtext">Lifetime</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon users">\uD83D\uDC65</div>
          <div className="stat-content">
            <h3>Total Users</h3>
            <p className="stat-value">{(stats.totalUsers || 0).toLocaleString()}</p>
            <p className="stat-subtext">Registered</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon stations">\uD83D\uDE82</div>
          <div className="stat-content">
            <h3>Railway Stations</h3>
            <p className="stat-value">{stats.totalStations || 0}</p>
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
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length > 0 ? recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">#{order.id?.slice(-6)}</td>
                    <td>{order.passengerName || 'Guest'}</td>
                    <td>\u20B9{(order.totalAmount || 0).toLocaleString()}</td>
                    <td>
                      <span className={'status-badge ' + order.status}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr><td colSpan="5">No orders yet</td></tr>
                )}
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
                  <p>{restaurant.city} \u2022 {restaurant.joinDate || 'Recently'}</p>
                </div>
                <span className={'status-badge ' + restaurant.status}>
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
            <span>\u2705</span>
            <span>Approve Restaurants</span>
          </button>
          <button className="admin-action-btn">
            <span>\u26A0\uFE0F</span>
            <span>View Issues</span>
          </button>
          <button className="admin-action-btn">
            <span>\uD83D\uDCCA</span>
            <span>View Reports</span>
          </button>
          <button className="admin-action-btn">
            <span>\u2699\uFE0F</span>
            <span>System Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
