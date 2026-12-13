/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { canonicalRedirect, secureResponse } from "./security";
import { languageRedirect, languageResponse } from "./language";
import { editorRoutes, appendNewsSitemap, type EditorEnv } from "./editor";
import { withGoogleTag } from "./google-tag";
import { reportCrawler } from "./a7s";

interface Env extends EditorEnv {
  A7S_SECRET_KEY?: string;
  ASSETS: Fetcher;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const router = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const redirect = canonicalRedirect(request);
    if (redirect) return secureResponse(redirect, request);
    const editorial = await editorRoutes(request, env);
    if (editorial) return secureResponse(await withGoogleTag(editorial, request), request);
    const localeRedirect = languageRedirect(request);
    if (localeRedirect) return secureResponse(localeRedirect, request);

    // Apply canonical redirects and security headers to assets as well as pages.
    // ASSETS still serves the files; never cache HTML and RSC under the same key.
    if ((request.method === "GET" || request.method === "HEAD") && /\.(?:css|js|json|map|svg|webp|png|jpe?g|ico|txt|woff2?)$/i.test(url.pathname)) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status !== 404) {
        const response = secureResponse(asset, request);
        if (url.pathname.startsWith("/images/optimized/")) response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
        return response;
      }
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      const response = await handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
      return secureResponse(response, request);
    }

    // Always derive locale from the URL, never from a caller-supplied header.
    const localeHeaders = new Headers(request.headers);
    localeHeaders.set("x-site-language", /^\/vi(?:\/|\.rsc$|$)/.test(url.pathname) ? "vi" : "zh-CN");
    let response = await handler.fetch(new Request(request, { headers: localeHeaders }), env, ctx);
    if (url.pathname === '/sitemap.xml') response = await appendNewsSitemap(response, env);
    return secureResponse(await withGoogleTag(languageResponse(response, request), request), request);
  },
};

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const response = await router.fetch(request, env, ctx);
    if (env.A7S_SECRET_KEY) reportCrawler(request, response, env.A7S_SECRET_KEY, ctx);
    return response;
  },
};

export default worker;
