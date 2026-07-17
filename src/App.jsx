import React, { useState } from 'react';
import { MarketProvider } from './context/MarketContext';
import StatusBar from './components/StatusBar';
import IntradayChart from './components/IntradayChart';
import TabBar from './components/TabBar';
import BoardTable from './components/BoardTable';
import Timeline from './components/Timeline';
import ReplayModal from './components/ReplayModal';
import styles from './App.module.css';

function AppContent() {
  const [showReplay, setShowReplay] = useState(false);

  return (
    <div className={styles.app}>
      <StatusBar />
      <IntradayChart />
      <TabBar />
      <BoardTable />
      <Timeline onShowReplay={() => setShowReplay(true)} />
      {showReplay && <ReplayModal onClose={() => setShowReplay(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <MarketProvider>
      <AppContent />
    </MarketProvider>
  );
}
