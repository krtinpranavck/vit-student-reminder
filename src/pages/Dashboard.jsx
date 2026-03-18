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
  Trash2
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
  subDays
} from 'date-fns';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, addTask, deleteTask } = useTasks();
  const { schedule } = useAcademics();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDayDetailsOpen, setIsDayDetailsOpen] = useState(false);
  const [newTask, setNewTask] = useState({ 
    title: '', 
    description: '', 
    deadline: '', 
    category: 'Academics',
    priority: 'Medium'
  });

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');

  const handleAddTask = async (e) => {
    e.preventDefault();
    await addTask(newTask);
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', deadline: '', category: 'Academics', priority: 'Medium' });
  };

  const openAddTaskWithDate = () => {
    setIsDayDetailsOpen(false);
    // Format selectedDate for datetime-local (yyyy-MM-ddThh:mm)
    const formattedDate = format(selectedDate, "yyyy-MM-dd'T'HH:mm");
    setNewTask({ 
      ...newTask, 
      deadline: formattedDate 
    });
    setIsModalOpen(true);
  };

  // Calendar Logic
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
      const start = startOfWeek(startOfMonth(currentDate));
      const end = endOfWeek(endOfMonth(currentDate));
      return eachDayOfInterval({ start, end });
    } else if (viewMode === 'week') {
      const start = startOfWeek(currentDate);
      const end = endOfWeek(currentDate);
      return eachDayOfInterval({ start, end });
    } else {
      return [currentDate];
    }
  };

  const getPillClass = (cat) => {
    const c = cat?.toLowerCase() || 'academics';
    if (c.includes('academic')) return 'pill-academics';
    if (c.includes('club') || c.includes('volunteer')) return 'pill-clubs';
    if (c.includes('hostel')) return 'pill-hostel';
    if (c.includes('personal')) return 'pill-personal';
    return 'pill-academics';
  };

  const days = getDaysArray();

  // Find items for selected date (using filter for multiple tasks)
  const selectedDateTasks = tasks.filter(t => isSameDay(new Date(t.deadline), selectedDate));
  const selectedDateExams = schedule.filter(s => isSameDay(new Date(s.date), selectedDate));

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="dashboard-title-area">
          <h1 className="dashboard-title">
            Hello, <span className="dashboard-title-highlight">{user?.name.split(' ')[0]}</span>
          </h1>
          <p className="dashboard-subtitle">Welcome back to your dashboard.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-add-event"
        >
          <Plus size={20} /> Add Event/Task
        </button>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Upcoming Exams</span>
          <div className="stat-value-container">
            <span className="stat-value">{schedule.length < 10 ? `0${schedule.length}` : schedule.length}</span>
            <span className="stat-subtext">Next: {schedule[0]?.type || 'None'}</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active Tasks</span>
          <div className="stat-value-container">
            <span className="stat-value">
              {tasks.length < 10 ? `0${tasks.length}` : tasks.length}
            </span>
            <span className="stat-subtext">Total Pending</span>
          </div>
        </div>
      </div>

      {/* Interactive Calendar View */}
      <section className="calendar-section">
        <div className="calendar-header">
          <h2 className="calendar-title">Calendar</h2>
          <div className="view-mode-toggle">
            <button onClick={() => setViewMode('day')} className={`view-mode-btn ${viewMode === 'day' ? 'active' : ''}`}>Day</button>
            <button onClick={() => setViewMode('week')} className={`view-mode-btn ${viewMode === 'week' ? 'active' : ''}`}>Week</button>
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
            <button onClick={() => { setCurrentDate(new Date()); setSelectedDate(new Date()); }} className="calendar-today-btn">Today</button>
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
              const uniqueCategories = [...new Set(allItems.map(item => item.category || 'Academics'))];
              
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);
              const highPriority = dayTasks.some(t => t.priority === 'High');

              return (
                <div 
                  key={i} 
                  onClick={() => { setSelectedDate(day); setIsDayDetailsOpen(true); }}
                  className={`
                    calendar-cell 
                    ${viewMode === 'day' ? 'calendar-cell-day' : 'calendar-cell-month'}
                    ${isSelected ? 'selected' : ''}
                    ${!isCurrentMonth && viewMode === 'month' ? 'inactive' : ''}
                  `}
                >
                  <div className={`cell-number ${isToday ? 'today' : ''}`}>
                    {viewMode === 'day' ? format(day, 'EEEE') : format(day, 'd')}
                  </div>
                  
                  {viewMode !== 'day' && (
                    <div className="cell-pills">
                      {uniqueCategories.slice(0, 2).map((cat, idx) => (
                        <div key={idx} className={`category-pill ${getPillClass(cat)}`}>
                          {cat}
                        </div>
                      ))}
                      {uniqueCategories.length > 2 && (
                        <div className="category-pill pill-personal" style={{ opacity: 0.7 }}>
                          +{uniqueCategories.length - 2} more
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

      {/* Clicked Date Details Pop-out Modal */}
      {isDayDetailsOpen && (
        <div className="modal-overlay">
          <div 
            onClick={() => setIsDayDetailsOpen(false)}
            className="modal-backdrop"
          />
          <div className="modal-content" style={{ maxWidth: '32rem', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
            <button 
              onClick={() => setIsDayDetailsOpen(false)}
              className="modal-close-btn"
            >
              <X size={20} />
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
                        <span className={`modal-category-badge pill-academics`}>Academics</span>
                        {exam.subject} - {exam.type}
                      </div>
                      <div className="item-subtitle" style={{ color: 'var(--color-vit-gold)' }}>
                        {exam.location} • Academic Exam
                      </div>
                    </div>
                  </div>
                ))}

                {selectedDateTasks.map(task => (
                  <div key={`task-${task.id}`} className={`detail-item detail-task ${task.isCompleted ? 'completed' : ''}`}>
                    <AlertCircle size={20} className={task.priority === 'High' ? 'indicator-dot high' : task.priority === 'Medium' ? 'indicator-dot medium' : ''} style={{ background: 'transparent', width: 'auto', height: 'auto', boxShadow: 'none' }} color={task.priority === 'High' ? 'var(--error-color)' : task.priority === 'Medium' ? '#f59e0b' : '#10b981'} />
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
                  <div className="empty-state">
                    Nothing scheduled for this day. Free time!
                  </div>
                )}
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
                <button 
                  onClick={openAddTaskWithDate}
                  className="btn-modal-add"
                >
                  <Plus size={18} /> Add New Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div 
            onClick={() => setIsModalOpen(false)}
            className="modal-backdrop"
          />
          <div className="modal-content">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="modal-close-btn"
            >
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
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="form-input"
                  placeholder="E.g. Assignment 1"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="form-input form-textarea"
                  placeholder="Details about the task..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select 
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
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
                    onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                    className="form-input"
                  >
                    <option value="Academics">Academics</option>
                    <option value="Clubs">Clubs</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Deadline / Date</label>
                <input 
                  type="datetime-local" 
                  required
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                  className="form-input"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              
              <button
                type="submit"
                className="modal-submit-btn"
              >
                Create Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
