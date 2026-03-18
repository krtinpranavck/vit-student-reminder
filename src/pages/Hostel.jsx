import React, { useState } from 'react';
import { Utensils, Shirt } from '../components/Icons';

// ─── Laundry Rotation Config ───────────────────────────────────────────────
const LAUNDRY_RANGES = [
  { min: 101,  max: 319  },
  { min: 318,  max: 601  },
  { min: 602,  max: 821  },
  { min: 822,  max: 1130 },
  { min: 1131, max: 1411 },
  { min: 1412, max: 1635 },
];

const BASE_DATE = new Date(2026, 0, 1); // Jan 1 2026

function getDayIndex(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = Math.floor((d - BASE_DATE) / (1000 * 60 * 60 * 24));
  return ((diff % 6) + 6) % 6;
}

function getLaundryRangeForDate(date) {
  return LAUNDRY_RANGES[getDayIndex(date)];
}

function isUserEligible(roomNumber, date) {
  const room = parseInt(roomNumber, 10);
  if (isNaN(room)) return false;
  const range = getLaundryRangeForDate(date);
  return room >= range.min && room <= range.max;
}

function getNextLaundryDate(roomNumber) {
  const room = parseInt(roomNumber, 10);
  if (isNaN(room)) return null;
  const eligibleIdx = LAUNDRY_RANGES.findIndex(r => room >= r.min && room <= r.max);
  if (eligibleIdx === -1) return null;
  const today = new Date();
  const todayIdx = getDayIndex(today);
  let daysAhead = (eligibleIdx - todayIdx + 6) % 6;
  if (daysAhead === 0) daysAhead = 6;
  const next = new Date(today);
  next.setDate(today.getDate() + daysAhead);
  return next;
}

function isOpenNow() {
  const h = new Date().getHours();
  return h >= 6 && h < 22;
}

function formatDate(date) {
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ─── Component ────────────────────────────────────────────────────────────
const Hostel = () => {
  const [roomNumber, setRoomNumber] = useState(1507);

  const messMenu = [
    { day: 'Monday',    breakfast: 'Idli, Vada , Upma, Sambar',         lunch: 'Rice, Chappathi ,Veg Curry, Manchurian Fry, Curd, Cut Fruits , Veg Soup', dinner: 'Dosa, Egg Curry, Ice-cream,Cut vegetable' },
    { day: 'Tuesday',   breakfast: 'Poha, boiled egg, idly , Sambar',   lunch: 'Rice, Rajma, Curd, Cut Fruits',                                             dinner: 'Roti, Mix Veg' },
    { day: 'Wednesday', breakfast: 'Upma',                               lunch: 'Tandoori Chicken ,Rice, Sambhar , Curd, Cut Fruits, Lemon Juice',           dinner: 'Roti, Soya Curry' },
    { day: 'Thursday',  breakfast: 'Aloo Paratha',                       lunch: 'Sambar Sadham, Potato Chips , Curd, Cut Fruits',                            dinner: 'Roti, Chana Masala' },
    { day: 'Friday',    breakfast: 'Dosa',                               lunch: 'Roti , Chicken Curry,Rice, Dal Fry, Curd, Cut Fruits, Lemon Juice',         dinner: 'Roti, Veg Kofta' },
    { day: 'Saturday',  breakfast: 'Puri',                               lunch: 'Roti ,Kara kozhambu ,Rice, Dal Fry, Curd, Cut Fruits,Watermelon Juice',     dinner: 'Roti, Veg Kofta' },
    { day: 'Sunday',    breakfast: 'Idli',                               lunch: 'Roti , Chicken Biriyani, Raita , Lemon Jucie,Rice, Dal Fry, Curd, Cut Fruits', dinner: 'Roti, Veg Kofta' },
  ];

  // ── Today's data ──────────────────────────────────────────────────────
  const today = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = dayNames[today.getDay()];
  const todayMenu = messMenu.find(m => m.day === todayName) || messMenu[0];

  const todayRange = getLaundryRangeForDate(today);
  const eligible = isUserEligible(roomNumber, today);
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const eligibleTomorrow = isUserEligible(roomNumber, tomorrow);
  const nextDate = eligible ? null : getNextLaundryDate(roomNumber);
  const open = isOpenNow();

  // ── Monthly schedule ──────────────────────────────────────────────────
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthDates = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));

  return (
    <div className="page-wrapper">
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="page-header hostel-header">
        <div>
          <h1 className="page-title">Hostel Life</h1>
          <p className="page-subtitle">Manage your mess menu and laundry schedule.</p>
        </div>
        <div className="room-input-wrapper">
          <label className="room-label" htmlFor="roomInput">Room No.</label>
          <input
            id="roomInput"
            className="room-input"
            type="number"
            value={roomNumber}
            onChange={e => setRoomNumber(e.target.value)}
            min={101}
            max={1635}
          />
        </div>
      </header>

      {/* ── Today's Overview ─────────────────────────────────────────── */}
      <section className="overview-grid">
        {/* Left — Today's Mess */}
        <div className="overview-card glass">
          <h3 className="overview-heading">🍽 Today's Mess</h3>
          <p className="overview-subheading">{todayName}</p>
          <div className="overview-meals">
            <div className="overview-meal-row">
              <span className="meta-label">Breakfast</span>
              <span className="meal-name">{todayMenu.breakfast}</span>
            </div>
            <div className="overview-meal-row">
              <span className="meta-label">Lunch</span>
              <span className="meal-name">{todayMenu.lunch}</span>
            </div>
            <div className="overview-meal-row">
              <span className="meta-label">Dinner</span>
              <span className="meal-name">{todayMenu.dinner}</span>
            </div>
          </div>
        </div>

        {/* Right — Today's Laundry */}
        <div className="overview-card glass">
          <h3 className="overview-heading">🧺 Laundry Today</h3>
          <p className="overview-subheading">{formatDate(today)}</p>
          <div className="overview-meals">
            <div className="overview-meal-row">
              <span className="meta-label">Today's Rooms</span>
              <span className="meal-name">{todayRange.min} – {todayRange.max}</span>
            </div>
            <div className="overview-meal-row">
              <span className="meta-label">Status</span>
              <span className={`laundry-open-badge ${open ? 'badge-open' : 'badge-closed'}`}>
                {open ? '● Open (6 AM – 10 PM)' : '● Closed'}
              </span>
            </div>
            <div className="overview-meal-row">
              <span className="meta-label">Room {roomNumber}</span>
              {eligible ? (
                <span className="elig-today">Your laundry day is today! 🎉</span>
              ) : eligibleTomorrow ? (
                <span className="elig-tomorrow">Your laundry day is tomorrow! 🔔</span>
              ) : (
                <span>
                  <span className="elig-no">Not your laundry day</span>
                  {nextDate && (
                    <span className="elig-next"> · Next: {formatDate(nextDate)}</span>
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Grid ────────────────────────────────────────────────── */}
      <div className="hostel-grid">
        {/* Mess Menu */}
        <section className="mess-menu-section">
          <h2 className="section-title">
            <Utensils className="icon-gold" size={32} />
            Mess Menu
          </h2>
          <div className="menu-list">
            {messMenu.map((menu, i) => (
              <div
                key={i}
                className="menu-card glass group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="day-column">
                  <span className="meta-label">Day</span>
                  <div className="day-name">{menu.day}</div>
                </div>
                <div className="meals-grid">
                  <div>
                    <span className="meta-label">Breakfast</span>
                    <div className="meal-name">{menu.breakfast}</div>
                  </div>
                  <div>
                    <span className="meta-label">Lunch</span>
                    <div className="meal-name">{menu.lunch}</div>
                  </div>
                  <div>
                    <span className="meta-label">Dinner</span>
                    <div className="meal-name">{menu.dinner}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Laundry Section */}
        <section className="laundry-section">
          <h2 className="section-title">
            <Shirt className="icon-gold" size={32} />
            Laundry
          </h2>

          {/* Part A — Laundry Today card */}
          <div className="laundry-card glass">
            <p className="lcard-date">{formatDate(today)}</p>
            <div className="lcard-row">
              <span className="meta-label">Room Range</span>
              <span className="lcard-range">{todayRange.min} – {todayRange.max}</span>
            </div>
            <div className="lcard-row">
              <span className="meta-label">Facility</span>
              <span className={`laundry-open-badge ${open ? 'badge-open' : 'badge-closed'}`}>
                {open ? '● Open' : '● Closed'}
              </span>
            </div>
            <div className="lcard-row">
              <span className="meta-label">Your Room ({roomNumber})</span>
              {eligible ? (
                <span className="elig-today">Eligible today 🎉</span>
              ) : eligibleTomorrow ? (
                <span className="elig-tomorrow">Eligible tomorrow 🔔</span>
              ) : (
                <span>
                  <span className="elig-no">Not today</span>
                  {nextDate && <span className="elig-next"> · {formatDate(nextDate)}</span>}
                </span>
              )}
            </div>
          </div>

          {/* Part B — Monthly Schedule table */}
          <div className="monthly-schedule glass">
            <h3 className="schedule-heading">Monthly Schedule</h3>
            <div className="schedule-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Room Range</th>
                  </tr>
                </thead>
                <tbody>
                  {monthDates.map((d, i) => {
                    const range = getLaundryRangeForDate(d);
                    const isToday = d.getDate() === today.getDate();
                    const dayLabel = dayNames[d.getDay()].slice(0, 3);
                    return (
                      <tr key={i} className={isToday ? 'row-today' : ''}>
                        <td>{d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                        <td>{dayLabel}</td>
                        <td>{range.min}–{range.max}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        /* ── Base ─────────────────────────────────────────────────── */
        .page-wrapper { display: flex; flex-direction: column; gap: 3rem; }
        .page-header { margin-bottom: 0; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }

        /* ── Header with room input ──────────────────────────────── */
        .hostel-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .room-input-wrapper {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 0.75rem;
          padding: 0.5rem 1rem;
          align-self: center;
        }
        .room-label {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .room-input {
          width: 5rem;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-vit-gold);
          font-family: var(--font-mono);
          font-size: 1rem;
          font-weight: bold;
          text-align: center;
        }
        .room-input::-webkit-inner-spin-button,
        .room-input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }

        /* ── Today's Overview ────────────────────────────────────── */
        .overview-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .overview-grid { grid-template-columns: 1fr 1fr; }
        }

        .overview-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 1.5rem;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .overview-heading {
          font-size: 1.125rem;
          font-family: var(--font-display);
          font-weight: bold;
          color: var(--text-primary);
          margin: 0;
        }
        .overview-subheading {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .overview-meals { display: flex; flex-direction: column; gap: 0.75rem; }
        .overview-meal-row { display: flex; flex-direction: column; gap: 0.2rem; }

        /* ── Main grid ───────────────────────────────────────────── */
        .hostel-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }
        @media (min-width: 1024px) {
          .hostel-grid { grid-template-columns: repeat(3, 1fr); }
          .mess-menu-section { grid-column: span 2 / span 2; }
        }

        /* ── Shared ──────────────────────────────────────────────── */
        .section-title {
          font-size: 1.875rem;
          font-family: var(--font-display);
          font-weight: bold;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-primary);
        }
        .icon-gold { color: var(--color-vit-gold); }

        .meta-label {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.4);
          display: block;
          margin-bottom: 0.25rem;
        }
        .meal-name { font-size: 0.875rem; font-weight: 500; color: var(--text-primary); }

        /* ── Mess menu ───────────────────────────────────────────── */
        .menu-list { display: flex; flex-direction: column; gap: 1rem; }
        .menu-card {
          padding: 2rem;
          border-radius: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          transition: all var(--transition-normal);
          animation: slideRight 0.5s ease-out backwards;
          border: 1px solid rgba(255,255,255,0.1);
        }
        @media (min-width: 768px) {
          .menu-card { flex-direction: row; justify-content: space-between; align-items: center; }
        }
        .menu-card:hover { border-color: rgba(255,255,255,0.2); }

        @keyframes slideRight { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

        .day-column { width: 8rem; }
        .day-name {
          font-size: 1.5rem;
          font-family: var(--font-display);
          font-weight: bold;
          color: var(--text-primary);
          transition: color var(--transition-fast);
        }
        .menu-card:hover .day-name { color: var(--color-vit-gold); }

        .meals-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .meals-grid { grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        }

        /* ── Laundry Card (Part A) ───────────────────────────────── */
        .laundry-card {
          padding: 1.5rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .lcard-date {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .lcard-row { display: flex; flex-direction: column; gap: 0.2rem; }
        .lcard-range {
          font-size: 1rem;
          font-family: var(--font-mono);
          font-weight: bold;
          color: var(--color-vit-gold);
        }

        /* ── Open/Closed badge ───────────────────────────────────── */
        .laundry-open-badge {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-open  { color: #22c55e; }
        .badge-closed { color: #ef4444; }

        /* ── Eligibility text colors ─────────────────────────────── */
        .elig-today    { color: #22c55e; font-size: 0.875rem; font-weight: 600; }
        .elig-tomorrow { color: #f97316; font-size: 0.875rem; font-weight: 600; }
        .elig-no       { color: #ef4444; font-size: 0.875rem; font-weight: 600; }
        .elig-next     { color: var(--color-vit-gold); font-size: 0.8rem; font-weight: 500; }

        /* ── Monthly Schedule (Part B) ───────────────────────────── */
        .monthly-schedule {
          border-radius: 1.5rem;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
        }
        .schedule-heading {
          font-size: 1rem;
          font-family: var(--font-display);
          font-weight: bold;
          color: var(--text-primary);
          margin: 0;
          padding: 1rem 1.25rem 0.75rem;
          border-bottom: 1px solid var(--border-color);
        }
        .schedule-scroll {
          max-height: 400px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--border-color) transparent;
        }
        .schedule-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-primary);
        }
        .schedule-table thead tr {
          background: var(--bg-secondary);
          position: sticky;
          top: 0;
          z-index: 1;
        }
        .schedule-table th {
          padding: 0.6rem 1rem;
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        .schedule-table td {
          padding: 0.55rem 1rem;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          color: var(--text-primary);
        }
        .schedule-table tbody tr:hover { background: rgba(255,255,255,0.03); }
        .row-today {
          background: rgba(255, 215, 0, 0.08) !important;
          border-left: 2px solid var(--color-vit-gold);
        }
        .row-today td { color: var(--color-vit-gold); font-weight: 600; }
      `}</style>
    </div>
  );
};

export default Hostel;
