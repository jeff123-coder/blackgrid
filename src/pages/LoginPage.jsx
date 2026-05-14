import React, { useState } from 'react';

export default function LoginPage({ onLogin, onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `
        radial-gradient(ellipse 100% 80% at 50% -10%, rgba(59, 130, 246, 0.12) 0%, transparent 55%),
        radial-gradient(ellipse 70% 50% at 80% 80%, rgba(99, 102, 241, 0.07) 0%, transparent 50%),
        radial-gradient(ellipse 50% 40% at 10% 60%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
        #070709
      `,
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)',
        top: '-200px',
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)',
        bottom: '-100px',
        right: '-100px',
        pointerEvents: 'none',
      }}/>

      <div className="fade-in" style={{ width: '100%', maxWidth: '440px', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px',
            boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4), 0 1px 0 rgba(255,255,255,0.15) inset',
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="2" fill="white" opacity="0.95"/>
              <rect x="13" y="3" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="3" y="13" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="13" y="13" width="8" height="8" rx="2" fill="white" opacity="0.35"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '-0.04em', color: '#f1f5f9', lineHeight: 1 }}>
            BlackGrid
          </h1>
          <p style={{ fontSize: '13px', color: '#475569', marginTop: '6px', letterSpacing: '0.03em', fontWeight: '500' }}>
            Intune made simple.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(12, 12, 18, 0.9)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '20px',
          padding: '36px 32px',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          boxShadow: '0 8px 60px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.06) inset',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Top reflection */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
          }}/>
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '55%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.028) 0%, transparent 100%)',
            pointerEvents: 'none',
            borderRadius: '20px 20px 0 0',
          }}/>

          <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#f1f5f9', marginBottom: '4px', letterSpacing: '-0.02em' }}>
            Welcome back
          </h2>
          <p style={{ fontSize: '13px', color: '#475569', marginBottom: '24px' }}>
            Sign in to your organization
          </p>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '600', color: '#64748b', marginBottom: '7px', letterSpacing: '0.01em' }}>
                Work Email
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '600', color: '#64748b', marginBottom: '7px', letterSpacing: '0.01em' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: '44px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#475569',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#94a3b8'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <div
                  onClick={() => setRememberMe(!rememberMe)}
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '4px',
                    border: rememberMe ? 'none' : '1px solid rgba(255,255,255,0.15)',
                    background: rememberMe ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'rgba(255,255,255,0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  {rememberMe && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </div>
                <span style={{ fontSize: '12.5px', color: '#64748b', userSelect: 'none' }}>Remember me</span>
              </label>
              <button type="button" style={{
                background: 'none', border: 'none', color: '#3b82f6', fontSize: '12.5px',
                cursor: 'pointer', fontWeight: '500', transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#60a5fa'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#3b82f6'}
              >
                Forgot password?
              </button>
            </div>

            {/* Sign In button */}
            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '14px', borderRadius: '11px' }}
              disabled={loading}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <div style={{
                    width: '14px', height: '14px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite',
                  }}/>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="divider" style={{ margin: '20px 0' }}>
            <span>OR</span>
          </div>

          {/* Microsoft button */}
          <button
            className="btn-microsoft"
            onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); onLogin(); }, 1000); }}
          >
            <svg width="18" height="18" viewBox="0 0 23 23" fill="none">
              <rect x="1" y="1" width="10" height="10" fill="#f25022"/>
              <rect x="12" y="1" width="10" height="10" fill="#7fba00"/>
              <rect x="1" y="12" width="10" height="10" fill="#00a4ef"/>
              <rect x="12" y="12" width="10" height="10" fill="#ffb900"/>
            </svg>
            Continue with Microsoft
          </button>

          {/* Create account */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <span style={{ fontSize: '13px', color: '#475569' }}>Don't have an account? </span>
            <button
              type="button"
              onClick={() => onNavigate('create-account')}
              style={{
                background: 'none', border: 'none', color: '#3b82f6',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#60a5fa'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#3b82f6'}
            >
              Create Organization Account
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginTop: '20px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { icon: '🔒', text: 'Secure Microsoft Auth' },
            { icon: '🛡️', text: 'No passwords stored' },
            { icon: '🔐', text: 'Encrypted data' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '20px',
              fontSize: '11.5px',
              color: '#475569',
              fontWeight: '500',
            }}>
              <span style={{ fontSize: '12px' }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
