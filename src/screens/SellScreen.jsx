import React, { useState } from 'react';
import { Camera, X, CheckCircle2 } from 'lucide-react';
import { SIZES_BY_CATEGORY, CONDITIONS } from '../data/mockData';

export default function SellScreen({ onPublishListing, onGoHome }) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('Clothes');
  const [size, setSize] = useState('M');
  const [condition, setCondition] = useState('Like New');

  const [colour, setColour] = useState('');
  const [material, setMaterial] = useState('');
  const [description, setDescription] = useState('');

  const [sellingPrice, setSellingPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState(1);
  const [negotiable, setNegotiable] = useState(true);

  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [shakeBtn, setShakeBtn] = useState(false);
  const [published, setPublished] = useState(false);

  const triggerShake = () => {
    setShakeBtn(false);
    requestAnimationFrame(() => setShakeBtn(true));
    setTimeout(() => setShakeBtn(false), 320);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newUrls].slice(0, 5));
  };

  const removeImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const discountPct =
    originalPrice && sellingPrice && Number(originalPrice) > Number(sellingPrice)
      ? Math.round(((Number(originalPrice) - Number(sellingPrice)) / Number(originalPrice)) * 100)
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !brand.trim() || !sellingPrice || !originalPrice) {
      setError('Please fill in the product name, brand, selling price, and original retail price.');
      triggerShake();
      return;
    }
    if (Number(sellingPrice) <= 0 || Number(originalPrice) <= 0) {
      setError('Prices must be greater than zero.');
      triggerShake();
      return;
    }
    if (Number(sellingPrice) > Number(originalPrice)) {
      setError('Selling price cannot be higher than the original retail price.');
      triggerShake();
      return;
    }
    if (images.length === 0) {
      setError('Please upload at least one product photo before publishing.');
      triggerShake();
      return;
    }

    onPublishListing({
      id: `p-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim(),
      category,
      size,
      condition,
      colour: colour.trim(),
      material: material.trim(),
      stock,
      negotiable,
      sellingPrice: Number(sellingPrice),
      originalPrice: Number(originalPrice),
      description:
        description.trim() || 'Pre-owned piece in curated condition. Ready for its next chapter.',
      images,
      seller: {
        id: 'me',
        name: 'You',
        rating: 5.0,
        sales: 1,
      },
      section: 'recent',
    });

    setError('');
    setPublished(true);
  };

  const resetForm = () => {
    setName('');
    setBrand('');
    setColour('');
    setMaterial('');
    setDescription('');
    setSellingPrice('');
    setOriginalPrice('');
    setStock(1);
    setNegotiable(true);
    setImages([]);
    setPublished(false);
  };

  if (published) {
    return (
      <div
        style={{
          maxWidth: '480px',
          margin: '36px auto',
          textAlign: 'center',
          padding: '32px 20px',
        }}
      >
        <CheckCircle2 size={40} color="#3E6B48" style={{ margin: '0 auto 14px' }} />
        <h1 className="serif-heading" style={{ fontSize: '2rem', marginBottom: '8px' }}>
          Listing Published
        </h1>
        <p style={{ color: '#7C6354', fontSize: '0.92rem', marginBottom: '24px' }}>
          Your piece is now live on ReWear and visible under Your Listings in your profile.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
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
    <div style={{ maxWidth: '620px', margin: '0 auto', paddingBottom: '20px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 className="serif-heading" style={{ fontSize: '2.1rem', lineHeight: 1.1 }}>
          Sell an Item
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#7C6354', marginTop: '4px' }}>
          Give your wardrobe a new chapter.
        </p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* 1. Basic Item Details */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="serif-heading" style={sectionHeadingStyle}>
            1. Basic Item Details
          </h2>

          <div>
            <label style={labelStyle}>Product Name *</label>
            <input
              type="text"
              placeholder="e.g. Double-Breasted Wool Blazer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ ...underlineInputStyle, fontSize: '1rem' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Brand *</label>
              <input
                type="text"
                placeholder="Massimo Dutti"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                style={underlineInputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Category</label>
              <select
                value={category}
                onChange={(e) => {
                  const nextCat = e.target.value;
                  setCategory(nextCat);
                  setSize(SIZES_BY_CATEGORY[nextCat][0]);
                }}
                style={underlineInputStyle}
              >
                <option value="Clothes">Clothes</option>
                <option value="Accessories">Accessories</option>
                <option value="Shoes">Shoes</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.6fr', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={labelStyle}>Size</label>
              <select value={size} onChange={(e) => setSize(e.target.value)} style={underlineInputStyle}>
                {(SIZES_BY_CATEGORY[category] || SIZES_BY_CATEGORY.Clothes).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>Condition</label>
              <div style={{ display: 'flex', gap: '6px' }}>
                {CONDITIONS.map((cond) => {
                  const active = condition === cond;
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setCondition(cond)}
                      style={{
                        flex: 1,
                        padding: '8px 6px',
                        borderRadius: '9999px',
                        border: active ? '1.5px solid #54321F' : '1px solid #D5C5B4',
                        backgroundColor: active ? '#54321F' : 'transparent',
                        color: active ? '#FFF4C7' : '#54321F',
                        fontSize: '0.78rem',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {cond}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Additional Product Details */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="serif-heading" style={sectionHeadingStyle}>
            2. Additional Product Details
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Colour</label>
              <input
                type="text"
                placeholder="Espresso Brown"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                style={underlineInputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Material</label>
              <input
                type="text"
                placeholder="100% Virgin Wool"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                style={underlineInputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Description / Notes</label>
            <textarea
              placeholder="Fabric details, fit, measurements, or any signs of wear..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                width: '100%',
                height: '84px',
                padding: '10px 12px',
                border: '1px solid #D5C5B4',
                borderRadius: '8px',
                backgroundColor: '#FFFDF9',
                fontSize: '0.88rem',
                resize: 'none',
                overflowY: 'auto',
                outline: 'none',
                marginTop: '4px',
              }}
            />
          </div>
        </section>

        {/* 3. Pricing & Selling Preferences */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 className="serif-heading" style={sectionHeadingStyle}>
            3. Pricing &amp; Selling Preferences
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Selling Price ($) *</label>
              <input
                type="number"
                min="1"
                placeholder="145"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                style={underlineInputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Original Retail ($) *</label>
              <input
                type="number"
                min="1"
                placeholder="320"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                style={underlineInputStyle}
              />
            </div>
          </div>

          {discountPct > 0 && (
            <p style={{ fontSize: '0.8rem', color: '#3E6B48', fontWeight: 500 }}>
              Buyers save {discountPct}% off original retail.
            </p>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={labelStyle}>Available Quantity</label>
              <select
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                style={underlineInputStyle}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Negotiable Price</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[
                  { label: 'Yes', val: true },
                  { label: 'No', val: false },
                ].map((opt) => {
                  const active = negotiable === opt.val;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setNegotiable(opt.val)}
                      style={{
                        flex: 1,
                        padding: '8px 10px',
                        borderRadius: '9999px',
                        border: active ? '1.5px solid #54321F' : '1px solid #D5C5B4',
                        backgroundColor: active ? '#54321F' : 'transparent',
                        color: active ? '#FFF4C7' : '#54321F',
                        fontSize: '0.8rem',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {negotiable && (
            <p style={{ fontSize: '0.78rem', color: '#7C6354' }}>
              Buyers can send offers on this piece in chat.
            </p>
          )}
        </section>

        {/* 4. Product Photos */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h2 className="serif-heading" style={sectionHeadingStyle}>
              4. Product Photos *
            </h2>
            <span style={{ fontSize: '0.75rem', color: '#7C6354' }}>{images.length} of 5</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {images.length < 5 && (
              <label
                style={{
                  width: '82px',
                  height: '102px',
                  border: '1px dashed #B8A693',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                  backgroundColor: '#FFFDF9',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: '#54321F',
                }}
              >
                <Camera size={18} strokeWidth={1.6} />
                <span>Add Photo</span>
                <input type="file" accept="image/*" multiple onChange={handleImageUpload} hidden />
              </label>
            )}

            {images.map((src, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  width: '82px',
                  height: '102px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: idx === 0 ? '2px solid #54321F' : '1px solid #E2D5C5',
                }}
              >
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {idx === 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '5px',
                      left: '5px',
                      backgroundColor: '#54321F',
                      color: '#FFF4C7',
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      padding: '2px 7px',
                      borderRadius: '9999px',
                    }}
                  >
                    Primary
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  style={{
                    position: 'absolute',
                    top: '5px',
                    right: '5px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: '#54321F',
                    color: '#FFF4C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {error && (
          <p style={{ color: '#9B3B3B', fontSize: '0.84rem', fontWeight: 500 }}>{error}</p>
        )}

        {/* 5. Publish Listing */}
        <button
          type="submit"
          className={`btn-primary ${shakeBtn ? 'btn-shake' : ''}`}
          style={{ width: '100%', padding: '14px 20px', marginTop: '4px' }}
        >
          Publish Listing
        </button>
      </form>
    </div>
  );
}

const sectionHeadingStyle = {
  fontSize: '1.3rem',
  fontWeight: 600,
  color: '#54321F',
  marginBottom: '2px',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.7rem',
  fontWeight: 600,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: '#7C6354',
  marginBottom: '2px',
};

const underlineInputStyle = {
  width: '100%',
  height: '38px',
  padding: '4px 0',
  border: 'none',
  borderBottom: '1px solid #D5C5B4',
  borderRadius: 0,
  backgroundColor: 'transparent',
  fontSize: '0.92rem',
  color: '#54321F',
  outline: 'none',
};
