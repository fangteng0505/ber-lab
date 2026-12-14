import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const scripts=Array.from(html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
const core={};
vm.runInNewContext(scripts[0],core);
function near(a,b,tolerance=1e-9) {
  assert.ok(Math.abs(a-b)<=tolerance, a+' differs from '+b);
}
test('single-file app parses and requires no external scripts',()=>{
  assert.equal(scripts.length,2);
  new vm.Script(scripts.join('\n'));
  assert.doesNotMatch(html,/<script[^>]*src=|<link[^>]*stylesheet/i);
});

const {theory,sweep,upper95} = core;
test('BPSK analytical reference points',()=>{
  near(theory(2,0,'awgn'),0.0786496035,1e-8);
  near(theory(2,10,'awgn'),3.8721082e-6,1e-11);
  near(theory(2,0,'rayleigh'),0.1464466094,1e-9);
});
test('orthogonal and antipodal energy offset',()=>{
  for (const ch of ['awgn','rayleigh']) near(theory(1,10*Math.log10(2),ch),theory(2,0,ch));
});
test('zero observed errors use an exact one-sided bound',()=>near((1-upper95(50000))**50000,0.05));
test('seeded trials are repeatable and validate parameters',()=>{
  assert.deepEqual(sweep('awgn',500,0),sweep('awgn',500,0));
  assert.throws(()=>sweep('awgn',1,-1));
  assert.throws(()=>sweep('unknown',1,0));
});
test('all simulated points lie within six standard deviations plus one count',()=>{
  const n=30000;
  for (const ch of ['awgn','rayleigh']) for (const r of sweep(ch,n,42)) {
    const p=r.theory;
    assert.ok(Math.abs(r.errors-n*p) < 6*Math.sqrt(n*p*(1-p))+1);
  }
});
