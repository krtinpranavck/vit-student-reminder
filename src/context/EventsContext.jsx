import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useTasks } from "./TaskContext";

const EventsContext = createContext(undefined);

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [registeredEventIds, setRegisteredEventIds] = useState(new Set());
  const [volunteerHours, setVolunteerHours] = useState(12); // Mock 12 hours
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const { tasks, addTask } = useTasks();

  const fetchEvents = async () => {
    if (!token) return;
    try {
      // Mock Events
      const mockEvents = [
        { id: 1, club_id: 1, title: 'Vibrance 2026 Volunteering', date: new Date(new Date().getTime() + 86400000 * 2).toISOString(), location: 'MG Auditorium', club_name: 'IEEE', isCompulsory: true, registrationDeadline: new Date(new Date().getTime() + 86400000 * 3).toISOString(), seatsLeft: 12, totalSeats: 50, status: 'open' },
        { id: 2, club_id: 2, title: 'AI Workshop Setup', date: new Date(new Date().getTime() + 86400000 * 5).toISOString(), location: 'AB1 101', club_name: 'AI Club', isCompulsory: false, registrationDeadline: new Date(new Date().getTime() + 86400000 * 4).toISOString(), seatsLeft: 0, totalSeats: 30, status: 'closed' },
        { id: 3, club_id: 3, title: 'Cultural Fest Duty', date: new Date(new Date().getTime() + 86400000 * 10).toISOString(), location: 'Amphi Theatre', club_name: 'Dance Club', isCompulsory: true, registrationDeadline: new Date(new Date().getTime() + 86400000 * 8).toISOString(), seatsLeft: 5, totalSeats: 40, status: 'open' },
        { id: 4, club_id: 1, title: 'Tech Talk Networking', date: new Date(new Date().getTime() + 86400000 * 15).toISOString(), location: 'Netaji Subhash Chandra Block', club_name: 'IEEE', isCompulsory: false, registrationDeadline: new Date(new Date().getTime() + 86400000 * 12).toISOString(), seatsLeft: 23, totalSeats: 60, status: 'pending' },
      ];
      setEvents(mockEvents);

      // Auto-register compulsory events (Mocking for 'IEEE' and 'Dance Club')
      const compulsoryIds = mockEvents.filter(e => e.isCompulsory).map(e => e.id);
      setRegisteredEventIds(prev => new Set([...prev, ...compulsoryIds]));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [token]);

  // Sync Compulsory/Registered events to TaskContext Calendar to avoid duplicates
  useEffect(() => {
    if (loading || tasks.length === 0 && events.length === 0) return;

    events.forEach(event => {
      // If user is registered or event is compulsory
      if (registeredEventIds.has(event.id) || event.isCompulsory) {
        const taskExists = tasks.some(t => t.title === event.title);
        if (!taskExists) {
          addTask({
            title: event.title,
            description: `Location: ${event.location} | Club: ${event.club_name}`,
            category: 'Clubs',
            deadline: event.date,
            priority: 'Medium'
          });
        }
      }
    });
  }, [registeredEventIds, events, loading]); // Exclude `tasks` to prevent infinite loop on auto-add

  const registerEvent = (event) => {
    if (!registeredEventIds.has(event.id)) {
      setRegisteredEventIds(prev => new Set([...prev, event.id]));
      setVolunteerHours(prev => prev + 2); // Mock adding 2 hours per registration

      const taskExists = tasks.some(t => t.title === event.title);
      if (!taskExists) {
        addTask({
          title: event.title,
          description: `Location: ${event.location} | Club: ${event.club_name}`,
          category: 'Clubs',
          deadline: event.date,
          priority: 'Medium'
        });
      }
    }
  };

  return (
    <EventsContext.Provider value={{ events, registeredEventIds, volunteerHours, registerEvent, loading }}>
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) throw new Error("useEvents must be used within an EventsProvider");
  return context;
};
