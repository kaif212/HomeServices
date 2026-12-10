import React, { useCallback, useEffect, useState } from 'react';
import { api, getToken, setToken } from './api/client';
import AuthScreen from './components/AuthScreen';
import BookingModal from './components/BookingModal';
import FilterModal from './components/FilterModal';
import NotificationsModal from './components/NotificationsModal';
import {
  CalendarIcon,
  HomeIcon,
  MessageIcon,
  ServicesGridIcon,
  UserIcon,
} from './components/Icons';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProviderProfilePage from './pages/ProviderProfilePage';
import BookingsPage from './pages/BookingsPage';
import MessagesPage from './pages/MessagesPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [tab, setTab] = useState('home'); // 'home' | 'services' | 'messages' | 'bookings' | 'profile'
  const [previousTab, setPreviousTab] = useState('home');
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [providers, setProviders] = useState([]);
  const [providersLoading, setProvidersLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ city: 'All', minRating: 0, sort: 'popular' });

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [activeChatProviderId, setActiveChatProviderId] = useState('');

  const [bookingTarget, setBookingTarget] = useState(null);
  const [bookingPromo, setBookingPromo] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3400);
  }, []);

  // Check existing JWT session on mount
  useEffect(() => {
    async function restoreSession() {
      const token = getToken();
      if (!token) {
        setAuthChecking(false);
        return;
      }
      try {
        const res = await api.me();
        setUser(res.user);
      } catch (_err) {
        setToken('');
      } finally {
        setAuthChecking(false);
      }
    }
    restoreSession();
  }, []);

  const loadProviders = useCallback(async () => {
    try {
      setProvidersLoading(true);
      const res = await api.getProviders({
        search: searchQuery,
        category: selectedCategory,
        city: filters.city,
        minRating: filters.minRating,
        sort: filters.sort,
      });
      setProviders(res.providers || []);
    } catch (_err) {
      // handled gracefully
    } finally {
      setProvidersLoading(false);
    }
  }, [searchQuery, selectedCategory, filters]);

  const loadBookings = useCallback(async () => {
    if (!user) return;
    try {
      setBookingsLoading(true);
      const res = await api.getBookings();
      setBookings(res.bookings || []);
    } catch (_err) {
      // handled gracefully
    } finally {
      setBookingsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadProviders();
    }
  }, [user, loadProviders]);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user, loadBookings]);

  function handleLogout() {
    setToken('');
    setUser(null);
    setSelectedProvider(null);
    setTab('home');
  }

  function handleOpenProfile(provider) {
    setPreviousTab(tab);
    setSelectedProvider(provider);
  }

  function handleSelectCategory(cat) {
    setSelectedCategory(cat);
    setSelectedProvider(null);
    setTab('services');
  }

  function handleViewAllServices() {
    setSelectedCategory('All');
    setSelectedProvider(null);
    setTab('services');
  }

  async function handleToggleBookmark(providerId) {
    try {
      const res = await api.toggleBookmark(providerId);
      setUser((prev) => ({ ...prev, bookmarks: res.bookmarks }));
      showToast(res.bookmarked ? 'Saved to bookmarks!' : 'Removed from bookmarks.');
    } catch (_err) {
      // ignore
    }
  }

  async function handleMarkNotificationsRead() {
    try {
      const res = await api.markNotificationsRead();
      setUser((prev) => ({ ...prev, notifications: res.notifications }));
    } catch (_err) {
      // ignore
    }
  }

  function handleStartBooking(provider, promo = '') {
    setBookingPromo(promo);
    setBookingTarget(provider);
  }

  function handleBookingSuccess(data) {
    setBookingTarget(null);
    setBookingPromo('');
    if (data.notifications) {
      setUser((prev) => ({ ...prev, notifications: data.notifications }));
    }
    loadBookings();
    setSelectedProvider(null);
    setTab('bookings');
    showToast('Booking confirmed! View details in My Bookings.');
  }

  if (authChecking) {
    return (
      <div className="auth-page">
        <div className="provider-card" style={{ padding: 28, fontWeight: 700 }}>
          Loading HomeServe India...
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen onAuthenticated={(u) => setUser(u)} />;
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon size={20} /> },
    { id: 'services', label: 'Services', icon: <ServicesGridIcon size={20} /> },
    { id: 'messages', label: 'Messages', icon: <MessageIcon size={20} /> },
    { id: 'bookings', label: 'Bookings', icon: <CalendarIcon size={20} /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon size={20} /> },
  ];

  const mobileNavItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon size={20} /> },
    { id: 'messages', label: 'Messages', icon: <MessageIcon size={20} /> },
    { id: 'bookings', label: 'Bookings', icon: <CalendarIcon size={20} /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon size={20} /> },
  ];

  return (
    <div className="app-shell">
      {/* Desktop Sidebar Navigation */}
      <aside className="desktop-nav">
        <div>
          <div className="desktop-brand">
            <div className="auth-logo-mark" style={{ width: 40, height: 40 }}>
              <HomeIcon size={20} />
            </div>
            <div>
              <div style={{ fontSize: 16.5, fontWeight: 800 }}>HomeServe</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>India Edition</div>
            </div>
          </div>

          <nav className="desktop-nav-links">
            {navItems.map((item) => {
              const isActive = !selectedProvider && tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`desktop-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedProvider(null);
                    setTab(item.id);
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div
          style={{
            background: '#f5f8fd',
            borderRadius: 16,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <img
            src={user.avatar || '/images/avatar-user.jpg'}
            alt={user.name}
            style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>{user.city}</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {toast && (
          <div className="success-banner" style={{ position: 'sticky', top: 12, zIndex: 35 }}>
            {toast}
          </div>
        )}

        {selectedProvider ? (
          <ProviderProfilePage
            providerId={selectedProvider._id}
            initialProvider={selectedProvider}
            user={user}
            onBack={() => setSelectedProvider(null)}
            onToggleBookmark={handleToggleBookmark}
            onBookNow={(prov) => handleStartBooking(prov)}
            onMessageProvider={(prov) => {
              setActiveChatProviderId(prov._id);
              setSelectedProvider(null);
              setTab('messages');
            }}
          />
        ) : tab === 'home' ? (
          <HomePage
            user={user}
            providers={providers}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenFilters={() => setShowFilters(true)}
            onOpenNotifications={() => setShowNotifications(true)}
            onSelectCategory={handleSelectCategory}
            onViewAllServices={handleViewAllServices}
            onViewProfile={handleOpenProfile}
            onBookNow={(prov) => handleStartBooking(prov)}
            onPromoBook={() => {
              if (providers[0]) {
                handleStartBooking(providers[0], 'SAVE25');
              } else {
                handleViewAllServices();
              }
            }}
          />
        ) : tab === 'services' ? (
          <ServicesPage
            providers={providers}
            loading={providersLoading}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={setSelectedCategory}
            onOpenFilters={() => setShowFilters(true)}
            onBack={() => setTab('home')}
            onViewProfile={handleOpenProfile}
            onBookNow={(prov) => handleStartBooking(prov)}
          />
        ) : tab === 'bookings' ? (
          <BookingsPage
            bookings={bookings}
            loading={bookingsLoading}
            user={user}
            onRefresh={() => {
              loadBookings();
              loadProviders();
            }}
            onOpenServices={handleViewAllServices}
          />
        ) : tab === 'messages' ? (
          <MessagesPage
            providers={providers}
            activeProviderId={activeChatProviderId}
            onSelectProvider={setActiveChatProviderId}
          />
        ) : (
          <ProfilePage
            user={user}
            providers={providers}
            onUserUpdated={(u) => setUser(u)}
            onProviderCreated={(newProv) => {
              setProviders((prev) => [newProv, ...prev]);
              showToast('Service published to catalog!');
            }}
            onViewProfile={handleOpenProfile}
            onBookNow={(prov) => handleStartBooking(prov)}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Mobile Floating Glassmorphic Bottom Nav (matches mockup exactly) */}
      {!selectedProvider && (
        <div className="mobile-bottom-nav-wrap">
          <nav className="mobile-bottom-nav" aria-label="Bottom Navigation">
            {mobileNavItems.map((item) => {
              const active = tab === item.id || (tab === 'services' && item.id === 'home');
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-orb-btn ${active ? 'active' : ''}`}
                  aria-label={item.label}
                  onClick={() => {
                    setSelectedProvider(null);
                    setTab(item.id);
                  }}
                >
                  {item.icon}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Modals */}
      {bookingTarget && (
        <BookingModal
          provider={bookingTarget}
          user={user}
          defaultPromo={bookingPromo}
          onClose={() => {
            setBookingTarget(null);
            setBookingPromo('');
          }}
          onSuccess={handleBookingSuccess}
        />
      )}

      {showFilters && (
        <FilterModal
          filters={filters}
          onApply={(next) => {
            setFilters(next);
            if (tab === 'home') setTab('services');
          }}
          onClose={() => setShowFilters(false)}
        />
      )}

      {showNotifications && (
        <NotificationsModal
          notifications={user.notifications || []}
          onMarkRead={handleMarkNotificationsRead}
          onClose={() => setShowNotifications(false)}
        />
      )}
    </div>
  );
}
