import React from 'react';
import { BackArrowIcon, SearchIcon, SlidersIcon } from '../components/Icons';
import ProviderCard from '../components/ProviderCard';

const FILTER_TABS = [
  'All',
  'Plumber',
  'Cleaner',
  'Electrician',
  'Painter',
  'Carpenter',
  'Mason',
  'Welder',
  'Roofer',
];

export default function ServicesPage({
  providers,
  loading,
  selectedCategory,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenFilters,
  onBack,
  onViewProfile,
  onBookNow,
}) {
  return (
    <div>
      <header className="subpage-header">
        <div className="subpage-title-group">
          <button type="button" className="circle-back-btn" onClick={onBack} aria-label="Go back">
            <BackArrowIcon size={18} />
          </button>
          <h1 className="subpage-title">Most Popular Services</h1>
        </div>
        <button type="button" className="filter-square-btn" onClick={onOpenFilters} aria-label="Filters">
          <SlidersIcon size={18} />
        </button>
      </header>

      <div className="search-row" style={{ marginBottom: 14 }}>
        <div className="search-box">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder="Search plumber, electrician, city..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="pills-scroller">
        {FILTER_TABS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="provider-card" style={{ textAlign: 'center', padding: 32, color: 'var(--text-secondary)' }}>
          Loading verified professionals...
        </div>
      ) : providers.length === 0 ? (
        <div className="provider-card" style={{ textAlign: 'center', padding: 32 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>No services matched your filter</div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Try switching to "All" or clearing your search query.
          </div>
          <button
            type="button"
            className="btn-primary-blue"
            style={{ padding: '0 20px' }}
            onClick={() => {
              onSelectCategory('All');
              onSearchChange('');
            }}
          >
            Show All Services
          </button>
        </div>
      ) : (
        <div className="cards-list catalog-grid">
          {providers.map((provider) => (
            <ProviderCard
              key={provider._id}
              provider={provider}
              onViewProfile={onViewProfile}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      )}
    </div>
  );
}
