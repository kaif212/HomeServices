import React, { useState } from 'react';
import { api } from '../api/client';
import ProviderCard from '../components/ProviderCard';

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Pune', 'Hyderabad', 'Jaipur', 'Chennai', 'Kolkata'];
const CATEGORIES = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Welder', 'Roofer', 'Cleaner'];

export default function ProfilePage({
  user,
  providers,
  onUserUpdated,
  onProviderCreated,
  onViewProfile,
  onBookNow,
  onLogout,
}) {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Bengaluru');
  const [address, setAddress] = useState(user?.address || '');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  // Provider listing creation form
  const [serviceTitle, setServiceTitle] = useState('');
  const [category, setCategory] = useState('Plumber');
  const [price, setPrice] = useState('499');
  const [about, setAbout] = useState('');
  const [listingMsg, setListingMsg] = useState('');

  const bookmarkedProviders = providers.filter((p) =>
    (user?.bookmarks || []).some((id) => String(id) === String(p._id))
  );

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      const res = await api.updateProfile({ name, phone, city, address });
      onUserUpdated(res.user);
      setSavedMsg('Profile updated!');
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateListing(e) {
    e.preventDefault();
    setListingMsg('');
    const res = await api.createProviderListing({
      serviceTitle,
      category,
      city,
      price: Number(price),
      about,
    });
    setServiceTitle('');
    setAbout('');
    setListingMsg('New service listing published!');
    onProviderCreated(res.provider);
  }

  return (
    <div>
      <header className="subpage-header">
        <h1 className="subpage-title">My Profile</h1>
        <button type="button" className="btn-outline" style={{ padding: '0 16px' }} onClick={onLogout}>
          Logout
        </button>
      </header>

      <div className="cards-list" style={{ marginBottom: 22 }}>
        <div className="provider-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <img
              src={user?.avatar || '/images/avatar-user.jpg'}
              alt={user?.name}
              style={{ width: 62, height: 62, borderRadius: '50%', objectFit: 'cover', border: '2px solid #dbeafe' }}
            />
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>{user?.name}</h2>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{user?.email}</div>
              <span className="category-badge-orange" style={{ display: 'inline-block', marginTop: 6, textTransform: 'capitalize' }}>
                {user?.role} Account
              </span>
            </div>
          </div>

          {savedMsg && <div className="success-banner">{savedMsg}</div>}

          <form className="form-grid" onSubmit={handleSaveProfile}>
            <div>
              <label className="field-label">Full Name</label>
              <input className="field-input" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label className="field-label">Phone</label>
                <input className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div>
                <label className="field-label">City</label>
                <select className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="field-label">Default Home Address</label>
              <input className="field-input" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary-blue" disabled={saving} style={{ height: 42 }}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {user?.role === 'provider' && (
          <div className="provider-card">
            <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 800 }}>Publish a New Service</h2>
            {listingMsg && <div className="success-banner">{listingMsg}</div>}
            <form className="form-grid" onSubmit={handleCreateListing}>
              <div>
                <label className="field-label">Service Title</label>
                <input
                  className="field-input"
                  placeholder="e.g. Bathroom Pipe & Tap Repair"
                  value={serviceTitle}
                  onChange={(e) => setServiceTitle(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label className="field-label">Category</label>
                  <select className="field-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">Price (₹)</label>
                  <input
                    className="field-input"
                    type="number"
                    min="99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="field-label">About Your Service</label>
                <textarea
                  className="field-textarea"
                  placeholder="Describe your experience and tools..."
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-orange" style={{ height: 42, justifyContent: 'center' }}>
                Publish Service
              </button>
            </form>
          </div>
        )}
      </div>

      <section>
        <div className="section-head">
          <h2 className="section-title">Saved Professionals ({bookmarkedProviders.length})</h2>
        </div>

        {bookmarkedProviders.length === 0 ? (
          <div className="provider-card" style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>
            Bookmark any technician from their profile to quickly rebook them here.
          </div>
        ) : (
          <div className="cards-list">
            {bookmarkedProviders.map((prov) => (
              <ProviderCard
                key={prov._id}
                provider={prov}
                onViewProfile={onViewProfile}
                onBookNow={onBookNow}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
