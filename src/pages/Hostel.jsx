import React from 'react';
import { Utensils, Shirt, Clock } from '../components/Icons';

const Hostel = () => {
  const messMenu = [
    { day: 'Monday', breakfast: 'Idli, Vada , Upma, Sambar', lunch: 'Rice, Chappathi ,Veg Curry, Manchurian Fry, Curd, Cut Fruits , Veg Soup', dinner: 'Dosa, Egg Curry, Ice-cream,Cut vegetable' },
    { day: 'Tuesday', breakfast: 'Poha, boiled egg, idly , Sambar', lunch: 'Rice, Rajma, Curd, Cut Fruits', dinner: 'Roti, Mix Veg' },
    { day: 'Wednesday', breakfast: 'Upma', lunch: 'Tandoori Chicken ,Rice, Sambhar , Curd, Cut Fruits, Lemon Juice', dinner: 'Roti, Soya Curry' },
    { day: 'Thursday', breakfast: 'Aloo Paratha', lunch: 'Sambar Sadham, Potato Chips , Curd, Cut Fruits', dinner: 'Roti, Chana Masala' },
    { day: 'Friday', breakfast: 'Dosa', lunch: 'Roti , Chicken Curry,Rice, Dal Fry, Curd, Cut Fruits, Lemon Juice', dinner: 'Roti, Veg Kofta' },
    { day: 'Saturday', breakfast: 'Puri', lunch: 'Roti ,Kara kozhambu ,Rice, Dal Fry, Curd, Cut Fruits,Watermelon Juice', dinner: 'Roti, Veg Kofta' },
    { day: 'Sunday', breakfast: 'Idli', lunch: 'Roti , Chicken Biriyani, Raita , Lemon Jucie,Rice, Dal Fry, Curd, Cut Fruits', dinner: 'Roti, Veg Kofta' }
  ];

  const laundrySlots = [
    { time: '08:00 AM', status: 'Available', statusClass: 'status-available' },
    { time: '10:00 AM', status: 'Booked', statusClass: 'status-booked' },
    { time: '12:00 PM', status: 'Available', statusClass: 'status-available' },
    { time: '02:00 PM', status: 'In Progress', statusClass: 'status-progress' },
    { time: '04:00 PM', status: 'Available', statusClass: 'status-available' },
  ];

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <h1 className="page-title">Hostel Life</h1>
        <p className="page-subtitle">Manage your mess menu and laundry schedule.</p>
      </header>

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

        {/* Laundry Slots */}
        <section className="laundry-section">
          <h2 className="section-title">
            <Shirt className="icon-gold" size={32} />
            Laundry
          </h2>
          <div className="laundry-card glass">
            <div className="slots-list">
              {laundrySlots.map((slot, i) => (
                <div key={i} className="slot-item">
                  <div className="slot-time-wrapper">
                    <Clock size={18} className="icon-muted" />
                    <span className="slot-time">{slot.time}</span>
                  </div>
                  <span className={`slot-status ${slot.statusClass}`}>{slot.status}</span>
                </div>
              ))}
            </div>
            <button className="book-btn">
              Book Slot
            </button>
          </div>
        </section>
      </div>

      <style>{`
        .page-wrapper { display: flex; flex-direction: column; gap: 3rem; }
        .page-header { margin-bottom: 3rem; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }
        
        .hostel-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 3rem;
        }
        @media (min-width: 1024px) {
            .hostel-grid { grid-template-columns: repeat(3, 1fr); }
            .mess-menu-section { grid-column: span 2 / span 2; }
        }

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
        .icon-muted { color: rgba(255,255,255,0.4); }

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
        .meta-label {
            font-size: 0.75rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: rgba(255,255,255,0.4);
            display: block;
            margin-bottom: 0.5rem;
        }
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
        
        .meal-name { font-size: 0.875rem; font-weight: 500; color: var(--text-primary); }

        .laundry-card {
            padding: 2rem;
            border-radius: 1.5rem;
            border: 1px solid rgba(255,255,255,0.1);
        }

        .slots-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .slot-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem;
            border-radius: 0.75rem;
            background-color: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.05);
        }
        .slot-time-wrapper { display: flex; align-items: center; gap: 1rem; }
        .slot-time { font-size: 1.125rem; font-family: var(--font-display); font-weight: 600; color: var(--text-primary); }
        
        .slot-status { font-size: 0.75rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; font-weight: bold; }
        .status-available { color: var(--success-color); }
        .status-booked { color: var(--error-color); }
        .status-progress { color: var(--warning-color); }

        .book-btn {
            width: 100%;
            padding: 1rem;
            background-color: white;
            color: black;
            border-radius: 0.75rem;
            font-weight: bold;
            border: none;
            cursor: pointer;
            transition: all var(--transition-fast);
            margin-top: 2rem;
        }
        .book-btn:hover { background-color: var(--color-vit-gold); transform: translateY(-2px) scale(1.02); }
        .book-btn:active { transform: scale(0.98); }
      `}</style>
    </div>
  );
};

export default Hostel;
