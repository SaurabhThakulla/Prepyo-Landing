// Self-check for middleware.js (the India redirect): node scripts/check-middleware.mjs
import assert from 'node:assert/strict';

const { default: middleware, regionTarget, countryCookie, config } = await import(new URL('../middleware.js', import.meta.url).href);
const req = (headers = {}, path = '/') => new Request('https://www.prepyo.online' + path, { headers });
const chrome = 'Mozilla/5.0 (Windows NT 10.0) Chrome/130 Safari/537.36';

const page = new RegExp(`^${config.matcher[1]}$`);
for (const path of ['/in/', '/jlpt-preparation/', '/blog/pte-79-integrated-tasks/']) assert.match(path, page);
for (const path of ['/_astro/a.css', '/images/sketch-jp.webp', '/robots.txt', '/_vercel/insights/view']) assert.doesNotMatch(path, page);
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': chrome })), '/in/');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'NP', 'user-agent': chrome })), null);
assert.equal(regionTarget(req({ 'user-agent': chrome })), null, 'no country header (local) stays');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' })), null, 'crawlers stay');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': 'Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)' })), null, 'Search Console stays');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': 'Mozilla/5.0 (compatible; Claude-User/1.0)' })), null, 'AI fetchers stay');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': chrome, cookie: 'a=1; prepyo-region=np' })), null, 'chose Nepal');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'NP', 'user-agent': chrome, cookie: 'prepyo-region=in' })), '/in/', 'chose India');
assert.equal(regionTarget(req({ 'x-vercel-ip-country': 'IN', 'user-agent': chrome, cookie: 'xprepyo-region=np' })), '/in/', 'other cookie names ignored');

const res = middleware(req({ 'x-vercel-ip-country': 'IN', 'user-agent': chrome }, '/?utm_source=ig'));
assert.equal(res.status, 307);
assert.equal(res.headers.get('location'), '/in/?utm_source=ig');
assert.equal(res.headers.get('cache-control'), 'private, no-store');
assert.equal(middleware(req({ 'user-agent': chrome })), undefined, 'no country: straight to the page');

const visit = middleware(req({ 'x-vercel-ip-country': 'AU', 'user-agent': chrome }, '/jlpt-preparation/'));
assert.equal(visit.headers.get('x-middleware-next'), '1');
assert.match(visit.headers.get('set-cookie'), /^prepyo-country=AU; Path=\/;/);
assert.equal(middleware(req({ 'x-vercel-ip-country': 'IN', 'user-agent': chrome }, '/jlpt-preparation/')).status, 200, 'India is only redirected from "/"');
assert.equal(countryCookie(req({ 'x-vercel-ip-country': 'AU', 'user-agent': chrome, cookie: 'prepyo-country=AU' })), null, 'already known');
assert.match(countryCookie(req({ 'x-vercel-ip-country': 'NP', 'user-agent': chrome, cookie: 'prepyo-country=AU' })), /=NP;/, 'follows a move');
assert.equal(countryCookie(req({ 'x-vercel-ip-country': 'US', 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' })), null, 'crawlers read Nepal');
console.log('middleware checks passed');
