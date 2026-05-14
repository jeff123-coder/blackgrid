import React, { useState } from 'react';

const osColors = { Windows: '#0ea5e9', macOS: '#a8a29e', iOS: '#a78bfa', Android: '#4ade80', Linux: '#fb923c' };
const statusColor = (s) => s === 'Healthy' ? '#10b981' : s === 'Warning' ? '#f59e0b' : s === 'Critical' ? '#ef4444' : '#64748b';
const statusBg = (s) => s === 'Healthy' ? 'rgba(16,185,129,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : s === 'Critical' ? 'rgba(239,68,68,0.1)' : 'rgba(100,116,139,0.1)';
const compColor = (c) => c === 'Compliant' ? '#10b981' : c === 'Non-Compliant' ? '#ef4444' : '#f59e0b';

const defaultDevice = {
  id: 2, name: 'LAPTOP-SR002', user: 'Sarah Reynolds', email: 'sarah.reynolds@acmecorp.com',
  status: 'Warning', compliance: 'Non-Compliant', os: 'Windows', osVersion: 'Windows 10 21H2',
  model: 'HP EliteBook 840', lastSync: '9 days ago', battery: 45, storageFree: 8, storageTotal: 256,
  encryption: 'Not Encrypted', serial: 'SN-0119-HP',
  issues: ['Encryption disabled', 'Low disk space', 'Windows update pending'],
  installedApps: ['Microsoft Office 365', 'Slack', 'Firefox'],
};

const fixes = {
  'Encryption disabled': {
    simple: "Disk encryption protects your files if your laptop is ever lost or stolen. Sarah's laptop currently doesn't have this protection turned on.",
    fix: 'An IT admin can enable BitLocker encryption remotely via Intune policies.',
    severity: 'Critical',
  },
  'Low disk space': {
    simple: "Sarah's laptop only has 8GB of free space, which is very low. This can cause the laptop to slow down or stop working properly.",
    fix: 'Ask Sarah to delete unused files or move large files to OneDrive/SharePoint.',
    severity: 'Warning',
  },
  'Windows update pending': {
    simple: "There's an important Windows security update waiting to be installed. Running without it leaves the device vulnerable.",
    fix: 'The update can be pushed remotely via Intune update policies.',
    severity: 'Warning',
  },
  'Not synced in 14 days': {
    simple: "This laptop hasn't checked in with your organization for 14 days. We can't verify its security status.",
    fix: "Ask the employee to connect to the internet and ensure Intune Company Portal is running.",
    severity: 'Critical',
  },
  'Encryption disabled': {
    simple: "Disk encryption is off. This is a significant security risk.",
    fix: 'Enable BitLocker via Intune policy.',
    severity: 'Critical',
  },
  'Critical OS update missing': {
    simple: "This device is running an old version of Windows that Microsoft no longer supports with security patches.",
    fix: 'Upgrade to Windows 11 as soon as possible. This can be scheduled via Intune.',
    severity: 'Critical',
  },
  'Very low disk space': {
    simple: 'Only 2GB of storage remains. The device may stop syncing or become unusable.',
    fix: 'Remove old files, clear temp files, or provision additional storage.',
    severity: 'Critical',
  },
  'Device offline for 6 days': {
    simple: "This device hasn't been reachable for 6 days. It may be powered off or the user may be traveling.",
    fix: 'Contact the employee to reconnect the device.',
    severity: 'Warning',
  },
  'Compliance policy pending review': {
    simple: "This device is waiting for a compliance policy to be reviewed by your IT team. No immediate action required.",
    fix: 'IT admin should review and publish the pending policy.',
    severity: 'Info',
  },
};

const severityColor = (s) => s === 'Critical' ? '#ef4444' : s === 'Warning' ? '#f59e0b' : '#3b82f6';
const severityBg = (s) => s === 'Critical' ? 'rgba(239,68,68,0.1)' : s === 'Warning' ? 'rgba(245,158,11,0.1)' : 'rgba(59,130,246,0.1)';

const HealthBar = ({ value, max, color, label }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
      <span style={{ fontSize: '12px', color: '#64748b' }}>{label}</span>
      <span style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>
        {typeof value === 'number' && label.includes('Storage') ? `${value}GB free / ${max}GB` : `${value}%`}
      </span>
    </div>
    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
      <div style={{
        height: '100%',
        width: `${label.includes('Storage') ? ((max - value) / max * 100) : value}%`,
        background: `linear-gradient(90deg, ${color}, ${color}aa)`,
        borderRadius: '3px',
        boxShadow: `0 0 8px ${color}50`,
        transition: 'width 0.8s ease',
      }}/>
    </div>
  </div>
);

export default function DeviceDetailsPage({ device: propDevice, onBack }) {
  const device = propDevice || defaultDevice;
  const [tab, setTab] = useState('overview'); // overview | apps | admin

  const InfoItem = ({ label, value, valueColor }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <span style={{ fontSize: '12.5px', color: '#475569', fontWeight: '500' }}>{label}</span>
      <span style={{ fontSize: '12.5px', fontWeight: '600', color: valueColor || '#e2e8f0' }}>{value}</span>
    </div>
  );

  return (
    <div style={{ padding: '28px 32px', maxWidth: '1200px' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          background: 'none', border: 'none', color: '#475569', fontSize: '13px',
          cursor: 'pointer', marginBottom: '20px', padding: '0',
          fontFamily: 'Inter, sans-serif', transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#94a3b8'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M19 12H5M12 5l-7 7 7 7"/>
        </svg>
        Back to Devices
      </button>

      {/* Device header */}
      <div className="glass-card" style={{ padding: '24px 28px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '14px', flexShrink: 0,
            background: `${osColors[device.os] || '#3b82f6'}15`,
            border: `1px solid ${osColors[device.os] || '#3b82f6'}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '26px',
          }}>
            {device.os === 'Windows' ? '⊞' : device.os === 'macOS' || device.os === 'iOS' ? '' : device.os === 'Android' ? '📱' : '🖥'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '5px' }}>
              <h1 style={{ fontSize: '20px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em', fontFamily: 'monospace' }}>
                {device.name}
              </h1>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                background: statusBg(device.status), color: statusColor(device.status),
              }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: statusColor(device.status), boxShadow: `0 0 5px ${statusColor(device.status)}` }}/>
                {device.status}
              </span>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
                background: device.compliance === 'Compliant' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                color: compColor(device.compliance),
              }}>
                {device.compliance}
              </span>
            </div>
            <div style={{ fontSize: '13.5px', color: '#64748b' }}>
              {device.model} &nbsp;·&nbsp; {device.os} &nbsp;·&nbsp; Assigned to <span style={{ color: '#94a3b8', fontWeight: '600' }}>{device.user}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12.5px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Export Report
            </button>
            <button className="btn-primary" style={{ padding: '8px 14px', fontSize: '12.5px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
              Sync Now
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '18px', padding: '4px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '11px', width: 'fit-content' }}>
        {[['overview', 'Overview'], ['apps', 'Applications'], ['admin', 'IT Admin View']].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              padding: '8px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: tab === id ? 'rgba(255,255,255,0.08)' : 'transparent',
              color: tab === id ? '#e2e8f0' : '#475569',
              fontSize: '13px', fontWeight: tab === id ? '600' : '500',
              fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
          {/* Device info */}
          <div className="glass-card" style={{ padding: '22px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', marginBottom: '4px' }}>Device Information</h3>
            <p style={{ fontSize: '12px', color: '#475569', marginBottom: '16px' }}>Key details about this device</p>
            <InfoItem label="Device Name" value={device.name}/>
            <InfoItem label="Model" value={device.model || 'Unknown'}/>
            <InfoItem label="Serial Number" value={device.serial || 'SN-XXXX'}/>
            <InfoItem label="Operating System" value={device.osVersion || device.os}/>
            <InfoItem label="Assigned User" value={device.user} valueColor="#94a3b8"/>
            <InfoItem label="Work Email" value={device.email} valueColor="#64748b"/>
            <InfoItem label="Last Checked In" value={device.lastSync} valueColor={device.lastSync?.includes('day') ? '#f59e0b' : undefined}/>
            <InfoItem label="Encryption" value={device.encryption || 'Unknown'} valueColor={device.encryption === 'Encrypted' ? '#10b981' : '#ef4444'}/>
          </div>

          {/* Health metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="glass-card" style={{ padding: '22px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', marginBottom: '16px' }}>Device Health</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <HealthBar value={device.battery || 0} max={100} color="#3b82f6" label="Battery Level"/>
                <HealthBar value={device.storageFree || 0} max={device.storageTotal || 256} color={device.storageFree < 20 ? '#ef4444' : '#10b981'} label="Storage Available"/>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '18px' }}>
                {[
                  { icon: '🔒', label: 'Encryption', value: device.encryption === 'Encrypted' ? 'On' : 'Off', color: device.encryption === 'Encrypted' ? '#10b981' : '#ef4444' },
                  { icon: '✅', label: 'Compliance', value: device.compliance === 'Compliant' ? 'Pass' : 'Fail', color: device.compliance === 'Compliant' ? '#10b981' : '#ef4444' },
                  { icon: '🔄', label: 'Sync', value: device.issues?.length === 0 ? 'OK' : 'Issues', color: device.issues?.length === 0 ? '#10b981' : '#f59e0b' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', marginBottom: '5px' }}>{item.icon}</div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: item.color }}>{item.value}</div>
                    <div style={{ fontSize: '10.5px', color: '#334155', marginTop: '2px' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Issues */}
            {device.issues && device.issues.length > 0 && (
              <div className="glass-card" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', marginBottom: '4px' }}>Issues & Recommendations</h3>
                <p style={{ fontSize: '12px', color: '#475569', marginBottom: '14px' }}>Plain-English explanations of what's wrong and how to fix it</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {device.issues.map((issue, i) => {
                    const info = fixes[issue] || { simple: issue, fix: 'Contact your IT team.', severity: 'Warning' };
                    return (
                      <div key={i} style={{
                        padding: '13px 14px',
                        background: `${severityBg(info.severity)}`,
                        border: `1px solid ${severityColor(info.severity)}20`,
                        borderLeft: `3px solid ${severityColor(info.severity)}`,
                        borderRadius: '9px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '6px' }}>
                          <span style={{ fontSize: '10.5px', fontWeight: '700', color: severityColor(info.severity), textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {info.severity}
                          </span>
                          <span style={{ fontSize: '13px', fontWeight: '600', color: '#e2e8f0' }}>{issue}</span>
                        </div>
                        <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5, marginBottom: '8px' }}>{info.simple}</p>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                          <span style={{ fontSize: '11px', color: '#3b82f6', fontWeight: '700', flexShrink: 0 }}>FIX →</span>
                          <span style={{ fontSize: '11.5px', color: '#475569', lineHeight: 1.4 }}>{info.fix}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'apps' && (
        <div className="glass-card" style={{ padding: '22px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', marginBottom: '4px' }}>Installed Applications</h3>
          <p style={{ fontSize: '12px', color: '#475569', marginBottom: '18px' }}>Software managed by your organization via Intune</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
            {(device.installedApps || device.installed_apps || ['Microsoft Office 365']).map((app, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '13px 14px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                  {app.includes('Office') ? '📊' : app.includes('Chrome') || app.includes('Firefox') || app.includes('Edge') || app.includes('Arc') ? '🌐' : app.includes('Slack') ? '💬' : app.includes('Zoom') || app.includes('Teams') ? '📹' : app.includes('OneDrive') || app.includes('SharePoint') ? '☁️' : app.includes('VS') || app.includes('Visual') ? '💻' : app.includes('Figma') ? '🎨' : app.includes('Power') ? '📈' : app.includes('Auth') ? '🔑' : '📦'}
                </div>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: '600', color: '#e2e8f0' }}>{app}</div>
                  <div style={{ fontSize: '11px', color: '#334155', marginTop: '2px' }}>Managed by Intune</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'admin' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
          <div className="glass-card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ padding: '4px 10px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)', borderRadius: '6px' }}>
                <span style={{ fontSize: '10.5px', fontWeight: '700', color: '#818cf8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>IT Admin</span>
              </div>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0' }}>Technical Details</h3>
            </div>
            {[
              ['Device ID', device.id || 'DEV-0042'],
              ['Serial Number', device.serial || 'SN-XXXX-HP'],
              ['Intune Enrollment', 'Active'],
              ['MDM Authority', 'Microsoft Intune'],
              ['Policy Assignment', '3 policies applied'],
              ['AAD Join Status', 'Hybrid Azure AD Joined'],
              ['Autopilot', 'Registered'],
              ['Management State', 'Managed'],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: '12px' }}>
                <span style={{ color: '#475569' }}>{label}</span>
                <span style={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '11.5px' }}>{value}</span>
              </div>
            ))}
          </div>
          <div className="glass-card" style={{ padding: '22px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#e2e8f0', marginBottom: '16px' }}>Remote Actions</h3>
            <p style={{ fontSize: '12px', color: '#475569', marginBottom: '16px' }}>Actions you can perform on this device via Intune</p>
            {[
              { label: 'Sync Device', icon: '🔄', desc: 'Force Intune check-in', color: '#3b82f6' },
              { label: 'Remote Lock', icon: '🔒', desc: 'Lock the device screen', color: '#f59e0b' },
              { label: 'Reset Passcode', icon: '🔑', desc: 'Clear device PIN', color: '#6366f1' },
              { label: 'Retire Device', icon: '📤', desc: 'Remove org data', color: '#ef4444' },
            ].map((action, i) => (
              <button key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
                background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '10px', padding: '12px 14px', cursor: 'pointer',
                marginBottom: i < 3 ? '8px' : '0', transition: 'all 0.2s',
                fontFamily: 'Inter, sans-serif', textAlign: 'left',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.025)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
              >
                <span style={{ fontSize: '20px' }}>{action.icon}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: action.color }}>{action.label}</div>
                  <div style={{ fontSize: '11.5px', color: '#475569', marginTop: '1px' }}>{action.desc}</div>
                </div>
                <svg style={{ marginLeft: 'auto', color: '#334155' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
