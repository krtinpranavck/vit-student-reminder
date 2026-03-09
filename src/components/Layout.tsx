import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import SidebarDrawer from './SidebarDrawer';
import NotificationDrawer from './NotificationDrawer';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { Menu, Zap, Bell, User } from './Icons';

const Layout = () => {
  const { user, loading } = useAuth();
  const { tasks } = useTasks();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  const highPriorityCount = tasks.filter(t => t.priority === 'High').length;

  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-30 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors lg:hidden"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 bg-yellow-400 rounded-md flex items-center justify-center transition-all ${isSidebarCollapsed ? 'lg:translate-x-12' : ''}`}>
              <Zap className="text-slate-900" size={18} fill="currentColor" />
            </div>
            <span className={`text-lg font-display font-bold tracking-tighter text-white transition-all ${isSidebarCollapsed ? 'lg:opacity-0 lg:-translate-x-4' : ''}`}>VIT REMINDER</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsNotifOpen(true)}
            className="relative p-2 text-slate-400 hover:text-white transition-colors group"
          >
            <Bell size={24} />
            {highPriorityCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border border-slate-900 animate-pulse" />
            )}
          </button>
          
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
            <User size={16} className="text-slate-400" />
          </div>
        </div>
      </nav>

      {/* Sidebar renamed and updated */}
      <SidebarDrawer 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />

      <main className={`pt-24 pb-12 px-6 max-w-7xl mx-auto transition-all duration-300 ${isSidebarCollapsed ? 'lg:pl-28' : 'lg:pl-80'}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
