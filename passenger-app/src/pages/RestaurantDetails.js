import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { restaurantService, menuService } from '../services/api';
import '../styles/RestaurantDetails.css';

export default function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('passengerCart') || '[]'));
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = ['All', 'Appetizers', 'Main Course', 'Breads', 'Beverages', 'Desserts'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch restaurant details
        const restaurantRes = await restaurantService.getById(id);
        setRestaurant(restaurantRes.data);

        // Fetch menu items
        const menuRes = await menuService.getByRestaurant(id);
        setMenuItems(menuRes.data || []);
      } catch (error) {
        console.error('Failed to fetch restaurant details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    const existingItem = cart.find(ci => ci.id === item.id);
    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map(ci =>
        ci.id === item.id
          ? { ...ci, quantity: ci.quantity + 1 }
          : ci
      );
    } else {
      updatedCart = [...cart, { ...item, quantity: 1, restaurantId: id }];
    }

    setCart(updatedCart);
    localStorage.setItem('passengerCart', JSON.stringify(updatedCart));
    setSelectedItem(null);
  };

  const removeFromCart = (itemId) => {
    const updatedCart = cart.filter(item => item.id !== itemId);
    setCart(updatedCart);
    localStorage.setItem('passengerCart', JSON.stringify(updatedCart));
  };

  const getTotalCartItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return <div className="details-container"><div className="loading-spinner">Loading menu...</div></div>;
  }

  if (!restaurant) {
    return (
      <div className="details-container">
        <div className="error-state">Restaurant not found</div>
      </div>
    );
  }

  return (
    <div className="details-container">
      {/* Restaurant Header */}
      <div className="restaurant-header">
        <div className="header-image">🍽️</div>
        <div className="header-content">
          <h1>{restaurant.name}</h1>
          <div className="header-meta">
            <span className="rating">⭐ {restaurant.rating || 4.5} (342 reviews)</span>
            <span className="cuisine">{restaurant.cuisineType}</span>
            <span className="delivery">🚚 {restaurant.deliveryTime || 30} mins</span>
          </div>
          <p className="header-description">{restaurant.description}</p>
          <div className="header-info">
            <div className="info-item">
              <span className="info-label">Address:</span>
              <span className="info-value">{restaurant.address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Contact:</span>
              <span className="info-value">{restaurant.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="details-content">
        {/* Left Section - Menu */}
        <div className="menu-section">
          {/* Category Filter */}
          <div className="category-filter">
            <h3>Categories</h3>
            <div className="category-tabs">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="menu-items">
            <h3>{selectedCategory} Items</h3>
            {filteredItems.length === 0 ? (
              <div className="empty-category">No items in this category</div>
            ) : (
              <div className="items-list">
                {filteredItems.map(item => (
                  <div key={item.id} className="menu-item">
                    <div className="item-image">🍲</div>
                    <div className="item-info">
                      <h4 className="item-name">{item.name}</h4>
                      <p className="item-description">{item.description}</p>
                      <div className="item-details">
                        <span className="item-price">₹{item.price}</span>
                        {item.rating && <span className="item-rating">⭐ {item.rating}</span>}
                      </div>
                    </div>
                    <button
                      className="btn btn-add"
                      onClick={() => addToCart(item)}
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Cart Summary */}
        <div className="cart-summary-side">
          <div className="cart-sticky">
            <h3 className="cart-title">Order Summary</h3>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon">🛒</div>
                <p>No items added yet</p>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-details">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-qty">
                          <button className="qty-change" onClick={() => {
                            const updated = cart.map(ci =>
                              ci.id === item.id && ci.quantity > 1
                                ? { ...ci, quantity: ci.quantity - 1 }
                                : ci
                            );
                            setCart(updated);
                            localStorage.setItem('passengerCart', JSON.stringify(updated));
                          }}>−</button>
                          <span className="qty-value">{item.quantity}</span>
                          <button className="qty-change" onClick={() => {
                            const updated = cart.map(ci =>
                              ci.id === item.id
                                ? { ...ci, quantity: ci.quantity + 1 }
                                : ci
                            );
                            setCart(updated);
                            localStorage.setItem('passengerCart', JSON.stringify(updated));
                          }}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-action">
                        <div className="cart-item-total">₹{item.price * item.quantity}</div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary-details">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span>₹50</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax</span>
                    <span>₹{Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.05)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>₹{Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.05) + 50}</span>
                  </div>
                </div>

                <button className="btn btn-checkout" onClick={() => navigate('/cart')}>
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
