import React, { useState } from 'react';
import { useMarket } from '../context/MarketContext';
import styles from './ReplayModal.module.css';

export default function ReplayModal({ onClose }) {
  const { replay } = useMarket();
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const dates = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }

  // Auto-fetch today's snapshots on open
  React.useEffect(() => {
    replay.fetchSnapshots(selectedDate);
  }, []);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    replay.fetchSnapshots(date);
  };

  const handleSnapshotClick = (snapshot) => {
    replay.enterReplay(snapshot);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>历史快照回放</h3>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.datePicker}>
          {dates.map(d => (
            <button
              key={d}
              className={styles.dateBtn}
              style={d === selectedDate ? { borderColor: '#E74C3C', color: '#FFF' } : {}}
              onClick={() => handleDateSelect(d)}
            >
              {d === dates[0] ? '今天' : d.slice(5)}
            </button>
          ))}
        </div>

        {replay.loading && <div className={styles.loading}>加载中...</div>}

        {!replay.loading && replay.snapshots.length === 0 && (
          <div className={styles.loading}>该日暂无记录</div>
        )}

        <ul className={styles.snapshotList}>
          {replay.snapshots.map((s, i) => (
            <li
              key={i}
              className={styles.snapshotItem}
              onClick={() => handleSnapshotClick(s)}
            >
              {new Date(s.time).toLocaleTimeString('zh-CN', { hour12: false })}
              {' — '}{s.dataCount || (s.data && s.data.length) || 0} 个板块
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
