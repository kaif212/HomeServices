import React, { useState } from 'react';
import { api } from '../api/client';
import { CalendarIcon, CloseIcon, MapPinIcon, StarIcon } from '../components/Icons';

const STATUS_TABS = ['all', 'confirmed', 'completed', 'cancelled'];

export default function BookingsPage({ bookings, loading, user, onRefresh, onOpenServices }) {
  const [filter, setFilter] = useState('all');
  const [reviewTarget, setReviewTarget] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const visible = bookings.filter((b) => (filter === 'all' ? true : b.status === filter));

  async function handleStatusChange(bookingId, status) {
    try {
      await api.updateBookingStatus(bookingId, { status });
      onRefresh();
    } catch (_err) {
      // handled cleanly
    }
  }

  async function handleSubmitReview(e) {
    e.preventDefault();
    if (!reviewTarget?.providerId?._id) return;
    setSubmitting(true);
    try {
      await api.addReview(reviewTarget.providerId._id, {
        bookingId: reviewTarget._id,
        rating,
        comment,
      });
      setReviewTarget(null);
      setComment('');
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <header className="subpage-header">
        <h1 className="subpage-title">My Bookings</h1>
        <button type="button" className="btn-orange" style={{ padding: '8px 14px', fontSize: 12.5 }} onClick={onOpenServices}>
          + Book Service
        </button>
      </header>

      <div className="pills-scroller">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-pill ${filter === tab ? 'active' : ''}`}
            style={{ textTransform: 'capitalize' }}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="provider-card" style={{ textAlign: 'center', padding: 30, color: 'var(--text-secondary)' }}>
          Loading your bookings...
        </div>
      ) : visible.length === 0 ? (
        <div className="provider-card" style={{ textAlign: 'center', padding: 32 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>No bookings in this view</div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Book a verified plumber, electrician, or cleaner in just 2 taps.
          </div>
          <button type="button" className="btn-primary-blue" style={{ padding: '0 20px' }} onClick={onOpenServices}>
            Explore Services
          </button>
        </div>
      ) : (
        <div className="cards-list">
          {visible.map((booking) => {
            const prov = booking.providerId || {};
            return (
              <div key={booking._id} className="provider-card">
                <div className="provider-card-top">
                  <div className="provider-card-left">
                    <div className="avatar-wrap">
                      <img src={prov.avatar || '/images/provider-plumber.svg'} alt={prov.name || 'Provider'} />
                    </div>
                    <div>
                      <h3 className="provider-service-title">{booking.serviceTitle}</h3>
                      <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>
                        {prov.name || 'Assigned Specialist'}
                      </div>
                      <div className="provider-price-line" style={{ marginTop: 3 }}>
                        ₹{booking.totalPrice}
                        {booking.discountAmount > 0 && (
                          <span className="provider-price-unit" style={{ color: '#16a34a', marginLeft: 6 }}>
                            (Saved ₹{booking.discountAmount})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className={`status-badge status-${booking.status}`}>{booking.status}</span>
                </div>

                <div
                  style={{
                    background: '#f8fbff',
                    borderRadius: 12,
                    padding: '10px 12px',
                    fontSize: 12.5,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-primary)', fontWeight: 600 }}>
                    <CalendarIcon size={14} />
                    {booking.scheduledDate} at {booking.timeSlot}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPinIcon size={14} />
                    {booking.address}, {booking.city}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {booking.status === 'confirmed' && (
                    <>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ flex: 1 }}
                        onClick={() => handleStatusChange(booking._id, 'cancelled')}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn-primary-blue"
                        style={{ flex: 1 }}
                        onClick={() => handleStatusChange(booking._id, 'completed')}
                      >
                        {user?.role === 'provider' ? 'Mark Completed' : 'Complete Visit'}
                      </button>
                    </>
                  )}

                  {booking.status === 'completed' && !booking.reviewed && (
                    <button
                      type="button"
                      className="btn-primary-blue"
                      style={{ flex: 1 }}
                      onClick={() => setReviewTarget(booking)}
                    >
                      <StarIcon size={14} />
                      Write a Review
                    </button>
                  )}

                  {booking.reviewed && (
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: '#16a34a' }}>✓ Review submitted</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {reviewTarget && (
        <div className="modal-backdrop" onClick={() => setReviewTarget(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Rate {reviewTarget.serviceTitle}</h3>
              <button type="button" className="circle-back-btn" onClick={() => setReviewTarget(null)}>
                <CloseIcon size={18} />
              </button>
            </div>
            <form className="form-grid" onSubmit={handleSubmitReview}>
              <div>
                <label className="field-label">Rating (1 to 5)</label>
                <select className="field-input" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  <option value={5}>5 ★ — Excellent</option>
                  <option value={4}>4 ★ — Very Good</option>
                  <option value={3}>3 ★ — Average</option>
                  <option value={2}>2 ★ — Needs Improvement</option>
                  <option value={1}>1 ★ — Poor</option>
                </select>
              </div>
              <div>
                <label className="field-label">Your Feedback</label>
                <textarea
                  className="field-textarea"
                  placeholder="Share how the technician performed..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary-blue" disabled={submitting} style={{ height: 44 }}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
