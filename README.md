# 机场选购研究所（AIRPORT BUYER'S GUIDE 2027）

正式域名：[https://2027jichangtuijian.cc/](https://2027jichangtuijian.cc/)

本项目是一个面向中文消费者的机场选购决策指南网站（非排行榜站），采用 **Astro 5 + TypeScript + Content Collections + Pagefind** 构建，覆盖选购决策、套餐每GB成本核算、流量档位测算、线路与出口IP知识、全平台客户端兼容指南、AI网络环境、品牌客观档案与购买前风险检查工具。

## 本地开发与构建

```bash
# 建议使用 Node 22+
npm install

# 启动本地开发服务器
npm run dev

# 生产构建并生成 Pagefind 全文搜索索引
npm run build

# 预览生产构建结果
npm run preview
```

## 自动化审计脚本

```bash
# 运行全部 7 项自动化质量与 SEO 审计（需先执行 npm run build）
npm run audit:all
```

单项命令：
- `npm run audit:seo` — 唯一 Title / Description / H1、Canonical、OG、JSON-LD、Sitemap、Robots、RSS、IndexNow 与 Pagefind 产物检查
- `npm run audit:keywords` — 核验 `src/data/keywords.ts` 中全部关键词的目标 URL 归属
- `npm run audit:brands` — 核验 11 家初始品牌档案完整性与防虚构链接约束
- `npm run audit:calc` — 套餐成本计算器核心公式单元测试
- `npm run audit:affiliate` — 核验推广链接 `rel="nofollow sponsored noopener"` 与披露规范
- `npm run audit:links` — 全站构建产物内链完整性扫描
- `npm run audit:words` — 全站文章数量与有效字数统计

## Cloudflare Pages + GitHub 部署配置

- **Git 分支**：`main`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node 版本**：`22`（已在 `.nvmrc` 与 `package.json` `engines` 中声明）
- **自定义域名**：`2027jichangtuijian.cc`
- **安全与缓存头**：已配置 `public/_headers`

> 注意：请勿提交 `.env`、API 密钥或 `node_modules/`；正式发布前请先核实待确认品牌报价与官方注册链接。
