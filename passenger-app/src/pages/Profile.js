import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import '../styles/Profile.css';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('passengerUser') || '{}'));
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    city: user.city || '',
    pincode: user.pincode || ''
  });
  const [savedAddresses, setSavedAddresses] = useState([
    { id: 1, label: 'Home', address: '123 Main St, Delhi' },
    { id: 2, label: 'Office', address: '456 Business Park, Bangalore' }
  ]);
  const [newAddress, setNewAddress] = useState({ label: '', address: '' });
  const [preferences, setPreferences] = useState({
    notifications: true,
    emailUpdates: false,
    pushNotifications: true,
    smsAlerts: true
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Call API to update profile
      await userService.updateProfile(formData);
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('passengerUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setSuccess('Profile updated successfully');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = () => {
    if (!newAddress.label || !newAddress.address) {
      setError('Please fill all address fields');
      return;
    }
    setSavedAddresses([...savedAddresses, { id: Date.now(), ...newAddress }]);
    setNewAddress({ label: '', address: '' });
    setSuccess('Address added successfully');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDeleteAddress = (id) => {
    setSavedAddresses(savedAddresses.filter(addr => addr.id !== id));
  };

  const handlePreferenceChange = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLogout = () => {
    localStorage.removeItem('passengerToken');
    localStorage.removeItem('passengerUser');
    navigate('/login');
  };

  return (
    <div className="profile-container">
      <h1 className="page-title">My Profile</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="profile-content">
        {/* Left Section - Profile Info */}
        <div className="profile-section">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name?.charAt(0).toUpperCase() || 'P'}
            </div>
            <div className="profile-info-header">
              <h2>{user.name || 'Passenger'}</h2>
              <p className="email">{user.email}</p>
              <button
                className="link-btn"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel Editing' : 'Edit Profile'}
              </button>
            </div>
          </div>

          {/* Personal Information */}
          <div className="info-section">
            <h3>Personal Information</h3>

            {isEditing ? (
              <div className="edit-form">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="form-input"
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleFormChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleFormChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="button-group">
                  <button
                    className="btn btn-primary"
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="info-display">
                <div className="info-row">
                  <span className="label">Name:</span>
                  <span className="value">{user.name}</span>
                </div>
                <div className="info-row">
                  <span className="label">Email:</span>
                  <span className="value">{user.email}</span>
                </div>
                <div className="info-row">
                  <span className="label">Phone:</span>
                  <span className="value">{user.phone || 'Not set'}</span>
                </div>
                <div className="info-row">
                  <span className="label">Address:</span>
                  <span className="value">{user.address || 'Not set'}</span>
                </div>
                <div className="info-row">
                  <span className="label">City:</span>
                  <span className="value">{user.city || 'Not set'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Saved Addresses */}
          <div className="info-section">
            <h3>Saved Addresses</h3>

            <div className="addresses-list">
              {savedAddresses.map(addr => (
                <div key={addr.id} className="address-card">
                  <div className="address-header">
                    <span className="address-label">{addr.label}</span>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteAddress(addr.id)}
                    >
                      🗑️
                    </button>
                  </div>
                  <p className="address-text">{addr.address}</p>
                  <button className="use-btn">Use for Order</button>
                </div>
              ))}
            </div>

            <div className="add-address">
              <h4>Add New Address</h4>
              <div className="add-address-form">
                <input
                  type="text"
                  placeholder="Label (e.g., Home, Office)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  className="form-input"
                />
                <textarea
                  placeholder="Full address"
                  value={newAddress.address}
                  onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                  className="form-input textarea"
                  rows="3"
                />
                <button className="btn btn-secondary" onClick={handleAddAddress}>
                  Add Address
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Preferences & Actions */}
        <div className="sidebar-section">
          {/* Preferences */}
          <div className="preference-section">
            <h3>Preferences</h3>

            <div className="preference-item">
              <div className="preference-info">
                <span className="preference-label">Push Notifications</span>
                <p className="preference-desc">Get order updates</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.pushNotifications}
                  onChange={() => handlePreferenceChange('pushNotifications')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <span className="preference-label">SMS Alerts</span>
                <p className="preference-desc">Receive SMS updates</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.smsAlerts}
                  onChange={() => handlePreferenceChange('smsAlerts')}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="preference-item">
              <div className="preference-info">
                <span className="preference-label">Email Updates</span>
                <p className="preference-desc">Weekly newsletters</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={preferences.emailUpdates}
                  onChange={() => handlePreferenceChange('emailUpdates')}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          {/* Account Stats */}
          <div className="stats-section">
            <h3>Account Stats</h3>
            <div className="stat-item">
              <span className="stat-label">Total Orders</span>
              <span className="stat-value">47</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Money Spent</span>
              <span className="stat-value">₹24,560</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Loyalty Points</span>
              <span className="stat-value">2,340</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg Rating Given</span>
              <span className="stat-value">4.3 ⭐</span>
            </div>
          </div>

          {/* Help & Support */}
          <div className="help-section">
            <h3>Help & Support</h3>
            <div className="help-links">
              <a href="#help" className="help-link">📞 Contact Us</a>
              <a href="#faq" className="help-link">❓ FAQ</a>
              <a href="#terms" className="help-link">📋 Terms & Conditions</a>
              <a href="#privacy" className="help-link">🔒 Privacy Policy</a>
            </div>
          </div>

          {/* Logout */}
          <div className="logout-section">
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
