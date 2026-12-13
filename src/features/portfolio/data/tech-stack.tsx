import {
  Bot,
  ClipboardList,
  Code,
  Cpu,
  FileText,
  LayoutGrid,
  PenTool,
  Radio,
  Satellite,
  Table,
  Target,
  Workflow,
} from "lucide-react"

import type { TechStack } from "../types/tech-stack"

export const TECH_STACK: TechStack[] = [
  // Grouped by category, in the order the section should read:
  // 01 编程语言 · 02 常用工具 · 03 专业仿真 · 04 工程方法 · 05 人工智能
  {
    key: "c",
    title: "C",
    href: "https://en.cppreference.com/w/c",
    icon: <Cpu />,
    categories: ["编程语言"],
  },
  {
    key: "python",
    title: "Python",
    href: "https://www.python.org",
    icon: <Code />,
    categories: ["编程语言"],
  },
  {
    key: "office",
    title: "Office",
    href: "https://www.microsoft.com/microsoft-365",
    icon: <LayoutGrid />,
    categories: ["常用工具"],
  },
  {
    key: "visio",
    title: "Visio",
    href: "https://www.microsoft.com/microsoft-365/visio",
    icon: <PenTool />,
    categories: ["常用工具"],
  },
  {
    key: "stk",
    title: "STK",
    href: "https://www.agi.com",
    icon: <Satellite />,
    categories: ["专业仿真"],
  },
  {
    key: "link-budget",
    title: "SatLinkBudget",
    href: "https://github.com/Yaneak/SatLinkBudget",
    icon: <Radio />,
    categories: ["专业仿真"],
  },
  {
    key: "pm",
    title: "项目管理",
    href: "#",
    icon: <ClipboardList />,
    categories: ["工程方法"],
  },
  {
    key: "requirements",
    title: "需求分析",
    href: "#",
    icon: <Target />,
    categories: ["工程方法"],
  },
  {
    key: "proposal",
    title: "技术方案 / 标书",
    href: "#",
    icon: <FileText />,
    categories: ["工程方法"],
  },
  {
    key: "bom",
    title: "BOM",
    href: "#",
    icon: <Table />,
    categories: ["工程方法"],
  },
  {
    key: "hermes",
    title: "Hermes",
    href: "https://github.com/NousResearch",
    icon: <Bot />,
    categories: ["人工智能"],
  },
  {
    key: "scripting",
    title: "脚本自动化",
    href: "#",
    icon: <Workflow />,
    categories: ["人工智能"],
  },
]
