import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "satellite-ground-station",
    title: "卫星测控数传地面站",
    summary: "主导测控数传地面站项目的全周期交付与地面系统设计。",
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
    description: `自用的卫星链路预算工具：输入轨道与链路参数，计算星地链路的预算与余量，并支持导出结果。用于快速评估链路可行性，省去反复手算。

[查看源码](https://github.com/Yaneak/SatLinkBudget)`,
  },
  {
    id: "hermes-localization",
    title: "Hermes 本地化 / 自动化",
    summary: "本地模型接入、桌面与 Android 工具链的本地化与自动化折腾。",
    skills: ["AI 工具链", "本地化", "自动化", "Android"],
    description: `把 AI 工具链用进日常的一堆折腾：本地模型接入与配置、桌面与 Android 端的工具链本地化、脚本自动化等。大多是自用的小工程，重点是让流程少一点手工、多一点可复现。`,
  },
]
