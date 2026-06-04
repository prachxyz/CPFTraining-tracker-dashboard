import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { fetchAllData, USE_MOCK } from '../services/sheetsApi';
import { formatTimestamp } from '../utils/dateHelpers';

const DataContext = createContext(null);
const REFRESH_INTERVAL = 5 * 60 * 1000;

export function DataProvider({ children }) {
  const [data, setData] = useState({ employees: [], courses: [], enrollments: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const timerRef = useRef(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllData();
      setData(result);
      setLastUpdated(formatTimestamp(new Date()));
    } catch (err) {
      setError(err.message || 'ไม่สามารถดึงข้อมูลได้');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    timerRef.current = setInterval(load, REFRESH_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [load]);

  const activeEmployees = data.employees.filter(e => e.Status === 'Active');

  return (
    <DataContext.Provider value={{ ...data, activeEmployees, loading, error, lastUpdated, refresh: load, isMockMode: USE_MOCK }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
