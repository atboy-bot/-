import { useState, useCallback } from 'react';
import { getReplayDates, getReplaySnapshots } from '../utils/api';

export function useReplay() {
  const [dates, setDates] = useState([]);
  const [snapshots, setSnapshots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [replayMode, setReplayMode] = useState(false);
  const [currentSnapshot, setCurrentSnapshot] = useState(null);

  const fetchDates = useCallback(async () => {
    setLoading(true);
    const data = await getReplayDates();
    setDates(data);
    setLoading(false);
  }, []);

  const fetchSnapshots = useCallback(async (date) => {
    setLoading(true);
    const data = await getReplaySnapshots(date);
    setSnapshots(data);
    setLoading(false);
  }, []);

  const enterReplay = useCallback((snapshot) => {
    setCurrentSnapshot(snapshot);
    setReplayMode(true);
  }, []);

  const exitReplay = useCallback(() => {
    setReplayMode(false);
    setCurrentSnapshot(null);
  }, []);

  return {
    dates, snapshots, loading,
    replayMode, currentSnapshot,
    fetchDates, fetchSnapshots, enterReplay, exitReplay
  };
}
