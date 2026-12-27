import React, { useState } from 'react';
import { ArrowLeft, Share2, Heart, Star, MessageSquare } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetailScreen({
  product,
  allProducts,
  isWishlisted,
  onToggleWishlist,
  onBack,
  onBuyNow,
  onChatWithSeller,
  onSelectProduct,
  wishlist,
}) {
  const [copied, setCopied] = useState(false);

  const image = product.images && product.images.length > 0 ? product.images[0] : '';
  const discount = Math.round(
    ((product.originalPrice - product.sellingPrice) / product.originalPrice) * 100
  );

  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      {/* Rounded Product Image Card */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '4 / 5',
          maxHeight: '520px',
          width: '100%',
          backgroundColor: '#F2EAE0',
          borderRadius: '18px',
          overflow: 'hidden',
          border: '1px solid #E2D5C5',
          marginBottom: '20px',
        }}
      >
        <img
          src={image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Top Floating Controls */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={floatingBtnStyle({ top: '14px', left: '14px' })}
        >
          <ArrowLeft size={18} color="#54321F" />
        </button>

        <div style={{ position: 'absolute', top: '14px', right: '14px', display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share"
            style={floatingBtnStyle({ position: 'relative' })}
          >
            <Share2 size={17} color="#54321F" />
          </button>
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            style={floatingBtnStyle({ position: 'relative' })}
          >
            <Heart
              size={17}
              fill={isWishlisted ? '#54321F' : 'none'}
              color="#54321F"
            />
          </button>
        </div>

        {/* Bottom-left Status Pill */}
        <div
          style={{
            position: 'absolute',
            bottom: '14px',
            left: '14px',
            backgroundColor: '#FFFDF9',
            color: '#54321F',
            padding: '5px 12px',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 500,
            border: '1px solid #E2D5C5',
          }}
        >
          {copied ? 'Link copied' : `In Stock · ${product.condition}`}
        </div>
      </div>

      {/* Brand + Rating Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '4px',
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#7C6354',
            fontWeight: 600,
          }}
        >
          {product.brand}
        </span>
        <span
          style={{
            fontSize: '0.8rem',
            color: '#54321F',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontWeight: 500,
          }}
        >
          <Star size={13} fill="#54321F" color="#54321F" />
          {product.seller.rating} ({product.seller.sales})
        </span>
      </div>

      {/* Title + Price Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '8px',
        }}
      >
        <h1 className="serif-heading" style={{ fontSize: '1.85rem', lineHeight: 1.15 }}>
          {product.name}
        </h1>
        <span style={{ fontSize: '1.45rem', fontWeight: 700, color: '#54321F', whiteSpace: 'nowrap' }}>
          ${product.sellingPrice}
        </span>
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.92rem', color: '#7C6354', lineHeight: 1.55, marginBottom: '18px' }}>
        {product.description}
      </p>

      {/* 3-Column Spec Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          marginBottom: '18px',
        }}
      >
        <div className="surface-card" style={{ padding: '12px', textAlign: 'left' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#54321F' }}>Size {product.size}</p>
          <p style={{ fontSize: '0.72rem', color: '#7C6354' }}>{product.category}</p>
        </div>
        <div className="surface-card" style={{ padding: '12px', textAlign: 'left' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#54321F' }}>{product.condition}</p>
          <p style={{ fontSize: '0.72rem', color: '#7C6354' }}>Condition</p>
        </div>
        <div className="surface-card" style={{ padding: '12px', textAlign: 'left' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#54321F' }}>
            ${product.originalPrice}
          </p>
          <p style={{ fontSize: '0.72rem', color: '#7C6354' }}>
            {discount > 0 ? `${discount}% off retail` : 'Retail value'}
          </p>
        </div>
      </div>

      {/* Seller Profile */}
      <div
        className="surface-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 14px',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={product.seller.avatar}
            alt={product.seller.name}
            style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{product.seller.name}</p>
            <p style={{ fontSize: '0.75rem', color: '#7C6354' }}>Verified Seller</p>
          </div>
        </div>
        <span style={{ fontSize: '0.75rem', color: '#7C6354' }}>Ships in 24h</span>
      </div>

      {/* Bottom Action Bar: Chat Icon + Pill Buy Now */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '36px' }}>
        <button
          type="button"
          onClick={() => onChatWithSeller(product)}
          aria-label="Chat with Seller"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '14px',
            border: '1px solid #E2D5C5',
            backgroundColor: '#FFFDF9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#54321F',
            flexShrink: 0,
          }}
        >
          <MessageSquare size={20} />
        </button>

        <button
          type="button"
          onClick={() => onBuyNow(product)}
          style={{
            flex: 1,
            height: '50px',
            borderRadius: '9999px',
            backgroundColor: '#54321F',
            color: '#FFF4C7',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.95rem',
            fontWeight: 600,
          }}
        >
          <span>Buy Now</span>
          <span
            style={{
              backgroundColor: 'rgba(255, 244, 199, 0.16)',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '0.85rem',
            }}
          >
            ${product.sellingPrice}.00
          </span>
        </button>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <div className="section-header">
            <h2 className="section-title">Related Pieces</h2>
          </div>
          <div className="product-grid-2">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function floatingBtnStyle(pos) {
  return {
    position: pos.position || 'absolute',
    top: pos.top,
    left: pos.left,
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#FFFDF9',
    border: '1px solid #E2D5C5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
}
