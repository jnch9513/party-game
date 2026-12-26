import {play} from './engine.mjs'
import {balance,angle,layout,nearItem,dist} from './floor.mjs'
import assert from 'node:assert/strict'
const rooms=new Map()
const store={async load(k){return structuredClone(rooms.get(k))},async save(k,room,rev){
 if((rooms.get(k)?.rev||0)!==rev)return false
 rooms.set(k,{room,rev:rev+1});return true}}
let time=1000
const call=(op,s={},d={})=>play(store,{op,code:s.code,token:s.token,match:s.match,...d},time)
const ok=async(...a)=>{let s=await call(...a);assert(!s.error,s.error);return s}
const watch=s=>ok('watch',s)
const mine=s=>s.players.find(p=>p.id===s.me)
const take=s=>{const pos=s.private.pose;return ok('take',s,{pose:pos,item:nearItem(layout(s.map),pos,s.taken)})}
async function room(kind,cap,map=0){
 const h=await ok('create',{},{cap,kind,map})
 const players=await Promise.all(Array.from({length:cap},(_,i)=>ok('join',h,{name:'test'+i,device:'d'+i,face:i*7})))
 assert((await call('join',h,{device:'d21',name:'extra'})).error)
 assert((await call('start',players[0])).error)
 assert.equal(mine(await ok('edit',players[1],{face:95,name:'小虎'})).name,'小虎')
 const m=await ok('start',h)
 assert.equal(m.phase,'play');assert.equal(m.people.length,balance(cap,kind).staff)
 assert(m.players.every(p=>p.slot==null))
 const hostNames=m.people.filter(q=>q.name).map(q=>q.name).sort()
 assert.equal(hostNames.length,kind===1?cap:cap-1)
 time+=7200
 const seats=await Promise.all(players.map(watch))
 assert(seats.every(s=>s.people.every(q=>q.name===undefined)))
 assert.equal(new Set(seats.map(p=>mine(p).slot)).size,cap)
 assert.equal(new Set(seats.filter(s=>!mine(s).detective).map(s=>s.private.pose.x+","+s.private.pose.z)).size,kind===1?cap:cap-1)
 return [m,...seats]
}
for(let map=0;map<3;map++){
 const [h,a,b,c,d]=await room(1,4,map)
 assert.equal(a.guard,null);assert.equal(a.life,1)
 const f=layout(map)
 const shots=[a,b,c,d].map(p=>mine(p).slot)
 const npc=a.people.findIndex((q,i)=>!shots.includes(i)&&f.clear(a.private.pose,q)&&dist(a.private.pose,q)>.2)
 assert(npc>=0)
 const face={...a.private.pose,a:angle(a.private.pose,a.people[npc])}
 const jailed=await ok('fire',a,{pose:face,slot:npc})
 assert.equal(jailed.life,0);assert.equal(jailed.private.cuff-jailed.elapsed,30000)
 assert.equal((await watch(b)).people[mine(a).slot].cuff,jailed.private.cuff)
 assert((await call('fire',a,{slot:-1})).error)
 const stolen=await take(a)
 assert.equal(stolen.private.count,1);assert.equal((await watch(a)).private.count,1)
 assert((await call('take',b,{item:stolen.taken[0]})).error)
 await take(b)
 time+=29700
 const next=await watch(h)
 assert.equal(next.remaining,2);assert.equal(next.phase,'play')
 assert.equal((await watch(c)).players.find(p=>p.id===c.me).reason,'冇偷出局')
 time+=33000
 const report=await watch(h)
 assert.equal(report.phase,'result')
 assert.deepEqual(report.players.map(p=>p.score).sort(),[0,0,1,1])
 assert.equal(report.players.find(p=>p.id===a.me).errors,1)
 for(const p of [a,b,c])await ok('vote',p,{choice:'again'})
 time+=12000
 const again=await watch(h)
 assert.equal(again.phase,'play');assert.notEqual(again.match,h.match)
 assert((await call('fire',a,{slot:-2})).error)
 const lobby=await ok('lobby',again)
 const change=await ok('kind',lobby,{kind:2})
 assert.equal(change.kind,2)
 const moved=await ok('create',{},{transfer:change.transfer})
 assert.equal(moved.kind,2)
 assert((await call('join',moved,{name:'小虎',device:'abc',pin:'x'})).error)
 assert.equal(mine(await ok('join',moved,{name:'小虎',device:'abc',pin:b.pin})).face,95)
 const kick=await ok('kick',change,{id:b.me})
 assert.equal(kick.players.length,3);assert((await call('watch',b)).error)
}
for(const kind of [0,2]){
 for(const cap of [2,4,8,12]){
  const [h,guard,x]=await room(kind,cap)
  const ammo=cap-1+(cap<=5?2:3)
  assert.equal(guard.life,ammo);assert(mine(guard).detective)
  assert((await call('fire',x,{slot:0})).error)
  assert.equal((await take(x)).private.count,1)
  for(let i=0;i<ammo;i++){time+=980;await ok('fire',guard,{slot:-2})}
  const result=await watch(h);assert.equal(result.phase,'result')
  for(const p of [guard,x])await ok('vote',p,{choice:'back'})
  time+=12000;assert.equal((await watch(h)).phase,'lobby')
 }
}
for(const kind of [0,1,2])for(const map of [0,1,2])for(const practice of kind===1?[false]:[true,false]){
 let s=await ok('demo',{},{kind,map,practice})
 for(let t=0;t<132&&s.phase==='play';t++){
  time+=1000;s=await watch(s)
  if(s.people)assert(s.people.every(q=>Number.isFinite(q.x)&&Number.isFinite(q.z)))
 }
 assert.equal(s.phase,'result')
}
console.log('PASS 3 maps, 3 modes, 2–12 seats, permissions, private slots, steal, NPC penalty, elimination, scores, voting, reconnect, transfer, kick, 15 solo rounds')
