import React, { useState } from 'react';
import { Send, Tag, ArrowLeft, Check, X, ShieldCheck, Lock, CheckCheck } from 'lucide-react';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

export default function ChatScreen({
  conversations,
  products,
  activeConversationId,
  onSelectConversation,
  onSendMessage,
  onSendOffer,
  onRespondOffer,
  onOpenProduct,
}) {
  const [messageText, setMessageText] = useState('');
  const [showOfferBox, setShowOfferBox] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');

  const activeConv = conversations.find((c) => c.id === activeConversationId) || null;
  const activeProduct = activeConv
    ? products.find((p) => p.id === activeConv.productId) || products[0]
    : null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!messageText.trim() || !activeConv) return;
    onSendMessage(activeConv.id, messageText.trim());
    setMessageText('');
  };

  const handleOfferSubmit = (e) => {
    e.preventDefault();
    if (!offerAmount || Number(offerAmount) <= 0 || !activeConv) return;
    onSendOffer(activeConv.id, Number(offerAmount));
    setOfferAmount('');
    setShowOfferBox(false);
  };

  const unreadCount = conversations.filter((c) => c.unread).length;

  return (
    <div key={activeConv ? activeConv.id : 'inbox-list'} className="smooth-popup" style={{ width: '100%', minWidth: 0 }}>
      {!activeConv ? (
        <div style={{ width: '100%', minWidth: 0 }}>
          <div style={{ marginBottom: '12px' }}>
            <h1 className="serif-heading" style={{ fontSize: '1.75rem', lineHeight: 1.15 }}>
              Inbox
            </h1>
            <p style={{ fontSize: '0.82rem', color: '#7C6354' }}>
              {unreadCount > 0 ? `${unreadCount} unread message` : 'All caught up'}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {conversations.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const prod = products.find((p) => p.id === conv.productId);
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => onSelectConversation(conv.id)}
                  className="surface-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    textAlign: 'left',
                    padding: '12px 14px',
                    width: '100%',
                    minWidth: 0,
                    overflow: 'hidden',
                    backgroundColor: conv.unread ? '#FFFDF4' : '#FFFDF9',
                    borderColor: conv.unread ? '#54321F' : '#E2D5C5',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        backgroundColor: '#54321F',
                        color: '#FFF4C7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      {getInitials(conv.seller.name)}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {conv.seller.name}
                        {conv.unread && (
                          <span
                            style={{
                              width: '7px',
                              height: '7px',
                              borderRadius: '50%',
                              backgroundColor: '#54321F',
                              display: 'inline-block',
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </p>
                      {prod && (
                        <p style={{ fontSize: '0.72rem', color: '#7C6354', fontWeight: 500 }}>
                          {prod.name} · ${prod.sellingPrice}
                        </p>
                      )}
                      <p
                        style={{
                          fontSize: '0.8rem',
                          color: conv.unread ? '#54321F' : '#7C6354',
                          fontWeight: conv.unread ? 500 : 400,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {lastMsg?.type === 'offer'
                          ? `Offer: $${lastMsg.amount} (${lastMsg.status})`
                          : lastMsg?.text}
                      </p>
                    </div>
                  </div>
                  {prod && (
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      style={{ width: '44px', height: '56px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="chat-shell">
          {/* Chat Header */}
          <div
            style={{
              padding: '10px 14px',
              borderBottom: '1px solid #E2D5C5',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FAF6F0',
              flexShrink: 0,
            }}
          >
            <button type="button" onClick={() => onSelectConversation(null)} aria-label="Back to inbox">
              <ArrowLeft size={18} />
            </button>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#54321F',
                color: '#FFF4C7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.88rem',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {getInitials(activeConv.seller.name)}
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                {activeConv.seller.name}
                <ShieldCheck size={14} color="#3E6B48" />
              </p>
              <p style={{ fontSize: '0.73rem', color: '#7C6354' }}>
                Verified Seller · Usually replies within 1h
              </p>
            </div>
          </div>

          {/* Product Preview */}
          {activeProduct && (
            <div
              onClick={() => onOpenProduct(activeProduct)}
              style={{
                padding: '10px 16px',
                backgroundColor: '#F2EAE0',
                borderBottom: '1px solid #E2D5C5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={activeProduct.images[0]}
                  alt={activeProduct.name}
                  style={{ width: '40px', height: '50px', borderRadius: '4px', objectFit: 'cover' }}
                />
                <div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{activeProduct.name}</p>
                  <p style={{ fontSize: '0.8rem', color: '#7C6354' }}>
                    ${activeProduct.sellingPrice} · Size {activeProduct.size}
                  </p>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                View
              </span>
            </div>
          )}

          {/* Buyer Protection Notice */}
          <div
            style={{
              padding: '7px 16px',
              backgroundColor: '#FAF6F0',
              borderBottom: '1px solid #E2D5C5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '0.72rem',
              color: '#7C6354',
            }}
          >
            <Lock size={12} color="#3E6B48" />
            <span>Protected by ReWear Buyer Guarantee · Keep payments in-app</span>
          </div>

          {/* Messages */}
          <div
            className="no-scrollbar"
            style={{
              flex: 1,
              minHeight: 0,
              padding: '14px 14px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              overflowY: 'auto',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '4px' }}>
              <span
                style={{
                  fontSize: '0.68rem',
                  color: '#7C6354',
                  backgroundColor: '#F2EAE0',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                }}
              >
                Today
              </span>
            </div>
            {activeConv.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              if (msg.type === 'offer') {
                return (
                  <div
                    key={msg.id}
                    style={{
                      alignSelf: isMe ? 'flex-end' : 'flex-start',
                      maxWidth: '280px',
                      backgroundColor: '#FFF4C7',
                      border: '1px solid #E2D5C5',
                      borderRadius: '8px',
                      padding: '12px 14px',
                    }}
                  >
                    <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7C6354' }}>
                      {isMe ? 'Your Offer' : 'Seller Offer'}
                    </p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 700, margin: '4px 0' }}>${msg.amount}</p>
                    <p style={{ fontSize: '0.75rem', color: '#7C6354', marginBottom: msg.status === 'pending' && !isMe ? '10px' : 0 }}>
                      Status: <strong style={{ textTransform: 'capitalize' }}>{msg.status}</strong>
                    </p>
                    {msg.status === 'pending' && !isMe && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          type="button"
                          className="btn-primary btn-sm"
                          onClick={() => onRespondOffer(activeConv.id, msg.id, 'accepted')}
                        >
                          <Check size={13} /> Accept
                        </button>
                        <button
                          type="button"
                          className="btn-secondary btn-sm"
                          onClick={() => onRespondOffer(activeConv.id, msg.id, 'rejected')}
                        >
                          <X size={13} /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: isMe ? 'flex-end' : 'flex-start',
                    maxWidth: '75%',
                    backgroundColor: isMe ? '#54321F' : '#F2EAE0',
                    color: isMe ? '#FFF4C7' : '#54321F',
                    padding: '10px 14px',
                    borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    fontSize: '0.9rem',
                  }}
                >
                  <p>{msg.text}</p>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '4px',
                      fontSize: '0.68rem',
                      opacity: 0.72,
                      marginTop: '4px',
                    }}
                  >
                    {msg.time}
                    {isMe && <CheckCheck size={12} />}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Offer Input */}
          {showOfferBox && (
            <form
              onSubmit={handleOfferSubmit}
              className="smooth-popup"
              style={{
                padding: '10px 16px',
                borderTop: '1px solid #E2D5C5',
                backgroundColor: '#FFF4C7',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <input
                type="number"
                min="1"
                placeholder="Enter offer amount ($)"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid #E2D5C5',
                  borderRadius: '4px',
                  backgroundColor: '#FFFDF9',
                }}
              />
              <button type="submit" className="btn-primary btn-sm">
                Send Offer
              </button>
              <button type="button" onClick={() => setShowOfferBox(false)} aria-label="Cancel offer">
                <X size={16} />
              </button>
            </form>
          )}

          {/* Message Input */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '10px 12px',
              borderTop: '1px solid #E2D5C5',
              backgroundColor: '#FAF6F0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexShrink: 0,
            }}
          >
            <input
              type="text"
              placeholder="Write a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              style={{
                flex: 1,
                minWidth: 0,
                height: '38px',
                padding: '0 14px',
                border: '1px solid #E2D5C5',
                borderRadius: '9999px',
                backgroundColor: '#FFFDF9',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={() => setShowOfferBox((prev) => !prev)}
              title="Make an Offer"
              aria-label="Make an Offer"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid #54321F',
                backgroundColor: '#FFFDF9',
                color: '#54321F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Tag size={16} />
            </button>
            <button
              type="submit"
              aria-label="Send message"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#54321F',
                color: '#FFF4C7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
