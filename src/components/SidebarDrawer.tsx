import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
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
  ChevronRight
} from './Icons';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const SidebarDrawer: React.FC<SidebarDrawerProps> = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const { user } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Academics', path: '/academics' },
    { icon: Users, label: 'Clubs & Volunteers', path: '/clubs' },
    { icon: Ticket, label: 'Event Hub', path: '/events' },
    ...(user?.isHosteller ? [{ icon: Utensils, label: 'Hostel', path: '/hostel' }] : []),
    { icon: User, label: 'Profile Settings', path: '/profile' },
  ];

  const drawerContent = (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? 88 : 288 }}
      className="fixed left-0 top-0 bottom-0 bg-slate-900 border-r border-slate-800 z-50 flex flex-col shadow-2xl transition-all duration-300"
    >
      <div className={`flex items-center p-6 mb-8 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
              <Zap className="text-slate-900" size={24} fill="currentColor" />
            </div>
            <span className="text-xl font-display font-bold tracking-tighter text-white">VIT REMINDER</span>
          </div>
        )}
        {isCollapsed && (
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
            <Zap className="text-slate-900" size={24} fill="currentColor" />
          </div>
        )}
        <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors lg:hidden">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 px-4 space-y-2 mb-8 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => { if(window.innerWidth < 1024) onClose(); }}
            className={({ isActive }) => `
              flex items-center rounded-xl transition-all group font-medium
              ${isCollapsed ? 'justify-center p-3' : 'gap-4 px-4 py-3'}
              ${isActive ? 'bg-yellow-400 text-slate-900 shadow-lg shadow-yellow-400/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
            `}
          >
            <item.icon size={20} />
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </div>
      
      <div className="mt-auto p-4 border-t border-slate-800 space-y-4">
        <button 
          onClick={onToggleCollapse}
          className="hidden lg:flex w-full items-center justify-center py-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : (
            <div className="flex items-center gap-2">
              <ChevronLeft size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Collapse Sidebar</span>
            </div>
          )}
        </button>
        {!isCollapsed && (
          <div className="text-[10px] text-slate-500 font-mono text-center">
            VIT App v2.0
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
            />
            {drawerContent}
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block">
        {drawerContent}
      </div>
    </>
  );
};

export default SidebarDrawer;
