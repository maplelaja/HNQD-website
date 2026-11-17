type SiteLanguage = "zh" | "vi";
const preferenceCookie = "site_language";

function isDocumentRequest(request: Request): boolean {
  const accept = request.headers.get("Accept") || "";
  return (request.method === "GET" || request.method === "HEAD")
    && !request.headers.has("RSC")
    && !request.headers.has("Next-Router-Prefetch")
    && !/prefetch/i.test(`${request.headers.get("Purpose") || ""} ${request.headers.get("Sec-Purpose") || ""}`)
    && (!accept || accept.includes("text/html") || accept === "*/*");
}

function preferredLanguage(request: Request): SiteLanguage {
  const saved = (request.headers.get("Cookie") || "").split(";")
    .map(part => part.trim()).find(part => part.startsWith(`${preferenceCookie}=`))?.split("=")[1];
  if (saved === "zh" || saved === "vi") return saved;

  // Keep wire order for equally weighted preferences. Ignore malformed weights.
  const languages = (request.headers.get("Accept-Language") || "").slice(0, 4096).split(",").slice(0, 40)
    .map((entry, order) => {
      const match = entry.trim().match(/^(zh|vi)(?:-[a-z0-9]{1,8})*\s*(?:;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?$/i);
      return match ? { language: match[1].toLowerCase() as SiteLanguage, weight: Number(match[2] ?? 1), order } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null && entry.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.order - b.order);
  return languages[0]?.language || "zh";
}

function explicitLanguage(request: Request): SiteLanguage | null {
  const url = new URL(request.url);
  if (!isDocumentRequest(request) || /\.[^/]+$/.test(url.pathname) || url.pathname.startsWith("/_")) return null;
  const language = url.searchParams.get("lang");
  return language === "zh" || language === "vi" ? language : null;
}

export function languageRedirect(request: Request): Response | null {
  if (!isDocumentRequest(request)) return null;
  const url = new URL(request.url);
  // Only page URLs participate; static files and RSC payloads are never redirected.
  if (/\.[^/]+$/.test(url.pathname) || url.pathname.startsWith("/_")) return null;
  // Keep the explicit URL usable when cookies or JavaScript are disabled.
  if (explicitLanguage(request)) return null;
  // A deep link is an explicit language choice. Only the entry homepage negotiates.
  if (url.pathname === "/" && preferredLanguage(request) === "vi") {
    url.pathname = "/vi";
    return languageResponse(new Response(null, { status: 302, headers: { Location: url.href } }), request);
  }
  return null;
}

export function languageResponse(response: Response, request: Request): Response {
  const url = new URL(request.url);
  if (url.pathname !== "/" && !url.searchParams.has("lang")) return response;
  const headers = new Headers(response.headers);
  const explicit = explicitLanguage(request);
  if (explicit && response.status === 200 && headers.get("Content-Type")?.includes("text/html")) {
    const secure = url.protocol === "https:" ? "; Secure" : "";
    headers.append("Set-Cookie", `${preferenceCookie}=${explicit}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`);
  }
  const vary = (headers.get("Vary") || "").split(",").map(value => value.trim()).filter(Boolean);
  if (!vary.includes("*")) {
    for (const name of ["Accept-Language", "Cookie"]) {
      if (!vary.some(value => value.toLowerCase() === name.toLowerCase())) vary.push(name);
    }
    headers.set("Vary", vary.join(", "));
  }
  headers.set("Cache-Control", "private, no-store");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
