import assert from 'node:assert/strict'
import {layout,dist,nearItem,angle} from './floor.mjs'
import {driver,track,verdict} from './motion.mjs'
import {play} from './engine.mjs'
import {init,snapshot} from './sim.mjs'
import {readFileSync} from 'node:fs'

const f=layout(0), runs=[]
for(const hz of [30,60,90,120]){
 const d=driver(),body={x:0,z:6.96,a:0,pitch:0,v:0}
 for(let i=0;i<hz*3;i++){
  const old={...body}
  if(i===hz)d.acknowledge({x:0,z:6.96},{x:0,z:6.96})
  d.step(body,f,1/hz,1,0,1.98)
  assert(body.x>=old.x&&body.x-old.x<=2/hz)
 }
 runs.push(body.x)
 const last=body.x
 for(let i=0;i<hz;i++)d.step(body,f,1/hz,.01,-.04,2)
 assert(body.x-last<.08&&body.v===0)
 const before={...body}
 d.acknowledge({...body,x:body.x-1.8},body)
 d.step(body,f,1/hz,0,0,2)
 assert(dist(body,before)<=3.81/hz)
}
assert(Math.max(...runs)-Math.min(...runs)<.04)
const remote={}
for(let frame=0;frame<360;frame++){
 const ts=frame*1000/60,at=Math.floor(ts/250)*250
 const prev=remote.x||0
 track(remote,{x:at*.002,z:0,a:0,v:2},1/60,at,(ts-at)/1000)
 assert.equal(remote.z,0)
 assert(remote.x>=prev&&remote.x-prev<=5/60+.0001)
}
for(const reason of ['冇偷出局','低分出局','被捉','被擊倒']){
 const [head,desc]=verdict({kind:1},{reason,count:3,segment:1,by:'小明'})
 assert(head.length>2&&desc.length>=10&&!desc.includes('undefined'))
}
for(let i=0;i<120;i++){
 const r={map:i%3,kind:(i/3|0)%3,players:Array.from({length:2+(i%11)},(_,id)=>({id,score:0})),round:0}
 init(r,0,n=>Math.floor(Math.random()*n))
 const slots=r.players.filter(p=>p.slot>=0)
 assert(slots.every(p=>p.slot<r.spawn.length))
 assert.equal(new Set(slots.map(p=>r.spawn[p.slot])).size,slots.length)
}
const games=new Map()
const store={async load(k){return structuredClone(games.get(k))},async save(k,room,rev){
 if((games.get(k)?.rev||0)!==rev)return false
 games.set(k,{room,rev:rev+1});return true
},async motion(k,id,m,rev){const row=games.get(k);if(row.rev!==rev)return false;row.room.motion[id]=m;return true}}
let time=1000,requests=0
const call=async(op,s={},d={})=>{
 const out=await play(store,{op,code:s.code,token:s.token,match:s.match,...d},time)
 requests++
 assert(!out.error,out.error)
 return out
}
for(let kind=0;kind<3;kind++){
 const h=await call('create',{},{cap:12,kind,map:kind})
 const seats=await Promise.all(Array.from({length:12},(_,i)=>call('join',h,{device:'m'+i,name:'p'+i})))
 const host=await call('start',h)
 assert.equal(new Set(host.people.map(p=>p.x+','+p.z)).size,host.people.length)
 time+=6900
 let playing=await Promise.all(seats.map(s=>call('watch',s)))
 const board=layout(kind)
 for(let i=1;i<=80;i++){
  time+=125
  playing=await Promise.all(playing.map((s,j)=>{
   const pose={...s.private.pose}
   pose.a+=.036;pose.v=1.95
   board.move(pose,.23*Math.sin(pose.a),-.23*Math.cos(pose.a))
   return call('sync',s,{pose})
  }))
  const frame=await call('watch',host)
  for(const guest of playing){
   const self=guest.players.find(p=>p.id===guest.me)
   assert(dist(guest.private.pose,self.detective?frame.guard:frame.people[self.slot])<.0001)
  }
 }
 time+=130000
 const report=await call('watch',host)
 assert.equal(report.phase,'result')
}
console.log('PASS 30/60/90/120Hz prediction, lateral motion with 250ms updates, verdicts, 120 layouts and',requests,'simulated requests across 3 full rooms')
const source=readFileSync('public/party.js','utf8')
new Function(source)
const render=new Function('devicePixelRatio','ResizeObserver',source.slice(0,source.indexOf('function software(canvas)'))+';return {viewport,interior,prize,staff}')
const scene=render(1,class{observe(){} disconnect(){}})
for(let i=0;i<3;i++)for(const tv of [true,false]){
 const f=layout(i)
 const canvas={clientWidth:480,clientHeight:270,getContext:k=>k==='webgl'?null:{createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(im){const colors=new Set(new Uint32Array(im.data.buffer));assert(colors.size>60)}}}
 const v=scene.viewport(canvas);v.build(b=>scene.interior(b,f,tv))
 for(let k=0;k<4;k++){
  v.start({x:0,z:6.4,a:.03*k,pitch:.12,zoom:1,bob:0},tv)
  f.items.forEach(q=>scene.prize(v.box,q,i,k*100))
  f.nodes.forEach((q,j)=>scene.staff(v.box,{...q,v:1,a:3},k*100,i,j,j===0))
  v.end()
 }
 v.destroy()
}
console.log('PASS actual bundled renderer, CPU fallback, all maps, TV and first person')
// Drive the same offline practice implementation shipped in the client.
const storage=new Map(),fakeStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
const practice=()=>new Function('sessionStorage','Date',source.slice(0,source.indexOf('// Shared low-poly meshes'))+';return offlinePractice')(fakeStorage,class{static now(){return time}})
for(let map=0;map<3;map++){
 const floor=layout(map)
 let local=practice(),s=await local.send({op:'demo',kind:1,map,training:true})
 const act=async(op,data={})=>{
  const next=await local.send({op,code:s.code,token:s.token,match:s.match,...data})
  assert(!next.error,next.error);s=next
 }
 time+=2000
 const initial=s.private.pose,first=nearItem(floor,initial,[])
 await act('take',{pose:initial,item:first})
 assert.equal(s.private.count,1)
 local.pause(true);time+=32000;local.pause(false)
 await act('watch');assert.equal(s.elapsed,300)
 local.pause(true);time+=15000;local=practice()
 assert(local.owns(s));await act('watch')
 assert.equal(s.elapsed,300);assert.equal(s.private.count,1)
 const todo=[{...initial,prev:null}],visited=new Set()
 let found
 for(const node of todo){
  const key=[node.x.toFixed(2),node.z.toFixed(2)].join(',')
  if(visited.has(key))continue
  visited.add(key)
  const item=floor.items.findIndex((q,i)=>q.desk!==s.private.lastDesk&&nearItem(floor,{...node,a:angle(node,q)},s.taken)===i)
  if(item!==-1){found={node,item};break}
  for(const [dx,dz] of [[.32,0],[-.32,0],[0,.32],[0,-.32]]){
   const next={x:node.x+dx,z:node.z+dz,a:0,v:1.9,prev:node}
   if(floor.free(next.x,next.z)&&floor.clear(node,next,.14,false))todo.push(next)
  }
 }
 assert(found)
 const route=[]
 for(let q=found.node;q.prev;q=q.prev)route.unshift(q)
 for(const {x,z,a,v} of route){
  time+=170
  await act('sync',{pose:{x,z,a,v}})
  assert(dist({x,z},s.private.pose)<.01)
 }
 time+=2000
 await act('take',{item:found.item,pose:{...s.private.pose,v:0,a:angle(found.node,floor.items[found.item])}})
 assert.equal(s.private.count,2)
 await act('fire',{slot:-2})
 assert.equal(s.phase,'result');assert.equal(s.reason,'訓練完成')
}
console.log('PASS three tutorials from start to finish, pause, reload, travel, stealing, firing and debrief')

// 12 stationary players with 15 roving staff, sampled every 200 ms.
let seed=27
const rnd=n=>Math.floor(n*(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
for(let map=0;map<3;map++){
 const f=layout(map)
 let count=0,maxJump=0,invalid=0,blocked=0,clumped=0
 for(let k=0;k<5;k++){
  const r={map,kind:1,players:Array.from({length:12},(_,id)=>({id,score:0})),round:0}
  init(r,0,rnd)
  let last=null
  for(let dt=0;dt<120000;dt+=200){
   let s={}
   snapshot(r,s,null,r.start+dt)
   for(const [i,p] of s.people.entries()){
    if(last)maxJump=Math.max(maxJump,dist(p,last.people[i]))
    if(!f.free(p.x,p.z,.30))invalid++
    if(!dt&&r.players.some(pp=>pp.slot===i)&&nearItem(f,p,[])===-1)blocked++
    if(s.people.some((q,j)=>j!==i&&!p.v&&!q.v&&dist(p,q)<.1))clumped++
    count++
   }
   last=s
  }
 }
 assert.deepEqual([invalid,blocked,clumped],[0,0,0])
 assert(maxJump<=.417)
 console.log('PASS map',map,count,'samples, clear paths and separate stationary employees')
}
