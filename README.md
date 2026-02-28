# 毛孩子助手 - 养宠辅助应用 MVP

基于 [PRD](prd.md) 与 [原型设计](原型设计.md) 的 MVP：选宠推荐、养育指南、急救决策。

## 技术栈

- **前端**: Next.js 14 (App Router)、React、TypeScript、Tailwind CSS、Zustand
- **后端**: Supabase（PostgreSQL、Auth、RLS）

## 环境准备

1. 复制环境变量并填入 Supabase 项目信息：
   ```bash
   cp .env.local.example .env.local
   ```
   在 [Supabase Dashboard](https://supabase.com/dashboard) 的 Project Settings → API 中复制：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. 安装依赖并启动：
   ```bash
   npm install
   npm run dev
   ```
   访问 http://localhost:3000

## 已实现的 MVP 内容

| 路由 | 说明 |
|------|------|
| `/` | 首页：引导登录或进入选宠向导 |
| `/auth` | 登录/注册（邮箱+密码，Supabase Auth） |
| `/wizard` | 选宠向导：多题表单、前端匹配、可保存到「我的毛孩子」 |
| `/dashboard` | 用户控制台：已绑定毛孩子卡片及到家天数 |
| `/guide` | 养育指南库 |
| `/guide/prep` | 接驾准备清单（勾选状态本地缓存） |
| `/guide/100-days` | 前 100 天时间轴 |
| `/emergency` | 急救卡：症状 Tag + 决策树 → 处置建议 |

## 数据库（Supabase）

已通过 Supabase MCP 应用迁移：

- **profiles**（简版：id, display_name, created_at）
- **pets**（owner_id, name, species, arrival_date, asset_url）
- **survival_guides**（category, title, content_md）
- **emergency_cards**（symptom, check_steps JSONB, action_advice）

**品种真相（/breed）** 需单独执行 `supabase/migrations/20250228000000_create_breeds.sql`：  
在 [Supabase Dashboard](https://supabase.com/dashboard) → SQL Editor 中粘贴并运行该文件，将创建 `breeds` 表并插入测试品种「雪纳瑞」(slug: `schnauzer`)。执行后访问 `/breed` 可见列表，访问 `/breed/schnauzer` 可见详情。

RLS 已开启：profiles/pets 仅本人读写，survival_guides/emergency_cards/breeds 仅公开读。  
新用户注册后通过触发器自动写入 `profiles`。

## 后续迭代（非 MVP）

- `/breed/[slug]`、`/product/[slug]`、`/hospital/[slug]`
- 品种/用品/医院相关表与 UGC、反水军权重
- 第三方登录、Next Image 白名单与 3D/NPR 资产
