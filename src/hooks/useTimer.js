import { useState, useEffect } from 'react';
import { getMarketStatus, isTrading, formatTime } from '../utils/time';

export function useTimer() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return {
    status: getMarketStatus(now),
    timeStr: formatTime(now),
    isTrading: isTrading(now)
  };
}
