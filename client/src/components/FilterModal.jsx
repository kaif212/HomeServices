import React, { useState } from 'react';
import { CloseIcon } from './Icons';

const CITIES = ['All', 'Bengaluru', 'Mumbai', 'Delhi NCR', 'Pune', 'Hyderabad', 'Jaipur'];

export default function FilterModal({ filters, onApply, onClose }) {
  const [city, setCity] = useState(filters.city || 'All');
  const [minRating, setMinRating] = useState(filters.minRating || 0);
  const [sort, setSort] = useState(filters.sort || 'popular');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Filter Services</h3>
          <button type="button" className="circle-back-btn" onClick={onClose}>
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="form-grid">
          <div>
            <label className="field-label">City</label>
            <select className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Indian Cities' : c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label">Minimum Rating</label>
            <select className="field-input" value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
              <option value={0}>Any Rating</option>
              <option value={4.5}>4.5★ & above</option>
              <option value={4.8}>4.8★ & above</option>
            </select>
          </div>

          <div>
            <label className="field-label">Sort By</label>
            <select className="field-input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 6 }}>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                onApply({ city: 'All', minRating: 0, sort: 'popular' });
                onClose();
              }}
            >
              Reset
            </button>
            <button
              type="button"
              className="btn-primary-blue"
              onClick={() => {
                onApply({ city, minRating, sort });
                onClose();
              }}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
