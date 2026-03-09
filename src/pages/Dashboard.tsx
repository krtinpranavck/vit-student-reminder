import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import { useAcademics } from '../context/AcademicsContext';
import { motion, AnimatePresence } from 'motion/react';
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
  const [newTask, setNewTask] = useState<{title: string; description: string; deadline: string; category: string; priority: "High" | "Medium" | "Low"}>({ 
    title: '', 
    description: '', 
    deadline: '', 
    category: 'Academics',
    priority: 'Medium'
  });

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    await addTask(newTask);
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', deadline: '', category: 'Academics', priority: 'Medium' });
  };

  const priorityColors = {
    High: 'text-red-400 bg-red-400/10 border-red-400/20',
    Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    Low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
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

  const days = getDaysArray();

  // Find items for selected date
  const selectedDateTasks = tasks.filter(t => isSameDay(new Date(t.deadline), selectedDate));
  const selectedDateExams = schedule.filter(s => isSameDay(new Date(s.date), selectedDate));

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-5xl font-display font-bold mb-2">
            Hello, <span className="text-yellow-400">{user?.name.split(' ')[0]}</span>
          </h1>
          <p className="text-slate-400 font-light">Welcome back to your dashboard.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-yellow-400 text-slate-900 rounded-2xl font-bold flex items-center gap-2 hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20"
        >
          <Plus size={20} /> Add Event/Task
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between shadow-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-8">Upcoming Exams</span>
          <div className="flex items-end gap-4">
            <span className="text-6xl font-display font-bold text-white">{schedule.length < 10 ? `0${schedule.length}` : schedule.length}</span>
            <span className="text-slate-400 text-sm font-mono mb-2">Next: {schedule[0]?.type || 'None'}</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between shadow-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-8">Active Tasks</span>
          <div className="flex items-end gap-4">
            <span className="text-6xl font-display font-bold text-white">
              {tasks.length < 10 ? `0${tasks.length}` : tasks.length}
            </span>
            <span className="text-slate-400 text-sm font-mono mb-2">Total Pending</span>
          </div>
        </div>
      </div>

      {/* Interactive Calendar View - Centered and Full Width */}
      <section className="flex flex-col mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-display font-bold">Calendar</h2>
          <div className="bg-slate-900 border border-slate-800 flex items-center p-1 rounded-xl">
            <button onClick={() => setViewMode('day')} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === 'day' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Day</button>
            <button onClick={() => setViewMode('week')} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === 'week' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Week</button>
            <button onClick={() => setViewMode('month')} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === 'month' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}>Month</button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex-1 flex flex-col shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <button onClick={prevDate} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors text-slate-300"><ChevronLeft size={20} /></button>
              <div className="text-xl font-display font-bold w-40 text-center text-white">
                {viewMode === 'day' ? format(currentDate, 'MMM dd, yyyy') : format(currentDate, 'MMMM yyyy')}
              </div>
              <button onClick={nextDate} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors text-slate-300"><ChevronRight size={20} /></button>
            </div>
            <button onClick={() => { setCurrentDate(new Date()); setSelectedDate(new Date()); }} className="text-xs font-mono uppercase tracking-widest text-yellow-400 hover:text-yellow-300 transition-colors font-bold">Today</button>
          </div>

          {viewMode !== 'day' && (
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-xs font-mono font-semibold text-slate-500 uppercase">{d}</div>
              ))}
            </div>
          )}

          <div className={`grid gap-3 ${viewMode === 'day' ? 'grid-cols-1' : 'grid-cols-7'}`}>
            {days.map((day, i) => {
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, currentDate);
              
              const hasTask = tasks.some(t => isSameDay(new Date(t.deadline), day));
              const hasExam = schedule.some(s => isSameDay(new Date(s.date), day));
              const highPriority = tasks.some(t => isSameDay(new Date(t.deadline), day) && t.priority === 'High');

              return (
                <motion.div 
                  key={i} 
                  onClick={() => setSelectedDate(day)}
                  className={`
                    relative group cursor-pointer transition-all border
                    ${viewMode === 'day' ? 'h-32 rounded-2xl p-6 bg-slate-800/50' : 'aspect-square rounded-2xl flex flex-col items-center justify-center bg-slate-800/20'}
                    ${isSelected ? 'border-yellow-400 bg-yellow-400/5 shadow-[0_0_15px_rgba(250,204,21,0.1)]' : 'border-slate-800 hover:border-slate-600 hover:bg-slate-800'}
                    ${!isCurrentMonth && viewMode === 'month' ? 'opacity-30' : 'opacity-100'}
                  `}
                >
                  <div className={`
                    text-sm font-mono z-10 
                    ${viewMode === 'day' ? 'text-3xl font-display font-bold' : 'font-semibold'}
                    ${isToday ? 'text-yellow-400' : 'text-slate-300'}
                  `}>
                    {viewMode === 'day' ? format(day, 'EEEE') : format(day, 'd')}
                  </div>
                  
                  {viewMode !== 'day' && (
                    <div className="flex gap-1.5 mt-2 z-10">
                      {hasTask && <div className={`w-2 h-2 rounded-full shadow-sm ${highPriority ? 'bg-red-500 shadow-red-500/50' : 'bg-blue-500 shadow-blue-500/50'}`} />}
                      {hasExam && <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm shadow-yellow-400/50" />}
                    </div>
                  )}

                  {viewMode === 'day' && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {hasTask && <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-[10px] font-mono font-bold border border-blue-500/20">{tasks.filter(t => isSameDay(new Date(t.deadline), day)).length} Tasks</span>}
                        {hasExam && <span className="px-3 py-1 rounded-lg bg-yellow-400/10 text-yellow-500 text-[10px] font-mono font-bold border border-yellow-400/20">Exam</span>}
                      </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Clicked Date Details Panel */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedDate.toString()}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8 pt-8 border-t border-slate-800"
            >
              <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-3 text-white">
                <Calendar size={20} className="text-yellow-400" />
                Schedule for {format(selectedDate, 'MMM dd, yyyy')}
              </h3>
              
              <div className="space-y-4">
                {selectedDateExams.map(exam => (
                  <div key={`exam-${exam.id}`} className="flex items-center gap-4 p-4 rounded-xl bg-yellow-400/5 border border-yellow-400/20">
                    <BookOpen size={20} className="text-yellow-400" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white">{exam.subject} - {exam.type}</div>
                      <div className="text-xs text-yellow-400/80 font-mono mt-1">Academic Exam</div>
                    </div>
                  </div>
                ))}

                {selectedDateTasks.map(task => (
                  <div key={`task-${task.id}`} className={`flex items-center gap-4 p-4 rounded-xl border group transition-all ${task.isCompleted ? 'bg-white/5 border-white/5 opacity-50' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'}`}>
                    <AlertCircle size={20} className={task.priority === 'High' ? 'text-red-400' : task.priority === 'Medium' ? 'text-amber-400' : 'text-emerald-400'} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white truncate flex items-center gap-2">
                        {task.isCompleted && <span className="text-[8px] px-1.5 py-0.5 bg-white/10 rounded uppercase tracking-widest text-white/40">Done</span>}
                        {task.title}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1 flex items-center gap-2 truncate">
                        <span>{format(new Date(task.deadline), 'hh:mm a')}</span>
                        <span>•</span>
                        <span className="text-vit-gold">{task.subject || task.category}</span>
                        <span>•</span>
                        <span>{task.taskType || 'Task'}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-all font-light"
                      title="Delete Task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                {selectedDateExams.length === 0 && selectedDateTasks.length === 0 && (
                  <div className="p-8 rounded-2xl bg-slate-800/20 border border-slate-800 border-dashed text-slate-500 text-sm font-medium text-center">
                    Nothing scheduled for this day. Free time!
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-lg bg-slate-900 border border-slate-700 p-10 rounded-3xl shadow-2xl relative z-10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-display font-bold mb-8 text-white">Add New Event</h2>
              
              <form onSubmit={handleAddTask} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Title</label>
                  <input 
                    type="text" 
                    required
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 outline-none transition-all text-white text-sm"
                    placeholder="E.g. Assignment 1"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Description</label>
                  <textarea 
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 outline-none transition-all h-24 resize-none text-white text-sm"
                    placeholder="Details about the task..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Priority</label>
                    <select 
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value as "High"|"Medium"|"Low"})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 outline-none transition-all text-white text-sm appearance-none"
                    >
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Category</label>
                    <select 
                      value={newTask.category}
                      onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 outline-none transition-all text-white text-sm appearance-none"
                    >
                      <option value="Academics">Academics</option>
                      <option value="Clubs">Clubs</option>
                      <option value="Hostel">Hostel</option>
                      <option value="Personal">Personal</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Deadline / Date</label>
                  <input 
                    type="datetime-local" 
                    required
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400 outline-none transition-all text-white text-sm [color-scheme:dark]"
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-yellow-400 text-slate-900 rounded-xl font-bold hover:bg-yellow-300 transition-colors mt-6 shadow-lg shadow-yellow-400/20"
                >
                  Create Event
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
