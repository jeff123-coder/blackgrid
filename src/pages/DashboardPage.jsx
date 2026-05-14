import React, { useState, useEffect } from 'react';

const mockStats = {
  total: 8,
  healthy: 5,
  nonCompliant: 2,
  offline: 1,
  attention: 3,
};

const recentAlerts = [
  { severity: 'Critical', title: 'Encryption Disabled', device: 'LAPTOP-SR002', user: 'Sarah Reynolds', time: '2h ago' },
  { severity: 'Critical', title: 'Device Not Synced in 14 Days', device: 'LAPTOP-RP005', user: 'Robert Park', time: '3h ago' },
  { severity: 'Critical', title: 'Very Low Disk Space', device: 'LAPTOP-RP005', user: 'Robert Park', time: '3h ago' },
  { severity: 'Warning', title: 'Device Offline', device: 'LAPTOP-OM007', user: 'Omar Malik', time: '6h ago' },
  { severity: 'Warning', title: 'Windows Update Required', device: 'LAPTOP-SR002', user: 'Sarah Reynolds', time: '1d ago' },
];

const recentActivity = [
  { icon: '🔄', action: 'Device Synced', desc: 'LAPTOP-JD001 checked in successfully.', time: '14 min ago', color: '#10b981' },
  { icon: '⚠️', action: 'Compliance Failed', desc: "Sarah's laptop failed the encryption check.", time: '2h ago', color: '#ef4444' },
  { icon: '📱', action: 'Device Enrolled', desc: "Linda's Samsung tablet joined the organization.", time: '4h ago', color: '#3b82f6' },
  { icon: '🔒', action: 'Security Alert', desc: "Robert's laptop hasn't synced in 14 days.", time: '5h ago', color: '#f59e0b' },
  { icon: '✅', action: 'Compliance Restored', desc: "Emily's iPhone passed all checks.", time: '1d ago', color: '#10b981' },
];

const devices = [
  { name: 'LAPTOP-JD001', user: 'James Davidson', status: 'Healthy', compliance: 'Compliant', os: 'Windows', lastSync: '14 min ago' },
  { name: 'LAPTOP-SR002', user: 'Sarah Reynolds', status: 'Warning', compliance: 'Non-Compliant', os: 'Windows', lastSync: '9 days ago' },
  { name: 'IPHONE-MT003', user: 'Marcus Thompson', status: 'Healthy', compliance: 'Compliant', os: 'iOS', lastSync: '1h ago' },
  { name: 'MACBOOK-AC004', user: 'Aisha Chen', status: 'Warning', compliance: 'Pending', os: 'macOS', lastSync: '4 days ago' },
  { name: 'LAPTOP-RP005', user: 'Robert Park', status: 'Critical', compliance: 'Non-Compliant', os: 'Windows', lastSync: '14 days ago' },
];

const StatCard = ({ title, value, icon, color, subtext, trend, delay }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const step = Math.ceil(value / 20);
      const interval = setInterval(() => {
        start += step;
        if (start >= value) { setCount(value); clearInterval(interval); }
        else setCount(start);
      }, 40);
      return () => clearInterval(interval);
    }, delay || 0);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div
      className="glass-card"
      style={{
        padding: '22px 22px 18px',
        cursor: 'default',
        transition: 'all 0.25s ease',
        animationDelay: `${delay || 0}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
        e.currentTarget.style.boxShadow = `0 8px 40px rgba(0,0,0,0.6), 0 0 20px ${color}15, 0 1px 0 rgba(255,255,255,0.06) inset`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: `${color}18`,
          border: `1px solid ${color}28`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: color, flexShrink: 0,
        }}>
          {icon}
        </div>
        {trend !== undefined && (
          <div style={{
            fontSize: '11px',
            color: trend >= 0 ? '#10b981' : '#ef4444',
            fontWeight: '600',
            background: trend >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            padding: '3px 7px', borderRadius: '20px',
          }}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div style={{ fontSize: '32px', fontWeight: '800', color: '#f1f5f9', lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '6px' }}>
        {count}
      </div>
      <div style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', marginBottom: '3px' }}>{title}</div>
      {subtext && <div style={{ fontSize: '11px', color: '#334155' }}>{subtext}</div>}
    </div>
  );
};

const severityColor = (s) => s === 'Critical' ? '#ef4444' : s === 'Warning' ? '#f59e0b' : '#3b82f6';
const severityBg = (s) => s === 'Critical' ? 'rgba(239,68,68,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : 'rgba(59,130,246,0.1)';
const statusColor = (s) => s === 'Healthy' ? '#10b981' : s === 'Warning' ? '#f59e0b' : s === 'Critical' ? '#ef4444' : '#64748b';
const statusBg = (s) => s === 'Healthy' ? 'rgba(16,185,129,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : s === 'Critical' ? 'rgba(239,68,68,0.1)' : 'rgba(100,116,139,0.1)';
const compColor = (c) => c === 'Compliant' ? '#10b981' : c === 'Non-Compliant' ? '#ef4444' : '#f59e0b';

const DonutChart = ({ data }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const cx = 80, cy = 80;

  const segments = data.map((d) => {
    const offset = (cumulative / total) * circumference;
    const dash = (d.value / total) * circumference;
    cumulative += d.value;
    return { ...d, offset: circumference - offset, dash, gap: circumference - dash };
  });

  return (
    <div style={{ position: 'relative', width: '160px', height: '160px' }}>
      <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
        {segments.map((seg, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="18"
            strokeDasharray={`${seg.dash} ${seg.gap}`}
            strokeDashoffset={seg.offset}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${seg.color}60)`, transition: 'all 0.3s ease' }}
          />
        ))}
        <circle cx={cx} cy={cy} r={radius - 9} fill="rgba(10,10,15,0.8)"/>
      </svg>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '26px', fontWeight: '800', color: '#f1f5f9', lineHeight: 1, letterSpacing: '-0.03em' }}>
          {total}
        </div>
        <div style={{ fontSize: '10px', color: '#475569', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: '2px' }}>
          Devices
        </div>
      </div>
    </div>
  );
};

const osIcons = {
  Windows: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>,
  macOS: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>,
  iOS: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>,
  Android: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4043-6.6608L20 5.0456l-1.5447-.895-1.3891 2.3899c-1.2028-.5657-2.5474-.883-3.9779-.883-1.4305 0-2.7751.3173-3.9779.883L7.7547 4.1506 6.21 5.0456l2.119 3.5939C6.6 10.0021 5.7071 11.5 5.7071 13.1586h12.5858C18.2929 11.5 17.4 10.0021 15.881 8.6806z"/></svg>,
  Linux: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.39-.132.611 0 .069.004.165.01.269 1.05.053 1.59-.56 1.82-1.029.016-.029.046-.1.059-.128.166.13.355.238.555.317-.067.156-.084.327-.07.5.017.2.07.402.146.604.078.202.186.41.314.602.128.192.284.37.454.53.36.318.775.556 1.21.7.085.026.17.047.26.063-.075.45-.134.908-.043 1.357.063.3.249.553.536.752.286.199.699.315 1.184.315.384 0 .82-.063 1.306-.228.666-.228 1.203-.598 1.536-1.08.117-.166.208-.347.27-.535.084.064.182.11.284.147-.015.03-.037.059-.051.09-.071.14-.104.303-.104.467 0 .28.119.538.293.737.174.199.409.324.68.324.202 0 .393-.075.535-.224.141-.149.227-.36.227-.604 0-.256-.094-.511-.238-.712a1.282 1.282 0 00-.581-.45c.12-.205.205-.426.248-.656a1.97 1.97 0 00-.013-.74c-.067-.336-.208-.65-.376-.919.029-.027.058-.054.085-.083.104-.108.222-.208.343-.306.254-.19.51-.378.723-.62.233-.264.396-.569.446-.936z"/></svg>,
};

export default function DashboardPage({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');

  const donutData = [
    { value: 5, color: '#10b981', label: 'Healthy' },
    { value: 2, color: '#ef4444', label: 'Non-Compliant' },
    { value: 1, color: '#64748b', label: 'Offline' },
  ];

  return (
    <div style={{ padding: '28px 32px', maxWidth: '1400px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Dashboard
          </h1>
          <p style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>
            Overview of your organization's device fleet
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '7px',
            padding: '7px 13px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '20px',
          }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }}/>
            <span style={{ fontSize: '12px', color: '#10b981', fontWeight: '600' }}>Intune Connected</span>
          </div>
          <button
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '9px' }}
            onClick={() => onNavigate('devices')}
          >
            View All Devices
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px', marginBottom: '24px' }}>
        <StatCard
          title="Total Devices"
          value={8}
          color="#3b82f6"
          delay={0}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>}
          subtext="Enrolled in Intune"
          trend={12}
        />
        <StatCard
          title="Healthy"
          value={5}
          color="#10b981"
          delay={60}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
          subtext="All checks passed"
        />
        <StatCard
          title="Non-Compliant"
          value={2}
          color="#ef4444"
          delay={120}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
          subtext="Need attention"
          trend={-5}
        />
        <StatCard
          title="Offline"
          value={1}
          color="#64748b"
          delay={180}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55M5 12.55a10.94 10.94 0 0 1 5.17-2.39M10.71 5.05A16 16 0 0 1 22.56 9M1.42 9a15.91 15.91 0 0 1 4.7-2.88M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>}
          subtext="Not checking in"
        />
        <StatCard
          title="Need Action"
          value={3}
          color="#f59e0b"
          delay={240}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>}
          subtext="Issues to resolve"
          trend={-15}
        />
      </div>

      {/* Main content grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '18px', marginBottom: '18px' }}>
        {/* Recent Alerts */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#e2e8f0', letterSpacing: '-0.02em' }}>Recent Alerts</h3>
              <p style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>Issues requiring your attention</p>
            </div>
            <button
              onClick={() => onNavigate('alerts')}
              style={{
                background: 'none', border: '1px solid rgba(255,255,255,0.08)',
                color: '#64748b', fontSize: '12px', padding: '6px 12px',
                borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s',
                fontFamily: 'Inter, sans-serif', fontWeight: '500',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              View all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recentAlerts.map((alert, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '13px',
                padding: '12px 14px',
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderLeft: `3px solid ${severityColor(alert.severity)}`,
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.045)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.025)'; }}
              >
                <div style={{
                  width: '28px', height: '28px', borderRadius: '7px', flexShrink: 0,
                  background: severityBg(alert.severity),
                  border: `1px solid ${severityColor(alert.severity)}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: severityColor(alert.severity), boxShadow: `0 0 6px ${severityColor(alert.severity)}` }}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#e2e8f0' }}>{alert.title}</div>
                  <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '2px' }}>
                    {alert.device} · {alert.user}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                  <div style={{
                    fontSize: '10px', fontWeight: '700', padding: '2px 7px', borderRadius: '10px',
                    background: severityBg(alert.severity),
                    color: severityColor(alert.severity),
                    textTransform: 'uppercase', letterSpacing: '0.04em',
                  }}>
                    {alert.severity}
                  </div>
                  <div style={{ fontSize: '11px', color: '#334155' }}>{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health overview */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#e2e8f0', letterSpacing: '-0.02em', marginBottom: '4px' }}>
            Device Health
          </h3>
          <p style={{ fontSize: '12px', color: '#475569', marginBottom: '20px' }}>Fleet status at a glance</p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <DonutChart data={donutData} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'Healthy', value: 5, pct: 63, color: '#10b981', desc: 'Fully compliant' },
              { label: 'Non-Compliant', value: 2, pct: 25, color: '#ef4444', desc: 'Need attention' },
              { label: 'Offline', value: 1, pct: 12, color: '#64748b', desc: 'Not reachable' },
            ].map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color, boxShadow: `0 0 5px ${item.color}80` }}/>
                    <span style={{ fontSize: '12.5px', color: '#94a3b8', fontWeight: '500' }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#e2e8f0' }}>{item.value}</span>
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${item.pct}%`,
                    background: `linear-gradient(90deg, ${item.color}, ${item.color}90)`,
                    borderRadius: '2px',
                    boxShadow: `0 0 8px ${item.color}60`,
                    transition: 'width 1s ease',
                  }}/>
                </div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div style={{ marginTop: '20px', padding: '14px', background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.12)', borderRadius: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#60a5fa', marginBottom: '10px' }}>Quick Actions</div>
            {[
              { label: 'Run compliance check', icon: '🔄' },
              { label: 'View non-compliant devices', icon: '⚠️' },
              { label: 'Export health report', icon: '📊' },
            ].map((a, i) => (
              <button key={i} onClick={() => onNavigate('reports')} style={{
                display: 'flex', alignItems: 'center', gap: '8px', width: '100%',
                background: 'none', border: 'none', color: '#64748b', fontSize: '12px',
                padding: '6px 0', cursor: 'pointer', transition: 'color 0.2s',
                fontFamily: 'Inter, sans-serif', textAlign: 'left',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#94a3b8'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
              >
                <span>{a.icon}</span>{a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '18px' }}>
        {/* Device table */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#e2e8f0', letterSpacing: '-0.02em' }}>Devices Overview</h3>
              <p style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>Recent device activity</p>
            </div>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: '14px' }}>
            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className="input-field"
              placeholder="Search devices or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Device', 'User', 'Status', 'Compliance', 'OS', 'Last Sync'].map(h => (
                    <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#334155', letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {devices.filter(d =>
                  d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  d.user.toLowerCase().includes(searchTerm.toLowerCase())
                ).map((device, i) => (
                  <tr
                    key={i}
                    onClick={() => onNavigate('device-details', device)}
                    style={{ cursor: 'pointer', transition: 'background 0.15s' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <span style={{ fontSize: '12.5px', fontWeight: '600', color: '#e2e8f0', fontFamily: 'monospace', fontSize: '12px' }}>{device.name}</span>
                    </td>
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: '12.5px', color: '#94a3b8' }}>{device.user}</td>
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '5px',
                        padding: '3px 9px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                        background: statusBg(device.status),
                        color: statusColor(device.status),
                      }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor(device.status) }}/>
                        {device.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: compColor(device.compliance) }}>{device.compliance}</span>
                    </td>
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#64748b' }}>
                        {osIcons[device.os]}
                        {device.os}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px', borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: '12px', color: '#475569' }}>{device.lastSync}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#e2e8f0', letterSpacing: '-0.02em', marginBottom: '4px' }}>
            Recent Activity
          </h3>
          <p style={{ fontSize: '12px', color: '#475569', marginBottom: '16px' }}>What's happened recently</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {recentActivity.map((act, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: '11px',
                padding: '11px 10px',
                borderRadius: '9px',
                cursor: 'default',
                transition: 'background 0.15s',
                position: 'relative',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                {i < recentActivity.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    left: '21px', top: '38px', bottom: '-10px',
                    width: '1px',
                    background: 'rgba(255,255,255,0.05)',
                  }}/>
                )}
                <div style={{
                  width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                  background: `${act.color}12`,
                  border: `1px solid ${act.color}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', zIndex: 1,
                }}>
                  {act.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#cbd5e1' }}>{act.action}</div>
                  <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '2px', lineHeight: 1.4 }}>{act.desc}</div>
                  <div style={{ fontSize: '11px', color: '#334155', marginTop: '4px' }}>{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
