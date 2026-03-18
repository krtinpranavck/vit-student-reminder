import React from 'react';
import { useAcademics } from '../context/AcademicsContext';
import { BookOpen, Calendar as CalendarIcon } from '../components/Icons';
import { Link } from 'react-router-dom';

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

const getBarColor = (pct) => {
  if (pct >= 85) return '#22c55e';
  if (pct >= 75) return '#f59e0b';
  return '#ef4444';
};

const weeklyData = [
  { day: 'Mon', pct: 80 },
  { day: 'Tue', pct: 90 },
  { day: 'Wed', pct: 75 },
  { day: 'Thu', pct: 85 },
  { day: 'Fri', pct: 70 },
];

const Academics = () => {
  const { schedule } = useAcademics();

  const subjectsData = [
    { name: 'Complex Variables & Linear Algebra', slot: 'A1+TA1+TAA1', professor: 'Dr. Manimaran J',       attendance: 85, status: 'Safe' },
    { name: 'Computer Networks',                  slot: 'B2+TB2',       professor: 'Dr. Trilok Nath Pander', attendance: 78, status: 'Safe' },
    { name: 'Theory of Computation',              slot: 'C2+TC2',       professor: 'Dr. Venkatraman',        attendance: 72, status: 'Warning' },
    { name: 'Database Systems',                   slot: 'D2+TD2',       professor: 'Dr. Vijay Kumar',        attendance: 88, status: 'Safe' },
    { name: 'STS',                                slot: 'E2+TE2',       professor: 'Ethanus',                attendance: 90, status: 'Safe' },
    { name: 'Artificial Intelligence',            slot: 'F2+TF2',       professor: 'Tamilarasi',             attendance: 68, status: 'Warning' },
    { name: 'Web Programming',                    slot: 'TG2',          professor: 'Dr. Raj Kumar',          attendance: 82, status: 'Safe' },
  ];

  const now = new Date();

  const subjects = subjectsData.map(sub => {
    const nextMilestone = schedule
      .filter(item => item.subject === sub.name && new Date(item.date) > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

    return {
      ...sub,
      nextExam: nextMilestone ? `${nextMilestone.type} - ${formatDate(nextMilestone.date, 'dd MMM')}` : 'No upcoming exams',
      examLocation: nextMilestone?.location || null,
    };
  });

  const sortedSchedule = [...schedule].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="acad-page-wrapper">
      <header className="page-header">
        <h1 className="page-title">Academics</h1>
        <p className="page-subtitle">Track your attendance and academic schedule.</p>
      </header>

      {/* Subject Cards Grid */}
      <div className="dashboard-grid">
        {subjects.map((sub, i) => (
          <Link key={i} to={`/academics/${sub.name}`} style={{ textDecoration: 'none' }}>
            <div
              className="hover-card glass"
              style={{ padding: '1.5rem', animationDelay: `${i * 0.1}s`, height: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="icon-wrapper">
                  <BookOpen color="var(--color-vit-gold)" size={20} />
                </div>
                <div className={`status-badge ${sub.status === 'Safe' ? 'safe' : 'warning'}`}>
                  {sub.status}
                </div>
              </div>

              <h3 className="card-title" style={{ marginBottom: 0 }}>{sub.name}</h3>

              {/* Attendance */}
              <div>
                <span className="meta-label">Attendance</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="big-stat" style={{ fontSize: '1.5rem' }}>{sub.attendance}%</span>
                  <div className="progress-bar-bg" style={{ flex: 1 }}>
                    <div className="progress-bar-fill" style={{ width: `${sub.attendance}%` }} />
                  </div>
                </div>
              </div>

              {/* Slot */}
              <div>
                <span className="meta-label">Slot</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{sub.slot}</span>
              </div>

              {/* Professor */}
              <div>
                <span className="meta-label">Prof.</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{sub.professor}</span>
              </div>

              {/* Next Milestone */}
              <div>
                <span className="meta-label">Next Milestone</span>
                <div style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-primary)' }}>{sub.nextExam}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Attendance Overview */}
      <section className="glass" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          Attendance Overview
        </h2>
        <div className="attendance-overview-grid">
          {/* Left: Per Subject Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {subjectsData.map((sub, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{
                  maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap', fontSize: '0.8rem', color: 'var(--text-secondary)',
                  flexShrink: 0, width: '140px'
                }}>
                  {sub.name}
                </span>
                <div style={{ flex: 1, height: '8px', borderRadius: '9999px', background: 'var(--border-color)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${sub.attendance}%`, borderRadius: '9999px', background: getBarColor(sub.attendance), transition: 'width 0.5s' }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: getBarColor(sub.attendance), flexShrink: 0, width: '2.5rem', textAlign: 'right' }}>
                  {sub.attendance}%
                </span>
              </div>
            ))}
          </div>

          {/* Right: Weekly Trend */}
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
              This Week
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {weeklyData.map(({ day, pct }) => (
                <div key={day} style={{
                  background: 'var(--bg-secondary)', borderRadius: '0.75rem',
                  padding: '0.75rem', textAlign: 'center',
                  border: '1px solid var(--border-color)', flex: '1', minWidth: '50px'
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{day}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: getBarColor(pct) }}>{pct}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Exam Timetable */}
      <section className="glass" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          Exam Timetable
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '500px', overflowY: 'auto' }}>
          {sortedSchedule.length > 0 ? (
            sortedSchedule.map((exam, i) => (
              <div key={i} className="list-item-card">
                <div style={{ width: '3.5rem', textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{formatDate(exam.date, 'dd')}</div>
                  <div style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>{formatDate(exam.date, 'MMM')}</div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '1rem', fontFamily: 'var(--font-display)', fontWeight: '600', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{exam.subject}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{formatDate(exam.date, 'time')} • {exam.type}</div>
                </div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', flexShrink: 0 }}>
                  {exam.location}
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>No exams scheduled.</div>
          )}
        </div>
      </section>

      <style>{`
        .acad-page-wrapper {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          overflow-x: hidden;
          max-width: 100%;
        }
        .page-header { margin-bottom: 0.5rem; }
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }

        .dashboard-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            overflow-x: hidden;
        }
        @media (min-width: 768px) {
            .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
            .dashboard-grid { grid-template-columns: repeat(3, 1fr); }
        }

        .hover-card {
            border-radius: 1.5rem;
            transition: all var(--transition-normal);
            cursor: pointer;
            animation: slideUp 0.5s ease-out backwards;
            border: 1px solid var(--border-color);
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
            width: 2.5rem;
            height: 2.5rem;
            border-radius: 0.75rem;
            background-color: var(--bg-secondary);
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
            font-size: 1.1rem;
            font-family: var(--font-display);
            font-weight: bold;
            color: var(--text-primary);
            transition: color var(--transition-fast);
        }
        .hover-card:hover .card-title { color: var(--color-vit-gold); }

        .meta-label {
            font-size: 0.7rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--text-muted);
            display: block;
            margin-bottom: 0.25rem;
        }

        .big-stat {
            font-size: 1.5rem;
            font-family: var(--font-display);
            font-weight: bold;
            color: var(--text-primary);
        }

        .progress-bar-bg {
            height: 0.25rem;
            background-color: var(--border-color);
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
            gap: 1.25rem;
            padding: 0.875rem 1.25rem;
            border-radius: 0.75rem;
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            transition: all var(--transition-fast);
        }
        .list-item-card:hover { border-color: var(--text-muted); }

        .attendance-overview-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .attendance-overview-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Academics;
