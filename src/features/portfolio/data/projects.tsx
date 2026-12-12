import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "satellite-ground-station",
    title: "EMPOSAT",
    summary: "商业航天卫星测控数传地面站项目，负责全周期管理与地面系统设计。",
    skills: ["项目管理", "地面总体", "需求分析", "系统设计"],
    isExpanded: true,
    description: `在 EMPOSAT 期间，主导 3 个星座测控数传地面站重点项目的全周期管理，协调跨部门团队，按期交付验收；并推动需求对接、方案设计到执行复盘的项目流程落地。

同时主导 5 个测控地面站系统的需求分析与方案设计，完成技术规格、地面系统设计、BOM、测试方案与研制总结，确保各系统设计成果按期形成可交付成果。`,
  },
  {
    id: "satlinkbudget",
    repo: "Yaneak/SatLinkBudget",
    title: "SatLinkBudget",
    summary: "卫星链路预算工具，星地链路预算计算与导出。",
    link: "https://github.com/Yaneak/SatLinkBudget",
    skills: ["卫星通信", "链路预算", "Python", "桌面应用"],
    description: `围绕星地链路预算，独立完成工具的需求梳理、计算逻辑与结果导出设计，支持参数输入与链路余量计算，减少反复手算与核对。

用于快速评估链路可行性，把评估流程沉淀为可复现、可导出的工具，提升日常方案论证效率。

[查看源码](https://github.com/Yaneak/SatLinkBudget)`,
  },
  {
    id: "hermes-localization",
    title: "Hermes Agent",
    summary: "本地模型接入、桌面与 Android 工具链的本地化与自动化。",
    skills: ["AI 工具链", "本地化", "自动化", "Android"],
    description: `围绕 AI 工具链的本地化与自动化，完成本地模型接入、桌面与 Android 端工具链配置与脚本自动化，让日常流程少一点手工。

持续迭代配置与流程，把零散操作沉淀为可复用的方案，用于个人项目与日常开发的效率提升。`,
  },
]
