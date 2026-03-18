import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { useAcademics } from '../context/AcademicsContext';
import {
  Plus,
  Calendar,
  AlertCircle,
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Bell,
  Clock,
  Edit2,
  Check
} from '../components/Icons';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  differenceInHours,
  differenceInDays
} from 'date-fns';

const VIT_DATES = [
  { name: 'CAT-1 Exam Period',          date: new Date('2026-01-17') },
  { name: 'Hostel Mock Registration',   date: new Date('2026-03-22') },
  { name: 'CAT-2 Exam Period',           date: new Date('2026-03-21') },
  { name: 'Midsem Feedback Submission',  date: new Date('2026-03-25') },
  { name: 'Proctor Meeting',             date: new Date('2026-03-26') },
  { name: 'Hostel Room Registration',    date: new Date('2026-04-01') },
  { name: 'Wishlist Registration',       date: new Date('2026-04-10') },
  { name: 'FFCS Course Registration',   date: new Date('2026-04-15') },
  { name: 'FAT Exam Period',             date: new Date('2026-05-09') },
];

const SUBJECTS = [
  'Complex Variables (A1+TA1+TAA1)',
  'Computer Networks (B2+TB2)',
  'Theory of Computation (C2+TC2)',
  'Database Systems (D2+TD2)',
  'STS (E2+TE2)',
  'Artificial Intelligence (F2+TF2)',
  'Web Programming (TG2)',
];

const CLUBS = [
  'Toastmasters International',
  'AI Club',
  'GDG',
  'Dance Club',
];

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const { schedule } = useAcademics();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDayDetailsOpen, setIsDayDetailsOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    deadline: '',
    category: 'Academics',
    priority: 'Medium',
    subject: '',
  });

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');

  // Task Detail Popup State
  const [taskDetailPopup, setTaskDetailPopup] = useState(null);
  const [isEditingPopup, setIsEditingPopup] = useState(false);
  const [editPopupData, setEditPopupData] = useState({ title: '', description: '' });

  const now = new Date();

  // ── Stats computations ──────────────────────────────────────────────────────
  const upcomingExams = [...schedule]
    .filter(s => new Date(s.date) >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const nextExam = upcomingExams[0] || null;

  const pendingTasksSorted = tasks
    .filter(t => !t.isCompleted)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  const top2Tasks = pendingTasksSorted.slice(0, 2);
  const urgentTask = pendingTasksSorted[0] || null;

  // ── Today summary ────────────────────────────────────────────────────────────
  const today = new Date();
  const todayClasses     = schedule.filter(s => isSameDay(new Date(s.date), today));
  const todayAssignments = tasks.filter(t => isSameDay(new Date(t.deadline), today) && !t.isCompleted);
  const todayEvents      = tasks.filter(t =>
    isSameDay(new Date(t.deadline), today) &&
    (t.category === 'Clubs' || t.category === 'Events')
  );

  // ── Helpers ──────────────────────────────────────────────────────────────────
  const getCountdown = (date) => {
    const diff = differenceInDays(date, now);
    if (diff < 0)  return { label: 'Completed',         color: 'var(--text-muted)' };
    if (diff < 3)  return { label: `${diff} days left`, color: '#ef4444' };
    if (diff <= 7) return { label: `${diff} days left`, color: '#f97316' };
    return           { label: `${diff} days left`, color: 'var(--color-vit-gold)' };
  };

  const getDeadlineColor = (deadline) => {
    const hrs = differenceInHours(new Date(deadline), now);
    if (hrs < 24) return '#ef4444';
    if (hrs < 48) return '#f59e0b';
    return 'var(--text-secondary)';
  };

  const getUrgentLabel = (deadline) => {
    const hrs = differenceInHours(new Date(deadline), now);
    if (hrs < 0)  return 'Overdue!';
    if (hrs < 48) return `Due in ${hrs} hrs`;
    return `Due in ${differenceInDays(new Date(deadline), now)} days`;
  };

  const getPriorityDotColor = (priority) => {
    if (priority === 'High')   return '#ef4444';
    if (priority === 'Medium') return '#f59e0b';
    return '#22c55e';
  };

  const getPillClass = (cat) => {
    const c = cat?.toLowerCase() || 'academics';
    if (c.includes('academic'))                        return 'pill-academics';
    if (c.includes('club') || c.includes('volunteer')) return 'pill-clubs';
    if (c.includes('hostel'))                          return 'pill-hostel';
    if (c.includes('personal'))                        return 'pill-personal';
    return 'pill-academics';
  };

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleAddTask = async (e) => {
    e.preventDefault();
    await addTask(newTask);
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', deadline: '', category: 'Academics', priority: 'Medium', subject: '' });
  };

  const openAddTaskWithDate = () => {
    setIsDayDetailsOpen(false);
    const formattedDate = format(selectedDate, "yyyy-MM-dd'T'HH:mm");
    setNewTask({ ...newTask, deadline: formattedDate });
    setIsModalOpen(true);
  };

  const closeTaskDetail = () => {
    setTaskDetailPopup(null);
    setIsEditingPopup(false);
    setEditPopupData({ title: '', description: '' });
  };

  const handleToggleComplete = async (task) => {
    const updated = { isCompleted: !task.isCompleted };
    await updateTask(task.id, updated);
    setTaskDetailPopup({ ...task, ...updated });
  };

  const handleSaveEdit = async () => {
    await updateTask(taskDetailPopup.id, editPopupData);
    setTaskDetailPopup({ ...taskDetailPopup, ...editPopupData });
    setIsEditingPopup(false);
  };

  const handleAddVitDate = async (vd) => {
    await addTask({
      title: vd.name,
      description: 'VIT Chennai Important Date',
      deadline: vd.date.toISOString(),
      category: 'Personal',
      priority: 'Medium',
    });
  };

  // ── Calendar logic ────────────────────────────────────────────────────────────
  const nextDate = () => {
    if (viewMode === 'month') setCurrentDate(addMonths(currentDate, 1));
    else if (viewMode === 'week') setCurrentDate(addWeeks(currentDate, 1));
    else setCurrentDate(addDays(currentDate, 1));
  };

  const prevDate = () => {
    if (viewMode === 'month') setCurrentDate(subMonths(currentDate, 1));
    else if (viewMode === 'week') setCurrentDate(subWeeks(currentDate, 1));
    else setCurrentDate(subDays(currentDate, 1));
  };

  const getDaysArray = () => {
    if (viewMode === 'month') {
      return eachDayOfInterval({
        start: startOfWeek(startOfMonth(currentDate)),
        end: endOfWeek(endOfMonth(currentDate)),
      });
    } else if (viewMode === 'week') {
      return eachDayOfInterval({
        start: startOfWeek(currentDate),
        end: endOfWeek(currentDate),
      });
    } else {
      return [currentDate];
    }
  };

  const days = getDaysArray();
  const selectedDateTasks = tasks.filter(t => isSameDay(new Date(t.deadline), selectedDate));
  const selectedDateExams = schedule.filter(s => isSameDay(new Date(s.date), selectedDate));

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div className="dashboard-container" style={{ gap: '2rem' }}>

      {/* ── Header ── */}
      <header className="dashboard-header">
        <div className="dashboard-title-area">
          <h1 className="dashboard-title">
            Hello, <span className="dashboard-title-highlight">{user?.name.split(' ')[0]}</span>
          </h1>
          <p className="dashboard-subtitle">Welcome back to your dashboard.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-add-event">
          <Plus size={20} /> Add Event/Task
        </button>
      </header>

      {/* ── Stats Grid — 3 upgraded cards ── */}
      <div className="stats-grid dash-stats-grid">

        {/* Card 1 — Next Exam */}
        <div className="stat-card dash-stat-card">
          <div className="dash-stat-header">
            <BookOpen size={16} color="var(--color-vit-gold)" />
            <span className="stat-label" style={{ marginBottom: 0 }}>Next Exam</span>
          </div>
          {nextExam ? (
            <div className="dash-stat-body">
              <div className="dash-stat-main">{nextExam.subject}</div>
              <div className="dash-stat-row">
                <span className="modal-category-badge pill-academics">{nextExam.type}</span>
                <span className="dash-stat-meta">
                  {format(new Date(nextExam.date), 'MMM dd')}{nextExam.time ? ` • ${nextExam.time}` : ''}
                </span>
              </div>
              {nextExam.location && <div className="dash-stat-venue">{nextExam.location}</div>}
            </div>
          ) : (
            <div className="dash-stat-empty">No exams scheduled</div>
          )}
        </div>

        {/* Card 2 — Top 2 Pending Tasks */}
        <div className="stat-card dash-stat-card">
          <div className="dash-stat-header">
            <Clock size={16} color="var(--color-vit-gold)" />
            <span className="stat-label" style={{ marginBottom: 0 }}>Pending Tasks</span>
          </div>
          {top2Tasks.length > 0 ? (
            <div className="dash-stat-body">
              {top2Tasks.map(task => (
                <div key={task.id} className="dash-pending-row">
                  <div className="dash-pending-left">
                    <span className={`modal-category-badge ${getPillClass(task.category)}`}>{task.category}</span>
                    <span className="dash-pending-title">{task.title}</span>
                  </div>
                  <span className="dash-pending-deadline" style={{ color: getDeadlineColor(task.deadline) }}>
                    {format(new Date(task.deadline), 'MMM dd, HH:mm')}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="dash-stat-empty">No pending tasks</div>
          )}
        </div>

        {/* Card 3 — Urgent Deadline */}
        <div className="stat-card dash-stat-card">
          <div className="dash-stat-header">
            <AlertCircle size={16} color="var(--color-vit-gold)" />
            <span className="stat-label" style={{ marginBottom: 0 }}>Urgent Deadline</span>
          </div>
          {urgentTask ? (
            <div className="dash-stat-body">
              <div className="dash-stat-main">{urgentTask.title}</div>
              <div className="dash-stat-row">
                <span className={`modal-category-badge ${getPillClass(urgentTask.category)}`}>{urgentTask.category}</span>
                <span className="dash-countdown" style={{ color: getDeadlineColor(urgentTask.deadline) }}>
                  {getUrgentLabel(urgentTask.deadline)}
                </span>
              </div>
            </div>
          ) : (
            <div className="dash-stat-empty">All clear for now 🎉</div>
          )}
        </div>

      </div>

      {/* ── Today Summary ── */}
      <div className="dash-today-card">
        <h3 className="dash-section-title">
          <Calendar size={18} color="var(--color-vit-gold)" />
          Today — {format(today, 'EEEE, MMM dd')}
        </h3>
        <div className="dash-today-grid">

          <div className="dash-today-section">
            <div className="dash-today-section-hdr">
              <BookOpen size={14} color="var(--color-vit-gold)" />
              <span>Classes Today</span>
            </div>
            {todayClasses.length > 0
              ? todayClasses.map((cls, i) => (
                  <div key={i} className="dash-today-item">
                    <span className="dash-today-name">{cls.subject}</span>
                    <span className="dash-today-time">{cls.time || ''}</span>
                  </div>
                ))
              : <div className="dash-today-empty">No classes scheduled</div>}
          </div>

          <div className="dash-today-section">
            <div className="dash-today-section-hdr">
              <Clock size={14} color="var(--color-vit-gold)" />
              <span>Assignments Due</span>
            </div>
            {todayAssignments.length > 0
              ? todayAssignments.map(t => (
                  <div key={t.id} className="dash-today-item">
                    <span className="dash-today-name">{t.title}</span>
                    <span className="dash-today-time">{format(new Date(t.deadline), 'hh:mm a')}</span>
                  </div>
                ))
              : <div className="dash-today-empty">Nothing due today</div>}
          </div>

          <div className="dash-today-section">
            <div className="dash-today-section-hdr">
              <Bell size={14} color="var(--color-vit-gold)" />
              <span>Events Today</span>
            </div>
            {todayEvents.length > 0
              ? todayEvents.map(t => (
                  <div key={t.id} className="dash-today-item">
                    <span className="dash-today-name">{t.title}</span>
                    <span className="dash-today-time">{format(new Date(t.deadline), 'hh:mm a')}</span>
                  </div>
                ))
              : <div className="dash-today-empty">No events today</div>}
          </div>

        </div>
      </div>

      {/* ── VIT Chennai Updates ── */}
      <div className="dash-vit-updates">
        <h3 className="dash-section-title" style={{ marginBottom: '1rem' }}>
          <Calendar size={18} color="var(--color-vit-gold)" />
          VIT Chennai Updates
        </h3>
        <div className="dash-vit-scroll no-scrollbar">
          {VIT_DATES.map((vd, i) => {
            const cd = getCountdown(vd.date);
            return (
              <div
                key={i}
                className="dash-vit-card"
                onClick={() => handleAddVitDate(vd)}
                title="Click to add to calendar"
              >
                <div className="dash-vit-icon">
                  <Calendar size={15} color="var(--color-vit-gold)" />
                </div>
                <div className="dash-vit-name">{vd.name}</div>
                <div className="dash-vit-date">{format(vd.date, 'MMM dd, yyyy')}</div>
                <div className="dash-vit-countdown" style={{ color: cd.color }}>{cd.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Interactive Calendar ── */}
      <section className="calendar-section">
        <div className="calendar-header">
          <h2 className="calendar-title">Calendar</h2>
          <div className="view-mode-toggle">
            <button onClick={() => setViewMode('day')}   className={`view-mode-btn ${viewMode === 'day'   ? 'active' : ''}`}>Day</button>
            <button onClick={() => setViewMode('week')}  className={`view-mode-btn ${viewMode === 'week'  ? 'active' : ''}`}>Week</button>
            <button onClick={() => setViewMode('month')} className={`view-mode-btn ${viewMode === 'month' ? 'active' : ''}`}>Month</button>
          </div>
        </div>

        <div className="calendar-container">
          <div className="calendar-nav">
            <div className="calendar-nav-left">
              <button onClick={prevDate} className="calendar-nav-btn"><ChevronLeft size={20} /></button>
              <div className="calendar-current-date">
                {viewMode === 'day' ? format(currentDate, 'MMM dd, yyyy') : format(currentDate, 'MMMM yyyy')}
              </div>
              <button onClick={nextDate} className="calendar-nav-btn"><ChevronRight size={20} /></button>
            </div>
            <button
              onClick={() => { setCurrentDate(new Date()); setSelectedDate(new Date()); }}
              className="calendar-today-btn"
            >
              Today
            </button>
          </div>

          {viewMode !== 'day' && (
            <div className="calendar-days-header">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="calendar-day-label">{d}</div>
              ))}
            </div>
          )}

          <div className={`calendar-grid ${viewMode === 'day' ? 'calendar-grid-day' : 'calendar-grid-multi'}`}>
            {days.map((day, i) => {
              const dayTasks = tasks.filter(t => isSameDay(new Date(t.deadline), day));
              const dayExams = schedule.filter(s => isSameDay(new Date(s.date), day));
              const allItems = [...dayTasks, ...dayExams];

              const isSelected     = isSameDay(day, selectedDate);
              const isToday        = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);

              return (
                <div
                  key={i}
                  onClick={() => { setSelectedDate(day); setIsDayDetailsOpen(true); }}
                  className={`calendar-cell ${viewMode === 'day' ? 'calendar-cell-day' : 'calendar-cell-month'} ${isSelected ? 'selected' : ''} ${!isCurrentMonth && viewMode === 'month' ? 'inactive' : ''}`}
                >
                  <div
                    className={`cell-number ${isToday ? 'today' : ''}`}
                    onClick={(e) => { e.stopPropagation(); setSelectedDate(day); setIsDayDetailsOpen(true); }}
                  >
                    {viewMode === 'day' ? format(day, 'EEEE') : format(day, 'd')}
                  </div>

                  {viewMode !== 'day' && (
                    <div className="cell-pills">
                      {dayTasks.slice(0, 2).map((task, idx) => (
                        <div
                          key={idx}
                          className={`category-pill ${getPillClass(task.category)}`}
                          onClick={(e) => { e.stopPropagation(); setTaskDetailPopup(task); }}
                          title={task.title}
                        >
                          <span
                            className="pill-priority-dot"
                            style={{ backgroundColor: getPriorityDotColor(task.priority) }}
                          />
                          <span className="pill-text">{task.category}</span>
                          <span className="pill-priority-label" style={{
                            fontSize: '0.45rem',
                            fontWeight: 700,
                            color: getPriorityDotColor(task.priority),
                            marginLeft: 'auto',
                            flexShrink: 0,
                            textTransform: 'uppercase',
                            letterSpacing: '0.03em'
                          }}>
                            {task.priority === 'High' ? 'H' : task.priority === 'Medium' ? 'M' : 'L'}
                          </span>
                        </div>
                      ))}
                      {dayExams
                        .slice(0, Math.max(0, 2 - Math.min(dayTasks.length, 2)))
                        .map((exam, idx) => (
                          <div key={`ex-${idx}`} className="category-pill pill-academics">
                            <span className="pill-priority-dot" style={{ backgroundColor: 'var(--color-vit-gold)' }} />
                            <span className="pill-text">Academics</span>
                          </div>
                        ))}
                      {allItems.length > 2 && (
                        <div className="category-pill pill-personal" style={{ opacity: 0.7 }}>
                          +{allItems.length - 2} more
                        </div>
                      )}
                    </div>
                  )}

                  {viewMode === 'day' && (
                    <div className="cell-tags">
                      {dayTasks.length > 0 && <span className="tag tag-task">{dayTasks.length} Tasks</span>}
                      {dayExams.length > 0 && <span className="tag tag-exam">{dayExams.length} Exams</span>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Day Details Modal (existing) ── */}
      {isDayDetailsOpen && (
        <div className="modal-overlay">
          <div onClick={() => setIsDayDetailsOpen(false)} className="modal-backdrop" />
          <div className="modal-content" style={{ maxWidth: '32rem', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
            <button onClick={() => setIsDayDetailsOpen(false)} className="modal-close-btn">
              <X size={20} />
            </button>
            <button onClick={openAddTaskWithDate} style={{
              position: 'absolute',
              top: '1.5rem',
              right: '4rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.375rem',
              padding: '0.375rem 0.75rem',
              backgroundColor: 'var(--color-vit-gold)',
              color: '#0f172a',
              borderRadius: '0.5rem',
              fontSize: '0.75rem',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer'
            }}>
              <Plus size={14} /> Add Task
            </button>
            <div className="details-panel no-scrollbar" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none', overflowY: 'auto' }}>
              <h3 className="details-title">
                <Calendar size={20} color="var(--color-vit-gold)" />
                Schedule for {format(selectedDate, 'MMM dd, yyyy')}
              </h3>
              <div className="details-list">
                {selectedDateExams.map(exam => (
                  <div key={`exam-${exam.id}`} className="detail-item detail-exam">
                    <BookOpen size={20} color="var(--color-vit-gold)" />
                    <div className="item-info">
                      <div className="item-title">
                        <span className="modal-category-badge pill-academics">Academics</span>
                        {exam.subject} - {exam.type}
                      </div>
                      <div className="item-subtitle" style={{ color: 'var(--color-vit-gold)' }}>
                        {exam.location} • Academic Exam
                      </div>
                    </div>
                  </div>
                ))}
                {selectedDateTasks.map(task => (
                  <div key={`task-${task.id}`} className={`detail-item detail-task ${task.isCompleted ? 'completed' : ''}`} onClick={(e) => { e.stopPropagation(); setTaskDetailPopup(task); }}>
                    <AlertCircle
                      size={20}
                      style={{ background: 'transparent', width: 'auto', height: 'auto', boxShadow: 'none' }}
                      color={task.priority === 'High' ? 'var(--error-color)' : task.priority === 'Medium' ? '#f59e0b' : '#10b981'}
                    />
                    <div className="item-info">
                      <div className="item-title">
                        {task.isCompleted && <span className="item-badge">Done</span>}
                        <span className={`modal-category-badge ${getPillClass(task.category)}`}>{task.category}</span>
                        {task.title}
                      </div>
                      <div className="item-subtitle">
                        <span>{format(new Date(task.deadline), 'hh:mm a')}</span>
                        <span>•</span>
                        <span style={{ color: 'var(--color-vit-gold)' }}>{task.location || task.subject || task.category}</span>
                        <span>•</span>
                        <span>{task.taskType || 'Task'}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                      className="item-delete-btn"
                      title="Delete Task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                {selectedDateExams.length === 0 && selectedDateTasks.length === 0 && (
                  <div className="empty-state">Nothing scheduled for this day. Free time!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Task Detail Popup ── */}
      {taskDetailPopup && (
        <div className="modal-overlay">
          <div onClick={closeTaskDetail} className="modal-backdrop" />
          <div className="modal-content dash-task-popup">
            {/* Close — top left */}
            <button
              onClick={closeTaskDetail}
              className="modal-close-btn"
              style={{ left: '1.5rem', right: 'auto' }}
            >
              <X size={20} />
            </button>
            {/* Delete — top right */}
            <button
              onClick={() => { deleteTask(taskDetailPopup.id); closeTaskDetail(); }}
              className="modal-close-btn dash-popup-delete-btn"
            >
              <Trash2 size={18} />
            </button>

            {isEditingPopup ? (
              <div className="dash-popup-edit-form">
                <div className="form-group">
                  <label className="form-label">Title</label>
                  <input
                    className="form-input"
                    value={editPopupData.title}
                    onChange={e => setEditPopupData({ ...editPopupData, title: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input form-textarea"
                    value={editPopupData.description}
                    onChange={e => setEditPopupData({ ...editPopupData, description: e.target.value })}
                  />
                </div>
                <div className="dash-popup-actions">
                  <button onClick={handleSaveEdit} className="dash-popup-complete-btn">
                    <Check size={15} /> Save
                  </button>
                  <button onClick={() => setIsEditingPopup(false)} className="dash-popup-edit-btn">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className={`dash-popup-title ${taskDetailPopup.isCompleted ? 'dash-popup-done' : ''}`}>
                  {taskDetailPopup.title}
                </h2>
                <p className="dash-popup-desc">
                  {taskDetailPopup.description || 'No description provided.'}
                </p>
                <div className="dash-popup-meta">
                  <span className={`modal-category-badge ${getPillClass(taskDetailPopup.category)}`}>
                    {taskDetailPopup.category}
                  </span>
                  <span
                    className="dash-priority-badge"
                    style={{
                      backgroundColor: taskDetailPopup.priority === 'High'
                        ? 'rgba(239,68,68,0.15)'
                        : taskDetailPopup.priority === 'Medium'
                          ? 'rgba(245,158,11,0.15)'
                          : 'rgba(34,197,94,0.15)',
                      color: taskDetailPopup.priority === 'High'
                        ? '#ef4444'
                        : taskDetailPopup.priority === 'Medium'
                          ? '#f59e0b'
                          : '#22c55e',
                    }}
                  >
                    {taskDetailPopup.priority} Priority
                  </span>
                </div>
                {taskDetailPopup.deadline && (
                  <div className="dash-popup-deadline">
                    <Clock size={13} />
                    {format(new Date(taskDetailPopup.deadline), 'MMM dd, yyyy • hh:mm a')}
                  </div>
                )}
                <div className="dash-popup-actions">
                  <button
                    onClick={() => {
                      setEditPopupData({ title: taskDetailPopup.title, description: taskDetailPopup.description || '' });
                      setIsEditingPopup(true);
                    }}
                    className="dash-popup-edit-btn"
                  >
                    <Edit2 size={15} /> Edit
                  </button>
                  <button
                    onClick={() => handleToggleComplete(taskDetailPopup)}
                    className="dash-popup-complete-btn"
                    style={{
                      backgroundColor: taskDetailPopup.isCompleted ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)',
                      color: taskDetailPopup.isCompleted ? '#ef4444' : '#22c55e',
                    }}
                  >
                    <Check size={15} />
                    {taskDetailPopup.isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Add Task Modal ── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div onClick={() => setIsModalOpen(false)} className="modal-backdrop" />
          <div className="modal-content">
            <button onClick={() => setIsModalOpen(false)} className="modal-close-btn">
              <X size={20} />
            </button>
            <h2 className="modal-title">Add New Event</h2>
            <form onSubmit={handleAddTask}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="form-input"
                  placeholder="E.g. Assignment 1"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="form-input form-textarea"
                  placeholder="Details about the task..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                    className="form-input"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    value={newTask.category}
                    onChange={(e) => setNewTask({ ...newTask, category: e.target.value, subject: '' })}
                    className="form-input"
                  >
                    <option value="Academics">Academics</option>
                    <option value="Clubs">Clubs</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
              </div>

              {newTask.category === 'Academics' && (
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    value={newTask.subject}
                    onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select Subject</option>
                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}

              {newTask.category === 'Clubs' && (
                <div className="form-group">
                  <label className="form-label">Club</label>
                  <select
                    value={newTask.subject}
                    onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select Club</option>
                    {CLUBS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Deadline / Date</label>
                <input
                  type="datetime-local"
                  required
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                  className="form-input"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              <button type="submit" className="modal-submit-btn">Create Event</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
