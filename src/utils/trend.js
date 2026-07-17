// 获取分时图 Y 轴刻度范围
export function getChartRange(trend, padding = 0.15) {
  let min = Infinity, max = -Infinity;
  for (const v of trend) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const range = max - min || 0.5;
  return {
    min: +(min - range * padding).toFixed(2),
    max: +(max + range * padding).toFixed(2),
    mid: +((min + max) / 2).toFixed(2)
  };
}
