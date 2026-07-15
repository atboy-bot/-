import React from 'react';
import { useMarket } from '../context/MarketContext';
import { getColor } from '../utils/colors';
import styles from './StatusBar.module.css';

const STATUS_LABELS = {
  preopen: '集合竞价',
  morning: '交易中',
  lunch: '午休中',
  afternoon: '交易中',
  closed: '已收盘'
};

const STATUS_CLASSES = {
  preopen: styles.trading,
  morning: styles.trading,
  lunch: styles.lunch,
  afternoon: styles.trading,
  closed: styles.closed
};

export default function StatusBar() {
  const { timer, market } = useMarket();
  const indexes = market.indexData;

  return (
    <div>
      <div className={styles.bar}>
        <span className={styles.title}>A股板块看盘</span>
        <div className={styles.right}>
          <span className={styles.time}>{timer.timeStr}</span>
          <span className={`${styles.status} ${STATUS_CLASSES[timer.status] || ''}`}>
            {STATUS_LABELS[timer.status] || '—'}
          </span>
        </div>
      </div>
      <div className={styles.indexes}>
        {indexes && indexes.map((idx, i) => (
          <span key={i} className={styles.indexItem}>
            {idx.name} {idx.price.toFixed(2)}
            <span style={{ color: getColor(idx.changePercent) }}>
              {idx.changePercent > 0 ? '+' : ''}{idx.changePercent.toFixed(2)}%
            </span>
          </span>
        ))}
        {!indexes && <span>加载指数中...</span>}
      </div>
    </div>
  );
}
