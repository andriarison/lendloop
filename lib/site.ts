const LOCAL_URL = "http://localhost:3000"

function getSiteUrl() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : LOCAL_URL)
  return new URL(url).origin
}

export const SITE_URL = getSiteUrl()
export const SITE_NAME = "LendLoop"
export const SITE_TITLE = "LendLoop | Borrow and lend tools with neighbors"
export const SITE_DESCRIPTION =
  "Borrow a drill for the afternoon, or lend yours between projects. LendLoop is a shared tool shed that keeps the dates, the answers and the returns."
export const BRAND_COLOR = "#00786f"
