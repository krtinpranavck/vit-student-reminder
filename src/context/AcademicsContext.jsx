import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const AcademicsContext = createContext(undefined);

export const AcademicsProvider = ({ children }) => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const fetchSchedule = async () => {
    if (!token) return;

    // Provide mock schedule to satisfy UI requirements playfully
    setSchedule([
      { id: 1, user_id: 1, subject: 'Complex Variables & Linear Algebra', type: 'Lab FAT', date: '2026-03-15T10:00:00.000Z', category: 'Academics', location: 'AB-1 204' },
      { id: 2, user_id: 1, subject: 'Computer Networks', type: 'CAT-2', date: '2026-03-10T10:00:00.000Z', category: 'Academics', location: 'AB-2 101' },
      { id: 3, user_id: 1, subject: 'Theory of Computation', type: 'CAT-2', date: '2026-03-30T10:00:00.000Z', category: 'Academics', location: 'AB-1 405' },
      { id: 4, user_id: 1, subject: 'Database Systems', type: 'Quiz', date: '2026-03-18T14:00:00.000Z', category: 'Academics', location: 'AB-2 302' },
      { id: 5, user_id: 1, subject: 'Artificial Intelligence', type: 'CAT-2', date: '2026-03-20T10:00:00.000Z', category: 'Academics', location: 'AB-1 501' },
      { id: 6, user_id: 1, subject: 'STS', type: 'CAT-2', date: '2026-03-25T10:00:00.000Z', category: 'Academics', location: 'AB-1 301' },
      { id: 7, user_id: 1, subject: 'Web Programming', type: 'CAT-2', date: '2026-04-02T10:00:00.000Z', category: 'Academics', location: 'AB-2 201' },
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchSchedule();
  }, [token]);

  return (
    <AcademicsContext.Provider value={{ schedule, loading }}>
      {children}
    </AcademicsContext.Provider>
  );
};

export const useAcademics = () => {
  const context = useContext(AcademicsContext);
  if (!context) throw new Error("useAcademics must be used within an AcademicsProvider");
  return context;
};
