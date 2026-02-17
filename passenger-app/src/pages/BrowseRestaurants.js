import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantService } from '../services/api';
import '../styles/BrowseRestaurants.css';

export default function BrowseRestaurants() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const cuisineOptions = [
    'All',
    'Indian',
    'Chinese',
    'Continental',
    'Fast Food',
    'Vegetarian',
    'Seafood'
  ];

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await restaurantService.getAll();
        setRestaurants(response.data || []);
        setFiltered(response.data || []);
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  useEffect(() => {
    let results = restaurants;

    // Filter by search term
    if (searchTerm) {
      results = results.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.cuisineType || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by cuisine
    if (selectedCuisine && selectedCuisine !== 'All') {
      results = results.filter(r =>
        (r.cuisineType || '').toLowerCase().includes(selectedCuisine.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'rating') {
      results.sort((a, b) => (b.rating || 4) - (a.rating || 4));
    } else if (sortBy === 'delivery') {
      results.sort((a, b) => (a.deliveryTime || 30) - (b.deliveryTime || 30));
    } else if (sortBy === 'price') {
      results.sort((a, b) => (a.priceRange || 500) - (b.priceRange || 500));
    }

    setFiltered(results);
  }, [searchTerm, selectedCuisine, sortBy, restaurants]);

  return (
    <div className="browse-container">
      {/* Search & Filters Section */}
      <div className="search-section">
        <div className="search-bar-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>

        <div className="filters-container">
          {/* Cuisine Filter */}
          <div className="filter-group">
            <label className="filter-label">Cuisine</label>
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="filter-select"
            >
              {cuisineOptions.map(cuisine => (
                <option key={cuisine} value={cuisine === 'All' ? '' : cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="rating">Rating (High to Low)</option>
              <option value="delivery">Delivery Time</option>
              <option value="price">Price Range</option>
            </select>
          </div>
        </div>

        <div className="results-count">
          {filtered.length} restaurant{filtered.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Restaurants Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading restaurants...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <p>No restaurants found matching your criteria</p>
          <button className="btn btn-secondary" onClick={() => {
            setSearchTerm('');
            setSelectedCuisine('');
          }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="restaurants-grid">
          {filtered.map(restaurant => (
            <div
              key={restaurant.id}
              className="restaurant-card-large"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
            >
              <div className="card-image">
                <div className="image-placeholder">🍽️</div>
                {restaurant.isOpen === false && (
                  <div className="closed-badge">CLOSED</div>
                )}
              </div>

              <div className="card-content">
                <h3 className="restaurant-name">{restaurant.name}</h3>

                <div className="restaurant-meta">
                  <span className="cuisine-badge">{restaurant.cuisineType}</span>
                  <span className="rating-badge">⭐ {restaurant.rating || 4.5}</span>
                </div>

                <div className="restaurant-details">
                  <div className="detail-item">
                    <span className="detail-icon">🚚</span>
                    <span className="detail-value">{restaurant.deliveryTime || 30} mins</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">💵</span>
                    <span className="detail-value">₹{restaurant.priceRange || 500}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-value">{restaurant.distance || 0.5} km</span>
                  </div>
                </div>

                <div className="restaurant-description">
                  {restaurant.description || 'Order fresh food from this restaurant'}
                </div>

                <button className="btn btn-card">
                  View Menu →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
