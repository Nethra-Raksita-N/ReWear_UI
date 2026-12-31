import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import IntroScreen from './screens/IntroScreen';
import HomeScreen from './screens/HomeScreen';
import ListingScreen from './screens/ListingScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import SellScreen from './screens/SellScreen';
import ChatScreen from './screens/ChatScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import {
  INITIAL_PRODUCTS,
  INITIAL_CONVERSATIONS,
  INITIAL_ORDERS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('For You');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(['c1', 'a1']);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(['c1', 'a1', 'sh1', 'c2']);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState([]);
  const [checkoutData, setCheckoutData] = useState(null);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [profileSubTab, setProfileSubTab] = useState('orders');

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setRecentlyViewedIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab) => {
    setSelectedProduct(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product, size, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) return prev;
      const stock = product.stock ?? 1;
      const clampedQty = Math.min(stock, Math.max(1, qty));
      return [...prev, { product, size: size || product.size, quantity: clampedQty }];
    });
  };

  const handleBuyNow = (product, qty = 1) => {
    const stock = product.stock ?? 1;
    const clampedQty = Math.min(stock, Math.max(1, qty));
    setCheckoutData({
      items: [{ product, size: product.size, quantity: clampedQty }],
      isBuyNow: true,
    });
    setSelectedProduct(null);
    setActiveTab('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCart((prev) =>
        prev.map((item) => {
          if (item.product.id !== productId) return item;
          const maxStock = item.product.stock ?? 1;
          return { ...item, quantity: Math.min(maxStock, nextQty) };
        })
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutData({ items: cart, isBuyNow: false });
    setActiveTab('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = (items, address, isBuyNow) => {
    const newOrders = items.map(({ product, size }) => ({
      id: `RW-${Math.floor(10000 + Math.random() * 90000)}`,
      productId: product.id,
      productName: product.name,
      brand: product.brand,
      size: size || product.size,
      price: product.sellingPrice,
      image: product.images[0],
      paymentStatus: 'Paid',
      currentStep: 0,
      estimatedDelivery: 'Jan 03, 2027',
      address,
    }));
    setOrders((prev) => [...newOrders, ...prev]);

    setProducts((prev) =>
      prev.map((p) => {
        const ordered = items.find((item) => item.product.id === p.id);
        if (!ordered) return p;
        const currentStock = p.stock ?? 1;
        return { ...p, stock: Math.max(0, currentStock - ordered.quantity) };
      })
    );

    if (!isBuyNow) {
      setCart([]);
    }
  };

  const handleChatWithSeller = (product) => {
    const existing = conversations.find((c) => c.productId === product.id);
    if (existing) {
      setActiveConversationId(existing.id);
    } else {
      const newConv = {
        id: `c-${Date.now()}`,
        seller: product.seller,
        productId: product.id,
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: 'seller',
            text: `Hi! Thanks for your interest in the ${product.name}. Let me know if you have any questions.`,
            time: 'Just now',
          },
        ],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(newConv.id);
    }
    setSelectedProduct(null);
    setActiveTab('chat');
  };

  const handleSelectConversation = (convId) => {
    setActiveConversationId(convId);
    if (convId) {
      setConversations((prev) =>
        prev.map((c) => (c.id === convId ? { ...c, unread: false } : c))
      );
    }
  };
  const handlePublishListing = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleSendMessage = (convId, text) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'me', text, time: 'Just now' },
              ],
            }
          : c
      )
    );
  };

  const handleSendOffer = (convId, amount) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: 'me',
                  type: 'offer',
                  amount,
                  status: 'pending',
                  time: 'Just now',
                },
              ],
            }
          : c
      )
    );
  };

  const handleRespondOffer = (convId, msgId, status) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: c.messages.map((m) => (m.id === msgId ? { ...m, status } : m)),
            }
          : c
      )
    );
  };

  const handleNotificationsClick = () => {
    handleNavigate('notifications');
  };

  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleOpenNotification = (item) => {
    handleMarkNotificationRead(item.id);
    if (item.targetTab === 'chat' && item.targetId) {
      handleSelectConversation(item.targetId);
    }
    if (item.targetTab === 'profile') {
      setProfileSubTab(item.targetSubTab || 'orders');
    }
    handleNavigate(item.targetTab || 'home');
  };

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));
  const userListings = products.filter((p) => p.seller?.id === 'me');

  if (showIntro) {
    return <IntroScreen onEnter={() => setShowIntro(false)} />;
  }

  return (
    <div className="app-shell">
      <Header
        onLogoClick={() => handleNavigate('home')}
        onNotificationsClick={handleNotificationsClick}
        onCartClick={() => handleNavigate('cart')}
        onProfileClick={() => handleNavigate('profile')}
        unreadNotificationCount={notifications.filter((n) => n.unread).length}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
      />

      <main className="main-content">
        <div key={selectedProduct ? `prod-${selectedProduct.id}` : activeTab} className="smooth-popup">
        {selectedProduct ? (
          <ProductDetailScreen
            product={selectedProduct}
            allProducts={products}
            isWishlisted={wishlist.includes(selectedProduct.id)}
            isInCart={cart.some((item) => item.product.id === selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onBack={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onChatWithSeller={handleChatWithSeller}
            onSelectProduct={handleSelectProduct}
            wishlist={wishlist}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            products={products}
            recentlyViewedIds={recentlyViewedIds}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenListing={() => handleNavigate('listing')}
            onSelectProduct={handleSelectProduct}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        ) : activeTab === 'listing' ? (
          <ListingScreen
            products={products}
            recentlyViewedIds={recentlyViewedIds}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
          />
        ) : activeTab === 'sell' ? (
          <SellScreen
            onPublishListing={handlePublishListing}
            onGoHome={() => handleNavigate('home')}
          />
        ) : activeTab === 'chat' ? (
          <ChatScreen
            conversations={conversations}
            products={products}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
            onSendMessage={handleSendMessage}
            onSendOffer={handleSendOffer}
            onRespondOffer={handleRespondOffer}
            onOpenProduct={handleSelectProduct}
          />
        ) : activeTab === 'notifications' ? (
          <NotificationsScreen
            notifications={notifications}
            onBack={() => handleNavigate('home')}
            onMarkRead={handleMarkNotificationRead}
            onMarkAllRead={handleMarkAllNotificationsRead}
            onOpenNotification={handleOpenNotification}
          />
        ) : activeTab === 'cart' ? (
          <CartScreen
            cartItems={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveFromCart}
            onCheckout={handleCheckout}
            onGoDiscover={() => handleNavigate('home')}
          />
        ) : activeTab === 'checkout' && checkoutData ? (
          <CheckoutScreen
            items={checkoutData.items}
            isBuyNow={checkoutData.isBuyNow}
            onPlaceOrder={handlePlaceOrder}
            onBack={() => handleNavigate(checkoutData.isBuyNow ? 'home' : 'cart')}
            onEditCart={() => handleNavigate('cart')}
            onViewOrders={() => handleNavigate('orders')}
          />
        ) : activeTab === 'orders' ? (
          <OrdersScreen
            orders={orders}
            onGoDiscover={() => handleNavigate('home')}
            onBack={() => handleNavigate('profile')}
          />
        ) : (
          <ProfileScreen
            wishlistProducts={wishlistProducts}
            userListings={userListings}
            initialSubTab={profileSubTab}
            onToggleWishlist={toggleWishlist}
            onSelectProduct={handleSelectProduct}
            orders={orders}
            onOpenOrderTracking={() => handleNavigate('orders')}
            onGoDiscover={() => handleNavigate('home')}
          />
        )}
        </div>
      </main>

      {activeTab !== 'checkout' && (
        <BottomNav activeTab={selectedProduct ? null : activeTab} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
