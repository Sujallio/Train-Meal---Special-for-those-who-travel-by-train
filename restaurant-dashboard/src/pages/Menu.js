import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { menuService } from '../services/api';
import '../styles/Menu.css';

const Menu = () => {
  const { showNotification, restaurant } = useRestaurant();
  const [menuItems, setMenuItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'main',
    image: '',
    isAvailable: true,
    preparationTime: 15,
    spiceLevel: 'mild'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMenuItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      const response = await menuService.getMenuItems(restaurantId);
      setMenuItems(response.data || []);
    } catch (err) {
      showNotification('Failed to fetch menu items', 'error');
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      if (editingItem) {
        await menuService.updateMenuItem(editingItem.id, formData);
        showNotification('Menu item updated successfully', 'success');
      } else {
        await menuService.createMenuItem(restaurantId, formData);
        showNotification('Menu item added successfully', 'success');
      }
      resetForm();
      fetchMenuItems();
    } catch (err) {
      showNotification(err.message || 'Failed to save menu item', 'error');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await menuService.deleteMenuItem(itemId);
        showNotification('Menu item deleted successfully', 'success');
        fetchMenuItems();
      } catch (err) {
        showNotification('Failed to delete menu item', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'main',
      image: '',
      isAvailable: true,
      preparationTime: 15,
      spiceLevel: 'mild'
    });
    setEditingItem(null);
    setShowForm(false);
  };

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Menu Management</h1>
        <button 
          className="btn-add-item"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ Add Item'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="menu-form-container">
          <form onSubmit={handleSubmit} className="menu-form">
            <h2>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Item Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Biryani"
                  required
                />
              </div>

              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="100"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="main">Main Course</option>
                  <option value="appetizer">Appetizer</option>
                  <option value="dessert">Dessert</option>
                  <option value="beverage">Beverage</option>
                  <option value="snack">Snack</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your dish..."
                  rows="3"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label>Prep Time (minutes)</label>
                <input
                  type="number"
                  name="preparationTime"
                  value={formData.preparationTime}
                  onChange={handleInputChange}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Spice Level</label>
                <select 
                  name="spiceLevel"
                  value={formData.spiceLevel}
                  onChange={handleInputChange}
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                  <option value="extra_hot">Extra Hot</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleInputChange}
                  />
                  Available Now
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-save">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
              <button type="button" className="btn-cancel" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="menu-items-grid">
        {loading ? (
          <div className="loading">Loading menu items...</div>
        ) : menuItems.length > 0 ? (
          menuItems.map((item) => (
            <div key={item.id} className={`menu-item-card ${!item.availability ? 'unavailable' : ''}`}>
              {item.image && (
                <img src={item.image} alt={item.name} className="item-image" />
              )}
              <div className="item-content">
                <h3>{item.name}</h3>
                <p className="category">{item.category}</p>
                <p className="description">{item.description}</p>
                <div className="item-meta">
                  <span className="price">₹{item.price}</span>
                  <span className="prep-time">⏱ {item.preparationTime}m</span>
                  <span className={`spice spice-${item.spiceLevel}`}>
                    🌶 {item.spiceLevel}
                  </span>
                </div>
                <div className="item-status">
                  {item.availability ? (
                    <span className="badge available">Available</span>
                  ) : (
                    <span className="badge unavailable">Out of Stock</span>
                  )}
                </div>
              </div>
              <div className="item-actions">
                <button 
                  className="btn-edit"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-items">No menu items yet. Start by adding your first item!</div>
        )}
      </div>
    </div>
  );
};

export default Menu;
