import React, { useState } from 'react';
import '../styles/StationsManagement.css';

const StationsManagement = () => {
  const [stations, setStations] = useState([
    { id: 1, name: 'New Delhi Railway Station', code: 'NDLS', city: 'Delhi', restaurants: 12, status: 'active' },
    { id: 2, name: 'Mumbai Central', code: 'MMCT', city: 'Mumbai', restaurants: 15, status: 'active' },
    { id: 3, name: 'Bangalore City Railway Station', code: 'SBC', city: 'Bangalore', restaurants: 8, status: 'active' },
    { id: 4, name: 'Hyderabad Deccan', code: 'SC', city: 'Hyderabad', restaurants: 10, status: 'inactive' },
    { id: 5, name: 'Chennai Central', code: 'MAS', city: 'Chennai', restaurants: 7, status: 'active' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    city: '',
    restaurants: 0
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'restaurants' ? parseInt(value) : value
    }));
  };

  const handleAddStation = (e) => {
    e.preventDefault();
    const newStation = {
      id: stations.length + 1,
      ...formData,
      status: 'active'
    };
    setStations([...stations, newStation]);
    setFormData({ name: '', code: '', city: '', restaurants: 0 });
    setShowForm(false);
  };

  return (
    <div className="stations-management">
      <div className="management-header">
        <h1>Railway Stations Management</h1>
        <button 
          className="btn-add"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ Add Station'}
        </button>
      </div>

      {/* Add Station Form */}
      {showForm && (
        <div className="add-station-form">
          <form onSubmit={handleAddStation}>
            <div className="form-row">
              <div className="form-group">
                <label>Station Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., New Delhi Railway Station"
                  required
                />
              </div>

              <div className="form-group">
                <label>Station Code</label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleInputChange}
                  placeholder="e.g., NDLS"
                  required
                />
              </div>

              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="e.g., Delhi"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-submit">Add Station</button>
          </form>
        </div>
      )}

      {/* Stations Grid */}
      <div className="stations-grid">
        {stations.map((station) => (
          <div key={station.id} className={`station-card ${station.status}`}>
            <div className="station-header">
              <h3>{station.name}</h3>
              <span className={`status-badge ${station.status}`}>
                {station.status}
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
                <span className="value">{station.restaurants}</span>
              </div>
            </div>

            <div className="station-actions">
              <button className="btn-action edit">Edit</button>
              <button className="btn-action delete">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics */}
      <div className="management-stats">
        <div className="stat-box">
          <h3>Total Stations</h3>
          <p>{stations.length}</p>
        </div>
        <div className="stat-box">
          <h3>Active</h3>
          <p>{stations.filter(s => s.status === 'active').length}</p>
        </div>
        <div className="stat-box">
          <h3>Total Restaurants</h3>
          <p>{stations.reduce((sum, s) => sum + s.restaurants, 0)}</p>
        </div>
        <div className="stat-box">
          <h3>Avg Restaurants/Station</h3>
          <p>
            {Math.round(
              stations.reduce((sum, s) => sum + s.restaurants, 0) / stations.length
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StationsManagement;
