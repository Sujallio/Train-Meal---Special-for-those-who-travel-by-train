import React, { useState } from 'react';
import '../styles/UsersManagement.css';

const UsersManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'passenger', status: 'active', joinDate: '2024-01-10', orders: 12 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'passenger', status: 'active', joinDate: '2024-01-05', orders: 8 },
    { id: 3, name: 'Mike Wilson', email: 'mike@example.com', role: 'delivery', status: 'active', joinDate: '2024-01-08', orders: 45 },
    { id: 4, name: 'Sarah Brown', email: 'sarah@example.com', role: 'passenger', status: 'inactive', joinDate: '2023-12-20', orders: 3 },
    { id: 5, name: 'Robert Lee', email: 'robert@example.com', role: 'passenger', status: 'active', joinDate: '2024-01-15', orders: 6 }
  ]);

  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(u => {
    const roleMatch = roleFilter === 'all' || u.role === roleFilter;
    const statusMatch = statusFilter === 'all' || u.status === statusFilter;
    const searchMatch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       u.email.toLowerCase().includes(searchTerm.toLowerCase());
    return roleMatch && statusMatch && searchMatch;
  });

  const stats = {
    total: users.length,
    passengers: users.filter(u => u.role === 'passenger').length,
    delivery: users.filter(u => u.role === 'delivery').length,
    active: users.filter(u => u.status === 'active').length
  };

  return (
    <div className="users-management">
      <div className="management-header">
        <h1>Users Management</h1>
        <p>Manage all users on the platform</p>
      </div>

      {/* Stats */}
      <div className="users-stats">
        <div className="stat-box">
          <h3>Total Users</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-box">
          <h3>Passengers</h3>
          <p>{stats.passengers}</p>
        </div>
        <div className="stat-box">
          <h3>Delivery Partners</h3>
          <p>{stats.delivery}</p>
        </div>
        <div className="stat-box">
          <h3>Active</h3>
          <p>{stats.active}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="users-controls">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="filter-group">
          <div className="filter-buttons">
            <label>Role:</label>
            <button 
              className={`filter-btn ${roleFilter === 'all' ? 'active' : ''}`}
              onClick={() => setRoleFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${roleFilter === 'passenger' ? 'active' : ''}`}
              onClick={() => setRoleFilter('passenger')}
            >
              Passengers
            </button>
            <button 
              className={`filter-btn ${roleFilter === 'delivery' ? 'active' : ''}`}
              onClick={() => setRoleFilter('delivery')}
            >
              Delivery
            </button>
          </div>

          <div className="filter-buttons">
            <label>Status:</label>
            <button 
              className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${statusFilter === 'active' ? 'active' : ''}`}
              onClick={() => setStatusFilter('active')}
            >
              Active
            </button>
            <button 
              className={`filter-btn ${statusFilter === 'inactive' ? 'active' : ''}`}
              onClick={() => setStatusFilter('inactive')}
            >
              Inactive
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Orders</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="user-name">{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="role-badge">{user.role}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>{user.joinDate}</td>
                  <td>{user.orders}</td>
                  <td>
                    <button className="btn-action view">👁️</button>
                    <button className="btn-action edit">✏️</button>
                    <button className="btn-action">⋮</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-data">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersManagement;
