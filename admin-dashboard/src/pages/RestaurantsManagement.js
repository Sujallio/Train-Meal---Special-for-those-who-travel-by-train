import React, { useState, useEffect } from 'react';
import { restaurantManagementService } from '../services/api';
import '../styles/RestaurantsManagement.css';

const RestaurantsManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, [filterStatus]);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const status = filterStatus !== 'all' ? filterStatus : null;
      const response = await restaurantManagementService.getRestaurants(status);
      setRestaurants(response.data || []);
    } catch (err) {
      console.error('Failed to fetch restaurants:', err);
    }
    setLoading(false);
  };

  const filteredRestaurants = restaurants.filter(r => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return r.name?.toLowerCase().includes(term) ||
           r.email?.toLowerCase().includes(term) ||
           r.city?.toLowerCase().includes(term);
  });

  const handleApprove = async (id) => {
    try {
      await restaurantManagementService.approveRestaurant(id);
      setRestaurants(restaurants.map(r =>
        r.id === id ? { ...r, status: 'verified' } : r
      ));
    } catch (err) {
      console.error('Failed to approve restaurant:', err);
    }
  };

  const handleSuspend = async (id) => {
    try {
      await restaurantManagementService.suspendRestaurant(id);
      setRestaurants(restaurants.map(r =>
        r.id === id ? { ...r, status: 'suspended' } : r
      ));
    } catch (err) {
      console.error('Failed to suspend restaurant:', err);
    }
  };

  const stats = {
    total: restaurants.length,
    verified: restaurants.filter(r => r.status === 'verified').length,
    pending: restaurants.filter(r => r.status === 'pending').length,
    suspended: restaurants.filter(r => r.status === 'suspended').length
  };

  return (
    <div className="restaurants-management">
      <div className="management-header">
        <h1>Restaurants Management</h1>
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
          {['all', 'verified', 'pending', 'suspended'].map(status => (
            <button
              key={status}
              className={'filter-btn ' + (filterStatus === status ? 'active' : '')}
              onClick={() => setFilterStatus(status)}
            >
              {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Restaurants Table */}
      <div className="management-table">
        {loading ? (
          <div className="loading">Loading restaurants...</div>
        ) : (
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
                    <td className="orders-count">{restaurant.totalOrders || 0}</td>
                    <td>
                      <span className="rating">{'\u2B50'} {restaurant.rating || 'N/A'}</span>
                    </td>
                    <td>
                      <span className={'status-badge ' + restaurant.status}>
                        {restaurant.status}
                      </span>
                    </td>
                    <td className="actions">
                      {restaurant.status === 'pending' && (
                        <button
                          className="action-btn approve"
                          onClick={() => handleApprove(restaurant.id)}
                        >
                          Approve
                        </button>
                      )}
                      {restaurant.status !== 'suspended' && (
                        <button
                          className="action-btn suspend"
                          onClick={() => handleSuspend(restaurant.id)}
                        >
                          Suspend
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
        )}
      </div>

      {/* Statistics */}
      <div className="management-stats">
        <div className="stat-box">
          <h3>Total Restaurants</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-box">
          <h3>Verified</h3>
          <p>{stats.verified}</p>
        </div>
        <div className="stat-box">
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>
        <div className="stat-box">
          <h3>Suspended</h3>
          <p>{stats.suspended}</p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantsManagement;
