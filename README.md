# Mirlord 的个人网站

个人网站源码。线上地址：**https://mirlord.netlify.app**

首页展示个人介绍、技术栈、经历、教育与项目；其余栏目（Blog / Now / Bookmarks 等）默认隐藏，需要时再开。

## 技术栈

- **Next.js 16**（App Router、Turbopack）
- **React 19** + **TypeScript**（strict）
- **Tailwind CSS v4** + **shadcn/ui**
- **Motion** 动效 · **MDX** 内容 · **pnpm** 包管理

## 本地运行

```bash
pnpm install
# .env.local 里设置 NEXT_PUBLIC_APP_URL=http://localhost:3000
pnpm dev
```

打开 http://localhost:3000 。

常用命令：

```bash
pnpm build        # 生产构建
pnpm start        # 起生产服务
pnpm check-types  # 类型检查
pnpm lint         # ESLint
```

## 内容维护

内容与组件分离，改文案不用动组件：

| 内容 | 位置 |
| --- | --- |
| 个人信息（名字、简介、头像、位置、邮箱） | `src/features/portfolio/data/user.ts` |
| 社交账号 | `src/features/portfolio/data/social-links.ts` |
| 站点域名 / 许可 | `src/config/site.ts` |
| 项目 | `src/features/portfolio/data/projects.tsx` |
| 经历 / 教育 / 技术栈 | `src/features/portfolio/data/{experiences,education,tech-stack}.tsx` |
| 头像与图标 | `public/images/`、`public/*` |

约定：列表为空时对应区块自动隐藏；日期、链接等选填字段省略即可，不要为填满而编造。

## 部署

托管在 **Netlify**，连接本仓库后 **push 到 `main` 即自动构建并上线**。站点对外域名在
`src/config/site.ts` 的 `SITE_DOMAIN`（影响绝对链接、sitemap、OG 图）。

## 来源与许可

本项目基于 [AnxForever/anx-portfolio](https://github.com/AnxForever/anx-portfolio)（改造自
[ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com)），MIT 许可，原版权声明保留在 [LICENSE](LICENSE)。
