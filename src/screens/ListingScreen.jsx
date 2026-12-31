import React, { useState, useMemo, useEffect } from 'react';
import { Search, ArrowLeft, X } from 'lucide-react';
import { CATEGORIES, CONDITIONS, SUBCATEGORIES_BY_CATEGORY, SUBCATEGORY_IMAGES } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';

function fuzzyMatch(query, text) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (!q) return true;
  if (t.includes(q)) return true;

  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

export default function ListingScreen({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  wishlist,
  onToggleWishlist,
}) {
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(t);
  }, [selectedCategory, selectedSubcategory, selectedCondition, sortBy]);

  const rawSubcats =
    selectedCategory === 'For You'
      ? [
          ...SUBCATEGORIES_BY_CATEGORY.Clothes.slice(0, 7),
          ...SUBCATEGORIES_BY_CATEGORY.Accessories.slice(0, 7),
          ...SUBCATEGORIES_BY_CATEGORY.Shoes.slice(0, 6),
        ]
      : SUBCATEGORIES_BY_CATEGORY[selectedCategory] || [];

  const subcats = useMemo(() => {
    const seen = new Set();
    return rawSubcats.filter((sub) => {
      const img = (SUBCATEGORY_IMAGES[sub] || '').split('?')[0];
      if (!img || seen.has(img)) return false;
      seen.add(img);
      return true;
    });
  }, [rawSubcats]);

  const showProducts = Boolean(searchQuery.trim()) || Boolean(selectedSubcategory);

  const filteredProducts = useMemo(() => {
    const list = products
      .filter((p) => {
        if (selectedCategory !== 'For You' && p.category !== selectedCategory) return false;
        if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
        if (selectedCondition !== 'All' && p.condition !== selectedCondition) return false;
        if (searchQuery.trim()) {
          return (
            fuzzyMatch(searchQuery, p.name) ||
            fuzzyMatch(searchQuery, p.brand) ||
            fuzzyMatch(searchQuery, p.category) ||
            fuzzyMatch(searchQuery, p.subcategory || '')
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
        if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
        if (sortBy === 'recent') return b.id.localeCompare(a.id);
        return 0;
      });

    const seenImgs = new Set();
    return list.filter((p) => {
      const key = p.images[0].split('?')[0];
      if (seenImgs.has(key)) return false;
      seenImgs.add(key);
      return true;
    });
  }, [products, selectedCategory, selectedSubcategory, selectedCondition, searchQuery, sortBy]);

  return (
    <div>
      {selectedSubcategory && (
        <button
          type="button"
          onClick={() => setSelectedSubcategory(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: '12px',
            color: '#54321F',
          }}
        >
          <ArrowLeft size={17} />
          {selectedSubcategory}
        </button>
      )}

      {/* Search Bar */}
      <div className="search-bar-wrap" style={{ marginBottom: '14px' }}>
        <Search size={18} color="#7C6354" />
        <input
          type="text"
          className="search-input"
          placeholder={
            selectedSubcategory
              ? `Search in ${selectedSubcategory}...`
              : 'Search designers, coats, leather bags...'
          }
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search">
            <X size={16} color="#7C6354" />
          </button>
        )}
      </div>

      {/* Single Segmented Category Bar with Sliding Pill */}
      {!selectedSubcategory && (
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            backgroundColor: '#F2EAE0',
            borderRadius: '10px',
            border: '1px solid #E2D5C5',
            padding: '4px',
            marginBottom: '16px',
          }}
        >
          {/* Sliding Active Pill */}
          <div
            style={{
              position: 'absolute',
              top: '4px',
              bottom: '4px',
              left: '4px',
              width: 'calc((100% - 8px) / 4)',
              borderRadius: '8px',
              backgroundColor: '#54321F',
              transform: `translateX(${Math.max(0, CATEGORIES.indexOf(selectedCategory)) * 100}%)`,
              transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
            }}
          />

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onSelectCategory(cat);
                  setSelectedSubcategory(null);
                }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  padding: '8px 4px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? '#FFF4C7' : '#54321F',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.25s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {!showProducts ? (
        isLoading ? (
          <div className="listing-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : (
        /* Subcategory Grid */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
          }}
        >
          {subcats.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubcategory(sub)}
              className="surface-card product-card"
              style={{
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                textAlign: 'center',
              }}
            >
              <img
                src={SUBCATEGORY_IMAGES[sub]}
                alt={sub}
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: '10px',
                  objectFit: 'cover',
                }}
              />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#54321F' }}>
                {sub}
              </span>
            </button>
          ))}
        </div>
        )
      ) : (
        /* Product Results with Condition & Sort Controls */
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              aria-label="Filter by condition"
              style={{
                padding: '7px 14px',
                borderRadius: '9999px',
                border: '1px solid #E2D5C5',
                backgroundColor: '#FFFDF9',
                fontSize: '0.8rem',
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
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              style={{
                padding: '7px 14px',
                borderRadius: '9999px',
                border: '1px solid #E2D5C5',
                backgroundColor: '#FFFDF9',
                fontSize: '0.8rem',
                outline: 'none',
              }}
            >
              <option value="newest">Sort: Featured</option>
              <option value="recent">Sort: Recently Added</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {isLoading ? (
            <div className="listing-grid">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <SkeletonCard key={n} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
              <p className="serif-heading" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>
                No matching pieces found
              </p>
              <p style={{ fontSize: '0.875rem', color: '#7C6354' }}>
                Try another search term or condition.
              </p>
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
      )}
    </div>
  );
}
