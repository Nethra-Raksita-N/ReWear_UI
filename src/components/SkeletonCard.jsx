import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="product-card" aria-hidden="true" style={{ cursor: 'default' }}>
      <div className="product-img-wrap skeleton-box" style={{ borderRadius: 0 }} />
      <div className="product-info" style={{ gap: '6px' }}>
        <div className="skeleton-box" style={{ width: '45%', height: '10px' }} />
        <div className="skeleton-box" style={{ width: '85%', height: '13px' }} />
        <div className="skeleton-box" style={{ width: '38%', height: '13px', marginTop: '2px' }} />
      </div>
    </div>
  );
}
