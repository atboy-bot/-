import React, { useState, useMemo } from 'react';
import { useIntradayData } from '../hooks/useIntradayData';
import { getColor } from '../utils/colors';
import { getChartRange } from '../utils/trend';
import styles from './IntradayChart.module.css';

const CHART_WIDTH = 280;
const CHART_HEIGHT = 130;
const PADDING = { top: 10, right: 10, bottom: 25, left: 40 };

function IndexChart({ index, trend, timeLabels }) {
  const color = getColor(index.changePercent);
  const isEmpty = !trend || trend.length < 2;
  const range = useMemo(() => getChartRange(trend || [], 0.2), [trend]);

  if (isEmpty) {
    return (
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <span className={styles.indexName}>{index.name}</span>
          <span className={styles.indexPrice}>{index.price.toFixed(2)}</span>
          <span className={styles.indexChange} style={{ color }}>
            {index.changePercent > 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
          </span>
        </div>
        <div style={{ height: CHART_HEIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: 12 }}>
          暂无分时数据
        </div>
      </div>
    );
  }

  const toX = (i) => PADDING.left + (i / (trend.length - 1)) * (CHART_WIDTH - PADDING.left - PADDING.right);
  const toY = (v) => PADDING.top + ((range.max - v) / (range.max - range.min)) * (CHART_HEIGHT - PADDING.top - PADDING.bottom);

  // 构建折线路径
  const pathD = trend.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join('');

  // 渐变填充区域
  const areaD = `${pathD} L${toX(trend.length - 1).toFixed(1)},${toY(range.min).toFixed(1)} L${toX(0).toFixed(1)},${toY(range.min).toFixed(1)} Z`;

  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <span className={styles.indexName}>{index.name}</span>
        <span className={styles.indexPrice}>{index.price.toFixed(2)}</span>
        <span className={styles.indexChange} style={{ color }}>
          {index.changePercent > 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
        </span>
      </div>
      <svg width={CHART_WIDTH} height={CHART_HEIGHT} className={styles.svg}>
        {/* 零轴 */}
        <line
          x1={PADDING.left} y1={toY(0)}
          x2={CHART_WIDTH - PADDING.right} y2={toY(0)}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          strokeDasharray="3,3"
        />
        {/* 填充区域 */}
        <path d={areaD} fill={color} fillOpacity="0.08" />
        {/* 折线 */}
        <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* 结束点圆点 */}
        <circle cx={toX(trend.length - 1)} cy={toY(trend[trend.length - 1])} r="3" fill={color} />
        {/* Y轴刻度 */}
        <text x={PADDING.left - 5} y={toY(range.max) + 4} textAnchor="end" className={styles.axisLabel}>{range.max.toFixed(1)}%</text>
        <text x={PADDING.left - 5} y={toY(0) + 4} textAnchor="end" className={styles.axisLabel}>0%</text>
        <text x={PADDING.left - 5} y={toY(range.min) + 4} textAnchor="end" className={styles.axisLabel}>{range.min.toFixed(1)}%</text>
        {/* X轴时间标签 */}
        {timeLabels.map((tl, i) => (
          <text key={i} x={toX(tl.index)} y={CHART_HEIGHT - 5} textAnchor="middle" className={styles.axisLabel}>{tl.label}</text>
        ))}
      </svg>
    </div>
  );
}

export default function IntradayChart() {
  const { indexTrends, timeLabels, loading } = useIntradayData();
  const [collapsed, setCollapsed] = useState(false);

  if (loading) {
    return <div className={styles.loading}>加载分时图...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.toggleBar} onClick={() => setCollapsed(!collapsed)}>
        <span className={styles.toggleLabel}>指数分时图</span>
        <span className={styles.toggleIcon}>{collapsed ? '▸' : '▾'}</span>
      </div>
      {!collapsed && (
        <div className={styles.chartsRow}>
          {indexTrends.map((idx, i) => (
            <IndexChart key={i} index={idx} trend={idx.trend} timeLabels={timeLabels} />
          ))}
        </div>
      )}
    </div>
  );
}
