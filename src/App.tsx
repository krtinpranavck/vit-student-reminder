import React from 'react';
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

function App() {
  return (
    <AuthProvider>
      <AcademicsProvider>
        <TaskProvider>
          <EventsProvider>
            <Router>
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
            </Router>
          </EventsProvider>
        </TaskProvider>
      </AcademicsProvider>
    </AuthProvider>
  );
}

export default App;
