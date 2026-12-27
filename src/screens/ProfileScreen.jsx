import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import OrdersScreen from './OrdersScreen';

export default function ProfileScreen({
  wishlistProducts,
  userListings = [],
  onToggleWishlist,
  onSelectProduct,
  orders,
  onGoDiscover,
}) {
  const [subTab, setSubTab] = useState('orders');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* User Card */}
      <div className="surface-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
          alt="Profile"
          style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <h1 className="serif-heading" style={{ fontSize: '1.6rem' }}>
            Nethra Raksita
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#7C6354' }}>
            Member since 2025 · New York, NY
          </p>
        </div>
      </div>

      {/* Sub-page Tabs */}
      <div className="category-row" style={{ marginBottom: 0 }}>
        <button
          type="button"
          className={`category-pill ${subTab === 'orders' ? 'active' : ''}`}
          onClick={() => setSubTab('orders')}
        >
          Orders ({orders.length})
        </button>
        <button
          type="button"
          className={`category-pill ${subTab === 'listings' ? 'active' : ''}`}
          onClick={() => setSubTab('listings')}
        >
          Your Listings ({userListings.length})
        </button>
        <button
          type="button"
          className={`category-pill ${subTab === 'saved' ? 'active' : ''}`}
          onClick={() => setSubTab('saved')}
        >
          Saved Finds ({wishlistProducts.length})
        </button>
      </div>

      {/* Sub-page Content */}
      {subTab === 'orders' && <OrdersScreen orders={orders} onGoDiscover={onGoDiscover} />}

      {subTab === 'listings' && (
        <section>
          <div className="section-header">
            <h2 className="section-title">Your Listings ({userListings.length})</h2>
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
            <h2 className="section-title">Your saved finds ({wishlistProducts.length})</h2>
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
