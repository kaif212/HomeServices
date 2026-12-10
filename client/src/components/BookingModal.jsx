import React, { useMemo, useState } from 'react';
import { api } from '../api/client';
import { CalendarIcon, CloseIcon } from './Icons';

export default function BookingModal({ provider, user, defaultPromo = '', onClose, onSuccess }) {
  const today = new Date().toISOString().split('T')[0];
  const [scheduledDate, setScheduledDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState((provider?.availableSlots && provider.availableSlots[0]) || '11:30 AM');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(provider?.city || user?.city || 'Bengaluru');
  const [notes, setNotes] = useState('');
  const [promoCode, setPromoCode] = useState(defaultPromo);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const summary = useMemo(() => {
    const base = provider?.price || 0;
    const code = promoCode.trim().toUpperCase();
    const rate = code === 'SAVE25' ? 0.25 : code === 'WELCOME10' ? 0.1 : 0;
    const discount = Math.round(base * rate);
    return { base, discount, total: Math.max(0, base - discount), validCode: rate > 0 ? code : '' };
  }, [provider, promoCode]);

  if (!provider) return null;

  async function handleConfirm(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.createBooking({
        providerId: provider._id,
        scheduledDate,
        timeSlot,
        address,
        city,
        notes,
        promoCode,
      });
      onSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Book {provider.serviceTitle}</h3>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              with {provider.name} • {provider.city}
            </div>
          </div>
          <button type="button" className="circle-back-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={18} />
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form className="form-grid" onSubmit={handleConfirm}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label className="field-label">Service Date</label>
              <input
                className="field-input"
                type="date"
                min={today}
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="field-label">City</label>
              <input className="field-input" type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
          </div>

          <div>
            <label className="field-label">Select Time Slot</label>
            <div className="slots-grid">
              {(provider.availableSlots || ['09:00 AM', '11:30 AM', '02:30 PM', '05:00 PM']).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className={`slot-btn ${timeSlot === slot ? 'active' : ''}`}
                  onClick={() => setTimeSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="field-label">Home Address</label>
            <input
              className="field-input"
              type="text"
              placeholder="Flat/House No, Street, Landmark"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="field-label">Promo Code (Try SAVE25 for 25% off)</label>
            <input
              className="field-input"
              type="text"
              placeholder="SAVE25"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
          </div>

          <div>
            <label className="field-label">Work Notes (Optional)</label>
            <textarea
              className="field-textarea"
              placeholder="Describe the issue or tools needed..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="price-summary-box">
            <div className="price-summary-row">
              <span>Service Charge</span>
              <strong>₹{summary.base}</strong>
            </div>
            {summary.discount > 0 && (
              <div className="price-summary-row" style={{ color: '#16a34a', fontWeight: 600 }}>
                <span>Promo ({summary.validCode})</span>
                <span>-₹{summary.discount}</span>
              </div>
            )}
            <div
              className="price-summary-row"
              style={{ borderTop: '1px solid #dbeafe', paddingTop: 6, fontSize: 15, fontWeight: 800 }}
            >
              <span>Total Payable</span>
              <span style={{ color: 'var(--blue-solid)' }}>₹{summary.total}</span>
            </div>
          </div>

          <button type="submit" className="btn-primary-blue" disabled={loading} style={{ height: 46 }}>
            <CalendarIcon size={16} />
            {loading ? 'Confirming...' : `Confirm Booking (₹${summary.total})`}
          </button>
        </form>
      </div>
    </div>
  );
}
