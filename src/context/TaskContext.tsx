import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

export interface Task {
  id: number;
  title: string;
  description: string;
  deadline: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  subject?: string;
  taskType?: 'Assignment' | 'Quiz' | 'Exam' | 'Lab' | 'Project';
  isCompleted: boolean;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "isCompleted">) => Promise<void>;
  updateTask: (id: number, task: Partial<Task>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  loading: boolean;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const fetchTasks = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setTasks(data.map((t: any) => ({
          ...t,
          taskType: t.task_type,
          isCompleted: !!t.is_completed
        })));
      }
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  const addTask = async (task: Omit<Task, "id">) => {
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(task),
      });
      if (res.ok) {
        fetchTasks();
      }
    } catch(e) {
      console.error(e);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        setTasks(prev => prev.filter(t => t.id !== id));
      }
    } catch(e) {
      console.error(e);
    }
  };

  const updateTask = async (id: number, task: Partial<Task>) => {
    try {
      const body: any = { ...task };
      if (task.taskType) { body.taskType = task.taskType; }
      if (task.isCompleted !== undefined) { body.isCompleted = task.isCompleted; }

      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        fetchTasks();
      }
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, loading }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within a TaskProvider");
  return context;
};
