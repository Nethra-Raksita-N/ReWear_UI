import React, { useState } from 'react';
import { Upload, X, CheckCircle2 } from 'lucide-react';
import { SIZES_BY_CATEGORY, CONDITIONS } from '../data/mockData';

export default function SellScreen({ onPublishListing, onGoHome }) {
  const [images, setImages] = useState([]);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Clothes');
  const [size, setSize] = useState('M');
  const [condition, setCondition] = useState('Like New');
  const [originalPrice, setOriginalPrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [error, setError] = useState('');
  const [published, setPublished] = useState(false);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newUrls].slice(0, 5));
  };

  const removeImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !brand.trim() || !sellingPrice || !originalPrice) {
      setError('Please fill in the product name, brand, original price, and selling price.');
      return;
    }
    if (Number(sellingPrice) <= 0 || Number(originalPrice) <= 0) {
      setError('Prices must be greater than zero.');
      return;
    }

    const fallbackImg =
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80';

    onPublishListing({
      id: `p-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim(),
      category,
      size,
      condition,
      sellingPrice: Number(sellingPrice),
      originalPrice: Number(originalPrice),
      description:
        description.trim() || 'Pre-owned piece in curated condition. Ready for its next chapter.',
      images: images.length > 0 ? images : [fallbackImg],
      seller: {
        id: 'me',
        name: 'You',
        rating: 5.0,
        sales: 1,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      section: 'recent',
    });

    setError('');
    setPublished(true);
  };

  const resetForm = () => {
    setImages([]);
    setName('');
    setBrand('');
    setDescription('');
    setOriginalPrice('');
    setSellingPrice('');
    setPublished(false);
  };

  if (published) {
    return (
      <div className="surface-card" style={{ maxWidth: '520px', margin: '32px auto', textAlign: 'center', padding: '40px 24px' }}>
        <CheckCircle2 size={44} color="#3E6B48" style={{ margin: '0 auto 14px' }} />
        <h1 className="serif-heading" style={{ fontSize: '1.85rem', marginBottom: '8px' }}>
          Listing Published
        </h1>
        <p style={{ color: '#7C6354', fontSize: '0.9375rem', marginBottom: '24px' }}>
          Your item is now live on ReWear and visible to buyers in the marketplace.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="btn-primary" onClick={onGoHome}>
            View in Discover
          </button>
          <button type="button" className="btn-secondary" onClick={resetForm}>
            List Another Item
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 className="serif-heading" style={{ fontSize: '1.9rem' }}>
          Sell an Item
        </h1>
        <p style={{ fontSize: '0.9rem', color: '#7C6354' }}>
          Give your wardrobe a new chapter.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {/* Image Upload */}
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', marginBottom: '8px' }}>
            PHOTOS (UP TO 5)
          </label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <label
              style={{
                width: '92px',
                height: '112px',
                border: '1.5px dashed #C7B6A2',
                borderRadius: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                backgroundColor: '#FAF6F0',
                fontSize: '0.75rem',
                color: '#7C6354',
              }}
            >
              <Upload size={18} />
              <span>Upload</span>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} hidden />
            </label>

            {images.map((src, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  width: '92px',
                  height: '112px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  border: '1px solid #E2D5C5',
                }}
              >
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: '#54321F',
                    color: '#FFF4C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Name & Brand */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          <div>
            <label style={labelStyle}>PRODUCT NAME *</label>
            <input
              type="text"
              placeholder="e.g. Tailored Wool Blazer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>BRAND *</label>
            <input
              type="text"
              placeholder="e.g. Massimo Dutti"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Category & Size */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div>
            <label style={labelStyle}>CATEGORY</label>
            <select
              value={category}
              onChange={(e) => {
                const nextCat = e.target.value;
                setCategory(nextCat);
                setSize(SIZES_BY_CATEGORY[nextCat][0]);
              }}
              style={inputStyle}
            >
              <option value="Clothes">Clothes</option>
              <option value="Accessories">Accessories</option>
              <option value="Shoes">Shoes</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>SIZE</label>
            <select value={size} onChange={(e) => setSize(e.target.value)} style={inputStyle}>
              {(SIZES_BY_CATEGORY[category] || SIZES_BY_CATEGORY.Clothes).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Condition */}
        <div>
          <label style={labelStyle}>CONDITION</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {CONDITIONS.map((cond) => (
              <button
                key={cond}
                type="button"
                onClick={() => setCondition(cond)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '4px',
                  border: condition === cond ? '1.5px solid #54321F' : '1px solid #E2D5C5',
                  backgroundColor: condition === cond ? '#54321F' : '#FAF6F0',
                  color: condition === cond ? '#FFF4C7' : '#54321F',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                }}
              >
                {cond}
              </button>
            ))}
          </div>
        </div>

        {/* Prices */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div>
            <label style={labelStyle}>ORIGINAL PRICE ($) *</label>
            <input
              type="number"
              min="1"
              placeholder="320"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>SELLING PRICE ($) *</label>
            <input
              type="number"
              min="1"
              placeholder="145"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>DESCRIPTION</label>
          <textarea
            rows={3}
            placeholder="Describe fabric, fit, measurements, and any signs of wear..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </div>

        {error && (
          <p style={{ color: '#9B3B3B', fontSize: '0.85rem', fontWeight: 500 }}>{error}</p>
        )}

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Publish Listing
        </button>
      </form>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 600,
  letterSpacing: '0.06em',
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #E2D5C5',
  borderRadius: '4px',
  backgroundColor: '#FAF6F0',
  fontSize: '0.9rem',
  outline: 'none',
};
