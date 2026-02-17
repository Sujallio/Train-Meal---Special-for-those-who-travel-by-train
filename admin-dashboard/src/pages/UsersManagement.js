import React, { useState, useEffect } from 'react';
import { userManagementService } from '../services/api';
import '../styles/UsersManagement.css';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, statusFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const role = roleFilter !== 'all' ? roleFilter : null;
      const status = statusFilter !== 'all' ? statusFilter : null;
      const response = await userManagementService.getUsers(role, status);
      setUsers(response.data || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
    setLoading(false);
  };

  const filteredUsers = users.filter(u => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (u.name || '').toLowerCase().includes(term) ||
           u.email?.toLowerCase().includes(term) ||
           u.id?.toLowerCase().includes(term);
  });

  const handleDisableUser = async (userId) => {
    try {
      await userManagementService.disableUser(userId);
      setUsers(users.map(u => u.id === userId ? { ...u, status: 'inactive' } : u));
    } catch (err) {
      console.error('Failed to disable user:', err);
    }
  };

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
        <div className="stat-box"><h3>Total Users</h3><p>{stats.total}</p></div>
        <div className="stat-box"><h3>Passengers</h3><p>{stats.passengers}</p></div>
        <div className="stat-box"><h3>Delivery Partners</h3><p>{stats.delivery}</p></div>
        <div className="stat-box"><h3>Active</h3><p>{stats.active}</p></div>
      </div>

      {/* Search and Filters */}
      <div className="users-controls">
        <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
        <div className="filter-group">
          <div className="filter-buttons">
            <label>Role:</label>
            {['all', 'passenger', 'delivery'].map(r => (
              <button key={r} className={'filter-btn ' + (roleFilter === r ? 'active' : '')} onClick={() => setRoleFilter(r)}>
                {r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1) + (r === 'passenger' ? 's' : '')}
              </button>
            ))}
          </div>
          <div className="filter-buttons">
            <label>Status:</label>
            {['all', 'active', 'inactive'].map(s => (
              <button key={s} className={'filter-btn ' + (statusFilter === s ? 'active' : '')} onClick={() => setStatusFilter(s)}>
                {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="users-table">
        {loading ? (
          <div className="loading">Loading users...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="user-name">{user.id}</td>
                    <td>{user.email}</td>
                    <td><span className="role-badge">{user.role}</span></td>
                    <td><span className={'status-badge ' + user.status}>{user.status}</span></td>
                    <td>{user.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'N/A'}</td>
                    <td>
                      {user.status === 'active' && (
                        <button className="btn-action suspend" onClick={() => handleDisableUser(user.id)}>Disable</button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="no-data">No users found</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UsersManagement;
