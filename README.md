# ETF Compare - ETF 对比分析

> ETF 持仓对比分析工具 - AngularJS + NestJS

## 功能

- ✅ ETF 信息管理（名称、费率、历史收益）
- ✅ 添加/删除持仓
- ✅ 汇总统计（总成本、总市值、总盈亏）
- ✅ 按分类分组对比
- ✅ 搜索 ETF

## 技术栈

- 后端: NestJS + TypeORM + SQLite
- 前端: AngularJS 1.8
- 数据库: SQLite

## 快速开始

```bash
# 安装依赖
npm install

# 开发运行
npm run start:dev

# 生产构建
npm run build
npm run start:prod
```

## API

- `GET /api/etf/list` - 获取 ETF 列表
- `GET /api/etf/search?q=` - 搜索 ETF
- `GET /api/etf/holdings` - 获取持仓列表
- `POST /api/etf/holding/add` - 添加持仓
- `DELETE /api/etf/holding/:id` - 删除持仓
- `GET /api/etf/comparison` - 获取对比数据

## 访问

前端: 打开 `public/index.html`
后端 API: http://localhost:3003

## 许可证

MIT
