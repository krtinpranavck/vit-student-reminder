import React, { useState, useContext } from 'react';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import SidebarDrawer from './SidebarDrawer';
import NotificationDrawer from './NotificationDrawer';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { Menu, Zap, Bell, User } from './Icons';
import { ThemeContext } from '../App';

const Layout = () => {
  const { user, loading, profilePic } = useAuth();
  const { tasks } = useTasks();
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const highPriorityCount = tasks.filter(t => t.priority === 'High').length;

  if (loading) return <div className="full-center min-h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  const layoutStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-color)',
    color: 'var(--text-primary)',
    transition: 'var(--transition-normal)'
  };

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '4rem',
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-color)',
    zIndex: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 1.5rem',
  };

  const navLeftStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  };

  const navRightStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  };

  const logoIconStyle = {
    width: '2rem',
    height: '2rem',
    backgroundColor: 'var(--color-vit-gold)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#050505',
    transition: 'all 0.3s'
  };

  const menuBtnStyle = {
    padding: '0.5rem',
    marginLeft: '-0.5rem',
    color: 'var(--text-muted)',
    transition: 'color 0.2s',
  };

  const notifBtnStyle = {
    position: 'relative',
    padding: '0.5rem',
    color: 'var(--text-muted)',
    transition: 'color 0.2s',
  };

  const badgeStyle = {
    position: 'absolute',
    top: '6px',
    right: '6px',
    width: '10px',
    height: '10px',
    backgroundColor: 'var(--error-color)',
    borderRadius: '50%',
    border: '2px solid var(--bg-color)',
  };

  const profileIconStyle = {
    width: '2rem',
    height: '2rem',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'border-color 0.2s',
  };

  const mainStyle = {}; // Replaced by .main-content in css

  const logoTextStyle = {
    fontSize: '1.125rem',
    fontWeight: '700',
    letterSpacing: '-0.05em',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-display)',
  };

  return (
    <div style={layoutStyle}>

      {/* Top Navbar */}
      <nav style={navStyle}>
        <div style={navLeftStyle}>
          <button
            onClick={() => setIsSidebarOpen(true)}
            style={menuBtnStyle}
            title="Open Menu"
            className="lg-hidden" // Requires CSS media query for true hiding, simpler inline for now. Assuming handled in SidebarDrawer logic.
          >
            <Menu size={24} />
          </button>

          <div style={{ ...navLeftStyle, gap: '0.75rem' }}>
            <div style={logoIconStyle}>
              <Zap size={18} fill="currentColor" />
            </div>
            <span style={logoTextStyle}>VIT REMINDER</span>
          </div>
        </div>

        <div style={navRightStyle}>

          <button onClick={toggleTheme} style={{...menuBtnStyle, display: 'flex', alignItems: 'center', gap: '0.5rem'}} title="Toggle Dark Mode">
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Mode</span>
            <div style={{
              width: '20px', height: '20px', borderRadius: '50%',
              border: `2px solid var(--text-muted)`,
              background: darkMode ? 'var(--text-primary)' : 'transparent',
              transition: 'all 0.3s'
            }} />
          </button>

          <button
            onClick={() => setIsNotifOpen(true)}
            style={notifBtnStyle}
          >
            <Bell size={24} />
            {highPriorityCount > 0 && (
              <span style={badgeStyle} />
            )}
          </button>

          <div
            style={profileIconStyle}
            onClick={() => navigate('/profile')}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-vit-gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
          >
            {profilePic
              ? <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              : <User size={16} color="var(--text-muted)" />
            }
          </div>
        </div>
      </nav>

      <div className="layout-body">
        {/* Sidebar */}
        <SidebarDrawer
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />

        {/* Main Content Area */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (max-width: 1024px) {
           .lg-hidden { display: block !important; }
        }
        @media (min-width: 1025px) {
           .lg-hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default Layout;
