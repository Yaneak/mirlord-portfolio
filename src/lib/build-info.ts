import { SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { USER } from "@/features/portfolio/data/user"

import packageJson from "../../package.json"

/**
 * Reads the deployment environment variables (Netlify first, then Vercel),
 * which are server-side only — do not import this from a client component.
 * Set them in `.env.local` to exercise the non-development rendering.
 */

const SHORT_SHA_LENGTH = 7

export type BuildEnvironment = "production" | "preview" | "development"

export type BuildInfo = {
  commitShortSha: string | null
  /** Null while running locally, where HEAD is often unpushed. */
  commitUrl: string | null
  environment: BuildEnvironment
  /** YYYY-MM-DD, in the site owner's time zone. */
  date: string
}

const dateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: USER.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

/** Stamped by `next.config.ts` at build time. */
const BUILD_DATE = dateFormatter.format(
  process.env.BUILD_TIMESTAMP
    ? new Date(process.env.BUILD_TIMESTAMP)
    : new Date()
)

function resolveEnvironment(): BuildEnvironment {
  if (
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL_ENV === "preview"
  ) {
    return process.env.VERCEL_ENV
  }

  // Netlify sets CONTEXT to production | deploy-preview | branch-deploy.
  switch (process.env.CONTEXT) {
    case "production":
      return "production"
    case "deploy-preview":
    case "branch-deploy":
      return "preview"
    default:
      return "development"
  }
}

function resolveCommitSha(): string | undefined {
  return (
    // Inlined at build time by next.config.ts (git rev-parse, env fallback).
    process.env.BUILD_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.COMMIT_REF ||
    undefined
  )
}

export function getBuildInfo(): BuildInfo {
  const environment = resolveEnvironment()
  const commitSha = resolveCommitSha()

  return {
    commitShortSha: commitSha?.slice(0, SHORT_SHA_LENGTH) ?? null,
    commitUrl:
      commitSha && environment !== "development"
        ? `${SOURCE_CODE_GITHUB_URL}/commit/${commitSha}`
        : null,
    environment,
    date: BUILD_DATE,
  }
}

const STACK_DEPENDENCIES = [
  "next",
  "react",
  "@base-ui/react",
  "shadcn",
  "tailwindcss",
]

const declaredVersions: Record<string, string | undefined> = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
}

/** The stack in npm spec form: `["next@16.3.0", …]`. */
export function getStack(): string[] {
  return STACK_DEPENDENCIES.flatMap((dependency) => {
    // Drops the range prefix, so `^4.3.3` reads as a version.
    const version = declaredVersions[dependency]?.replace(/^[^\d]*/, "")
    return version ? [`${dependency}@${version}`] : []
  })
}
