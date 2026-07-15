const UP = '#E74C3C';
const DOWN = '#2ECC71';
const FLAT = '#999999';

export function getColor(changePercent) {
  if (changePercent == null) return FLAT;
  if (changePercent > 0) return UP;
  if (changePercent < 0) return DOWN;
  return FLAT;
}

export function getBgColor(changePercent) {
  if (changePercent == null) return 'transparent';
  if (changePercent > 0) return 'rgba(231, 76, 60, 0.1)';
  if (changePercent < 0) return 'rgba(46, 204, 113, 0.1)';
  return 'transparent';
}
