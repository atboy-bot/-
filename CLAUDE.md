# CLAUDE.md — stock-board 项目

## 项目概述

A股板块实时看盘界面 — React + Vite 单页应用，部署在 Vercel。

## 技术细节

- **框架**: React 18 + Vite 5
- **样式**: CSS Modules，暗色主题 (`#0D1117` 背景)
- **数据源**: 东方财富公开 HTTP 接口（push2.eastmoney.com），无需 Token
- **API 层**: Vercel Serverless Functions（`api/` 目录下）
- **部署**: Vercel（vercel.json 已配置）
- **数据存储**: 内存 Map（Vercel 单实例），需升级为外部存储
- **Dev server**: `dev-server.js`（Express，用于本地开发时代理 API）

## 数据流

```
东方财富 API → Vercel Serverless (/api/*) → 前端 fetch → React hooks → 组件
```

## 交易时段

| 时段 | 时间 | 操作 |
|------|------|------|
| 集合竞价 | 9:00-9:25 | 开始轮询 |
| 上午交易 | 9:30-11:30 | 5秒刷新 |
| 午间休市 | 11:30-13:00 | 停止刷新 |
| 下午交易 | 13:00-15:00 | 5秒刷新 |
| 收盘 | 15:00+ | 显示最终数据 |

## 颜色规范

- 上涨：`#E74C3C`（红色）
- 下跌：`#2ECC71`（绿色）
- 平盘：`#999999`（灰色）

## 核心文件

- `src/context/MarketContext.jsx` — 全局状态（timer + market + replay）
- `src/hooks/useMarketData.js` — 行情轮询（5秒 + 60秒记录）
- `src/components/BoardTable.jsx` — 板块排行列表（核心组件）
- `src/utils/time.js` — 交易时间判断
- `api/board.js` — 板块行情 API 代理
- `api/record.js` — 数据记录和回放 API

## 已知局限

- 数据存储用内存 Map，Vercel 冷启动/多实例会丢失数据
- 回放功能依赖同一天同一个实例的内存
- 非交易时段 API 请求直接失败（未做缓存兜底）

## 修改原则

- 修改前先通读相关文件，理解现有架构
- 不引入新的依赖，优先使用原生 fetch 和 React 内置能力
- API 层保持简单：接收 → 转发 → 映射 → 返回
- 颜色逻辑走 `src/utils/colors.js`，时间逻辑走 `src/utils/time.js`
- 新组件必须先通读 MarketContext 了解可用的 context 值
