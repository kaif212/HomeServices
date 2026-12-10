import React from 'react';
import { CloseIcon } from './Icons';

export default function NotificationsModal({ notifications = [], onMarkRead, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Notifications</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {notifications.some((n) => !n.read) && (
              <button type="button" className="demo-chip" onClick={onMarkRead}>
                Mark all read
              </button>
            )}
            <button type="button" className="circle-back-btn" onClick={onClose}>
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        {notifications.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>No notifications yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {notifications.map((item, idx) => (
              <div
                key={item._id || idx}
                style={{
                  padding: 13,
                  borderRadius: 14,
                  background: item.read ? '#f8fafc' : '#eff6ff',
                  border: `1px solid ${item.read ? '#e2e8f0' : '#bfdbfe'}`,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{item.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
