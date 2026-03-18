import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const TaskContext = createContext(undefined);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const fetchTasks = async () => {
    if (!token) return;
    setLoading(true);
    // Mock Tasks
    setTimeout(() => {
        const mockTasks = [
            { id: 1, title: "Lab Fat Preparation", description: "Review Java & DSA concepts", category: "Academics", priority: "High", isCompleted: false, deadline: new Date(Date.now() + 86400000).toISOString(), location: "AB-1 302" },
            { id: 2, title: "Mess Committee Meeting", description: "Discuss food quality feedback", category: "Hostel", priority: "Medium", isCompleted: false, deadline: new Date(Date.now() - 86400000 * 2).toISOString(), location: "B-Block Mess" },
            { id: 3, title: "Vibrance Meeting", description: "Event volunteer briefing", category: "Clubs", priority: "High", isCompleted: false, deadline: new Date(Date.now() + 172800000).toISOString(), location: "MG Auditorium", subject: "Cultural", taskType: "Meeting" },
            { id: 4, title: "Code Chef Workshop", description: "CP techniques session", category: "Clubs", priority: "Medium", isCompleted: false, deadline: new Date(Date.now() + 86400000 * 3).toISOString(), location: "AB-2 405" },
            { id: 5, title: "CAT-2 Study Session", description: "Group study for TOC", category: "Academics", priority: "High", isCompleted: false, deadline: new Date(Date.now() + 86400000 * 5).toISOString(), location: "Library" },
            { id: 6, title: "In-time Extension Request", description: "Apply for 10 PM extension", category: "Hostel", priority: "Low", isCompleted: true, deadline: new Date(Date.now() - 86400000).toISOString(), location: "Warden Office" },
            { id: 7, title: "Club Recruitment Drive", description: "Interview new members", category: "Clubs", priority: "Medium", isCompleted: false, deadline: new Date(Date.now() + 86400000).toISOString(), location: "AB-1 Entrance" },
            { id: 8, title: "Hostel Night Permission", description: "Sign attendance sheet", category: "Hostel", priority: "High", isCompleted: false, deadline: new Date(Date.now() + 172800000).toISOString(), location: "Main Gate" },
        ];
        
        const localTasks = localStorage.getItem("tasks");
        if(localTasks) {
            setTasks(JSON.parse(localTasks));
        } else {
            setTasks(mockTasks);
            localStorage.setItem("tasks", JSON.stringify(mockTasks));
        }
        setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  }

  const addTask = async (task) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTask = { ...task, id: Date.now(), isCompleted: false };
        saveTasks([...tasks, newTask]);
        resolve();
      }, 300);
    });
  };

  const deleteTask = async (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
          saveTasks(tasks.filter(t => t.id !== id));
          resolve();
        }, 300);
      });
  };

  const updateTask = async (id, taskUpdate) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            saveTasks(tasks.map(t => t.id === id ? { ...t, ...taskUpdate } : t));
            resolve();
        }, 300);
    });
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
