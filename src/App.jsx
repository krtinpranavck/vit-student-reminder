import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { EventsProvider } from './context/EventsContext';
import { AcademicsProvider } from './context/AcademicsContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Academics from './pages/Academics';
import Hostel from './pages/Hostel';
import Clubs from './pages/Clubs';
import Profile from './pages/Profile';
import Events from './pages/Events';
import SubjectTasks from './pages/SubjectTasks';

export const ThemeContext = React.createContext();

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <AuthProvider>
        <AcademicsProvider>
          <TaskProvider>
            <EventsProvider>
              <Router>
                <div className={`app-wrapper ${darkMode ? 'dark-mode' : 'light-mode'}`}>
                  <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    
                    <Route element={<Layout />}>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/academics" element={<Academics />} />
                      <Route path="/academics/:subjectName" element={<SubjectTasks />} />
                      <Route path="/hostel" element={<Hostel />} />
                      <Route path="/clubs" element={<Clubs />} />
                      <Route path="/events" element={<Events />} />
                      <Route path="/profile" element={<Profile />} />
                      {/* Fallbacks */}
                      <Route path="/calendar" element={<Dashboard />} /> {/* Simplified for now */}
                    </Route>

                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </div>
              </Router>
            </EventsProvider>
          </TaskProvider>
        </AcademicsProvider>
      </AuthProvider>
    </ThemeContext.Provider>
  );
}

export default App;
