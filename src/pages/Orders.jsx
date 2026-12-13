import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Orders() {
  const { orders, user } = useAppContext();

  let firstName = 'Foodie';
  if (user && user.name) {
    firstName = user.name.split(' ')[0];
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="orders-empty-page">
        <div className="text-center">
          <div className="empty-orders-graphic">📦</div>
          <h2 className="empty-orders-title">No Orders Placed Yet</h2>
          <p className="empty-orders-desc">
            Hi {firstName}, you haven&apos;t placed any food orders with us yet.
            Your gourmet food journey is just a click away!
          </p>
          <Link to="/menu" className="btn btn-primary btn-lg">
            Explore Menu &amp; Order Now ➔
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-list-section">
      <div className="orders-header-row" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Your Order History</h2>
          <p className="page-subtitle">Track your recent food deliveries and past culinary delights.</p>
        </div>
        <Link to="/menu" className="btn btn-primary-sm">
          + New Order
        </Link>
      </div>

      <div className="orders-timeline-container">
        {orders.map((order) => {
          let formattedAddress = 'Address not available';
          if (order.address) {
            formattedAddress = order.address;
          } else if (order.deliveryAddress) {
            formattedAddress = `${order.deliveryAddress.street}, ${order.deliveryAddress.city} - ${order.deliveryAddress.pincode}`;
          }

          const paidTotal = order.totalAmount !== undefined ? order.totalAmount : order.grandTotal;
          const paymentMode = order.paymentMethod || order.paymentMode || 'Cash on Delivery';

          return (
            <article key={order.orderId} className="order-history-card">
              <div className="order-card-header">
                <div className="order-id-block">
                  <span className="order-id-label">ORDER ID</span>
                  <strong className="order-id-val">#{order.orderId}</strong>
                  <span className="order-date-text">• Placed on {order.placedAt}</span>
                </div>

                <div className="order-status-badge">
                  <span className="status-indicator-dot"></span>
                  <span className="status-text">{order.status || 'Delivered'}</span>
                </div>
              </div>

              <div className="order-card-body">
                <h3 className="order-items-heading">Ordered Items</h3>
                <div className="order-items-grid">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="ordered-dish-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="ordered-dish-img"
                      />
                      <div className="ordered-dish-details">
                        <h4 className="ordered-dish-name">
                          <Link to={`/menu/${item.id}`}>{item.name}</Link>
                        </h4>
                        <p className="ordered-dish-meta">
                          Qty: <strong>{item.quantity}</strong> × ₹{item.price} = <strong>₹{item.price * item.quantity}</strong>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-card-footer">
                <div className="order-delivery-info">
                  <span className="footer-label">Delivered To:</span>
                  <p className="footer-value">{formattedAddress}</p>
                  {order.deliveryNotes && (
                    <small className="footer-notes">Note: &ldquo;{order.deliveryNotes}&rdquo;</small>
                  )}
                </div>

                <div className="order-payment-info">
                  <div className="order-paid-amount">
                    <span className="footer-label">Total Amount Paid</span>
                    <strong className="order-grand-price">₹{paidTotal}</strong>
                    <span className="payment-mode-tag">Paid via {paymentMode}</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
