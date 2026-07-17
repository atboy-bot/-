import React, { useMemo } from 'react';
import { getChartRange } from '../utils/trend';
import { getColor } from '../utils/colors';

const W = 90;
const H = 28;
const PAD = 2;

export default function Sparkline({ trend, changePercent }) {
  const color = getColor(changePercent || 0);

  const pathData = useMemo(() => {
    if (!trend || trend.length < 2) return null;

    const range = getChartRange(trend, 0.3);
    const toX = (i) => PAD + (i / (trend.length - 1)) * (W - PAD * 2);
    const toY = (v) => PAD + ((range.max - v) / (range.max - range.min)) * (H - PAD * 2);

    const pathD = trend.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join('');
    const lastX = toX(trend.length - 1);
    const lastY = toY(trend[trend.length - 1]);

    return { pathD, lastX, lastY, range };
  }, [trend]);

  if (!pathData) {
    return <svg width={W} height={H} style={{ display: 'block' }} />;
  }

  return (
    <svg width={W} height={H} style={{ display: 'block' }}>
      {pathData.range.min < 0 && pathData.range.max > 0 && (
        <line
          x1={PAD} y1={PAD + ((pathData.range.max - 0) / (pathData.range.max - pathData.range.min)) * (H - PAD * 2)}
          x2={W - PAD} y2={PAD + ((pathData.range.max - 0) / (pathData.range.max - pathData.range.min)) * (H - PAD * 2)}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.5"
          strokeDasharray="2,2"
        />
      )}
      <path d={pathData.pathD} fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pathData.lastX} cy={pathData.lastY} r="1.5" fill={color} />
    </svg>
  );
}
