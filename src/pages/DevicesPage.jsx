import React, { useState, useEffect } from 'react';

const allDevices = [
  { id: 1, name: 'LAPTOP-JD001', user: 'James Davidson', email: 'james.davidson@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'Windows', osVersion: 'Windows 11 22H2', model: 'Dell XPS 15', lastSync: '14 min ago', battery: 87, storageFree: 120, storageTotal: 512, encryption: 'Encrypted', issues: [] },
  { id: 2, name: 'LAPTOP-SR002', user: 'Sarah Reynolds', email: 'sarah.reynolds@acmecorp.com', status: 'Warning', compliance: 'Non-Compliant', os: 'Windows', osVersion: 'Windows 10 21H2', model: 'HP EliteBook 840', lastSync: '9 days ago', battery: 45, storageFree: 8, storageTotal: 256, encryption: 'Not Encrypted', issues: ['Encryption disabled', 'Low disk space', 'Windows update pending'] },
  { id: 3, name: 'IPHONE-MT003', user: 'Marcus Thompson', email: 'marcus.t@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'iOS', osVersion: 'iOS 17.4', model: 'iPhone 15 Pro', lastSync: '1h ago', battery: 72, storageFree: 45, storageTotal: 256, encryption: 'Encrypted', issues: [] },
  { id: 4, name: 'MACBOOK-AC004', user: 'Aisha Chen', email: 'aisha.chen@acmecorp.com', status: 'Warning', compliance: 'Pending', os: 'macOS', osVersion: 'macOS 14.3 Sonoma', model: 'MacBook Pro 16"', lastSync: '4 days ago', battery: 91, storageFree: 220, storageTotal: 1024, encryption: 'Encrypted', issues: ['Compliance policy pending review'] },
  { id: 5, name: 'LAPTOP-RP005', user: 'Robert Park', email: 'robert.park@acmecorp.com', status: 'Critical', compliance: 'Non-Compliant', os: 'Windows', osVersion: 'Windows 10 20H2', model: 'Lenovo ThinkPad X1', lastSync: '14 days ago', battery: 15, storageFree: 2, storageTotal: 256, encryption: 'Not Encrypted', issues: ['Not synced in 14 days', 'Encryption disabled', 'Critical OS update missing', 'Very low disk space'] },
  { id: 6, name: 'TABLET-LK006', user: 'Linda Kim', email: 'linda.kim@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'Android', osVersion: 'Android 14', model: 'Samsung Galaxy Tab S9', lastSync: '3h ago', battery: 63, storageFree: 88, storageTotal: 256, encryption: 'Encrypted', issues: [] },
  { id: 7, name: 'LAPTOP-OM007', user: 'Omar Malik', email: 'omar.malik@acmecorp.com', status: 'Offline', compliance: 'Compliant', os: 'Windows', osVersion: 'Windows 11 23H2', model: 'Microsoft Surface Pro 9', lastSync: '6 days ago', battery: 0, storageFree: 180, storageTotal: 512, encryption: 'Encrypted', issues: ['Device offline for 6 days'] },
  { id: 8, name: 'IPHONE-EW008', user: 'Emily Wong', email: 'emily.wong@acmecorp.com', status: 'Healthy', compliance: 'Compliant', os: 'iOS', osVersion: 'iOS 17.4', model: 'iPhone 14', lastSync: '5 min ago', battery: 94, storageFree: 32, storageTotal: 128, encryption: 'Encrypted', issues: [] },
];

const statusColor = (s) => s === 'Healthy' ? '#10b981' : s === 'Warning' ? '#f59e0b' : s === 'Critical' ? '#ef4444' : '#64748b';
const statusBg = (s) => s === 'Healthy' ? 'rgba(16,185,129,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : s === 'Critical' ? 'rgba(239,68,68,0.1)' : 'rgba(100,116,139,0.1)';
const compColor = (c) => c === 'Compliant' ? '#10b981' : c === 'Non-Compliant' ? '#ef4444' : '#f59e0b';
const compBg = (c) => c === 'Compliant' ? 'rgba(16,185,129,0.1)' : c === 'Non-Compliant' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)';

const osColors = {
  Windows: '#0ea5e9',
  macOS: '#a8a29e',
  iOS: '#a78bfa',
  Android: '#4ade80',
  Linux: '#fb923c',
};

export default function DevicesPage({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [filterOS, setFilterOS] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCompliance, setFilterCompliance] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [view, setView] = useState('table'); // table | grid

  const filtered = allDevices
    .filter(d =>
      (search === '' || d.name.toLowerCase().includes(search.toLowerCase()) || d.user.toLowerCase().includes(search.toLowerCase()) || d.email.toLowerCase().includes(search.toLowerCase())) &&
      (filterOS === 'All' || d.os === filterOS) &&
      (filterStatus === 'All' || d.status === filterStatus) &&
      (filterCompliance === 'All' || d.compliance === filterCompliance)
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'user') return a.user.localeCompare(b.user);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return 0;
    });

  return (
    <div style={{ padding: '28px 32px', maxWidth: '1400px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em' }}>
            Devices
          </h1>
          <p style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>
            {allDevices.length} devices enrolled in your organization
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {/* View toggle */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '9px', padding: '3px' }}>
            {[['table', <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>], ['grid', <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>]].map(([v, icon]) => (
              <button key={v} onClick={() => setView(v)} style={{
                padding: '6px 10px', borderRadius: '7px', border: 'none', cursor: 'pointer',
                background: view === v ? 'rgba(255,255,255,0.1)' : 'none',
                color: view === v ? '#e2e8f0' : '#475569',
                display: 'flex', alignItems: 'center', transition: 'all 0.2s',
              }}>
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters bar */}
      <div className="glass-card" style={{ padding: '14px 18px', marginBottom: '18px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <svg style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            className="input-field"
            placeholder="Search devices, users, emails..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '34px', height: '36px', borderRadius: '8px' }}
          />
        </div>
        {[
          { label: 'OS', value: filterOS, set: setFilterOS, opts: ['All', 'Windows', 'macOS', 'iOS', 'Android'] },
          { label: 'Status', value: filterStatus, set: setFilterStatus, opts: ['All', 'Healthy', 'Warning', 'Critical', 'Offline'] },
          { label: 'Compliance', value: filterCompliance, set: setFilterCompliance, opts: ['All', 'Compliant', 'Non-Compliant', 'Pending'] },
          { label: 'Sort', value: sortBy, set: setSortBy, opts: ['name', 'user', 'status'], labels: ['Name', 'User', 'Status'] },
        ].map(({ label, value, set, opts, labels }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '11.5px', color: '#475569', fontWeight: '600' }}>{label}</span>
            <select
              value={value}
              onChange={(e) => set(e.target.value)}
              className="input-field"
              style={{ height: '36px', padding: '0 10px', width: 'auto', borderRadius: '8px', fontSize: '12.5px' }}
            >
              {opts.map((o, i) => (
                <option key={o} value={o}>{labels ? labels[i] : o}</option>
              ))}
            </select>
          </div>
        ))}
        <div style={{ fontSize: '12px', color: '#334155', marginLeft: 'auto', flexShrink: 0 }}>
          {filtered.length} of {allDevices.length} devices
        </div>
      </div>

      {/* Device list */}
      {view === 'table' ? (
        <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Device Name', 'Assigned User', 'Status', 'Compliance', 'Platform', 'Last Sync', 'Issues', ''].map(h => (
                  <th key={h} style={{ padding: '14px 18px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#334155', letterSpacing: '0.06em', textTransform: 'uppercase', background: 'rgba(255,255,255,0.02)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((device, i) => (
                <tr
                  key={device.id}
                  onClick={() => onNavigate('device-details', device)}
                  style={{ cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.15s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                        background: `${osColors[device.os]}15`,
                        border: `1px solid ${osColors[device.os]}25`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: osColors[device.os], fontSize: '14px',
                      }}>
                        {device.os === 'Windows' ? '⊞' : device.os === 'macOS' || device.os === 'iOS' ? '' : device.os === 'Android' ? '📱' : '🖥'}
                      </div>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '700', color: '#e2e8f0', fontFamily: 'monospace' }}>{device.name}</div>
                        <div style={{ fontSize: '11px', color: '#334155', marginTop: '1px' }}>{device.model}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '500' }}>{device.user}</div>
                    <div style={{ fontSize: '11px', color: '#334155', marginTop: '1px' }}>{device.email}</div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                      padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                      background: statusBg(device.status), color: statusColor(device.status),
                    }}>
                      <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor(device.status), boxShadow: `0 0 4px ${statusColor(device.status)}` }}/>
                      {device.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                      padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                      background: compBg(device.compliance), color: compColor(device.compliance),
                    }}>
                      {device.compliance}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontSize: '13px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ color: osColors[device.os] }}>●</span>
                      {device.os}
                    </div>
                    <div style={{ fontSize: '11px', color: '#334155', marginTop: '1px' }}>{device.osVersion}</div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontSize: '13px', color: device.lastSync.includes('day') ? '#f59e0b' : '#64748b' }}>
                      {device.lastSync}
                    </div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    {device.issues.length > 0 ? (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                        padding: '3px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600',
                        background: 'rgba(239,68,68,0.1)', color: '#ef4444',
                      }}>
                        ⚠ {device.issues.length} issue{device.issues.length > 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span style={{ fontSize: '12px', color: '#334155' }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <button style={{
                      background: 'none', border: '1px solid rgba(255,255,255,0.07)',
                      color: '#475569', fontSize: '11.5px', padding: '5px 10px',
                      borderRadius: '7px', cursor: 'pointer', transition: 'all 0.2s',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                    onClick={(e) => { e.stopPropagation(); onNavigate('device-details', device); }}
                    >
                      Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔍</div>
              <div style={{ fontSize: '14px', color: '#475569', fontWeight: '500' }}>No devices match your filters</div>
              <div style={{ fontSize: '12px', color: '#334155', marginTop: '4px' }}>Try adjusting your search or filter criteria</div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
          {filtered.map((device) => (
            <div
              key={device.id}
              className="glass-card"
              onClick={() => onNavigate('device-details', device)}
              style={{ padding: '20px', cursor: 'pointer', transition: 'all 0.25s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{
                  width: '38px', height: '38px', borderRadius: '10px',
                  background: `${osColors[device.os]}15`, border: `1px solid ${osColors[device.os]}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  {device.os === 'Windows' ? '⊞' : device.os === 'macOS' || device.os === 'iOS' ? '' : device.os === 'Android' ? '📱' : '🖥'}
                </div>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  padding: '3px 8px', borderRadius: '20px', fontSize: '10.5px', fontWeight: '600',
                  background: statusBg(device.status), color: statusColor(device.status),
                }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: statusColor(device.status) }}/>
                  {device.status}
                </span>
              </div>
              <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#e2e8f0', fontFamily: 'monospace', marginBottom: '4px' }}>{device.name}</div>
              <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '12px' }}>{device.model}</div>
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '12px' }}/>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700', color: 'white', flexShrink: 0 }}>
                  {device.user.charAt(0)}
                </div>
                <div style={{ fontSize: '12.5px', color: '#94a3b8', fontWeight: '500' }}>{device.user}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '3px 8px', borderRadius: '12px', fontSize: '10.5px', fontWeight: '600',
                  background: compBg(device.compliance), color: compColor(device.compliance),
                }}>{device.compliance}</span>
                <span style={{ fontSize: '11px', color: '#334155' }}>Synced {device.lastSync}</span>
              </div>
              {device.issues.length > 0 && (
                <div style={{ marginTop: '10px', padding: '8px 10px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '8px' }}>
                  <div style={{ fontSize: '11px', color: '#ef4444', fontWeight: '600' }}>⚠ {device.issues.length} issue{device.issues.length > 1 ? 's' : ''} need attention</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
