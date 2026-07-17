const EASTMONEY_TREND_URL = 'https://push2his.eastmoney.com/api/qt/stock/trends2/get';

const INDEX_SECIDS = ['1.000001', '0.399001', '0.399006'];
const FIELDS1 = 'f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13';
const FIELDS2 = 'f51,f52,f53,f54,f55,f56,f57,f58';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const secid = req.query.secid || '1.000001';

  try {
    const url = `${EASTMONEY_TREND_URL}?fields1=${FIELDS1}&fields2=${FIELDS2}&secid=${secid}&ndays=1`;
    const response = await fetch(url);
    const json = await response.json();

    if (!json.data || !json.data.trends) {
      return res.json({ trends: [], preClose: 0 });
    }

    // trends 格式: "时间,最新价,均价,成交量" 按分钟
    const trends = json.data.trends.map(t => {
      const parts = t.split(',');
      return {
        time: parts[0],           // 如 "20250716 09:30"
        price: parseFloat(parts[1]) || 0,
        avg: parseFloat(parts[2]) || 0,
      };
    });

    res.json({
      trends,
      preClose: json.data.preClose || 0,
    });
  } catch (err) {
    res.status(502).json({ error: 'Failed to fetch trend data' });
  }
}
