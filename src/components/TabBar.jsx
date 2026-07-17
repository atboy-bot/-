import React from 'react';
import { useMarket } from '../context/MarketContext';
import styles from './TabBar.module.css';

const TABS = [
  { key: 'industry', label: '行业板块' },
  { key: 'concept', label: '概念板块' },
];

export default function TabBar() {
  const { activeTab, setActiveTab, sortKey, changeSort, rotate, sortOptions } = useMarket();

  return (
    <div className={styles.tabBar}>
      <div className={styles.tabsLeft}>
        {TABS.map(t => (
          <button
            key={t.key}
            className={`${styles.tab} ${activeTab === t.key ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className={styles.tabsRight}>
        {sortOptions.map(opt => (
          <button
            key={opt.key}
            className={`${styles.sortBtn} ${sortKey === opt.key ? styles.sortActive : ''}`}
            onClick={() => changeSort(opt.key)}
          >
            {opt.label}
          </button>
        ))}
        <button className={styles.rotateBtn} onClick={rotate} title="随机轮换板块">
          换一批
        </button>
      </div>
    </div>
  );
}
