import type { User } from "@/features/portfolio/types/user"

const BIO = "做过项目管理、地面总体和测控总体，也折腾 AI 工具链与本地化。"

export const USER: User = {
  firstName: "Mirlord",
  lastName: "",
  displayName: "Mirlord",
  username: "Yaneak",
  bio: BIO,
  // Rendered as plain text, not markdown — keep these free of link syntax.
  flipSentences: [
    "项目管理 · 地面总体 · 测控总体。",
    "把模糊需求拆成可交付的技术方案。",
    "业余折腾 AI 工具链与本地化。",
  ],
  jobTitle: "项目管理 · 地面总体 · 测控总体",
  address: "北京，中国",
  // 邮箱 base64 编码，避免被爬虫直接抓走。
  emailB64: "eXhqMjAwMTIxM0AxNjMuY29t",
  jobs: [],
  about: `我是Mirlord，一名北京工业大学通信工程本科毕业生，小小螺丝钉。主业把信号从天上聊到地上，副业把自己从被窝聊到工位。

主导过测控数传地面站等项目的全周期交付，也认真做过地面站系统设计与售前方案；项目在催着我长大，方案偶尔陪我到深夜。

业余把AI工具链用进日常，折腾本地化与自动化；这里放做过的项目、经历和杂谈笔记，里面不一定有干货，但可以变得有趣。
`,
  avatar: "/images/avatar.webp",
  avatarSketch: "/images/avatar.webp",
  ogImage: `/og/simple?title=Mirlord&description=${encodeURIComponent(BIO)}`,
  keywords: [
    "Mirlord",
    "杨孝军",
    "Yaneak",
    "卫星测控",
    "地面站",
    "项目管理",
    "个人网站",
  ],
  timeZone: "Asia/Shanghai",
  dateCreated: "2026-12-11",
}
