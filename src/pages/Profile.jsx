import React, { useState } from 'react';
import { User, Shield, Settings, Bell, ChevronRight, Zap, LogOut, Sun, Moon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sections = [
    { icon: User, label: 'Personal Information', desc: 'Manage your name, email, and student ID.' },
    { icon: Shield, label: 'Privacy & Security', desc: 'Update password and two-factor authentication.' },
    { icon: Bell, label: 'Notifications', desc: 'Configure academic and event alerts.' },
  ];

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div className="profile-wrapper">
      <header className="profile-header">
        <div className="avatar-container">
          <div className="avatar">
            <User size={64} className="icon-muted" />
          </div>
          <div className="pro-badge">
            <Zap size={20} className="icon-dark" fill="currentColor" />
          </div>
        </div>
        <h1 className="user-name">{user?.name || 'Student Name'}</h1>
        <p className="user-email">{user?.email || 'student@vit.edu.in'}</p>
      </header>

      <div className="profile-grid">
        <div className="info-card">
          <h3 className="card-title">Student Status</h3>
          <div className="info-list">
            <div className="info-row">
              <span className="info-label">Registration No.</span>
              <span className="info-value">22BCE0001</span>
            </div>
            <div className="info-row">
              <span className="info-label">Branch</span>
              <span className="info-value">CSE (Core)</span>
            </div>
            <div className="info-row">
              <span className="info-label">Hostel Type</span>
              <span className="info-value">{user?.isHosteller ? 'Hosteller' : 'Day Scholar'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">CGPA</span>
              <span className="info-value text-gold font-bold">9.24</span>
            </div>
          </div>
        </div>

        <div className="info-card">
          <h3 className="card-title">Preferences</h3>
          <div className="preferences-list">
            <div className="preference-item">
              <div className="pref-info-wrapper">
                <div className="pref-icon">
                  <Settings size={20} className="icon-muted" />
                </div>
                <div>
                  <div className="pref-name">Theme Mode</div>
                  <div className="pref-desc">Light / Dark toggle</div>
                </div>
              </div>
              <button 
                onClick={toggleTheme}
                className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
              >
                <div className="toggle-thumb">
                  {isDarkMode ? <Moon size={12} className="icon-dark" fill="currentColor" /> : <Sun size={12} className="icon-dark" fill="currentColor" />}
                </div>
              </button>
            </div>
            
            <button 
              onClick={handleLogout}
              className="logout-btn"
            >
              <LogOut size={18} /> Logout of VIT App
            </button>
          </div>
        </div>
      </div>

      <div className="sections-list">
        {sections.map((section, i) => (
          <div 
            key={i}
            className="section-card group"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="section-icon-wrapper">
              <section.icon size={24} className="section-icon" />
            </div>
            <div className="section-info">
              <h4 className="section-name ">{section.label}</h4>
              <p className="section-desc">{section.desc}</p>
            </div>
            <ChevronRight size={20} className="chevron-icon" />
          </div>
        ))}
      </div>

      <style>{`
        .profile-wrapper {
            max-width: 56rem; /* max-w-4xl */
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 3rem;
            padding-bottom: 3rem;
        }

        .profile-header { text-align: center; }
        
        .avatar-container {
            position: relative;
            display: inline-block;
            margin-bottom: 2rem;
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
        }
        .icon-muted { color: var(--text-muted); }
        .icon-dark { color: #0f172a; } /* slate-900 */
        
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
        .user-email { font-size: 0.875rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); }

        .profile-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
        @media (min-width: 768px) { .profile-grid { grid-template-columns: repeat(2, 1fr); } }

        .info-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            border-radius: 1.5rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .card-title { font-size: 1.25rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 1.5rem; color: var(--text-primary); }

        .info-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .info-row { display: flex; justify-content: space-between; align-items: center; }
        .info-label { font-size: 0.625rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); }
        .info-value { font-size: 0.875rem; font-family: var(--font-mono); color: rgba(255,255,255,0.8); }
        .text-gold { color: var(--color-vit-gold); }

        .preferences-list { display: flex; flex-direction: column; gap: 1rem; }
        .preference-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem;
            border-radius: 1rem;
            background-color: rgba(255,255,255,0.02);
            border: 1px solid rgba(255,255,255,0.1);
        }
        .pref-info-wrapper { display: flex; align-items: center; gap: 1rem; }
        .pref-icon {
            width: 2.5rem;
            height: 2.5rem;
            background-color: var(--bg-color);
            border-radius: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .pref-name { font-size: 0.875rem; font-weight: 600; color: var(--text-primary); }
        .pref-desc { font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 0.25rem; }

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

        .logout-btn {
            width: 100%;
            padding: 1rem;
            border-radius: 0.75rem;
            font-size: 0.875rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            background-color: rgba(239, 68, 68, 0.1); /* red-500/10 */
            color: #f87171; /* red-400 */
            border: none;
            cursor: pointer;
            transition: background-color var(--transition-fast);
            box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.05);
        }
        .logout-btn:hover { background-color: rgba(239, 68, 68, 0.2); }

        .sections-list { display: flex; flex-direction: column; gap: 1rem; }
        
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
        .section-card:hover { border-color: rgba(255,255,255,0.2); transform: translateX(5px); }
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

        .chevron-icon { color: rgba(255,255,255,0.4); transition: color var(--transition-fast); }
        .section-card:hover .chevron-icon { color: var(--color-vit-gold); }
      `}</style>
    </div>
  );
};

export default Profile;
