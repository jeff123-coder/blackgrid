import React, { useState } from 'react';

const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5"/>
      </svg>
    ),
  },
  {
    id: 'devices',
    label: 'Devices',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    ),
  },
  {
    id: 'search',
    label: 'Search',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    id: 'alerts',
    label: 'Alerts',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
    badge: 5,
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <line x1="10" y1="9" x2="8" y2="9"/>
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <aside style={{
      width: '240px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(8, 8, 12, 0.92)',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      zIndex: 50,
      boxShadow: '4px 0 40px rgba(0,0,0,0.5)',
    }}>
      {/* Reflection strip */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '100%',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, transparent 30%)',
        pointerEvents: 'none',
      }}/>

      {/* Logo */}
      <div style={{
        padding: '28px 22px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        marginBottom: '8px',
      }}>
        <div style={{
          width: '34px',
          height: '34px',
          borderRadius: '9px',
          background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4), 0 1px 0 rgba(255,255,255,0.15) inset',
          flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="8" height="8" rx="2" fill="white" opacity="0.9"/>
            <rect x="13" y="3" width="8" height="8" rx="2" fill="white" opacity="0.6"/>
            <rect x="3" y="13" width="8" height="8" rx="2" fill="white" opacity="0.6"/>
            <rect x="13" y="13" width="8" height="8" rx="2" fill="white" opacity="0.35"/>
          </svg>
        </div>
        <div>
          <div style={{
            fontWeight: '800',
            fontSize: '16px',
            letterSpacing: '-0.02em',
            color: '#f1f5f9',
            lineHeight: 1,
          }}>BlackGrid</div>
          <div style={{
            fontSize: '10px',
            color: 'rgba(148, 163, 184, 0.5)',
            letterSpacing: '0.05em',
            marginTop: '3px',
            fontWeight: '500',
          }}>INTUNE MADE SIMPLE</div>
        </div>
      </div>

      {/* Nav section label */}
      <div style={{
        padding: '4px 22px 8px',
        fontSize: '10px',
        fontWeight: '600',
        letterSpacing: '0.1em',
        color: 'rgba(148, 163, 184, 0.35)',
        textTransform: 'uppercase',
      }}>Navigation</div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '0 10px' }}>
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const isHovered = hovered === item.id;

          return (
            <div
              key={item.id}
              className="tooltip"
              onClick={() => onNavigate(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '11px',
                padding: '10px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                marginBottom: '2px',
                transition: 'all 0.18s ease',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.08))'
                  : isHovered
                    ? 'rgba(255,255,255,0.05)'
                    : 'transparent',
                border: isActive
                  ? '1px solid rgba(59, 130, 246, 0.25)'
                  : '1px solid transparent',
                color: isActive ? '#60a5fa' : isHovered ? '#cbd5e1' : '#64748b',
                position: 'relative',
              }}
            >
              {isActive && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '3px',
                  height: '60%',
                  background: 'linear-gradient(180deg, #3b82f6, #6366f1)',
                  borderRadius: '0 2px 2px 0',
                  boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)',
                }}/>
              )}

              <span style={{ flexShrink: 0, transition: 'all 0.18s' }}>
                {item.icon}
              </span>

              <span style={{
                fontSize: '13.5px',
                fontWeight: isActive ? '600' : '500',
                flex: 1,
                letterSpacing: '-0.01em',
              }}>
                {item.label}
              </span>

              {item.badge && (
                <span style={{
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: '700',
                  padding: '2px 6px',
                  borderRadius: '10px',
                  boxShadow: '0 2px 6px rgba(239,68,68,0.4)',
                  minWidth: '18px',
                  textAlign: 'center',
                }}>
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom user area */}
      <div style={{
        padding: '16px 14px 20px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        marginTop: 'auto',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 10px',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.05)',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
        >
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '700',
            color: 'white',
            flexShrink: 0,
          }}>
            A
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#e2e8f0', lineHeight: 1.2 }}>
              Admin
            </div>
            <div style={{ fontSize: '11px', color: '#475569', marginTop: '1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Acme Corp
            </div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
            <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
          </svg>
        </div>
      </div>
    </aside>
  );
}
