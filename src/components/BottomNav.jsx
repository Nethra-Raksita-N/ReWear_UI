import React from 'react';
import { Compass, Search, PlusSquare, MessageSquare, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Discover', icon: Compass },
  { id: 'listing', label: 'Search', icon: Search },
  { id: 'sell', label: 'Sell', icon: PlusSquare },
  { id: 'chat', label: 'Inbox', icon: MessageSquare },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function BottomNav({ activeTab, onNavigate }) {
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <nav className="bottom-nav" aria-label="Primary Navigation">
      <div className="bottom-nav-inner" style={{ position: 'relative' }}>
        {/* Smooth sliding indicator */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${100 / NAV_ITEMS.length}%`,
            height: '3px',
            transform: `translateX(${activeIndex * 100}%)`,
            transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '3px',
              borderRadius: '9999px',
              backgroundColor: '#FFF4C7',
            }}
          />
        </div>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              style={{
                transition: 'color 0.25s ease, transform 0.2s ease',
              }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.1 : 1.65} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
