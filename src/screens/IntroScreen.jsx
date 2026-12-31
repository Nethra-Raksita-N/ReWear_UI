import React, { useState } from 'react';
import { Check } from 'lucide-react';

const COLLAGE_IMAGES = [
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=400&q=80',
];

const SLIDES = [
  {
    heading: 'Style Worth Another Story',
    body: 'A curated marketplace for timeless pre-owned tailoring, knitwear, and leather goods.',
  },
  {
    heading: 'Curated & Authenticated',
    body: 'Every piece is inspected for quality and condition, from Like New archive finds to everyday staples.',
  },
  {
    heading: 'Buy, Sell & Negotiate',
    body: 'Message sellers directly, make offers in-app, and track your delivery every step of the way.',
  },
];

export default function IntroScreen({ onEnter }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [exploring, setExploring] = useState(false);
  const current = SLIDES[slideIndex];
  const isLast = slideIndex === SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      if (exploring) return;
      setExploring(true);
      setTimeout(() => {
        onEnter();
      }, 650);
    } else {
      setSlideIndex((prev) => prev + 1);
    }
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 40 && slideIndex < SLIDES.length - 1) {
      setSlideIndex((prev) => prev + 1);
    } else if (diff < -40 && slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
    }
    setTouchStartX(null);
  };

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        backgroundColor: '#FFF4C7',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Full-page Background Collage + Brown Sheet + Smooth Gradient to Bottom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
            transform: 'rotate(-14deg) scale(1.22) translateY(-24px)',
            padding: '8px',
          }}
        >
          {COLLAGE_IMAGES.map((src, idx) => (
            <div
              key={idx}
              style={{
                aspectRatio: '3 / 4',
                borderRadius: '14px',
                overflow: 'hidden',
                backgroundColor: '#3D2315',
              }}
            >
              <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>

        {/* Smooth, transparent multi-stop gradient mixing brown into butter yellow (#FFF4C7) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(38, 20, 10, 0.85) 0%, rgba(61, 35, 21, 0.65) 35%, rgba(84, 50, 31, 0.28) 54%, rgba(255, 244, 199, 0.7) 70%, #FFF4C7 82%)',
          }}
        />

        {/* Thicker Hand-Drawn Style Grid in Second Half */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            bottom: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(84, 50, 31, 0.12) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(84, 50, 31, 0.12) 1.5px, transparent 1.5px)',
            backgroundSize: '30px 30px',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%)',
          }}
        />
      </div>

      {/* 3-Page Swipeable Carousel Content Overlaid on Image Tiles */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 24px 24px',
          textAlign: 'center',
          touchAction: 'pan-y',
        }}
      >
        <div style={{ maxWidth: '380px' }}>
          <h2
            className="serif-heading"
            style={{
              fontSize: '2rem',
              lineHeight: 1.15,
              color: '#FFF4C7',
              marginBottom: '10px',
            }}
          >
            {current.heading}
          </h2>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255, 244, 199, 0.92)',
              lineHeight: 1.5,
              marginBottom: '20px',
            }}
          >
            {current.body}
          </p>
        </div>

        {/* Carousel Dots */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              style={{
                width: idx === slideIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                backgroundColor: idx === slideIndex ? '#FFF4C7' : 'rgba(255, 244, 199, 0.4)',
                transition: 'all 0.2s',
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Welcome + Compact Next Button aligned higher */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 24px 115px',
          maxWidth: '460px',
          width: '100%',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <h1
          className="serif-heading"
          style={{ fontSize: '2rem', lineHeight: 1.15, color: '#54321F', fontWeight: 500 }}
        >
          Welcome to
          <span
            style={{
              display: 'block',
              fontFamily: "'Yeseva One', serif",
              fontSize: '2.9rem',
              letterSpacing: '0.14em',
              marginTop: '4px',
              color: '#54321F',
            }}
          >
            REWEAR
          </span>
        </h1>
        <p style={{ fontSize: '0.92rem', color: '#7C6354', marginBottom: '12px' }}>
          Pre-loved. Re-loved.
        </p>

        <button
          type="button"
          onClick={handleNext}
          className={isLast ? `btn-liquid-fill ${exploring ? 'is-filling' : ''}` : 'btn-press-down'}
          style={{
            width: '160px',
            height: '44px',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '9999px',
            backgroundColor: isLast ? undefined : '#54321F',
            color: isLast ? undefined : '#FFF4C7',
            fontSize: '0.88rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {isLast ? (exploring ? <Check size={20} strokeWidth={2.5} /> : 'Explore') : 'Next'}
        </button>
      </div>
    </div>
  );
}
