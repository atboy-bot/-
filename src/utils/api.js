const BASE = '/api';

export async function fetchBoard(type = 'industry') {
  const res = await fetch(`${BASE}/board?type=${type}`);
  if (!res.ok) throw new Error('Failed to fetch board data');
  return res.json();
}

export async function fetchIndex() {
  const res = await fetch(`${BASE}/index`);
  if (!res.ok) throw new Error('Failed to fetch index data');
  return res.json();
}

export async function recordSnapshot(data) {
  const res = await fetch(`${BASE}/record`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.ok;
}

export async function getReplayDates() {
  const res = await fetch(`${BASE}/record?type=dates`);
  if (!res.ok) return [];
  return res.json();
}

export async function getReplaySnapshots(date) {
  const res = await fetch(`${BASE}/record?type=snapshots&date=${date}`);
  if (!res.ok) return [];
  return res.json();
}
