import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import CreateAccountPage from './pages/CreateAccountPage.jsx';
import ConnectMicrosoftPage from './pages/ConnectMicrosoftPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import DevicesPage from './pages/DevicesPage.jsx';
import DeviceDetailsPage from './pages/DeviceDetailsPage.jsx';
import SearchPage from './pages/SearchPage.jsx';

export default function App() {
  const [authPage, setAuthPage] = useState('login'); // login | create-account | connect-microsoft
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedDevice, setSelectedDevice] = useState(null);

  const handleLogin = () => setIsAuthenticated(true);

  const handleNavigate = (page, data) => {
    if (page === 'device-details') {
      setSelectedDevice(data);
    }
    setActivePage(page);
  };

  // Auth flow
  if (!isAuthenticated) {
    if (authPage === 'login') {
      return <LoginPage onLogin={handleLogin} onNavigate={setAuthPage} />;
    }
    if (authPage === 'create-account') {
      return <CreateAccountPage onLogin={handleLogin} onNavigate={setAuthPage} />;
    }
    if (authPage === 'connect-microsoft') {
      return <ConnectMicrosoftPage onLogin={handleLogin} />;
    }
  }

  return (
    <div className="app-bg" style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />
      <main style={{
        marginLeft: '240px',
        flex: 1,
        minHeight: '100vh',
        overflowY: 'auto',
      }}>
        {activePage === 'dashboard' && <DashboardPage onNavigate={handleNavigate} />}
        {activePage === 'devices' && <DevicesPage onNavigate={handleNavigate} />}
        {activePage === 'device-details' && (
          <DeviceDetailsPage
            device={selectedDevice}
            onBack={() => setActivePage('devices')}
          />
        )}
        {activePage === 'search' && <SearchPage onNavigate={handleNavigate} />}
        {activePage === 'alerts' && <AlertsPlaceholder onNavigate={handleNavigate} />}
        {activePage === 'reports' && <ReportsPlaceholder />}
        {activePage === 'settings' && <SettingsPlaceholder />}
      </main>
    </div>
  );
}

// Placeholder pages for nav items not yet built
function AlertsPlaceholder({ onNavigate }) {
  return (
    <div style={{ padding: '28px 32px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em', marginBottom: '6px' }}>Alerts</h1>
      <p style={{ color: '#475569', fontSize: '13px' }}>Security and compliance alerts for your organization.</p>
    </div>
  );
}

function ReportsPlaceholder() {
  return (
    <div style={{ padding: '28px 32px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em', marginBottom: '6px' }}>Reports</h1>
      <p style={{ color: '#475569', fontSize: '13px' }}>Device health and compliance reports.</p>
    </div>
  );
}

function SettingsPlaceholder() {
  return (
    <div style={{ padding: '28px 32px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#f1f5f9', letterSpacing: '-0.03em', marginBottom: '6px' }}>Settings</h1>
      <p style={{ color: '#475569', fontSize: '13px' }}>Organization and integration settings.</p>
    </div>
  );
}
