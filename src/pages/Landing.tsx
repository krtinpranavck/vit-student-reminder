import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Zap, 
  ArrowRight,
  Utensils,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FloatingCube = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-64 h-64 perspective-1000">
      <motion.div
        animate={{
          rotateX: mousePos.y,
          rotateY: mousePos.x,
          y: [0, -20, 0],
        }}
        transition={{
          rotateX: { type: 'spring', stiffness: 50, damping: 20 },
          rotateY: { type: 'spring', stiffness: 50, damping: 20 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        className="w-full h-full relative preserve-3d"
      >
        {[
          'translateZ(100px)',
          'rotateY(180deg) translateZ(100px)',
          'rotateY(90deg) translateZ(100px)',
          'rotateY(-90deg) translateZ(100px)',
          'rotateX(90deg) translateZ(100px)',
          'rotateX(-90deg) translateZ(100px)',
        ].map((transform, i) => (
          <div
            key={i}
            className="absolute inset-0 glass border-white/20 flex items-center justify-center overflow-hidden"
            style={{ transform }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            <div className="relative z-10">
              {i === 0 && <Calendar className="text-vit-gold" size={48} />}
              {i === 1 && <Clock className="text-white/60" size={48} />}
              {i === 2 && <CheckCircle2 className="text-white/60" size={48} />}
              {i === 3 && <BookOpen className="text-white/60" size={48} />}
              {i === 4 && <Zap className="text-vit-gold" size={48} />}
              {i === 5 && <Users className="text-white/60" size={48} />}
            </div>
            <div className="absolute inset-0 opacity-20" 
                 style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
        ))}
      </motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.1, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/20 blur-2xl rounded-full"
      />
    </div>
  );
};

const Landing = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <div className="relative font-sans selection:bg-vit-gold/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-vit-gold rounded-lg flex items-center justify-center">
            <Zap className="text-black" size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-display font-bold tracking-tighter">VIT REMINDER</span>
        </div>
        <div className="hidden md:flex items-center gap-12">
          <Link to="/login" className="px-6 py-2 glass rounded-full text-sm font-semibold hover:bg-white hover:text-black transition-all">
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,215,0,0.05),transparent_50%)]" />
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1 }}>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8">
              Master Your <br />
              <span className="text-gradient">Academic Pulse.</span>
            </h1>
            <p className="text-xl text-white/40 max-w-lg font-light leading-relaxed mb-12">
              The centralized hub for VIT students. Track deadlines, manage attendance, and stay connected with campus life.
            </p>
            <Link to="/login" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-vit-gold transition-colors">
              Get Started <ArrowRight size={20} />
            </Link>
          </motion.div>
          <div className="flex justify-center">
            <FloatingCube />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={targetRef} className="relative h-[400vh] bg-black">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-24 px-24">
            <div className="flex flex-col justify-center min-w-[600px]">
              <h2 className="text-7xl font-display font-bold tracking-tighter mb-6">A Day in the Life<br /><span className="text-vit-gold">of a VITian.</span></h2>
            </div>
            {[
              { time: "08:00 AM", title: "Morning Routine", desc: "Check Mess Menu & Laundry Slot", icon: Utensils, color: "from-blue-500/20" },
              { time: "10:00 AM", title: "Digital Control", desc: "Subject-wise Attendance Tracking", icon: BookOpen, color: "from-emerald-500/20" },
              { time: "02:00 PM", title: "Task Focus", desc: "Priority-based Deadline Reminders", icon: Zap, color: "from-amber-500/20" },
              { time: "05:00 PM", title: "Campus Pulse", desc: "Club Events & Workshop Alerts", icon: Users, color: "from-purple-500/20" }
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col justify-center min-w-[450px]">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-transparent blur-3xl -z-10 opacity-50`} />
                <div className="glass p-12 rounded-3xl border-white/10 relative overflow-hidden group">
                  <span className="font-mono text-vit-gold text-sm mb-4 block tracking-widest uppercase">{item.time}</span>
                  <h3 className="text-4xl font-display font-semibold mb-4">{item.title}</h3>
                  <p className="text-lg text-white/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
