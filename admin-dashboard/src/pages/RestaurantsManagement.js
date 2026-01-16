import React, { useState } from 'react';
import '../styles/RestaurantsManagement.css';

const RestaurantsManagement = () => {
  const [restaurants, setRestaurants] = useState([
    { id: 1, name: 'Delhi Diner', email: 'delhi@example.com', city: 'Delhi', status: 'verified', orders: 234, rating: 4.5 },
    { id: 2, name: 'Biryani House', email: 'biryani@example.com', city: 'Hyderabad', status: 'verified', orders: 189, rating: 4.7 },
    { id: 3, name: 'Pizza Corner', email: 'pizza@example.com', city: 'Mumbai', status: 'pending', orders: 45, rating: 4.2 },
    { id: 4, name: 'Chai Express', email: 'chai@example.com', city: 'Delhi', status: 'suspended', orders: 156, rating: 3.8 },
    { id: 5, name: 'Tandoori Kitchen', email: 'tandoori@example.com', city: 'Bangalore', status: 'verified', orders: 267, rating: 4.6 }
  ]);

  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRestaurants = restaurants.filter(r => {
    const statusMatch = filterStatus === 'all' || r.status === filterStatus;
    const searchMatch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       r.email.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && searchMatch;
  });

  const handleApprove = (id) => {
    setRestaurants(restaurants.map(r =>
      r.id === id ? { ...r, status: 'verified' } : r
    ));
  };

  const handleSuspend = (id) => {
    setRestaurants(restaurants.map(r =>
      r.id === id ? { ...r, status: 'suspended' } : r
    ));
  };

  return (
    <div className="restaurants-management">
      <div className="management-header">
        <h1>Restaurants Management</h1>
        <button className="btn-add">+ Add Restaurant</button>
      </div>

      {/* Search and Filter */}
      <div className="management-controls">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'verified' ? 'active' : ''}`}
            onClick={() => setFilterStatus('verified')}
          >
            Verified
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'suspended' ? 'active' : ''}`}
            onClick={() => setFilterStatus('suspended')}
          >
            Suspended
          </button>
        </div>
      </div>

      {/* Restaurants Table */}
      <div className="management-table">
        <table>
          <thead>
            <tr>
              <th>Restaurant Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Orders</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <tr key={restaurant.id}>
                  <td className="restaurant-name">{restaurant.name}</td>
                  <td>{restaurant.email}</td>
                  <td>{restaurant.city}</td>
                  <td className="orders-count">{restaurant.orders}</td>
                  <td>
                    <span className="rating">⭐ {restaurant.rating}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${restaurant.status}`}>
                      {restaurant.status}
                    </span>
                  </td>
                  <td className="actions">
                    <button className="action-btn view">👁️</button>
                    <button className="action-btn edit">✏️</button>
                    {restaurant.status === 'pending' && (
                      <button 
                        className="action-btn approve"
                        onClick={() => handleApprove(restaurant.id)}
                      >
                        ✅
                      </button>
                    )}
                    {restaurant.status !== 'suspended' && (
                      <button 
                        className="action-btn suspend"
                        onClick={() => handleSuspend(restaurant.id)}
                      >
                        ⛔
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-data">No restaurants found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Statistics */}
      <div className="management-stats">
        <div className="stat-box">
          <h3>Total Restaurants</h3>
          <p>{restaurants.length}</p>
        </div>
        <div className="stat-box">
          <h3>Verified</h3>
          <p>{restaurants.filter(r => r.status === 'verified').length}</p>
        </div>
        <div className="stat-box">
          <h3>Pending</h3>
          <p>{restaurants.filter(r => r.status === 'pending').length}</p>
        </div>
        <div className="stat-box">
          <h3>Suspended</h3>
          <p>{restaurants.filter(r => r.status === 'suspended').length}</p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantsManagement;
