import React from 'react';
import { BellIcon, CalendarIcon, CategoryIllustration, SearchIcon, SlidersIcon } from '../components/Icons';
import ProviderCard from '../components/ProviderCard';

const HOME_CATEGORIES = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Welder', 'Roofer', 'More'];

export default function HomePage({
  user,
  providers,
  searchQuery,
  onSearchChange,
  onOpenFilters,
  onOpenNotifications,
  onSelectCategory,
  onViewAllServices,
  onViewProfile,
  onBookNow,
  onPromoBook,
}) {
  const unreadCount = (user?.notifications || []).filter((n) => !n.read).length;
  const popularProviders = providers.slice(0, 4);

  return (
    <div>
      {/* Top Greeting Header */}
      <header className="home-header">
        <div className="user-greeting">
          <img
            src={user?.avatar || '/images/avatar-user.jpg'}
            alt={user?.name || 'User'}
            className="user-avatar-sm"
          />
          <div>
            <div className="greeting-sub">Hello 👋</div>
            <div className="greeting-name">{user?.name || 'Guest'}</div>
          </div>
        </div>

        <button
          type="button"
          className="icon-pill-btn"
          onClick={onOpenNotifications}
          aria-label="Notifications"
        >
          <BellIcon size={20} />
          {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
        </button>
      </header>

      {/* Search + Filter */}
      <div className="search-row">
        <div className="search-box">
          <SearchIcon size={18} />
          <input
            type="text"
            placeholder="Search for any service..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onViewAllServices();
            }}
          />
        </div>
        <button
          type="button"
          className="filter-square-btn"
          onClick={onOpenFilters}
          aria-label="Filter services"
        >
          <SlidersIcon size={18} />
        </button>
      </div>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="promo-copy">
          <div className="promo-eyebrow">Save 25% Today!</div>
          <h2 className="promo-title">Exclusive discounts on home service</h2>
          <button type="button" className="btn-orange" onClick={onPromoBook}>
            <CalendarIcon size={15} />
            Book Now
          </button>
        </div>
        <div className="promo-art">
          <img src="/images/promo-handyman.jpg" alt="Friendly handyman mascot" />
        </div>
      </section>

      {/* Most Booked Services 4x2 Grid */}
      <section>
        <div className="section-head">
          <h2 className="section-title">Most Booked Services</h2>
          <button type="button" className="link-muted" onClick={onViewAllServices}>
            View all
          </button>
        </div>

        <div className="categories-grid">
          {HOME_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="category-tile"
              onClick={() => (cat === 'More' ? onViewAllServices() : onSelectCategory(cat))}
            >
              <div className="category-icon-box">
                <CategoryIllustration category={cat} />
              </div>
              <span className="category-label">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Near You */}
      <section>
        <div className="section-head">
          <h2 className="section-title">Popular Near You</h2>
          <button type="button" className="link-muted" onClick={onViewAllServices}>
            View all
          </button>
        </div>

        <div className="cards-list">
          {popularProviders.map((provider) => (
            <ProviderCard
              key={provider._id}
              provider={provider}
              onViewProfile={onViewProfile}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
