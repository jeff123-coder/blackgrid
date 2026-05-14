import React, { useState } from 'react';

const permissions = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: 'Device Inventory',
    desc: 'View a complete list of all enrolled devices in your organization.',
    color: '#3b82f6',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Device Compliance',
    desc: 'Check whether devices meet your organization\'s security policies.',
    color: '#10b981',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'User–Device Mapping',
    desc: 'See which employee is assigned to each device.',
    color: '#6366f1',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
    title: 'Security Insights',
    desc: 'Access security alerts, risk levels, and threat intelligence.',
    color: '#f59e0b',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Device Health Visibility',
    desc: 'Monitor device health, sync status, and OS compliance over time.',
    color: '#ec4899',
  },
];

export default function ConnectMicrosoftPage({ onLogin }) {
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnected(true);
      setTimeout(() => onLogin(), 1200);
    }, 2000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `
        radial-gradient(ellipse 100% 80% at 50% -10%, rgba(59, 130, 246, 0.1) 0%, transparent 55%),
        radial-gradient(ellipse 60% 40% at 90% 90%, rgba(99, 102, 241, 0.07) 0%, transparent 50%),
        #070709
      `,
      padding: '24px 20px',
    }}>
      <div className="fade-in" style={{ width: '100%', maxWidth: '540px' }}>
        {/* Steps */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '28px', justifyContent: 'center' }}>
          {['Organization', 'Connect Intune', 'Done'].map((step, i) => (
            <React.Fragment key={step}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: i === 0
                    ? 'rgba(16, 185, 129, 0.2)'
                    : i === 1
                      ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                      : 'rgba(255,255,255,0.06)',
                  border: i === 0 ? '1px solid rgba(16, 185, 129, 0.4)' : i === 1 ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: '700',
                  color: i === 0 ? '#10b981' : i === 1 ? 'white' : '#334155',
                }}>
                  {i === 0 ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '12px', color: i === 1 ? '#94a3b8' : i === 0 ? '#10b981' : '#334155', fontWeight: i <= 1 ? '600' : '400' }}>
                  {step}
                </span>
              </div>
              {i < 2 && (
                <div style={{ flex: 1, maxWidth: '40px', height: '1px', background: i === 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255,255,255,0.07)' }}/>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '16px',
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px',
            boxShadow: '0 8px 32px rgba(59, 130, 246, 0.45), 0 1px 0 rgba(255,255,255,0.15) inset',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="2" fill="white" opacity="0.95"/>
              <rect x="13" y="3" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="3" y="13" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="13" y="13" width="8" height="8" rx="2" fill="white" opacity="0.35"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-0.03em', color: '#f1f5f9', lineHeight: 1.2 }}>
            Connect your Microsoft Intune Environment
          </h1>
          <p style={{ fontSize: '13.5px', color: '#475569', marginTop: '8px', lineHeight: 1.5, maxWidth: '420px', margin: '8px auto 0' }}>
            BlackGrid needs read access to your Microsoft Intune data to show your devices, compliance status, and security insights.
          </p>
        </div>

        {/* Main card */}
        <div style={{
          background: 'rgba(12, 12, 18, 0.9)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '20px',
          padding: '28px',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          boxShadow: '0 8px 60px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.06) inset',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '16px',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)',
          }}/>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, transparent 100%)',
            pointerEvents: 'none',
          }}/>

          {/* Permissions */}
          <div style={{
            fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: '#334155',
            textTransform: 'uppercase', marginBottom: '16px',
          }}>
            Permissions Required
          </div>

          <div style={{ display: 'grid', gap: '10px', marginBottom: '24px' }}>
            {permissions.map((perm, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '13px',
                padding: '13px 14px',
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '11px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.045)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
              >
                <div style={{
                  width: '34px', height: '34px', borderRadius: '9px', flexShrink: 0,
                  background: `${perm.color}15`,
                  border: `1px solid ${perm.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: perm.color,
                }}>
                  {perm.icon}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#e2e8f0', marginBottom: '3px' }}>
                    {perm.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.45 }}>
                    {perm.desc}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', flexShrink: 0 }}>
                  <div style={{
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Connect button */}
          <button
            className="btn-microsoft"
            onClick={handleConnect}
            disabled={connecting || connected}
            style={{
              padding: '15px',
              fontSize: '14.5px',
              fontWeight: '600',
              borderRadius: '12px',
              background: connected
                ? 'rgba(16, 185, 129, 0.15)'
                : connecting
                  ? 'rgba(255,255,255,0.04)'
                  : 'rgba(255,255,255,0.05)',
              borderColor: connected ? 'rgba(16, 185, 129, 0.35)' : undefined,
              color: connected ? '#10b981' : undefined,
              transition: 'all 0.3s ease',
            }}
          >
            {connected ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Connected — Loading your dashboard...
              </>
            ) : connecting ? (
              <>
                <div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: 'rgba(255,255,255,0.8)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }}/>
                Connecting to Microsoft...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 23 23" fill="none">
                  <rect x="1" y="1" width="10" height="10" fill="#f25022"/>
                  <rect x="12" y="1" width="10" height="10" fill="#7fba00"/>
                  <rect x="1" y="12" width="10" height="10" fill="#00a4ef"/>
                  <rect x="12" y="12" width="10" height="10" fill="#ffb900"/>
                </svg>
                Connect Microsoft Intune
              </>
            )}
          </button>
        </div>

        {/* Security badges */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { icon: '🔒', text: 'Microsoft secure auth' },
            { icon: '🚫', text: 'No passwords stored' },
            { icon: '🛡️', text: 'Read-only access' },
          ].map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '6px 12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '20px',
              fontSize: '11.5px', color: '#475569', fontWeight: '500',
            }}>
              <span style={{ fontSize: '12px' }}>{b.icon}</span>
              {b.text}
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
