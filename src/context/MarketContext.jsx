import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useMarketData } from '../hooks/useMarketData';
import { useReplay } from '../hooks/useReplay';

const MarketContext = createContext(null);

const SORT_OPTIONS = [
  { key: 'default', label: '默认排序' },
  { key: 'changePercent', label: '涨跌幅' },
  { key: 'changeAmount', label: '涨跌额' },
  { key: 'upCount', label: '上涨数' },
  { key: 'downCount', label: '下跌数' },
];

export function MarketProvider({ children }) {
  const [activeTab, setActiveTab] = useState('industry');
  const [sortKey, setSortKey] = useState('default');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const timer = useTimer();
  const market = useMarketData(activeTab);
  const replay = useReplay();

  // 排序后的板块数据
  const sortedBoardData = useMemo(() => {
    const data = market.boardData;
    if (!data || data.length === 0) return [];

    let sorted = [...data];

    // 随机轮换（shuffleSeed 变化时重新随机排序）
    if (shuffleSeed > 0) {
      // 用 seed 做确定性随机
      const seed = shuffleSeed;
      sorted.sort((a, b) => {
        const ha = (a.code || a.name) + seed;
        const hb = (b.code || b.name) + seed;
        let ha1 = 0, hb1 = 0;
        for (let i = 0; i < ha.length; i++) ha1 = (ha1 * 31 + ha.charCodeAt(i)) & 0x7fffffff;
        for (let i = 0; i < hb.length; i++) hb1 = (hb1 * 31 + hb.charCodeAt(i)) & 0x7fffffff;
        return ha1 - hb1;
      });
    }

    // 按指标排序
    if (sortKey !== 'default') {
      sorted.sort((a, b) => (b[sortKey] || 0) - (a[sortKey] || 0));
    }

    return sorted;
  }, [market.boardData, sortKey, shuffleSeed]);

  // 轮换一批
  const rotate = useCallback(() => {
    setShuffleSeed(prev => prev + 1);
  }, []);

  // 切换排序
  const changeSort = useCallback((key) => {
    if (key === sortKey) {
      setSortKey('default');
      return;
    }
    setSortKey(key);
  }, [sortKey]);

  const value = useMemo(() => ({
    timer,
    market: { ...market, boardData: sortedBoardData },
    boardTrends: market.boardTrends,
    replay,
    activeTab,
    setActiveTab,
    sortKey,
    changeSort,
    rotate,
    sortOptions: SORT_OPTIONS,
  }), [timer, market, sortedBoardData, replay, activeTab, sortKey, changeSort, rotate]);

  return (
    <MarketContext.Provider value={value}>
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) throw new Error('useMarket must be used within MarketProvider');
  return ctx;
}
