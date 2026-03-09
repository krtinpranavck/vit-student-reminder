import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  User,
  Home as HomeIcon,
  Utensils,
  Shirt,
  Zap,
  Ticket,
  Bell,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { useAcademics } from '../context/AcademicsContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const { schedule } = useAcademics();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: BookOpen, label: 'Academics', path: '/academics' },
    { icon: Users, label: 'Clubs', path: '/clubs' },
    { icon: Ticket, label: 'Events', path: '/events' },
    ...(user?.isHosteller ? [{ icon: Utensils, label: 'Hostel', path: '/hostel' }] : []),
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const highPriorityTasks = tasks.filter(t => t.priority === 'High').slice(0, 3);
  const upcomingExams = schedule.slice(0, 2); // Assuming sorted

  return (
    <motion.div 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 bottom-0 w-64 glass-dark border-r border-white/5 z-50 flex flex-col p-6 overflow-y-auto overflow-x-hidden no-scrollbar"
    >
      <div className="flex items-center gap-3 mb-12 shrink-0">
        <div className="w-10 h-10 bg-vit-gold rounded-lg flex items-center justify-center">
          <Zap className="text-black" size={24} fill="currentColor" />
        </div>
        <span className="text-xl font-display font-bold tracking-tighter">VIT REMINDER</span>
      </div>

      <div className="flex-1 space-y-2 mb-8">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all group
              ${isActive ? 'bg-vit-gold text-black' : 'text-white/40 hover:text-white hover:bg-white/5'}
            `}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>

      <div className="mb-8 shrink-0">
        <div className="flex items-center gap-2 mb-4 px-4 text-white/40">
          <Bell size={16} />
          <span className="text-xs font-mono uppercase tracking-widest">Notifications</span>
        </div>
        
        <div className="space-y-3 px-2">
          {highPriorityTasks.map(task => (
            <div key={task.id} className="p-3 rounded-xl bg-red-400/10 border border-red-400/20 flex gap-3 cursor-pointer hover:bg-red-400/20 transition-all" onClick={() => navigate('/dashboard')}>
              <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-red-100 line-clamp-1">{task.title}</div>
                <div className="text-[10px] text-red-400/80">Due Soon</div>
              </div>
            </div>
          ))}
          {upcomingExams.map(exam => (
            <div key={`exam-${exam.id}`} className="p-3 rounded-xl bg-vit-gold/10 border border-vit-gold/20 flex gap-3 cursor-pointer hover:bg-vit-gold/20 transition-all" onClick={() => navigate('/academics')}>
              <BookOpen size={16} className="text-vit-gold shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-amber-100 line-clamp-1">{exam.subject} {exam.type}</div>
                <div className="text-[10px] text-vit-gold/80">Upcoming Exam</div>
              </div>
            </div>
          ))}
          {highPriorityTasks.length === 0 && upcomingExams.length === 0 && (
            <div className="text-center text-xs text-white/40 py-2">No new notifications</div>
          )}
        </div>
      </div>

      <div className="pt-6 border-t border-white/5 shrink-0">
        <button 
          onClick={() => { logout(); navigate('/'); }}
          className="flex items-center gap-4 px-4 py-3 w-full text-white/40 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
