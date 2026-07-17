import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchBoard, fetchIndex, recordSnapshot } from '../utils/api';
import { isTrading, formatDate } from '../utils/time';

const POLL_INTERVAL = 5000;
const RECORD_INTERVAL = 60000;
const TREND_MAX = 48; // 最多保留 48 个历史点

export function useMarketData(activeTab = 'industry') {
  const [boardData, setBoardData] = useState([]);
  const [indexData, setIndexData] = useState(null);
  const [boardTrends, setBoardTrends] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const lastRecordRef = useRef(0);
  const dataRef = useRef(boardData);
  const trendsRef = useRef({});

  dataRef.current = boardData;
  trendsRef.current = boardTrends;

  const pushTrends = useCallback((data) => {
    setBoardTrends(prev => {
      const next = { ...prev };
      for (const item of data) {
        const code = item.code || item.name;
        const prevHistory = prev[code] || [];
        const history = prevHistory.length >= TREND_MAX
          ? [...prevHistory.slice(1), item.changePercent]
          : [...prevHistory, item.changePercent];
        next[code] = history;
      }
      return next;
    });
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [board, index] = await Promise.all([
        fetchBoard(activeTab),
        fetchIndex()
      ]);
      setBoardData(board);
      setIndexData(index);
      pushTrends(board);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [activeTab, pushTrends]);

  useEffect(() => {
    fetchData();

    if (!isTrading()) {
      return;
    }

    const pollTimer = setInterval(fetchData, POLL_INTERVAL);
    return () => clearInterval(pollTimer);
  }, [fetchData]);

  useEffect(() => {
    if (!isTrading() || dataRef.current.length === 0) return;

    const now = Date.now();
    if (now - lastRecordRef.current < RECORD_INTERVAL) return;

    lastRecordRef.current = now;
    recordSnapshot({
      time: new Date().toISOString(),
      date: formatDate(),
      tab: activeTab,
      data: dataRef.current
    }).catch(() => {});
  }, [boardData, activeTab]);

  return { boardData, indexData, boardTrends, loading, error };
}
