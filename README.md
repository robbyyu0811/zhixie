# 智写 - AI内容创作平台

一键生成小红书文案、SEO文章、短视频脚本。基于 Next.js 构建，支持 OpenAI / DeepSeek / Moonshot 等 AI 接口。

## 🚀 快速开始

```bash
# 1. 进入项目目录
cd zhixie

# 2. 安装依赖
npm install

# 3. 配置 AI API 密钥（编辑 .env.local）
# AI_API_KEY=sk-xxxxxxxx
# AI_API_BASE=https://api.openai.com/v1
# AI_MODEL=gpt-4o-mini

# 4. 启动开发服务器
npm run dev

# 5. 浏览器打开 http://localhost:3000
```

## 💰 变现指南

### 第一步：配置真实 AI（5分钟）
1. 注册 OpenAI / DeepSeek / Moonshot 等平台
2. 创建 API Key
3. 写入 `.env.local` 文件
4. 重启服务器即可使用真实 AI

### 第二步：部署上线（30分钟）
1. 注册 [Vercel](https://vercel.com)（免费）
2. 连接 GitHub 仓库
3. 在 Vercel 设置环境变量 `AI_API_KEY`
4. 自动部署，获得公网 URL
5. 绑定自定义域名（如 zhixie.ai）

### 第三步：开始收钱（从今天开始）

**方案 A：卖服务（来钱最快）**
- 在小红书/抖音发帖展示效果
- 帮博主/商家生成文案，单篇 10-50 元
- 批量合作：月包 500-2000 元
- 每天接 3-5 单，月入 5000-20000+

**方案 B：卖会员（长期稳定）**
- 在定价页面设置微信/支付宝收款码
- 免费用户每天 3 次，升级 ¥99/月
- 推广渠道：小红书、知乎、微信群

**方案 C：做内容号（积累流量）**
- 用智写生成内容，批量发布到各平台
- 接广告、带货赚佣金
- 长期可持续

## 📦 项目结构

```
zhixie/
├── src/
│   ├── app/
│   │   ├── page.tsx             # 首页（转化落地页）
│   │   ├── create/              # 创作中心
│   │   │   ├── page.tsx         # 功能选择页
│   │   │   ├── xiaohongshu/     # 小红书文案
│   │   │   ├── seo/             # SEO文章
│   │   │   ├── script/          # 短视频脚本
│   │   │   └── rewrite/         # 文章改写
│   │   ├── pricing/             # 定价页面
│   │   └── api/generate/        # AI生成接口
│   └── components/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── ContentGenerator.tsx  # 通用生成组件
├── .env.local                   # 环境变量配置
├── package.json
└── README.md
```

## 🔧 自定义

- **定价调整**：修改 `src/app/page.tsx` 中的 `plans` 数组
- **新增模板**：在 `src/app/api/generate/route.ts` 添加新的 `systemPrompts`
- **修改UI**：直接在各组件中调整 Tailwind 类名

## 📝 技术栈

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS 3
- OpenAI 兼容 API
