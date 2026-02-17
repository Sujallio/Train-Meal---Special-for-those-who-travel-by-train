import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';
import '../styles/Cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('passengerCart') || '[]'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    // Passenger Details
    passengerName: '',
    passengerPhone: '',
    // Train Details
    trainNumber: '',
    trainName: '',
    boardingStation: '',
    // Delivery & Payment
    deliveryInstructions: '',
    paymentMethod: 'card'
  });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const user = JSON.parse(localStorage.getItem('passengerUser') || '{}');

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      passengerName: user.name || '',
      passengerPhone: user.phone || ''
    }));
  }, [user.name, user.phone]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity < 1) {
      removeItem(itemId);
    } else {
      const updated = cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      );
      setCart(updated);
      localStorage.setItem('passengerCart', JSON.stringify(updated));
    }
  };

  const removeItem = (itemId) => {
    const updated = cart.filter(item => item.id !== itemId);
    setCart(updated);
    localStorage.setItem('passengerCart', JSON.stringify(updated));
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE50') {
      setDiscount(50);
    } else if (couponCode.toUpperCase() === 'FIRST100') {
      setDiscount(100);
    } else {
      setError('Invalid coupon code');
      setDiscount(0);
    }
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.05);
    const delivery = 50;
    const total = Math.max(0, subtotal + tax + delivery - discount);
    return { subtotal, tax, delivery, total, discount };
  };

  const totals = calculateTotals();

  const handleCheckout = async (e) => {
    e.preventDefault();

    // Validate passenger details
    if (!formData.passengerName.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!formData.passengerPhone.trim()) {
      setError('Please enter your contact number');
      return;
    }
    if (!/^\d{10}$/.test(formData.passengerPhone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate train details
    if (!formData.trainNumber.trim()) {
      setError('Please enter train number');
      return;
    }
    if (!formData.trainName.trim()) {
      setError('Please enter train name');
      return;
    }
    if (!formData.boardingStation.trim()) {
      setError('Please enter boarding station');
      return;
    }

    if (cart.length === 0) {
      setError('Cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart,
        passenger: {
          name: formData.passengerName,
          phone: formData.passengerPhone,
          userId: user.id
        },
        trainDetails: {
          trainNumber: formData.trainNumber,
          trainName: formData.trainName,
          boardingStation: formData.boardingStation
        },
        specialInstructions: formData.deliveryInstructions,
        totalAmount: totals.total,
        paymentMethod: formData.paymentMethod,
        discountApplied: discount,
        passengerId: user.id
      };

      const response = await orderService.create(orderData);

      if (response.status === 'success') {
        localStorage.removeItem('passengerCart');
        navigate(`/orders`);
      } else {
        setError(response.message || 'Failed to place order');
      }
    } catch (err) {
      setError(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart-page">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Explore our restaurants and add items to your cart</p>
          <button className="btn btn-primary" onClick={() => navigate('/restaurants')}>
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-layout">
        {/* Left Section - Cart Items */}
        <div className="cart-items-section">
          <div className="cart-header">
            <h2>Items ({cart.length})</h2>
            <button className="link-btn" onClick={() => navigate('/restaurants')}>
              Continue Shopping
            </button>
          </div>

          <div className="items-container">
            {cart.map(item => (
              <div key={item.id} className="cart-item-card">
                <div className="item-icon">🍲</div>
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-price">₹{item.price}</p>
                </div>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  ₹{item.price * item.quantity}
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Coupon Section */}
          <div className="coupon-section">
            <h3>Have a coupon code?</h3>
            <div className="coupon-input">
              <input
                type="text"
                placeholder="Enter code (e.g., SAVE50, FIRST100)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="coupon-field"
              />
              <button className="btn btn-secondary" onClick={applyCoupon}>
                Apply
              </button>
            </div>
            {discount > 0 && (
              <div className="discount-applied">
                ✓ Discount of ₹{discount} applied!
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Order Form & Summary */}
        <div className="checkout-section">
          <form onSubmit={handleCheckout} className="checkout-form">
            <h2>Delivery Details</h2>

            {error && <div className="error-alert">{error}</div>}

            {/* Passenger Information Section */}
            <div className="form-section-title">Your Information</div>
            
            <div className="form-group">
              <label className="form-label">Passenger Name *</label>
              <input
                type="text"
                name="passengerName"
                value={formData.passengerName}
                onChange={handleFormChange}
                placeholder="Enter your full name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Contact Number *</label>
              <input
                type="tel"
                name="passengerPhone"
                value={formData.passengerPhone}
                onChange={handleFormChange}
                placeholder="Enter 10-digit phone number"
                className="form-input"
              />
            </div>

            {/* Train Details Section */}
            <div className="form-section-title">Train Details</div>

            <div className="form-group">
              <label className="form-label">Train Number *</label>
              <input
                type="text"
                name="trainNumber"
                value={formData.trainNumber}
                onChange={handleFormChange}
                placeholder="e.g., 12001"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Train Name *</label>
              <input
                type="text"
                name="trainName"
                value={formData.trainName}
                onChange={handleFormChange}
                placeholder="e.g., Rajdhani Express"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Boarding Station *</label>
              <input
                type="text"
                name="boardingStation"
                value={formData.boardingStation}
                onChange={handleFormChange}
                placeholder="e.g., Delhi Central Station"
                className="form-input"
              />
            </div>

            {/* Delivery Instructions */}
            <div className="form-section-title">Additional Instructions</div>

            <div className="form-group">
              <label className="form-label">Delivery Instructions</label>
              <textarea
                name="deliveryInstructions"
                value={formData.deliveryInstructions}
                onChange={handleFormChange}
                placeholder="e.g., Avoid spicy items, Handle with care, etc."
                className="form-input textarea"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleFormChange}
                  />
                  <span>💳 Credit/Debit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="wallet"
                    checked={formData.paymentMethod === 'wallet'}
                    onChange={handleFormChange}
                  />
                  <span>👛 Digital Wallet</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleFormChange}
                  />
                  <span>💵 Cash on Delivery</span>
                </label>
              </div>
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{totals.subtotal}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (5%)</span>
                  <span>₹{totals.tax}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>₹{totals.delivery}</span>
                </div>
                {discount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>−₹{discount}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>₹{totals.total}</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-checkout-submit"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
