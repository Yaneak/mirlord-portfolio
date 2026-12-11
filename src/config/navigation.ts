import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { TEMPLATES_ENABLED } from "@/config/features"

type SiteNavItem = NavItem<Route> & {
  shortcut: string
}

// Only the home page is linked for now. Extra sections (blog, now, bookmarks)
// stay hidden until there is real content for them.
const PAGES: SiteNavItem[] = []

const TEMPLATE_NAV: SiteNavItem = {
  title: "Templates",
  href: "/templates",
  shortcut: "GT",
}

export const MAIN_NAV: SiteNavItem[] = TEMPLATES_ENABLED
  ? [...PAGES, TEMPLATE_NAV]
  : PAGES

export const MOBILE_NAV: SiteNavItem[] = [
  { title: "Home", href: "/", shortcut: "GH" },
  ...MAIN_NAV,
]
