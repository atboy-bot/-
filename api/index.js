const EASTMONEY_INDEX_URL = 'https://push2.eastmoney.com/api/qt/ulist.np/get';

const SECIDS = '1.000001,0.399001,0.399006';
const FIELDS = 'f2,f3,f4,f12,f14';

const NAME_MAP = {
  '1.000001': '上证',
  '0.399001': '深证',
  '0.399006': '创业板'
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const url = `${EASTMONEY_INDEX_URL}?secids=${SECIDS}&fields=${FIELDS}`;
    const response = await fetch(url);
    const json = await response.json();

    if (!json.data || !json.data.diff) {
      return res.json([]);
    }

    const mapped = json.data.diff.map(item => ({
      code: item.f12 || '',
      name: NAME_MAP[item.f12] || item.f14 || '',
      price: item.f2 ?? 0,
      changePercent: item.f3 ?? 0,
      changeAmount: item.f4 ?? 0
    }));

    res.json(mapped);
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch index data' });
  }
}
