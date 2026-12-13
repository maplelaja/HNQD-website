// A7s Cloudflare Worker template, restricted to public documents on the canonical host.
const AUTOMATED = /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const crawlerFiles = new Set(['/robots.txt', '/sitemap.xml', '/llms.txt']);

export function reportCrawler(request: Request, response: Response, key: string, ctx: Pick<ExecutionContext, 'waitUntil'>) {
  // Only trust the edge-supplied address on Cloudflare requests.
  if (!request.cf || response.status !== 200 || !['GET', 'HEAD'].includes(request.method)) return;
  const ip = request.headers.get('cf-connecting-ip');
  const ua = request.headers.get('user-agent') ?? '';
  if (!ip || !AUTOMATED.test(ua)) return;
  const {origin, pathname} = new URL(request.url);
  if (origin !== 'https://vietnamlawyers.ai' || ASSET.test(pathname) || /^\/(?:vi\/)?editor(?:\/|$)/i.test(pathname)) return;
  if (!crawlerFiles.has(pathname) && !response.headers.get('content-type')?.includes('text/html')) return;
  if (request.headers.has('RSC') || request.headers.has('Next-Router-Prefetch') ||
      /prefetch/i.test([request.headers.get('purpose'), request.headers.get('sec-purpose')].join(' '))) return;

  // Drop all query values, fragments and referrers. Group dynamic routes by collection.
  const path = pathname
    .replace(/^\/insights\/[^/]+\/[^/]+\/?$/, '/insights/:series/:slug')
    .replace(/^\/(news|services|resources|insights|vi\/(?:tin-tuc|dich-vu|cam-nang-trung-quoc|thi-thuc-lao-dong-trung-quoc))\/[^/]+\/?$/, '/$1/:slug');
  const event = {t: Math.floor(Date.now() / 1000), u: origin + path, ua, ip, r: '', st: response.status};
  ctx.waitUntil(fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: {Authorization: 'Bearer ' + key, 'Content-Type': 'application/json'},
    body: JSON.stringify({events: [event]}),
    signal: AbortSignal.timeout(5000),
  }).catch(() => {}));
}
