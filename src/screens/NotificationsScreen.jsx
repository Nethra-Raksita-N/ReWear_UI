import React from 'react';
import { ArrowLeft, Tag, Truck, MessageSquare, CheckCircle2, Sparkles, Check } from 'lucide-react';

function TypeIcon({ type }) {
  if (type === 'offer') return <Tag size={16} color="#54321F" />;
  if (type === 'offer_accepted') return <CheckCircle2 size={16} color="#3E6B48" />;
  if (type === 'order') return <Truck size={16} color="#54321F" />;
  if (type === 'message') return <MessageSquare size={16} color="#54321F" />;
  return <Sparkles size={16} color="#54321F" />;
}

export default function NotificationsScreen({
  notifications,
  onBack,
  onMarkRead,
  onMarkAllRead,
  onOpenNotification,
}) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: '#54321F',
          }}
        >
          <ArrowLeft size={16} /> Back
        </button>

        {unreadCount > 0 && (
          <button
            type="button"
            className="section-link"
            onClick={onMarkAllRead}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <Check size={13} /> Mark all as read
          </button>
        )}
      </div>

      <h1 className="serif-heading" style={{ fontSize: '1.85rem' }}>
        Notifications
      </h1>

      {notifications.length === 0 ? (
        <div className="surface-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
          <p className="serif-heading" style={{ fontSize: '1.4rem', marginBottom: '6px' }}>
            You&apos;re all caught up
          </p>
          <p style={{ fontSize: '0.88rem', color: '#7C6354' }}>
            New offers, messages, and order updates will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenNotification(item)}
              className="surface-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '12px 14px',
                cursor: 'pointer',
                backgroundColor: item.unread ? '#FFFDF4' : '#FFFDF9',
                borderColor: item.unread ? '#54321F' : '#E2D5C5',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: item.unread ? '#FFF4C7' : '#F2EAE0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  <TypeIcon type={item.type} />
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#54321F' }}>
                      {item.title}
                    </p>
                    {item.unread && (
                      <span
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '50%',
                          backgroundColor: '#54321F',
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#7C6354', lineHeight: 1.4 }}>
                    {item.message}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#9E8778' }}>{item.time}</span>
                    {item.unread && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkRead(item.id);
                        }}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          color: '#54321F',
                          textDecoration: 'underline',
                        }}
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {item.image && (
                <img
                  src={item.image}
                  alt=""
                  style={{
                    width: '44px',
                    height: '56px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
