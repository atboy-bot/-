import React from 'react';
import { useMarket } from '../context/MarketContext';
import styles from './TabBar.module.css';

const TABS = [
  { key: 'industry', label: '行业板块' },
  { key: 'concept', label: '概念板块' },
];

export default function TabBar() {
  const { activeTab, setActiveTab } = useMarket();

  return (
    <div className={styles.tabBar}>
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
  );
}
