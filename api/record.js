const store = new Map();

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const { date } = body;
      if (!date) {
        return res.status(400).json({ error: 'Missing date' });
      }

      if (!store.has(date)) {
        store.set(date, []);
      }
      store.get(date).push({
        time: body.time || new Date().toISOString(),
        tab: body.tab || 'industry',
        data: body.data || []
      });

      const snapshots = store.get(date);
      if (snapshots.length > 500) {
        store.set(date, snapshots.slice(-500));
      }

      return res.json({ ok: true, count: store.get(date).length });
    } catch (err) {
      return res.status(400).json({ error: 'Invalid data' });
    }
  }

  if (req.method === 'GET') {
    const type = req.query.type;

    if (type === 'dates') {
      const dates = Array.from(store.keys()).sort().reverse();
      return res.json(dates);
    }

    if (type === 'snapshots') {
      const date = req.query.date;
      if (!date) {
        return res.status(400).json({ error: 'Missing date' });
      }
      const snapshots = store.get(date) || [];
      return res.json(
        snapshots.map(s => ({
          time: s.time,
          tab: s.tab,
          dataCount: s.data.length,
          data: s.data
        }))
      );
    }

    return res.status(400).json({ error: 'Invalid type' });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
