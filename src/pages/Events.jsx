import React, { useState } from 'react';
import { useEvents } from '../context/EventsContext';
import { Calendar, MapPin, Clock, Plus, CheckCircle2 } from '../components/Icons';

const formatDate = (date, formatType) => {
  const d = new Date(date);
  if (formatType === 'MMM dd, yyyy • hh:mm a') {
     const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
     const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
     return `${dateStr} • ${timeStr}`;
  }
  if (formatType === 'MMM dd') {
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  }
  return d.toLocaleDateString();
};

const Events = () => {
  const { events, registeredEventIds, registerEvent, loading } = useEvents();
  const [sortBy, setSortBy] = useState('date');

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading events...</div>;

  const sortedEvents = [...events].sort((a, b) => {
    if (sortBy === 'date')
      return new Date(a.date) - new Date(b.date);
    if (sortBy === 'popularity')
      return (a.seatsLeft / a.totalSeats) - (b.seatsLeft / b.totalSeats);
    if (sortBy === 'latest')
      return new Date(b.registrationDeadline) - new Date(a.registrationDeadline);
    return 0;
  });

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <h1 className="page-title">Event Hub</h1>
        <p className="page-subtitle">Discover and register for upcoming university events and workshops.</p>
      </header>

      {/* Sort Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort by:</span>
        {[
          { key: 'date', label: 'Date' },
          { key: 'popularity', label: 'Popularity' },
          { key: 'latest', label: 'Latest' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setSortBy(key)}
            style={{
              borderRadius: '9999px',
              padding: '0.375rem 1rem',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: sortBy === key ? 'none' : '1px solid var(--border-color)',
              background: sortBy === key ? 'var(--color-vit-gold)' : 'var(--bg-secondary)',
              color: sortBy === key ? '#0f172a' : 'var(--text-secondary)',
              transition: 'all 0.15s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="events-grid">
        {sortedEvents.length === 0 ? (
          <div className="empty-events">No upcoming events found.</div>
        ) : (
          sortedEvents.map((event, i) => {
            const isRegistered = registeredEventIds.has(event.id);

            let buttonState;
            if (isRegistered) buttonState = 'registered';
            else if (event.status === 'closed' || event.seatsLeft === 0) buttonState = 'closed';
            else if (event.status === 'pending') buttonState = 'pending';
            else buttonState = 'open';

            const buttonConfig = {
              registered: { bg: 'rgba(16,185,129,0.1)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)', text: '✓ Registered', disabled: true },
              closed:     { bg: 'rgba(239,68,68,0.1)',  color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)',  text: 'Closed',              disabled: true },
              pending:    { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.2)', text: 'Registration Pending', disabled: true },
              open:       { bg: 'var(--color-vit-gold)', color: '#0f172a', border: 'none',                          text: '+ Register Now',       disabled: false },
            };
            const btn = buttonConfig[buttonState];

            return (
              <div
                key={event.id}
                className="event-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="card-bg-glow" />

                <div className="event-card-content">
                  <div className="event-header">
                    <div className="club-badge">{event.club_name}</div>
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
                    {event.registrationDeadline && (
                      <div className="detail-row">
                        <Clock size={14} className="detail-icon" />
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                          Deadline: {formatDate(event.registrationDeadline, 'MMM dd')}
                        </span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span style={{
                        fontSize: '0.8rem', fontWeight: 600,
                        color: event.seatsLeft > 0 ? '#22c55e' : '#ef4444'
                      }}>
                        {event.seatsLeft > 0 ? `${event.seatsLeft} seats left` : 'Fully Booked'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => !btn.disabled && registerEvent(event)}
                  disabled={btn.disabled}
                  style={{
                    width: '100%', padding: '1rem', borderRadius: '0.75rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '0.5rem', fontWeight: 'bold',
                    background: btn.bg, color: btn.color, border: btn.border,
                    cursor: btn.disabled ? 'default' : 'pointer',
                    transition: 'all 0.15s', position: 'relative', zIndex: 10,
                  }}
                >
                  {btn.text}
                </button>
              </div>
            );
          })
        )}
      </div>

      <style>{`
        .page-wrapper { display: flex; flex-direction: column; gap: 2rem; }
        .page-header { margin-bottom: 1rem; }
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
            position: absolute; top: 0; right: 0;
            width: 8rem; height: 8rem;
            background-color: rgba(250, 204, 21, 0.05);
            filter: blur(3rem); z-index: 0; pointer-events: none;
        }

        .event-card-content { position: relative; z-index: 10; flex: 1; display: flex; flex-direction: column; }

        .event-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
        .club-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.625rem;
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

        .event-details { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
        .detail-row {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 0.875rem;
            color: var(--text-muted);
        }
        .detail-icon { color: var(--text-muted); }
      `}</style>
    </div>
  );
};

export default Events;
