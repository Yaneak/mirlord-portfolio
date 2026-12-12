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
        title: "项目经理 / 地面总体 / 测控总体",
        employmentPeriod: {
          start: "07.2024",
          end: "05.2026",
        },
        employmentType: "全职",
        isExpanded: true,
        skills: ["项目管理", "测控总体", "地面总体", "需求分析", "售前方案"],
        description: `- 主导 3 个星座测控数传地面站重点项目全周期管理，统筹资源协调 5 个跨部门团队（20+ 人），按期交付验收。
- 负责 3 个卫星测控项目全流程完整实施：需求对接、设备对接、方案设计、飞控演练至执行复盘并有效闭环管理。
- 主导 5 个测控地面站系统需求分析与方案设计：技术规格、地面系统设计、BOM、测试方案、问题定位及总结。
- 深度参与 15 个重点项目售前技术支持，负责技术方案论证与标书撰写，支撑市场拓展并成功实现多个项目中标。
- 牵头大口径高频段测控天线等前沿性技术方案，完成技术论证与方案编制，并持续追踪商业航天与低轨星座动态。`,
      },
    ],
  },
]
