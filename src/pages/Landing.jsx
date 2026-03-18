import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Zap, 
  ArrowRight,
  Utensils,
  Users
} from '../components/Icons';

const FloatingCube = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [floatY, setFloatY] = useState(0);
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    
    // Simple float animation logic using requestAnimationFrame
    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        // Float between 0 and -20px over a 4s period (sine wave)
        const newY = Math.sin(elapsed / (4000 / (Math.PI * 2))) * -10 - 10;
        setFloatY(newY);
        animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const cubeStyle = {
    transform: `rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg) translateY(${floatY}px)`,
    transition: 'transform 0.1s ease-out',
    transformStyle: 'preserve-3d',
  };

  const faces = [
    { transform: 'translateZ(100px)', Icon: Calendar, color: 'var(--color-vit-gold)' },
    { transform: 'rotateY(180deg) translateZ(100px)', Icon: Clock, color: 'rgba(255,255,255,0.6)' },
    { transform: 'rotateY(90deg) translateZ(100px)', Icon: CheckCircle2, color: 'rgba(255,255,255,0.6)' },
    { transform: 'rotateY(-90deg) translateZ(100px)', Icon: BookOpen, color: 'rgba(255,255,255,0.6)' },
    { transform: 'rotateX(90deg) translateZ(100px)', Icon: Zap, color: 'var(--color-vit-gold)' },
    { transform: 'rotateX(-90deg) translateZ(100px)', Icon: Users, color: 'rgba(255,255,255,0.6)' },
  ];

  return (
    <div className="cube-container perspective-1000 relative">
      <div className="cube preserve-3d w-full h-full relative" style={cubeStyle}>
        {faces.map((f, i) => (
          <div
            key={i}
            className="cube-face absolute inset-0 glass flex-center overflow-hidden"
            style={{ transform: f.transform, border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <div className="absolute inset-0 bg-gradient-br-white-transparent" />
            <div className="relative z-10">
              <f.Icon size={48} color={f.color} />
            </div>
            <div className="absolute inset-0 opacity-20" 
                 style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
        ))}
      </div>
      <div 
        className="cube-shadow absolute"
        style={{ 
            bottom: '-3rem', left: '50%', transform: 'translateX(-50%)', 
            width: '8rem', height: '2rem', backgroundColor: 'rgba(255,255,255,0.2)', 
            filter: 'blur(1.5rem)', borderRadius: '50%',
            opacity: 1 + floatY / 20 // Shadow fades out slightly as cube goes up
        }}
      />
      <style>{`
        .perspective-1000 { perspective: 1000px; width: 16rem; height: 16rem; }
        .preserve-3d { transform-style: preserve-3d; }
        .bg-gradient-br-white-transparent { background: linear-gradient(to bottom right, rgba(255,255,255,0.1), transparent); }
        .flex-center { display: flex; align-items: center; justify-content: center; }
        .absolute { position: absolute; }
        .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
        .overflow-hidden { overflow: hidden; }
        .z-10 { z-index: 10; }
        .relative { position: relative; }
      `}</style>
    </div>
  );
};

const Landing = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
     const handleScroll = () => {
         const section = document.getElementById('timeline-section');
         if (!section) return;
         
         const rect = section.getBoundingClientRect();
         // Calculate how far we are into the 400vh section
         // Window height = 100vh. Section total height = 400vh.
         // Playable scroll distance is 300vh.
         const start = window.innerHeight;
         const end = -(rect.height - window.innerHeight);
         
         if (rect.top <= start && rect.top >= end) {
             let progress = (rect.top) / (end);
             progress = Math.max(0, Math.min(1, progress));
             setScrollProgress(progress);
         } else if (rect.top > start) {
             setScrollProgress(0);
         } else if (rect.top < end) {
             setScrollProgress(1);
         }
     };

     window.addEventListener('scroll', handleScroll, { passive: true });
     return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const timelineItems = [
    { time: "08:00 AM", title: "Morning Routine", desc: "Check Mess Menu & Laundry Slot", icon: Utensils, bgColor: "rgba(59, 130, 246, 0.2)" },
    { time: "10:00 AM", title: "Digital Control", desc: "Subject-wise Attendance Tracking", icon: BookOpen, bgColor: "rgba(16, 185, 129, 0.2)" },
    { time: "02:00 PM", title: "Task Focus", desc: "Priority-based Deadline Reminders", icon: Zap, bgColor: "rgba(245, 158, 11, 0.2)" },
    { time: "05:00 PM", title: "Campus Pulse", desc: "Club Events & Workshop Alerts", icon: Users, bgColor: "rgba(168, 85, 247, 0.2)" }
  ];

  return (
    <div className="landing-container selection-gold">
      
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-logo">
          <div className="logo-icon-bg">
            <Zap color="#050505" size={24} fill="currentColor" />
          </div>
          <span className="logo-text">VIT REMINDER</span>
        </div>
        <div className="nav-links hidden-mobile">
          <Link to="/login" className="launch-btn glass">Launch App</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-bg-radial" />
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Master Your <br />
              <span className="text-gradient hover:-translate-y-1 block transition-transform">Academic Pulse.</span>
            </h1>
            <p className="hero-desc">
              The centralized hub for VIT students. Track deadlines, manage attendance, and stay connected with campus life.
            </p>
            <Link to="/login" className="get-started-btn">
              Get Started <ArrowRight size={20} />
            </Link>
          </div>
          <div className="hero-visual">
            <FloatingCube />
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Timeline Fake Native Impl */}
      <section id="timeline-section" className="timeline-section" style={{ height: '400vh', backgroundColor: '#050505', position: 'relative' }}>
        <div className="timeline-sticky" style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          
          <div className="timeline-track" style={{ 
              display: 'flex', gap: '6rem', padding: '0 6rem',
              transform: `translateX(-${scrollProgress * 75}%)`,
              transition: 'transform 0.1s ease-out'
          }}>
            <div className="timeline-header" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '600px' }}>
              <h2 className="timeline-title" style={{ fontSize: '4.5rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', letterSpacing: '-0.05em', marginBottom: '1.5rem', lineHeight: 1 }}>
                  A Day in the Life<br /><span style={{ color: 'var(--color-vit-gold)' }}>of a VITian.</span>
              </h2>
            </div>
            
            {timelineItems.map((item, i) => (
              <div key={i} className="timeline-item" style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '450px' }}>
                <div className="timeline-card-glow" style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom right, ${item.bgColor}, transparent)`, filter: 'blur(3rem)', zIndex: 0, opacity: 0.5 }} />
                <div className="timeline-card glass group" style={{ padding: '3rem', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden', zIndex: 1 }}>
                  <span className="timeline-time" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-vit-gold)', fontSize: '0.875rem', marginBottom: '1rem', display: 'block', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      {item.time}
                  </span>
                  <h3 className="timeline-card-title" style={{ fontSize: '2.25rem', fontFamily: 'var(--font-display)', fontWeight: '600', marginBottom: '1rem' }}>{item.title}</h3>
                  <p className="timeline-card-desc" style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.6)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <style>{`
        .landing-container { position: relative; font-family: var(--font-sans); color: var(--text-primary); background-color: #050505; }
        .selection-gold *::selection { background-color: rgba(255,215,0,0.3); }

        .landing-nav {
            position: fixed; top: 0; left: 0; right: 0; z-index: 50; padding: 2rem 1.5rem;
            display: flex; justify-content: space-between; items-align: center;
            background: linear-gradient(to bottom, rgba(0,0,0,0.5), transparent);
            backdrop-filter: blur(4px);
        }
        .nav-logo { display: flex; align-items: center; gap: 0.5rem; }
        .logo-icon-bg { width: 2.5rem; height: 2.5rem; background-color: var(--color-vit-gold); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; }
        .logo-text { font-size: 1.25rem; font-family: var(--font-display); font-weight: bold; letter-spacing: -0.05em; }

        .hidden-mobile { display: flex; align-items: center; gap: 3rem; }
        @media (max-width: 768px) { .hidden-mobile { display: none; } }

        .launch-btn {
            padding: 0.5rem 1.5rem; border-radius: 9999px; font-size: 0.875rem; font-weight: 600; text-decoration: none; color: white;
            transition: all var(--transition-normal); border: 1px solid rgba(255,255,255,0.1);
        }
        .launch-btn:hover { background-color: white; color: black; }

        .hero-section { position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; padding-top: 5rem; }
        .hero-bg-radial { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(255,215,0,0.05), transparent 50%); }
        .hero-container { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; display: grid; grid-template-columns: 1fr; gap: 5rem; align-items: center; }
        @media (min-width: 1024px) { .hero-container { grid-template-columns: 1fr 1fr; } }

        .hero-content { animation: slideInRight 1s ease-out; }
        @keyframes slideInRight { from { transform: translateX(-50px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

        .hero-title { font-size: 4rem; font-family: var(--font-display); font-weight: bold; letter-spacing: -0.05em; line-height: 0.9; margin-bottom: 2rem; }
        @media (min-width: 768px) { .hero-title { font-size: 6rem; } }
        
        .hero-desc { font-size: 1.25rem; color: rgba(255,255,255,0.4); max-width: 32rem; font-weight: 300; line-height: 1.625; margin-bottom: 3rem; }

        .get-started-btn {
            display: inline-flex; items-align: center; gap: 0.75rem; padding: 1rem 2rem; background-color: white; color: black; border-radius: 9999px; font-weight: bold; text-decoration: none;
            transition: background-color var(--transition-normal); align-items: center;
        }
        .get-started-btn:hover { background-color: var(--color-vit-gold); }

        .hero-visual { display: flex; justify-content: center; }

        .timeline-card { transition: transform var(--transition-normal); }
        .timeline-item:hover .timeline-card { transform: translateY(-0.5rem); }
      `}</style>
    </div>
  );
};

export default Landing;
