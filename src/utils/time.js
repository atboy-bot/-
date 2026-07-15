export function getMarketStatus() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const total = h * 60 + m;

  if (total >= 540 && total < 570) return 'preopen';    // 9:00 - 9:30
  if (total >= 570 && total < 690) return 'morning';    // 9:30 - 11:30
  if (total >= 690 && total < 780) return 'lunch';      // 11:30 - 13:00
  if (total >= 780 && total < 900) return 'afternoon';  // 13:00 - 15:00
  return 'closed';
}

export function isTrading() {
  const status = getMarketStatus();
  return status === 'morning' || status === 'afternoon' || status === 'preopen';
}

export function formatTime(date) {
  const d = date || new Date();
  return d.toTimeString().slice(0, 8);
}

export function formatDate(date) {
  const d = date || new Date();
  return d.toISOString().slice(0, 10);
}
