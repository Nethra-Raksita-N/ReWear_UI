import React from 'react';
import { Bell, ShoppingCart } from 'lucide-react';

export default function Header({
  onLogoClick,
  onNotificationsClick,
  onCartClick,
  unreadNotificationCount = 0,
  cartCount,
}) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <button type="button" className="brand-logo" onClick={onLogoClick}>
          REWEAR
        </button>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Notifications"
            onClick={onNotificationsClick}
          >
            <Bell size={20} strokeWidth={1.75} />
            {unreadNotificationCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  minWidth: '16px',
                  height: '16px',
                  padding: '0 4px',
                  borderRadius: '9999px',
                  backgroundColor: '#FFF4C7',
                  color: '#54321F',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                }}
              >
                {unreadNotificationCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Cart"
            onClick={onCartClick}
          >
            <ShoppingCart size={20} strokeWidth={1.75} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  minWidth: '16px',
                  height: '16px',
                  padding: '0 4px',
                  borderRadius: '9999px',
                  backgroundColor: '#FFF4C7',
                  color: '#54321F',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
