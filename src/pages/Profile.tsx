import React, { useState } from 'react';
import { motion } from 'motion/react';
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

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      <header className="text-center">
        <div className="relative inline-block mb-8">
          <div className="w-32 h-32 rounded-full bg-slate-900 border-2 border-yellow-400 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(250,204,21,0.2)]">
            <User size={64} className="text-slate-500" />
          </div>
          <div className="absolute bottom-0 right-0 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-slate-950 shadow-lg shadow-yellow-400/20">
            <Zap size={20} className="text-slate-900" fill="currentColor" />
          </div>
        </div>
        <h1 className="text-5xl font-display font-bold mb-2 text-white">{user?.name}</h1>
        <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">{user?.email}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-display font-bold mb-6 text-white">Student Status</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider text-[10px]">Registration No.</span>
              <span className="font-mono text-sm text-slate-300">22BCE0001</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider text-[10px]">Branch</span>
              <span className="font-mono text-sm text-slate-300">CSE (Core)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider text-[10px]">Hostel Type</span>
              <span className="font-mono text-sm text-slate-300">{user?.isHosteller ? 'Hosteller' : 'Day Scholar'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-sm font-semibold uppercase tracking-wider text-[10px]">CGPA</span>
              <span className="font-mono text-sm font-bold text-yellow-400">9.24</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-display font-bold mb-6 text-white">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/50 border border-slate-700">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                  <Settings size={20} className="text-slate-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Theme Mode</div>
                  <div className="text-xs text-slate-500 font-mono mt-1">Light / Dark toggle</div>
                </div>
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-14 h-8 bg-slate-950 rounded-full p-1 relative transition-colors border border-slate-800"
              >
                <motion.div 
                  animate={{ x: isDarkMode ? 24 : 0 }}
                  className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-md shadow-yellow-400/20"
                >
                  {isDarkMode ? <Moon size={12} className="text-slate-900" fill="currentColor" /> : <Sun size={12} className="text-slate-900" fill="currentColor" />}
                </motion.div>
              </button>
            </div>
            
            <button 
              onClick={handleLogout}
              className="w-full py-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 shadow-lg shadow-red-500/5"
            >
              <LogOut size={18} /> Logout of VIT App
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((section, i) => (
          <motion.div 
            key={i}
            whileHover={{ x: 5 }}
            className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-6 cursor-pointer group shadow-lg hover:border-slate-700 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-slate-900 group-hover:shadow-[0_0_15px_rgba(250,204,21,0.3)] transition-all">
              <section.icon size={24} className="text-slate-500 group-hover:text-slate-900 transition-colors" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-display font-bold text-white group-hover:text-yellow-400 transition-colors">{section.label}</h4>
              <p className="text-sm text-slate-500 font-mono mt-1">{section.desc}</p>
            </div>
            <ChevronRight size={20} className="text-slate-600 group-hover:text-yellow-400 transition-colors" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
