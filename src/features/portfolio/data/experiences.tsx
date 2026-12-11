import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "emposat",
    companyName: "EMPOSAT",
    location: "北京",
    locationType: "On-site",
    positions: [
      {
        id: "pm-ground-ttc",
        title: "项目经理 / 测控总体 / 地面总体",
        employmentPeriod: {
          start: "07.2024",
          end: "05.2026",
        },
        employmentType: "全职",
        isExpanded: true,
        skills: ["项目管理", "测控总体", "地面总体", "需求分析", "售前方案"],
        description: `- 主导 3 个星座测控数传地面站重点项目全周期管理，协调 5 个跨部门团队（20+ 人），按期交付验收
- 负责 3 个卫星测控项目的完整实施：需求对接、设备对接、方案设计、飞控演练到执行复盘
- 主导 5 个测控地面站系统的需求分析与方案设计：技术规格、地面系统设计、BOM、测试方案、问题定位与研制总结
- 深度参与 15 个重点项目的售前技术支持，负责技术方案论证与标书撰写，多个项目中标
- 牵头大口径高频段测控天线等前沿技术方案，追踪商业航天与低轨星座动态`,
      },
    ],
  },
]
