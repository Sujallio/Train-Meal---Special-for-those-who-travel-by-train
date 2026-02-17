import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import '../styles/PassengerLogin.css';

export default function PassengerLogin({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please enter email and password');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await authService.login(formData.email, formData.password);
      console.log('Login response received:', response);
      
      if (!response) {
        throw new Error('No response from server');
      }
      
      if (response.status === 'success' && response.token) {
        localStorage.setItem('passengerToken', response.token);
        localStorage.setItem('passengerUser', JSON.stringify(response.user));
        console.log('Login successful, redirecting to home...');
        if (onLogin) onLogin(response.token);
        navigate('/home');
      } else {
        setError(response?.message || 'Login failed - Invalid response');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (email, password) => {
    setFormData({ email, password });
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-header">
          <div className="login-logo">🚂</div>
          <h1>TrainMeal</h1>
          <p className="login-subtitle">Smart Food Delivery for Train Passengers</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <h2 className="form-title">Passenger Login</h2>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="form-input"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-login"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Your Account'}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-label">Demo Credentials</p>
          <button
            type="button"
            className="demo-btn"
            onClick={async () => {
              setFormData({ email: 'passenger@trainmeal.com', password: 'passenger123' });
              setLoading(true);
              try {
                const response = await authService.login('passenger@trainmeal.com', 'passenger123');
                if (response.status === 'success' && response.token) {
                  localStorage.setItem('passengerToken', response.token);
                  localStorage.setItem('passengerUser', JSON.stringify(response.user));
                  if (onLogin) onLogin(response.token);
                  navigate('/home');
                }
              } catch (err) {
                setError(err.message || 'Demo login failed');
              } finally {
                setLoading(false);
              }
            }}
          >
            <span className="demo-email">passenger@trainmeal.com</span>
            <span className="demo-pass">passenger123</span>
          </button>
        </div>

        <div className="login-footer">
          <p>Don't have an account? <a href="#signup">Sign up here</a></p>
          <p className="terms-text">By logging in, you agree to our Terms & Conditions</p>
        </div>
      </div>
    </div>
  );
}
