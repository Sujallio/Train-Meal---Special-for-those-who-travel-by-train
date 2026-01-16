import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import RestaurantsManagement from './pages/RestaurantsManagement';
import StationsManagement from './pages/StationsManagement';
import OrdersMonitoring from './pages/OrdersMonitoring';
import UsersManagement from './pages/UsersManagement';
import Analytics from './pages/Analytics';
import './AdminApp.css';

function AdminApp() {
  const isAdminAuthenticated = !!localStorage.getItem('adminToken');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route
          path="/*"
          element={
            isAdminAuthenticated ? (
              <AdminLayout>
                <Routes>
                  <Route path="/dashboard" element={<AdminDashboard />} />
                  <Route path="/restaurants" element={<RestaurantsManagement />} />
                  <Route path="/stations" element={<StationsManagement />} />
                  <Route path="/orders" element={<OrdersMonitoring />} />
                  <Route path="/users" element={<UsersManagement />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </AdminLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AdminApp;
