import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRestaurant } from '../context/RestaurantContext';
import { authService } from '../services/api';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { setRestaurant, setIsAuthenticated, showNotification } = useRestaurant();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login(formData.email, formData.password, 'restaurant');
      
      console.log('Login response:', response);
      
      if (!response) {
        showNotification('No response from server', 'error');
        setLoading(false);
        return;
      }

      if (response.token && response.user) {
        localStorage.setItem('restaurantToken', response.token);
        localStorage.setItem('restaurantUser', JSON.stringify(response.user));
        
        setRestaurant(response.user);
        setIsAuthenticated(true);
        
        showNotification('Login successful!', 'success');
        navigate('/dashboard');
      } else {
        showNotification(response?.message || 'Login failed - Invalid response', 'error');
      }
    } catch (err) {
      console.error('Login error:', err);
      showNotification(err?.message || 'Login failed', 'error');
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="logo-section">
          <h1>🍕 TrainMeal</h1>
          <p>Smart Food Delivery for Train Passengers</p>
        </div>
      </div>

      <div className="login-box">
        <div className="login-header">
          <h2>Restaurant Login</h2>
          <p>Access your restaurant dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="restaurant@trainmeal.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-login"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <a href="/register">Register here</a></p>
          <p><a href="/forgot-password">Forgot password?</a></p>
        </div>

        <div className="demo-credentials">
          <p>Demo Credentials:</p>
          <small>Email: restaurant@example.com</small>
          <small>Password: password123</small>
        </div>
      </div>
    </div>
  );
};

export default Login;
