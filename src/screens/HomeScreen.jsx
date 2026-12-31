import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, ChevronRight, ChevronLeft, Maximize2, ArrowLeft } from 'lucide-react';
import { CATEGORIES, CONDITIONS, SUBCATEGORIES_BY_CATEGORY, SUBCATEGORY_IMAGES } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';

function CategoryIcon({ name, active }) {
  const color = active ? '#FFF4C7' : '#54321F';
  if (name === 'For You') {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill={color}>
        <rect x="14" y="24" width="36" height="8" rx="1.5" />
        <rect x="16" y="34" width="32" height="20" rx="2" />
        <rect x="30.5" y="24" width="3" height="30" fill="#FAF6F0" />
        <path d="M32 24C27 17 17 17 18 22C19 25 27 24 32 24Z" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 24C37 17 47 17 46 22C45 25 37 24 32 24Z" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 24L28 16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M32 24L36 16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'Clothes') {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill={color}>
        <path d="M26 12L14 18L10 48H18L20 28V52L30 48L32 34L34 48L44 52V28L46 48H54L50 18L38 12L32 32L26 12Z" />
        <polygon points="30,12 34,12 33,24 32,27 31,24" />
      </svg>
    );
  }
  if (name === 'Accessories') {
    return (
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="32" cy="24" rx="18" ry="8" strokeDasharray="1 5.5" strokeWidth="3.2" />
        <ellipse cx="32" cy="34" rx="18" ry="9" />
        <path d="M32 43V46" />
        <path d="M32 54C32 54 27 50.5 27 47.5C27 46 28.2 45 29.5 45C30.5 45 31.5 45.8 32 46.6C32.5 45.8 33.5 45 34.5 45C35.8 45 37 46 37 47.5C37 50.5 32 54 32 54Z" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 64 64" fill={color}>
      <path d="M10 42V32C10 26 12 24 14 26C17 29 22 29 27 25L30 22C32 24 36 29 41 32C46 35 53 35 55 39C55.5 40.5 55 42 53 42H10Z" />
      <path d="M24 23C24 20 27 19 29 21L26 24Z" />
      <path d="M10 44H54C54 47 51 48 44 48H22C16 48 12 48 10 47V44Z" />
      <line x1="31" y1="26" x2="34" y2="24" stroke="#FAF6F0" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="34" y1="29" x2="37" y2="27" stroke="#FAF6F0" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="37" y1="32" x2="40" y2="30" stroke="#FAF6F0" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function HomeScreen({
  products,
  recentlyViewedIds = [],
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
  const [recentlyViewedPage, setRecentlyViewedPage] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const [categoryExplorerOpen, setCategoryExplorerOpen] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [subSearch, setSubSearch] = useState('');
  const [sectionCondition, setSectionCondition] = useState('All');
  const [sectionSort, setSectionSort] = useState('newest');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(t);
  }, [selectedCategory]);

  const filtered = products;

  const uniqueByImage = (list) => {
    const seen = new Set();
    return list.filter((p) => {
      const key = p.images[0].split('?')[0];
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  const pickedPool = uniqueByImage(filtered.filter((p) => p.section === 'picked'));
  const recentPool = uniqueByImage(filtered.filter((p) => p.section === 'recent'));
  const recommendedPool = uniqueByImage(filtered.filter((p) => p.section === 'recommended'));

  const handleNextPage = (offset, setOffset, maxOffset, sectionKey) => {
    if (offset < maxOffset) {
      setOffset((prev) => prev + 1);
    } else {
      setExpandedSection(sectionKey);
      setSectionCondition('All');
      setSectionSort('newest');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = (offset, setOffset) => {
    if (offset > 0) {
      setOffset((prev) => prev - 1);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      onOpenListing();
    }
  };

  if (categoryExplorerOpen) {
    const rawSubcats =
      selectedCategory === 'For You'
        ? [
            ...SUBCATEGORIES_BY_CATEGORY.Clothes.slice(0, 7),
            ...SUBCATEGORIES_BY_CATEGORY.Accessories.slice(0, 7),
            ...SUBCATEGORIES_BY_CATEGORY.Shoes.slice(0, 6),
          ]
        : SUBCATEGORIES_BY_CATEGORY[selectedCategory] || [];

    const seenSubImgs = new Set();
    const subcats = rawSubcats.filter((sub) => {
      const img = (SUBCATEGORY_IMAGES[sub] || '').split('?')[0];
      if (!img || seenSubImgs.has(img)) return false;
      seenSubImgs.add(img);
      return true;
    });
    const explorerProducts = products.filter((p) => {
      if (selectedCategory !== 'For You' && p.category !== selectedCategory) return false;
      if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
      return true;
    });

    return (
      <div>
        <button
          type="button"
          onClick={() => {
            if (selectedSubcategory) {
              setSelectedSubcategory(null);
            } else {
              setCategoryExplorerOpen(false);
            }
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: '14px',
            color: '#54321F',
          }}
        >
          <ArrowLeft size={17} />
          {selectedSubcategory ? selectedCategory : 'Categories'}
        </button>

        {/* Top Category Bar (only when browsing subcategories, not inside a subcategory's products) */}
        {!selectedSubcategory && (
          <div className="category-row" style={{ marginBottom: '14px' }}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`category-pill ${active ? 'active' : ''}`}
                  onClick={() => {
                    onSelectCategory(cat);
                    setSelectedSubcategory(null);
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Full-Width Subcategories Grid or Filtered Products */}
        <div>

            {!selectedSubcategory ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                }}
              >
                {subcats.map((sub, sIdx) => {
                  const catPool = uniqueByImage(
                    products.filter(
                      (p) => selectedCategory === 'For You' || p.category === selectedCategory
                    )
                  );
                  const fallbackSample = catPool[sIdx % catPool.length] || products[0];
                  const imgSrc = SUBCATEGORY_IMAGES[sub] || fallbackSample?.images[0];
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubcategory(sub)}
                      className="surface-card"
                      style={{
                        padding: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        textAlign: 'center',
                      }}
                    >
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={sub}
                          style={{
                            width: '100%',
                            aspectRatio: '1 / 1',
                            borderRadius: '8px',
                            objectFit: 'cover',
                          }}
                        />
                      )}
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#54321F' }}>
                        {sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <div className="search-bar-wrap" style={{ marginBottom: '12px' }}>
                  <Search size={17} color="#7C6354" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder={`Search in ${selectedSubcategory}...`}
                    value={subSearch}
                    onChange={(e) => setSubSearch(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <select
                    value={sectionCondition}
                    onChange={(e) => setSectionCondition(e.target.value)}
                    aria-label="Filter by condition"
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: '1px solid #E2D5C5',
                      backgroundColor: '#FFFDF9',
                      fontSize: '0.78rem',
                      outline: 'none',
                    }}
                  >
                    <option value="All">All Conditions</option>
                    {CONDITIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <select
                    value={sectionSort}
                    onChange={(e) => setSectionSort(e.target.value)}
                    aria-label="Sort products"
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      border: '1px solid #E2D5C5',
                      backgroundColor: '#FFFDF9',
                      fontSize: '0.78rem',
                      outline: 'none',
                    }}
                  >
                    <option value="newest">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                <div className="listing-grid">
                  {explorerProducts
                    .filter((p) => sectionCondition === 'All' || p.condition === sectionCondition)
                    .filter(
                      (p) =>
                        !subSearch.trim() ||
                        p.name.toLowerCase().includes(subSearch.toLowerCase()) ||
                        p.brand.toLowerCase().includes(subSearch.toLowerCase())
                    )
                    .sort((a, b) => {
                      if (sectionSort === 'price-asc') return a.sellingPrice - b.sellingPrice;
                      if (sectionSort === 'price-desc') return b.sellingPrice - a.sellingPrice;
                      return 0;
                    })
                    .slice(0, 5)
                    .map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={onToggleWishlist}
                        onSelect={onSelectProduct}
                      />
                    ))}
                </div>
              </div>
            )}
        </div>
      </div>
    );
  }

  if (expandedSection) {
    const sectionTitles = {
      picked: 'Picked for You',
      recent: 'Freshly ReLoved',
      recommended: 'Recommended',
      recentlyViewed: 'Recently Viewed',
    };
    const basePool =
      expandedSection === 'recentlyViewed'
        ? Array.from(new Set(recentlyViewedIds))
            .map((id) => products.find((p) => p.id === id))
            .filter(Boolean)
        : filtered.filter((p) => p.section === expandedSection);
    const sectionItems = basePool
      .filter((p) => sectionCondition === 'All' || p.condition === sectionCondition)
      .sort((a, b) => {
        if (sectionSort === 'price-asc') return a.sellingPrice - b.sellingPrice;
        if (sectionSort === 'price-desc') return b.sellingPrice - a.sellingPrice;
        return 0;
      });

    return (
      <div>
        <button
          type="button"
          onClick={() => setExpandedSection(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem',
            fontWeight: 500,
            marginBottom: '14px',
            color: '#54321F',
          }}
        >
          <ArrowLeft size={16} /> Back to Discover
        </button>

        <div style={{ marginBottom: '14px' }}>
          <h1 className="serif-heading" style={{ fontSize: '1.85rem' }}>
            {sectionTitles[expandedSection]}
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#7C6354' }}>
            {sectionItems.length} {sectionItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' }}>
          <select
            value={sectionCondition}
            onChange={(e) => setSectionCondition(e.target.value)}
            aria-label="Filter by condition"
            style={{
              padding: '7px 14px',
              borderRadius: '9999px',
              border: '1px solid #E2D5C5',
              backgroundColor: '#FFFDF9',
              fontSize: '0.8125rem',
              outline: 'none',
            }}
          >
            <option value="All">All Conditions</option>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={sectionSort}
            onChange={(e) => setSectionSort(e.target.value)}
            aria-label="Sort section products"
            style={{
              padding: '7px 14px',
              borderRadius: '9999px',
              border: '1px solid #E2D5C5',
              backgroundColor: '#FFFDF9',
              fontSize: '0.8125rem',
              outline: 'none',
            }}
          >
            <option value="newest">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="listing-grid">
          {sectionItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>
    );
  }

  const renderSection = (title, pool, offset, setOffset, sectionKey) => {
    const cappedPool = pool.slice(0, 9);
    const maxOffset = Math.max(0, cappedPool.length - 3);

    return (
      <section style={{ marginBottom: '16px' }}>
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden', width: '100%' }}>
          {isLoading ? (
            <div className="carousel-grid-3">
              {[0, 1, 2].map((n) => <SkeletonCard key={n} />)}
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                gap: '10px',
                transform: `translateX(calc(-${offset} * (33.3333% + 3.3333px)))`,
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {cappedPool.map((product) => (
                <div
                  key={product.id}
                  style={{
                    flex: '0 0 calc((100% - 20px) / 3)',
                    minWidth: 0,
                  }}
                >
                  <ProductCard
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={onToggleWishlist}
                    onSelect={onSelectProduct}
                  />
                </div>
              ))}
            </div>
          )}

          {!isLoading && offset > 0 && (
            <button
              type="button"
              aria-label={`Previous ${title}`}
              onClick={() => handlePrevPage(offset, setOffset)}
              style={roundArrowStyle({
                left: '6px',
                top: '42%',
                transform: 'translateY(-50%)',
              })}
            >
              <ChevronLeft size={18} color="#FFF4C7" />
            </button>
          )}

          {!isLoading && cappedPool.length > 0 && (
            <button
              type="button"
              aria-label={offset < maxOffset ? `Next ${title}` : `View all ${title}`}
              onClick={() => handleNextPage(offset, setOffset, maxOffset, sectionKey)}
              style={roundArrowStyle({
                right: '6px',
                top: '42%',
                transform: 'translateY(-50%)',
              })}
            >
              {offset < maxOffset ? (
                <ChevronRight size={18} color="#FFF4C7" />
              ) : (
                <Maximize2 size={15} color="#FFF4C7" />
              )}
            </button>
          )}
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

      {/* Minimal Promotional Banner */}
      <section className="promo-banner">
        <div>
          <p className="promo-eyebrow">Pre-loved. Re-loved.</p>
          <h2 className="promo-title">Style worth another story.</h2>
        </div>
      </section>

      {/* Shop By Category (2x2 Grid below banner with hand-drawn icons) */}
      <section style={{ marginBottom: '18px' }}>
        <div className="section-header">
          <h2 className="section-title">Shop By Category</h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onSelectCategory(cat);
                  onOpenListing();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  border: isActive ? '1.5px solid #54321F' : '1px solid #E2D5C5',
                  backgroundColor: isActive ? '#54321F' : '#FFFDF9',
                  color: isActive ? '#FFF4C7' : '#54321F',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{cat}</span>
                <CategoryIcon name={cat} active={isActive} />
              </button>
            );
          })}
        </div>
      </section>

      {renderSection('Picked for You', pickedPool, pickedPage, setPickedPage, 'picked')}
      {renderSection('Freshly ReLoved', recentPool, recentPage, setRecentPage, 'recent')}
      {renderSection('Recommended', recommendedPool, recommendedPage, setRecommendedPage, 'recommended')}

      {/* Recently Viewed (reuses horizontal carousel) */}
      {(() => {
        const recentItems = Array.from(new Set(recentlyViewedIds))
          .map((id) => products.find((p) => p.id === id))
          .filter(Boolean);
        if (recentItems.length === 0) return null;
        return renderSection(
          'Recently Viewed',
          recentItems,
          recentlyViewedPage,
          setRecentlyViewedPage,
          'recentlyViewed'
        );
      })()}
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
