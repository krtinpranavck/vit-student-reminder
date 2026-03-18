import React from 'react';
import { Users, Zap, Calendar, ArrowRight, CheckCircle2, Plus } from '../components/Icons';
import { useEvents } from '../context/EventsContext';

// Native Date Formatters
const formatDate = (dateString, formatType) => {
  const d = new Date(dateString);
  if (formatType === 'dd') {
    return d.toLocaleDateString('en-US', { day: '2-digit' });
  }
  if (formatType === 'MMM') {
    return d.toLocaleDateString('en-US', { month: 'short' });
  }
  if (formatType === 'time') {
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  }
  return d.toLocaleDateString();
};

const Clubs = () => {
  const { volunteerHours, events } = useEvents();

  const clubs = [
    { name: 'IEEE VIT', members: '1200+', role: 'Volunteer', following: true, colorVar: '#3b82f6' },
    { name: 'ACM VIT', members: '1500+', role: 'Core Member', following: true, colorVar: '#10b981' },
    { name: 'GDSC VIT', members: '1000+', role: 'None', following: false, colorVar: '#ef4444' },
    { name: 'Dance Club', members: '800+', role: 'Volunteer', following: true, colorVar: '#f59e0b' },
  ];

  const compulsoryEvents = events.filter(e => e.isCompulsory);

  return (
    <div className="page-wrapper">
      <header className="clubs-header">
        <div>
          <h1 className="page-title">Club Tracker</h1>
          <p className="page-subtitle">Monitor your club memberships and volunteer progress.</p>
        </div>
        
        {/* Volunteer Tracker Stat */}
        <div className="volunteer-stat-card">
          <div className="volunteer-icon-wrapper">
            <Zap size={32} color="var(--color-vit-gold)" />
          </div>
          <div>
            <div className="volunteer-label">Total Volunteer Hours</div>
            <div className="volunteer-value">{volunteerHours}<span className="volunteer-unit">HR</span></div>
          </div>
        </div>
      </header>

      <div className="clubs-grid">
        {clubs.map((club, i) => (
          <div 
            key={i}
            className={`club-card ${club.following ? 'following' : ''}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="club-bg-glow" style={{ backgroundColor: club.colorVar }} />
            <div className="club-card-header">
              <div className="club-icon-wrapper">
                <Users color={club.following ? 'var(--color-vit-gold)' : 'var(--text-muted)'} size={24} />
              </div>
              {club.following ? (
                <div className="subscribed-badge">
                  <CheckCircle2 size={12} /> Subscribed
                </div>
              ) : (
                <button className="add-btn">
                  <Plus size={20} />
                </button>
              )}
            </div>
            
            <h3 className="club-name">{club.name}</h3>
            
            <div className="club-details">
              <div className="club-detail-row">
                <span className="detail-label">Members</span>
                <span className="detail-value">{club.members}</span>
              </div>
              <div className="club-detail-row">
                <span className="detail-label">Your Role</span>
                <span className={`detail-role ${club.role !== 'None' ? 'active-role' : ''}`}>{club.role}</span>
              </div>
            </div>
            
            <button className="manage-btn">
              Manage Registration <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <section className="compulsory-section">
        <div className="compulsory-header">
          <Calendar size={24} color="var(--error-color)" />
          <h2 className="compulsory-title">Compulsory Club Duties</h2>
        </div>
        
        <div className="compulsory-grid">
          {compulsoryEvents.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic' }}>No compulsory duties assigned.</div>
          ) : (
            compulsoryEvents.map((event, i) => (
              <div key={i} className="compulsory-card">
                <div className="required-badge">Required</div>
                <div className="compulsory-date-box">
                  <span className="compulsory-day">{formatDate(event.date, 'dd')}</span>
                  <span className="compulsory-month">{formatDate(event.date, 'MMM')}</span>
                </div>
                <div className="compulsory-info">
                  <h4 className="compulsory-name">{event.title}</h4>
                  <div className="compulsory-meta">{event.club_name} • {formatDate(event.date, 'time')}</div>
                  <div className="auto-added-msg">
                    <CheckCircle2 size={12} /> Auto-added to Calendar
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <style>{`
        .page-wrapper { display: flex; flex-direction: column; gap: 3rem; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }

        .clubs-header {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: flex-start;
            gap: 1.5rem;
        }
        @media (min-width: 768px) {
            .clubs-header { flex-direction: row; align-items: flex-end; }
        }

        .volunteer-stat-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 1.5rem;
            border-radius: 1.5rem;
            display: flex;
            align-items: center;
            gap: 1.5rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            min-width: 300px;
        }
        .volunteer-icon-wrapper {
            width: 4rem;
            height: 4rem;
            background-color: rgba(250, 204, 21, 0.1);
            border: 1px solid rgba(250, 204, 21, 0.2);
            border-radius: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .volunteer-label { font-size: 0.875rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-bottom: 0.25rem; }
        .volunteer-value { font-size: 2.25rem; font-family: var(--font-display); font-weight: bold; color: var(--text-primary); }
        .volunteer-unit { font-size: 1.125rem; color: var(--color-vit-gold); margin-left: 0.25rem; font-family: var(--font-mono); }

        .clubs-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        @media (min-width: 768px) { .clubs-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .clubs-grid { grid-template-columns: repeat(4, 1fr); } }

        .club-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            border-radius: 1.5rem;
            position: relative;
            overflow: hidden;
            transition: all var(--transition-normal);
            animation: slideUp 0.5s ease-out backwards;
        }
        .club-card.following {
            border-color: rgba(250, 204, 21, 0.3);
            box-shadow: 0 0 15px rgba(250, 204, 21, 0.05);
        }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .club-bg-glow {
            position: absolute;
            top: 0;
            right: 0;
            width: 8rem;
            height: 8rem;
            opacity: 0.1;
            filter: blur(3rem);
            z-index: 0;
            pointer-events: none;
        }

        .club-card-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 3rem;
            position: relative;
            z-index: 10;
        }
        .club-icon-wrapper {
            width: 3rem;
            height: 3rem;
            border-radius: 0.75rem;
            background-color: var(--bg-color);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .subscribed-badge {
            color: var(--color-vit-gold);
            display: flex;
            align-items: center;
            gap: 0.25rem;
            font-size: 0.625rem;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            background-color: rgba(250, 204, 21, 0.1);
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            border: 1px solid rgba(250, 204, 21, 0.2);
        }
        .add-btn {
            color: var(--text-muted);
            background: none;
            border: none;
            cursor: pointer;
            transition: color var(--transition-fast);
        }
        .add-btn:hover { color: var(--color-vit-gold); }

        .club-name {
            font-size: 1.5rem;
            font-family: var(--font-display);
            font-weight: bold;
            margin-bottom: 1rem;
            color: var(--text-primary);
            position: relative;
            z-index: 10;
            transition: color var(--transition-fast);
        }
        .club-card:hover .club-name { color: var(--color-vit-gold); }

        .club-details { display: flex; flex-direction: column; gap: 1rem; position: relative; z-index: 10; }
        .club-detail-row { display: flex; justify-content: space-between; font-size: 0.875rem; }
        .detail-label { color: var(--text-muted); }
        .detail-value { font-family: var(--font-mono); color: rgba(255,255,255,0.8); }
        .detail-role { font-family: var(--font-mono); font-weight: 600; color: var(--text-muted); }
        .detail-role.active-role { color: #60a5fa; } /* blue-400 equivalent */

        .manage-btn {
            margin-top: 2rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            font-weight: 600;
            color: var(--color-vit-gold);
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            position: relative;
            z-index: 10;
            transition: transform var(--transition-fast);
        }
        .manage-btn:hover { transform: translateX(5px); }

        .compulsory-section {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2.5rem;
            border-radius: 1.5rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .compulsory-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem; }
        .compulsory-title { font-size: 1.875rem; font-family: var(--font-display); font-weight: bold; color: var(--text-primary); }

        .compulsory-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }
        @media (min-width: 768px) { .compulsory-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .compulsory-grid { grid-template-columns: repeat(3, 1fr); } }

        .compulsory-card {
            display: flex;
            gap: 1.5rem;
            padding: 1.5rem;
            border-radius: 1.5rem;
            background-color: rgba(255,255,255,0.05); /* slightly lighter than bg-secondary */
            border: 1px solid rgba(239, 68, 68, 0.2);
            transition: border-color var(--transition-fast);
            position: relative;
            overflow: hidden;
        }
        .compulsory-card:hover { border-color: rgba(239, 68, 68, 0.5); }
        .required-badge {
            position: absolute;
            top: 0;
            right: 0;
            background-color: var(--error-color);
            color: white;
            font-size: 0.5625rem; /* 9px */
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding: 0.25rem 0.75rem;
            border-bottom-left-radius: 0.75rem;
        }
        .compulsory-date-box {
            width: 4rem;
            height: 4rem;
            border-radius: 1rem;
            background-color: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .compulsory-day { font-size: 1.25rem; font-family: var(--font-display); font-weight: bold; color: #f87171; }
        .compulsory-month { font-size: 0.625rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: rgba(239, 68, 68, 0.8); }

        .compulsory-info { flex: 1; margin-top: 0.5rem; }
        .compulsory-name {
            font-size: 1.125rem;
            font-family: var(--font-display);
            font-weight: bold;
            margin-bottom: 0.25rem;
            color: var(--text-primary);
            transition: color var(--transition-fast);
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
        .compulsory-card:hover .compulsory-name { color: #fca5a5; }
        .compulsory-meta { font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono); margin-bottom: 0.5rem; }
        .auto-added-msg { font-size: 0.75rem; color: #34d399; font-weight: 600; display: flex; align-items: center; gap: 0.25rem; }
      `}</style>
    </div>
  );
};

export default Clubs;
