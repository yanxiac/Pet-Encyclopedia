# 养宠辅助应用 - 产品需求文档 (PRD)

---

## 1. 项目概述与技术栈 (Project Meta & Stack)

| 项目 | 说明 |
|------|------|
| **项目名称** | 养宠辅助应用（Pet Encyclopedia / 毛孩子助手） |
| **核心定位** | 面向新手的养宠辅助应用，提供**选宠推荐**、**品种真相**（真实持有者反馈与决策依据）、**系统化养育指南**、**用品/医院避坑**（成分与负面反馈）及**突发疾病急救决策**。 |

### 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| **前端框架** | Next.js 14+ (App Router), React, TypeScript | 服务端渲染与现代化 SPA 体验 |
| **样式方案** | Tailwind CSS, Shadcn/UI（可选） | 快速构建现代化组件 |
| **后端 / BaaS** | Supabase | PostgreSQL 数据库、Auth 身份验证、Storage 对象存储 |
| **UI 视觉基调** | 都市感极简、现代化 | 拒绝老旧或复古元素；全面支持高质量 NPR（非真实感渲染）3D 资产和动态视觉效果 |

---

## 2. 数据库设计 (Database Schema - Supabase PostgreSQL)

AI 助手需基于以下表结构生成 Prisma/Drizzle 模型或直接编写 SQL 交互逻辑。

### 表 1: `profiles`（用户信息表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键，关联 Supabase Auth 内置用户表 |
| `display_name` | Text | 用户昵称 |
| `avatar_url` | Text | 头像存储路径（关联 Supabase Storage） |
| `verification_level` | Text | 认证等级（如：未认证、仅手机、狗证+合影等），用于反水军权重计算 |
| `weight_factor` | Numeric | 评价权重系数（0.1～1.0），详见原型设计「反水军机制」 |
| `created_at` | Timestamp | 账号创建时间 |

### 表 2: `pets`（毛孩子档案表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `owner_id` | UUID | 外键，关联 `profiles.id` |
| `name` | Text | 宠物名字 |
| `species` | Text | 物种（如：猫、狗） |
| `arrival_date` | Date | 到家日期（用于计算前 100 天生存线） |
| `asset_url` | Text | 宠物专属 3D/NPR 渲染图路径 |

### 表 3: `survival_guides`（避坑与养育指南表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `category` | Text | 分类：`prep`（接驾准备）、`first_100`（前 100 天）、`pitfall`（避坑宝典） |
| `title` | Text | 指南标题 |
| `content_md` | Text | 指南正文（Markdown 格式） |

### 表 4: `emergency_cards`（急救决策卡表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `symptom` | Text | 触发症状（如：软便、呕吐） |
| `check_steps` | JSONB | 排查步骤树（用于前端渲染选项） |
| `action_advice` | Text | 最终处置建议（如：立即就医、居家观察） |

### 表 5: `breeds`（品种表，用于品种真相详情页）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `slug` | Text | URL 用标识，如 `schnauzer`，唯一 |
| `name_zh` | Text | 中文名（如：雪纳瑞） |
| `name_en` | Text | 英文名（如：Schnauzer） |
| `cover_image_urls` | JSONB / Text[] | 头图（真实家庭环境 UGC，审核池） |

### 表 6: `breed_reviews`（品种评价表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `breed_id` | UUID | 外键，关联 `breeds.id` |
| `user_id` | UUID | 外键，关联 `profiles.id` |
| `radar_scores` | JSONB | 决策雷达结构化数据（掉毛、粘人、运动、吠叫、体味等滑块值） |
| `monthly_cost` | Numeric | 每月大约花费（元） |
| `cost_items` | JSONB | 主要花销项勾选 |
| `created_at` | Timestamp | 提交时间 |

### 表 7: `products`（用品表，如狗粮，用于避坑详情页）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `slug` | Text | URL 用标识，唯一 |
| `name` | Text | 产品名称（如：XX 牌无谷鸭肉梨配方粮） |
| `ingredients_summary` | Text | 配料表/成分摘要（供 AI 分析） |
| `certifications` | JSONB | 认证信息（如 AAFCO、召回历史、诱食剂检测结果） |

### 表 8: `product_reviews`（用品评价表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `product_id` | UUID | 外键，关联 `products.id` |
| `user_id` | UUID | 外键，关联 `profiles.id` |
| `adverse_reaction` | Text | 是否有不良反应：无 / 软便 / 呕吐 / 过敏 等（强制勾选） |
| `palatability_score` | Numeric | 适口性评分（可选） |
| `structured_notes` | JSONB | 颗粒大小、硬度等结构化标记（可选） |
| `created_at` | Timestamp | 提交时间 |

### 表 9: `hospitals`（医院表，用于医院避坑详情页）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `slug` | Text | URL 用标识，唯一 |
| `name` | Text | 医院名称 |
| `complaints_summary` | JSONB | 医疗纠纷/投诉摘要等（可扩展） |

### 表 10: `hospital_reviews`（医院评价表）

| 字段名 | 类型 | 说明 |
|--------|------|------|
| `id` | UUID | 主键 |
| `hospital_id` | UUID | 外键，关联 `hospitals.id` |
| `user_id` | UUID | 外键，关联 `profiles.id` |
| `adverse_reaction` | Text | 是否有不良体验：无 / 误诊 / 收费争议 等（强制勾选） |
| `created_at` | Timestamp | 提交时间 |

> 以上表 5～10 与**原型设计**中「品种真相详情页」「用品/医院避坑详情页」的数据需求一致；权重与聚合逻辑见原型设计「反水军机制」「结构化问卷」。

---

## 3. 前端路由规划 (Next.js App Router Structure)

严格按以下目录结构实现页面与组件。

| 路径 | 说明 |
|------|------|
| **`/`** | Home / Landing Page：都市风格视觉大图，引导登录或进入选宠向导 |
| **`/auth`** | Auth 页：集成 Supabase Auth 的登录/注册（邮箱或第三方登录） |
| **`/wizard`** | 选宠向导：动态交互表单、多道测试题，结算页展示匹配宠物 3D 渲染报告 |
| **`/dashboard`** | 用户控制台（需登录）：已绑定「毛孩子」卡片及到家天数 |
| **`/guide`** | 养育指南库 |
| **`/guide/prep`** | 接驾准备清单页，支持前端 Checkbox 打勾状态缓存 |
| **`/guide/100-days`** | 按时间轴 (Timeline) 渲染的初次体检、打疫苗提醒 |
| **`/emergency`** | 急救卡查询页：搜索框 + 高频症状 Tag，点击进入决策树交互流程 |
| **`/breed/[slug]`** | 品种真相详情页：决策雷达、真实开销、劝退指南、认证官经验（与原型设计一致） |
| **`/product/[slug]`** | 用品避坑详情页：成分分析、不良反应监控、同价位对比（与原型设计一致） |
| **`/hospital/[slug]`** | 医院避坑详情页：结构可复用用品页，可扩展医疗纠纷/投诉等字段（与原型设计一致） |

### 建议的 App Router 目录结构

```
app/
├── page.tsx                 # /
├── auth/
│   └── page.tsx             # /auth
├── wizard/
│   └── page.tsx             # /wizard
├── dashboard/
│   └── page.tsx             # /dashboard
├── guide/
│   ├── page.tsx             # /guide
│   ├── prep/
│   │   └── page.tsx         # /guide/prep
│   └── 100-days/
│       └── page.tsx         # /guide/100-days
├── emergency/
│   └── page.tsx             # /emergency
├── breed/
│   └── [slug]/
│       └── page.tsx         # /breed/[slug] 品种真相详情
├── product/
│   └── [slug]/
│       └── page.tsx         # /product/[slug] 用品避坑详情
└── hospital/
    └── [slug]/
        └── page.tsx         # /hospital/[slug] 医院避坑详情
```

---

## 4. 核心功能实现逻辑 (Core Functional Logic for AI)

### 4.1 选宠向导 (Wizard) 状态管理

- 使用 **React Context** 或 **Zustand** 管理问答状态。
- 每道题的选择累加特定标签权重（如：空间需求、精力需求）。
- 最后一步由**前端计算逻辑**输出匹配结果，无需后端实时参与。
- 仅在「生成报告」时允许用户将结果保存至数据库（如写入 `pets` 或关联表）。

### 4.2 视觉与资产加载优化

- 产品重度依赖高质量视觉素材。
- 使用 Next.js `<Image>` 时，**必须**为 Supabase Storage 域名配置 `next.config.js` 中的 `images.domains` 白名单。
- 所有 3D/NPR 静态资产需实现**骨架屏 (Skeleton)** 加载动画。

### 4.3 急救卡 (Emergency) 决策树渲染

- 后端 `emergency_cards.check_steps` 为 **JSONB** 格式。
- 实现**递归 React 组件**：根据用户「是/否」选择动态展开下一层问题，直至展示最终 `action_advice`。

---

## 5. 接口与数据获取规范 (Data Fetching Rules)

| 场景 | 规范 |
|------|------|
| **客户端组件 (Client Components)** | 涉及状态、交互的部分，统一使用 **Supabase Client API** 进行数据读写。 |
| **服务端组件 (Server Components)** | 如指南文章列表等，直接使用 **Supabase Server-side SDK** 获取数据，提升首屏 SEO 与加载速度。 |
| **敏感操作** | 如修改宠物资料等，需依赖 **Row Level Security (RLS)** 策略进行校验。 |

---

## 6. MVP 阶段开发范围 (MVP Scope)

MVP 目标：**用最小可用版本验证「选宠推荐 + 养育指南 + 急救决策」核心价值**，先跑通主流程，再迭代品种/用品/医院等 UGC 与避坑能力。

### 6.1 MVP 包含内容

| 类别 | 范围 | 说明 |
|------|------|------|
| **页面与路由** | `/`、`/auth`、`/wizard`、`/dashboard`、`/guide`、`/guide/prep`、`/guide/100-days`、`/emergency` | 首页、登录注册、选宠向导、用户台、指南库、接驾清单、前 100 天时间轴、急救卡 |
| **核心功能** | 选宠向导（多题表单 + 前端匹配 + 报告展示）、养育指南阅读、接驾清单勾选缓存、前 100 天时间轴展示、急救卡决策树（症状 Tag + 递归问答 → 处置建议） | 无需品种/用品/医院详情页 |
| **数据表（MVP 必用）** | `profiles`（简版：id、display_name）、`pets`、`survival_guides`、`emergency_cards` | 先不做认证等级、权重、头像；品种/用品/医院相关表 MVP 不建或仅建表结构不开发页面 |
| **技术实现** | Supabase Auth（邮箱登录即可）、Supabase 读写（RLS 仅做 profiles/pets 基础策略）、选宠状态用 Context/Zustand、急救卡用 JSONB 递归组件 | 图片可先不配 Next Image 白名单，用占位或外链 |

### 6.2 MVP 不包含（后续迭代）

| 类别 | 内容 |
|------|------|
| **路由** | `/breed/[slug]`、`/product/[slug]`、`/hospital/[slug]` |
| **数据表与逻辑** | `breeds`、`breed_reviews`、`products`、`product_reviews`、`hospitals`、`hospital_reviews`；`profiles` 的 `verification_level`、`weight_factor`、`avatar_url` |
| **功能** | 品种真相雷达与真实开销、用品/医院避坑详情与评价、反水军权重计算、3D/NPR 资产与骨架屏（MVP 可用静态图或占位） |
| **体验** | 第三方登录、Next.js Image 域名白名单与完整图片优化 |

### 6.3 MVP 数据库与路由清单（速查）

- **建表**：`profiles`（简版）、`pets`、`survival_guides`、`emergency_cards`。  
- **可不建或仅建空表**：`breeds`、`breed_reviews`、`products`、`product_reviews`、`hospitals`、`hospital_reviews`（留作 v1.1）。  
- **MVP 路由**：`/` → `/auth` → `/wizard` → `/dashboard`；`/guide`、`/guide/prep`、`/guide/100-days`；`/emergency`。  
- **非 MVP 路由**：`/breed/[slug]`、`/product/[slug]`、`/hospital/[slug]` 延后开发。

---

## 附录：PRD 版本与修订

| 版本 | 日期 | 说明 |
|------|------|------|
| 0.1 | 2025-02-26 | 初版：项目概述、数据库、路由、核心逻辑、数据获取规范 |
| 0.2 | 2025-02-26 | 与原型设计对齐：核心定位补充品种真相与避坑；新增路由 `/breed/[slug]`、`/product/[slug]`、`/hospital/[slug]`；profiles 增加认证等级与权重；新增表 breeds、breed_reviews、products、product_reviews、hospitals、hospital_reviews |
| 0.3 | 2025-02-26 | 新增「5. MVP 阶段开发范围」：明确 MVP 包含/不包含的页面、数据表与功能，便于首期开发与迭代规划 |
