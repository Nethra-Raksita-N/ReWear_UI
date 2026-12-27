import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, SIZES, SIZES_BY_CATEGORY, CONDITIONS } from '../data/mockData';
import ProductCard from '../components/ProductCard';

function fuzzyMatch(query, text) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (!q) return true;
  if (t.includes(q)) return true;

  // Subsequence fuzzy match (e.g. "trch" -> "trench", "cshmr" -> "cashmere")
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

export default function ListingScreen({
  products,
  recentlyViewedIds = [],
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  wishlist,
  onToggleWishlist,
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [maxPrice, setMaxPrice] = useState(600);
  const [sortBy, setSortBy] = useState('newest');

  const isDefaultView =
    !searchQuery.trim() &&
    selectedCategory === 'For You' &&
    selectedSize === 'All' &&
    selectedCondition === 'All' &&
    maxPrice === 600;

  const filteredProducts = useMemo(() => {
    if (isDefaultView) {
      return recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean);
    }
    return products
      .filter((p) => {
        if (selectedCategory !== 'For You' && p.category !== selectedCategory) return false;
        if (selectedSize !== 'All' && p.size !== selectedSize) return false;
        if (selectedCondition !== 'All' && p.condition !== selectedCondition) return false;
        if (p.sellingPrice > maxPrice) return false;
        if (searchQuery.trim()) {
          return (
            fuzzyMatch(searchQuery, p.name) ||
            fuzzyMatch(searchQuery, p.brand) ||
            fuzzyMatch(searchQuery, p.category)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
        if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
        return 0;
      });
  }, [
    isDefaultView,
    recentlyViewedIds,
    products,
    selectedCategory,
    selectedSize,
    selectedCondition,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const clearFilters = () => {
    onSelectCategory('For You');
    setSelectedSize('All');
    setSelectedCondition('All');
    setMaxPrice(600);
    onSearchChange('');
  };

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <h1 className="serif-heading" style={{ fontSize: '1.85rem' }}>
          {isDefaultView
            ? 'Recently Viewed'
            : selectedCategory === 'For You'
            ? 'All Pieces'
            : selectedCategory}
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#7C6354' }}>
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} available
        </p>
      </div>

      {/* Search & Controls */}
      <div className="search-bar-wrap" style={{ marginBottom: '12px' }}>
        <Search size={18} color="#7C6354" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by item or brand..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search">
            <X size={16} color="#7C6354" />
          </button>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '16px',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          className="btn-secondary btn-sm"
          onClick={() => setShowFilters((prev) => !prev)}
        >
          <SlidersHorizontal size={14} />
          {showFilters ? 'Hide Filters' : 'Filters'}
        </button>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort products"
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

      {/* Filter Panel */}
      {showFilters && (
        <div className="surface-card" style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px',
            }}
          >
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '6px' }}>
                CATEGORY
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #E2D5C5',
                  borderRadius: '4px',
                  backgroundColor: '#FAF6F0',
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'For You' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '6px' }}>
                SIZE
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #E2D5C5',
                  borderRadius: '4px',
                  backgroundColor: '#FAF6F0',
                }}
              >
                <option value="All">All Sizes</option>
                {(selectedCategory === 'For You'
                  ? SIZES
                  : SIZES_BY_CATEGORY[selectedCategory] || SIZES
                ).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '6px' }}>
                CONDITION
              </label>
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #E2D5C5',
                  borderRadius: '4px',
                  backgroundColor: '#FAF6F0',
                }}
              >
                <option value="All">All Conditions</option>
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '6px' }}>
                MAX PRICE: ${maxPrice}
              </label>
              <input
                type="range"
                min="30"
                max="600"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#54321F' }}
              />
            </div>
          </div>

          <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="section-link" onClick={clearFilters}>
              Reset All Filters
            </button>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="surface-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <p className="serif-heading" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
            No matching pieces found
          </p>
          <p style={{ fontSize: '0.875rem', color: '#7C6354', marginBottom: '16px' }}>
            Try adjusting your filters or search terms.
          </p>
          <button type="button" className="btn-secondary btn-sm" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="listing-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
