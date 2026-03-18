import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { useAcademics } from '../context/AcademicsContext';
import { 
  Bell,
  AlertCircle,
  BookOpen,
  X,
  ChevronDown
} from './Icons';

// Native Date Formatter to replace date-fns
const formatDate = (dateString, includeTime = false) => {
  const d = new Date(dateString);
  const options = { month: 'short', day: 'numeric' };
  if (includeTime) {
    options.hour = '2-digit';
    options.minute = '2-digit';
    options.hour12 = false;
  }
  return d.toLocaleDateString('en-US', options).replace(',', '');
};

const NotificationDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const { schedule } = useAcademics();
  
  const [sortBy, setSortBy] = useState('priority');
  const [showMediumLow, setShowMediumLow] = useState(false);

  // Filter tasks based on priority
  const highPriorityTasks = tasks.filter(t => t.priority === 'High');
  const otherTasks = tasks.filter(t => t.priority !== 'High');
  
  const upcomingExams = schedule;

  const drawerStyle = {
    position: 'fixed',
    right: 0,
    top: 0,
    bottom: 0,
    width: '320px',
    backgroundColor: 'var(--bg-card)',
    borderLeft: '1px solid var(--border-color)',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
    boxShadow: 'var(--glass-shadow)',
    transition: 'transform var(--transition-normal) cubic-bezier(0.4, 0, 0.2, 1)',
    transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
    pointerEvents: isOpen ? 'auto' : 'none',
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`notif-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      {/* Right Drawer */}
      <div style={drawerStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
            <Bell size={24} />
            <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 'bold' }}>Notifications</span>
          </div>
          <button onClick={onClose} style={{ padding: '0.5rem', color: 'var(--text-muted)', background: 'none', border: 'none' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button 
            onClick={() => setSortBy('priority')}
            className={`sort-btn ${sortBy === 'priority' ? 'active' : ''}`}
          >
            By Priority
          </button>
          <button 
            onClick={() => setSortBy('date')}
            className={`sort-btn ${sortBy === 'date' ? 'active' : ''}`}
          >
            By Date
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }} className="no-scrollbar">
          
          {sortBy === 'priority' ? (
            <>
              {/* High Priority Section */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {highPriorityTasks.length > 0 || upcomingExams.length > 0 ? (
                    <h4 style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', color: 'var(--error-color)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                        Critical Action Needed
                    </h4>
                ) : null}
                
                {highPriorityTasks.map(task => (
                  <div key={task.id} onClick={() => { navigate('/dashboard'); onClose(); }} className="notif-card error-card group">
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <AlertCircle size={18} color="var(--error-color)" style={{ marginTop: '0.125rem', flexShrink: 0 }} />
                      <div>
                        <div className="notif-title group-hover:text-red-300">{task.title}</div>
                        <div className="notif-desc">{task.description}</div>
                        <div className="notif-meta text-red-400">Due: {formatDate(task.deadline, true)}</div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {upcomingExams.map(exam => (
                  <div key={`exam-${exam.id}`} onClick={() => { navigate('/academics'); onClose(); }} className="notif-card warning-card group">
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <BookOpen size={18} color="var(--color-vit-gold)" style={{ marginTop: '0.125rem', flexShrink: 0 }} />
                      <div>
                        <div className="notif-title group-hover:text-yellow-300">{exam.subject} {exam.type}</div>
                        <div className="notif-meta text-yellow-500">Exam Date: {formatDate(exam.date)}</div>
                      </div>
                    </div>
                  </div>
                ))}

                {highPriorityTasks.length === 0 && upcomingExams.length === 0 && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic', padding: '0 0.5rem' }}>No critical items.</div>
                )}
              </div>

              {/* Collapsible Medium/Low Priority */}
              <div style={{ paddingTop: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <button 
                  onClick={() => setShowMediumLow(!showMediumLow)}
                  className="collapse-trigger"
                >
                  <span>Other Tasks ({otherTasks.length})</span>
                  <div style={{ transform: showMediumLow ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform var(--transition-normal)' }}>
                     <ChevronDown size={16} />
                  </div>
                </button>
                
                <div className={`collapsible-content ${showMediumLow ? 'open' : ''}`}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                    {otherTasks.map(task => (
                        <div key={task.id} className="other-task-card">
                        <div>
                            <div style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>{task.title}</div>
                            <div style={{ fontSize: '0.625rem', color: 'var(--text-muted)' }}>{task.priority} Priority</div>
                        </div>
                        <span className={`priority-dot ${task.priority === 'Medium' ? 'medium' : 'low'}`} />
                        </div>
                    ))}
                    {otherTasks.length === 0 && (
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic', padding: '0.5rem 0' }}>No other pending tasks.</div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* By Date View */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[...tasks].sort((a,b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).map(task => (
                <div key={task.id} className="basic-card">
                  <div style={{ fontSize: '0.625rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{formatDate(task.deadline, true)}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>{task.title}</div>
                </div>
              ))}
              {tasks.length === 0 && (
                 <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontStyle: 'italic', padding: '0 0.5rem' }}>No upcoming tasks.</div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        .notif-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 40;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-normal);
        }
        .notif-backdrop.open {
          opacity: 1;
          pointer-events: auto;
        }
        @media (min-width: 1024px) {
            .notif-backdrop { display: none; }
        }

        .sort-btn {
            flex: 1;
            padding: 0.375rem 0;
            border-radius: var(--radius-md);
            font-size: 0.75rem;
            font-weight: 600;
            transition: all var(--transition-fast);
            color: var(--text-muted);
            background: transparent;
            border: 1px solid transparent;
        }
        .sort-btn:hover { background: var(--bg-secondary); }
        .sort-btn.active {
            background: var(--text-primary);
            color: var(--bg-color);
        }

        .notif-card {
            padding: 1rem;
            border-radius: var(--radius-xl);
            cursor: pointer;
            transition: all var(--transition-fast);
        }
        .error-card {
            background-color: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
        }
        .error-card:hover { background-color: rgba(239, 68, 68, 0.2); }
        .warning-card {
            background-color: rgba(255, 215, 0, 0.1);
            border: 1px solid rgba(255, 215, 0, 0.2);
        }
        .warning-card:hover { background-color: rgba(255, 215, 0, 0.2); }

        .notif-title { font-size: 0.875rem; font-weight: 600; color: var(--text-primary); transition: color var(--transition-fast); }
        .group:hover .notif-title.group-hover\\:text-red-300 { color: #fca5a5; }
        .group:hover .notif-title.group-hover\\:text-yellow-300 { color: #fcd34d; }

        .notif-desc { font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .notif-meta { font-size: 0.625rem; font-family: var(--font-mono); margin-top: 0.5rem; }

        .collapse-trigger {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            padding: 0.5rem;
            color: var(--text-muted);
            transition: color var(--transition-fast);
            font-size: 0.75rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        .collapse-trigger:hover { color: var(--text-primary); }

        .collapsible-content {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows var(--transition-normal);
        }
        .collapsible-content.open {
            grid-template-rows: 1fr;
        }
        .collapsible-content > div { overflow: hidden; }

        .other-task-card {
            padding: 0.75rem;
            border-radius: var(--radius-lg);
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: all var(--transition-fast);
        }
        .other-task-card:hover { border-color: var(--text-muted); }

        .priority-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
        }
        .priority-dot.medium { background-color: #fbbf24; }
        .priority-dot.low { background-color: #34d399; }

        .basic-card {
            padding: 0.75rem;
            border-radius: var(--radius-xl);
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
        }
      `}</style>
    </>
  );
};

export default NotificationDrawer;
