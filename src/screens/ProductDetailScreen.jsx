import React, { useState, useEffect } from 'react';
import { ArrowLeft, Share2, Heart, Star, MessageSquare, Minus, Plus } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetailScreen({
  product,
  allProducts,
  isWishlisted,
  isInCart,
  onToggleWishlist,
  onBack,
  onAddToCart,
  onBuyNow,
  onChatWithSeller,
  onSelectProduct,
  wishlist,
}) {
  const [copied, setCopied] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cartFeedback, setCartFeedback] = useState('');

  useEffect(() => {
    setQuantity(1);
    setCartFeedback('');
  }, [product.id]);

  const stock = product.stock ?? 1;

  const handleAdd = () => {
    if (stock <= 0) return;
    if (isInCart) {
      setCartFeedback('Already added to cart');
    } else {
      onAddToCart(product, product.size, quantity);
      setCartFeedback('Added to cart');
    }
    setTimeout(() => setCartFeedback(''), 2200);
  };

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
          {copied ? 'Link copied' : discount > 0 ? `${discount}% OFF` : product.condition}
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
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#54321F',
              color: '#FFF4C7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: '0.95rem',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {(product.seller.name || '')
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((n) => n[0].toUpperCase())
              .join('')}
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{product.seller.name}</p>
            <p style={{ fontSize: '0.75rem', color: '#7C6354' }}>Verified Seller</p>
          </div>
        </div>
      </div>

      {/* Stock & Quantity Selector */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
        }}
      >
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: stock === 0 ? '#9B3B3B' : '#54321F',
          }}
        >
          {stock === 0
            ? 'Out of stock'
            : stock === 1
            ? 'Only 1 left'
            : `Only ${stock} available`}
        </span>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            border: '1px solid #E2D5C5',
            borderRadius: '9999px',
            padding: '4px 10px',
            backgroundColor: '#FFFDF9',
          }}
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            style={{
              display: 'flex',
              alignItems: 'center',
              color: quantity <= 1 ? '#C7B6A2' : '#54321F',
              cursor: quantity <= 1 ? 'not-allowed' : 'pointer',
            }}
          >
            <Minus size={14} />
          </button>
          <span style={{ fontSize: '0.88rem', fontWeight: 600, minWidth: '18px', textAlign: 'center' }}>
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= stock}
            onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
            style={{
              display: 'flex',
              alignItems: 'center',
              color: quantity >= stock ? '#C7B6A2' : '#54321F',
              cursor: quantity >= stock ? 'not-allowed' : 'pointer',
            }}
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Bottom Action Bar: Chat Icon + Add to Cart + Buy Now */}
      {cartFeedback && (
        <div
          className="smooth-popup"
          style={{
            backgroundColor: '#FFF4C7',
            color: '#54321F',
            padding: '8px 14px',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 600,
            textAlign: 'center',
            marginBottom: '10px',
            border: '1px solid #E2D5C5',
          }}
        >
          {cartFeedback}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '36px' }}>
        <button
          type="button"
          onClick={() => onChatWithSeller(product)}
          aria-label="Chat with Seller"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '9999px',
            border: '1px solid #E2D5C5',
            backgroundColor: '#FFFDF9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#54321F',
            flexShrink: 0,
          }}
        >
          <MessageSquare size={19} />
        </button>

        <button
          type="button"
          onClick={handleAdd}
          disabled={stock === 0}
          className="btn-secondary"
          style={{
            flex: 1,
            height: '48px',
            borderRadius: '9999px',
            padding: '0 14px',
            fontSize: '0.82rem',
            fontWeight: 600,
            opacity: stock === 0 ? 0.5 : 1,
            cursor: stock === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Add to Cart
        </button>

        <button
          type="button"
          onClick={() => onBuyNow(product, quantity)}
          disabled={stock === 0}
          style={{
            flex: 1,
            height: '48px',
            borderRadius: '9999px',
            backgroundColor: '#54321F',
            color: '#FFF4C7',
            padding: '0 14px',
            fontSize: '0.82rem',
            fontWeight: 600,
          }}
        >
          Buy Now · ${product.sellingPrice}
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
