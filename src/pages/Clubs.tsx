import React from 'react';
import { motion } from 'motion/react';
import { Users, Zap, Calendar, ArrowRight, CheckCircle2, Plus } from '../components/Icons';
import { useEvents } from '../context/EventsContext';
import { format } from 'date-fns';

const Clubs = () => {
  const { volunteerHours, events } = useEvents();

  const clubs = [
    { name: 'IEEE VIT', members: '1200+', role: 'Volunteer', following: true, color: 'bg-blue-500' },
    { name: 'ACM VIT', members: '1500+', role: 'Core Member', following: true, color: 'bg-emerald-500' },
    { name: 'GDSC VIT', members: '1000+', role: 'None', following: false, color: 'bg-red-500' },
    { name: 'Dance Club', members: '800+', role: 'Volunteer', following: true, color: 'bg-amber-500' },
  ];

  const compulsoryEvents = events.filter(e => e.isCompulsory);

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-5xl font-display font-bold mb-2 text-white">Club Tracker</h1>
          <p className="text-slate-400 font-light">Monitor your club memberships and volunteer progress.</p>
        </div>
        
        {/* Volunteer Tracker Stat */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex items-center gap-6 shadow-xl min-w-[300px]">
          <div className="w-16 h-16 bg-yellow-400/10 border border-yellow-400/20 rounded-2xl flex items-center justify-center">
            <Zap size={32} className="text-yellow-400" />
          </div>
          <div>
            <div className="text-sm font-mono uppercase tracking-widest text-slate-500 mb-1">Total Volunteer Hours</div>
            <div className="text-4xl font-display font-bold text-white">{volunteerHours}<span className="text-lg text-yellow-400 ml-1 font-mono">HR</span></div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {clubs.map((club, i) => (
          <motion.div 
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-slate-900 border ${club.following ? 'border-yellow-400/30 shadow-[0_0_15px_rgba(250,204,21,0.05)]' : 'border-slate-800'} p-8 rounded-3xl group relative overflow-hidden`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 ${club.color}/10 blur-3xl -z-10`} />
            <div className="flex justify-between items-start mb-12">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                <Users className={club.following ? 'text-yellow-400' : 'text-slate-500'} size={24} />
              </div>
              {club.following ? (
                <div className="text-yellow-400 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
                  <CheckCircle2 size={12} /> Subscribed
                </div>
              ) : (
                <button className="text-slate-500 hover:text-yellow-400 transition-colors">
                  <Plus size={20} />
                </button>
              )}
            </div>
            
            <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-yellow-400 transition-colors">{club.name}</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Members</span>
                <span className="font-mono text-slate-300">{club.members}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Your Role</span>
                <span className={`font-mono font-semibold ${club.role !== 'None' ? 'text-blue-400' : 'text-slate-500'}`}>{club.role}</span>
              </div>
            </div>
            
            <motion.button
              whileHover={{ x: 5 }}
              className="mt-8 flex items-center gap-2 text-sm font-semibold text-yellow-400"
            >
              Manage Registration <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        ))}
      </div>

      <section className="bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-xl">
        <div className="flex items-center gap-3 mb-8">
          <Calendar size={24} className="text-red-400" />
          <h2 className="text-3xl font-display font-bold text-white">Compulsory Club Duties</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {compulsoryEvents.length === 0 ? (
            <div className="col-span-full p-8 text-center text-slate-500 italic">No compulsory duties assigned.</div>
          ) : (
            compulsoryEvents.map((event, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-3xl bg-slate-800/50 border border-red-500/20 hover:border-red-500/50 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-xl">Required</div>
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex flex-col items-center justify-center shrink-0">
                  <span className="text-xl font-display font-bold text-red-400">{format(new Date(event.date), 'dd')}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-500/80">{format(new Date(event.date), 'MMM')}</span>
                </div>
                <div className="flex-1 mt-2">
                  <h4 className="text-lg font-display font-bold mb-1 text-white group-hover:text-red-300 transition-colors line-clamp-1">{event.title}</h4>
                  <div className="text-xs text-slate-400 font-mono mb-2">{event.club_name} • {format(new Date(event.date), 'hh:mm a')}</div>
                  <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 size={12} /> Auto-added to Calendar
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Clubs;
