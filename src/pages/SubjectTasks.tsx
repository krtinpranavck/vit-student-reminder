import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, Task } from '../context/TaskContext';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  ChevronLeft, 
  AlertCircle,
  Calendar,
  BookOpen,
  X
} from '../components/Icons';
import { format, parseISO } from 'date-fns';

const SubjectTasks = () => {
  const { subjectName } = useParams();
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'Medium' as const,
    taskType: 'Assignment' as const,
    category: 'Academics'
  });

  const subjectTasks = tasks.filter(t => t.subject === subjectName);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    await addTask({
        ...newTask,
        subject: subjectName,
    });
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', deadline: '', priority: 'Medium', taskType: 'Assignment', category: 'Academics' });
  };

  const priorityColors = {
    High: 'text-red-400 bg-red-400/10 border-red-400/20',
    Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    Low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <Link to="/academics" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-4 group font-mono text-xs uppercase tracking-widest">
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Academics
          </Link>
          <h1 className="text-5xl font-display font-bold mb-2">
            {subjectName} <span className="text-vit-gold">Tasks</span>
          </h1>
          <p className="text-white/40 font-light">Manage assignments, quizzes, and projects for this subject.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-vit-gold text-slate-900 rounded-2xl font-bold flex items-center gap-2 hover:bg-yellow-300 transition-all shadow-lg shadow-vit-gold/20"
        >
          <Plus size={20} /> New Task
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {subjectTasks.length > 0 ? (
          subjectTasks.map((task, i) => (
            <motion.div 
              key={task.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`glass p-6 rounded-2xl flex items-center gap-6 border-white/5 hover:border-white/10 transition-all group ${task.isCompleted ? 'opacity-50' : ''}`}
            >
              <button 
                onClick={() => updateTask(task.id, { isCompleted: !task.isCompleted })}
                className="flex-shrink-0 text-vit-gold transition-transform active:scale-90"
              >
                {task.isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} className="text-white/20" />}
              </button>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className={`text-xl font-display font-bold truncate ${task.isCompleted ? 'line-through' : ''}`}>
                    {task.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest ${priorityColors[task.priority]}`}>
                    {task.priority}
                  </span>
                </div>
                <p className="text-white/40 text-sm line-clamp-1 mb-2 font-light">{task.description}</p>
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-white/20">
                  <span className="flex items-center gap-1.5"><Calendar size={12} /> {format(parseISO(task.deadline), 'PPp')}</span>
                  <span className="flex items-center gap-1.5"><BookOpen size={12} /> {task.taskType}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-3 rounded-xl bg-white/5 text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="glass p-20 rounded-3xl border-dashed border-white/10 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-white/20">
              <Plus size={32} />
            </div>
            <h3 className="text-xl font-display font-bold mb-2">No tasks found</h3>
            <p className="text-white/40 max-w-xs">Start by adding your first academic task for {subjectName}.</p>
          </div>
        )}
      </div>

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
              className="w-full max-w-lg glass p-10 rounded-3xl relative z-10 border-white/10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors bg-white/5 p-2 rounded-full"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-display font-bold mb-8">Add New {subjectName} Task</h2>
              
              <form onSubmit={handleAddTask} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Title</label>
                  <input 
                    type="text" 
                    required
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full glass bg-white/5 border-white/10 rounded-xl py-3 px-4 focus:border-vit-gold outline-none transition-all text-sm"
                    placeholder="E.g. Assignment 2"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Description</label>
                  <textarea 
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full glass bg-white/5 border-white/10 rounded-xl py-3 px-4 focus:border-vit-gold outline-none transition-all h-24 resize-none text-sm"
                    placeholder="Details about the task..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Priority</label>
                    <select 
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                      className="w-full glass bg-white/5 border-white/10 rounded-xl py-3 px-4 focus:border-vit-gold outline-none transition-all text-sm appearance-none"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Type</label>
                    <select 
                      value={newTask.taskType}
                      onChange={(e) => setNewTask({...newTask, taskType: e.target.value as any})}
                      className="w-full glass bg-white/5 border-white/10 rounded-xl py-3 px-4 focus:border-vit-gold outline-none transition-all text-sm appearance-none"
                    >
                      <option value="Assignment">Assignment</option>
                      <option value="Quiz">Quiz</option>
                      <option value="Exam">Exam</option>
                      <option value="Lab">Lab</option>
                      <option value="Project">Project</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Due Date</label>
                  <input 
                    type="datetime-local" 
                    required
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                    className="w-full glass bg-white/5 border-white/10 rounded-xl py-3 px-4 focus:border-vit-gold outline-none transition-all text-sm [color-scheme:dark]"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 bg-vit-gold text-slate-900 rounded-xl font-bold hover:bg-yellow-300 transition-all mt-6 shadow-lg shadow-vit-gold/20"
                >
                  Create Task
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SubjectTasks;
