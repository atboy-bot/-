const BASE = '/api';

const DEMO = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo');

export async function fetchBoard(type = 'industry') {
  const url = `${BASE}/board?type=${type}${DEMO ? '&demo=1' : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch board data');
  return res.json();
}

export async function fetchIndex() {
  const url = `${BASE}/index${DEMO ? '?demo=1' : ''}`;
  const res = await fetch(url);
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

export async function fetchTrend(secid) {
  const res = await fetch(`${BASE}/trend?secid=${secid}`);
  if (!res.ok) throw new Error('Failed to fetch trend data');
  return res.json();
}
