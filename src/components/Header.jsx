import React from 'react';
import { Bell, ShoppingBag } from 'lucide-react';

export default function Header({
  onLogoClick,
  onNotificationsClick,
  onCartClick,
  hasUnreadNotifications,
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
            {hasUnreadNotifications && <span className="badge-dot" />}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Orders and Bag"
            onClick={onCartClick}
          >
            <ShoppingBag size={20} strokeWidth={1.75} />
            {cartCount > 0 && <span className="badge-dot" />}
          </button>
        </div>
      </div>
    </header>
  );
}
