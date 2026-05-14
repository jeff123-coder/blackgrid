import React, { useState } from 'react';

const allDevices = [
  { name: 'LAPTOP-JD001', user: 'James Davidson', email: 'james.davidson@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'Windows', model: 'Dell XPS 15', lastSync: '14 min ago', issues: 0 },
  { name: 'LAPTOP-SR002', user: 'Sarah Reynolds', email: 'sarah.reynolds@acmecorp.com', status: 'Warning', compliance: 'Non-Compliant', os: 'Windows', model: 'HP EliteBook 840', lastSync: '9 days ago', issues: 3 },
  { name: 'IPHONE-MT003', user: 'Marcus Thompson', email: 'marcus.t@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'iOS', model: 'iPhone 15 Pro', lastSync: '1h ago', issues: 0 },
  { name: 'MACBOOK-AC004', user: 'Aisha Chen', email: 'aisha.chen@acmecorp.com', status: 'Warning', compliance: 'Pending', os: 'macOS', model: 'MacBook Pro 16"', lastSync: '4 days ago', issues: 1 },
  { name: 'LAPTOP-RP005', user: 'Robert Park', email: 'robert.park@acmecorp.com', status: 'Critical', compliance: 'Non-Compliant', os: 'Windows', model: 'Lenovo ThinkPad X1', lastSync: '14 days ago', issues: 4 },
  { name: 'TABLET-LK006', user: 'Linda Kim', email: 'linda.kim@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'Android', model: 'Samsung Galaxy Tab S9', lastSync: '3h ago', issues: 0 },
  { name: 'LAPTOP-OM007', user: 'Omar Malik', email: 'omar.malik@acmecorp.com', status: 'Offline', compliance: 'Compliant', os: 'Windows', model: 'Microsoft Surface Pro 9', lastSync: '6 days ago', issues: 1 },
  { name: 'IPHONE-EW008', user: 'Emily Wong', email: 'emily.wong@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'iOS', model: 'iPhone 14', lastSync: '5 min ago', issues: 0 },
];

const statusColor = (s) => s === 'Healthy' ? '#10b981' : s === 'Warning' ? '#f59e0b' : s === 'Critical' ? '#ef4444' : '#64748b';
const statusBg = (s) => s === 'Healthy' ? 'rgba(16,185,129,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : s === 'Critical' ? 'rgba(239,68,68,0.1)' : 'rgba(100,116,139,0.1)';
const compColor = (c) => c === 'Compliant' ? '#10b981' : c === 'Non-Compliant' ? '#ef4444' : '#f59e0b';
const osColors = { Windows: '#0ea5e9', macOS: '#a8a29e', iOS: '#a78bfa', Android: '#4ade80' };

const quickSearches = [
  { label: 'Non-compliant devices', query: 'non-compliant', icon: '⚠️' },
  { label: 'Critical issues', query: 'critical', icon: '🚨' },
  { label: 'Offline devices', query: 'offline', icon: '📴' },
  { label: 'Windows devices', query: 'Windows', icon: '⊞' },
  { label: 'iOS devices', query: 'iOS', icon: '' },
  { label: 'Not synced recently', query: 'days ago', icon: '🔄' },
];

export default function SearchPage({ onNavigate }) {
  const [query, setQuery] = useState('');
  const [filterOS, setFilterOS] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [focused, setFocused] = useState(false);

  const results = query.length >= 1
    ? allDevices.filter(d => {
        const q = query.toLowerCase();
        const matchSearch = d.name.toLowerCase().includes(q) || d.user.toLowerCase().includes(q) || d.email.toLowerCase().includes(q) || d.model.toLowerCase().includes(q) || d.status.toLowerCase().includes(q) || d.compliance.toLowerCase().includes(q) || d.os.toLowerCase().includes(q) || d.lastSync.toLowerCase().includes(q);
        const matchOS = filterOS === 'All' || d.os === filterOS;
        const matchStatus = filterStatus === 'All' || d.status === filterStatus;
        return matchSearch && matchOS && matchStatus;
      })
    : [];

  return (
    <div style={{ padding: '28px 32px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.04em', marginBottom: '8px' }}>
          Search
        </h1>
        <p style={{ fontSize: '14px', color: '#475569' }}>
          Find devices, users, or compliance issues instantly
        </p>
      </div>

      {/* Main search */}
      <div style={{
        position: 'relative',
        marginBottom: '20px',
        transition: 'all 0.2s ease',
      }}>
        <div style={{
          position: 'absolute',
          left: '18px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: focused ? '#3b82f6' : '#475569',
          transition: 'color 0.2s',
          zIndex: 1,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <input
          className="input-field"
          placeholder="Search devices, users, emails, compliance status..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            paddingLeft: '50px',
            paddingRight: query ? '44px' : '18px',
            height: '54px',
            fontSize: '15px',
            borderRadius: '14px',
            border: focused ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255,255,255,0.08)',
            boxShadow: focused ? '0 0 0 4px rgba(59, 130, 246, 0.12), 0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(0,0,0,0.3)',
          }}
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            style={{
              position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%',
              width: '24px', height: '24px', cursor: 'pointer', color: '#64748b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px',
            }}
          >×</button>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '12px', color: '#334155', fontWeight: '600' }}>Filter:</span>
        {['All', 'Windows', 'macOS', 'iOS', 'Android'].map(os => (
          <button key={os} onClick={() => setFilterOS(os)} style={{
            padding: '5px 13px', borderRadius: '20px', border: '1px solid',
            borderColor: filterOS === os ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.07)',
            background: filterOS === os ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.03)',
            color: filterOS === os ? '#60a5fa' : '#475569',
            fontSize: '12px', fontWeight: '500', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif', transition: 'all 0.15s',
          }}>
            {os}
          </button>
        ))}
        <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.07)' }}/>
        {['All', 'Healthy', 'Warning', 'Critical', 'Offline'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{
            padding: '5px 13px', borderRadius: '20px', border: '1px solid',
            borderColor: filterStatus === s ? `${statusColor(s)}50` : 'rgba(255,255,255,0.07)',
            background: filterStatus === s ? `${statusBg(s)}` : 'rgba(255,255,255,0.03)',
            color: filterStatus === s ? statusColor(s) : '#475569',
            fontSize: '12px', fontWeight: '500', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif', transition: 'all 0.15s',
          }}>
            {s}
          </button>
        ))}
      </div>

      {/* Quick searches (when no query) */}
      {!query && (
        <div>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#334155', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Quick Searches
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
            {quickSearches.map((qs, i) => (
              <button key={i} onClick={() => setQuery(qs.query)} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '9px 14px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                color: '#64748b', fontSize: '13px', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#94a3b8'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#64748b'; }}
              >
                <span>{qs.icon}</span>
                {qs.label}
              </button>
            ))}
          </div>

          {/* Stats overview */}
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#334155', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Fleet Overview
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {[
              { label: 'Total Devices', value: 8, color: '#3b82f6', icon: '💻' },
              { label: 'Healthy', value: 5, color: '#10b981', icon: '✅' },
              { label: 'Issues', value: 3, color: '#ef4444', icon: '⚠️' },
              { label: 'Offline', value: 1, color: '#64748b', icon: '📴' },
            ].map((stat, i) => (
              <div key={i} className="glass-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '20px', marginBottom: '6px' }}>{stat.icon}</div>
                <div style={{ fontSize: '24px', fontWeight: '800', color: stat.color, letterSpacing: '-0.03em' }}>{stat.value}</div>
                <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '3px', fontWeight: '500' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {query && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ fontSize: '12px', color: '#475569', fontWeight: '500' }}>
              {results.length > 0 ? (
                <><span style={{ color: '#94a3b8', fontWeight: '700' }}>{results.length}</span> result{results.length !== 1 ? 's' : ''} for "<span style={{ color: '#60a5fa' }}>{query}</span>"</>
              ) : (
                <>No results for "<span style={{ color: '#60a5fa' }}>{query}</span>"</>
              )}
            </div>
          </div>

          {results.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {results.map((device, i) => (
                <div
                  key={i}
                  className="glass-card"
                  onClick={() => onNavigate('device-details', device)}
                  style={{
                    padding: '16px 18px', cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '15px',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(3px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                >
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '11px', flexShrink: 0,
                    background: `${osColors[device.os] || '#3b82f6'}15`,
                    border: `1px solid ${osColors[device.os] || '#3b82f6'}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px',
                  }}>
                    {device.os === 'Windows' ? '⊞' : device.os === 'macOS' || device.os === 'iOS' ? '' : device.os === 'Android' ? '📱' : '🖥'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', fontFamily: 'monospace' }}>{device.name}</span>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '2px 8px', borderRadius: '12px', fontSize: '10.5px', fontWeight: '600',
                        background: statusBg(device.status), color: statusColor(device.status),
                      }}>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: statusColor(device.status) }}/>
                        {device.status}
                      </span>
                      <span style={{
                        padding: '2px 8px', borderRadius: '12px', fontSize: '10.5px', fontWeight: '600',
                        color: compColor(device.compliance),
                        background: device.compliance === 'Compliant' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                      }}>
                        {device.compliance}
                      </span>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                      {device.user} · {device.email} · {device.model}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: device.lastSync.includes('day') ? '#f59e0b' : '#475569' }}>
                      Synced {device.lastSync}
                    </div>
                    {device.issues > 0 && (
                      <div style={{ fontSize: '11px', color: '#ef4444', fontWeight: '600', marginTop: '3px' }}>
                        {device.issues} issue{device.issues > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                  <svg style={{ color: '#334155', flexShrink: 0 }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '40px', marginBottom: '14px' }}>🔍</div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#64748b', marginBottom: '6px' }}>No results found</div>
              <div style={{ fontSize: '13px', color: '#334155' }}>Try searching by device name, user name, email, or OS</div>
              <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {quickSearches.slice(0, 3).map((qs, i) => (
                  <button key={i} onClick={() => setQuery(qs.query)} style={{
                    padding: '7px 13px', borderRadius: '8px',
                    background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                    color: '#60a5fa', fontSize: '12px', cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                  }}>{qs.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
