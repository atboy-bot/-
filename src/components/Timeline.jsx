import React, { useEffect, useState } from 'react';
import { useMarket } from '../context/MarketContext';
import { isTrading } from '../utils/time';
import styles from './Timeline.module.css';

export default function Timeline({ onShowReplay }) {
  const { replay } = useMarket();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    replay.fetchDates();
  }, []);

  useEffect(() => {
    if (!isTrading()) return;
    const calc = () => {
      const now = new Date();
      const m = now.getHours() * 60 + now.getMinutes();
      let elapsed = 0;
      if (m >= 540 && m < 690) elapsed = m - 540;
      else if (m >= 780 && m < 900) elapsed = 150 + (m - 780);
      else if (m >= 690 && m < 780) elapsed = 150;
      else if (m >= 900) elapsed = 270;
      setProgress(Math.min((elapsed / 270) * 100, 100));
    };
    calc();
    const timer = setInterval(calc, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    const today = new Date().toISOString().slice(0, 10);
    replay.fetchSnapshots(today);
    if (onShowReplay) onShowReplay();
  };

  return (
    <div className={styles.timeline}>
      <div className={styles.labels}>
        <span>数据记录</span>
        <span>{isTrading() ? '记录中...' : '已收盘'}</span>
      </div>
      <div className={styles.track} onClick={handleClick} title="点击查看历史快照">
        <div className={styles.fill} style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.markers}>
        <span className={styles.marker}>09:00</span>
        <span className={styles.marker}>11:30</span>
        <span className={styles.marker}>13:00</span>
        <span className={styles.marker}>15:00</span>
      </div>
    </div>
  );
}
