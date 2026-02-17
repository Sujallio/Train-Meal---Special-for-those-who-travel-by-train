import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { orderService, restaurantService } from '../services/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { setOrders, showNotification, restaurant } = useRestaurant();
  const [todayOrders, setTodayOrders] = useState(0);
  const [todayEarnings, setTodayEarnings] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [completedOrders, setCompletedOrders] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      
      // Fetch orders
      const ordersRes = await orderService.getOrders(restaurantId);
      if (ordersRes.data) {
        setRecentOrders(ordersRes.data.slice(0, 10));
        setTodayOrders(ordersRes.data.length);
        setPendingOrders(ordersRes.data.filter(o => o.status === 'pending' || o.status === 'accepted').length);
        setCompletedOrders(ordersRes.data.filter(o => o.status === 'delivered').length);
      }

      // Fetch stats for earnings
      const statsRes = await restaurantService.getStats(restaurantId);
      if (statsRes.data) {
        setTodayEarnings(statsRes.data.todayEarnings || 0);
      }
    } catch (err) {
      showNotification('Failed to load dashboard data', 'error');
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {restaurant?.name || 'Restaurant'}!</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon today-orders">📋</div>
          <div className="stat-content">
            <h3>Today's Orders</h3>
            <p className="stat-value">{todayOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon earnings">💰</div>
          <div className="stat-content">
            <h3>Today's Earnings</h3>
            <p className="stat-value">₹{todayEarnings.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">⏳</div>
          <div className="stat-content">
            <h3>Pending Orders</h3>
            <p className="stat-value">{pendingOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div className="stat-content">
            <h3>Completed Orders</h3>
            <p className="stat-value">{completedOrders}</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <h2>Recent Orders</h2>
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id?.slice(-6) || 'N/A'}</td>
                    <td>{order.passengerName || 'Guest'}</td>
                    <td>{order.items?.length || 0} items</td>
                    <td>₹{order.totalAmount?.toLocaleString() || 0}</td>
                    <td>
                      <span className={`status ${order.status}`}>
                        {order.status || 'pending'}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleTimeString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">No orders yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn manage-orders">
            <span>📦</span>
            <span>Manage Orders</span>
          </button>
          <button className="action-btn menu">
            <span>🍕</span>
            <span>Menu Items</span>
          </button>
          <button className="action-btn staff">
            <span>👥</span>
            <span>Delivery Staff</span>
          </button>
          <button className="action-btn earnings">
            <span>📊</span>
            <span>View Earnings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
