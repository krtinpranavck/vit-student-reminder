import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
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

const formatDate = (dateString, formatType) => {
  const d = new Date(dateString);
  if (formatType === 'PPp') {
     const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
     const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
     return `${dateStr} at ${timeStr}`;
  }
  return d.toLocaleDateString();
};

const SubjectTasks = () => {
  const { subjectName } = useParams();
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 'Medium',
    taskType: 'Assignment',
    category: 'Academics'
  });

  const subjectTasks = tasks.filter(t => t.subject === subjectName);

  const handleAddTask = async (e) => {
    e.preventDefault();
    await addTask({
        ...newTask,
        subject: subjectName,
    });
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', deadline: '', priority: 'Medium', taskType: 'Assignment', category: 'Academics' });
  };

  const priorityColors = {
    High: 'text-red-400 bg-red-400-10 border-red-400-20',
    Medium: 'text-amber-400 bg-amber-400-10 border-amber-400-20',
    Low: 'text-emerald-400 bg-emerald-400-10 border-emerald-400-20'
  };

  return (
    <div className="page-wrapper pb-20">
      <header className="subject-header">
        <div>
          <Link to="/academics" className="back-link group">
            <ChevronLeft size={16} className="back-icon" />
            Back to Academics
          </Link>
          <h1 className="page-title">
            {subjectName} <span className="highlight-gold">Tasks</span>
          </h1>
          <p className="page-subtitle">Manage assignments, quizzes, and projects for this subject.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="create-btn"
        >
          <Plus size={20} /> New Task
        </button>
      </header>

      <div className="tasks-list">
        {subjectTasks.length > 0 ? (
          subjectTasks.map((task, i) => (
            <div 
              key={task.id}
              className={`task-row glass group ${task.isCompleted ? 'task-completed' : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <button 
                onClick={() => updateTask(task.id, { isCompleted: !task.isCompleted })}
                className="check-btn"
              >
                {task.isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} className="icon-muted" />}
              </button>
              
              <div className="task-content">
                <div className="task-header-row">
                  <h3 className={`task-title ${task.isCompleted ? 'text-strikethrough' : ''}`}>
                    {task.title}
                  </h3>
                  <span className={`priority-badge ${priorityColors[task.priority] || 'bg-white-5'}`}>
                    {task.priority}
                  </span>
                </div>
                <p className="task-desc">{task.description}</p>
                <div className="task-meta">
                  <span className="meta-item"><Calendar size={12} /> {formatDate(task.deadline, 'PPp')}</span>
                  <span className="meta-item"><BookOpen size={12} /> {task.taskType}</span>
                </div>
              </div>

              <div className="task-actions">
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="delete-task-btn"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-tasks-state glass">
            <div className="empty-icon-wrapper">
              <Plus size={32} />
            </div>
            <h3 className="empty-title">No tasks found</h3>
            <p className="empty-desc">Start by adding your first academic task for {subjectName}.</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div 
            className="modal-backdrop"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="modal-content glass zoom-in-enter">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="modal-close-btn"
            >
              <X size={20} />
            </button>
            
            <h2 className="modal-form-title">Add New {subjectName} Task</h2>
            
            <form onSubmit={handleAddTask} className="modal-form">
              <div className="input-group">
                <label className="input-label">Title</label>
                <input 
                  type="text" 
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="form-input glass"
                  placeholder="E.g. Assignment 2"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea 
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  className="form-textarea glass"
                  placeholder="Details about the task..."
                />
              </div>
              <div className="form-row-2">
                <div className="input-group">
                  <label className="input-label">Priority</label>
                  <select 
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    className="form-select glass"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Type</label>
                  <select 
                    value={newTask.taskType}
                    onChange={(e) => setNewTask({...newTask, taskType: e.target.value})}
                    className="form-select glass"
                  >
                    <option value="Assignment">Assignment</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Exam">Exam</option>
                    <option value="Lab">Lab</option>
                    <option value="Project">Project</option>
                  </select>
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Due Date</label>
                <input 
                  type="datetime-local" 
                  required
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                  className="form-input glass dark-scheme"
                />
              </div>
              
              <button
                type="submit"
                className="form-submit-btn"
              >
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .page-wrapper { display: flex; flex-direction: column; gap: 3rem; }
        .pb-20 { padding-bottom: 5rem; }
        
        .subject-header {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            justify-content: space-between;
            align-items: flex-start;
        }
        @media (min-width: 768px) { .subject-header { flex-direction: row; align-items: flex-end; } }
        
        .back-link {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: rgba(255,255,255,0.4);
            transition: color var(--transition-fast);
            margin-bottom: 1rem;
            font-family: var(--font-mono);
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            text-decoration: none;
        }
        .back-link:hover { color: white; }
        .back-icon { transition: transform var(--transition-fast); }
        .back-link:hover .back-icon { transform: translateX(-4px); }
        
        .page-title { font-size: 3rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .highlight-gold { color: var(--color-vit-gold); }
        .page-subtitle { color: var(--text-muted); font-weight: 300; font-size: 1.125rem;}
        
        .create-btn {
            padding: 0.75rem 1.5rem;
            background-color: var(--color-vit-gold);
            color: #0f172a;
            border-radius: 1rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all var(--transition-fast);
            border: none;
            cursor: pointer;
            box-shadow: 0 10px 15px -3px rgba(250, 204, 21, 0.2);
        }
        .create-btn:hover { background-color: #fde047; transform: translateY(-2px); }
        .create-btn:active { transform: translateY(0); }

        .tasks-list { display: flex; flex-direction: column; gap: 1rem; }
        
        .task-row {
            padding: 1.5rem;
            border-radius: 1rem;
            display: flex;
            align-items: center;
            gap: 1.5rem;
            border: 1px solid rgba(255,255,255,0.05);
            transition: all var(--transition-normal);
            animation: slideRight 0.5s ease-out backwards;
        }
        .task-row:hover { border-color: rgba(255,255,255,0.1); }
        .task-completed { opacity: 0.5; }
        @keyframes slideRight { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

        .check-btn {
            flex-shrink: 0;
            color: var(--color-vit-gold);
            transition: transform var(--transition-fast);
            background: none;
            border: none;
            cursor: pointer;
        }
        .check-btn:active { transform: scale(0.9); }
        .icon-muted { color: rgba(255,255,255,0.2); }

        .task-content { flex: 1; min-width: 0; }
        .task-header-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.25rem; }
        .task-title {
            font-size: 1.25rem;
            font-family: var(--font-display);
            font-weight: bold;
            color: var(--text-primary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .text-strikethrough { text-decoration: line-through; }
        
        .priority-badge {
            padding: 0.125rem 0.5rem;
            border-radius: 0.25rem;
            font-size: 0.625rem; /* 10px */
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border: 1px solid transparent;
        }
        .text-red-400 { color: #f87171; }
        .bg-red-400-10 { background-color: rgba(248, 113, 113, 0.1); }
        .border-red-400-20 { border-color: rgba(248, 113, 113, 0.2); }
        
        .text-amber-400 { color: #fbbf24; }
        .bg-amber-400-10 { background-color: rgba(251, 191, 36, 0.1); }
        .border-amber-400-20 { border-color: rgba(251, 191, 36, 0.2); }
        
        .text-emerald-400 { color: #34d399; }
        .bg-emerald-400-10 { background-color: rgba(52, 211, 153, 0.1); }
        .border-emerald-400-20 { border-color: rgba(52, 211, 153, 0.2); }

        .task-desc { color: rgba(255,255,255,0.4); font-size: 0.875rem; font-weight: 300; margin-bottom: 0.5rem; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        
        .task-meta {
            display: flex;
            align-items: center;
            gap: 1rem;
            font-size: 0.625rem; /* 10px */
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: rgba(255,255,255,0.2);
        }
        .meta-item { display: flex; align-items: center; gap: 0.375rem; }

        .task-actions { display: flex; align-items: center; gap: 0.5rem; }
        .delete-task-btn {
            padding: 0.75rem;
            border-radius: 0.75rem;
            background-color: rgba(255,255,255,0.05);
            color: rgba(255,255,255,0.2);
            border: none;
            cursor: pointer;
            transition: all var(--transition-fast);
            opacity: 0;
        }
        .task-row:hover .delete-task-btn { opacity: 1; }
        .delete-task-btn:hover { color: #f87171; background-color: rgba(248, 113, 113, 0.1); }

        .empty-tasks-state {
            padding: 5rem;
            border-radius: 1.5rem;
            border: 1px dashed rgba(255,255,255,0.1);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
        }
        .empty-icon-wrapper {
            width: 4rem;
            height: 4rem;
            border-radius: 1rem;
            background-color: rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1.5rem;
            color: rgba(255,255,255,0.2);
        }
        .empty-title { font-size: 1.25rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 0.5rem; color: var(--text-primary); }
        .empty-desc { color: rgba(255,255,255,0.4); max-width: 20rem; }

        /* Modal Styles */
        .modal-overlay { position: fixed; inset: 0; z-index: 100; display: flex; items-center: center; justify-content: center; padding: 1.5rem; }
        .modal-backdrop { position: absolute; inset: 0; background-color: rgba(2, 6, 23, 0.8); backdrop-filter: blur(8px); }
        .modal-content {
            width: 100%;
            max-width: 32rem;
            padding: 2.5rem;
            border-radius: 1.5rem;
            position: relative;
            z-index: 10;
            border: 1px solid rgba(255,255,255,0.1);
        }
        .zoom-in-enter { animation: zoomIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        @keyframes zoomIn { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        
        .modal-close-btn { position: absolute; top: 1.5rem; right: 1.5rem; color: rgba(255,255,255,0.4); background-color: rgba(255,255,255,0.05); border: none; padding: 0.5rem; border-radius: 50%; cursor: pointer; transition: color var(--transition-fast); }
        .modal-close-btn:hover { color: white; }
        
        .modal-form-title { font-size: 1.5rem; font-family: var(--font-display); font-weight: bold; margin-bottom: 2rem; color: var(--text-primary); }
        
        .modal-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .input-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .input-label { font-size: 0.625rem; /* 10px */ font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.4); margin-left: 0.25rem; }
        
        .form-input, .form-select, .form-textarea {
            width: 100%;
            background-color: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 0.75rem;
            padding: 0.75rem 1rem;
            color: var(--text-primary);
            font-size: 0.875rem;
            outline: none;
            transition: all var(--transition-fast);
            box-sizing: border-box;
        }
        .form-textarea { height: 6rem; resize: none; }
        .form-select { appearance: none; }
        .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--color-vit-gold); }
        
        .dark-scheme { color-scheme: dark; }
        
        .form-submit-btn {
            width: 100%;
            padding: 1rem;
            background-color: var(--color-vit-gold);
            color: #0f172a;
            border-radius: 0.75rem;
            font-weight: bold;
            border: none;
            cursor: pointer;
            transition: all var(--transition-fast);
            margin-top: 1.5rem;
            box-shadow: 0 10px 15px -3px rgba(250, 204, 21, 0.2);
        }
        .form-submit-btn:hover { background-color: #fde047; transform: translateY(-2px); }
        .form-submit-btn:active { transform: translateY(0); }
      `}</style>
    </div>
  );
};

export default SubjectTasks;
