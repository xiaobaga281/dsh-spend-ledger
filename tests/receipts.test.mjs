/** Public route + isolated synthetic persistence; never opens a real DSH profile. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { apply } from '../index.js';

const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'spend-receipts-test-'));
const t = new Date(2026, 5, 17, 12).getTime(), day = '2026-06-17';
const usage = n => ({ inputTokens: n, outputTokens: 0 });
const chunk = n => ({ type: 'chunk', chunk: { type: 'usage', usage: usage(n) } });
const message = (seq, id, n, extra={}) => ({
  type:'assistant/message', seq, time:t+seq, data:{turn:1, step:seq, usage:usage(n), message:{id,source:{model:'model-a'}}, ...extra}
});
const streamed = (seq, type, step, ns, extra={}) => ({
  type, seq, time:t+seq, data:{turn:1, step, stream: ns.map(chunk), ...extra}
});
const session = (id, events, parent, cut=0) => ({ id, events, parent, cut });
let checks = 0;
function eq(a,b,msg) { assert.deepEqual(a,b,msg); checks++; }
const pair = out => [out.totals.total, out.totals.calls];
let active;
async function mount(name, rows, retain=true) {
  active?.close();
  const dir = path.join(temp,name);
  let dispose, handler;
  const ctx = {
    inject(_services, f){ f(this); },
    effect(f){ dispose=f(); },
    webServer:{register(spec){handler=spec.handler;return ()=>{};}},
    sessionPersistence:{
      async list(){return rows.map(s=>({header:{id:s.id,createdAt:t,isSeeded:!!s.parent,parentSession:s.parent},revision:1}));},
      async open(id,mode){assert.equal(mode,'read');const row=rows.find(s=>s.id===id);return {inheritedEventCount:row.cut,async read(){return {events:row.events};},async close(){}};}
    },
  };
  const config={ledgerPath:path.join(dir,'book.json'),foldCachePath:path.join(dir,'fold.json'),retainDeleted:retain};
  apply(ctx,config);
  active={close:dispose};
  let result;
  await handler({method:'GET',url:'/token-spend/summary?refresh=1'},{
    writeHead(status){assert.equal(status,200);},end(body){result=JSON.parse(body);}
  });
  return result;
}
try {
  const p=message(0,'shared-sensitive-id',100), c=message(1,'c',50);
  const parent=session('parent',[p]), child=session('child',[p,c],'parent',1);
  let out=await mount('fork',[child,parent]);
  eq(pair(out),[150,2],'two distinct receipts across copies');
  eq(out.duplicates,1,'one copied receipt spotted');
  out=await mount('fork',[child]);
  eq(pair(out),[150,2],'parent deletion / restart preserves total');
  eq(out.retainedDeleted,{sessions:1,total:100},'retained original owner');
  eq(out.sessions.map(x=>[x.id,x.total]),[['child',50]],'child only owns its own call');
  eq(pair(await mount('fork',[child])),[150,2],'repeated scans idempotent');
  eq(pair(await mount('fork',[])),[150,2],'all deleted retains all receipts');
  eq(pair(await mount('fork',[child],false)),[150,2],'live-only mode includes reachable copies');
  eq((await mount('fork',[],false)).totals.total,0,'live only never auto-reports old counts');
  const bookText=await fs.readFile(path.join(temp,'fork','book.json'),'utf8');
  eq(bookText.includes('shared-sensitive-id'),false,'no raw message ID archived');
  const a=streamed(0,'assistant/attempt',1,[25,30]), b=streamed(1,'assistant/message',2,[80]);
  out=await mount('attempt',[session('p',[a,b])]);
  eq(pair(out),[110,2],'attempt/message, distinct steps, final stream usage only');
  eq(pair(await mount('replace',[session('p',[a,streamed(1,'assistant/message',1,[80])])])),[80,1],'same step replaces previous sample');
  const retry={type:'llm/retry-started',seq:1,time:t+1,data:{turn:1,step:1}};
  eq(pair(await mount('retry',[session('p',[a,retry,streamed(2,'assistant/message',1,[80])])])),[110,2],'retry boundary counts its own call');
  const otherRetry={...retry,data:{turn:0,step:0}};
  eq(pair(await mount('other-retry',[session('p',[a,otherRetry,streamed(2,'assistant/message',1,[80])])])),[80,1],'unrelated retry does not close slot');
  const noUsage=streamed(1,'assistant/attempt',2,[],{usage:usage(500)});
  eq(pair(await mount('none',[session('p',[noUsage])])),[0,0],'attempt top-level is not an rc.4 usage receipt');
  const exact=message(1,'exact',0,{usage:{inputTokens:10,outputTokens:20,cacheReadTokens:30,cacheWriteTokens:40,reasoningTokens:11,totalTokens:123},stream:[chunk(900)]});
  out=await mount('preferred',[session('p',[exact])]);
  eq([out.totals.total,out.totals.reasoning,out.totals.cacheRead,out.totals.cacheWrite],[123,11,30,40],'provider total and direct message usage win, reasoning not added a second time');
  delete exact.data.usage.totalTokens;
  eq(pair(await mount('fallback',[session('p',[exact])])),[100,1],'four buckets when no provider total');
  eq(pair(await mount('idless',[session('p',[a]),session('q',[a])])),[60,2],'independent identical anonymous attempts not conflated');
  const mark={type:'session/end-seed',seq:1,time:t+1,data:{inherited:true}};
  const own=streamed(2,'assistant/attempt',2,[10]);
  const anon=session('p',[a]), anonChild=session('q',[a,mark,own],'p',1);
  eq(pair(await mount('idless-fork',[anon,anonChild])),[40,2],'rc.4 inherited cut deduplicates anonymous attempt');
  eq(pair(await mount('idless-fork',[anonChild])),[40,2],'original missing does not add an inherited anonymous attempt');
  // v1 never knew event IDs. Keep its opaque legacy sum; upgrade only known
  // new receipts (stream-only, or dated after the saved aggregate).
  const oldCounts={input:100,output:0,cacheRead:0,cacheWrite:0,reasoning:0,total:100,calls:1};
  const oldDays={[day]:{sessions:{parent:{counters:oldCounts,models:{'model-a':oldCounts}}}}};
  await fs.mkdir(path.join(temp,'legacy'));
  await fs.writeFile(path.join(temp,'legacy','book.json'),JSON.stringify({version:1,updatedAt:t,days:oldDays}));
  const s3=streamed(2,'assistant/attempt',2,[30]); s3.time=t-5;
  out=await mount('legacy',[session('child',[p,c,s3],'parent',1)]);
  eq(pair(out),[180,3],'legacy parent retained once; provable post-cutoff message and unsupported attempt added');
  eq(out.legacyHistory,{days:1,through:t},'legacy provenance exposed');
  eq(JSON.parse(await fs.readFile(path.join(temp,'legacy','book.json'),'utf8')).legacy.days,oldDays,'opaque original aggregates preserved');
  eq(pair(await mount('legacy',[session('child',[p,c,s3],'parent',1)])),[180,3],'migration durable and idempotent');
  eq(out.days.find(d=>d.date===day).legacySummary,true,'only an actual v1 day is marked');
  eq((await mount('fork',[child])).days[0].legacySummary,undefined,'new-only day has no warning');
  eq((await mount('legacy',[session('child',[p,c,s3],'parent',1)],false)).days[0].legacySummary,undefined,'retention disabled does not mix in v1');
  await fs.mkdir(path.join(temp,'legacy-suffix'));
  await fs.writeFile(path.join(temp,'legacy-suffix','book.json'),JSON.stringify({version:1,updatedAt:t+10,days:oldDays}));
  const late=message(1,'late-direct',20);
  out=await mount('legacy-suffix',[session('parent',[p,late])]);
  eq(pair(out),[120,2],'source-proven suffix landed before the late v1 file write');
  eq(pair(await mount('legacy-suffix',[])),[120,2],'recovered suffix survives deletion');
  await fs.mkdir(path.join(temp,'legacy-mismatch'));
  await fs.writeFile(path.join(temp,'legacy-mismatch','book.json'),JSON.stringify({version:1,updatedAt:t+10,days:oldDays}));
  eq(pair(await mount('legacy-mismatch',[session('parent',[message(0,'a-different-event',99),late])])),[100,1],
    'unproven legacy aggregate is neither invented nor replaced from an unrelated equal-count prefix');
  await fs.mkdir(path.join(temp,'legacy-cross-owner'));
  const small={...oldCounts,input:20,total:20};
  const bothDays={[day]:{sessions:{X:{counters:small,models:{'model-a':small}},Y:oldDays[day].sessions.parent}}};
  await fs.writeFile(path.join(temp,'legacy-cross-owner','book.json'),JSON.stringify({version:1,updatedAt:t+100,days:bothDays}));
  const bx=message(0,'legacy-shared-b',20), by=message(1,'legacy-shared-b',20);
  const xy=[session('X',[bx]),session('Y',[p,by])];
  eq(pair(await mount('legacy-cross-owner',xy)),[120,2],'v1 already counted shared B for X, never add B to Y');
  eq(pair(await mount('legacy-cross-owner',xy.slice(1))),[120,2],'v1 X aggregate still protects against duplicate after X is deleted');
  eq(pair(await mount('legacy-cross-owner',[session('Z',[by])])),[120,2],'an imported ID outside known v1 owners is not evidence of new usage');
  const oldTZ2=process.env.TZ;
  try {
    process.env.TZ='UTC';
    const moment=Date.parse('2026-06-17T18:00:00Z');
    const east={...p,time:moment};
    await fs.mkdir(path.join(temp,'legacy-zone'));
    await fs.writeFile(path.join(temp,'legacy-zone','book.json'),JSON.stringify({version:1,updatedAt:moment+10,days:oldDays}));
    process.env.TZ='Asia/Shanghai';
    out=await mount('legacy-zone',[session('parent',[east])]);
    eq(pair(out),[100,1],'same v1 receipt after zone change does not become a new call');
    eq(out.days.map(d=>d.date),[day],'v1 keeps its original calendar day');
  } finally {
    if (oldTZ2===undefined) delete process.env.TZ; else process.env.TZ=oldTZ2;
  }
  await fs.mkdir(path.join(temp,'unknown'));
  const future='{"version":999,"days":{}}';
  await fs.writeFile(path.join(temp,'unknown','book.json'),future);
  eq((await mount('unknown',[])).ok,false,'unsupported ledger refuses destructive overwrite');
  eq(await fs.readFile(path.join(temp,'unknown','book.json'),'utf8'),future,'future ledger untouched');
  // Exercise local calendar days (including the 23-hour DST day) via the public route.
  const realNow=Date.now, oldTZ=process.env.TZ;
  try {
    process.env.TZ='America/New_York';
    const at=(d,h=12)=>new Date(2026,2,d,h,30).getTime();
    Date.now=()=>at(9,0);
    const atMessage=(seq,id,n,time)=>({...message(seq,id,n),time});
    out=await mount('dst',[session('p',[atMessage(0,'mar-7',20,at(7)),atMessage(1,'mar-8',50,at(8))])]);
    eq([out.today.date,out.today.previous],['2026-03-09',50],'yesterday means March 8 after spring DST, not March 7');
    Date.now=()=>new Date(2026,11,18,12).getTime();
    const month=(m,d)=>new Date(2026,m-1,d,12).getTime();
    const old = [1,2,3].map((d,i)=>atMessage(i,'sep'+d,1000*(i+1),month(9,d)));
    out=await mount('budget-history',[session('p',old)]);
    eq(out.budget.tokens,0,'no active day in previous 14 local calendar days');
    out=await mount('budget-edges',[session('p',[...old,atMessage(3,'day-14',400,month(12,4)),
      atMessage(4,'day-15',9000,month(12,3)),atMessage(5,'future',9000,month(12,20))])]);
    eq(out.budget.tokens,500,'14-day left boundary included, future and day 15 excluded');
  } finally {
    Date.now=realNow;
    if (oldTZ===undefined) delete process.env.TZ; else process.env.TZ=oldTZ;
  }
  console.log('receipts.test: '+checks+' checks passed');
} finally {
  active?.close();
  await fs.rm(temp,{recursive:true,force:true});
}
