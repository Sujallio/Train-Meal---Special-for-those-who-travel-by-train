import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantService } from '../services/api';
import '../styles/PassengerHome.css';

export default function PassengerHome() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeOrders, setActiveOrders] = useState([]);
  const [stats, setStats] = useState({ totalOrders: 0, savedAmount: 0, loyaltyPoints: 0 });

  const user = JSON.parse(localStorage.getItem('passengerUser') || '{}');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch nearby restaurants
        const restaurantRes = await restaurantService.getAll();
        setRestaurants(restaurantRes.data || []);

        // Mock data for active orders (in real app, fetch from API)
        setActiveOrders([
          { id: '1001', restaurant: 'Taj Express', status: 'preparing', eta: '15 mins', amount: 520 },
          { id: '1002', restaurant: 'Burger Station', status: 'ready', eta: 'Ready for pickup', amount: 350 }
        ]);

        // Mock stats
        setStats({
          totalOrders: 47,
          savedAmount: 1250,
          loyaltyPoints: 2340
        });
      } catch (err) {
        setError('Failed to load restaurants');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading-spinner">Loading your dashboard...</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h1>Welcome, {user.name || 'Passenger'} 👋</h1>
        <p className="location">📍 Current Location: Train Station Area</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🍔</div>
          <div className="stat-content">
            <div className="stat-label">Total Orders</div>
            <div className="stat-value">{stats.totalOrders}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-label">Amount Saved</div>
            <div className="stat-value">₹{stats.savedAmount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-label">Loyalty Points</div>
            <div className="stat-value">{stats.loyaltyPoints}</div>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <div className="active-orders">
          <h2>Your Active Orders</h2>
          <div className="orders-list">
            {activeOrders.map(order => (
              <div key={order.id} className="order-card-home">
                <div className="order-card-header">
                  <div>
                    <div className="order-restaurant">{order.restaurant}</div>
                    <div className="order-id-small">Order #{order.id}</div>
                  </div>
                  <span className={`order-status-badge ${order.status}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <div className="order-card-body">
                  <div className="order-eta">⏱️ {order.eta}</div>
                  <div className="order-amount">₹{order.amount}</div>
                </div>
                <button
                  className="btn btn-small"
                  onClick={() => navigate(`/order/${order.id}`)}
                >
                  Track Order
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-btn" onClick={() => navigate('/restaurants')}>
          <span className="action-icon">🏪</span>
          <span className="action-label">Browse Restaurants</span>
        </button>
        <button className="action-btn" onClick={() => navigate('/cart')}>
          <span className="action-icon">🛒</span>
          <span className="action-label">View Cart</span>
        </button>
        <button className="action-btn" onClick={() => navigate('/orders')}>
          <span className="action-icon">📋</span>
          <span className="action-label">Order History</span>
        </button>
      </div>

      {/* Featured Restaurants */}
      <div className="featured-section">
        <h2>Featured Restaurants</h2>
        <div className="restaurants-preview">
          {restaurants.slice(0, 4).map(restaurant => (
            <div
              key={restaurant.id}
              className="restaurant-preview-card"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
            >
              <div className="preview-image">🍽️</div>
              <div className="preview-info">
                <div className="preview-name">{restaurant.name}</div>
                <div className="preview-cuisine">{restaurant.cuisine}</div>
                <div className="preview-rating">⭐ {restaurant.rating || 4.5}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}
    </div>
  );
}
