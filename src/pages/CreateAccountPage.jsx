import React, { useState } from 'react';

export default function CreateAccountPage({ onLogin, onNavigate }) {
  const [form, setForm] = useState({
    orgName: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companySize: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate('connect-microsoft'); }, 1200);
  };

  const InputLabel = ({ children }) => (
    <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '600', color: '#64748b', marginBottom: '7px', letterSpacing: '0.01em' }}>
      {children}
    </label>
  );

  const Field = ({ label, children }) => (
    <div style={{ marginBottom: '14px' }}>
      <InputLabel>{label}</InputLabel>
      {children}
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `
        radial-gradient(ellipse 100% 80% at 50% -10%, rgba(59, 130, 246, 0.1) 0%, transparent 55%),
        radial-gradient(ellipse 70% 50% at 80% 80%, rgba(99, 102, 241, 0.06) 0%, transparent 50%),
        #070709
      `,
      padding: '24px 20px',
    }}>
      <div className="fade-in" style={{ width: '100%', maxWidth: '480px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '13px',
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: '0 6px 24px rgba(59, 130, 246, 0.4), 0 1px 0 rgba(255,255,255,0.15) inset',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="2" fill="white" opacity="0.95"/>
              <rect x="13" y="3" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="3" y="13" width="8" height="8" rx="2" fill="white" opacity="0.65"/>
              <rect x="13" y="13" width="8" height="8" rx="2" fill="white" opacity="0.35"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.04em', color: '#f1f5f9' }}>
            Create Organization
          </h1>
          <p style={{ fontSize: '13px', color: '#475569', marginTop: '5px' }}>
            Set up BlackGrid for your team
          </p>
        </div>

        {/* Steps indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', justifyContent: 'center' }}>
          {['Organization', 'Connect Intune', 'Done'].map((step, i) => (
            <React.Fragment key={step}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: i === 0 ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'rgba(255,255,255,0.06)',
                  border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: '700', color: i === 0 ? 'white' : '#334155',
                }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: '12px', color: i === 0 ? '#94a3b8' : '#334155', fontWeight: i === 0 ? '600' : '400' }}>
                  {step}
                </span>
              </div>
              {i < 2 && (
                <div style={{ flex: 1, maxWidth: '40px', height: '1px', background: 'rgba(255,255,255,0.07)' }}/>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(12, 12, 18, 0.9)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '20px',
          padding: '32px 28px',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          boxShadow: '0 8px 60px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.06) inset',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)',
          }}/>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, transparent 100%)',
            pointerEvents: 'none', borderRadius: '20px 20px 0 0',
          }}/>

          <form onSubmit={handleSubmit}>
            {/* Org section */}
            <div style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: '#334155',
              textTransform: 'uppercase', marginBottom: '14px',
            }}>Organization</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div>
                <InputLabel>Organization Name</InputLabel>
                <input className="input-field" placeholder="Acme Corp" value={form.orgName} onChange={e => handleChange('orgName', e.target.value)} required/>
              </div>
              <div>
                <InputLabel>Company Size</InputLabel>
                <select className="input-field" value={form.companySize} onChange={e => handleChange('companySize', e.target.value)}>
                  <option value="">Select size...</option>
                  <option value="1-50">1–50 employees</option>
                  <option value="51-200">51–200 employees</option>
                  <option value="201-500">201–500 employees</option>
                  <option value="501-1000">501–1,000 employees</option>
                  <option value="1000+">1,000+ employees</option>
                </select>
              </div>
            </div>

            {/* Admin section */}
            <div style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: '#334155',
              textTransform: 'uppercase', margin: '18px 0 14px',
            }}>Administrator</div>

            <Field label="Full Name">
              <input className="input-field" placeholder="John Smith" value={form.fullName} onChange={e => handleChange('fullName', e.target.value)} required/>
            </Field>

            <Field label="Work Email">
              <input className="input-field" type="email" placeholder="john@acmecorp.com" value={form.email} onChange={e => handleChange('email', e.target.value)} required/>
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '22px' }}>
              <div>
                <InputLabel>Password</InputLabel>
                <div style={{ position: 'relative' }}>
                  <input
                    className="input-field"
                    type={showPw ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => handleChange('password', e.target.value)}
                    style={{ paddingRight: '40px' }}
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{
                    position: 'absolute', right: '11px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: '2px',
                  }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {showPw
                        ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>
                        : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                      }
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <InputLabel>Confirm Password</InputLabel>
                <input className="input-field" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.confirmPassword} onChange={e => handleChange('confirmPassword', e.target.value)} required/>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '14px', borderRadius: '11px' }}
              disabled={loading}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <div style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }}/>
                  Creating organization...
                </span>
              ) : 'Create Organization Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <span style={{ fontSize: '13px', color: '#475569' }}>Already have an account? </span>
            <button onClick={() => onNavigate('login')} style={{
              background: 'none', border: 'none', color: '#3b82f6', fontSize: '13px', fontWeight: '600',
              cursor: 'pointer',
            }}>Sign in</button>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
