import React, { useState, useEffect, useRef } from 'react';
import { Compass, Search, PlusSquare, MessageSquare, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Discover', icon: Compass },
  { id: 'listing', label: 'Search', icon: Search },
  { id: 'sell', label: 'Sell', icon: PlusSquare },
  { id: 'chat', label: 'Inbox', icon: MessageSquare },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function BottomNav({ activeTab, onNavigate }) {
  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === activeTab);
  const [isSliding, setIsSliding] = useState(false);
  const prevIndexRef = useRef(activeIndex);
  const navRef = useRef(null);

  useEffect(() => {
    if (prevIndexRef.current !== activeIndex && activeIndex !== -1) {
      setIsSliding(true);
      const t = setTimeout(() => setIsSliding(false), 260);
      prevIndexRef.current = activeIndex;
      return () => clearTimeout(t);
    }
    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  const handleTouchMove = (e) => {
    if (!navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const ratio = Math.max(0, Math.min(0.999, x / rect.width));
    const targetIdx = Math.floor(ratio * NAV_ITEMS.length);
    const targetTab = NAV_ITEMS[targetIdx]?.id;
    if (targetTab && targetTab !== activeTab) {
      onNavigate(targetTab);
    }
  };

  return (
    <nav className="bottom-nav" aria-label="Primary Navigation">
      <div
        ref={navRef}
        className="bottom-nav-inner"
        onTouchMove={handleTouchMove}
        style={{ position: 'relative', alignItems: 'center', touchAction: 'none' }}
      >
        {/* Sliding Water-Bubble Active Indicator */}
        {activeIndex !== -1 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: `${100 / NAV_ITEMS.length}%`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateX(${activeIndex * 100}%)`,
              transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#FFF4C7',
                transform: isSliding ? 'scaleX(1.12) scaleY(0.92)' : 'scaleX(1) scaleY(1)',
                transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
                boxShadow: '0 2px 10px rgba(255, 244, 199, 0.3)',
              }}
            />
          </div>
        )}

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${isActive ? 'active' : ''}`}
              aria-label={item.label}
              onClick={() => onNavigate(item.id)}
              style={{
                position: 'relative',
                zIndex: 2,
                height: '100%',
                color: isActive ? '#54321F' : 'rgba(255, 244, 199, 0.78)',
                transition: 'color 0.25s ease',
              }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.75} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
