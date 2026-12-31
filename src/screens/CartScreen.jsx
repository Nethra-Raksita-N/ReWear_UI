import React from 'react';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';

export default function CartScreen({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onGoDiscover,
}) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="surface-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
        <h1 className="serif-heading" style={{ fontSize: '1.6rem', marginBottom: '8px' }}>
          Your next find awaits.
        </h1>
        <p style={{ color: '#7C6354', fontSize: '0.9rem', marginBottom: '18px' }}>
          Your cart is currently empty. Explore curated pre-owned pieces to add them here.
        </p>
        <button type="button" className="btn-primary" onClick={onGoDiscover}>
          Explore Marketplace
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 className="serif-heading" style={{ fontSize: '1.9rem' }}>
          Shopping Cart
        </h1>
        <button
          type="button"
          onClick={onGoDiscover}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            fontWeight: 500,
            color: '#54321F',
          }}
        >
          <ArrowLeft size={15} /> Continue Shopping
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {cartItems.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="surface-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              padding: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0, flex: 1 }}>
              <img
                src={product.images[0]}
                alt={product.name}
                style={{
                  width: '68px',
                  height: '86px',
                  borderRadius: '10px',
                  objectFit: 'cover',
                  border: '1px solid #E2D5C5',
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#7C6354' }}>
                  {product.brand}
                </p>
                <h2
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: '#54321F',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {product.name}
                </h2>
                <p style={{ fontSize: '0.8rem', color: '#7C6354' }}>Size {product.size}</p>
                <p style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '4px' }}>
                  ${product.sellingPrice}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                aria-label={`Remove ${product.name}`}
                onClick={() => onRemoveItem(product.id)}
                style={{ color: '#9B3B3B', padding: '4px' }}
              >
                <Trash2 size={16} />
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #E2D5C5',
                  borderRadius: '9999px',
                  padding: '4px 8px',
                  backgroundColor: '#FAF6F0',
                }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => onUpdateQty(product.id, quantity - 1)}
                  style={{ display: 'flex', alignItems: 'center', color: '#54321F' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= (product.stock ?? 1)}
                  onClick={() => onUpdateQty(product.id, quantity + 1)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    color: quantity >= (product.stock ?? 1) ? '#C7B6A2' : '#54321F',
                    cursor: quantity >= (product.stock ?? 1) ? 'not-allowed' : 'pointer',
                  }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary & Checkout */}
      <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', color: '#7C6354' }}>Subtotal</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#54321F' }}>${subtotal}</span>
        </div>
        <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={onCheckout}>
          Proceed to Checkout · ${subtotal}
        </button>
      </div>
    </div>
  );
}
