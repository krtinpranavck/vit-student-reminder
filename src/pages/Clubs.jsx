import React, { useState } from 'react';
import { Users, Zap, Calendar, CheckCircle2, Plus, ChevronDown, ChevronUp, Clock, X } from '../components/Icons';
import { useEvents } from '../context/EventsContext';
import { useTasks } from '../context/TaskContext';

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
  if (formatType === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return d.toLocaleDateString();
};

const MY_CLUBS = [
  { name: 'Toastmasters International', role: 'Member', color: '#3b82f6', hoursWorked: 12, description: 'Public speaking and leadership' },
  { name: 'AI Club', role: 'Core Member', color: '#a855f7', hoursWorked: 20, description: 'AI research and projects' },
  { name: 'GDG', role: 'Volunteer', color: '#10b981', hoursWorked: 8, description: 'Google Developer Group on Campus' },
  { name: 'Dance Club', role: 'Member', color: '#f59e0b', hoursWorked: 15, description: 'Classical and contemporary dance' },
];

const OTHER_CLUBS = [
  { name: 'Microsoft Innovators Club', color: '#0ea5e9', isRecruiting: true, lastDayToApply: '2026-03-25', description: 'Building with Microsoft tech stack', currentActivity: 'Hackathon season — Azure projects' },
  { name: 'AWS Club', color: '#f97316', isRecruiting: true, lastDayToApply: '2026-03-28', description: 'Cloud computing and AWS certifications', currentActivity: 'AWS certification drive underway' },
  { name: 'Thanima', color: '#ec4899', isRecruiting: false, description: 'Cultural arts and Tamil heritage', currentActivity: 'Preparing for annual cultural fest' },
  { name: 'Tamil Mandram', color: '#ef4444', isRecruiting: false, description: 'Tamil language and literature', currentActivity: 'Weekly Tamil poetry sessions' },
  { name: 'FYI', color: '#8b5cf6', isRecruiting: true, lastDayToApply: '2026-04-01', description: 'Media, journalism and content creation', currentActivity: 'Campus newspaper edition in progress' },
  { name: 'Code Chef Club', color: '#22c55e', isRecruiting: false, description: 'Competitive programming and DSA', currentActivity: 'Weekly CP contests every Saturday' },
];

const FFCS_DATA = {
  points: 65,
  totalPoints: 100,
  hoursWorked: 24,
  checklist: [
    { task: 'Attend orientation session', done: true },
    { task: 'Complete first volunteer event', done: true },
    { task: 'Submit activity report', done: true },
    { task: 'Attend 3 club meetings', done: false },
    { task: 'Complete 30 hours of service', done: false },
    { task: 'Submit final FFCS portfolio', done: false },
  ],
  upcomingWork: [
    { title: 'Campus Cleanliness Drive', date: '2026-03-22', mandatory: true },
    { title: 'Blood Donation Camp', date: '2026-03-28', mandatory: true },
    { title: 'Tree Plantation Event', date: '2026-04-05', mandatory: false },
  ]
};

const getPriorityColor = (priority) => {
  if (priority === 'High') return '#ef4444';
  if (priority === 'Medium') return '#f59e0b';
  return '#22c55e';
};

const Clubs = () => {
  const { volunteerHours } = useEvents();
  const { tasks, addTask, deleteTask } = useTasks();
  const [expandedClub, setExpandedClub] = useState(null);
  const [newTaskData, setNewTaskData] = useState({});
  const [clubInterests, setClubInterests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('clubInterests') || '[]');
    } catch { return []; }
  });

  const totalVolunteerHours = MY_CLUBS.reduce((sum, c) => sum + c.hoursWorked, 0);

  const handleInterest = (clubName) => {
    const updated = clubInterests.includes(clubName)
      ? clubInterests
      : [...clubInterests, clubName];
    setClubInterests(updated);
    localStorage.setItem('clubInterests', JSON.stringify(updated));
  };

  const handleAddClubTask = async (clubName) => {
    const data = newTaskData[clubName];
    if (!data?.title || !data?.deadline) return;
    await addTask({
      title: data.title,
      description: `Club task for ${clubName}`,
      category: 'Clubs',
      subject: clubName,
      priority: data.priority || 'Medium',
      deadline: data.deadline,
      isCompleted: false,
    });
    setNewTaskData(prev => ({ ...prev, [clubName]: {} }));
  };

  const getClubTasks = (clubName) => tasks.filter(
    t => t.subject === clubName ||
    (t.category === 'Clubs' && t.title.toLowerCase().includes(clubName.toLowerCase()))
  );

  return (
    <div className="clubs-page-wrapper">
      {/* SECTION 1: HEADER */}
      <header className="clubs-header">
        <div>
          <h1 className="clubs-page-title">Clubs</h1>
          <p className="clubs-page-subtitle">Track your club activities and volunteer work</p>
        </div>
        <div className="volunteer-stat-card">
          <div className="volunteer-icon-wrapper">
            <Zap size={32} color="var(--color-vit-gold)" />
          </div>
          <div>
            <div className="volunteer-label">Total Volunteer Hours</div>
            <div className="volunteer-value">{totalVolunteerHours}<span className="volunteer-unit">HR</span></div>
          </div>
        </div>
      </header>

      {/* SECTION 2: FFCS CARD */}
      <div className="ffcs-card">
        <div className="ffcs-grid">
          {/* LEFT COLUMN */}
          <div className="ffcs-left">
            <div className="ffcs-section-header">
              <Zap size={20} color="var(--color-vit-gold)" />
              <h3 className="ffcs-section-title">FFCS Points</h3>
            </div>
            <div className="ffcs-progress-container">
              <div
                className="ffcs-progress-fill"
                style={{ width: `${(FFCS_DATA.points / FFCS_DATA.totalPoints) * 100}%` }}
              />
            </div>
            <p className="ffcs-points-text">{FFCS_DATA.points} / {FFCS_DATA.totalPoints} points</p>
            <div className="ffcs-hours-row">
              <Clock size={14} color="var(--text-muted)" />
              <span className="ffcs-hours-text">{FFCS_DATA.hoursWorked} hrs worked</span>
            </div>
            <div className="ffcs-checklist">
              {FFCS_DATA.checklist.map((item, i) => (
                <div key={i} className="ffcs-checklist-item">
                  {item.done ? (
                    <CheckCircle2 size={18} color="var(--color-vit-gold)" />
                  ) : (
                    <div className="ffcs-empty-circle" />
                  )}
                  <span className={item.done ? 'ffcs-task-done' : 'ffcs-task-pending'}>{item.task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="ffcs-right">
            <div className="ffcs-section-header">
              <Calendar size={20} color="var(--color-vit-gold)" />
              <h3 className="ffcs-section-title">Upcoming Compulsory Work</h3>
            </div>
            <div className="ffcs-upcoming-list">
              {FFCS_DATA.upcomingWork.map((item, i) => (
                <div key={i} className="ffcs-upcoming-item">
                  <div>
                    <div className="ffcs-upcoming-title">{item.title}</div>
                    <div className="ffcs-upcoming-date">{item.date}</div>
                  </div>
                  {item.mandatory ? (
                    <span className="badge-mandatory">Mandatory</span>
                  ) : (
                    <span className="badge-optional">Optional</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: MY CLUBS */}
      <section>
        <h2 className="section-heading">My Clubs</h2>
        <div className="my-clubs-grid">
          {MY_CLUBS.map((club, i) => {
            const isExpanded = expandedClub === club.name;
            const clubTasks = getClubTasks(club.name);
            const taskFormData = newTaskData[club.name] || {};
            return (
              <div
                key={i}
                className="my-club-card"
                style={{
                  borderColor: isExpanded ? 'var(--color-vit-gold)' : 'var(--border-color)',
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div className="my-club-row1">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: club.color, flexShrink: 0 }} />
                    <span className="my-club-name">{club.name}</span>
                  </div>
                  <span className="my-club-role-badge">{club.role}</span>
                </div>
                <div className="my-club-hours">⏱ {club.hoursWorked} hrs worked</div>
                <button
                  className="view-tasks-btn"
                  onClick={() => setExpandedClub(isExpanded ? null : club.name)}
                >
                  View Tasks {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {isExpanded && (
                  <div className="club-expanded-body">
                    {clubTasks.length === 0 ? (
                      <p className="no-tasks-msg">No tasks yet. Add one!</p>
                    ) : (
                      clubTasks.map((task) => (
                        <div key={task.id} className="club-task-row">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: 0 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: getPriorityColor(task.priority), flexShrink: 0 }} />
                            <span className="club-task-title">{task.title}</span>
                            <span className="club-task-deadline">{task.deadline ? formatDate(task.deadline, 'short') : ''}</span>
                          </div>
                          <button
                            className="delete-task-btn"
                            onClick={() => deleteTask(task.id)}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))
                    )}

                    <div className="add-task-form">
                      <input
                        type="text"
                        placeholder="Task title"
                        className="club-input"
                        value={taskFormData.title || ''}
                        onChange={e => setNewTaskData(prev => ({ ...prev, [club.name]: { ...prev[club.name], title: e.target.value } }))}
                      />
                      <input
                        type="datetime-local"
                        className="club-input"
                        value={taskFormData.deadline || ''}
                        onChange={e => setNewTaskData(prev => ({ ...prev, [club.name]: { ...prev[club.name], deadline: e.target.value } }))}
                      />
                      <select
                        className="club-input"
                        value={taskFormData.priority || 'Medium'}
                        onChange={e => setNewTaskData(prev => ({ ...prev, [club.name]: { ...prev[club.name], priority: e.target.value } }))}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                      <button
                        className="add-task-btn"
                        onClick={() => handleAddClubTask(club.name)}
                      >
                        Add Task
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: OTHER CLUBS */}
      <section>
        <h2 className="section-heading">Other Clubs</h2>
        <p className="section-subheading">Discover what's happening around campus</p>
        <div className="other-clubs-grid">
          {OTHER_CLUBS.map((club, i) => (
            <div
              key={i}
              className="other-club-card"
              style={{ borderTop: `3px solid ${club.color}` }}
            >
              <div className="other-club-name">{club.name}</div>
              <div className="other-club-desc">{club.description}</div>
              <div className="other-club-activity">Currently: {club.currentActivity}</div>

              {club.isRecruiting ? (
                <div className="recruiting-block">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="badge-recruiting">🟢 Recruiting Now</span>
                    <span className="last-day-text">Last day: {formatDate(club.lastDayToApply, 'short')}</span>
                  </div>
                  <button className="apply-btn">Apply Now →</button>
                </div>
              ) : (
                <div style={{ marginTop: '0.75rem' }}>
                  {clubInterests.includes(club.name) ? (
                    <p className="interest-confirmed">🔔 You'll be notified when recruiting opens</p>
                  ) : (
                    <button
                      className="interest-btn"
                      onClick={() => handleInterest(club.name)}
                    >
                      Interested to Join?
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .clubs-page-wrapper { display: flex; flex-direction: column; gap: 3rem; }

        /* Header */
        .clubs-header { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; gap: 1.5rem; }
        @media (min-width: 768px) { .clubs-header { flex-direction: row; align-items: flex-end; } }
        .clubs-page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .clubs-page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem; }

        /* Volunteer stat card */
        .volunteer-stat-card { background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 1.5rem; border-radius: 1.5rem; display: flex; align-items: center; gap: 1.5rem; min-width: 260px; }
        .volunteer-icon-wrapper { width: 4rem; height: 4rem; background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: 1rem; display: flex; align-items: center; justify-content: center; }
        .volunteer-label { font-size: 0.875rem; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-bottom: 0.25rem; }
        .volunteer-value { font-size: 2.25rem; font-family: var(--font-display); font-weight: bold; color: var(--text-primary); }
        .volunteer-unit { font-size: 1.125rem; color: var(--color-vit-gold); margin-left: 0.25rem; font-family: var(--font-mono); }

        /* FFCS card */
        .ffcs-card { background: var(--bg-card); border: 1px solid var(--border-color); border-left: 4px solid var(--color-vit-gold); border-radius: 1.5rem; padding: 2rem; }
        .ffcs-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
        @media (min-width: 768px) { .ffcs-grid { grid-template-columns: 1fr 1fr; } }
        .ffcs-section-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
        .ffcs-section-title { font-family: var(--font-display); font-weight: bold; font-size: 1.125rem; color: var(--text-primary); }
        .ffcs-progress-container { height: 14px; border-radius: 9999px; background: var(--bg-secondary); overflow: hidden; margin-bottom: 0.5rem; }
        .ffcs-progress-fill { height: 100%; background: var(--color-vit-gold); border-radius: 9999px; transition: width 0.5s ease; }
        .ffcs-points-text { font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.5rem; }
        .ffcs-hours-row { display: flex; align-items: center; gap: 0.375rem; margin-bottom: 1rem; }
        .ffcs-hours-text { font-size: 0.875rem; color: var(--text-muted); }
        .ffcs-checklist { display: flex; flex-direction: column; gap: 0.625rem; }
        .ffcs-checklist-item { display: flex; flex-direction: row; align-items: center; gap: 0.75rem; }
        .ffcs-empty-circle { width: 18px; height: 18px; border: 2px solid var(--border-color); border-radius: 50%; flex-shrink: 0; }
        .ffcs-task-done { text-decoration: line-through; color: var(--text-muted); font-size: 0.875rem; }
        .ffcs-task-pending { color: var(--text-primary); font-size: 0.875rem; }
        .ffcs-upcoming-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .ffcs-upcoming-item { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
        .ffcs-upcoming-title { color: var(--text-primary); font-weight: 600; font-size: 0.9rem; }
        .ffcs-upcoming-date { color: var(--text-muted); font-size: 0.75rem; font-family: var(--font-mono); }
        .badge-mandatory { background: rgba(239,68,68,0.1); color: #ef4444; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 600; white-space: nowrap; }
        .badge-optional { background: var(--bg-secondary); color: var(--text-muted); padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 600; white-space: nowrap; }

        /* Section headings */
        .section-heading { font-family: var(--font-display); font-size: 1.5rem; font-weight: bold; color: var(--text-primary); margin-bottom: 1.25rem; }
        .section-subheading { color: var(--text-muted); font-size: 0.95rem; margin-top: -0.75rem; margin-bottom: 1.25rem; }

        /* My Clubs grid */
        .my-clubs-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        @media (min-width: 768px) { .my-clubs-grid { grid-template-columns: repeat(2, 1fr); } }
        .my-club-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 1.5rem; padding: 1.5rem; animation: slideUp 0.5s ease-out backwards; transition: border-color 0.2s; }
        .my-club-row1 { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
        .my-club-name { font-family: var(--font-display); font-weight: bold; color: var(--text-primary); font-size: 1rem; }
        .my-club-role-badge { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.05em; padding: 2px 8px; border-radius: 4px; background: var(--bg-secondary); color: var(--text-secondary); white-space: nowrap; }
        .my-club-hours { color: var(--text-muted); font-size: 0.875rem; margin-bottom: 1rem; }
        .view-tasks-btn { display: inline-flex; align-items: center; gap: 0.375rem; color: var(--color-vit-gold); border: 1px solid var(--color-vit-gold); background: transparent; border-radius: 0.5rem; padding: 0.5rem 1rem; font-size: 0.875rem; cursor: pointer; transition: background 0.2s; }
        .view-tasks-btn:hover { background: var(--bg-secondary); }

        /* Expanded club tasks */
        .club-expanded-body { margin-top: 1rem; border-top: 1px solid var(--border-color); padding-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .no-tasks-msg { color: var(--text-muted); font-size: 0.875rem; font-style: italic; }
        .club-task-row { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.375rem 0; }
        .club-task-title { font-size: 0.875rem; color: var(--text-primary); flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .club-task-deadline { font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono); flex-shrink: 0; }
        .delete-task-btn { color: var(--text-muted); background: none; border: none; cursor: pointer; padding: 2px; display: flex; align-items: center; flex-shrink: 0; transition: color 0.15s; }
        .delete-task-btn:hover { color: var(--error-color); }

        /* Add task form */
        .add-task-form { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border-color); }
        .club-input { background: var(--bg-secondary); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 0.5rem; padding: 0.5rem; font-size: 0.875rem; width: 100%; box-sizing: border-box; }
        .club-input:focus { outline: none; border-color: var(--color-vit-gold); }
        .add-task-btn { background: var(--color-vit-gold); color: #0f172a; border: none; border-radius: 0.5rem; padding: 0.5rem 1rem; font-weight: 700; cursor: pointer; font-size: 0.875rem; align-self: flex-start; transition: opacity 0.2s; }
        .add-task-btn:hover { opacity: 0.85; }

        /* Other Clubs grid */
        .other-clubs-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        @media (min-width: 640px) { .other-clubs-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .other-clubs-grid { grid-template-columns: repeat(3, 1fr); } }
        .other-club-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 1.5rem; padding: 1.5rem; display: flex; flex-direction: column; }
        .other-club-name { font-family: var(--font-display); font-weight: bold; color: var(--text-primary); font-size: 1.05rem; margin-bottom: 0.375rem; }
        .other-club-desc { color: var(--text-muted); font-size: 0.875rem; }
        .other-club-activity { font-size: 0.8rem; color: var(--text-muted); font-style: italic; margin-top: 0.5rem; }

        /* Recruiting block */
        .recruiting-block { margin-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .badge-recruiting { background: rgba(34,197,94,0.1); color: #22c55e; padding: 3px 10px; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; }
        .last-day-text { color: #ef4444; font-size: 0.75rem; font-family: var(--font-mono); }
        .apply-btn { background: var(--color-vit-gold); color: #0f172a; border: none; border-radius: 0.5rem; padding: 0.5rem 1.25rem; font-weight: 700; width: 100%; margin-top: 0.75rem; cursor: pointer; font-size: 0.875rem; transition: opacity 0.2s; }
        .apply-btn:hover { opacity: 0.85; }

        /* Interest button & notification */
        .interest-confirmed { color: var(--color-vit-gold); font-size: 0.8rem; margin: 0; }
        .interest-btn { border: 1px solid var(--border-color); background: transparent; color: var(--text-secondary); border-radius: 0.5rem; padding: 0.5rem 1rem; width: 100%; cursor: pointer; font-size: 0.875rem; transition: border-color 0.2s, color 0.2s; }
        .interest-btn:hover { border-color: var(--color-vit-gold); color: var(--color-vit-gold); }
      `}</style>
    </div>
  );
};

export default Clubs;
