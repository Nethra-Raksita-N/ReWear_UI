import React, { useState } from 'react';
import { Check, MapPin, HelpCircle, ArrowLeft } from 'lucide-react';

const STEPS = ['Order Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function OrdersScreen({ orders, onGoDiscover, onBack }) {
  const [supportOpen, setSupportOpen] = useState(false);

  if (orders.length === 0) {
    return (
      <div className="surface-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
        <h1 className="serif-heading" style={{ fontSize: '1.6rem', marginBottom: '8px' }}>
          Your next find awaits.
        </h1>
        <p style={{ color: '#7C6354', fontSize: '0.9rem', marginBottom: '18px' }}>
          When you purchase a pre-owned piece, your delivery progress will appear here.
        </p>
        <button type="button" className="btn-primary" onClick={onGoDiscover}>
          Explore Marketplace
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: '#54321F',
            alignSelf: 'flex-start',
          }}
        >
          <ArrowLeft size={16} /> Back to Profile
        </button>
      )}
      <h1 className="serif-heading" style={{ fontSize: '1.9rem' }}>
        Order Tracking
      </h1>

      {orders.map((order) => (
        <div key={order.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Order Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#7C6354', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Order ID
              </p>
              <p style={{ fontWeight: 600, fontSize: '1rem' }}>#{order.id}</p>
            </div>
            <span className="condition-badge">Payment: {order.paymentStatus}</span>
          </div>

          <div className="divider" style={{ margin: 0 }} />

          {/* Product Summary */}
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <img
              src={order.image}
              alt={order.productName}
              style={{ width: '72px', height: '90px', borderRadius: '6px', objectFit: 'cover', border: '1px solid #E2D5C5' }}
            />
            <div>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#7C6354', letterSpacing: '0.06em' }}>
                {order.brand}
              </p>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{order.productName}</h2>
              <p style={{ fontSize: '0.85rem', color: '#7C6354' }}>Size {order.size}</p>
              <p style={{ fontWeight: 600, marginTop: '4px' }}>${order.price}</p>
            </div>
          </div>

          {/* Visual Delivery Progress Tracker */}
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', marginBottom: '14px' }}>
              DELIVERY PROGRESS · EST. {order.estimatedDelivery}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {STEPS.map((step, idx) => {
                const completed = idx <= order.currentStep;
                const current = idx === order.currentStep;
                return (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: completed ? '#54321F' : '#F2EAE0',
                        color: completed ? '#FFF4C7' : '#9E8778',
                        border: '1px solid #E2D5C5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {completed && <Check size={13} />}
                    </div>
                    <span
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: current ? 600 : 400,
                        color: completed ? '#54321F' : '#9E8778',
                      }}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="divider" style={{ margin: 0 }} />

          {/* Delivery Address & Support */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <MapPin size={17} color="#54321F" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em' }}>DELIVERY ADDRESS</p>
                <p style={{ fontSize: '0.875rem', color: '#7C6354' }}>{order.address}</p>
              </div>
            </div>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setSupportOpen((prev) => !prev)}
            >
              <HelpCircle size={14} /> Help & Support
            </button>
          </div>

          {supportOpen && (
            <div style={{ backgroundColor: '#FAF6F0', padding: '12px', borderRadius: '6px', border: '1px solid #E2D5C5', fontSize: '0.85rem' }}>
              Need assistance with order #{order.id}? Our concierge team is available at{' '}
              <strong>support@rewear.example</strong> or via live chat within 24 hours.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
