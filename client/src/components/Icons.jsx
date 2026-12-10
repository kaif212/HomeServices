import React from 'react';

export function BellIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function SlidersIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="2" y1="14" x2="6" y2="14" />
      <line x1="10" y1="8" x2="14" y2="8" />
      <line x1="18" y1="16" x2="22" y2="16" />
    </svg>
  );
}

export function CalendarIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function EyeIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function StarIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function BackArrowIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

export function BookmarkIcon({ size = 18, filled = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? '#2E8AF6' : 'none'}
      stroke={filled ? '#2E8AF6' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function MapPinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function MessageIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="13" y2="13" />
    </svg>
  );
}

export function HomeIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3.172 3.293 10.64A1 1 0 0 0 4 12.4h1v7.6a1 1 0 0 0 1 1h4.2v-5.2h3.6V21H18a1 1 0 0 0 1-1v-7.6h1a1 1 0 0 0 .707-1.76L12 3.172z" />
    </svg>
  );
}

export function ServicesGridIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </svg>
  );
}

export function UserIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function CheckBadgeIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#16A34A">
      <circle cx="12" cy="12" r="10" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M8.5 12.3l2.3 2.3 4.8-5.1" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function SendIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export function CategoryIllustration({ category }) {
  switch (category) {
    case 'Plumber':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <rect x="7" y="18" width="22" height="7" rx="3.5" fill="#F59E0B" />
          <path d="M25 14a7 7 0 1 1 0 14h-4v-5h4a2 2 0 1 0 0-4h-4v-5h4z" fill="#3B82F6" />
          <circle cx="11" cy="21.5" r="2" fill="#FFFBEB" />
          <path d="M29 10c0 2.2-2.5 4.2-2.5 4.2S24 12.2 24 10a2.5 2.5 0 0 1 5 0z" fill="#38BDF8" />
        </svg>
      );
    case 'Electrician':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <path d="M12 18a8 8 0 0 1 16 0v3H12v-3z" fill="#EF4444" />
          <rect x="10" y="19" width="20" height="3.5" rx="1.75" fill="#DC2626" />
          <circle cx="20" cy="25.5" r="5.5" fill="#FDE68A" />
          <path d="M21 7l-4 7h4l-2 6 6-8h-4l2-5z" fill="#FACC15" stroke="#EA580C" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'Carpenter':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <path d="M11 16a9 9 0 0 1 18 0H11z" fill="#F59E0B" />
          <rect x="10" y="15" width="20" height="3" rx="1.5" fill="#D97706" />
          <circle cx="20" cy="23" r="5.5" fill="#FED7AA" />
          <rect x="13" y="28" width="14" height="6" rx="2" fill="#2563EB" />
          <path d="M8 29l9-9 2.5 2.5-9 9H8v-2.5z" fill="#94A3B8" />
        </svg>
      );
    case 'Painter':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <rect x="10" y="8" width="18" height="8" rx="3" fill="#3B82F6" />
          <path d="M28 12h4v7l-9 3v4" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20.5" y="26" width="5" height="9" rx="2" fill="#F59E0B" />
          <path d="M12 16h12v3a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-3z" fill="#93C5FD" opacity="0.65" />
        </svg>
      );
    case 'Mason':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <rect x="7" y="23" width="11" height="6" rx="1.5" fill="#EA580C" />
          <rect x="20" y="23" width="13" height="6" rx="1.5" fill="#DC2626" />
          <rect x="13" y="16" width="13" height="6" rx="1.5" fill="#F97316" />
          <path d="M16 9l9 5-4 3-7-5 2-3z" fill="#94A3B8" />
          <path d="M14 11l-4 3" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'Welder':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <rect x="12" y="10" width="16" height="19" rx="5" fill="#1E293B" />
          <rect x="15" y="15" width="10" height="6" rx="2" fill="#38BDF8" />
          <circle cx="29" cy="27" r="2" fill="#FACC15" />
          <circle cx="32" cy="23" r="1.4" fill="#FB923C" />
          <circle cx="27" cy="31" r="1.3" fill="#FDE047" />
        </svg>
      );
    case 'Roofer':
      return (
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
          <path d="M6 22L20 10l14 12H6z" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="11" y="22" width="18" height="10" rx="1.5" fill="#E2E8F0" />
          <rect x="17" y="25" width="6" height="7" rx="1" fill="#3B82F6" />
        </svg>
      );
    default:
      return (
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
          <rect x="8" y="8" width="10" height="10" rx="3" fill="#3B82F6" />
          <rect x="22" y="8" width="10" height="10" rx="3" fill="#60A5FA" />
          <rect x="8" y="22" width="10" height="10" rx="3" fill="#60A5FA" />
          <rect x="22" y="22" width="10" height="10" rx="3" fill="#2563EB" />
        </svg>
      );
  }
}
