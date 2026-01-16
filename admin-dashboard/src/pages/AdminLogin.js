import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Demo login - in production this would call an API
      if (formData.email === 'admin@trainmeal.com' && formData.password === 'admin123') {
        localStorage.setItem('adminToken', 'demo-token-' + Date.now());
        localStorage.setItem('adminUser', JSON.stringify({
          id: '1',
          name: 'Admin User',
          email: formData.email,
          role: 'super_admin'
        }));
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-background">
        <div className="admin-logo-section">
          <h1>🍕 TrainMeal</h1>
          <p>Admin Dashboard</p>
          <p className="subtitle">Smart Food Delivery for Train Passengers</p>
        </div>
      </div>

      <div className="admin-login-box">
        <div className="admin-login-header">
          <h2>Admin Login</h2>
          <p>Access the administration panel</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="admin@trainmeal.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-admin-login"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="admin-demo-credentials">
          <p>Demo Credentials:</p>
          <small>Email: admin@trainmeal.com</small>
          <small>Password: admin123</small>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
