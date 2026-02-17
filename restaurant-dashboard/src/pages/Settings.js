import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { restaurantService } from '../services/api';
import '../styles/Settings.css';

const Settings = () => {
  const { restaurant, setRestaurant, showNotification } = useRestaurant();
  const [formData, setFormData] = useState(restaurant || {});
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [operatingHours, setOperatingHours] = useState({
    monday: { open: '10:00', close: '22:00', closed: false },
    tuesday: { open: '10:00', close: '22:00', closed: false },
    wednesday: { open: '10:00', close: '22:00', closed: false },
    thursday: { open: '10:00', close: '22:00', closed: false },
    friday: { open: '10:00', close: '22:00', closed: false },
    saturday: { open: '10:00', close: '23:00', closed: false },
    sunday: { open: '10:00', close: '23:00', closed: false }
  });

  useEffect(() => {
    if (restaurant) {
      setFormData(restaurant);
      if (restaurant.operatingHours) {
        setOperatingHours(restaurant.operatingHours);
      }
    }
  }, [restaurant]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmitProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      await restaurantService.updateProfile(restaurantId, formData);
      setRestaurant(formData);
      showNotification('Restaurant profile updated successfully', 'success');
    } catch (err) {
      showNotification('Failed to update restaurant profile', 'error');
    }
    setLoading(false);
  };

  const handleOperatingHoursChange = (day, field, value) => {
    setOperatingHours(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }));
  };

  const handleSubmitOperatingHours = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      await restaurantService.updateOperatingHours(operatingHours, restaurantId);
      showNotification('Operating hours updated successfully', 'success');
    } catch (err) {
      showNotification('Failed to update operating hours', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings & Profile</h1>
      </div>

      {/* Tabs */}
      <div className="settings-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Restaurant Profile
        </button>
        <button 
          className={`tab-btn ${activeTab === 'hours' ? 'active' : ''}`}
          onClick={() => setActiveTab('hours')}
        >
          Operating Hours
        </button>
        <button 
          className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          Security
        </button>
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <form onSubmit={handleSubmitProfile} className="settings-form">
          <div className="form-section">
            <h2>Restaurant Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Restaurant Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber || ''}
                  onChange={handleInputChange}
                  readOnly
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address || ''}
                  onChange={handleInputChange}
                  placeholder="Street address, city, state"
                  rows="3"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Cuisine Type</label>
                <select 
                  name="cuisineType"
                  value={formData.cuisineType || ''}
                  onChange={handleInputChange}
                >
                  <option value="">Select cuisine type</option>
                  <option value="North Indian">North Indian</option>
                  <option value="South Indian">South Indian</option>
                  <option value="Chinese">Chinese</option>
                  <option value="Mughlai">Mughlai</option>
                  <option value="Fast Food">Fast Food</option>
                  <option value="Continental">Continental</option>
                  <option value="Multi-Cuisine">Multi-Cuisine</option>
                </select>
              </div>

              <div className="form-group">
                <label>Max Delivery Time (minutes)</label>
                <input
                  type="number"
                  name="maxDeliveryTime"
                  value={formData.maxDeliveryTime || ''}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Operating Hours Tab */}
      {activeTab === 'hours' && (
        <form onSubmit={handleSubmitOperatingHours} className="settings-form">
          <div className="form-section">
            <h2>Operating Hours</h2>

            {Object.entries(operatingHours).map(([day, hours]) => (
              <div key={day} className="hours-row">
                <label className="day-label">{day.charAt(0).toUpperCase() + day.slice(1)}</label>
                
                <div className="hours-input">
                  <input
                    type="time"
                    value={hours.open}
                    onChange={(e) => handleOperatingHoursChange(day, 'open', e.target.value)}
                  />
                  <span>to</span>
                  <input
                    type="time"
                    value={hours.close}
                    onChange={(e) => handleOperatingHoursChange(day, 'close', e.target.value)}
                  />
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={hours.closed}
                    onChange={(e) => handleOperatingHoursChange(day, 'closed', e.target.checked)}
                  />
                  Closed
                </label>
              </div>
            ))}

            <div className="form-actions">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? 'Saving...' : 'Save Hours'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="settings-form">
          <div className="form-section">
            <h2>Security Settings</h2>

            <div className="security-option">
              <h3>Change Password</h3>
              <p>Update your login password</p>
              <button className="btn-secondary">Change Password</button>
            </div>

            <div className="security-option">
              <h3>Two-Factor Authentication</h3>
              <p>Add an extra layer of security to your account</p>
              <button className="btn-secondary">Enable 2FA</button>
            </div>

            <div className="security-option">
              <h3>Login Activity</h3>
              <p>View recent login attempts and devices</p>
              <button className="btn-secondary">View Activity</button>
            </div>

            <div className="security-option">
              <h3>Account Status</h3>
              <p>Verification Status: <span className={formData.isVerified ? 'verified' : 'pending'}>
                {formData.isVerified ? '✓ Verified' : '⏳ Pending'}
              </span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
