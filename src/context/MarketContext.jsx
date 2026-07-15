import React, { createContext, useContext, useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useMarketData } from '../hooks/useMarketData';
import { useReplay } from '../hooks/useReplay';

const MarketContext = createContext(null);

export function MarketProvider({ children }) {
  const [activeTab, setActiveTab] = useState('industry');
  const timer = useTimer();
  const market = useMarketData(activeTab);
  const replay = useReplay();

  return (
    <MarketContext.Provider value={{ timer, market, replay, activeTab, setActiveTab }}>
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) throw new Error('useMarket must be used within MarketProvider');
  return ctx;
}
