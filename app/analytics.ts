// Public Web Analytics site identifier, visible in the browser.
const siteToken = "dffba8c242ee4fb68caef7d32fb637b7";

export const analyticsToken =
  process.env.NODE_ENV === "production"
    ? (process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN ?? siteToken).trim()
    : undefined;
