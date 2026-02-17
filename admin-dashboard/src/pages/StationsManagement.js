import React, { useState, useEffect } from 'react';
import { stationManagementService } from '../services/api';
import '../styles/StationsManagement.css';

const StationsManagement = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '', city: '' });

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    setLoading(true);
    try {
      const response = await stationManagementService.getStations();
      setStations(response.data || []);
    } catch (err) {
      console.error('Failed to fetch stations:', err);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddStation = async (e) => {
    e.preventDefault();
    try {
      const response = await stationManagementService.createStation(formData);
      if (response.data) {
        setStations([...stations, response.data]);
      }
      setFormData({ name: '', code: '', city: '' });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to add station:', err);
    }
  };

  const stats = {
    total: stations.length,
    active: stations.filter(s => s.status === 'active').length,
    totalRestaurants: stations.reduce((sum, s) => sum + (s.restaurants || 0), 0),
    avgRestaurants: stations.length ? Math.round(stations.reduce((sum, s) => sum + (s.restaurants || 0), 0) / stations.length) : 0
  };

  return (
    <div className="stations-management">
      <div className="management-header">
        <h1>Railway Stations Management</h1>
        <button className="btn-add" onClick={() => setShowForm(!showForm)}>
          {showForm ? '\u2715 Cancel' : '+ Add Station'}
        </button>
      </div>

      {/* Add Station Form */}
      {showForm && (
        <div className="add-station-form">
          <form onSubmit={handleAddStation}>
            <div className="form-row">
              <div className="form-group">
                <label>Station Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., New Delhi Railway Station" required />
              </div>
              <div className="form-group">
                <label>Station Code</label>
                <input type="text" name="code" value={formData.code} onChange={handleInputChange} placeholder="e.g., NDLS" required />
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="e.g., Delhi" required />
              </div>
            </div>
            <button type="submit" className="btn-submit">Add Station</button>
          </form>
        </div>
      )}

      {/* Stations Grid */}
      <div className="stations-grid">
        {loading ? (
          <div className="loading">Loading stations...</div>
        ) : stations.length > 0 ? (
          stations.map((station) => (
            <div key={station.id} className={'station-card ' + (station.status || 'active')}>
              <div className="station-header">
                <h3>{station.name}</h3>
                <span className={'status-badge ' + (station.status || 'active')}>
                  {station.status || 'active'}
                </span>
              </div>
              <div className="station-details">
                <div className="detail">
                  <span className="label">Code:</span>
                  <span className="value">{station.code}</span>
                </div>
                <div className="detail">
                  <span className="label">City:</span>
                  <span className="value">{station.city}</span>
                </div>
                <div className="detail">
                  <span className="label">Restaurants:</span>
                  <span className="value">{station.restaurants || 0}</span>
                </div>
              </div>
              <div className="station-actions">
                <button className="btn-action edit">Edit</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">No stations found</div>
        )}
      </div>

      {/* Statistics */}
      <div className="management-stats">
        <div className="stat-box">
          <h3>Total Stations</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-box">
          <h3>Active</h3>
          <p>{stats.active}</p>
        </div>
        <div className="stat-box">
          <h3>Total Restaurants</h3>
          <p>{stats.totalRestaurants}</p>
        </div>
        <div className="stat-box">
          <h3>Avg Restaurants/Station</h3>
          <p>{stats.avgRestaurants}</p>
        </div>
      </div>
    </div>
  );
};

export default StationsManagement;
