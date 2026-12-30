import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {rules} from '../assets/report-data.mjs';
import {shareReport} from '../bin/share.mjs';
import handler, {receive} from '../api/reports.mjs';

const sweep = readFileSync(new URL('../bin/sweep.mjs', import.meta.url),'utf8');
for (const [,key,name] of sweep.matchAll(/^  (\w+): \{ label: "([^"]+)"/gm)) {
  assert.equal(rules[key]?.[0],name);
}
const report = {axes:{quadratic:1},industry:'B2B SaaS',stack:'JavaScript',verify:'벤치마크',metric:'duration',unit:'ms',before:20,after:10,consent:true};
const saved = new Map();
const server = createServer((req,res)=>receive(req,res,(k,v)=>!saved.has(k) && saved.set(k,v)));
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try {
  const send = async (patch,method='POST') => (await fetch('http://127.0.0.1:'+server.address().port,{
    method,headers:{'Content-Type':'application/json'},body:JSON.stringify({...report,...patch})
  })).status;
  for (const patch of [{consent:false},{file:'src/private.ts'},{axes:{other:1}},{axes:{quadratic:-1}},
    {axes:{}},{verify:'없음'},{industry:'internal'},{after:null}]) assert.equal(await send(patch),400);
  assert.equal(saved.size,0);
  assert.equal(await send({}),201);
  assert.equal(await send({}),204);
  assert.equal(saved.size,1);
  assert.deepEqual(JSON.parse([...saved.values()][0]),report);
  const rich = shareReport(['--share=quadratic:1','--industry=saas','--stack=js','--verify=benchmark','--metric=duration:20:10:ms']);
  const {reportId,...details} = rich;
  assert.deepEqual(details,report);
  assert.equal(await send(rich),201);
  for (const flag of ['--stack=company','--industry=unknown','--metric=duration:5:1:ms',
    '--verify=unknown','--industry=saas --industry=commerce','--verify=test --metric=memory:10:1:s',
    '--verify=production --metric=errors:101:20:%','--verify=benchmark --metric=queries:1.5:1:count']) {
    assert.throws(()=>shareReport(['--share=quadratic:1',...flag.split(' ')]));
  }
  const args = ['--share=emptyCatch:1,quadratic:2'];
  const a = shareReport(args);
  const post = async data => (await fetch('http://127.0.0.1:'+server.address().port,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
  })).status;
  assert.equal(await post(a),201);
  assert.equal(await post(shareReport([...args,'--id='+a.reportId])),204);
  assert.equal(await post({...a,industry:'커머스'}),204);
  assert.equal(saved.size,3);
  assert.equal(await post(shareReport(args)),201);
  assert.equal(saved.size,4);
  assert.equal(await post({...a,file:'internal.ts'}),400);
  for (const v of ['unknown:1','quadratic:0','quadratic:1,quadratic:2','quadratic:1.2','emptyCatch:1/secret']) {
    assert.throws(()=>shareReport(['--share='+v]));
  }
} finally {server.close();}

// Exercise the deployed handler without using live credentials or storing test data.
const originalFetch = globalThis.fetch;
const request = {method:'POST',headers:{'content-type':'application/json'},body:report};
const status = async () => {
  const res = {end() {}};
  await handler(request,res);
  return res.statusCode;
};
try {
  delete process.env.KV_REST_API_URL;
  assert.equal(await status(),503);
  process.env.KV_REST_API_URL = 'https://storage.invalid';
  process.env.KV_REST_API_TOKEN = 'local-test';
  let stored;
  globalThis.fetch = async (url,init) => {
    assert.equal(url,'https://storage.invalid');
    const [op,key,value,...options] = JSON.parse(init.body);
    assert.equal(op,'SET');
    assert.match(key,/^fixearly:pending:[a-f0-9]{64}$/);
    assert.deepEqual(options,['EX',2592000,'NX']);
    assert.deepEqual(JSON.parse(value),report);
    const result = stored ? null : 'OK';
    stored = key;
    return Response.json({result});
  };
  assert.equal(await status(),201);
  assert.equal(await status(),204);
  globalThis.fetch = async () => Response.json({error:'unavailable'});
  assert.equal(await status(),503);
} finally {
  globalThis.fetch = originalFetch;
}
