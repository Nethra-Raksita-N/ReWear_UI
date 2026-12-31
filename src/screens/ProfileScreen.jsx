import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProfileScreen({
  wishlistProducts,
  userListings = [],
  initialSubTab = 'orders',
  onToggleWishlist,
  onSelectProduct,
  orders,
  onOpenOrderTracking,
  onGoDiscover,
}) {
  const [subTab, setSubTab] = useState(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* User Card */}
      <div className="surface-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#54321F',
            color: '#FFF4C7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            flexShrink: 0,
          }}
        >
          NR
        </div>
        <div>
          <h1 className="serif-heading" style={{ fontSize: '1.6rem' }}>
            Nethra Raksita
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#7C6354' }}>
            Member since 2025 · New York, NY
          </p>
        </div>
      </div>

      {/* Single Segmented Sub-page Bar with Sliding Pill */}
      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          backgroundColor: '#F2EAE0',
          borderRadius: '9999px',
          border: '1px solid #E2D5C5',
          padding: '4px',
          width: '100%',
        }}
      >
        {/* Sliding Active Pill */}
        <div
          style={{
            position: 'absolute',
            top: '4px',
            bottom: '4px',
            left: '4px',
            width: 'calc((100% - 8px) / 3)',
            borderRadius: '9999px',
            backgroundColor: '#54321F',
            transform: `translateX(${
              (['orders', 'listings', 'saved'].indexOf(subTab)) * 100
            }%)`,
            transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
          }}
        />

        {[
          { id: 'orders', label: 'Orders' },
          { id: 'listings', label: 'Your Listings' },
          { id: 'saved', label: 'Saved Finds' },
        ].map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '8px 4px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: active ? 600 : 500,
                color: active ? '#FFF4C7' : '#54321F',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                transition: 'color 0.25s ease',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Sub-page Content */}
      {subTab === 'orders' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="section-header">
            <h2 className="section-title">Orders</h2>
          </div>
          {orders.length === 0 ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '28px' }}>
              <p style={{ color: '#7C6354', fontSize: '0.9rem', marginBottom: '12px' }}>
                Your next find awaits.
              </p>
              <button type="button" className="btn-primary btn-sm" onClick={onGoDiscover}>
                Explore Marketplace
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={onOpenOrderTracking}
                className="surface-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  textAlign: 'left',
                  padding: '14px',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={order.image}
                    alt={order.productName}
                    style={{ width: '56px', height: '70px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div>
                    <p style={{ fontSize: '0.72rem', color: '#7C6354', textTransform: 'uppercase' }}>
                      Order #{order.id} · {order.paymentStatus}
                    </p>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{order.productName}</p>
                    <p style={{ fontSize: '0.8rem', color: '#7C6354' }}>
                      Est. Delivery: {order.estimatedDelivery}
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} color="#7C6354" />
              </button>
            ))
          )}
        </section>
      )}

      {subTab === 'listings' && (
        <section>
          <div className="section-header">
            <h2 className="section-title">Your Listings</h2>
          </div>
          {userListings.length === 0 ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '28px' }}>
              <p style={{ color: '#7C6354', fontSize: '0.9rem' }}>
                You haven&apos;t listed any items yet. Tap Sell in the navigation bar to publish your first piece.
              </p>
            </div>
          ) : (
            <div className="product-grid-2">
              {userListings.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistProducts.some((w) => w.id === product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {subTab === 'saved' && (
        <section>
          <div className="section-header">
            <h2 className="section-title">Your saved finds</h2>
          </div>
          {wishlistProducts.length === 0 ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '28px' }}>
              <p style={{ color: '#7C6354', fontSize: '0.9rem' }}>
                Tap the heart icon on any piece to save it to your wishlist.
              </p>
            </div>
          ) : (
            <div className="product-grid-2">
              {wishlistProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={true}
                  onToggleWishlist={onToggleWishlist}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
