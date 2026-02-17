import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderService } from '../services/api';
import '../styles/OrderTracking.css';

export default function OrderTracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Order Placed', icon: '📝', status: 'pending' },
    { label: 'Accepted', icon: '✅', status: 'accepted' },
    { label: 'Preparing', icon: '👨‍🍳', status: 'preparing' },
    { label: 'Ready', icon: '📦', status: 'ready' },
    { label: 'Out for Delivery', icon: '🚚', status: 'in-delivery' },
    { label: 'Delivered', icon: '🎉', status: 'delivered' }
  ];

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await orderService.getById(id);
        if (response.status === 'success') {
          setOrder(response.data);

          // Determine current step based on order status
          const stepIndex = steps.findIndex(s => s.status === response.data.status);
          setCurrentStep(Math.max(0, stepIndex));
        } else {
          setError('Order not found');
        }
      } catch (err) {
        setError('Failed to load order details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const interval = setInterval(fetchOrder, 5000); // Refresh every 5 seconds
    fetchOrder();

    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <div className="tracking-container">
        <div className="loading-spinner">Loading order details...</div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="tracking-container">
        <div className="error-state">
          <p>{error || 'Order not found'}</p>
          <button className="btn btn-primary" onClick={() => navigate('/orders')}>
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  const timelineItems = [
    { status: 'placed', label: 'Order Placed', time: order.createdAt },
    { status: 'accepted', label: 'Restaurant Accepted', time: order.acceptedAt },
    { status: 'preparing', label: 'Preparing Your Order', time: order.preparingAt },
    { status: 'ready', label: 'Ready for Pickup', time: order.readyAt },
    { status: 'in-delivery', label: 'Out for Delivery', time: order.deliveryStartAt },
    { status: 'delivered', label: 'Delivered', time: order.deliveredAt }
  ];

  return (
    <div className="tracking-container">
      <div className="tracking-header">
        <button className="back-btn" onClick={() => navigate('/orders')}>← Back</button>
        <h1>Track Your Order</h1>
        <div className="order-id-display">Order #{order.id}</div>
      </div>

      {/* Order Status Card */}
      <div className="order-status-card">
        <div className="status-icon-large">
          {order.status === 'delivered' && '🎉'}
          {order.status === 'in-delivery' && '🚚'}
          {order.status === 'ready' && '📦'}
          {order.status === 'preparing' && '👨‍🍳'}
          {order.status === 'accepted' && '✅'}
          {order.status === 'pending' && '⏳'}
          {order.status === 'cancelled' && '❌'}
        </div>
        <h2 className="status-title">
          {order.status === 'delivered' && 'Order Delivered'}
          {order.status === 'in-delivery' && 'Out for Delivery'}
          {order.status === 'ready' && 'Ready for Pickup'}
          {order.status === 'preparing' && 'Being Prepared'}
          {order.status === 'accepted' && 'Order Accepted'}
          {order.status === 'pending' && 'Order Placed'}
          {order.status === 'cancelled' && 'Order Cancelled'}
        </h2>
        <p className="status-message">
          {order.status === 'delivered' && 'Thank you for your order! Hope you enjoyed it.'}
          {order.status === 'in-delivery' && 'Your order is on the way! ETA: ' + (order.eta || '30 mins')}
          {order.status === 'ready' && 'Your order is ready for pickup from the counter.'}
          {order.status === 'preparing' && 'Your food is being prepared with care.'}
          {order.status === 'accepted' && 'Restaurant is preparing your order.'}
          {order.status === 'pending' && 'Waiting for restaurant confirmation.'}
        </p>
      </div>

      <div className="tracking-content">
        {/* Timeline */}
        <div className="timeline-section">
          <h3>Order Timeline</h3>
          <div className="timeline">
            {timelineItems.map((item, index) => {
              const isCompleted = steps.findIndex(s => s.status === order.status) >= index;
              const isActive = steps.findIndex(s => s.status === order.status) === index;

              return (
                <div key={item.status} className={`timeline-item ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-label">{item.label}</div>
                    {item.time && (
                      <div className="timeline-time">
                        {new Date(item.time).toLocaleTimeString()}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="details-section">
          <h3>Order Details</h3>

          <div className="detail-card">
            <h4>Restaurant</h4>
            <p className="detail-value">{order.restaurantName}</p>
          </div>

          <div className="detail-card">
            <h4>Items Ordered ({order.items?.length || 0})</h4>
            <div className="items-list">
              {order.items?.map((item, idx) => (
                <div key={idx} className="item-row">
                  <span className="item-name">{item.name} x {item.quantity}</span>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-card">
            <h4>Delivery Address</h4>
            <p className="detail-value">{order.deliveryAddress}</p>
            <p className="contact-info">📞 {order.phone}</p>
          </div>

          <div className="detail-card">
            <h4>Order Summary</h4>
            <div className="summary-breakdown">
              <div className="summary-item">
                <span>Subtotal</span>
                <span>₹{order.subtotal || (order.totalAmount - 50 - Math.round((order.totalAmount - 50) * 0.05))}</span>
              </div>
              <div className="summary-item">
                <span>Tax</span>
                <span>₹{Math.round((order.totalAmount - 50) * 0.05)}</span>
              </div>
              <div className="summary-item">
                <span>Delivery Fee</span>
                <span>₹50</span>
              </div>
              <div className="summary-item total">
                <span>Total Amount</span>
                <span>₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

          <div className="detail-card">
            <h4>Payment Method</h4>
            <p className="detail-value">
              {order.paymentMethod === 'card' && '💳 Credit/Debit Card'}
              {order.paymentMethod === 'wallet' && '👛 Digital Wallet'}
              {order.paymentMethod === 'cod' && '💵 Cash on Delivery'}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        {order.status === 'in-delivery' && (
          <>
            <button className="btn btn-secondary">📞 Call Driver</button>
            <button className="btn btn-secondary">💬 Message Driver</button>
          </>
        )}
        {order.status === 'delivered' && (
          <>
            <button className="btn btn-primary" onClick={() => navigate('/orders')}>
              Back to Orders
            </button>
            <button className="btn btn-secondary">Rate Order</button>
          </>
        )}
        {['pending', 'accepted', 'preparing', 'ready'].includes(order.status) && (
          <>
            <button className="btn btn-secondary">📞 Support</button>
            <button className="btn btn-danger" onClick={async () => {
              try {
                await orderService.cancel(order.id);
                const res = await orderService.getById(id);
                setOrder(res.data);
              } catch (err) { console.error('Cancel failed:', err); }
            }}>Cancel Order</button>
          </>
        )}
      </div>
    </div>
  );
}
