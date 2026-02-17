import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import { authService } from './services/api';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Menu from './pages/Menu';
import Earnings from './pages/Earnings';
import Settings from './pages/Settings';
import './App.css';

function AppContent() {
  const { isAuthenticated, setIsAuthenticated, setRestaurant } = useRestaurant();

  useEffect(() => {
    // Auto-login with demo user on app load
    const autoLogin = async () => {
      if (!isAuthenticated) {
        try {
          const response = await authService.login('restaurant@trainmeal.com', 'restaurant123', 'restaurant');
          if (response.token && response.user) {
            setRestaurant(response.user);
            setIsAuthenticated(true);
          }
        } catch (err) {
          console.error('Auto-login failed:', err);
        }
      }
    };
    autoLogin();
  }, [isAuthenticated, setIsAuthenticated, setRestaurant]);

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/*"
        element={
          <Layout>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/earnings" element={<Earnings />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <RestaurantProvider>
        <AppContent />
      </RestaurantProvider>
    </BrowserRouter>
  );
}

export default App;
