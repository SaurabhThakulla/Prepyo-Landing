/**
 * Vercel Routing Middleware: visitors from India who open the home page are
 * sent to the India home page (/in/, UPSC CDS and NCC), and every page is told the
 * visitor's country in the `prepyo-country` cookie, so "built for students in Nepal"
 * can name their own (fillCountry in src/layouts/Layout.astro).
 *
 * - The visitor's own choice wins: the footer's Nepal / India links set the
 *   `prepyo-region` cookie, and "np" keeps them on "/".
 * - Search engines and link previews are never redirected, so both pages stay
 *   crawlable; the hreflang links tell search engines which country gets which.
 * - 307, not 301: "/" has not moved, it is only a different page per country.
 *
 * Vercel sets `x-vercel-ip-country` from the IP. Locally (astro dev) this file
 * does not run, and on GitHub Pages neither: "/" then simply stays "/".
 */

// Every page, but not the files under them (anything with a dot) or Astro's and Vercel's own.
export const config = { matcher: ['/', '/((?!_astro|_vercel|.*\\.).*)'] };

const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|whatsapp|telegram|google-|googleother|chatgpt|claude|perplexity|meta-external/i;

/** Where "/" should send this request: "/in/" or null to stay. */
export function regionTarget(request) {
  const cookie = request.headers.get('cookie') ?? '';
  const choice = /(?:^|;\s*)prepyo-region=(np|in)(?:;|$)/.exec(cookie)?.[1];
  if (choice) return choice === 'in' ? '/in/' : null;
  if (BOTS.test(request.headers.get('user-agent') ?? '')) return null;
  return request.headers.get('x-vercel-ip-country') === 'IN' ? '/in/' : null;
}

/** The cookie naming the visitor's country, or null when it is unknown, unchanged or for a crawler. */
export function countryCookie(request) {
  const country = request.headers.get('x-vercel-ip-country') ?? '';
  if (!/^[A-Z]{2}$/.test(country) || BOTS.test(request.headers.get('user-agent') ?? '')) return null;
  const known = /(?:^|;\s*)prepyo-country=([A-Z]{2})(?:;|$)/.exec(request.headers.get('cookie') ?? '')?.[1];
  return known === country ? null : `prepyo-country=${country}; Path=/; Max-Age=2592000; SameSite=Lax; Secure`;
}

export default function middleware(request) {
  const url = new URL(request.url);
  const target = url.pathname === '/' ? regionTarget(request) : null;
  if (!target) {
    const cookie = countryCookie(request);
    // `x-middleware-next` sends the request on to the static page, as returning nothing does.
    return cookie ? new Response(null, { headers: { 'x-middleware-next': '1', 'Set-Cookie': cookie } }) : undefined;
  }
  return new Response(null, {
    status: 307,
    // Keeps ?utm_… and the like; never cached, since it depends on who asks.
    headers: { Location: target + url.search, 'Cache-Control': 'private, no-store' },
  });
}
