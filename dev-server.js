import express from 'express';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());

// CORS
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Mock data for demo when markets are closed
const MOCK_INDEXES = [
  { code: '000001', name: '上证指数', price: 3274.58, changePercent: 0.68, changeAmount: 22.15 },
  { code: '399001', name: '深证成指', price: 10893.45, changePercent: 1.12, changeAmount: 120.67 },
  { code: '399006', name: '创业板指', price: 2187.36, changePercent: 1.85, changeAmount: 39.82 },
];

const INDUSTRY_BOARDS = [
  { code: 'BK0737', name: '半导体', price: 4521.36, changePercent: 3.28, changeAmount: 143.52, upCount: 85, limitUp: 12, downCount: 3, limitDown: 0, leader: '北方华创' },
  { code: 'BK0445', name: '人工智能', price: 3289.45, changePercent: 2.85, changeAmount: 91.23, upCount: 72, limitUp: 8, downCount: 5, limitDown: 0, leader: '科大讯飞' },
  { code: 'BK0477', name: '新能源车', price: 2893.12, changePercent: 2.41, changeAmount: 68.34, upCount: 63, limitUp: 6, downCount: 8, limitDown: 0, leader: '比亚迪' },
  { code: 'BK0456', name: '通信设备', price: 2156.78, changePercent: 1.95, changeAmount: 41.28, upCount: 58, limitUp: 5, downCount: 10, limitDown: 1, leader: '中兴通讯' },
  { code: 'BK0543', name: '证券', price: 1896.34, changePercent: 1.72, changeAmount: 32.15, upCount: 42, limitUp: 3, downCount: 8, limitDown: 0, leader: '中信证券' },
  { code: 'BK0892', name: '消费电子', price: 1967.23, changePercent: 1.58, changeAmount: 30.67, upCount: 45, limitUp: 4, downCount: 12, limitDown: 1, leader: '立讯精密' },
  { code: 'BK0378', name: '国防军工', price: 2845.67, changePercent: 1.45, changeAmount: 40.89, upCount: 38, limitUp: 5, downCount: 6, limitDown: 0, leader: '航发动力' },
  { code: 'BK0672', name: '医疗器械', price: 3125.89, changePercent: 1.32, changeAmount: 40.78, upCount: 35, limitUp: 3, downCount: 9, limitDown: 0, leader: '迈瑞医疗' },
  { code: 'BK0341', name: '光伏设备', price: 2678.45, changePercent: 1.18, changeAmount: 31.45, upCount: 28, limitUp: 2, downCount: 15, limitDown: 1, leader: '隆基绿能' },
  { code: 'BK0523', name: '锂电池', price: 3456.78, changePercent: 1.05, changeAmount: 36.23, upCount: 32, limitUp: 3, downCount: 14, limitDown: 0, leader: '宁德时代' },
  { code: 'BK0421', name: '银行', price: 1634.56, changePercent: 0.85, changeAmount: 13.78, upCount: 22, limitUp: 0, downCount: 8, limitDown: 0, leader: '招商银行' },
  { code: 'BK0987', name: '医药生物', price: 2789.34, changePercent: 0.72, changeAmount: 19.87, upCount: 25, limitUp: 2, downCount: 18, limitDown: 1, leader: '恒瑞医药' },
  { code: 'BK0567', name: '食品饮料', price: 4567.89, changePercent: 0.55, changeAmount: 25.12, upCount: 18, limitUp: 1, downCount: 12, limitDown: 0, leader: '贵州茅台' },
  { code: 'BK0790', name: '汽车整车', price: 2189.45, changePercent: 2.15, changeAmount: 46.12, upCount: 22, limitUp: 4, downCount: 6, limitDown: 0, leader: '赛力斯' },
  { code: 'BK0812', name: '电力设备', price: 3125.67, changePercent: 1.85, changeAmount: 56.78, upCount: 45, limitUp: 5, downCount: 12, limitDown: 0, leader: '特变电工' },
  { code: 'BK0654', name: '软件开发', price: 2567.89, changePercent: 2.65, changeAmount: 66.34, upCount: 52, limitUp: 6, downCount: 7, limitDown: 0, leader: '用友网络' },
  { code: 'BK0432', name: '化学制药', price: 2345.12, changePercent: 0.95, changeAmount: 22.15, upCount: 28, limitUp: 2, downCount: 15, limitDown: 1, leader: '恒瑞医药' },
  { code: 'BK0234', name: '房地产开发', price: 1234.56, changePercent: -0.32, changeAmount: -3.95, upCount: 15, limitUp: 1, downCount: 28, limitDown: 2, leader: '万科A' },
  { code: 'BK0789', name: '钢铁', price: 1567.23, changePercent: -0.48, changeAmount: -7.52, upCount: 8, limitUp: 0, downCount: 22, limitDown: 1, leader: '宝钢股份' },
  { code: 'BK0123', name: '煤炭', price: 1876.34, changePercent: -0.65, changeAmount: -12.34, upCount: 6, limitUp: 0, downCount: 25, limitDown: 2, leader: '中国神华' },
  { code: 'BK0678', name: '石油化工', price: 1456.78, changePercent: -0.78, changeAmount: -11.45, upCount: 10, limitUp: 0, downCount: 20, limitDown: 1, leader: '中国石化' },
  { code: 'BK0458', name: '建筑装饰', price: 1123.45, changePercent: -0.92, changeAmount: -10.34, upCount: 12, limitUp: 0, downCount: 32, limitDown: 3, leader: '中国建筑' },
  { code: 'BK0765', name: '通信服务', price: 1987.56, changePercent: 1.65, changeAmount: 32.45, upCount: 28, limitUp: 3, downCount: 9, limitDown: 0, leader: '中国移动' },
  { code: 'BK0834', name: '航天装备', price: 3456.78, changePercent: 2.35, changeAmount: 79.45, upCount: 18, limitUp: 4, downCount: 3, limitDown: 0, leader: '中国卫星' },
  { code: 'BK0556', name: '保险', price: 1456.89, changePercent: 0.65, changeAmount: 9.45, upCount: 4, limitUp: 0, downCount: 2, limitDown: 0, leader: '中国平安' },
  { code: 'BK0912', name: '白色家电', price: 3789.45, changePercent: 1.25, changeAmount: 46.78, upCount: 12, limitUp: 2, downCount: 5, limitDown: 0, leader: '美的集团' },
  { code: 'BK0489', name: '光学光电子', price: 1567.34, changePercent: 2.85, changeAmount: 43.56, upCount: 35, limitUp: 5, downCount: 8, limitDown: 0, leader: '京东方A' },
  { code: 'BK0623', name: '环保', price: 987.56, changePercent: 0.35, changeAmount: 3.45, upCount: 15, limitUp: 1, downCount: 18, limitDown: 1, leader: '伟明环保' },
  { code: 'BK0356', name: '工业母机', price: 2345.67, changePercent: 2.55, changeAmount: 58.34, upCount: 32, limitUp: 5, downCount: 6, limitDown: 0, leader: '汇川技术' },
  { code: 'BK0889', name: '旅游酒店', price: 1456.78, changePercent: -0.25, changeAmount: -3.67, upCount: 8, limitUp: 0, downCount: 22, limitDown: 1, leader: '中国中免' },
  { code: 'BK0778', name: '农业种植', price: 1234.56, changePercent: -0.45, changeAmount: -5.56, upCount: 10, limitUp: 0, downCount: 20, limitDown: 1, leader: '隆平高科' },
  { code: 'BK0589', name: '有色金属', price: 2456.78, changePercent: 1.85, changeAmount: 44.67, upCount: 28, limitUp: 3, downCount: 10, limitDown: 0, leader: '紫金矿业' },
  { code: 'BK0934', name: '化学原料', price: 1876.34, changePercent: -0.15, changeAmount: -2.81, upCount: 14, limitUp: 0, downCount: 18, limitDown: 0, leader: '万华化学' },
  { code: 'BK0867', name: '物流', price: 1345.67, changePercent: 0.55, changeAmount: 7.34, upCount: 16, limitUp: 1, downCount: 12, limitDown: 0, leader: '顺丰控股' },
  { code: 'BK0689', name: '传媒', price: 1567.89, changePercent: 2.15, changeAmount: 33.45, upCount: 38, limitUp: 5, downCount: 10, limitDown: 0, leader: '分众传媒' },
  { code: 'BK0723', name: '电力', price: 1678.45, changePercent: -0.35, changeAmount: -5.89, upCount: 12, limitUp: 0, downCount: 24, limitDown: 2, leader: '长江电力' },
  { code: 'BK0967', name: '中药', price: 2123.45, changePercent: 0.85, changeAmount: 17.89, upCount: 22, limitUp: 2, downCount: 14, limitDown: 0, leader: '片仔癀' },
  { code: 'BK0598', name: '汽车零部件', price: 1789.56, changePercent: 2.05, changeAmount: 35.89, upCount: 42, limitUp: 5, downCount: 10, limitDown: 0, leader: '福耀玻璃' },
  { code: 'BK0712', name: '港口水运', price: 1123.45, changePercent: -0.55, changeAmount: -6.23, upCount: 6, limitUp: 0, downCount: 18, limitDown: 1, leader: '上港集团' },
  { code: 'BK0545', name: '造纸印刷', price: 876.34, changePercent: 0.25, changeAmount: 2.19, upCount: 10, limitUp: 0, downCount: 14, limitDown: 0, leader: '太阳纸业' },
  { code: 'BK0612', name: '纺织服装', price: 967.78, changePercent: 0.45, changeAmount: 4.35, upCount: 12, limitUp: 0, downCount: 16, limitDown: 1, leader: '海澜之家' },
  { code: 'BK0823', name: '电子元件', price: 2890.45, changePercent: 2.45, changeAmount: 69.12, upCount: 48, limitUp: 6, downCount: 8, limitDown: 0, leader: '立讯精密' },
  { code: 'BK0978', name: '化肥行业', price: 1234.56, changePercent: -0.65, changeAmount: -8.12, upCount: 6, limitUp: 0, downCount: 18, limitDown: 1, leader: '盐湖股份' },
];

const CONCEPT_BOARDS = [
  { code: 'BK1122', name: 'ChatGPT概念', price: 4567.89, changePercent: 4.12, changeAmount: 180.45, upCount: 45, limitUp: 8, downCount: 2, limitDown: 0, leader: '三六零' },
  { code: 'BK1156', name: '人形机器人', price: 3890.12, changePercent: 3.85, changeAmount: 144.56, upCount: 38, limitUp: 7, downCount: 3, limitDown: 0, leader: '拓普集团' },
  { code: 'BK1089', name: '国产芯片', price: 4123.56, changePercent: 3.45, changeAmount: 137.89, upCount: 68, limitUp: 10, downCount: 5, limitDown: 0, leader: '中芯国际' },
  { code: 'BK1045', name: '数据要素', price: 2345.67, changePercent: 2.95, changeAmount: 67.23, upCount: 35, limitUp: 5, downCount: 4, limitDown: 0, leader: '人民网' },
  { code: 'BK1178', name: '低空经济', price: 2890.34, changePercent: 2.68, changeAmount: 75.45, upCount: 32, limitUp: 4, downCount: 6, limitDown: 0, leader: '亿航智能' },
  { code: 'BK1023', name: '云计算', price: 3456.78, changePercent: 2.45, changeAmount: 82.67, upCount: 42, limitUp: 5, downCount: 7, limitDown: 0, leader: '用友网络' },
  { code: 'BK1067', name: '量子通信', price: 1987.34, changePercent: 2.12, changeAmount: 41.23, upCount: 22, limitUp: 3, downCount: 5, limitDown: 0, leader: '国盾量子' },
  { code: 'BK1034', name: '储能', price: 2987.56, changePercent: 1.85, changeAmount: 54.78, upCount: 28, limitUp: 3, downCount: 10, limitDown: 1, leader: '阳光电源' },
  { code: 'BK1189', name: '国产软件', price: 2678.90, changePercent: 1.65, changeAmount: 43.56, upCount: 38, limitUp: 4, downCount: 8, limitDown: 0, leader: '金山办公' },
  { code: 'BK1090', name: '无人驾驶', price: 3123.45, changePercent: 1.48, changeAmount: 45.67, upCount: 25, limitUp: 3, downCount: 9, limitDown: 0, leader: '百度集团' },
  { code: 'BK1056', name: '数字货币', price: 1567.89, changePercent: 1.25, changeAmount: 19.34, upCount: 18, limitUp: 2, downCount: 8, limitDown: 0, leader: '广电运通' },
  { code: 'BK1134', name: 'AI医疗', price: 2345.12, changePercent: 1.08, changeAmount: 25.12, upCount: 20, limitUp: 2, downCount: 10, limitDown: 1, leader: '卫宁健康' },
  { code: 'BK1012', name: '跨境电商', price: 1876.45, changePercent: 0.85, changeAmount: 15.78, upCount: 15, limitUp: 1, downCount: 12, limitDown: 0, leader: '拼多多' },
  { code: 'BK1145', name: '元宇宙', price: 2234.56, changePercent: 0.72, changeAmount: 16.23, upCount: 16, limitUp: 1, downCount: 14, limitDown: 1, leader: '歌尔股份' },
  { code: 'BK1167', name: '碳中和', price: 1789.34, changePercent: 0.55, changeAmount: 9.87, upCount: 12, limitUp: 0, downCount: 15, limitDown: 1, leader: '华能国际' },
  { code: 'BK1078', name: 'CRO概念', price: 3456.12, changePercent: 0.42, changeAmount: 14.56, upCount: 10, limitUp: 0, downCount: 8, limitDown: 0, leader: '药明康德' },
  { code: 'BK1112', name: '新能源', price: 2789.34, changePercent: -0.32, changeAmount: -8.95, upCount: 18, limitUp: 1, downCount: 25, limitDown: 2, leader: '通威股份' },
  { code: 'BK1001', name: '白酒概念', price: 5678.90, changePercent: -0.48, changeAmount: -27.34, upCount: 5, limitUp: 0, downCount: 20, limitDown: 2, leader: '贵州茅台' },
  { code: 'BK1198', name: '液冷服务器', price: 2789.34, changePercent: 3.65, changeAmount: 98.45, upCount: 28, limitUp: 6, downCount: 3, limitDown: 0, leader: '英维克' },
  { code: 'BK1203', name: 'CPO概念', price: 3456.78, changePercent: 3.45, changeAmount: 115.67, upCount: 22, limitUp: 5, downCount: 2, limitDown: 0, leader: '中际旭创' },
  { code: 'BK1215', name: '算力租赁', price: 2345.89, changePercent: 3.25, changeAmount: 73.56, upCount: 32, limitUp: 6, downCount: 4, limitDown: 0, leader: '鸿博股份' },
  { code: 'BK1109', name: '智能驾驶', price: 2890.56, changePercent: 2.85, changeAmount: 80.34, upCount: 28, limitUp: 4, downCount: 6, limitDown: 0, leader: '德赛西威' },
  { code: 'BK1220', name: 'HJT电池', price: 2678.45, changePercent: 2.65, changeAmount: 68.90, upCount: 18, limitUp: 3, downCount: 5, limitDown: 0, leader: '迈为股份' },
  { code: 'BK1234', name: '减速器', price: 1987.56, changePercent: 2.45, changeAmount: 47.89, upCount: 16, limitUp: 3, downCount: 4, limitDown: 0, leader: '绿的谐波' },
  { code: 'BK1245', name: '固态电池', price: 2345.67, changePercent: 2.25, changeAmount: 51.23, upCount: 22, limitUp: 3, downCount: 8, limitDown: 0, leader: '赣锋锂业' },
  { code: 'BK1256', name: 'PET铜箔', price: 1567.89, changePercent: 2.05, changeAmount: 31.45, upCount: 14, limitUp: 2, downCount: 5, limitDown: 0, leader: '双星新材' },
  { code: 'BK1267', name: '混合现实', price: 2123.45, changePercent: 1.85, changeAmount: 38.67, upCount: 18, limitUp: 2, downCount: 8, limitDown: 0, leader: '歌尔股份' },
  { code: 'BK1278', name: '数据安全', price: 1876.34, changePercent: 1.65, changeAmount: 30.45, upCount: 20, limitUp: 2, downCount: 6, limitDown: 0, leader: '奇安信' },
  { code: 'BK1289', name: 'AIGC概念', price: 4123.56, changePercent: 3.85, changeAmount: 152.34, upCount: 35, limitUp: 7, downCount: 3, limitDown: 0, leader: '科大讯飞' },
  { code: 'BK1290', name: '华为汽车', price: 2678.90, changePercent: 2.55, changeAmount: 66.78, upCount: 22, limitUp: 4, downCount: 5, limitDown: 0, leader: '赛力斯' },
  { code: 'BK1301', name: '创新药', price: 3125.67, changePercent: 1.25, changeAmount: 38.56, upCount: 18, limitUp: 2, downCount: 10, limitDown: 0, leader: '百济神州' },
  { code: 'BK1312', name: '氢能源', price: 1678.45, changePercent: 1.05, changeAmount: 17.45, upCount: 16, limitUp: 1, downCount: 12, limitDown: 1, leader: '美锦能源' },
  { code: 'BK1323', name: '钠离子电池', price: 1890.34, changePercent: 1.85, changeAmount: 34.56, upCount: 14, limitUp: 2, downCount: 6, limitDown: 0, leader: '宁德时代' },
  { code: 'BK1334', name: '核能核电', price: 1456.78, changePercent: -0.25, changeAmount: -3.65, upCount: 8, limitUp: 0, downCount: 16, limitDown: 1, leader: '中国核电' },
  { code: 'BK1345', name: '抽水蓄能', price: 1345.67, changePercent: 0.65, changeAmount: 8.78, upCount: 10, limitUp: 0, downCount: 8, limitDown: 0, leader: '中国电建' },
  { code: 'BK1356', name: '稀土永磁', price: 2123.56, changePercent: 1.45, changeAmount: 30.34, upCount: 14, limitUp: 2, downCount: 8, limitDown: 0, leader: '北方稀土' },
  { code: 'BK1367', name: '光刻机', price: 4567.89, changePercent: 3.85, changeAmount: 169.45, upCount: 20, limitUp: 5, downCount: 2, limitDown: 0, leader: '张江高科' },
  { code: 'BK1378', name: '工业互联网', price: 2345.12, changePercent: 2.15, changeAmount: 49.34, upCount: 28, limitUp: 3, downCount: 8, limitDown: 0, leader: '工业富联' },
  { code: 'BK1389', name: '东数西算', price: 1890.45, changePercent: 2.35, changeAmount: 43.56, upCount: 24, limitUp: 4, downCount: 6, limitDown: 0, leader: '中科曙光' },
];

// Mount API handlers
const boardHandler = (await import('./api/board.js')).default;
const indexHandler = (await import('./api/index.js')).default;
const recordHandler = (await import('./api/record.js')).default;
const trendHandler = (await import('./api/trend.js')).default;

// Enhanced board API with demo mode
app.get('/api/board', async (req, res) => {
  if (req.query.demo) {
    const type = req.query.type || 'industry';
    return res.json(type === 'concept' ? CONCEPT_BOARDS : INDUSTRY_BOARDS);
  }
  return boardHandler(req, res);
});

// Enhanced index API with demo mode
app.get('/api/index', async (req, res) => {
  if (req.query.demo) {
    return res.json(MOCK_INDEXES);
  }
  return indexHandler(req, res);
});

app.all('/api/record', (req, res) => recordHandler(req, res));

app.get('/api/trend', (req, res) => trendHandler(req, res));

// Serve built static files
const ROOT = path.join(__dirname, 'dist');
app.use(express.static(ROOT));

// SPA fallback — catch-all middleware
app.use((_req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

const PORT = process.env.PORT || 3000;
createServer(app).listen(PORT, () => {
  console.log(`➜  http://localhost:${PORT}`);
});
