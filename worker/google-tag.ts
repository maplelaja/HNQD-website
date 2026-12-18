// The destination and consent settings are managed in Google's container UI.
// Loading a container alone does not prove GA4 events were collected.
export const GOOGLE_TAG_ID = 'GTM-K68X9HM3';
export const googleTagHead = `<script id="hnqd-google-tag" async fetchpriority="low" src="https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}"></script><script id="hnqd-google-tag-init">window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());</script>`;

// App Router pages and published D1 news share this head. A7s handles history changes itself.
const a7sHead = '<script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>'
  + '<script defer data-site="s_4xqxo0b2" data-scroll-depth data-outbound-links data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>';

const pvuvHead = '<script defer src="https://www.pvuv.ai/f.js" data-site="GB4QpEHs" data-api="https://in.pvuv.ai"></script>';

export async function withGoogleTag(response: Response, request: Request): Promise<Response> {
  const {pathname: path, origin} = new URL(request.url);
  if (path === '/vi/editor' || path.startsWith('/vi/editor/') || path === '/editor' || path.startsWith('/editor/') || response.status !== 200 || !response.headers.get('content-type')?.includes('text/html')) return response;
  const tags = origin === 'https://vietnamlawyers.ai' ? googleTagHead + pvuvHead + a7sHead : googleTagHead;
  const headers = new Headers(response.headers);
  headers.delete('Content-Length');
  headers.delete('ETag');
  const source = new Response(response.body, {status: response.status, headers});
  // Stream in production; the fallback supports the existing Node SSR tests.
  if (typeof HTMLRewriter !== 'undefined') return new HTMLRewriter().on('head', {element(element) {element.prepend(tags, {html:true});}}).transform(source);
  return new Response((await source.text()).replace(/<head(?:\s[^>]*)?>/i, head => head + tags), {status: response.status, headers});
}
