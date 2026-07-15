const EASTMONEY_BOARD_URL = 'https://push2.eastmoney.com/api/qt/clist/get';

const TYPE_MAP = {
  industry: 'm:90+t:2+f:!50',
  concept: 'm:90+t:3+f:!50'
};

const FIELDS = 'f2,f3,f4,f12,f14,f104,f128,f136,f137,f140,f141';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const type = req.query.type || 'industry';
  const fs = TYPE_MAP[type];
  if (!fs) {
    return res.status(400).json({ error: 'Invalid type' });
  }

  try {
    const url = `${EASTMONEY_BOARD_URL}?fs=${fs}&fltt=2&fields=${FIELDS}`;
    const response = await fetch(url);
    const json = await response.json();

    if (!json.data || !json.data.diff) {
      return res.json([]);
    }

    const mapped = json.data.diff.map(item => ({
      code: item.f12 || '',
      name: item.f14 || '',
      price: item.f2 ?? 0,
      changePercent: item.f3 ?? 0,
      changeAmount: item.f4 ?? 0,
      upCount: item.f136 ?? 0,
      limitUp: item.f137 ?? 0,
      downCount: item.f140 ?? 0,
      limitDown: item.f141 ?? 0,
      leader: item.f128 || ''
    }));

    res.json(mapped);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch board data' });
  }
}
