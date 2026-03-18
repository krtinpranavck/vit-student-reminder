import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  User,
  Utensils,
  Zap,
  Ticket,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut
} from './Icons';

const SidebarDrawer = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Academics', path: '/academics' },
    { icon: Users, label: 'Clubs & Volunteers', path: '/clubs' },
    { icon: Ticket, label: 'Event Hub', path: '/events' },
    ...(user?.isHosteller ? [{ icon: Utensils, label: 'Hostel', path: '/hostel' }] : []),
    { icon: User, label: 'Profile Settings', path: '/profile' },
  ];

  const drawerWidth = isCollapsed ? '88px' : '260px';

  const drawerStyle = {
    backgroundColor: 'var(--bg-card)',
    borderRight: '1px solid var(--border-color)',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--glass-shadow)',
    transition: 'width var(--transition-normal), transform var(--transition-normal)',
    opacity: 1,
    overflowX: 'hidden',
    position: 'sticky',
    top: 0,
    height: 'calc(100vh - 4rem)',
    flexShrink: 0,
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '1.5rem',
    marginBottom: '2rem',
    justifyContent: isCollapsed ? 'center' : 'space-between',
  };

  const logoIconStyle = {
    width: '2.5rem',
    height: '2.5rem',
    backgroundColor: 'var(--color-vit-gold)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#050505',
    flexShrink: 0,
  };

  const linkStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    borderRadius: 'var(--radius-xl)',
    transition: 'all var(--transition-fast)',
    fontWeight: '500',
    textDecoration: 'none',
    width: '100%',
    padding: isCollapsed ? '0.75rem' : '0.75rem 1rem',
    gap: isCollapsed ? '0' : '1rem',
    justifyContent: isCollapsed ? 'center' : 'flex-start',
    backgroundColor: isActive ? 'var(--color-vit-gold)' : 'transparent',
    color: isActive ? '#050505' : 'var(--text-secondary)',
    marginBottom: '0.5rem',
  });

  const activeHoverStyle = {
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
  };

  const footerStyle = {
    marginTop: 'auto',
    padding: '1rem',
    borderTop: '1px solid var(--border-color)',
  };

  const collapseBtnStyle = {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.5rem',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--text-muted)',
    border: 'none',
    cursor: 'pointer',
    transition: 'color var(--transition-fast)',
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className={`sidebar-drawer ${isOpen ? 'open' : ''}`} 
        style={{ ...drawerStyle, width: drawerWidth }}
      >
        <div style={headerStyle}>
          {!isCollapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={logoIconStyle}>
                <Zap size={24} fill="currentColor" />
              </div>
              <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 'bold' }}>VIT REMINDER</span>
            </div>
          )}
          {isCollapsed && (
            <div style={logoIconStyle}>
              <Zap size={24} fill="currentColor" />
            </div>
          )}
          <button 
             onClick={onClose} 
             className="close-btn lg-hidden" 
             style={{ padding: '0.5rem', color: 'var(--text-muted)', border: 'none', background: 'none', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, padding: '0 1rem', overflowY: 'auto' }} className="no-scrollbar">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => { if(window.innerWidth < 1024) onClose(); }}
              style={({ isActive }) => linkStyle(isActive)}
              className="sidebar-link"
            >
              <item.icon size={20} />
              {!isCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </div>
        
        <div style={footerStyle}>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            style={{
              display: 'flex',
              width: '100%',
              alignItems: 'center',
              justifyContent: isCollapsed ? 'center' : 'flex-start',
              gap: isCollapsed ? '0' : '0.5rem',
              padding: isCollapsed ? '0.75rem' : '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(239,68,68,0.1)',
              color: '#f87171',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 'bold',
              marginBottom: '0.75rem',
              transition: 'background-color var(--transition-fast)',
            }}
            className="sidebar-logout-btn"
          >
            <LogOut size={20} />
            {!isCollapsed && <span>Logout</span>}
          </button>
          <button
            onClick={onToggleCollapse}
            className="collapse-btn hidden-mobile"
            style={collapseBtnStyle}
          >
            {isCollapsed ? <ChevronRight size={20} /> : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ChevronLeft size={20} />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Collapse Sidebar</span>
              </div>
            )}
          </button>
          {!isCollapsed && (
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textAlign: 'center', marginTop: '1rem' }}>
              VIT App Vanilla
            </div>
          )}
        </div>
      </div>

      <style>{`
        .sidebar-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 40;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .sidebar-backdrop.open {
          opacity: 1;
          pointer-events: auto;
        }
        
        @media (max-width: 1024px) {
          .sidebar-drawer {
            position: fixed !important;
            left: 0;
            top: 4rem;
            bottom: 0;
            height: calc(100vh - 4rem) !important;
            transform: translateX(-100%);
          }
          .sidebar-drawer.open {
            transform: translateX(0);
          }
          .hidden-mobile { display: none !important; }
        }
        @media (min-width: 1025px) {
          .sidebar-backdrop { display: none; }
          .sidebar-drawer { transform: translateX(0) !important; }
          .lg-hidden { display: none !important; }
        }

        .sidebar-link:hover:not(.active) {
          background-color: var(--bg-secondary) !important;
          color: var(--text-primary) !important;
        }
        .collapse-btn:hover {
          color: var(--text-primary) !important;
        }
        .sidebar-logout-btn:hover {
          background-color: rgba(239,68,68,0.2) !important;
        }
      `}</style>
    </>
  );
};

export default SidebarDrawer;
