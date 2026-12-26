import {balance,layout,dist,wrap,angle,nearItem,clamp} from './floor.mjs'
const floors=[0,1,2].map(layout)
const quota=22000
const memo=new Map()
function graph(f){
 if(f.graph)return f.graph
 // Each item can be reached from two distinct positions. This lets two
 // employees work at the same exhibit without occupying the same space.
 const nodes=f.nodes.concat(f.nodes.map((q,i)=>{
  const side=i%2?1:-1
  return {x:q.x-.72*side,z:q.z+.1*side}
 }))
 for(const b of f.blocks)for(const dx of [-1,1])for(const dz of [-1,1]){
  const x=b.x+dx*(b.w+.52),z=b.z+dz*(b.d+.52)
  if(f.free(x,z,.4))nodes.push({x,z})
 }
 const edges=nodes.map(a=>nodes.map((b,i)=>f.clear(a,b,.36,false)?i:-1).filter(i=>i>=0))
 return f.graph={nodes,edges,paths:new Map()}
}
function path(f,start,end){
 const {nodes,edges,paths}=graph(f)
 const id=start*nodes.length+end
 if(paths.has(id))return paths.get(id)
 const costs=nodes.map(()=>Infinity),prev=[],open=new Set([start]);costs[start]=0
 while(open.size){
  let u
  for(const v of open)if(u===undefined||costs[v]<costs[u])u=v
  open.delete(u)
  if(u===end)break
  for(const v of edges[u]){
   const d=costs[u]+dist(nodes[v],nodes[u])
   if(costs[v]>d){costs[v]=d;prev[v]=u;open.add(v)}
  }
 }
 const out=[]
 for(let k=end;k!=null;k=prev[k])out.unshift(nodes[k])
 out.distance=out.reduce((d,p,i)=>d+(i?dist(p,out[i-1]):0),0)
 paths.set(id,out)
 return out
}
function routes(r){
 if(memo.has(r.match))return memo.get(r.match)
 const f=floors[r.map]
 let seed=r.seed
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 // Extra NPCs walk into the scene from separate positions, never stacked
 // on top of another employee at the opening countdown.
 const arrivals=[]
 for(let z of [-6.96,6.96])for(let x=-9.3;x<=9.4;x+=2.6){
  const point={x,z}
  if(!f.free(x,z,.38)||dist(point,{x:-1.94,z:6.6})<1||f.nodes.some(n=>dist(point,n)<.82))continue
  const choices=f.nodes.map((n,j)=>({j,d:dist(n,point)})).filter(o=>f.clear(point,graph(f).nodes[o.j+f.nodes.length],.36,false)).sort((a,b)=>a.d-b.d)
  if(choices.length)arrivals.push({...point,...choices[0]})
 }
 const {nodes}=graph(f),n=f.nodes.length
 // Reserve the original player stations. A motionless player should never
 // have an NPC stop inside them. Other reservations expire after each visit.
 const occupied=new Set(r.players.filter(p=>!p.bot&&p.slot>=0).map(p=>r.spawn[p.slot]))
 const book=Array.from({length:n*2},(_,i)=>i<n?[{from:0,to:3500}]:[])
 const booked=(idx,t)=>occupied.has(idx)||book[idx].some(b=>b.from<t+5900&&b.to>t-650)
 const all=r.spawn.map((start,i)=>{
  const list=[]
  let at=start,t=0
  const entry=arrivals[i-f.nodes.length]
  let arriving=!!entry
  if(entry){
   at=entry.j+n
   const v=1.9,end=dist(entry,nodes[at])*1000/v
   list.push({x:entry.x,z:entry.z,a:angle(entry,nodes[at]),from:0,to:end,v})
   t=end
  }
  // Tutorial characters return to their original desks after each short loop.
  while(t<(r.training?95000:r.duration+6000)){
   const a=nodes[at],pause=arriving&&booked(at,t)?0:t?1700+rnd()*3600:300+rnd()*3200
   arriving=false
   const job=at%n
   if(pause)list.push({x:a.x,z:a.z,a:angle(a,f.items[job]),from:t,to:t+pause,job,v:0})
   if(pause&&t>0&&(entry||!occupied.has(start)))book[at].push({from:t,to:t+pause})
   t+=pause
   let end,points
   const offset=Math.floor(rnd()*n*2)
   // Visit all stations in a seeded order, with a bounded search even
   // when the room is completely full.
   for(let j=0;j<2*n;j++){
    const dest=(offset+j*7)%(n*2)
    if(occupied.has(dest)||f.items[dest%n].desk===f.items[job].desk)continue
    const candidate=path(f,at,dest)
    if(candidate.length<2)continue
    if(!points){end=dest;points=candidate}
    if(!booked(dest,t+candidate.distance*520)){end=dest;points=candidate;break}
   }
   for(let k=1;k<points.length;k++){
    const p=points[k-1],q=points[k],v=1.76+rnd()*.32,dt=dist(p,q)*1000/v
    list.push({x:p.x,z:p.z,a:angle(p,q),from:t,to:t+dt,v});t+=dt
   }
   at=end
  }
  if(r.training){
   const points=path(f,at,entry?entry.j+n:start).slice()
   if(entry)points.push(entry)
   for(let k=1;k<points.length;k++){
    const p=points[k-1],q=points[k],v=1.9,dt=dist(p,q)*1000/v
    list.push({x:p.x,z:p.z,a:angle(p,q),from:t,to:t+dt,v});t+=dt
   }
  }
  return list
 })
 if(memo.size>64)memo.delete(memo.keys().next().value)
 memo.set(r.match,all)
 return all
}
function npc(r,i,t){
 const list=routes(r)[i]
 if(r.training)t%=list.at(-1).to
 const m=list.find(p=>p.to>t)||list.at(-1)
 const d=Math.max(0,t-m.from)*m.v/1000
 return {x:m.x+Math.sin(m.a)*d,z:m.z-Math.cos(m.a)*d,a:m.a,v:m.v,work:!m.v,job:m.job,since:t-m.from}
}
export function init(r,now,rand){
 const f=floors[r.map]
 r.phase='play';r.match=crypto.randomUUID();r.start=now+(r.training?1700:r.demo?4800:6800)
 r.seed=rand(2147483647);r.taken=[];r.events=[];r.guesses=[];Object.assign(r,balance(r.players.length,r.kind));r.life=r.ammo;r.lastShot=-5000;r.scan=0;r.motion={};r.cut=30000;r.restock={};r.total=0;r.resolved=false
 if(r.training){r.duration=3600000;r.cut=r.duration;r.life=r.ammo=2}
 const pool=f.nodes.map((_,i)=>i)
 r.spawn=Array.from({length:pool.length},()=>pool.splice(rand(pool.length),1)[0])
 while(r.spawn.length<r.staff)r.spawn.push(rand(f.nodes.length))
 r.spawn.length=r.staff
 const ids=f.nodes.slice(0,r.spawn.length).map((_,i)=>i)
 for(const [i,p] of r.players.entries()){
  p.slot=r.kind!==1&&i===r.round?-1:ids.splice(rand(ids.length),1)[0]
  p.by='';p.segment=0;p.lastDesk=-1;p.hit=false;p.kills=0;p.errors=0;p.roundCount=0;p.reason='';p.cuff=0;p.ammo=r.ammo;p.shot=-5000;p.vote='';p.gain=0;p.count=0;p.last=0;p.work=0;p.noise=0
 }
 for(const p of r.players){
  const start=p.slot<0?{x:-1.94,z:6.6,a:.28}:npc(r,p.slot,0)
  p.pose={x:start.x,z:start.z,a:start.a,t:0,v:0}
 }
 r.guardRoute=r.practice?r.spawn.findIndex((_,i)=>!r.players.some(q=>q.slot===i)):-1
}
function pose(r,p,t){
 if(p.bot)return npc(r,p.slot===-1?(r.guardRoute??r.spawn.findIndex((_,i)=>!r.players.some(q=>q.slot===i))):p.slot,t)
 const m=r.motion[p.id]||p.pose
 return {...m,v:t-m.t>650?0:m.v,work:p.work>t}
}
function event(r,t,type,q,extra={}){
 r.events.push({type,t,x:q.x,z:q.z,...extra});r.events=r.events.slice(-8);r.dirty=true
}
function take(r,p,t,i){
 p.last=t;p.count++;p.roundCount++;r.total++
 if(r.kind===2){
  p.work=t+2600;p.lastDesk=floors[r.map].items[i].desk;r.dirty=true;return
 }
 if(r.kind===1){
  p.lastDesk=floors[r.map].items[i].desk;r.restock[i]=t+12500
  if(p.count%2===0)p.ammo=Math.min(2,p.ammo+1)
 }
 p.gain+=r.kind===1?1:floors[r.map].items[i].kind===2?3:2
 p.work=t+720;r.taken.push(i)
 event(r,t,'theft',floors[r.map].items[i],{item:i})
}
function shoot(r,shooter,t,i){
 const p=r.players.find(p=>p.slot===i&&i>=0),q=pose(r,shooter,t)
 if(p){
  p.hit=true;p.by=shooter.name;p.reason=r.kind===1?'被擊倒':'被捉';shooter.kills++
  if(r.kind!==1)shooter.gain+=3
 }else if(i>=0){
  shooter.errors++
  if(r.kind===1&&!r.training)shooter.cuff=t+30000
 }
 shooter.ammo--;shooter.shot=t
 if(r.kind!==1){r.life--;r.lastShot=t}
 r.guesses.push({slot:i,name:p?.name||'',by:shooter.id})
 event(r,t,p?'catch':i>=0?'npc':'miss',q,{name:p?.name||'',a:q.a,by:shooter.id})
}
function audit(r,t){
 const alive=r.players.filter(p=>!p.hit),lowest=Math.min(...alive.map(p=>p.roundCount))
 const low=alive.filter(p=>p.roundCount===lowest)
 // No random eliminations when the lowest active thieves tie.
 if(alive.length>1&&(lowest===0||low.length===1)){
  for(const p of low){p.hit=true;p.segment=p.roundCount;p.reason=lowest?'低分出局':'冇偷出局'}
  event(r,t,'cut',{x:0,z:0},{n:low.length,names:low.map(p=>p.name)})
 }else event(r,t,'tie',{x:0,z:0})
 for(const p of alive)p.roundCount=0
 r.cut+=30000
}
export function update(r,now){
 const t=now-r.start,duration=r.duration
 if(t<0)return
 const guard=r.players.find(p=>p.slot<0),g=guard&&pose(r,guard,t),f=floors[r.map]
 if(r.kind===1){
  const before=r.taken.length
  r.taken=r.taken.filter(i=>r.restock[i]>t)
  if(before!==r.taken.length)r.dirty=true
  while(t>=r.cut&&r.cut<duration&&r.players.filter(p=>!p.hit).length>1)audit(r,r.cut)
 }
 if(t<duration)for(const p of r.players){
  if(p.slot<0||p.hit)continue
  const q=pose(r,p,t)
  if(r.training)continue
  if(p.bot&&t>5500&&q.job!=null&&q.since>=1200&&t-p.last>6200&&!r.taken.includes(q.job)&&f.items[q.job].desk!==p.lastDesk)take(r,p,t,q.job)
  if(t-p.last>=quota&&t-p.noise>=8500){
   p.noise=t;event(r,t,'whistle',q)
  }
  if(guard?.bot&&t>r.scan&&f.clear(g,q)){
   const d=dist(g,q),seen=Math.abs(wrap(angle(g,q)-g.a))<.88
   if((p.noise>0&&t-p.noise<1700&&d<5)||(p.count&&t-p.last<1050&&d<7&&seen)){
    shoot(r,guard,t,p.slot);r.scan=t+4500
   }
  }
  if(r.kind===1&&p.bot&&p.ammo&&t>r.scan&&p.cuff<=t&&t>13000){
   const victim=r.players.find(o=>{
    if(o===p||o.hit||!(o.cuff>t||o.noise&&t-o.noise<1600))return false
    const dest=pose(r,o,t)
    return dist(q,dest)<4&&f.clear(q,dest)&&Math.abs(wrap(angle(q,dest)-q.a))<1
   })
   if(victim){shoot(r,p,t,victim.slot);r.scan=t+6800}
  }
 }
 const alive=r.players.filter(p=>p.slot>=0&&!p.hit),all=!alive.length
 const done=r.training&&r.players[0].count>=2&&r.guesses.length>0
 if(done||t>=duration||all||(r.kind===1?(alive.length===1&&alive[0].count>0):(r.life<=0||r.taken.length>=f.items.length))){
  for(const p of r.players){
   if(r.kind!==1&&p.slot>=0&&!p.hit&&p.count)p.gain+=r.kind===2?5:2
   if(p.slot<0&&all)p.gain+=3
   p.score+=p.gain
  }
  r.reason=r.training&&!done?'練習時間到':done?'訓練完成':r.kind===1?(t>=duration?'時間到':all?'全員出局':'剩低一位神偷'):all?'全數落網':r.life<=0?(r.kind===2?'獵人用晒子彈':'保安用晒子彈'):t>=duration?'時間到':'全場被偷清光'
  r.phase='result';r.round++;r.dirty=true;r.voteEnd=now+11000
 }
}
export function position(r,p,a,t){
 const m=a.pose,f=floors[r.map]
 if(!m||!p||p.hit||p.bot||![m.x,m.z,m.a,m.v].every(Number.isFinite)||!f.free(m.x,m.z,.30))return
 const old=pose(r,p,t),lim=(p.slot<0?3.4:2.15)*Math.max(0,t-old.t)/1000+.44
 const pt={x:m.x,z:m.z,a:wrap(m.a),t,v:clamp(m.v,0,3.4)}
 if(dist(old,pt)>lim||!f.clear(old,pt,.12,false))return
 r.motion[p.id]=pt
 return pt
}
export function act(r,p,a,now,check){
 const t=now-r.start
 if(p?.hit)return
 check(t>=0&&p&&!p.hit,'等倒數完結先')
 const f=floors[r.map]
 position(r,p,a,t)
 const q=pose(r,p,t)
 if(a.op==='sync')return
 if(a.op==='fire'&&(p.slot<0||r.kind===1)){
  check(!r.training||p.count>=2,'先轉枱偷兩件，再練習射擊')
  check(p.cuff<=t,'上銬中，暫時唔可以射擊')
  check(p.ammo>0,'冇子彈，偷夠兩件補一發')
  check(t-p.shot>820,'裝彈中')
  const i=a.slot
  let good=false
  if(Number.isInteger(i)&&i>=0&&i!==p.slot&&i<r.spawn.length&&!r.guesses.some(g=>g.slot===i)){
   const person=r.players.find(j=>j.slot===i)
   const target=person?pose(r,person,t):npc(r,i,t)
   const d=dist(q,target)
   good=!person?.hit&&Math.abs(wrap(angle(q,target)-q.a))<Math.min(1.45,.115+1.3/Math.max(.2,d))&&f.clear(q,target)
  }
  shoot(r,p,t,good?i:-2);return
 }
 check(p.slot>=0)
 if(a.op==='work'){p.work=t+3200;return}
 check(a.op==='take')
 const i=nearItem(f,q,r.taken)
 if(r.kind)check(f.items[i]?.desk!==p.lastDesk,r.kind===2?'去另一個工位扮工':'去另一張枱再偷')
 check(i!==-1&&a.item===i,'靠近物品，再對準佢')
 check(!p.count||t-p.last>1800,'收好件貨先')
 take(r,p,t,i)
}
export function snapshot(r,out,me,now){
 const elapsed=now-r.start,t=Math.max(0,elapsed)
 const guard=r.players.find(p=>p.slot===-1)
 const people=r.spawn.map((_,i)=>{
  const p=r.players.find(p=>p.slot===i)
  const q=p?pose(r,p,t):npc(r,i,t)
  return {x:q.x,z:q.z,a:q.a,v:q.v,work:q.work,cuff:p?.cuff||0,hit:i===r.guardRoute||!!p?.hit||r.guesses.some(g=>g.slot===i),...(out.host&&p?{name:p.name,face:p.face}:{})}
 })
 Object.assign(out,{elapsed,duration:r.duration,people,guard:guard?pose(r,guard,t):null,cut:r.cut,total:r.total,taken:r.taken,life:r.kind===1?me?.ammo:r.life,lastShot:r.kind===1?me?.shot:r.lastShot,guesses:r.guesses,events:r.events.filter(e=>e.t>t-4000),remaining:r.players.filter(p=>p.slot>=0&&!p.hit).length})
 if(me)out.private={lastDesk:me.lastDesk,cuff:me.cuff,roundCount:me.roundCount,count:me.count,noiseAt:Math.max(me.last+quota,me.noise+8500),pose:pose(r,me,t)}
}
