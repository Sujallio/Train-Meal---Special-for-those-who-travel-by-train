import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import PassengerLogin from './pages/PassengerLogin';
import PassengerHome from './pages/PassengerHome';
import BrowseRestaurants from './pages/BrowseRestaurants';
import RestaurantDetails from './pages/RestaurantDetails';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import OrderTracking from './pages/OrderTracking';
import Profile from './pages/Profile';
import './PassengerApp.css';

const ProtectedRoute = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const PassengerHeader = ({ onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === '/login') return null;

  return (
    <div className="passenger-header">
      <h1>🚂 TrainMeal</h1>
      <nav className="passenger-nav">
        <button className="nav-link" onClick={() => navigate('/home')}>Home</button>
        <button className="nav-link" onClick={() => navigate('/restaurants')}>Restaurants</button>
        <button className="nav-link" onClick={() => navigate('/orders')}>Orders</button>
        <button className="nav-link" onClick={() => navigate('/profile')}>Profile</button>
        <button className="nav-link logout" onClick={onLogout}>Logout</button>
      </nav>
    </div>
  );
};

const PassengerApp = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('passengerToken');
  });

  const handleLogin = (token) => {
    localStorage.setItem('passengerToken', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('passengerToken');
    localStorage.removeItem('passengerUser');
    localStorage.removeItem('passengerCart');
    setIsAuthenticated(false);
  };

  return (
    <BrowserRouter>
      <div className="passenger-container">
        <PassengerHeader onLogout={handleLogout} />
        <div className="passenger-content">
          <Routes>
            <Route path="/login" element={isAuthenticated ? <Navigate to="/home" /> : <PassengerLogin onLogin={handleLogin} />} />
            <Route path="/home" element={<ProtectedRoute isAuthenticated={isAuthenticated}><PassengerHome /></ProtectedRoute>} />
            <Route path="/restaurants" element={<ProtectedRoute isAuthenticated={isAuthenticated}><BrowseRestaurants /></ProtectedRoute>} />
            <Route path="/restaurant/:id" element={<ProtectedRoute isAuthenticated={isAuthenticated}><RestaurantDetails /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute isAuthenticated={isAuthenticated}><Cart /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute isAuthenticated={isAuthenticated}><OrderHistory /></ProtectedRoute>} />
            <Route path="/order/:id" element={<ProtectedRoute isAuthenticated={isAuthenticated}><OrderTracking /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute isAuthenticated={isAuthenticated}><Profile /></ProtectedRoute>} />
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default PassengerApp;
