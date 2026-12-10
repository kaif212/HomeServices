import React from 'react';
import { CalendarIcon, CheckBadgeIcon, EyeIcon, StarIcon } from './Icons';

export default function ProviderCard({ provider, onViewProfile, onBookNow }) {
  const unitDisplay = provider.priceUnit && !provider.priceUnit.includes('visit') ? provider.priceUnit : '';

  return (
    <article className="provider-card">
      <div className="provider-card-top">
        <div className="provider-card-left">
          <div className="avatar-wrap">
            <img src={provider.avatar} alt={provider.name} />
            {provider.verified && (
              <span className="verified-dot" title="Verified Technician">
                <CheckBadgeIcon size={17} />
              </span>
            )}
          </div>

          <div className="provider-info">
            <h3 className="provider-service-title">{provider.serviceTitle}</h3>
            <div className="provider-price-line">
              ₹{provider.price}
              {unitDisplay && <span className="provider-price-unit">{unitDisplay}</span>}
            </div>
            <div className="provider-rating-line">
              <StarIcon size={14} />
              <span className="provider-rating-val">{provider.rating}</span>
              <span>({provider.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        <span className="category-badge-orange">{provider.category}</span>
      </div>

      <div className="provider-card-actions">
        <button type="button" className="btn-outline" onClick={() => onViewProfile(provider)}>
          <EyeIcon size={15} />
          View Profile
        </button>
        <button type="button" className="btn-primary-blue" onClick={() => onBookNow(provider)}>
          <CalendarIcon size={15} />
          Book Now
        </button>
      </div>
    </article>
  );
}
