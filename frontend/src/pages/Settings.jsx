import { Settings as SettingsIcon, Bell, Lock } from 'lucide-react';
import { useUser } from '../context/UserContext';

export default function Settings() {
  const { theme, setTheme } = useUser();

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem' }}>Settings</h1>
      </div>
      
      <div className="glass" style={{ padding: '2rem', maxWidth: '800px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <SettingsIcon size={20} className="text-accent" /> General Preferences
        </h3>
        <form>
          <div className="form-group">
            <label>System Theme</label>
            <select value={theme} onChange={handleThemeChange}>
              <option value="dark">Dark Mode</option>
              <option value="light">Light Mode</option>
            </select>
          </div>
          <div className="form-group">
            <label>Default Currency</label>
            <select defaultValue="usd">
              <option value="usd">USD ($)</option>
              <option value="eur">EUR (€)</option>
              <option value="gbp">GBP (£)</option>
            </select>
          </div>
          
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '2rem 0 1.5rem 0' }}>
            <Bell size={20} className="text-accent" /> Notifications
          </h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
            <input type="checkbox" id="low-stock-alert" defaultChecked style={{ width: 'auto' }} />
            <label htmlFor="low-stock-alert" style={{ margin: 0 }}>Enable Low Stock Alerts</label>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
            <input type="checkbox" id="email-digest" style={{ width: 'auto' }} />
            <label htmlFor="email-digest" style={{ margin: 0 }}>Receive Weekly Email Digest</label>
          </div>

          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '2rem 0 1.5rem 0' }}>
            <Lock size={20} className="text-accent" /> Security
          </h3>
          <div className="form-group">
            <label>Change Password</label>
            <input type="password" placeholder="New Password" style={{ marginBottom: '0.5rem' }} />
            <input type="password" placeholder="Confirm New Password" />
          </div>

          <button type="button" className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => alert("Settings saved!")}>
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}
