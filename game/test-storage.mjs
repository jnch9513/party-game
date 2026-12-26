// Exercise the published route and SQL on a clean SQLite database without a network.
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {stripTypeScriptTypes} from 'node:module'
import {readFileSync} from 'node:fs'
import {play} from './engine.mjs'
import {layout,nearItem,wrap} from './floor.mjs'
const sqlite=new DatabaseSync(':memory:')
sqlite.exec(readFileSync('drizzle/0000_cooing_phil_sheldon.sql','utf8'))
const DB={prepare(sql){
 const stmt=sqlite.prepare(sql)
 return {bind(...args){
  return {async first(){return stmt.get(...args)},async run(){return {meta:stmt.run(...args)}}}
 }}
}}
let now=Date.now()
const route=stripTypeScriptTypes(readFileSync('worker/game-api.ts','utf8').replace(/^import .*$/gm,'').replace('export async function','async function'))
const post=new Function('play','Date',route+'\nreturn POST')((db,p)=>play(db,p,now),{now:()=>now})
const send=(data,type='application/json')=>post(new Request('https://example.invalid/api/game',{method:'POST',body:data,headers:{'content-type':type}}),DB)
assert.equal((await send('{')).status,400)
assert.equal((await send('{}','text/plain')).status,415)
assert.equal((await send('x'.repeat(5001))).status,413)
async function call(op,s={},d={}){
 const response=await send(JSON.stringify({op,code:s.code,token:s.token,match:s.match,...d}))
 const out=await response.json()
 assert.equal(response.status,200)
 assert(!out.error,out.error)
 return out
}
for(const map of [0,1,2]){
 const h=await call('create',{},{map,kind:1,cap:12})
 const players=await Promise.all(Array.from({length:12},(_,i)=>call('join',h,{device:'player'+i,name:'賊'+i})))
 const host=await call('start',h)
 assert.equal(host.players.length,12)
 now+=7250
 const seats=await Promise.all(players.map(p=>call('watch',p)))
 const f=layout(map)
 const moves=seats.map((p,i)=>{
  const pose={...p.private.pose}
  f.move(pose,.15,0)
  pose.a+=.076
  return pose
 })
 await Promise.all(seats.map((s,i)=>i%2?call('sync',s,{pose:moves[i]}):call('take',s,{pose:moves[i],item:nearItem(f,moves[i],[])})))
 const after=await call('watch',host)
 assert.equal(after.taken.length,6)
 for(const [i,p] of players.entries()){
  const restored=await call('watch',p)
  assert.equal(restored.private.pose.x,moves[i].x)
  assert(Math.abs(wrap(restored.private.pose.a-moves[i].a))<1e-6)
  assert.equal(restored.private.count,i%2?0:1)
 }
 now+=30000
 const audit=await Promise.all(seats.map(p=>call('watch',p)))
 assert(audit.every(p=>p.remaining===6&&p.cut===60000))
 now+=30000
 const report=await call('watch',host)
 assert.equal(report.phase,'result')
 await Promise.all(seats.map((s,i)=>call('vote',s,{choice:i<7?'again':'back'})))
 now+=12000
 const start=await call('watch',host)
 assert(start.phase==='play'&&start.match!==host.match)
 const raw=JSON.parse(sqlite.prepare('select data from rooms where code=?').get(host.code).data)
 assert.deepEqual(raw.motion,{})
 await call('end',start)
 now+=21600001
}
sqlite.close()
console.log('PASS live route code on local SQLite, 3 full rooms, concurrent updates, reconnection, audit, voting, new round, malformed input')
