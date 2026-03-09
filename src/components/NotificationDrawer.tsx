import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';
import { useAcademics } from '../context/AcademicsContext';
import { 
  Bell,
  AlertCircle,
  BookOpen,
  X,
  ChevronDown
} from './Icons';
import { format } from 'date-fns';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const { schedule } = useAcademics();
  
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('priority');
  const [showMediumLow, setShowMediumLow] = useState(false);

  // Filter tasks based on priority
  const highPriorityTasks = tasks.filter(t => t.priority === 'High');
  const otherTasks = tasks.filter(t => t.priority !== 'High');
  
  // Combine all items for date sorting if needed
  const upcomingExams = schedule;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Right Drawer */}
          <motion.div 
            initial={{ x: 350 }}
            animate={{ x: 0 }}
            exit={{ x: 350 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-slate-900 border-l border-slate-800 z-50 flex flex-col p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3 text-white">
                <Bell size={24} />
                <span className="text-xl font-display font-bold tracking-tighter">Notifications</span>
              </div>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex gap-2 mb-6">
              <button 
                onClick={() => setSortBy('priority')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${sortBy === 'priority' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                By Priority
              </button>
              <button 
                onClick={() => setSortBy('date')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${sortBy === 'date' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                By Date
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto pr-2 no-scrollbar">
              
              {sortBy === 'priority' ? (
                <>
                  {/* High Priority Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-red-400 mb-2 px-1">Critical Action Needed</h4>
                    {highPriorityTasks.map(task => (
                      <div key={task.id} onClick={() => { navigate('/dashboard'); onClose(); }} className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 cursor-pointer hover:bg-red-500/20 transition-all group">
                        <div className="flex items-start gap-3">
                          <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-white group-hover:text-red-300 transition-colors">{task.title}</div>
                            <div className="text-xs text-red-200/60 mt-1 line-clamp-2">{task.description}</div>
                            <div className="text-[10px] font-mono mt-2 text-red-400/80">Due: {format(new Date(task.deadline), 'MMM dd, HH:mm')}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    {upcomingExams.map(exam => (
                      <div key={`exam-${exam.id}`} onClick={() => { navigate('/academics'); onClose(); }} className="p-4 rounded-xl bg-yellow-400/10 border border-yellow-400/20 cursor-pointer hover:bg-yellow-400/20 transition-all group">
                        <div className="flex items-start gap-3">
                          <BookOpen size={18} className="text-yellow-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm font-semibold text-white group-hover:text-yellow-300 transition-colors">{exam.subject} {exam.type}</div>
                            <div className="text-[10px] font-mono mt-2 text-yellow-400/80">Exam Date: {format(new Date(exam.date), 'MMM dd')}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    {highPriorityTasks.length === 0 && upcomingExams.length === 0 && (
                      <div className="text-slate-500 text-sm italic px-2">No critical items.</div>
                    )}
                  </div>

                  {/* Collapsible Medium/Low Priority */}
                  <div className="pt-4 border-t border-slate-800">
                    <button 
                      onClick={() => setShowMediumLow(!showMediumLow)}
                      className="flex items-center justify-between w-full p-2 text-slate-400 hover:text-white transition-colors group"
                    >
                      <span className="text-xs font-mono uppercase tracking-widest">Other Tasks ({otherTasks.length})</span>
                      <motion.div animate={{ rotate: showMediumLow ? 180 : 0 }}><ChevronDown size={16} /></motion.div>
                    </button>
                    
                    <AnimatePresence>
                      {showMediumLow && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-2 mt-4 overflow-hidden"
                        >
                          {otherTasks.map(task => (
                            <div key={task.id} className="p-3 rounded-lg bg-slate-800 border border-slate-700 flex justify-between items-center group cursor-pointer hover:border-slate-600 transition-all">
                              <div>
                                <div className="text-sm font-medium text-slate-200">{task.title}</div>
                                <div className="text-[10px] text-slate-500">{task.priority} Priority</div>
                              </div>
                              <span className={`w-2 h-2 rounded-full ${task.priority === 'Medium' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                            </div>
                          ))}
                          {otherTasks.length === 0 && (
                            <div className="text-slate-500 text-sm italic py-2">No other pending tasks.</div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                /* By Date View - Simplified list ignoring priority */
                <div className="space-y-3">
                  {[...tasks].sort((a,b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).map(task => (
                    <div key={task.id} className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <div className="text-[10px] font-mono text-slate-400 mb-1">{format(new Date(task.deadline), 'MMM dd, yyyy')}</div>
                      <div className="text-sm font-medium text-slate-200">{task.title}</div>
                    </div>
                  ))}
                  {tasks.length === 0 && (
                     <div className="text-slate-500 text-sm italic px-2">No upcoming tasks.</div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationDrawer;
