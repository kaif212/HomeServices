import React, { useState } from 'react';
import { api, setToken } from '../api/client';
import { HomeIcon } from './Icons';

const INDIAN_CITIES = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Pune', 'Hyderabad', 'Jaipur', 'Chennai', 'Kolkata'];
const CATEGORIES = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Welder', 'Roofer', 'Cleaner'];

export default function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [city, setCity] = useState('Bengaluru');
  const [phone, setPhone] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');
  const [category, setCategory] = useState('Plumber');
  const [price, setPrice] = useState('499');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data =
        mode === 'login'
          ? await api.login({ email, password })
          : await api.register({
              name,
              email,
              password,
              role,
              city,
              phone,
              ...(role === 'provider' ? { serviceTitle, category, price: Number(price) || 499 } : {}),
            });

      setToken(data.token);
      onAuthenticated(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(type) {
    setMode('login');
    setError('');
    if (type === 'customer') {
      setEmail('aarav@homeserve.in');
      setPassword('password123');
    } else {
      setEmail('rajesh@homeserve.in');
      setPassword('password123');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo-mark">
            <HomeIcon size={22} />
          </div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800 }}>HomeServe India</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Verified Plumbers, Electricians & Home Experts
            </div>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            Create Account
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form className="form-grid" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <div>
                <label className="field-label">Full Name</label>
                <input
                  className="field-input"
                  type="text"
                  placeholder="e.g. Aarav Mehta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label className="field-label">Account Type</label>
                  <select className="field-input" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="customer">Customer</option>
                    <option value="provider">Service Provider</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">City</label>
                  <select className="field-input" value={city} onChange={(e) => setCity(e.target.value)}>
                    {INDIAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label">Phone Number</label>
                <input
                  className="field-input"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {role === 'provider' && (
                <div
                  style={{
                    background: '#f8fbff',
                    border: '1px solid #dbeafe',
                    borderRadius: 14,
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div>
                    <label className="field-label">Service Title</label>
                    <input
                      className="field-input"
                      type="text"
                      placeholder="e.g. Express Plumbing & Tap Repair"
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
                      <label className="field-label">Base Rate (₹)</label>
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
                </div>
              )}
            </>
          )}

          <div>
            <label className="field-label">Email Address</label>
            <input
              className="field-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="field-label">Password</label>
            <input
              className="field-input"
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <button className="btn-primary-blue" type="submit" disabled={loading} style={{ height: 46, marginTop: 4 }}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="demo-fills">
          <button type="button" className="demo-chip" onClick={() => fillDemo('customer')}>
            Fill Demo Customer
          </button>
          <button type="button" className="demo-chip" onClick={() => fillDemo('provider')}>
            Fill Demo Provider
          </button>
        </div>
      </div>
    </div>
  );
}
