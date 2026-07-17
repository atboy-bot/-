import { useState, useEffect, useRef } from 'react';
import { fetchTrend } from '../utils/api';
import { isTrading } from '../utils/time';

const INDEX_CONFIG = [
  { secid: '1.000001', name: '上证指数' },
  { secid: '0.399001', name: '深证成指' },
  { secid: '0.399006', name: '创业板指' },
];

const POLL_INTERVAL = 30000;

export function useIntradayData() {
  const [indexTrends, setIndexTrends] = useState([]);
  const [timeLabels, setTimeLabels] = useState([]);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        let firstTrends = null;

        const results = await Promise.all(
          INDEX_CONFIG.map(async ({ secid, name }, idx) => {
            const data = await fetchTrend(secid);
            const preClose = data.preClose || 0;

            const trend = data.trends.map(t => {
              if (preClose === 0) return 0;
              return +(((t.price - preClose) / preClose) * 100).toFixed(2);
            });

            const last = data.trends[data.trends.length - 1];
            const lastPrice = last ? last.price : 0;
            const lastChangePercent = trend.length > 0 ? trend[trend.length - 1] : 0;

            // 保留第一个指数的原始趋势数据用于生成时间标签
            if (idx === 0) firstTrends = data.trends;

            return { name, price: lastPrice, changePercent: lastChangePercent, trend };
          })
        );

        if (cancelled) return;

        setIndexTrends(results);
        if (firstTrends) {
          setTimeLabels(buildTimeLabels(firstTrends));
        } else if (results.length > 0 && results[0].trend) {
          setTimeLabels(buildIndexLabels(results[0].trend.length));
        }
      } catch {
        // 静默失败，保留旧数据
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    if (isTrading()) {
      timerRef.current = setInterval(load, POLL_INTERVAL);
    }

    return () => {
      cancelled = true;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return { indexTrends, timeLabels, loading };
}

function buildTimeLabels(trends) {
  if (!trends || trends.length === 0) return [];
  const labels = [];
  const total = trends.length;

  for (let i = 0; i < total; i++) {
    const t = trends[i];
    if (!t || !t.time) continue;
    const timePart = t.time.includes(' ') ? t.time.split(' ')[1] : t.time;
    const [hh, mm] = timePart.split(':').map(Number);
    const isFirst = i === 0;
    const isLast = i === total - 1;
    const isHalfHour = mm === 0 || mm === 30;

    if (isFirst || isLast || (isHalfHour && labels.length < 8)) {
      labels.push({
        index: i,
        label: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
      });
    }
  }
  return labels;
}

function buildIndexLabels(count) {
  const labels = [];
  const step = Math.max(1, Math.floor(count / 5));
  for (let i = 0; i < count; i += step) {
    labels.push({ index: i, label: '' });
  }
  if (labels.length > 0 && labels[labels.length - 1].index !== count - 1) {
    labels.push({ index: count - 1, label: '' });
  }
  return labels;
}
