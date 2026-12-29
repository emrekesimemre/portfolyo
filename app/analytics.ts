// Use only the public site token from the Cloudflare Web Analytics snippet.
export const analyticsToken =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN?.trim()
    : undefined;
