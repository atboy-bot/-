import React from 'react';
import { useMarket } from '../context/MarketContext';
import BoardRow from './BoardRow';
import styles from './BoardTable.module.css';

const HEADERS = ['排名', '板块名称', '最新价', '涨跌幅', '涨跌额', '上涨', '下跌', '领涨股', '分时走势'];

export default function BoardTable() {
  const { market, replay, timer } = useMarket();

  const data = replay.replayMode && replay.currentSnapshot
    ? replay.currentSnapshot.data
    : market.boardData;

  const displayLoading = market.loading && data.length === 0 && !replay.replayMode;

  return (
    <div className={styles.container}>
      {replay.replayMode && (
        <div className={styles.replayBanner}>
          📼 回放模式 — {replay.currentSnapshot?.time || ''}
          <button className={styles.exitBtn} onClick={replay.exitReplay}>
            退出回放
          </button>
        </div>
      )}

      <div className={styles.header}>
        {HEADERS.map(h => <span key={h}>{h}</span>)}
      </div>

      {displayLoading && <div className={styles.loading}>加载中...</div>}
      {market.error && !replay.replayMode && (
        <div className={styles.error}>
          数据异常{timer.isTrading ? '，正在重试...' : '（非交易时段）'}
        </div>
      )}
      {!displayLoading && data.length === 0 && !market.error && (
        <div className={styles.empty}>
          {timer.isTrading ? '暂无数据' : '非交易时段'}
        </div>
      )}

      {data.map((item, i) => (
        <BoardRow key={item.code || i} item={item} rank={i + 1} />
      ))}
    </div>
  );
}
