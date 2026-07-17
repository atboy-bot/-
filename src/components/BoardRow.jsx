import React, { memo } from 'react';
import { useMarket } from '../context/MarketContext';
import { getColor, getBgColor } from '../utils/colors';
import Sparkline from './Sparkline';
import styles from './BoardRow.module.css';

function BoardRow({ item, rank }) {
  const { boardTrends } = useMarket();
  const color = getColor(item.changePercent);
  const bg = getBgColor(item.changePercent);
  const code = item.code || item.name;
  const trend = boardTrends[code] || [];

  return (
    <div className={styles.row} style={{ background: bg }}>
      <span className={styles.rank}>{rank}</span>
      <span className={styles.name}>{item.name}</span>
      <span className={styles.price}>{item.price.toFixed(2)}</span>
      <span className={styles.changePercent} style={{ color }}>
        {item.changePercent > 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
      </span>
      <span className={styles.changeAmount} style={{ color }}>
        {item.changeAmount > 0 ? '+' : ''}{item.changeAmount.toFixed(2)}
      </span>
      <span className={`${styles.count} ${styles.countUp}`}>{item.upCount}</span>
      <span className={`${styles.count} ${styles.countDown}`}>{item.downCount}</span>
      <span className={styles.leader}>{item.leader || '—'}</span>
      <span className={styles.sparkline}>
        <Sparkline trend={trend} changePercent={item.changePercent} />
      </span>
    </div>
  );
}

export default memo(BoardRow);
