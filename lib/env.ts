import "server-only"
import { z } from "zod"

/**
 * Typed environment gateway — parse-don't-validate at the boundary.
 *
 * Every server `process.env` read should flow through `env` so we get
 * autocomplete + a single fail-fast point instead of cryptic runtime errors
 * deep inside a service. `server-only` keeps it out of client bundles.
 *
 * The AI Gateway is not listed: the AI SDK reads its own auth
 * (`VERCEL_OIDC_TOKEN` on Vercel / after `vercel env pull`, or
 * `AI_GATEWAY_API_KEY`), and the assistant degrades to an error message
 * rather than taking every page down when it's missing.
 */

const schema = z.object({
  SPOTIFY_CLIENT_ID: z.string().min(1),
  SPOTIFY_CLIENT_SECRET: z.string().min(1),
  SPOTIFY_REFRESH_TOKEN: z.string().min(1),
  WAKATIME_API_KEY: z.string().min(1),
  GITHUB_READ_USER_TOKEN: z.string().min(1),
  SITE_URL: z.url().default("https://premgautam.com"),
})

const parsed = schema.safeParse({
  SPOTIFY_CLIENT_ID: process.env.SPOTIFY_CLIENT_ID,
  SPOTIFY_CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET,
  SPOTIFY_REFRESH_TOKEN: process.env.SPOTIFY_REFRESH_TOKEN,
  WAKATIME_API_KEY: process.env.WAKATIME_API_KEY,
  GITHUB_READ_USER_TOKEN: process.env.GITHUB_READ_USER_TOKEN,
  SITE_URL: process.env.SITE_URL,
})

if (!parsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    z.flattenError(parsed.error).fieldErrors
  )
  throw new Error(
    "Invalid environment variables — check the keys above against .env.example."
  )
}

export const env = parsed.data
