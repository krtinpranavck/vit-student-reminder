import React from 'react';
import { useAcademics } from '../context/AcademicsContext';
import { BookOpen, Calendar as CalendarIcon } from '../components/Icons';
import { Link } from 'react-router-dom';

// Native Date Formatters
const formatDate = (dateString, formatType) => {
  const d = new Date(dateString);
  if (formatType === 'dd MMM') {
    return d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
  }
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

const Academics = () => {
  const { schedule } = useAcademics();

  const subjectsData = [
    { name: 'Digital Electronics', attendance: 85, status: 'Safe' },
    { name: 'Data Structures', attendance: 72, status: 'Warning' },
    { name: 'Microprocessors', attendance: 92, status: 'Safe' },
    { name: 'Software Engineering', attendance: 88, status: 'Safe' },
  ];

  const now = new Date();
  
  const subjects = subjectsData.map(sub => {
    const nextMilestone = schedule
      .filter(item => item.subject === sub.name && new Date(item.date) > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

    return {
      ...sub,
      nextExam: nextMilestone ? `${nextMilestone.type} - ${formatDate(nextMilestone.date, 'dd MMM')}` : 'No upcoming exams'
    };
  });

  const sortedSchedule = [...schedule].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <h1 className="page-title">Academics</h1>
        <p className="page-subtitle">Track your attendance and academic schedule.</p>
      </header>

      <div className="dashboard-grid">
        {subjects.map((sub, i) => (
          <Link key={i} to={`/academics/${sub.name}`} style={{ textDecoration: 'none' }}>
            <div 
              className="glass hover-card"
              style={{ padding: '2rem', animationDelay: `${i * 0.1}s`, height: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div className="icon-wrapper">
                  <BookOpen color="var(--color-vit-gold)" size={24} />
                </div>
                <div className={`status-badge ${sub.status === 'Safe' ? 'safe' : 'warning'}`}>
                  {sub.status}
                </div>
              </div>
              
              <h3 className="card-title group-hover-gold">{sub.name}</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <span className="meta-label">Attendance</span>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <span className="big-stat">{sub.attendance}%</span>
                    <div className="progress-bar-bg" style={{ flex: 1, marginBottom: '0.5rem' }}>
                      <div className="progress-bar-fill" style={{ width: `${sub.attendance}%` }} />
                    </div>
                  </div>
                </div>
                <div>
                  <span className="meta-label">Next Milestone</span>
                  <div style={{ fontSize: '1.125rem', fontWeight: '500', color: 'var(--text-primary)' }}>{sub.nextExam}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <section className="glass" style={{ padding: '3rem', marginTop: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', marginBottom: '2rem', color: 'var(--text-primary)' }}>Exam Timetable</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {sortedSchedule.length > 0 ? (
            sortedSchedule.map((exam, i) => (
              <div key={i} className="list-item-card">
                <div style={{ width: '4rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{formatDate(exam.date, 'dd')}</div>
                  <div style={{ fontSize: '0.625rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>{formatDate(exam.date, 'MMM')}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: '600', color: 'var(--text-primary)' }}>{exam.subject}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{formatDate(exam.date, 'time')} • {exam.type}</div>
                </div>
                <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '0.75rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.6)' }}>
                    Venue: AB1 405
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>No exams scheduled.</div>
          )}
        </div>
      </section>
      
      <style>{`
        .page-wrapper { display: flex; flexDirection: column; gap: 3rem; }
        .page-header { margin-bottom: 3rem; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }
        
        .dashboard-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        @media (min-width: 1024px) {
            .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .hover-card {
            border-radius: 1.5rem;
            transition: all var(--transition-normal);
            cursor: pointer;
            animation: slideUp 0.5s ease-out backwards;
            border: 1px solid rgba(255,255,255,0.1);
        }
        .hover-card:hover {
            border-color: rgba(255,215,0,0.5);
            transform: translateY(-2px);
        }
        .hover-card:active { transform: scale(0.98); }

        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .icon-wrapper {
            width: 3rem;
            height: 3rem;
            border-radius: 0.75rem;
            background-color: rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.625rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: bold;
        }
        .status-badge.safe { background-color: rgba(52, 211, 153, 0.1); color: #34d399; }
        .status-badge.warning { background-color: rgba(248, 113, 113, 0.1); color: #f87171; }

        .card-title {
            font-size: 1.5rem;
            font-family: var(--font-display);
            font-weight: bold;
            margin-bottom: 1.5rem;
            color: var(--text-primary);
            transition: color var(--transition-fast);
        }
        .hover-card:hover .card-title { color: var(--color-vit-gold); }

        .meta-label {
            font-size: 0.75rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--text-muted);
            display: block;
            margin-bottom: 0.5rem;
        }

        .big-stat {
            font-size: 1.875rem;
            font-family: var(--font-display);
            font-weight: bold;
            color: var(--text-primary);
        }

        .progress-bar-bg {
            height: 0.25rem;
            background-color: rgba(255,255,255,0.1);
            border-radius: 9999px;
            overflow: hidden;
            width: 100%;
        }
        .progress-bar-fill {
            height: 100%;
            background-color: var(--color-vit-gold);
            border-radius: 9999px;
        }

        .list-item-card {
            display: flex;
            align-items: center;
            gap: 2rem;
            padding: 1.5rem;
            border-radius: 1rem;
            background-color: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.05);
            transition: all var(--transition-fast);
        }
        .list-item-card:hover { border-color: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
};

export default Academics;
