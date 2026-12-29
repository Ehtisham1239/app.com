import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { NextRequest } from 'next/server.js';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('../', import.meta.url));
const result = await build({
  entryPoints: [root + 'src/proxy.js'], bundle: true, write: false, format: 'esm', platform: 'node',
  plugins: [{ name: 'isolated-auth', setup(builder) {
    builder.onResolve({ filter: /^next\/server$/ }, () => ({ path: pathToFileURL(require.resolve('next/server')).href, external: true }));
    builder.onResolve({ filter: /^@supabase\/ssr$|^@\/lib\/config$/ }, args => ({ path: args.path, namespace: 'auth-fixture' }));
    builder.onLoad({ filter: /.*/, namespace: 'auth-fixture' }, args => ({ contents: args.path === '@/lib/config'
      ? 'export const SUPABASE_URL="https://college.supabase.co", SUPABASE_KEY="public-test-placeholder", SUPABASE_CONFIGURED=true'
      : 'export function createServerClient(url,key,{cookies}) { return {auth:{async getUser(){ cookies.setAll([{name:"test-session",value:"refreshed",options:{httpOnly:true,sameSite:"lax",path:"/"}}]); return {data:{user:globalThis.__OQC_PROXY_TEST_USER || null}} }}} }' }));
    builder.onResolve({ filter: /^@\/lib\/(?:staff-csp|old-addresses)$/ }, args => ({ path: root + 'src/' + args.path.slice(2) + '.js' }));
  } }],
});
const { proxy } = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].text).toString('base64'));

test('staff responses have fresh strict nonces and never become public-cacheable', async () => {
  globalThis.__OQC_PROXY_TEST_USER = null;
  const a = await proxy(new NextRequest('https://college.test/admin/login'));
  const b = await proxy(new NextRequest('https://college.test/admin/login'));
  assert.equal(a.status, 200);
  assert.match(a.headers.get('content-security-policy'), /'nonce-[A-Za-z0-9+/]{22}=='/);
  assert.notEqual(a.headers.get('content-security-policy'), b.headers.get('content-security-policy'));
  assert.equal(a.headers.get('x-frame-options'), 'DENY');
  assert.match(a.headers.get('cache-control'), /private.*no-store/);
});

test('signed-out protection and signed-in redirects retain refreshed cookies', async () => {
  globalThis.__OQC_PROXY_TEST_USER = null;
  const denied = await proxy(new NextRequest('https://college.test/admin/reports'));
  assert.equal(denied.status, 307);
  assert.equal(new URL(denied.headers.get('location')).pathname, '/admin/login');
  assert.equal(denied.cookies.get('test-session').value, 'refreshed');
  globalThis.__OQC_PROXY_TEST_USER = { id: 'fixture-user' };
  const signedIn = await proxy(new NextRequest('https://college.test/admin/login'));
  assert.equal(new URL(signedIn.headers.get('location')).pathname, '/admin');
  assert.equal(signedIn.cookies.get('test-session').value, 'refreshed');
  delete globalThis.__OQC_PROXY_TEST_USER;
});

test('duplicate blog filters return a noindex 404 before rewrites normalize them', async () => {
  for (const query of ['page=1&page=2']) {
    const denied = await proxy(new NextRequest('https://college.test/blog?' + query));
    assert.equal(denied.status, 404);
    assert.equal(denied.headers.get('x-robots-tag'), 'noindex');
    assert.equal(denied.cookies.get('test-session'), undefined);
  }
  const valid = await proxy(new NextRequest('https://college.test/blog?page=2'));
  assert.equal(valid.status, 200);
  assert.equal(valid.headers.get('x-middleware-next'), '1');
});

test('the removed blog category filter 301s to the plain blog index', async () => {
  for (const query of ['category=Hifz', 'category=Parents&category=Hifz', 'page=2&category=Hifz']) {
    const moved = await proxy(new NextRequest('https://college.test/blog?' + query));
    assert.equal(moved.status, 301, query);
    assert.equal(new URL(moved.headers.get('location')).pathname + new URL(moved.headers.get('location')).search, '/blog', query);
  }
});

test("an address with the old plugin's query (?jkit-ajax-request) goes to the page itself, keeping the rest of the query", async () => {
  for (const [from, to] of [['/?jkit-ajax-request=jkit_elements', '/'], ['/blog?jkit-ajax-request=x&page=2', '/blog?page=2'], ['/pricing?utm_source=a&jkit-ajax-request=x&jkit-ajax-request=y', '/pricing?utm_source=a']]) {
    const answer = await proxy(new NextRequest('https://college.test' + from));
    assert.equal(answer.status, 308, from);
    assert.equal(answer.headers.get('location'), 'https://college.test' + to, from);
  }
  const home = await proxy(new NextRequest('https://college.test/blog?page=2'));
  assert.equal(home.status, 200);
});

test('the bare domain goes to the final www page in one stop, with HSTS', async () => {
  const ask = (path, host = 'onlinequrancollege.com') => proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }));
  for (const [path, page] of [
    ['/', '/'], ['/courses/', '/courses'], ['/blog/quran-stop-signs', '/blog/quran-stop-signs'], ['/sitemap.xml', '/sitemap.xml'], ['/robots.txt', '/robots.txt'],
    ['/book-now/', '/free-trial'], ['/online-quran-classes-london/', '/locations/united-kingdom/london'], ['/our-blogs/?utm_source=old', '/blog?utm_source=old'], ['/?jkit-ajax-request=jkit_elements', '/'],
  ]) {
    const answer = await ask(path);
    assert.equal(answer.status, 308, path);
    assert.equal(answer.headers.get('location'), `https://www.onlinequrancollege.com${page}`, path);
    assert.equal(answer.headers.get('strict-transport-security'), 'max-age=63072000', path);
  }
  // www and look-alike hosts are never redirected here, or every page would loop.
  for (const host of ['www.onlinequrancollege.com', 'onlinequrancollege.com.example.org']) assert.notEqual((await ask('/blog?page=2', host)).status, 308, host);
});
