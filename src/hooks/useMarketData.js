import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchBoard, fetchIndex, recordSnapshot } from '../utils/api';
import { isTrading, formatDate } from '../utils/time';

const POLL_INTERVAL = 5000;
const RECORD_INTERVAL = 60000;

export function useMarketData(activeTab = 'industry') {
  const [boardData, setBoardData] = useState([]);
  const [indexData, setIndexData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const lastRecordRef = useRef(0);
  const dataRef = useRef(boardData);

  dataRef.current = boardData;

  const fetchData = useCallback(async () => {
    try {
      const [board, index] = await Promise.all([
        fetchBoard(activeTab),
        fetchIndex()
      ]);
      setBoardData(board);
      setIndexData(index);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!isTrading()) {
      setLoading(false);
      return;
    }

    fetchData();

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

  return { boardData, indexData, loading, error };
}
