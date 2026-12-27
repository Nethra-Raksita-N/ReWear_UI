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
import {
  INITIAL_PRODUCTS,
  INITIAL_CONVERSATIONS,
  INITIAL_ORDERS,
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
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const [notificationToast, setNotificationToast] = useState(false);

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

  const handleBuyNow = (product) => {
    const newOrder = {
      id: `RW-${Math.floor(10000 + Math.random() * 90000)}`,
      productId: product.id,
      productName: product.name,
      brand: product.brand,
      size: product.size,
      price: product.sellingPrice,
      image: product.images[0],
      paymentStatus: 'Paid',
      currentStep: 0,
      estimatedDelivery: 'Jan 03, 2027',
      address: '214 Mercer Street, Apt 4B, New York, NY 10012',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setSelectedProduct(null);
    setActiveTab('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    setHasUnreadNotifications(false);
    setNotificationToast((prev) => !prev);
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
        onCartClick={() => handleNavigate('profile')}
        onProfileClick={() => handleNavigate('profile')}
        hasUnreadNotifications={hasUnreadNotifications}
        cartCount={orders.length}
      />

      {notificationToast && (
        <div
          style={{
            maxWidth: '1120px',
            width: '100%',
            margin: '8px auto 0',
            padding: '0 16px',
          }}
        >
          <div
            className="surface-card"
            style={{
              padding: '10px 14px',
              backgroundColor: '#FFF4C7',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.85rem',
            }}
          >
            <span>Clara Vance sent you an offer on Tailored Wool Trench Coat.</span>
            <button
              type="button"
              className="section-link"
              onClick={() => {
                setNotificationToast(false);
                setActiveConversationId('c1');
                handleNavigate('chat');
              }}
            >
              View
            </button>
          </div>
        </div>
      )}

      <main className="main-content">
        {selectedProduct ? (
          <ProductDetailScreen
            product={selectedProduct}
            allProducts={products}
            isWishlisted={wishlist.includes(selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onBack={() => setSelectedProduct(null)}
            onBuyNow={handleBuyNow}
            onChatWithSeller={handleChatWithSeller}
            onSelectProduct={handleSelectProduct}
            wishlist={wishlist}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            products={products}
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
            onSelectConversation={setActiveConversationId}
            onSendMessage={handleSendMessage}
            onSendOffer={handleSendOffer}
            onRespondOffer={handleRespondOffer}
            onOpenProduct={handleSelectProduct}
          />
        ) : (
          <ProfileScreen
            wishlistProducts={wishlistProducts}
            userListings={userListings}
            onToggleWishlist={toggleWishlist}
            onSelectProduct={handleSelectProduct}
            orders={orders}
            onGoDiscover={() => handleNavigate('home')}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onNavigate={handleNavigate} />
    </div>
  );
}
