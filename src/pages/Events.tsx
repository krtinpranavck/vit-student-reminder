import React from 'react';
import { motion } from 'motion/react';
import { useEvents } from '../context/EventsContext';
import { Calendar, MapPin, Clock, Plus, CheckCircle2 } from '../components/Icons';
import { format } from 'date-fns';

const Events = () => {
  const { events, registeredEventIds, registerEvent, loading } = useEvents();

  if (loading) return <div className="p-12 text-center text-slate-500">Loading events...</div>;

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl font-display font-bold mb-2 text-white">Event Hub</h1>
        <p className="text-slate-400 font-light">Discover and register for upcoming university events and workshops.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {events.length === 0 ? (
          <div className="col-span-full bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center text-slate-500">
            No upcoming events found.
          </div>
        ) : (
          events.map((event, i) => {
            const isRegistered = registeredEventIds.has(event.id);
            return (
              <motion.div 
                key={event.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between group relative overflow-hidden shadow-xl"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 blur-3xl -z-10" />
                
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-800 text-yellow-400">
                      {event.club_name}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-yellow-400 transition-colors">{event.title}</h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Clock size={16} className="text-slate-500" />
                      {format(new Date(event.date), 'MMM dd, yyyy • hh:mm a')}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <MapPin size={16} className="text-slate-500" />
                      {event.location}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={!isRegistered ? { scale: 1.02 } : {}}
                  whileTap={!isRegistered ? { scale: 0.98 } : {}}
                  onClick={() => !isRegistered && registerEvent(event)}
                  disabled={isRegistered}
                  className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg ${
                    isRegistered 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-none'
                      : 'bg-yellow-400 text-slate-900 hover:bg-yellow-300 shadow-yellow-400/20'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <CheckCircle2 size={18} /> Registered
                    </>
                  ) : (
                    <>
                      <Plus size={18} /> Register Now
                    </>
                  )}
                </motion.button>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Events;
