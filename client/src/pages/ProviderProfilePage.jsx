import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import {
  BackArrowIcon,
  BookmarkIcon,
  CalendarIcon,
  CloseIcon,
  MapPinIcon,
  MessageIcon,
  StarIcon,
} from '../components/Icons';

export default function ProviderProfilePage({
  providerId,
  initialProvider,
  user,
  onBack,
  onToggleBookmark,
  onBookNow,
  onMessageProvider,
}) {
  const [provider, setProvider] = useState(initialProvider || null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(!initialProvider);
  const [lightboxImg, setLightboxImg] = useState('');
  const [showAllGallery, setShowAllGallery] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const data = await api.getProvider(providerId);
        if (!active) return;
        setProvider(data.provider);
        setReviews(data.reviews || []);
      } catch (_err) {
        // Keep initialProvider if available
      } finally {
        if (active) setLoading(false);
      }
    }
    if (providerId) load();
    return () => {
      active = false;
    };
  }, [providerId]);

  if (loading && !provider) {
    return (
      <div className="provider-card" style={{ padding: 36, textAlign: 'center' }}>
        Loading technician profile...
      </div>
    );
  }

  if (!provider) return null;

  const isBookmarked = (user?.bookmarks || []).some((id) => String(id) === String(provider._id));
  const galleryList = showAllGallery ? provider.gallery || [] : (provider.gallery || []).slice(0, 3);

  return (
    <div>
      <div className="profile-page-wrap">
        <div className="profile-hero">
          <div className="profile-hero-actions">
            <button type="button" className="circle-back-btn" onClick={onBack} aria-label="Back">
              <BackArrowIcon size={18} />
            </button>
            <button
              type="button"
              className="circle-back-btn"
              onClick={() => onToggleBookmark(provider._id)}
              aria-label="Bookmark provider"
            >
              <BookmarkIcon size={18} filled={isBookmarked} />
            </button>
          </div>
          <img src={provider.heroImage || provider.avatar} alt={provider.name} />
        </div>

        <div className="profile-sheet">
          <div>
            <div className="profile-name-row">
              <div className="profile-name-left">
                <h1 className="profile-name">{provider.name}</h1>
                <span className="category-badge-orange">{provider.category}</span>
              </div>
              <div className="profile-rating-pill">
                <StarIcon size={16} />
                <span>{provider.rating}</span>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>({provider.reviewCount})</span>
              </div>
            </div>

            <div className="profile-location">
              <MapPinIcon size={15} />
              <span>{provider.city}, India</span>
            </div>

            <div className="profile-price-big">
              ₹{provider.price}
              <span>{provider.priceUnit || '(per visit)'}</span>
            </div>

            <h2 className="profile-section-heading">About Me</h2>
            <p className="profile-about">{provider.about}</p>

            <div className="section-head" style={{ marginBottom: 10 }}>
              <h2 className="profile-section-heading" style={{ margin: 0 }}>
                Gallery
              </h2>
              {(provider.gallery || []).length > 3 && (
                <button
                  type="button"
                  className="link-muted"
                  onClick={() => setShowAllGallery((prev) => !prev)}
                >
                  {showAllGallery ? 'Show less' : 'View all'}
                </button>
              )}
            </div>

            <div className="gallery-grid">
              {galleryList.map((imgUrl, idx) => (
                <img
                  key={idx}
                  src={imgUrl}
                  alt={`${provider.serviceTitle} work ${idx + 1}`}
                  className="gallery-thumb"
                  onClick={() => setLightboxImg(imgUrl)}
                />
              ))}
            </div>

            {reviews.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <h2 className="profile-section-heading">Recent Customer Reviews</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {reviews.slice(0, 2).map((rev) => (
                    <div
                      key={rev._id}
                      style={{
                        background: '#f8fbff',
                        borderRadius: 12,
                        padding: '10px 12px',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700 }}>
                        <span>{rev.customerName}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <StarIcon size={13} /> {rev.rating}
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>{rev.comment}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="profile-bottom-cta">
            <button type="button" className="btn-outline" onClick={() => onMessageProvider(provider)}>
              <MessageIcon size={17} />
              Message
            </button>
            <button type="button" className="btn-primary-blue" onClick={() => onBookNow(provider)}>
              <CalendarIcon size={17} />
              Book Now
            </button>
          </div>
        </div>
      </div>

      {lightboxImg && (
        <div className="modal-backdrop" onClick={() => setLightboxImg('')}>
          <div className="modal-card" style={{ maxWidth: 640, padding: 14 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
              <button type="button" className="circle-back-btn" onClick={() => setLightboxImg('')}>
                <CloseIcon size={18} />
              </button>
            </div>
            <img src={lightboxImg} alt="Work sample" style={{ width: '100%', borderRadius: 14 }} />
          </div>
        </div>
      )}
    </div>
  );
}
