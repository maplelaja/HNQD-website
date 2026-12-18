const productionHosts = new Set(["vietnamlawyers.ai", "www.vietnamlawyers.ai", "hnqd-vietnam-law-firm.hnqd.workers.dev"]);

export function canonicalRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  if (productionHosts.has(url.hostname) && (url.protocol !== "https:" || url.hostname !== "vietnamlawyers.ai")) {
    url.protocol = "https:";
    url.hostname = "vietnamlawyers.ai";
    url.port = "";
    return new Response(null, { status: 308, headers: { Location: url.href } });
  }
}

export function secureResponse(response: Response, request: Request): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  // Only the verified site host, without committing unverified subdomains to HTTPS.
  const url = new URL(request.url);
  if (url.protocol === "https:" && productionHosts.has(url.hostname)) {
    headers.set("Strict-Transport-Security", "max-age=86400");
  }
  if (headers.get("content-type")?.includes("text/html") && !headers.has("Content-Security-Policy")) {
    headers.set("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'");
    // Observe a broader source policy before enforcing it on streamed React scripts.
    headers.set("Content-Security-Policy-Report-Only", "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://a7s.ai https://www.pvuv.ai; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://cloudflareinsights.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://a7s.ai https://in.pvuv.ai; object-src 'none'; base-uri 'self'; frame-ancestors 'self'");
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
