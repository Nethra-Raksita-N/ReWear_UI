import React, { useState } from 'react';
import { Send, Tag, ArrowLeft, Check, X } from 'lucide-react';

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

  return (
    <div style={{ width: '100%', minWidth: 0 }}>
      {!activeConv ? (
        <div style={{ width: '100%', minWidth: 0 }}>
          <h1 className="serif-heading" style={{ fontSize: '1.9rem', marginBottom: '14px' }}>
            Inbox
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                    padding: '14px',
                    width: '100%',
                    minWidth: 0,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: 1 }}>
                    <img
                      src={conv.seller.avatar}
                      alt={conv.seller.name}
                      style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{conv.seller.name}</p>
                      <p
                        style={{
                          fontSize: '0.825rem',
                          color: '#7C6354',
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
                      style={{ width: '44px', height: '54px', borderRadius: '4px', objectFit: 'cover', flexShrink: 0 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className="surface-card"
          style={{
            padding: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: 'calc(100vh - 156px)',
            minHeight: '420px',
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              padding: '12px 16px',
              borderBottom: '1px solid #E2D5C5',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: '#FAF6F0',
            }}
          >
            <button type="button" onClick={() => onSelectConversation(null)} aria-label="Back to inbox">
              <ArrowLeft size={18} />
            </button>
            <img
              src={activeConv.seller.avatar}
              alt={activeConv.seller.name}
              style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{activeConv.seller.name}</p>
              <p style={{ fontSize: '0.75rem', color: '#7C6354' }}>Usually replies within 1 hour</p>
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

          {/* Messages */}
          <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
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
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                  }}
                >
                  <p>{msg.text}</p>
                  <span style={{ display: 'block', fontSize: '0.68rem', opacity: 0.7, marginTop: '4px', textAlign: 'right' }}>
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Offer Input */}
          {showOfferBox && (
            <form
              onSubmit={handleOfferSubmit}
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
              padding: '12px 16px',
              borderTop: '1px solid #E2D5C5',
              backgroundColor: '#FAF6F0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setShowOfferBox((prev) => !prev)}
              title="Make an Offer"
            >
              <Tag size={14} /> Offer
            </button>
            <input
              type="text"
              placeholder="Write a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              style={{
                flex: 1,
                padding: '9px 12px',
                border: '1px solid #E2D5C5',
                borderRadius: '4px',
                backgroundColor: '#FFFDF9',
                outline: 'none',
              }}
            />
            <button type="submit" className="btn-primary btn-sm" aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
