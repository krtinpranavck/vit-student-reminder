import React from 'react';
import { useEvents } from '../context/EventsContext';
import { Calendar, MapPin, Clock, Plus, CheckCircle2 } from '../components/Icons';

const formatDate = (date, formatType) => {
  const d = new Date(date);
  if (formatType === 'MMM dd, yyyy • hh:mm a') {
     const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
     const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
     return `${dateStr} • ${timeStr}`;
  }
  return d.toLocaleDateString();
}

const Events = () => {
  const { events, registeredEventIds, registerEvent, loading } = useEvents();

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading events...</div>;

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <h1 className="page-title">Event Hub</h1>
        <p className="page-subtitle">Discover and register for upcoming university events and workshops.</p>
      </header>

      <div className="events-grid">
        {events.length === 0 ? (
          <div className="empty-events">
            No upcoming events found.
          </div>
        ) : (
          events.map((event, i) => {
            const isRegistered = registeredEventIds.has(event.id);
            return (
              <div 
                key={event.id}
                className="event-card group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="card-bg-glow" />
                
                <div className="event-card-content">
                  <div className="event-header">
                    <div className="club-badge">
                      {event.club_name}
                    </div>
                  </div>
                  
                  <h3 className="event-title">{event.title}</h3>
                  
                  <div className="event-details">
                    <div className="detail-row">
                      <Clock size={16} className="detail-icon" />
                      {formatDate(event.date, 'MMM dd, yyyy • hh:mm a')}
                    </div>
                    <div className="detail-row">
                      <MapPin size={16} className="detail-icon" />
                      {event.location}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => !isRegistered && registerEvent(event)}
                  disabled={isRegistered}
                  className={`register-btn ${isRegistered ? 'registered' : 'unregistered'}`}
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
                </button>
              </div>
            );
          })
        )}
      </div>

      <style>{`
        .page-wrapper { display: flex; flex-direction: column; gap: 3rem; }
        .page-header { margin-bottom: 3rem; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }

        .events-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        @media (min-width: 768px) { .events-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1280px) { .events-grid { grid-template-columns: repeat(3, 1fr); } }

        .empty-events {
            grid-column: 1 / -1;
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 3rem;
            border-radius: 1.5rem;
            text-align: center;
            color: var(--text-muted);
        }

        .event-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            border-radius: 1.5rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            animation: slideUp 0.5s ease-out backwards;
            transition: all var(--transition-normal);
        }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .card-bg-glow {
            position: absolute;
            top: 0;
            right: 0;
            width: 8rem;
            height: 8rem;
            background-color: rgba(250, 204, 21, 0.05); /* yellow-400/5 */
            filter: blur(3rem);
            z-index: 0;
            pointer-events: none;
        }

        .event-card-content { position: relative; z-index: 10; flex: 1; display: flex; flex-direction: column; }
        
        .event-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
        .club-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.625rem; /* 10px */
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            background-color: var(--bg-color);
            color: var(--color-vit-gold);
        }

        .event-title {
            font-size: 1.5rem;
            font-family: var(--font-display);
            font-weight: bold;
            margin-bottom: 1rem;
            color: var(--text-primary);
            transition: color var(--transition-fast);
        }
        .event-card:hover .event-title { color: var(--color-vit-gold); }

        .event-details { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 2rem; }
        .detail-row {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 0.875rem;
            color: var(--text-muted);
        }
        .detail-icon { color: rgba(255,255,255,0.5); }

        .register-btn {
            width: 100%;
            padding: 1rem;
            border-radius: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            font-weight: bold;
            transition: all var(--transition-fast);
            cursor: pointer;
            position: relative;
            z-index: 10;
        }
        .register-btn.unregistered {
            background-color: var(--color-vit-gold);
            color: #0f172a; /* slate-900 */
            border: none;
            box-shadow: 0 10px 15px -3px rgba(250, 204, 21, 0.2);
        }
        .register-btn.unregistered:hover { background-color: #fde047; transform: translateY(-2px); }
        .register-btn.unregistered:active { transform: translateY(0); }
        
        .register-btn.registered {
            background-color: rgba(16, 185, 129, 0.1); /* emerald-500/10 */
            color: #34d399; /* emerald-400 */
            border: 1px solid rgba(16, 185, 129, 0.2);
            cursor: default;
        }
      `}</style>
    </div>
  );
};

export default Events;;
