import { useState, useRef, useEffect } from 'react';
import { Bell, User, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Navbar() {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useUser();

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleAction = (e, action) => {
    e.stopPropagation();
    setShowProfileDropdown(false);
    
    if (action === 'profile') {
      navigate('/profile');
    } else if (action === 'settings') {
      navigate('/settings');
    } else if (action === 'logout') {
      navigate('/');
    }
  };

  return (
    <div className="navbar glass" style={{ borderRadius: '0', borderBottom: '1px solid var(--border)', position: 'relative' }}>
      <div className="search-bar">
        {/* We can add global search here later */}
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        
        {/* Notifications Dropdown */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <Bell 
            size={20} 
            style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileDropdown(false);
            }} 
          />
          {showNotifications && (
            <div className="glass" style={{
              position: 'absolute',
              top: '150%',
              right: '-10px',
              width: '250px',
              padding: '1rem',
              background: 'var(--bg-secondary)',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <h4 style={{ margin: 0, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)', color: 'var(--text-primary)' }}>Notifications</h4>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
                No new notifications.
              </p>
            </div>
          )}
        </div>
        
        {/* Profile Dropdown */}
        <div 
          ref={profileRef}
          style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
          onClick={() => {
            setShowProfileDropdown(!showProfileDropdown);
            setShowNotifications(false);
          }}
        >
          <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={18} color="white" />
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{user.fullName}</span>

          {showProfileDropdown && (
            <div className="glass" style={{
              position: 'absolute',
              top: '120%',
              right: 0,
              width: '180px',
              padding: '0.5rem 0',
              background: 'var(--bg-secondary)',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'visible'
            }}>
              <div onClick={(e) => handleAction(e, 'profile')} style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }} className="dropdown-item">
                <User size={16} /> Profile
              </div>
              <div onClick={(e) => handleAction(e, 'settings')} style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }} className="dropdown-item">
                <Settings size={16} /> Settings
              </div>
              <div style={{ borderTop: '1px solid var(--border)', margin: '0.5rem 0' }}></div>
              <div onClick={(e) => handleAction(e, 'logout')} style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }} className="dropdown-item">
                <LogOut size={16} /> Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
