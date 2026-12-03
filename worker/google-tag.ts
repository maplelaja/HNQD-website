// The destination and consent settings are managed in Google's container UI.
// Loading a container alone does not prove GA4 events were collected.
export const GOOGLE_TAG_ID = 'GTM-K68X9HM3';
export const googleTagHead = `<script id="hnqd-google-tag" async fetchpriority="low" src="https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}"></script><script id="hnqd-google-tag-init">window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());</script>`;

export async function withGoogleTag(response: Response, request: Request): Promise<Response> {
  const path = new URL(request.url).pathname;
  if (path === '/vi/editor' || path.startsWith('/vi/editor/') || path === '/editor' || path.startsWith('/editor/') || response.status !== 200 || !response.headers.get('content-type')?.includes('text/html')) return response;
  const headers = new Headers(response.headers);
  headers.delete('Content-Length');
  headers.delete('ETag');
  const source = new Response(response.body, {status: response.status, headers});
  // Stream in production; the fallback supports the existing Node SSR tests.
  if (typeof HTMLRewriter !== 'undefined') return new HTMLRewriter().on('head', {element(element) {element.prepend(googleTagHead, {html:true});}}).transform(source);
  return new Response((await source.text()).replace(/<head(?:\s[^>]*)?>/i, head => head + googleTagHead), {status: response.status, headers});
}
