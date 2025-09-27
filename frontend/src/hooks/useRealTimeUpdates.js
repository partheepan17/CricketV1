import { useState, useEffect, useCallback } from 'react';

// Custom hook for real-time updates simulation
const useRealTimeUpdates = (apiEndpoint, interval = 10000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(apiEndpoint);
      if (!response.ok) throw new Error('Network response was not ok');
      const result = await response.json();
      setData(result);
      setError(null);
      setIsConnected(true);
    } catch (err) {
      setError(err.message);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  }, [apiEndpoint]);

  useEffect(() => {
    // Initial fetch
    fetchData();

    // Set up real-time updates
    const intervalId = setInterval(fetchData, interval);

    // Cleanup on unmount
    return () => clearInterval(intervalId);
  }, [fetchData, interval]);

  return { data, loading, error, isConnected, refresh: fetchData };
};

export default useRealTimeUpdates;