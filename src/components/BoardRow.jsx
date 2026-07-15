import React, { memo } from 'react';
import { getColor, getBgColor } from '../utils/colors';
import styles from './BoardRow.module.css';

function BoardRow({ item, rank }) {
  const color = getColor(item.changePercent);
  const bg = getBgColor(item.changePercent);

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
    </div>
  );
}

export default memo(BoardRow);
