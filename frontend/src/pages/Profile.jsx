import { useState } from 'react';
import { User, Mail, Shield, Check } from 'lucide-react';
import { useUser } from '../context/UserContext';

export default function Profile() {
  const { user, updateUser } = useUser();
  const [profileData, setProfileData] = useState(user);
  
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
    setIsSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(profileData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem' }}>User Profile</h1>
      </div>
      
      <div className="glass" style={{ padding: '2rem', maxWidth: '600px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={40} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{profileData.fullName}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{profileData.role}</p>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label><User size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.25rem' }}/> Full Name</label>
            <input 
              type="text" 
              name="fullName"
              value={profileData.fullName} 
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label><Mail size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.25rem' }}/> Email Address</label>
            <input 
              type="email" 
              name="email"
              value={profileData.email} 
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label><Shield size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.25rem' }}/> Role</label>
            <select 
              name="role"
              value={profileData.role}
              onChange={handleChange}
              required
            >
              <option value="System Administrator">System Administrator</option>
              <option value="Inventory Manager">Inventory Manager</option>
              <option value="Warehouse Staff">Warehouse Staff</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            {isSaved && (
              <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                <Check size={16} /> Profile updated successfully!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
