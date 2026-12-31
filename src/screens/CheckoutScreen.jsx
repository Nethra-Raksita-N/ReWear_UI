import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  Tag,
  CheckCircle2,
  Plus,
  Pencil,
} from 'lucide-react';

export default function CheckoutScreen({
  items,
  isBuyNow,
  onPlaceOrder,
  onBack,
  onEditCart,
  onViewOrders,
}) {
  const [addresses, setAddresses] = useState([
    '214 Mercer Street, Apt 4B, New York, NY 10012',
  ]);
  const [selectedAddressIdx, setSelectedAddressIdx] = useState(0);
  const [editingAddress, setEditingAddress] = useState(false);
  const [addingAddress, setAddingAddress] = useState(false);
  const [addressDraft, setAddressDraft] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethods, setPaymentMethods] = useState([
    'Card ending in 4242',
    'Apple Pay',
    'Cash on Delivery',
  ]);
  const [selectedPayment, setSelectedPayment] = useState('Card ending in 4242');
  const [addingPayment, setAddingPayment] = useState(false);
  const [newCardLast4, setNewCardLast4] = useState('');

  const [promoInput, setPromoInput] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  const [confirmed, setConfirmed] = useState(false);

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.quantity,
    0
  );
  const shippingCost = deliveryMethod === 'priority' ? 12 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleSaveEditedAddress = () => {
    if (!addressDraft.trim()) return;
    setAddresses((prev) =>
      prev.map((addr, idx) => (idx === selectedAddressIdx ? addressDraft.trim() : addr))
    );
    setEditingAddress(false);
  };

  const handleAddAddress = () => {
    if (!addressDraft.trim()) return;
    setAddresses((prev) => [...prev, addressDraft.trim()]);
    setSelectedAddressIdx(addresses.length);
    setAddressDraft('');
    setAddingAddress(false);
  };

  const handleAddPayment = () => {
    const digits = newCardLast4.replace(/\D/g, '').slice(-4);
    if (digits.length < 4) return;
    const label = `Card ending in ${digits}`;
    if (!paymentMethods.includes(label)) {
      setPaymentMethods((prev) => [label, ...prev]);
    }
    setSelectedPayment(label);
    setNewCardLast4('');
    setAddingPayment(false);
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'REWEAR10') {
      const disc = Math.round(subtotal * 0.1);
      setDiscountAmount(disc);
      setPromoMessage(`REWEAR10 applied (-$${disc})`);
    } else {
      const disc = Math.min(10, subtotal);
      setDiscountAmount(disc);
      setPromoMessage(`${code} applied (-$${disc})`);
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    onPlaceOrder(items, addresses[selectedAddressIdx], isBuyNow);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div
        className="surface-card"
        style={{
          maxWidth: '520px',
          margin: '28px auto',
          textAlign: 'center',
          padding: '40px 24px',
        }}
      >
        <CheckCircle2 size={44} color="#3E6B48" style={{ margin: '0 auto 12px' }} />
        <h1 className="serif-heading" style={{ fontSize: '1.85rem', marginBottom: '8px' }}>
          Order Confirmed
        </h1>
        <p style={{ color: '#7C6354', fontSize: '0.9rem', marginBottom: '22px' }}>
          Thank you for shopping pre-owned. Your order has been added to your order history.
        </p>
        <button type="button" className="btn-primary" onClick={onViewOrders}>
          Track Order
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', paddingBottom: '96px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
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
        {!isBuyNow && onEditCart && (
          <button type="button" className="section-link" onClick={onEditCart}>
            Edit Cart
          </button>
        )}
      </div>

      <h1 className="serif-heading" style={{ fontSize: '1.85rem', marginBottom: '14px' }}>
        Checkout
      </h1>

      <form id="checkout-form" onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* 1. Order Items */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p style={sectionTitleStyle}>
            1. ORDER ITEMS ({totalItems})
          </p>
          {items.map(({ product, size, quantity }) => (
            <div
              key={`${product.id}-${size || product.size}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                paddingBottom: '8px',
                borderBottom: '1px solid #F2EAE0',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{ width: '52px', height: '64px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#54321F' }}>{product.name}</p>
                  <p style={{ fontSize: '0.75rem', color: '#7C6354' }}>
                    Size {size || product.size} · ${product.sellingPrice} × {quantity}
                  </p>
                </div>
              </div>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', flexShrink: 0 }}>
                ${product.sellingPrice * quantity}
              </span>
            </div>
          ))}
        </div>

        {/* 2. Delivery Address */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={sectionTitleStyle}>
              <MapPin size={13} /> 2. DELIVERY ADDRESS
            </span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                className="section-link"
                onClick={() => {
                  setAddressDraft(addresses[selectedAddressIdx]);
                  setEditingAddress((prev) => !prev);
                  setAddingAddress(false);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Pencil size={11} /> Edit
              </button>
              <button
                type="button"
                className="section-link"
                onClick={() => {
                  setAddressDraft('');
                  setAddingAddress((prev) => !prev);
                  setEditingAddress(false);
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={12} /> Add New
              </button>
            </div>
          </div>

          {addresses.map((addr, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedAddressIdx(idx)}
              style={{
                padding: '10px 12px',
                borderRadius: '10px',
                border: selectedAddressIdx === idx ? '1.5px solid #54321F' : '1px solid #E2D5C5',
                backgroundColor: selectedAddressIdx === idx ? '#FFF4C7' : '#FAF6F0',
                color: '#54321F',
                fontSize: '0.85rem',
                textAlign: 'left',
              }}
            >
              {addr}
            </button>
          ))}

          {(editingAddress || addingAddress) && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <input
                type="text"
                placeholder="Enter full street address, city, ZIP..."
                value={addressDraft}
                onChange={(e) => setAddressDraft(e.target.value)}
                style={inputStyle}
              />
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={editingAddress ? handleSaveEditedAddress : handleAddAddress}
              >
                Save
              </button>
            </div>
          )}
        </div>

        {/* 3. Delivery Information */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={sectionTitleStyle}>
            <Truck size={13} /> 3. DELIVERY INFORMATION
          </span>
          {[
            { id: 'standard', label: 'Standard Express', eta: 'Est. Jan 03, 2027', price: 'Free' },
            { id: 'priority', label: 'Priority Courier', eta: 'Est. Dec 31, 2026', price: '$12' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDeliveryMethod(opt.id)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 12px',
                borderRadius: '10px',
                border: deliveryMethod === opt.id ? '1.5px solid #54321F' : '1px solid #E2D5C5',
                backgroundColor: deliveryMethod === opt.id ? '#FFF4C7' : '#FAF6F0',
                color: '#54321F',
                textAlign: 'left',
              }}
            >
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{opt.label}</p>
                <p style={{ fontSize: '0.75rem', color: '#7C6354' }}>{opt.eta}</p>
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{opt.price}</span>
            </button>
          ))}
        </div>

        {/* 4. Payment Method */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={sectionTitleStyle}>
              <CreditCard size={13} /> 4. PAYMENT METHOD
            </span>
            <button
              type="button"
              className="section-link"
              onClick={() => setAddingPayment((prev) => !prev)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Plus size={12} /> Add Card
            </button>
          </div>

          {paymentMethods.map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setSelectedPayment(method)}
              style={{
                padding: '10px 12px',
                borderRadius: '10px',
                border: selectedPayment === method ? '1.5px solid #54321F' : '1px solid #E2D5C5',
                backgroundColor: selectedPayment === method ? '#FFF4C7' : '#FAF6F0',
                color: '#54321F',
                fontSize: '0.85rem',
                fontWeight: selectedPayment === method ? 600 : 400,
                textAlign: 'left',
              }}
            >
              {method}
            </button>
          ))}

          {addingPayment && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <input
                type="text"
                maxLength={19}
                placeholder="Enter card number (last 4 digits)..."
                value={newCardLast4}
                onChange={(e) => setNewCardLast4(e.target.value)}
                style={inputStyle}
              />
              <button type="button" className="btn-primary btn-sm" onClick={handleAddPayment}>
                Add
              </button>
            </div>
          )}
        </div>

        {/* 5. Offers / Promo Code */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={sectionTitleStyle}>
            <Tag size={13} /> 5. OFFERS
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Promo code (try REWEAR10)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              style={inputStyle}
            />
            <button type="button" className="btn-secondary btn-sm" onClick={handleApplyPromo}>
              Apply
            </button>
          </div>
          {promoMessage && (
            <p style={{ fontSize: '0.78rem', color: '#3E6B48', fontWeight: 600 }}>{promoMessage}</p>
          )}
        </div>

        {/* 6. Order Summary */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={sectionTitleStyle}>6. ORDER SUMMARY</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#7C6354' }}>
            <span>Item Subtotal</span>
            <span>${subtotal}</span>
          </div>
          {discountAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#3E6B48' }}>
              <span>Discount</span>
              <span>-${discountAmount}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#7C6354' }}>
            <span>Shipping</span>
            <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
          </div>
          <div className="divider" style={{ margin: '4px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, color: '#54321F' }}>
            <span>Total Payable</span>
            <span>${finalTotal}</span>
          </div>
        </div>
      </form>

      {/* 7. Fixed Place Order Bar (Bottom Nav hidden on Checkout) */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#FAF6F0',
          borderTop: '1px solid #E2D5C5',
          padding: '12px 16px',
          zIndex: 50,
        }}
      >
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <button
            type="submit"
            form="checkout-form"
            className="btn-primary"
            style={{ width: '100%', padding: '13px 20px', fontSize: '0.95rem' }}
          >
            Place Order · ${finalTotal}
          </button>
        </div>
      </div>
    </div>
  );
}

const sectionTitleStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '0.72rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  color: '#54321F',
};

const inputStyle = {
  flex: 1,
  minWidth: 0,
  padding: '8px 12px',
  border: '1px solid #E2D5C5',
  borderRadius: '10px',
  backgroundColor: '#FAF6F0',
  fontSize: '0.85rem',
  outline: 'none',
};
