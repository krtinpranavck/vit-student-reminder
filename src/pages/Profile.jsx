import React, { useState, useRef } from 'react';
import { User, Shield, Bell, Zap, Sun, Moon, Edit2, Check, X } from '../components/Icons';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(
    document.body.classList.contains('dark-mode') || true
  );
  const [isEditing, setIsEditing] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [editData, setEditData] = useState({
    name: user?.name || 'Krtin Pranav CK',  
    email: user?.email || 'krtinpranav.c2024@vitstudent.ac.in',
    regNo: '22BCE0001',
    department: 'CSC AIML',
    year: '2nd Year',
    block: 'D2',
    roomNo: '1507',
    cgpa: '9.24',
  });
  const [savedData, setSavedData] = useState({ ...editData });
  const fileInputRef = useRef(null);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.body.classList.add('dark-mode');
      document.documentElement.classList.add('dark');
    } else {
      document.body.classList.remove('dark-mode');
      document.documentElement.classList.remove('dark');
    }
  };

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSavedData({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...savedData });
    setIsEditing(false);
  };

  const sections = [
    { icon: User, label: 'Personal Information', desc: 'Manage your name, email, and student ID.' },
    { icon: Shield, label: 'Privacy & Security', desc: 'Update password and two-factor authentication.' },
    { icon: Bell, label: 'Notifications', desc: 'Configure academic and event alerts.' },
  ];

  return (
    <div className="profile-wrapper">
      {/* Header */}
      <header className="profile-header">
        <div className="avatar-container" onClick={() => fileInputRef.current.click()}>
          <div className="avatar">
            {profilePic
              ? <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              : <User size={64} className="icon-muted" />
            }
            <div className="avatar-overlay">
              <span style={{ fontSize: '1.2rem' }}>📷</span>
              <span>Change Photo</span>
            </div>
          </div>
          <div className="pro-badge">
            <Zap size={20} className="icon-dark" fill="currentColor" />
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handlePicChange}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <h1 className="user-name">{isEditing ? editData.name : savedData.name}</h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.375rem 0.875rem', borderRadius: '0.5rem',
                  border: '1px solid var(--color-vit-gold)', color: 'var(--color-vit-gold)',
                  background: 'transparent', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                }}
              >
                <Edit2 size={14} /> Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.375rem 0.875rem', borderRadius: '0.5rem',
                    background: 'var(--color-vit-gold)', color: '#0f172a',
                    border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                  }}
                >
                  <Check size={14} /> Save
                </button>
                <button
                  onClick={handleCancel}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.375rem 0.875rem', borderRadius: '0.5rem',
                    border: '1px solid var(--border-color)', color: 'var(--text-muted)',
                    background: 'transparent', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
                  }}
                >
                  <X size={14} /> Cancel
                </button>
              </>
            )}
          </div>
        </div>
        <p className="user-email">{isEditing ? editData.email : savedData.email}</p>
      </header>

      {/* Personal Info Card */}
      <div className="info-card">
        <h3 className="card-title">Personal Info</h3>
        <div className="info-grid">
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { label: 'Name', key: 'name' },
              { label: 'Email', key: 'email' },
              { label: 'Registration No.', key: 'regNo' },
              { label: 'Department', key: 'department' },
              { label: 'Year of Study', key: 'year' },
            ].map(({ label, key }) => (
              <div key={key} className="info-row">
                <span className="info-label">{label}</span>
                {isEditing ? (
                  <input
                    className="edit-input"
                    value={editData[key]}
                    onChange={e => setEditData(prev => ({ ...prev, [key]: e.target.value }))}
                  />
                ) : (
                  <span className="info-value">{savedData[key]}</span>
                )}
              </div>
            ))}
          </div>
          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="info-row">
              <span className="info-label">CGPA</span>
              {isEditing ? (
                <input
                  className="edit-input"
                  value={editData.cgpa}
                  onChange={e => setEditData(prev => ({ ...prev, cgpa: e.target.value }))}
                />
              ) : (
                <span className="info-value text-gold font-bold">{savedData.cgpa}</span>
              )}
            </div>
            {user?.isHosteller && (
              <>
                <div className="info-row">
                  <span className="info-label">Block</span>
                  {isEditing ? (
                    <input
                      className="edit-input"
                      value={editData.block}
                      onChange={e => setEditData(prev => ({ ...prev, block: e.target.value }))}
                    />
                  ) : (
                    <span className="info-value">{savedData.block}</span>
                  )}
                </div>
                <div className="info-row">
                  <span className="info-label">Room No.</span>
                  {isEditing ? (
                    <input
                      className="edit-input"
                      value={editData.roomNo}
                      onChange={e => setEditData(prev => ({ ...prev, roomNo: e.target.value }))}
                    />
                  ) : (
                    <span className="info-value">{savedData.roomNo}</span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Preferences Card */}
      <div className="info-card" style={{ maxHeight: '80px', display: 'flex', alignItems: 'center', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>Theme</span>
          <button
            onClick={toggleTheme}
            className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
          >
            <div className="toggle-thumb">
              {isDarkMode
                ? <Moon size={12} className="icon-dark" fill="currentColor" />
                : <Sun size={12} className="icon-dark" fill="currentColor" />
              }
            </div>
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="sections-list">
        {sections.map((section, i) => (
          <div
            key={i}
            className="section-card"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="section-icon-wrapper">
              <section.icon size={24} className="section-icon" />
            </div>
            <div className="section-info">
              <h4 className="section-name">{section.label}</h4>
              <p className="section-desc">{section.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .profile-wrapper {
            max-width: 56rem;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            padding-bottom: 3rem;
        }

        .profile-header { text-align: center; }

        .avatar-container {
            position: relative;
            display: inline-block;
            margin-bottom: 1.5rem;
            cursor: pointer;
        }
        .avatar {
            width: 8rem;
            height: 8rem;
            border-radius: 50%;
            background-color: var(--bg-secondary);
            border: 2px solid var(--color-vit-gold);
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            box-shadow: 0 0 30px rgba(250, 204, 21, 0.2);
            position: relative;
        }
        .icon-muted { color: var(--text-muted); }
        .icon-dark { color: #0f172a; }

        .avatar-overlay {
            position: absolute; inset: 0; border-radius: 50%;
            background: rgba(0,0,0,0.5); display: flex;
            flex-direction: column; align-items: center;
            justify-content: center; opacity: 0;
            transition: opacity 0.2s; cursor: pointer;
            color: var(--text-primary); font-size: 0.7rem; font-weight: 600;
            gap: 0.25rem;
        }
        .avatar-container:hover .avatar-overlay { opacity: 1; }

        .pro-badge {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 2.5rem;
            height: 2.5rem;
            background-color: var(--color-vit-gold);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 4px solid var(--bg-color);
            box-shadow: 0 10px 15px -3px rgba(250, 204, 21, 0.2);
        }

        .user-name { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .user-email { font-size: 0.875rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-top: 0.5rem; }

        .info-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            border-radius: 1.5rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .card-title { font-size: 1.25rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 1.5rem; color: var(--text-primary); }

        .info-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        @media (min-width: 768px) { .info-grid { grid-template-columns: repeat(2, 1fr); } }

        .info-row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
        .info-label { font-size: 0.625rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); flex-shrink: 0; }
        .info-value { font-size: 0.875rem; font-family: var(--font-mono); color: var(--text-primary); }
        .text-gold { color: var(--color-vit-gold); }

        .edit-input {
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            border-radius: 0.5rem;
            padding: 0.375rem 0.75rem;
            font-size: 0.875rem;
            width: 100%;
            font-family: var(--font-mono);
        }
        .edit-input:focus {
            outline: none;
            border-color: var(--color-vit-gold);
        }

        .theme-toggle {
            width: 3.5rem;
            height: 2rem;
            background-color: var(--bg-color);
            border-radius: 9999px;
            padding: 0.25rem;
            position: relative;
            cursor: pointer;
            border: 1px solid var(--border-color);
            transition: background-color var(--transition-fast);
        }
        .toggle-thumb {
            width: 1.5rem;
            height: 1.5rem;
            background-color: var(--color-vit-gold);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 6px -1px rgba(250, 204, 21, 0.2);
            transition: transform var(--transition-normal);
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
        }
        .theme-toggle.dark .toggle-thumb { transform: translate(1.5rem, -50%); }
        .theme-toggle.light .toggle-thumb { transform: translate(0, -50%); }

        .sections-list { display: flex; flex-direction: column; gap: 0.75rem; }

        .section-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 1.5rem;
            border-radius: 1rem;
            display: flex;
            align-items: center;
            gap: 1.5rem;
            cursor: pointer;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            transition: all var(--transition-normal);
            animation: slideLeft 0.5s ease-out backwards;
        }
        .section-card:hover { border-color: var(--border-color); transform: translateX(5px); }
        @keyframes slideLeft { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

        .section-icon-wrapper {
            width: 3rem;
            height: 3rem;
            border-radius: 0.75rem;
            background-color: var(--bg-color);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all var(--transition-fast);
        }
        .section-icon { color: var(--text-muted); transition: color var(--transition-fast); }
        .section-card:hover .section-icon-wrapper { background-color: var(--color-vit-gold); box-shadow: 0 0 15px rgba(250, 204, 21, 0.3); }
        .section-card:hover .section-icon { color: #0f172a; }

        .section-info { flex: 1; }
        .section-name {
            font-size: 1.125rem;
            font-family: var(--font-display);
            font-weight: bold;
            color: var(--text-primary);
            transition: color var(--transition-fast);
        }
        .section-card:hover .section-name { color: var(--color-vit-gold); }
        .section-desc { font-size: 0.875rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 0.25rem; }
      `}</style>
    </div>
  );
};

export default Profile;
