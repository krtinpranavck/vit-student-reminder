import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Shirt, Clock, CheckCircle2, AlertCircle, Calendar as CalendarIcon, Coffee, Zap } from '../components/Icons';

const Hostel = () => {
  const messMenu = [
    { day: 'Monday', breakfast: 'Idli, Sambar', lunch: 'Rice, Dal, Veg', dinner: 'Roti, Paneer' },
    { day: 'Tuesday', breakfast: 'Poha', lunch: 'Rice, Rajma', dinner: 'Roti, Mix Veg' },
    { day: 'Wednesday', breakfast: 'Upma', lunch: 'Rice, Sambhar', dinner: 'Roti, Chicken/Paneer' },
    { day: 'Thursday', breakfast: 'Aloo Paratha', lunch: 'Rice, Kadi', dinner: 'Roti, Chana Masala' },
    { day: 'Friday', breakfast: 'Dosa', lunch: 'Rice, Dal Fry', dinner: 'Roti, Veg Kofta' },
  ];

  const laundrySlots = [
    { time: '08:00 AM', status: 'Available', color: 'text-emerald-400' },
    { time: '10:00 AM', status: 'Booked', color: 'text-red-400' },
    { time: '12:00 PM', status: 'Available', color: 'text-emerald-400' },
    { time: '02:00 PM', status: 'In Progress', color: 'text-amber-400' },
    { time: '04:00 PM', status: 'Available', color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl font-display font-bold mb-2">Hostel Life</h1>
        <p className="text-white/40 font-light">Manage your mess menu and laundry schedule.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Mess Menu */}
        <section className="lg:col-span-2">
          <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-4">
            <Utensils className="text-vit-gold" size={32} />
            Mess Menu
          </h2>
          <div className="space-y-4">
            {messMenu.map((menu, i) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl border-white/10 flex flex-col md:flex-row justify-between gap-8 group hover:border-white/20 transition-all"
              >
                <div className="w-32">
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Day</span>
                  <div className="text-2xl font-display font-bold group-hover:text-vit-gold transition-colors">{menu.day}</div>
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Breakfast</span>
                    <div className="text-sm font-medium">{menu.breakfast}</div>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Lunch</span>
                    <div className="text-sm font-medium">{menu.lunch}</div>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Dinner</span>
                    <div className="text-sm font-medium">{menu.dinner}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Laundry Slots */}
        <section>
          <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-4">
            <Shirt className="text-vit-gold" size={32} />
            Laundry
          </h2>
          <div className="glass p-8 rounded-3xl border-white/10">
            <div className="space-y-6">
              {laundrySlots.map((slot, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-4">
                    <Clock size={18} className="text-white/40" />
                    <span className="text-lg font-display font-semibold">{slot.time}</span>
                  </div>
                  <span className={`text-xs font-mono uppercase tracking-widest ${slot.color}`}>{slot.status}</span>
                </div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-white text-black rounded-xl font-bold hover:bg-vit-gold transition-colors mt-8"
            >
              Book Slot
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Hostel;
