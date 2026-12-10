import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { CheckBadgeIcon, SendIcon } from '../components/Icons';

export default function MessagesPage({ providers, activeProviderId, onSelectProvider }) {
  const [threads, setThreads] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeProvider, setActiveProvider] = useState(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api
      .getThreads()
      .then((res) => setThreads(res.threads || []))
      .catch(() => {});
  }, []);

  const currentProviderId = activeProviderId || threads[0]?.provider?._id || providers[0]?._id || '';

  useEffect(() => {
    if (!currentProviderId) return;
    api
      .getMessages(currentProviderId)
      .then((res) => {
        setActiveProvider(res.provider);
        setMessages(res.messages || []);
      })
      .catch(() => {});
  }, [currentProviderId]);

  async function handleSend(e) {
    e.preventDefault();
    if (!text.trim() || !currentProviderId || sending) return;
    setSending(true);
    try {
      const res = await api.sendMessage(currentProviderId, text.trim());
      const next = [res.message];
      if (res.autoReply) next.push(res.autoReply);
      setMessages((prev) => [...prev, ...next]);
      setText('');
      const refreshed = await api.getThreads();
      setThreads(refreshed.threads || []);
    } finally {
      setSending(false);
    }
  }

  const sidebarList = providers.slice(0, 6);

  return (
    <div>
      <header className="subpage-header">
        <h1 className="subpage-title">Messages</h1>
      </header>

      <div className="chat-layout">
        {/* Provider Conversations List */}
        <div className="provider-card" style={{ padding: 12, height: 'fit-content' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, paddingLeft: 6 }}>
            Service Specialists
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {sidebarList.map((prov) => {
              const selected = String(prov._id) === String(currentProviderId);
              const thread = threads.find((t) => String(t.provider?._id) === String(prov._id));
              return (
                <button
                  key={prov._id}
                  type="button"
                  onClick={() => onSelectProvider(prov._id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 10px',
                    borderRadius: 14,
                    textAlign: 'left',
                    background: selected ? 'var(--blue-soft)' : 'transparent',
                    border: selected ? '1px solid #bfdbfe' : '1px solid transparent',
                  }}
                >
                  <div className="avatar-wrap" style={{ width: 42, height: 42 }}>
                    <img src={prov.avatar} alt={prov.name} style={{ width: 42, height: 42 }} />
                    {prov.verified && (
                      <span className="verified-dot">
                        <CheckBadgeIcon size={14} />
                      </span>
                    )}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{prov.name}</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {thread ? thread.lastMessage : `${prov.serviceTitle} • ${prov.city}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chat Thread */}
        <div className="chat-box">
          <div
            style={{
              padding: '13px 16px',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {activeProvider ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img
                  src={activeProvider.avatar}
                  alt={activeProvider.name}
                  style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{activeProvider.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {activeProvider.serviceTitle} • {activeProvider.city}
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 14, fontWeight: 700 }}>Select a specialist to chat</div>
            )}
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13.5, marginTop: 40 }}>
                Start a conversation with {activeProvider?.name || 'your service professional'}.
              </div>
            ) : (
              messages.map((m) => (
                <div key={m._id} className={`chat-bubble ${m.senderRole}`}>
                  {m.text}
                </div>
              ))
            )}
          </div>

          <form className="chat-input-bar" onSubmit={handleSend}>
            <input
              className="field-input"
              type="text"
              placeholder="Ask about availability, tools, or exact quote..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="btn-primary-blue" style={{ padding: '0 16px', height: 44 }} disabled={sending}>
              <SendIcon size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
