import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useTasks } from "./TaskContext";

export interface EventItem {
  id: number;
  club_id: number;
  title: string;
  date: string;
  location: string;
  club_name?: string;
  isCompulsory?: boolean;
}

interface EventsContextType {
  events: EventItem[];
  registeredEventIds: Set<number>;
  volunteerHours: number;
  registerEvent: (event: EventItem) => void;
  loading: boolean;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const EventsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<Set<number>>(new Set());
  const [volunteerHours, setVolunteerHours] = useState(12); // Mock 12 hours
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const { tasks, addTask } = useTasks();

  const fetchEvents = async () => {
    if (!token) return;
    try {
      // Mock Events
      const mockEvents: EventItem[] = [
        { id: 1, club_id: 1, title: 'Hackathon 2026 Volunteering', date: new Date(new Date().getTime() + 86400000 * 2).toISOString(), location: 'Anna Auditorium', club_name: 'IEEE', isCompulsory: true },
        { id: 2, club_id: 2, title: 'AI Workshop Setup', date: new Date(new Date().getTime() + 86400000 * 5).toISOString(), location: 'SJT 101', club_name: 'AI Club', isCompulsory: false },
        { id: 3, club_id: 3, title: 'Cultural Fest Duty', date: new Date(new Date().getTime() + 86400000 * 10).toISOString(), location: 'Outdoor Stage', club_name: 'Dance Club', isCompulsory: true },
        { id: 4, club_id: 1, title: 'Tech Talk Networking', date: new Date(new Date().getTime() + 86400000 * 15).toISOString(), location: 'CS Hall', club_name: 'IEEE', isCompulsory: false },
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

  const registerEvent = (event: EventItem) => {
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
