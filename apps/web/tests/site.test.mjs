import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pages } from '../src/content.mjs';
import { spawn } from 'node:child_process';
const dist=resolve(import.meta.dirname,'../dist');
test('all routes and local links are generated; no credential collection',async()=>{for(const route of Object.keys(pages)){const html=await readFile(resolve(dist,`.${route}`,'index.html'),'utf8');assert.match(html,/<main id="main">/);assert.match(html,/<h1>/);assert.doesNotMatch(html,/<(?:input|form|script|iframe)\b/i);for(const [,href] of html.matchAll(/href="(\/[^"#]*)"/g)){await access(resolve(dist,`.${href}`,href.endsWith('/')?'index.html':''));}}});
test('server routes, headers, method restrictions, missing routes',async()=>{const port=18762;const server=spawn(process.execPath,['src/serve.mjs'],{env:{...process.env,PORT:String(port)},cwd:resolve(import.meta.dirname,'..'),stdio:['ignore','pipe','pipe']});try{await new Promise((ok,bad)=>{server.once('error',bad);server.once('exit',code=>bad(new Error(`Server exited ${code}`)));server.stdout.once('data',ok);});for(const route of Object.keys(pages)){const res=await fetch(`http://127.0.0.1:${port}${route}`);assert.equal(res.status,200);assert.match(res.headers.get('content-security-policy'),/form-action 'none'/);assert.match(res.headers.get('permissions-policy'),/camera=\(\)/);}assert.equal((await fetch(`http://127.0.0.1:${port}/missing`)).status,404);assert.equal((await fetch(`http://127.0.0.1:${port}/`,{method:'POST'})).status,405);}finally{server.kill();}});

test('homepage communicates the purpose, privacy, and development status', async () => {
  const html = await readFile(resolve(dist, 'index.html'), 'utf8');
  assert.match(html, /<h1>Keep personal passwords out of corporate device logins\.<\/h1>/);
  assert.match(html, /Passwords never leave either device/);
  assert.match(html, /No network connection between devices/);
  assert.match(html, /Noverlap code<\/a> is 100% open source/);
  assert.match(html, /&lt;1%<\/strong><span>PCOP target/);
  assert.match(html, /Research target, not a measured result/);
  assert.match(html, /30-day free trial\. Cancel anytime\./);
  assert.match(html, /Planned managed-service offering/);
  assert.match(html, /Founder walkthrough — recording pending/);
  assert.match(html, /href="\/demo\/"/);
  for (const resource of ['/research/', '/security/', '/enterprise/', '/how-it-works/']) {
    assert.ok(html.includes(`href="${resource}"`), `Missing resource: ${resource}`);
  }
});
