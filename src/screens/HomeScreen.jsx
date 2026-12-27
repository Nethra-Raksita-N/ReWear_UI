import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronRight, ChevronLeft, Maximize2 } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenListing,
  onSelectProduct,
  wishlist,
  onToggleWishlist,
}) {
  const [pickedPage, setPickedPage] = useState(0);
  const [recentPage, setRecentPage] = useState(0);
  const [recommendedPage, setRecommendedPage] = useState(0);

  const filtered =
    selectedCategory === 'For You'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const pickedPool = filtered.filter((p) => p.section === 'picked');
  const recentPool = filtered.filter((p) => p.section === 'recent');
  const recommendedPool = filtered.filter((p) => p.section === 'recommended');

  const handleNextPage = (page, setPage, totalPages) => {
    if (page < totalPages - 1) {
      setPage((prev) => prev + 1);
    } else {
      onOpenListing();
    }
  };

  const handlePrevPage = (page, setPage) => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      onOpenListing();
    }
  };

  const renderSection = (title, pool, page, setPage) => {
    const cappedPool = pool.slice(0, 9);
    const totalPages = Math.max(1, Math.ceil(cappedPool.length / 3));
    const start = page * 3;
    const items = cappedPool.slice(start, start + 3);

    return (
      <section style={{ marginBottom: '26px' }}>
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
        </div>
        <div className="carousel-grid-3">
          {items.map((product, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === items.length - 1;
            return (
              <div key={product.id} style={{ position: 'relative', minWidth: 0 }}>
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelect={onSelectProduct}
                />
                {isFirst && page > 0 && (
                  <button
                    type="button"
                    aria-label={`Previous ${title}`}
                    onClick={() => handlePrevPage(page, setPage)}
                    style={roundArrowStyle({
                      left: '6px',
                      top: '45%',
                      transform: 'translateY(-50%)',
                    })}
                  >
                    <ChevronLeft size={18} color="#FFF4C7" />
                  </button>
                )}
                {isLast && (
                  <button
                    type="button"
                    aria-label={
                      page < totalPages - 1 ? `Next ${title}` : `View all ${title}`
                    }
                    onClick={() => handleNextPage(page, setPage, totalPages)}
                    style={roundArrowStyle({
                      right: '6px',
                      top: '45%',
                      transform: 'translateY(-50%)',
                    })}
                  >
                    {page < totalPages - 1 ? (
                      <ChevronRight size={18} color="#FFF4C7" />
                    ) : (
                      <Maximize2 size={15} color="#FFF4C7" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div>
      {/* Search Bar */}
      <div className="search-bar-wrap">
        <Search size={18} color="#7C6354" />
        <input
          type="text"
          className="search-input"
          placeholder="Search designers, coats, leather bags..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleSearchKeyDown}
        />
        <button
          type="button"
          aria-label="Open filters"
          onClick={onOpenListing}
          style={{ display: 'flex', alignItems: 'center', color: '#54321F' }}
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Category Navigation (fits screen width) */}
      <div className="category-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => {
              onSelectCategory(cat);
              setPickedPage(0);
              setRecentPage(0);
              setRecommendedPage(0);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Minimal Promotional Banner */}
      <section className="promo-banner">
        <div>
          <p className="promo-eyebrow">Pre-loved. Re-loved.</p>
          <h2 className="promo-title">Style worth another story.</h2>
        </div>
        <button type="button" className="promo-cta" onClick={onOpenListing}>
          Explore Now
        </button>
      </section>

      {renderSection('Picked for You', pickedPool, pickedPage, setPickedPage)}
      {renderSection('Freshly ReLoved', recentPool, recentPage, setRecentPage)}
      {renderSection('Recommended', recommendedPool, recommendedPage, setRecommendedPage)}
    </div>
  );
}

function roundArrowStyle(pos) {
  return {
    position: 'absolute',
    ...pos,
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#54321F',
    border: '1.5px solid #FFF4C7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
    boxShadow: '0 2px 8px rgba(84, 50, 31, 0.35)',
  };
}
