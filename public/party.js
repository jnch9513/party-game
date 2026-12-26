// Shared metres, floor plans and collision rules. +Z is south on the broadcast.
const plans=[
 {name:'辦公室',loot:['機密文件','手提電腦','金色硬碟'],spots:[[-6.7,-3.5],[-2.3,-2.4],[2.3,-3.5],[6.7,-2.4],[-6.7,2.4],[-2.3,3.5],[2.3,2.4],[6.7,3.5]],width:2.75,depth:1.46},
 {name:'茶餐廳',loot:['利是封','收銀機','金菠蘿包'],spots:[[-7.6,-3.6],[-2.7,-4.1],[2.7,-4.1],[7.6,-3.6],[-7.6,3.6],[-2.7,4.1],[2.7,4.1],[7.6,3.6],[0,0]],width:2.28,depth:1.7},
 {name:'博物館',loot:['名畫','古董花瓶','黃金皇冠'],spots:[[-7,-4.4],[0,-5],[7,-4.4],[-4,0],[4,0],[-7,4.4],[0,5],[7,4.4]],width:1.85,depth:1.85}
]
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const angle=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
function layout(id){
 const plan=plans[id],blocks=[],items=[],nodes=[]
 for(const [i,[x,z]] of plan.spots.entries()){
  const w=plan.width/2,d=plan.depth/2
  blocks.push({x,z,w,d,high:false})
  for(const side of [-1,1]){
   items.push({x:x+side*w*.53,z:z+side*d*.54,kind:(i+(side+1)/2)%3,desk:i})
   nodes.push({x:x+side*w*.53,z:z+side*(d+.73)})
  }
 }
 const screens=[[[0,-3.1,.12,1.68],[0,3.1,.12,1.68]], [[-5,0,1.8,.12],[5,0,1.8,.12]], [[-3.6,-3.3,1.7,.13],[3.6,3.3,1.7,.13]]]
 for(const [x,z,w,d] of screens[id])blocks.push({x,z,w,d,high:true})
 function free(x,z,r=.31){return Math.abs(x)<=10.65-r&&Math.abs(z)<=7.65-r&&!blocks.some(b=>Math.abs(x-b.x)<b.w+r&&Math.abs(z-b.z)<b.d+r)}
 function clear(a,b,r=0,high=true){
  for(const q of blocks){
   if(high&&!q.high)continue
   let lo=0,hi=1
   for(const key of ['x','z']){
    const dr=b[key]-a[key],half=(key==='x'?q.w:q.d)+r
    if(Math.abs(dr)<1e-7){if(Math.abs(a[key]-q[key])>half){hi=-1;break}continue}
    const p=(q[key]-a[key])/dr,s=half/Math.abs(dr)
    lo=Math.max(lo,p-s);hi=Math.min(hi,p+s)
   }
   if(lo<=hi)return false
  }
  return true
 }
 function move(pos,dx,dz){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.14))
  for(let i=0;i<n;i++){
   if(free(pos.x+dx/n,pos.z))pos.x+=dx/n
   if(free(pos.x,pos.z+dz/n))pos.z+=dz/n
  }
 }
 return {...plan,id,items,blocks,nodes,free,clear,move}
}
function nearItem(floor,pos,taken){
 let found=-1,d=1.94
 floor.items.forEach((it,i)=>{
  const len=dist(pos,it)
  if(!taken.includes(i)&&len<d&&Math.abs(wrap(angle(pos,it)-pos.a))<1.06&&floor.clear(pos,it)){
   found=i;d=len
  }
 })
 return found
}
const modes=['保安捉賊','神偷爭霸','獵人追蹤']
function balance(total,kind=0){
 if(kind===1)return {ammo:1,duration:total<=5?90000:120000,staff:15+total}
 const thieves=total-1
 return {ammo:thieves+(thieves<5?2:3),duration:total<=3?70000:total<=5?80000:total<=9?95000:110000,staff:15+thieves}
}
// Smooth movement with a time constant independent of display refresh rate.
function driver(){
 let side=0,forward=0,turn=0,tilt=0,errX=0,errZ=0,anchor=null
 return {
  reset(){side=forward=turn=tilt=errX=errZ=0;anchor=null},
  pan(x,y){turn+=x;tilt+=y},
  acknowledge(pos,sent){
   if(!sent||!pos)return
   // Compare the reply with its own outgoing sample, never with the camera now.
   if(Math.hypot(pos.x-sent.x,pos.z-sent.z)<.025){errX=errZ=0;anchor=null;return}
   errX=pos.x-sent.x;errZ=pos.z-sent.z;anchor=pos
  },
  step(p,f,dt,x,y,speed){
   const k=1-Math.exp(-dt/.022)
   p.a=wrap(p.a+k*turn);p.pitch=clamp(p.pitch+k*tilt,-.76,1.05)
   turn*=1-k;tilt*=1-k
   const len=Math.hypot(x,y),scale=len<.085?0:Math.min(1,(len-.085)/.915)/len
   const fade=1-Math.exp(-dt/(scale?.052:.033))
   side+=(x*scale-side)*fade;forward+=(y*scale-forward)*fade
   if(!scale&&Math.hypot(side,forward)<.006)side=forward=0
   const c=Math.cos(p.a),s=Math.sin(p.a)
   const X=p.x,Z=p.z
   f.move(p,dt*speed*(side*c-forward*s),dt*speed*(side*s+forward*c))
   const velocity=dt?Math.hypot(p.x-X,p.z-Z)/dt:0
   p.v=velocity<.01?0:velocity
   if(anchor){
    const d=Math.hypot(errX,errZ),blend=Math.min(1-Math.exp(-dt/.14),dt*3.8/Math.max(.001,d))
    f.move(p,errX*blend,errZ*blend)
    errX*=1-blend;errZ*=1-blend
    if(d<.01)anchor=null
   }
  }
 }
}
// Follow the displacement between samples. Facing direction and strafing are independent.
function track(prev,q,dt,at,age){
 if(prev.x===undefined)Object.assign(prev,q)
 if(prev.at!==at){
  const elapsed=(at-prev.at)/1000
  const moving=elapsed>.02&&elapsed<1&&q.v>.04
  prev.vx=moving?(q.x-prev.tx)/elapsed:0
  prev.vz=moving?(q.z-prev.tz)/elapsed:0
  prev.tx=q.x;prev.tz=q.z;prev.at=at
  const limit=Math.min(1,3.3/(Math.hypot(prev.vx,prev.vz)||1))
  prev.vx*=limit;prev.vz*=limit
 }
 const horizon=Math.max(0,Math.min(.25,age)),mix=1-Math.exp(-dt*14)
 const x=q.x+prev.vx*horizon-prev.x,z=q.z+prev.vz*horizon-prev.z
 const blend=Math.min(mix,dt*5/Math.max(.001,Math.hypot(x,z)))
 prev.x+=x*blend;prev.z+=z*blend
 prev.a=wrap(prev.a+wrap(q.a-prev.a)*mix)
 prev.v+=(q.v-prev.v)*mix
 prev.work=q.work;prev.hit=q.hit;prev.cuff=q.cuff;prev.name=q.name;prev.face=q.face
}
function verdict(s,p){
 const loss=p?.reason
 const last=s.guesses?.at(-1)
 if(s.training&&s.reason==='練習時間到')return [s.reason,'今次練習已經過咗一個鐘，可以再試一次。']
 if(s.training)return ['訓練完成',last?.name?'你擊中咗電腦對手！正式玩要繼續偷貨，擊倒唔會加分。':last?.slot>=0?'你射中咗 NPC。正式玩會上銬曝光 30 秒。':'你射失咗。準星變黃代表瞄到人，但都可能係 NPC。']
 if(p?.detective&&s.guesses?.length)return [s.reason,'你命中 '+p.kills+' 個玩家，誤射 '+p.errors+' 個 NPC。最後一槍'+(last.name?'擊中咗 '+last.name:last.slot>=0?'誤射 NPC':'射失咗')+'。']
 if(loss==='冇偷出局')return ['今段冇偷到貨','盤點時你偷咗 0 件。每段都要轉枱偷貨，之前嘅件數會保留。']
 if(loss==='低分出局')return ['今段偷得最少','盤點時你偷咗 '+(p.segment??0)+' 件，係全場最低。總件數仍然計入排名。']
 if(loss==='被擊倒'||loss==='被捉')return [loss==='被捉'?'你畀'+(s.kind===2?'獵人':'保安')+'捉到':'你畀對手擊倒', (p.by||'對手')+' 命中咗你。'+(s.kind===1?'你偷到嘅 '+p.count+' 件仍然計分。':'下局試吓跟住其他員工嘅步速。')]
 return [s.reason||'回合結束',s.kind===1?'按全局偷取件數排名，擊倒唔加分。':'今局完成，睇吓大家拎到幾多分。']
}
;const offlinePractice=(()=>{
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
function init(r,now,rand){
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
function update(r,now){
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
function position(r,p,a,t){
 const m=a.pose,f=floors[r.map]
 if(!m||!p||p.hit||p.bot||![m.x,m.z,m.a,m.v].every(Number.isFinite)||!f.free(m.x,m.z,.30))return
 const old=pose(r,p,t),lim=(p.slot<0?3.4:2.15)*Math.max(0,t-old.t)/1000+.44
 const pt={x:m.x,z:m.z,a:wrap(m.a),t,v:clamp(m.v,0,3.4)}
 if(dist(old,pt)>lim||!f.clear(old,pt,.12,false))return
 r.motion[p.id]=pt
 return pt
}
function act(r,p,a,now,check){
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
function snapshot(r,out,me,now){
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
// Shared rules for the hosted Worker and the portable LAN server.
const rand=n=>Math.floor(Math.random()*n)
const key=()=>crypto.randomUUID()
const pin=()=>String(100000+rand(900000))
const validName=n=>typeof n==='string'&&n.trim()&&[...n].length<=10&&!/[\x00-\x1f<>\u202a-\u202e]/u.test(n)
const clean=(n,max)=>Number.isInteger(n)&&n>=0&&n<max

function requireIt(ok,msg='操作無效'){if(!ok)throw Error(msg)}
const codes='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function fresh(data){
 const r={kind:clean(data?.kind,3)?data.kind:0,cap:clean(data?.cap,13)&&data.cap>=2?data.cap:6,map:clean(data?.map,3)?data.map:0,code:Array.from({length:5},()=>codes[rand(codes.length)]).join(''),host:key(),players:[],phase:'lobby',round:0,blocked:[],match:key()}
 if(data){
  requireIt(Array.isArray(data.players)&&data.players.length<=12&&clean(data.round,13))
  for(const p of data.players){
   requireIt(validName(p.name)&&clean(p.score,10000)&&clean(p.face,120)&&typeof p.pin==='string'&&/^\d{6}$/.test(p.pin)&&!r.players.some(q=>q.name===p.name))
   r.players.push({name:p.name,face:p.face,pin:p.pin,score:p.score,id:key(),token:null})
  }
  r.round=data.round
 }
 return r
}
function start(r,now){
 requireIt(r.players.length>=2,'至少要 2 位玩家')
 requireIt(r.players.every(p=>p.token),'請等玩家重新加入，或者移除未返嚟嘅玩家')
 if(r.kind===1||r.round>=r.players.length){r.round=0;r.players.forEach(p=>p.score=0)}
 init(r,now,rand)
}
function view(r,token,now){
 const host=token===r.host, me=r.players.find(p=>p.token&&p.token===token)
 requireIt(host||me,'已離開房間')
 const reveal=r.phase==='result', playing=r.phase==='play'
 const out={training:r.training,kind:r.kind,cap:r.cap,reason:r.reason,map:r.map,practice:r.practice,code:r.code,host,phase:r.phase,match:r.match,round:r.round,demo:r.demo,me:me?.id,pin:me?.pin,
  players:r.players.map(p=>({id:p.id,name:p.name,face:p.face,score:p.score,away:!p.token,
  detective:(playing||reveal)&&p.slot===-1,...(reveal||p===me||p.hit&&playing?{slot:p.slot,hit:p.hit,gain:p.gain,count:p.count,reason:p.reason,by:p.by,segment:p.segment,kills:p.kills,errors:p.errors,vote:p.vote}:{})}))}
 if(host&&!r.demo)out.transfer={kind:r.kind,cap:r.cap,map:r.map,round:r.round,players:r.players.map(({name,score,face,pin})=>({name,score,face,pin}))}
 if(reveal){out.voteTime=Math.max(0,r.voteEnd-now);out.guesses=r.guesses;out.events=r.events;out.life=r.life}
 if(playing)snapshot(r,out,me,now)
 return out
}
function command(r,a,now){
 const host=a.token===r.host, me=r.players.find(p=>p.token&&p.token===a.token)
 if(a.op==='join'){
  requireIt(typeof a.device==='string'&&a.device.length<=80)
  requireIt(!r.demo&&validName(a.name),'請輸入 1 至 10 個字嘅暱稱')
  requireIt(r.phase==='lobby','遊戲已經開始，請等主持返到大堂')
  requireIt(!r.blocked.includes(a.device),'你已被移出呢間房')
  const name=a.name.trim(),prior=r.players.find(p=>p.name===name)
  if(prior){
   requireIt(!prior.token,'呢個名有人用緊')
   requireIt(prior.pin===a.pin,'請輸入舊畫面嘅 6 位回房碼')
   prior.token=key();prior.device=a.device
   return prior.token
  }
  requireIt(r.players.length<r.cap,'房間已滿')
  const p={name,id:key(),face:clean(a.face,120)?a.face:0,score:0,pin:pin(),token:key(),device:a.device}
  r.players.push(p);return p.token
 }
 requireIt(host||me,'已離開房間')
 if(a.op==='watch'||['sync','fire','take','work'].includes(a.op)&&r.phase==='result')return a.token
 requireIt(a.match===r.match,'回合已更新')
 if(me&&a.op==='edit'&&r.phase==='lobby'){
  requireIt(validName(a.name)&&clean(a.face,120),'請輸入 1 至 10 個字嘅暱稱')
  requireIt(!r.players.some(p=>p!==me&&p.name===a.name.trim()),'呢個名有人用緊')
  me.name=a.name.trim();me.face=a.face
 }else if(host&&a.op==='kind'&&r.phase==='lobby'&&clean(a.kind,3)){
  if(a.kind!==r.kind){r.kind=a.kind;r.round=0;r.players.forEach(p=>p.score=0)}
 }else if(me&&!r.demo&&a.op==='vote'&&r.phase==='result'&&now<r.voteEnd&&['again','back'].includes(a.choice)){
  me.vote=a.choice
 }else if(host&&a.op==='cap'&&r.phase==='lobby'){
  requireIt(clean(a.cap,13)&&a.cap>=Math.max(2,r.players.length),'人數唔可以少過已入場玩家')
  r.cap=a.cap
 }else if(host&&a.op==='map'&&r.phase!=='play'&&clean(a.map,3)){
  r.map=a.map
 }else if(host&&a.op==='kick'){
  const x=r.players.findIndex(p=>p.id===a.id)
  requireIt(x>=0)
  const p=r.players[x]
  if(p.device){r.blocked.push(p.device);r.blocked=r.blocked.slice(-100)}
  r.players.splice(x,1)
  if(x<r.round)r.round--
  if(r.phase==='play'){r.phase='lobby';r.match=key()}
 }else if(host&&a.op==='start'&&r.phase!=='play')start(r,now)
 else if(host&&a.op==='lobby'){
  r.phase='lobby';r.match=key()
 }else if(host&&a.op==='end'){
  r.phase='closed';r.match=key()
 }else if(r.phase==='play'){
  act(r,me,a,now,requireIt)
 }else throw Error('呢個回合已經完咗')
 return a.token
}
async function play(store,a,now=Date.now()){
 try{
  requireIt(a&&typeof a.op==='string')
  for(let retry=0;retry<18;retry++){
   if(a.op==='create'||a.op==='demo'){
    const r=fresh(a.transfer)
    if(clean(a.map,3))r.map=a.map
    if(clean(a.kind,3))r.kind=a.kind
    if(clean(a.cap,13)&&a.cap>=2)r.cap=a.cap
    if(a.op==='demo'){
     r.demo=true;r.training=r.kind===1&&!!a.training;r.practice=r.kind!==1&&!!a.practice
     r.players=(r.practice?['巡邏保安','你']:['你','阿樂','蝦餃','小虎']).map((name,i)=>({name,score:0,face:i*25,id:key(),token:key(),bot:i!==(r.practice?1:0)}))
     start(r,now)
    }
    const owner=r.demo?r.players[r.practice?1:0].token:r.host
    if(await store.save(r.code,r,0))return {...view(r,owner,now),token:owner}
    continue
   }
   requireIt(typeof a.code==='string'&&/^[A-Z2-9]{5}$/.test(a.code),'請輸入 5 位房號')
   const row=await store.load(a.code)
   requireIt(row&&row.room.cap&&row.room.phase!=='closed','房間不存在或已關閉')
   const r=row.room
   if(r.phase==='play')update(r,now)
   const token=command(r,a,now)
   if(r.phase==='result'&&!r.demo&&!r.resolved&&now>=r.voteEnd){
    r.resolved=true;r.dirty=true
    const n=r.players.filter(p=>p.vote==='again').length
    if(n>r.players.length/2)start(r,now)
    else if(r.players.some(p=>p.vote)){r.phase='lobby';r.match=key()}
   }
   if(r.phase==='play')update(r,now)
   if(a.op==='sync'&&store.motion&&!r.dirty&&r.phase==='play'){
    const p=r.players.find(q=>q.token===token)
    if(p&&r.motion[p.id]&&!await store.motion(r.code,p.id,r.motion[p.id],row.rev))continue
   }else if(a.op!=='watch'||r.dirty){
    delete r.dirty
    const id=r.players.find(p=>p.token===token)?.id
    if(!await store.save(r.code,r,row.rev,id))continue
   }
   return {...view(r,token,now),token}
  }
  throw Error('房間繁忙，請再試')
 }catch(e){return {error:e.message}}
}
// A practice session never sends player positions over the network. It uses the same
// rules as the rooms server and advances only while the game is visible.
let row=null,saved=0,pausedAt=0
try{row=JSON.parse(sessionStorage.getItem('practice-v3')||'null')}catch{}
if(row?.room?.phase==='play'&&row.when)row.room.start+=Math.max(0,Date.now()-row.when)
function saveLocal(){
 if(!row)return
 saved=row.when=Date.now()
 try{sessionStorage.setItem('practice-v3',JSON.stringify(row))}catch{}
}
const db={
 async load(code){return row?.room.code===code?JSON.parse(JSON.stringify(row)):null},
 async save(code,room,rev){
  if(rev&&rev!==row?.rev)return false
  row={room,rev:rev+1}
  if(!rev||room.phase==='result'||Date.now()-saved>1000)saveLocal()
  return true
 },
 async motion(code,id,pose,rev){
  if(row?.rev!==rev||row.room.code!==code)return false
  row.room.motion[id]=pose
  if(Date.now()-saved>1000)saveLocal()
  return true
 }
}
return {
 owns:s=>!!(s&&s.token&&row?.room.code===s.code&&row.room.players.some(p=>p.token===s.token)),
 pause(on){
  if(on&&!pausedAt){pausedAt=Date.now();saveLocal()}
  else if(!on&&pausedAt){if(row?.room.phase==='play')row.room.start+=Date.now()-pausedAt;pausedAt=0}
 },
 async send(packet){
  if(packet.op==='demo')pausedAt=0
  const response=await play(db,packet,pausedAt||Date.now())
  if(!['sync','watch'].includes(packet.op))saveLocal()
  return response
 }
}
})()
// Shared low-poly meshes. The arena camera is orthographic, the phones use perspective.
let fallbackGraphics=false
function viewport(canvas){
 const gl=!fallbackGraphics&&canvas.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance'})
 let W,H,camera,buffer,depth,image,drawGPU,staticModel=[],list,cursor=0,cssW,cssH
 let objects=new Float32Array(196608),cachedPixels,cachedDepth,lastView=null
 const corners=Array.from({length:8},()=>new Float64Array(3))
 let quality=1,slow=0,fast=0
 const ctx=gl?null:canvas.getContext('2d',{alpha:false})
 const shades=new Map()
 const resize=()=>{
  cssW=canvas.clientWidth;cssH=canvas.clientHeight
  const d=quality*Math.min(gl?1.45:1,devicePixelRatio||1,(gl?1560:840)/Math.max(cssW,cssH))
  lastView=null;cachedPixels=cachedDepth=null
  W=canvas.width=Math.max(2,Math.round(cssW*d));H=canvas.height=Math.max(2,Math.round(cssH*d))
  if(!gl){image=ctx.createImageData(W,H);buffer=new Uint32Array(image.data.buffer);depth=new Float32Array(W*H)}
 }
 resize()
 const ro=new ResizeObserver(resize);ro.observe(canvas)
 if(gl){
  const p=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,`
   attribute vec3 pos,tint;uniform vec3 eye;uniform vec4 basis;uniform vec3 lens;
   varying mediump vec3 shade;
   void main(){
    vec3 q=pos-eye;
    float x=q.x*basis.x+q.z*basis.y, z=q.x*basis.y-q.z*basis.x;
    float y=q.y*basis.z+z*basis.w, d=z*basis.z-q.y*basis.w;
    if(lens.z>0.5)gl_Position=vec4(x*lens.x,y*lens.y,d*.035,1.);
    else gl_Position=vec4(x*lens.x,y*lens.y,d*1.002-.092,d);
    float rim=smoothstep(2.0,7.5,abs(pos.z));
    float ceiling=clamp(pos.y*.26,0.,1.);
    vec3 light=mix(vec3(.85,.89,1.0),vec3(1.12,1.05,1.0),ceiling);
    light+=vec3(.18,.075,-.035)*rim;
    shade=mix(tint*light,vec3(.44,.48,.69),clamp((d-5.)*.012,0.,.26)*(1.-lens.z));
   }`],[gl.FRAGMENT_SHADER,`
   precision mediump float;varying mediump vec3 shade;
   void main(){gl_FragColor=vec4(shade,1.);}`]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(p,sh)
  }
  gl.linkProgram(p);gl.useProgram(p)
  const bufs=[gl.createBuffer(),gl.createBuffer()],pos=gl.getAttribLocation(p,'pos'),col=gl.getAttribLocation(p,'tint')
  const loc=n=>gl.getUniformLocation(p,n),eye=loc('eye'),basis=loc('basis'),lens=loc('lens')
  gl.enable(gl.DEPTH_TEST);gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(col);gl.clearColor(.17,.13,.26,1)
  let last,capacity=0
  drawGPU=()=>{
   gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   const {x,y,z,c,s,cp,sp,f,tv}=camera
   gl.uniform3f(eye,x,y,z);gl.uniform4f(basis,c,s,cp,sp);gl.uniform3f(lens,2*f/W,2*f/H,tv?1:0)
   for(let i=0;i<2;i++){
    const model=i?objects:staticModel
    gl.bindBuffer(gl.ARRAY_BUFFER,bufs[i])
    if(i){
     if(capacity!==objects.length){capacity=objects.length;gl.bufferData(gl.ARRAY_BUFFER,objects.byteLength,gl.DYNAMIC_DRAW)}
     gl.bufferSubData(gl.ARRAY_BUFFER,0,objects.subarray(0,cursor))
    }else if(last!==model){gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(model),gl.STATIC_DRAW);last=model}
    gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(col,3,gl.FLOAT,false,24,12)
    gl.drawArrays(gl.TRIANGLES,0,(i?cursor:model.length)/6)
   }
  }
 }
 function tri(x,y,d,u,v,e,a,b,f,rgb){
  // Intersect each scan line with two edges. Avoid testing the whole bounding box.
  if((y<0&&v<0&&b<0)||(y>=H&&v>=H&&b>=H)||(x<0&&u<0&&a<0)||(x>=W&&u>=W&&a>=W))return
  let tmp
  if(v<y){tmp=y;y=v;v=tmp;tmp=x;x=u;u=tmp;tmp=d;d=e;e=tmp}
  if(b<y){tmp=y;y=b;b=tmp;tmp=x;x=a;a=tmp;tmp=d;d=f;f=tmp}
  if(b<v){tmp=b;b=v;v=tmp;tmp=a;a=u;u=tmp;tmp=f;f=e;e=tmp}
  const area=(u-x)*(b-y)-(v-y)*(a-x)
  if(Math.abs(area)<.01)return
  const dz=((e-d)*(b-y)-(v-y)*(f-d))/area
  const long=(a-x)/(b-y),fall=(f-d)/(b-y),lower=b===v?0:(a-u)/(b-v),upper=y===v?0:(u-x)/(v-y)
  const end=Math.min(H-1,Math.floor(b))
  for(let j=Math.max(0,Math.ceil(y));j<=end;j++){
   const l=x+(j-y)*long,r=j<v?x+(j-y)*upper:u+(j-v)*lower
   const left=Math.max(0,Math.ceil(Math.min(l,r)-.0001)),right=Math.min(W-1,Math.floor(Math.max(l,r)+.0001))
   let z=d+(j-y)*fall+(left-l)*dz
   for(let k=j*W+left,stop=j*W+right;k<=stop;k++,z+=dz){
    if(z>depth[k]){depth[k]=z;buffer[k]=rgb}
   }
  }
 }
 function softwareDraw(model,count=model.length){
  const {x,y,z,s,c,sp,cp,f,tv}=camera
  const xs=[0,0,0],ys=[0,0,0],ds=[0,0,0]
  for(let i=0;i<count;i+=18){
   let front=0
   for(let k=0;k<3;k++){
    const j=i+k*6,dx=model[j]-x,dy=model[j+1]-y,dz=model[j+2]-z,l=dx*s-dz*c
    xs[k]=dx*c+dz*s;ys[k]=dy*cp+l*sp;ds[k]=l*cp-dy*sp
    if(ds[k]>.06)front++
   }
   if(!tv&&!front)continue
   const rgb=0xff000000|(model[i+3]*255)|((model[i+4]*255)<<8)|((model[i+5]*255)<<16)
   if(!tv&&front!==3){
    const a=[]
    for(let k=0;k<3;k++){
     const j=(k+1)%3
     if(ds[k]>.06)a.push([xs[k],ys[k],ds[k]])
     if((ds[k]>.06)!==(ds[j]>.06)){
      const t=(.06-ds[k])/(ds[j]-ds[k]);a.push([xs[k]+t*(xs[j]-xs[k]),ys[k]+t*(ys[j]-ys[k]),.06])
     }
    }
    const b=a.map(([u,v,d])=>[W/2+f*u/d,H/2-f*v/d,1/d])
    for(let k=2;k<b.length;k++)tri(...b[0],...b[k-1],...b[k],rgb)
   }else{
    for(let k=0;k<3;k++){
     const scale=tv?f:f/ds[k];xs[k]=W/2+xs[k]*scale;ys[k]=H/2-ys[k]*scale;ds[k]=tv?-ds[k]:1/ds[k]
    }
    tri(xs[0],ys[0],ds[0],xs[1],ys[1],ds[1],xs[2],ys[2],ds[2],rgb)
   }
  }
 }
 function quad(a,b,c,d,color,k){
  const id=color*128+k
  let rgb=shades.get(id)
  if(!rgb){rgb=[color>>16,(color>>8)&255,color&255].map(x=>Math.min(1,(x*k*.01+3)/255));shades.set(id,rgb)}
  if(list===staticModel){for(const p of [a,b,c,a,c,d])list.push(p[0],p[1],p[2],rgb[0],rgb[1],rgb[2]);return}
  for(let i=0;i<6;i++){
   const p=i===0||i===3?a:i===1?b:i===5?d:c
   objects[cursor++]=p[0];objects[cursor++]=p[1];objects[cursor++]=p[2]
   objects[cursor++]=rgb[0];objects[cursor++]=rgb[1];objects[cursor++]=rgb[2]
  }
 }
 function box(x,y,z,w,h,d,color,angle=0){
  const c=Math.cos(angle)*.5,s=Math.sin(angle)*.5
  const u=c*w,v=s*w,i=-s*d,j=c*d
  const l=y-h/2,t=y+h/2
  if(list!==staticModel&&cursor+216>objects.length){
   const grown=new Float32Array(objects.length*2);grown.set(objects);list=objects=grown
  }
  const A=corners[0],B=corners[1],C=corners[2],D=corners[3],E=corners[4],F=corners[5],G=corners[6],I=corners[7]
  A[0]=E[0]=x-u-i;A[2]=E[2]=z-v-j;B[0]=F[0]=x+u-i;B[2]=F[2]=z+v-j
  C[0]=G[0]=x+u+i;C[2]=G[2]=z+v+j;D[0]=I[0]=x-u+i;D[2]=I[2]=z-v+j
  A[1]=B[1]=C[1]=D[1]=l;E[1]=F[1]=G[1]=I[1]=t
  const fixed=list===staticModel
  const ox=fixed?0:camera.tv?0:camera.x-x,oz=fixed?0:camera.tv?100:camera.z-z
  const along=ox*c+oz*s,across=-ox*s+oz*c
  if(fixed||camera.tv||camera.y>=t)quad(E,F,G,I,color,108)
  if(fixed||across<=-d*.25)quad(A,B,F,E,color,85)
  if(fixed||along>=w*.25)quad(B,C,G,F,color,69)
  if(fixed||across>=d*.25)quad(C,D,I,G,color,96)
  if(fixed||along<=-w*.25)quad(D,A,E,I,color,78)
  if(h>.04&&(fixed||!camera.tv&&camera.y<=l))quad(A,B,C,D,color,52)
 }
 function visible(q){
  if(camera.tv)return true
  const dx=q.x-camera.x,dz=q.z-camera.z
  const forward=dx*camera.s-dz*camera.c,right=dx*camera.c+dz*camera.s
  const far=forward*camera.cp+1.6*Math.abs(camera.sp)+.7
  return far>0&&Math.abs(right)<far*W/(camera.f*2)+.76
 }
 function tune(ms){
  if(ms>250)return
  slow=ms>24?slow+1:Math.max(0,slow-1)
  fast=ms<19?fast+1:0
  if(slow>=10&&quality>(gl?.67:.55)){quality*=.86;slow=fast=0;resize()}
  else if(fast>240&&quality<1){quality=Math.min(1,quality/.86);fast=slow=0;resize()}
 }
 // A reusable ring loft for tapered clothing, limbs, display pieces and soft-edged shadows.
 const rings=Array.from({length:2},()=>Array.from({length:12},()=>new Float64Array(3)))
 const low=[0,0,0],hi=[0,0,0]
 function loft(x,y,z,w,h,d,taper,color,yaw=0,sx=0,sz=0,n=8){
  const A=rings[0],B=rings[1]
  const c=Math.cos(yaw),s=Math.sin(yaw),bottom=y-h/2,top=y+h/2
  low[0]=x-sx*.5;low[1]=bottom;low[2]=z-sz*.5
  hi[0]=x+sx*.5;hi[1]=top;hi[2]=z+sz*.5
  for(let j=0;j<n;j++){
   const ang=(j+.5)*Math.PI*2/n
   const xx=.54*w*Math.cos(ang),zz=.54*d*Math.sin(ang)
   const dx=c*xx-s*zz,dz=s*xx+c*zz,a=A[j],b=B[j]
   a[0]=low[0]+dx;a[1]=bottom;a[2]=low[2]+dz
   b[0]=hi[0]+dx*taper;b[1]=top;b[2]=hi[2]+dz*taper
  }
  if(list!==staticModel&&cursor+108*n>objects.length){
   const grown=new Float32Array(objects.length*2);grown.set(objects);list=objects=grown
  }
  const fixed=list===staticModel,ox=fixed?0:camera.tv?0:camera.x-x,oz=fixed?0:camera.tv?30:camera.z-z
  for(let j=0;j<n;j++){
   const k=(j+1)%n,a=A[j],b=A[k],u=B[j],v=B[k]
   const nx=b[2]-a[2],nz=a[0]-b[0]
   if(fixed||nx*ox+nz*oz>=-.06){
    const shade=Math.round(82+23*(nz*.84-nx*.54)/Math.hypot(nx,nz))
    quad(a,b,v,u,color,shade)
   }
   if(!(j%2)){
    const m=(j+2)%n
    if(fixed||camera.tv||camera.y>top)quad(hi,u,v,B[m],color,110)
    if(fixed||!camera.tv&&camera.y<bottom)quad(low,a,b,A[m],color,56)
   }
  }
 }
 box.loft=loft
 function project(x,y,z){
  const {x:X,y:Y,z:Z,c,s,sp,cp,tv,f}=camera
  const l=(x-X)*s-(z-Z)*c,d=l*cp-(y-Y)*sp,sc=tv?f:f/d
  return {x:(W/2+sc*((x-X)*c+(z-Z)*s))*cssW/W,y:(H/2-sc*((y-Y)*cp+l*sp))*cssH/H,d,sc:sc*cssH/H}
 }
 function start(p,tv){
  const pitch=tv?1.06:p.pitch
  camera={x:tv?0:p.x,y:tv?.78:1.48+p.bob,z:tv?0:p.z,c:tv?1:Math.cos(p.a),s:tv?0:Math.sin(p.a),cp:Math.cos(pitch),sp:Math.sin(pitch),tv,
   f:tv?Math.min(W/22.8,H/15.9):Math.min(W*.94,H*.94)*p.zoom}
  cursor=0;list=objects
 }
 return {box,project,start,visible,tune,build(fn){list=staticModel=[];fn(box)},end(){
  if(gl)drawGPU()
  else{
   const same=lastView&&lastView.x===camera.x&&lastView.y===camera.y&&lastView.z===camera.z&&lastView.c===camera.c&&lastView.s===camera.s&&lastView.sp===camera.sp&&lastView.f===camera.f
   if(same&&cachedPixels){buffer.set(cachedPixels);depth.set(cachedDepth)}
   else{
    depth.fill(-100);buffer.fill(0xff3b2431);softwareDraw(staticModel)
    if(same||camera.tv){
     cachedPixels??=new Uint32Array(buffer.length);cachedDepth??=new Float32Array(depth.length)
     cachedPixels.set(buffer);cachedDepth.set(depth)
    }
    else cachedPixels=cachedDepth=null
   }
   lastView=camera
   softwareDraw(objects,cursor);ctx.putImageData(image,0,0)
  }
 },destroy(){ro.disconnect();if(gl&&!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext()}}
}
function interior(b,f,tv){
 const office=f.id===0,cafe=f.id===1,museum=f.id===2
 const steel=0x34455c,wall=[0x5478a2,0x42847e,0x54447b][f.id],accent=[0xe38d4a,0xc24a39,0x71375f][f.id],wood=[0xe4ae79,0xffce8e,0xcda479][f.id]
 const floor=[0x7286aa,0xf6d8a6,0x978cae][f.id]
 b(0,-.09,0,21.6,.16,15.6,0x504860)
 for(let x=-5;x<=5;x++)for(let z=-3;z<=3;z++)b(x*1.94,-.026,z*2.2,1.932,.05,2.19,(x+z)%2?floor:floor-(cafe?0x2b3632:0x070707))
 for(let s of [-1,1]){
  const ht=tv?.37:3.95
  b(10.77*s,ht/2,0,.22,ht,15.7,wall);b(0,ht/2,7.78*s,21.75,ht,.22,wall)
  b(10.61*s,.18,0,.12,.36,15.6,steel);b(0,.18,7.61*s,21.5,.36,.12,steel)
  if(!tv){
   for(const x of [-8,-4,0,4,8]){
    b(x,2.2,s*7.59,3.72,2.5,.13,steel)
    b(x,2.2,s*7.48,3.51,2.28,.10,0xfca287)
    b(x,2.8,s*7.415,3.49,1.03,.03,0x926bc4)
    for(let j=-2;j<=2;j++){
     const h=.42+Math.abs(Math.cos(x*11+j*2.6))*.87
     b(x+j*.67,1.1+h/2,s*7.38,.61,h,.07,j%2?0x5e538f:0x403f73)
     for(let r=0;r<3;r++)b(x+j*.67+(r%2?-.105:.074),1.14+h*(.24+r*.25),s*7.33,.275,.049,.033,r%2?0xf39584:0xffdb91)
     if(j%2)b(x+j*.67,1.17+h,s*7.36,.043,.36,.05,0x484373)
    }
    b(x,2.15,s*7.3,.09,2.4,.1,steel);b(x,1,s*7.32,3.94,.14,.43,wood)
   }
   for(const z of [-5,0,5]){
    b(10.62*s,1.98,z,.11,2.1,3.4,steel)
    b(10.54*s,1.98,z,.1,1.9,3.2,0xffecbe)
    for(let i=0;i<4;i++)b(10.47*s,1.95,z-.97+i*.65,.1,.38+.94*Math.abs(Math.sin(z+i)),.38,[accent,0x4c8d9b,0x5e54ac,0xefa52a][i])
   }
  }
 }
 if(!tv){
  b(0,4.08,0,22,.22,16,0xcedbe4)
  for(const z of [-6,-3,0,3,6]){
   b(0,3.88,z,21,.14,.105,steel)
   for(const x of [-7,0,7]){
    if(office){
     b(x,3.8,z,3.8,.12,.56,0xfff4db)
     b(x,3.875,z,4,.072,.68,0x627796)
    }else{
     b(x,3.545,z,.035,.74,.035,steel)
     b.loft(x,3.11,z,.81,.31,.81,.27,cafe?0xec5e36:0xdeaa62)
     b.loft(x,2.95,z,.59,.08,.59,1,0xffffca)
    }
   }
  }
 }
 for(const q of f.blocks){
  const {x,z,w,d}=q
  if(q.high){
   b(x,1.08,z,w*2,2.16,d*2,steel)
   b(x,1.15,z,w*2+.04,1.88,d*2+.04,accent)
   b(x,1.48,z,w*2+.08,.06,d*2+.08,0xffec9d)
   for(let k=-1;k<=1;k++)b(x+k*(w>.2?.74:0),1.12,z+k*(d>.2?.74:0),w>.2?.56:.32,.36,d>.2?.56:.32,0xf2cb97)
   continue
  }
  b(x+.07,.004,z+.05,w*2+.43,.009,d*2+.39,office?0x516686:cafe?0xc28a68:0x716383)
  b(x,.012,z,w*2+.15,.014,d*2+.14,0x414056)
  b(x,.37,z,w*1.93,.72,d*1.89,museum?0x514669:office?0x435a73:0xa54a38)
  b(x,.76,z,w*2,.14,d*2,museum?0xe3ba6b:wood)
  b(x,.70,z,w*2+.04,.04,d*2+.04,0x493d50)
  if(office){
   for(let k=0;k<4;k++){
    b(x-w+.21+k*.094,1.017,z,.075,.355-.036*(k%3),.27,[0x34537f,0xe58042,0x277583,0x5f497a][k])
    b(x-w+.21+k*.094,1.08,z,.04,.044,.276,0xfff1dc)
   }
   b.loft(x+w-.2,.946,z,.161,.208,.161,1.1,0xffffff)
   b.loft(x+w-.2,1.05,z,.141,.008,.141,1,0x60372a)
   for(const side of [-1,1]){
    b(x+side*.52,1.16,z,.74,.47,.09,0x1e283e)
    b(x+side*.52,1.16,z+.061*side,.655,.393,.019,0x1f365f)
    b(x+side*.52,.91,z,.1,.24,.08,steel)
    b(x+side*.52,1.295,z+.076*side,.586,.043,.01,0x64b5d6)
    for(let k=0;k<4;k++)b(x+side*(.365+k*.105),1.08+k*.018,z+.076*side,.061,.094+k*.036,.01,k===3?0xf9bc63:0x5fe0cb)
    b(x+side*.788,1.029,z+.076*side,.086,.091,.017,0xffd965)
    b(x+side*.51,.844,z,.266,.027,.198,steel)
    b(x-side*.55,.85,z+side*.42,.46,.028,.19,steel)
   }
  }else if(cafe){
   b(x,1,z,.37,.35,.27,0xa33631);b(x,1.185,z,.2,.05,.13,0xffffdd)
   for(let s of [-1,1]){
    b(x-s*.57,.87,z+s*.34,.38,.067,.35,0xfff8d4)
    b(x-s*.57,.98,z+s*.34,.28,.16,.26,0xd67827)
    b(x-s*.57,1.03,z+s*.34,.3,.048,.28,0x89af35)
   }
  }else{
   b(x,.97,z,.53,.26,.53,0x3e394e)
   b(x,1.36,z,.34,.51,.34,0x71ad9a,.4)
   b(x,1.62,z,.48,.12,.48,0xf6bd55,.25)
  }
 }
 for(const x of [-10,10])for(const z of [-6.9,6.9]){
  b(x,.32,z,.56,.64,.56,0xb3592e)
  for(let i=0;i<6;i++)b(x+Math.sin(i)*.25,.89+i*.06,z+Math.cos(i)*.25,.29,.71,.29,i%2?0x3a9172:0x2c655d,i)
 }
}
function prize(b,q,id,t){
 const {x,z,kind:k}=q,y=.91+Math.sin(t/340+x+z)*.038
 b(x,y-.065,z,.55,.031,.45,0xfbee7a)
 const side=q.x>plans[id].spots[q.desk][0]?1:-1
 if(id===2){
  if(k===0){
   b(x,y+.129,z,.46,.335,.06,0xb96c21)
   b(x,y+.128,z,.407,.285,.068,0xffe192)
   b(x,y+.135,z,.354,.239,.073,0x5b8abd)
   b(x,y+.07,z,.355,.111,.075,0x357577)
   b(x+.084,y+.19,z,.086,.082,.076,0xffd768)
  }else if(k===1){
   b.loft(x,y+.086,z,.19,.215,.19,1.77,0x4686e9)
   b.loft(x,y+.21,z,.337,.076,.337,1,0xffecc2)
   b.loft(x,y+.31,z,.33,.13,.33,.46,0x4674cc)
   b.loft(x,y+.387,z,.19,.055,.19,1.21,0xe4b963)
  }else{
   b(x,y,z,.47,.093,.362,0x98214c)
   b.loft(x,y+.113,z,.33,.136,.33,1.2,0xffab12)
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3
    b.loft(x+.17*Math.sin(a),y+.24,z+.17*Math.cos(a),.139,.162,.13,.16,0xffd446,a,0,0,6)
    b(x+.203*Math.sin(a),y+.116,z+.203*Math.cos(a),.065,.066,.066,j%2?0xf73965:0x24bdf7)
   }
  }
 }else if(id===1){
  if(k===0){
   b(x,y,z,.414,.085,.26,0xe82c37)
   b.loft(x,y+.051,z,.144,.021,.144,1,0xffd426)
   b(x+.12,y+.05,z,.024,.014,.259,0xffcf61)
  }else if(k===1){
   b(x,y+.035,z,.423,.163,.331,0x2f4046)
   b(x,y+.136,z,.39,.1,.235,0xc6e0cc)
   b(x,y+.243,z-side*.09,.369,.167,.08,0x253954)
   b(x,y+.243,z-side*.09,.311,.087,.086,0x5bffd4)
   for(let j=-1;j<=1;j++)b(x+j*.092,y+.2,z+side*.05,.059,.034,.058,j===1?0xfc6444:0x374762)
  }else{
   b.loft(x,y,z,.435,.067,.417,1.17,0xffffdd)
   b.loft(x,y+.097,z,.34,.143,.336,1.14,0xd87614)
   b.loft(x,y+.205,z,.37,.08,.37,.54,0xffbe39)
   for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++)
    b(x+j*.096,y+.241-.024*(Math.abs(l)+Math.abs(j)),z+l*.096,.08,.034,.08,0xffe477)
  }
 }else if(k===0){
  b(x,y,z,.43,.08,.29,0xf28536,.13);b(x,y+.05,z,.29,.034,.18,0xffedb8,.13)
  b(x,y+.08,z,.17,.027,.079,0xde4545,.13)
 }else if(k===1){
  b(x,y,z,.47,.06,.27,0x263454);b(x,y+.123,z-side*.12,.46,.29,.042,0x283450)
  b(x,y+.133,z-side*.12,.414,.226,.05,0x33fbf6)
  for(let j=0;j<3;j++)b(x,y+.034,z+side*(j*.047-.021),.374,.017,.024,0x566381)
 }else{
  b(x,y+.03,z,.363,.154,.29,0xffa21c)
  b(x,y+.103,z,.361,.06,.286,0xffdd4d)
  b(x,y+.135,z,.144,.022,.14,0x423665)
  b(x,y+.14,z,.09,.026,.083,0xffed8f)
  b(x,y+.048,z,.19,.052,.3,0x58334a)
 }
}
function staff(b,q,t,map,index,guard){
 const yaw=q.a,c=Math.cos(yaw),s=Math.sin(yaw)
 const motion=clamp(q.v/1.82,0,1),phase=t*.009+index,step=Math.sin(phase)*motion
 const bounce=.036*Math.abs(step)+Math.sin(t*.002+index)*.007
 const skin=[0xeaaa77,0xd89062,0xf8c28f,0xa8644b][index%4],hair=[0x282338,0x403034,0x583329,0x25253b][index%4]
 const coat=guard?0x375bc4:[0xe5efff,0xfff3d6,0x654678][map]
 const pants=guard?0x192448:map===1?0x34324a:0x222e47
 const part=(x,y,z,w,h,d,color,a=0)=>b(q.x+c*x-s*z,y+bounce,q.z+s*x+c*z,w,h,d,color,yaw+a)
 const form=(x,y,z,w,h,d,k,color,slant=0,n=8)=>b.loft(q.x+c*x-s*z,y+bounce,q.z+s*x+c*z,w,h,d,k,color,yaw,-s*slant,c*slant,n)
 const shadow=[0x485579,0x965f50,0x59486c][map]
 b.loft(q.x+.075,.009,q.z+.056,.93,.008,.63,1,shadow,yaw,0,0,10)
 form(0,.935,0,.475,.52,.32,1.14,coat)
 form(0,1.207,0,.54,.09,.36,.56,coat)
 form(0,.67,0,.49,.12,.34,1,pants)
 form(0,1.283,0,.215,.14,.22,1,skin)
 form(0,1.485,-.02,.458,.361,.433,1.125,skin,0,10)
 form(0,1.303,-.02,.329,.072,.328,1.37,skin)
 form(0,1.675,.005,.534,.153,.514,.92,hair)
 form(0,1.762,.005,.495,.077,.473,.72,hair)
 part(0,1.568,.156,.415,.238,.15,hair)
 part(-.115,1.609,-.211,.229,.089,.092,hair,.12)
 const near=guard||q.close!==false
 const blink=(t+index*811)%3710<95
 for(const side of [-1,1]){
  part(side*.223,1.581,-.045,.06,.157,.202,hair)
  form(side*.244,1.455,-.048,.08,.115,.081,1,skin,0,6)
  part(side*.099,1.48,-.245,.048,blink?.012:.071,.031,0x18182b)
  if(near){
   part(side*.10,1.547,-.244,.085,.023,.025,hair)
   if(!blink)part(side*.099-.009,1.498,-.263,.013,.016,.008,0xffffff)
   part(side*.128,1.406,-.223,.059,.023,.018,0xd47460)
  }
  const shift=step*side,heel=Math.max(0,Math.cos(phase)*side)*motion*.095
  const knee=.115*shift-.045*motion,foot=.24*shift
  form(side*.13,.5,knee/2,.196,.318,.225,1.09,pants,-knee,6)
  form(side*.13,.24+heel*.5,(knee+foot)/2,.166,.299-heel,.18,1.18,pants,knee-foot,6)
  form(side*.13,.074+heel,-.043+foot,.212,.14,.314,.92,0x171a2f,0,6)
  const reach=guard?-.32:q.work?-.27+Math.sin(t*.013+side)*.043:-shift*.182
  const elbow=guard||q.work?-.056:reach*.42
  form(side*.321,1.082,elbow*.5,.15,.277,.18,1.24,coat,-elbow,6)
  form(side*.323,.899,(reach+elbow)/2,.132,.205,.15,1.16,coat,elbow-reach,6)
  form(side*.324,.802,reach,.143,.145,.164,.98,skin,0,6)
 }
 if(near){
  part(0,1.438,-.252,.055,.057,.054,skin)
  part(0,1.351,-.242,.084,.017,.022,0x8b4844)
  part(0,.678,-.182,.093,.067,.02,0xffc56e)
 }
 if(guard){
  form(0,1.763,0,.545,.172,.542,1.1,0x233b82)
  part(0,1.689,-.184,.48,.043,.42,0x151c35)
  part(0,1.775,-.289,.089,.088,.03,0xffd056)
  part(0,1,-.177,.398,.168,.035,0xffc745)
  part(.31,.915,-.46,.156,.16,.52,0x19213f)
 }else if(map===1){
  form(0,1.789,0,.534,.158,.524,1.05,0xfff7ed)
  form(0,1.897,0,.614,.133,.608,.93,0xfff8ef)
  part(0,.87,-.183,.404,.502,.035,0xcc3931)
  part(.072,1.205,-.154,.19,.075,.043,0xcf382c)
 }else if(!map){
  part(0,1.029,-.185,.081,.355,.039,0xc63544)
  part(0,1.196,-.175,.117,.074,.046,0xed5254)
  part(.148,1.114,-.167,.112,.086,.033,0x5689cd)
  part(.145,1.101,-.187,.077,.029,.017,0xeaf6ff)
 }else{
  form(0,1.78,0,.56,.134,.553,1.14,0x693e83)
  part(0,1.725,-.188,.483,.041,.376,0x3b284b)
  part(0,1.183,-.188,.311,.087,.042,0xfbc963)
  part(0,.985,-.186,.059,.228,.024,0xedd197)
 }
}
// Triangle renderer for browsers without WebGL. Also generates cached in-game views.
function software(canvas){
 const ctx=canvas.getContext('2d'), w=canvas.width,h=canvas.height,sc=h/2.32
 const frame=ctx.createImageData(w,h),data=frame.data,depth=new Float32Array(w*h)
 let mesh,last,screen
 return (yaw,pitch,f,asleep=false,open=0)=>{
  const tag=f+':'+asleep+':'+open
  if(last!==tag){mesh=robot(f,asleep,open);last=tag;screen=new Float32Array(mesh.vertices.length/9*6)}
  const {vertices:v,indices:idx}=mesh
  const cs=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
  data.fill(0);depth.fill(-10)
  for(let i=0,j=0;i<v.length;i+=9,j+=6){
   const a=v[i]*sn+v[i+2]*cs,b=v[i+3]*sn+v[i+5]*cs
   const nx=v[i+3]*cs-v[i+5]*sn,ny=v[i+4]*cp-b*sp,nz=v[i+4]*sp+b*cp
   screen[j]=w/2+sc*(v[i]*cs-v[i+2]*sn);screen[j+1]=h/2-sc*(v[i+1]*cp-a*sp);screen[j+2]=a*cp+v[i+1]*sp
   const light=.5+.5*(-.49*nx+.68*ny+.54*nz)
   const glow=105*Math.max(0,-.28*nx+.38*ny+.881*nz)**24+51*(1-Math.abs(nz))**4
   screen[j+3]=v[i+6]*(99+179*light)+glow+5
   screen[j+4]=v[i+7]*(79+198*light)+glow
   screen[j+5]=v[i+8]*(111+167*light)+glow+14
  }
  for(let l=0;l<idx.length;l+=3){
   const a=idx[l]*6,b=idx[l+1]*6,c=idx[l+2]*6
   const x=screen[a],y=screen[a+1],bx=screen[b]-x,by=screen[b+1]-y,cx=screen[c]-x,cy=screen[c+1]-y
   const area=bx*cy-by*cx
   if(Math.abs(area)<.01)continue
   const minX=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),maxX=Math.min(w-1,x+Math.max(0,bx,cx))
   const minY=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),maxY=Math.min(h-1,y+Math.max(0,by,cy))
   for(let j=minY;j<=maxY;j++)for(let i=minX;i<=maxX;i++){
    const u=((i-x)*cy-(j-y)*cx)/area,vv=(bx*(j-y)-by*(i-x))/area,t=1-u-vv
    if(u<-.0001||vv<-.0001||t<-.0001)continue
    const k=j*w+i,z=t*screen[a+2]+u*screen[b+2]+vv*screen[c+2]
    if(z<=depth[k])continue
    depth[k]=z
    for(let n=0;n<3;n++)data[k*4+n]=t*screen[a+3+n]+u*screen[b+3+n]+vv*screen[c+3+n]
    data[k*4+3]=255
   }
  }
  ctx.putImageData(frame,0,0)
 }
}
window.partyModel=(canvas,face)=>{
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 let paint
 if(!gl){canvas.width=510;canvas.height=299;paint=software(canvas)}
 else{
  const p=gl.createProgram()
  function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)}
  shader(gl.VERTEX_SHADER,`
  attribute vec3 pos,normal,tint;uniform float yaw,pitch;
  varying mediump vec3 N,col;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  vec3 turn(vec3 q){q.xz=rot(yaw)*q.xz;q.yz=rot(pitch)*q.yz;return q;}
  void main(){N=turn(normal);col=tint;vec3 q=turn(pos);gl_Position=vec4(q.x*.505,q.y*.86,-q.z*.48,1.);}`)
  shader(gl.FRAGMENT_SHADER,`
  precision mediump float;varying mediump vec3 N,col;
  void main(){vec3 n=normalize(N);float d=.5+.5*dot(n,vec3(-.49,.68,.54));
  float spec=.46*pow(max(0.,dot(n,vec3(-.28,.38,.881))),28.)+.19*pow(1.-abs(n.z),4.);
  gl_FragColor=vec4(col*(vec3(.39,.31,.44)+vec3(.7,.78,.65)*d)+spec+vec3(.02,0.,.05),1.);}`)
  gl.linkProgram(p);gl.useProgram(p);gl.enable(gl.DEPTH_TEST)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  for(const [i,name] of ['pos','normal','tint'].entries()){
   const location=gl.getAttribLocation(p,name)
   gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,3,gl.FLOAT,false,36,i*12)
  }
  const u=gl.getUniformLocation(p,'yaw'),v=gl.getUniformLocation(p,'pitch')
  let len,last
  paint=(yaw,pitch,f,sleep,jaw)=>{
   if(last!==f+':'+jaw){
    const mesh=robot(f,sleep,jaw)
    gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW)
    len=mesh.indices.length;last=f+':'+jaw
   }
   gl.uniform1f(u,yaw);gl.uniform1f(v,pitch)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.drawElements(gl.TRIANGLES,len,gl.UNSIGNED_SHORT,0)
  }
 }
 let yaw=.23,pitch=.065,hold=null,sway=true,prev,time=0
 canvas.onpointerdown=e=>{hold=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);sway=false}
 canvas.onpointermove=e=>{if(hold){yaw-=(e.clientX-hold[0])*.021;pitch=Math.min(.55,Math.max(-.55,pitch+(e.clientY-hold[1])*.012));hold=[e.clientX,e.clientY]}}
 canvas.onpointerup=canvas.onpointercancel=()=>hold=null
 canvas.ondblclick=()=>{yaw=0;pitch=.1;sway=true}
 function draw(t){
  if(!canvas.isConnected){gl?.getExtension('WEBGL_lose_context')?.loseContext();return}
  requestAnimationFrame(draw)
  if(!canvas.getClientRects().length)return
  const f=face(),jaw=(t%3800<180||t%3800>310&&t%3800<480)?.082:0
  const k=[f,yaw,pitch,jaw].join()
  if(k===prev&&(!sway||t-time<(gl?15:38)))return
  time=t;prev=k;paint(yaw+(sway?Math.sin(t*.0014)*.31:0),pitch,f,false,jaw)
 }
 requestAnimationFrame(draw);return true
}
// Original robot geometry. Coordinates in model space, Y up, positive Z towards the lens.
const palette=[0x35e6bf,0xffc622,0xff6395,0xa78aff,0x5ec6ff,0xf72729]
const costumes=['西部牛仔','飛行冒險','夜更偵探','街頭忍者','原裝']
function robot(f,sleep=false,jaw=0){
 const paint=palette[f%6],outfit=Math.floor(f/24),m=Math.floor(f/6)%4
 const dark=0x242239,steel=0x474257,trim=0x9691a6,black=0x100f1b,gold=0xffb52e,white=0xfff8ed
 const verts=[],indices=[]
 const PI=Math.PI
 function part(x,y,z,a,b,c,col,type=0,rot=0,lean=0){
  const si=Math.sin(rot),co=Math.cos(rot),ss=Math.sin(lean),cc=Math.cos(lean)
  const rows=type===1?5:type===2?5:8,n=type===2?8:type===1?16:12,start=verts.length/9
  for(let j=0;j<=rows;j++){
   const v=PI*j/rows
   const height=type?[1,1,.80,-.80,-1,-1][j]:Math.cos(v)
   const r=type?[0,.87,1,1,.87,0][j]:Math.sin(v)
   for(let i=0;i<n;i++){
    const u=2*PI*i/n
    let ax=Math.sin(u),az=Math.cos(u)
    if(type===2){ax=[.82,1,1,.82,-.82,-1,-1,-.82][i];az=[1,.78,-.78,-1,-1,-.78,.78,1][i]}
    const tapered=type===3?1-height*.06:1
    const X=ax*r*a*tapered,Y=height*b,Z=az*r*c*tapered
    const nx=type?ax*[0,.23,1,1,.23,0][j]:X/a/a
    const nz=type?az*[0,.23,1,1,.23,0][j]:Z/c/c
    const ny=type?[1,1,.12,-.12,-1,-1][j]:Y/b/b
    const norm=1/Math.hypot(nx,ny,nz)
    verts.push(x+X*co-(Y*cc-Z*ss)*si,y+X*si+(Y*cc-Z*ss)*co,z+Z*cc+Y*ss,
    (nx*co-(ny*cc-nz*ss)*si)*norm,(nx*si+(ny*cc-nz*ss)*co)*norm,(nz*cc+ny*ss)*norm,
    (col>>16)/255,((col>>8)&255)/255,(col&255)/255)
    if(j){
     const k=start+j*n+i,l=start+j*n+(i+1)%n
     indices.push(k,l,l-n,k,l-n,k-n)
    }
   }
  }
 }
 const box=(x,y,z,a,b,c,col,rot=0)=>part(x,y,z,a,b,c,col,2,rot)
 const cyl=(x,y,z,a,b,c,col,rot=0)=>part(x,y,z,a,b,c,col,1,rot)
 const orb=(x,y,z,a,b,c,col,rot=0)=>part(x,y,z,a,b,c,col,0,rot)
 const stud=(x,y,z,s,col)=>part(x,y,z,s,s*.4,s,col,1,0,PI/2)
 // Rounded shell and wedge limbs, shaped to the supplied enamel pin.
 function lathe(x,y,profile,col,angle=0){
  const n=32,start=verts.length/9,si=Math.sin(angle),co=Math.cos(angle)
  for(let j=0;j<profile.length;j++){
   const [height,r,ny=0]=profile[j],l=Math.sqrt(1-ny*ny)
   for(let i=0;i<n;i++){
    const u=i*PI*2/n,a=Math.sin(u),b=Math.cos(u)
    verts.push(x+co*a*r-si*height,y+si*a*r+co*height,b*r,l*a*co-si*ny,l*a*si+co*ny,b*l,(col>>16)/255,((col>>8)&255)/255,(col&255)/255)
    if(j){
     const k=start+n*j+i,m=start+n*j+(i+1)%n
     indices.push(k,m,m-n,k,m-n,k-n)
    }
   }
  }
 }
 const cap=[]
 for(let j=0;j<=16;j++){
  const a=PI*j/32
  cap.push([.33+.677*Math.cos(a),.518*Math.sin(a),Math.cos(a)])
 }
 cap.push([.218,.518],[.197,.501,-.5],[.197,0,-1])
 lathe(0,0,cap,paint)
 lathe(0,0,[[.20,.515],[.155-jaw,.515]],black)
 lathe(0,-jaw,[[.16,.518],[.145,.532],[-.065,.532]],paint)
 lathe(0,-jaw,[[-.063,.534],[-.092,.534]],black)
 lathe(0,-jaw,[[-.092,.53],[-.50,.53],[-.552,.511,-.35],[-.57,.48,-.84],[-.57,0,-1]],paint)
 lathe(0,-jaw,[[-.54,.523],[-.568,.509],[-.58,.47,-.7],[-.58,0,-1]],dark)
 for(const s of [-1,1]){
  const ex=s*.285
  orb(ex,.448,.43,.249,.247,.128,black)
  if(sleep){
   orb(ex,.448,.439,.224,.224,.131,paint)
   box(ex,.42,.581,.124,.018,.015,black,-s*.06)
  }else{
   orb(ex,.448,.459,.209,.209,.127,0xfff9e9)
   const off=m===0?0:m===1?s*-.064:m===2?.07:0
   orb(ex+off,.458+(m===3?.07:0),.58,.058,.06,.023,black)
   if(m===1||m===2)box(ex,.62,.588,.198,.026,.015,dark,m===1?s*.28:-s*.19)
  }
  const limb=[[.076,0,1],[.048,.143,.3],[-.045,.145],[-.39,.043,-.25],[-.43,.025,-.5],[-.449,0,-1]]
  lathe(s*.522,-.154,limb,paint,1.28*s)
  lathe(s*.282,-.568,limb,paint,.25*s)
 }
 if(outfit===4)return {vertices:new Float32Array(verts),indices:new Uint16Array(indices)}
 // Interchangeable jackets, accessories and headgear
 
 const fabric=[0x253e63,0x564347,0x955334,0x28254c][outfit]
 for(const s of [-1,1]){
  box(s*.38,-.444,.358,.163,.169,.094,fabric,-s*.14)
  stud(s*.418,-.46,.462,.043,gold)
 }
 const hatStart=verts.length
 if(outfit===0){
  const leather=0x843628
  cyl(0,.535,0,.857,.053,.676,0x431e26)
  cyl(0,.57,0,.86,.04,.685,leather)
  part(0,.727,0,.534,.216,.45,leather,3)
  cyl(0,.66,0,.542,.071,.468,0x48212a)
  for(const s of [-1,1]){stud(s*.234,.656,.429,.038,gold);box(s*.147,-.368,.501,.175,.046,.044,0xf15721,s*.25)}
  stud(0,.665,.477,.10,gold);stud(0,.672,.516,.047,0xffe16c)
  box(.039,-.496,.536,.058,.127,.046,0xff7029,.3)
 }else if(outfit===1){
  orb(0,.499,0,.624,.323,.52,0x21558a)
  cyl(0,.551,0,.636,.06,.53,0x35283e)
  for(const s of [-1,1]){
   stud(s*.199,.628,.49,.172,gold);stud(s*.199,.628,.554,.138,0x2d526d)
   stud(s*.18,.665,.606,.05,0x58ecff)
   orb(s*.632,.36,0,.111,.192,.18,0x234f88)
   for(let i=0;i<3;i++)orb(s*(.823-.036*i),.56-.084*i,0,.222-.029*i,.055,.048,gold,s*(.62-i*.09))
  }
  box(0,-.35,.477,.34,.071,.05,0xff4055)
  box(-.6,-.287,-.2,.38,.07,.064,0xff4055,-.36)
 }else if(outfit===2){
  orb(0,.505,0,.631,.313,.55,0x904628)
  cyl(0,.558,.235,.647,.042,.552,0x542636)
  cyl(0,.819,0,.098,.05,.098,gold)
  for(const s of [-1,1]){
   box(s*.116,-.421,.544,.125,.081,.046,0xc33148,s*.36)
   box(s*.225,.697,.364,.033,.101,.057,0x582a24,s*.31)
  }
  stud(.285,.448,.50,.262,gold);stud(.285,.448,.536,.226,0xcefcff)
  stud(.234,.45,.64,.073,black)
  box(.53,.16,.48,.032,.215,.034,gold,.40)
 }else{
  cyl(0,.495,0,.648,.103,.551,0x292438)
  cyl(0,.568,0,.655,.036,.558,0xad66ff)
  box(0,.484,.54,.14,.076,.026,trim)
  stud(0,.48,.573,.044,black)
  for(const s of [-1,1])box(s*.618,.708,-.15,.078,.254,.08,dark,-s*.48)
  box(0,-.33,.47,.466,.084,.081,0x61279e)
  box(.462,-.117,-.3,.459,.079,.057,0x9833ce,.59)
 }
 for(let i=hatStart;i<verts.length;i+=9)if(verts[i+1]>.31&&verts[i+2]<.80&&!(outfit===2&&verts[i+1]<=.46&&verts[i+2]>.52)){
  verts[i+1]+=.224
 }
 return {vertices:new Float32Array(verts),indices:new Uint16Array(indices)}
}
;(()=>{
'use strict'
const $=s=>document.querySelector(s), root=$('#party')
if(!root||root.dataset.active)return
root.dataset.active=1
const online='https://party-game.jnch9513.workers.dev', local='http://localhost:3210'
const lan=location.port==='3210', isPC=!lan||location.hostname==='localhost'||location.hostname==='127.0.0.1'
const iconPaths={
 tv:'<rect x="2" y="4" width="20" height="14" rx="3"/><path d="M8 21h8M12 18v3M9 11h4M11 9v4M16 10h.1M17.5 12h.1"/>',
 phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 5h4M11 19h2"/>',
 game:'<path d="M8 6h8c4 0 4.6 4 5.8 10q.2 5-4 2l-3-3H9l-3 3q-4 3-4-2C3 10 4 6 8 6ZM6 11h4M8 9v4M15 11.5h.1M17.5 9.5h.1"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17h.01"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5"/>',
 full:'<path d="M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
 wifi:'<path d="M2 8q10-8 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 19h.1"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
 people:'<circle cx="9" cy="8" r="4"/><path d="M2 20q0-6 7-6t7 6M16 5q6 3 0 6M18 15q4 1 4 5"/>',
 home:'<path d="m2 11 10-9 10 9M5 9v12h14V9M10 21v-7h4v7"/>',
 star:'<path d="m12 2 3 6.5 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',
 play:'<path d="M6 3v18l14-9Z" fill="currentColor"/>'
}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[n]+'</svg>'
const button=(id,label,icon='',style='')=>'<button data-act="'+id+'" class="'+style+'">'+(icon?ic(icon):'')+label+'</button>'
const round=(id,icon,label)=>'<button data-act="'+id+'" title="'+label+'" aria-label="'+label+'" class="round">'+ic(icon)+'</button>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const colors=['#51f2c5','#ffd03b','#ff729b','#a892ff','#71cdfa','#f72729'], colNames=['薄荷綠','檸檬黃','蜜桃粉'], acts=['彈跳','搖擺','瞓覺'], zones=['魚蛋檔','燒賣檔','糖水舖','茶餐廳']
const thumbnails=new Map()
function jelly(f=0){
 if(!thumbnails.has(f)){
  const c=document.createElement('canvas');c.width=c.height=144
  software(c)(.17,.09,f);thumbnails.set(f,c.toDataURL())
 }
 return '<img alt="" class="jelly" src="'+thumbnails.get(f)+'">'
}
let sound=localStorage.sfx!=='off',audio, state, mode='home',face=0,ip, screen='',pending=false,epoch=0,noticeTimer,delay=0,selected=-1,fail=false,next=0,modal='',stamp=0,lastBeat=-1
let device=localStorage.partyPlayer
if(!device){device=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');localStorage.partyPlayer=device}
function beep(freq=520,len=.09){
 if(!sound||!audio||audio.state!=='running')return
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='sine';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*1.5,audio.currentTime+len)
 g.gain.setValueAtTime(.068,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+len)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+len)
}
// Short mechanical effects with a shared noise sample. Respects the mute toggle.
let noiseSample
function fxSound(type,pan=0){
 if(!sound||!audio||audio.state!=='running')return
 if(!noiseSample){
  noiseSample=audio.createBuffer(1,Math.floor(audio.sampleRate*.32),audio.sampleRate)
  const data=noiseSample.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }
 const burst=(hz,len,volume,offset=0)=>{
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  src.buffer=noiseSample;filter.type='lowpass'
  const at=audio.currentTime+offset
  filter.frequency.setValueAtTime(hz,at)
  filter.frequency.exponentialRampToValueAtTime(hz*.23,at+len)
  gain.gain.setValueAtTime(volume,at)
  gain.gain.exponentialRampToValueAtTime(.0001,at+len)
  src.connect(filter);filter.connect(gain)
  if(audio.createStereoPanner&&pan){const p=audio.createStereoPanner();p.pan.value=pan;gain.connect(p);p.connect(audio.destination)}
  else gain.connect(audio.destination)
  src.start(at);src.stop(at+len)
 }
 if(type==='bang'){burst(5300,.1,.32);burst(700,.3,.82);burst(3800,.07,.12,.17)}
 if(type==='click'){burst(4700,.055,.18);burst(1900,.08,.15,.06)}
 if(type==='take'){burst(2200,.16,.13);burst(5800,.08,.09,.09)}
 if(type==='step')burst(640,.14,.079)
}
function toast(t){$('#notice').textContent=t;$('#notice').classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').classList.remove('on'),3400)}
root.innerHTML='<div id="top"></div><div id="stage"></div><div id="warning"></div><dialog></dialog><div role="status" id="notice"></div>'
const dialog=$('dialog')
function popup(title,body,type=''){
 modal=type
 dialog.innerHTML=round('close','close','關閉')+'<h2>'+title+'</h2>'+body
 if(!dialog.open)dialog.showModal()
 pausePractice()
 dialog.scrollTop=0
}
function close(){dialog.close();modal=''}
function topbar(){
 const host=state?.host&&!state.demo
 $('#top').innerHTML='<div>'+ (mode==='home'?button('help','玩法教學','help','small glass'):round('exit','home','返回主畫面'))+(host?button('network',lan?'區域網絡':'網上伺服器',lan?'wifi':'globe','small glass'):'')+'</div><div>'+(host&&state.phase==='play'?button('manage','玩家','people','small glass'):'')+(mode!=='home'?round('help','help','玩法教學'):'')+round('sound',sound?'sound':'mute',sound?'關閉音效':'開啟音效')+(document.fullscreenEnabled?round('full','full','全螢幕'):'')+'</div>'
}
function home(){
 clearRecap();watchingMatch=''
 run?.stop();run=null;epoch++;state=null;keepAwake();mode='home';screen='';close();sessionStorage.removeItem('partySeat')
 history.replaceState(null,'',location.pathname);topbar()
 fail=false;$('#warning').innerHTML=''
 $('#stage').className='home'
 $('#stage').innerHTML='<img class="logo" src="/logo.svg" alt="扮嘢大作戰"><div class="tag">扮工偷嘢，邊個捉到你？</div><div class="menu">'+(isPC?button('host','開房做主持','tv','gold big'):'')+button('join','加入房間','phone','white big')+'<div class="quick">'+button('demo','單人試玩','game','small glass')+button('training','新手練習','star','small glass')+'</div>'+'</div>'
}
function preview(){
 return '<div class="preview"><canvas width="700" height="410" aria-label="拖動旋轉 3D 角色"></canvas><div class="avatar"></div></div><div class="appearance">'+colors.map((c,i)=>'<button type="button" data-act="color:'+i+'" aria-label="'+(colNames[i]||['紫色','藍色','紅色'][i-3])+'" style="background:'+c+'"></button>').join('')+button('mood','換表情','','sub')+'</div><div class="suits">'+[4,0,1,2,3].map(i=>button('suit:'+i,costumes[i])).join('')+'</div>'
}
function avatar(){
 const canvas=$('.preview canvas')
 if(!canvas)return
 if(!canvas.dataset.done){
  canvas.dataset.done='1'
  if(window.partyModel?.(canvas,()=>face))$('.avatar').hidden=true
  else canvas.hidden=true
 }
 $('.avatar').innerHTML=jelly(face,Math.floor(face/6))
 document.querySelectorAll('.suits button').forEach((el,i)=>el.classList.toggle('active',[4,0,1,2,3][i]===Math.floor(face/24)))
 document.querySelectorAll('.appearance button').forEach((el,i)=>el.classList.toggle('active',i===face%6))
}
function editProfile(){
 face=me().face
 popup('我的角色','<form class="edit">'+preview()+'<label>暱稱<input required maxlength="10" id="editName" value="'+esc(me().name)+'"></label>'+button('submit','儲存','','gold')+'</form>')
 avatar()
}
function joinForm(code=''){
 mode='join';face=localStorage.partyFace===undefined?101:Number(localStorage.partyFace);topbar()
 $('#stage').className='center'
 $('#stage').innerHTML='<form class="card join"><h1>加入房間</h1>'+preview()+'<label>房號<input required id="code" autocapitalize="characters" autocomplete="off" maxlength="5" placeholder="5 位房號" value="'+esc(code)+'"></label><label>暱稱<input required id="nick" maxlength="10" autocomplete="off" placeholder="你叫咩名？" value="'+esc(localStorage.partyNick||'')+'"></label><details id="return"><summary>轉網絡後返原位</summary><input id="pin" placeholder="舊畫面嘅 6 位回房碼" inputmode="numeric" maxlength="6" value="'+esc(sessionStorage.oldPin||'')+'"></details>'+button('submit','入場','play','gold')+'</form>'
 avatar()
}
const rules=[
 '保安靠行為認人。小偷偷普通貨 +2、金貨 +3，偷過又逃脫 +2。',
 '全員扮員工。每 30 秒重新鬥偷貨，總件數最多贏。誤射 NPC 會上銬及曝光 30 秒。',
 '只得獵人有槍。其他人輪流去唔同工位扮工，避過追捕。'
]
function help(){
 popup('點樣玩？','<section>主持揀模式、人數上限同場景，大家用手機掃碼。入場後會換上同 NPC 一樣嘅制服。<h3>神偷爭霸 · 件數決勝</h3>'+rules[1]+' 每次轉枱先可以再偷，每件貨計一件，被擊倒都保留紀錄。每段結束，冇偷嘢嘅人全部出局。人人有偷就淘汰該段最低嘅一個，同分最低一齊留低。最尾一段直接結算，同分並列。<br>每人有 1 發子彈，每偷滿 2 件補 1 發，最多儲 2 發。撳「拔槍」再射擊。擊倒對手唔加分。上銬期間可以走同偷，唔可以射。<h3>保安捉賊</h3>'+rules[0]+'<h3>獵人追蹤</h3>'+rules[2]+' 對準工位長按，做過嘢又生還加 5 分。<h3>追捕規則</h3>保安同獵人按人數輪流做。捉到一個 +3，捉晒另加 3。射空或射錯都扣彈。彈數係被追人數加 2，5 個起加 3。22 秒冇偷或冇轉工位就吹口哨。<h3>操作</h3>左邊搖桿行路，拖畫面轉身。行近黃點，對準企定長按一秒。電腦用 WASD 行、方向鍵轉視角、空白鍵行動、F 切換。'+(state?.pin?pinInfo():'')+'</section>'+button('close','明白','','gold'))
}
let map=0,cap=6,kind=1
const kinds=id=>'<div class="maps kinds">'+[1,0,2].map(i=>button('kind:'+i,modes[i],'',id===i?'active':'')).join('')+'</div><p class="rules">'+rules[id]+'</p>'
const maps=(id)=>'<div class="maps">'+plans.map((m,i)=>button('map:'+i,m.name,'',id===i?'active':'')).join('')+'</div>'
const capacity=(n,lower=2)=>'<label class="capacity">人數上限<select aria-label="人數上限" id="cap">'+Array.from({length:13-lower},(_,i)=>'<option value="'+(lower+i)+'" '+(lower+i===n?'selected':'')+'>'+(lower+i)+' 人</option>').join('')+'</select></label>'
const info=(n,k)=>{const b=balance(n,k);return (k===1?'全員有槍 · 每人 1 發起':(k===2?'1 獵人 · '+(n-1)+' 員工':'1 保安 · '+(n-1)+' 小偷')+' · '+b.ammo+' 發子彈')+' · '+b.duration/1000+' 秒'}
function hostMenu(){
 popup('開房做主持',kinds(kind)+maps(map)+capacity(cap)+'<p id="balance">滿房　'+info(cap,kind)+'</p>'+button(lan?'online':'create','網上伺服器','globe','gold')+'<p>朋友可以用 Wi-Fi 或流動數據加入。</p>'+button(lan?'create':'lan','區域網絡','wifi','white')+'<p>同一個 Wi-Fi，斷咗外網都玩到。</p>','settings')
}
function solo(){
 popup('單人試玩',kinds(kind)+maps(map)+(kind===1?button('try:2','挑戰 3 個電腦對手','game','gold')+'<p>長按偷取，撳「拔槍」切換。每偷兩件補一發。</p>':button('try:1',kind===2?'扮員工':'做小偷','game','gold')+button('try:0',kind===2?'做獵人':'做保安','search','white')+'<p>1 個追捕者，3 個目標，5 發子彈。扮員工或做小偷時，單獨挑戰電腦。</p>'),'solo')
}
function network(){
 const move=!!state?.transfer
 const msg=move?'<p>保留已完成回合嘅分數，今局由頭玩。請先叫大家記低手機嘅<strong>回房碼</strong>，再掃新 QR Code，用原名同回房碼入場。</p>':''
 if(lan)popup('轉去網上伺服器',msg+button('online','開網上房間','globe','gold'),'network')
 else popup('區域網絡',msg+'<section><h3>第一次用</h3>趁有網絡，先喺主持電腦裝好 Node.js 20 或以上，再下載同解壓遊戲包。<a href="/party-kit.zip" download>下載區域網絡遊戲包</a><h3>每次開房</h3>Windows 雙擊 Start.cmd，macOS 或 Linux 喺解壓後嘅資料夾執行 <code>node server.mjs</code>。保持視窗開啟，所有人連同一個 Wi-Fi。</section>'+button('local',move?'轉去本機繼續':'已啟動，開本機房間','wifi','gold')+'<p>如果連唔到，請先啟動本機伺服器。</p>','network')
}
function switchTo(url){
 const data=state?.transfer||{players:[],round:0,map,cap,kind}
 const hash=data?'#move='+encodeURIComponent(JSON.stringify(data)):'#create'
 window.open(url+'/'+hash,'_blank','noopener,noreferrer')
}
function QR(url){
 if(!window.PartyQR)return ''
 const qr=new window.PartyQR(-1,0);qr.addData(url);qr.make()
 const n=qr.getModuleCount();let path=''
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path+='M'+x+' '+y+'h1v1h-1Z'
 return '<svg class="qr" role="img" aria-label="掃碼入房" viewBox="-4 -4 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><path d="'+path+'" fill="#140c2e"/></svg>'
}
const invite=()=> (lan?ip:location.origin)+'/?room='+state.code
const me=()=>state.players.find(p=>p.id===state.me)
const pinInfo=()=>'<small class="pin">轉網絡用嘅回房碼　<b>'+state.pin+'</b></small>'
function roster(manage=false){
 return '<div class="roster">'+state.players.map(p=>'<div>'+jelly(p.face,Math.floor(p.face/6))+'<span>'+esc(p.name)+(p.away?' · 待回房':'')+(p.id===state.me?' (你)':'')+'</span>'+(manage?round('kick:'+p.id,'close','踢走 '+esc(p.name)):'')+'</div>').join('')+'</div>'
}
function lobby(){
 const n=state.players.length,host=state.host
 if(lan&&host&&!state.ips.includes(ip))ip=state.ips[0]
 const ready=n>=2&&!state.players.some(p=>p.away)
 return '<div class="card lobby '+(host?'':'slim')+'">'+(host?'<div class="scan"><h2>掃碼加入</h2>'+(lan&&!ip?'<p>搵唔到區域網絡 IP，請連接 Wi-Fi。</p>':QR(invite()))+'<div class="roomcode">'+state.code+'</div>'+button('copy','複製邀請連結','copy','sub')+(lan&&ip?'<select aria-label="本機 IP" id="ip">'+state.ips.map(x=>'<option '+(x===ip?'selected':'')+'>'+x+'</option>').join('')+'</select>':'')+'</div>':'')+'<div class="list"><h2>'+(host?'等緊大家入場':'已入房 · '+state.code)+'</h2><p>'+n+' / '+state.cap+' 位玩家</p>'+(host?kinds(state.kind)+maps(state.map)+capacity(state.cap,Math.max(2,n))+'<p class="setup">'+(n<2?'滿房　':'開局　')+info(n<2?state.cap:n,state.kind)+'</p>':'<p>'+modes[state.kind]+' · '+plans[state.map].name+'</p><p class="rules">'+rules[state.kind]+'</p>')+(n?roster(host):'<div class="empty">'+jelly(101)+'<p>等緊第一位玩家…</p></div>')+(host?'<button class="gold" data-act="start" '+(ready?'':'disabled')+'>'+ic('play')+(ready?(state.round&&state.round<n?'繼續遊戲':'開始遊戲'):n<2?'至少 2 人開局':'等緊玩家回房')+'</button>':button('edit','改名同造型','','white')+'<p>等主持開局</p>'+pinInfo())+'</div></div>'
}
let prediction
try{prediction=JSON.parse(sessionStorage.guess||'null')}catch{}
function revealGuess(s){
 if(s.phase!=='result'||prediction?.match!==s.match||prediction.me!==s.me)return ''
 const person=s.players.find(p=>p.slot===prediction.slot)
 return '<p class="guessLine">'+(person?'估中！你揀嘅係 '+esc(person.name):'睇走眼喇！你揀嘅係 NPC')+'</p>'
}
let watchingMatch='',recapTimer,recapMatch='',recapType=''
const spectator=s=>s.host||!!(me()?.hit&&watchingMatch===s.match)
function clearRecap(){
 clearTimeout(recapTimer);$('#recap')?.remove();recapType=recapMatch=''
}
function recapture(s,end){
 const p=me(),[title,why]=verdict(s,p)
 const op=s.training?'challenge':end?'report':'spectate'
 if(recapMatch===s.match&&recapType===op)return
 clearRecap();recapType=op;recapMatch=s.match
 const panel=document.createElement('div')
 panel.id='recap';panel.setAttribute('role','alertdialog');panel.setAttribute('aria-label',title)
 const next=s.training?'挑戰電腦對手':end?'查看成績表':'開始觀戰'
 const btn=s.demo?'再試一局':''
 const details=s.training&&s.reason==='訓練完成'?'已識移動、偷取同射擊':p&&!p.detective?(s.kind===2?'扮工 '+p.count+' 次':'已偷 '+p.count+' 件')+'　·　命中 '+p.kills+' 人':modes[s.kind]
 panel.innerHTML='<section><div class="ticket">'+(end?(s.training?'新手練習':p?.hit?'回合結束　/　'+esc(s.reason):modes[s.kind]+'　/　回合結束'):'你已出局　/　仲有 '+s.remaining+' 人')+'</div><h2>'+esc(title)+'</h2><p>'+esc(why)+'</p><strong>'+details+'</strong>'+revealGuess(s)+button(op,next,'play','gold')+(btn?button('retry',btn,'game','glass small')+button('exit','返回主畫面','','backHome'):'')+(end&&!s.demo?'<small>3 秒後顯示成績同投票</small>':'')+'</section>'
 root.appendChild(panel)
 run?.freeze()
 if(end&&!s.demo)recapTimer=setTimeout(()=>{clearRecap();render()},2700)
 beep(p?.hit?165:765,.26)
}
function result(){
 const s=state,free=s.kind===1,hunt=s.kind===2,end=free||s.round>=s.players.length||s.demo
 const ranked=[...s.players].sort((a,b)=>b.score-a.score),top=ranked[0]?.score||0
 const title=free?'神偷爭霸':modes[s.kind]+' · 第 '+s.round+' 回合'
 const winners=ranked.filter(p=>p.score===top).map(p=>esc(p.name))
 const personal=me()?.hit?verdict(s,me()):null
 const win=top===0?'今局冇人得分':(end?'冠軍':'暫時領先')+'　'+winners.join('、')+(free?'　'+top+' 件':'')
 // Show one earned highlight without breaking tied rankings.
 const feats=[]
 const badge=(key,label,unit)=>{
  const max=Math.max(...s.players.map(p=>p[key]||0))
  const leaders=s.players.filter(p=>p[key]===max)
  if(max&&leaders.length===1)feats.push('<span><b>'+label+'</b> '+esc(leaders[0].name)+' · '+max+unit+'</span>')
 }
 badge('count',hunt?'最勤力員工':'快手神偷',hunt?' 次':' 件')
 badge('kills','神射手',' 人')
 badge('errors','誤射王',' 次')
 const highlights=feats.length?'<div class="badges">'+feats.join('')+'</div>':''
 const votes=a=>s.players.filter(p=>p.vote===a).length
 const answer=me()?.vote,nextLabel=end?'再玩一場':'下一回合'
 const tally='<div class="vote"><div id="voteClock"></div><div class="maps">'+['again','back'].map((a,i)=>{
  const label=(i?'返回大堂':nextLabel)+'　'+votes(a)+'/'+s.players.length
  return s.host?'<strong>'+label+'</strong>':button('vote:'+a,label,'',answer===a?'active':'')
 }).join('')+'</div></div>'
 return '<div class="card result report"><div class="fileline"><b>第 '+s.round+' 局　/　'+s.code+'</b><span>'+plans[s.map].name+'</span></div><h1>'+title+'</h1><p>'+esc(s.reason)+' · 全場 '+s.guesses.length+' 槍 · 誤射 '+s.players.reduce((n,p)=>n+p.errors,0)+' 次</p>'+(personal?'<p class="lossLine">'+esc(personal.join(' · '))+'</p>':'')+revealGuess(s)+'<h3>'+win+'</h3>'+highlights+'<table><thead><tr><th>玩家</th><th>'+(hunt?'扮工':'偷取')+'</th><th>命中</th><th>誤射</th><th>狀態</th>'+(free?'':'<th>總分</th>')+'</tr></thead><tbody>'+ranked.map(p=>'<tr class="'+(p.id===s.me?'mine':'')+'"><td>'+jelly(p.face)+'<b>'+esc(p.name)+'</b></td><td>'+(p.detective?'—':p.count)+'</td><td>'+p.kills+'</td><td>'+p.errors+'</td><td><span class="'+(p.detective?'blue':!p.hit?'green':p.reason.includes('出局')?'amber':'red')+'">'+(p.detective?(hunt?'獵人':'保安'):p.reason||'生還')+'</span></td>'+(free?'':'<td>'+p.score+'</td>')+'</tr>').join('')+'</tbody></table>'+(s.demo?button('demo','再試一次','game','gold')+button('exit','返回主畫面','','sub'):tally+(s.host?'<div class="hostActions">'+button('start',nextLabel,'play','gold')+button('lobby','返回大堂','','white')+'</div>':pinInfo()))+'</div>'
}
setInterval(()=>{
 const el=$('#voteClock')
 if(!el||state?.phase!=='result')return
 const t=Math.ceil((state.voteTime-Date.now()+stamp)/1000)
 const n=state.players.filter(p=>p.vote==='again').length
 const decision=n>state.players.length/2?'夠票再玩 · '+t+' 秒後開局':state.players.some(p=>p.vote)?'暫時未夠票 · '+t+' 秒後返大堂':'投票仲有 '+t+' 秒 · 過半票就繼續'
 el.textContent=t>0?decision:'投票結束 · 等主持決定'
 document.querySelectorAll('[data-act^="vote:"]').forEach(b=>b.disabled=t<=0)
},150)
function render(sentPose){
 const s=state
 if(recapMatch&&recapMatch!==s.match)clearRecap()
 if(s.phase==='result'&&mode==='play'&&run&&run.match===s.match){recapture(s,true);mode='recap';return}
 if(['report','challenge'].includes(recapType)&&s.phase==='result')return
 if(s.phase==='lobby'&&['play','recap'].includes(mode))toast('主持已中止今局，返回大堂')
 if(s.phase==='play'&&mode==='result')toast('新一局即將開始，留意倒數同身份')
 if(s.phase==='lobby'&&mode==='result')toast('回到大堂，可以揀下一場模式')
 if(s.phase==='closed'){home();return}
 mode=s.phase
 if(!dialog.open){kind=s.kind;map=s.map;cap=s.cap}
 const key=[s.kind,s.map,s.cap,s.code,s.match,mode,watchingMatch,mode==='play'?'':JSON.stringify(s.players),ip].join('|')
 if(key!==screen){
  run?.stop();run=null
  if(s.phase!=='lobby'&&$('dialog .edit'))close()
  screen=key;selected=-1;lastBeat=-1;topbar();keepAwake()
  $('#stage').className=mode==='play'?'playing':'center'
  $('#stage').innerHTML=mode==='lobby'?lobby():mode==='result'?result():matchUI()
  if(mode==='play'){sent='';startMatch()}
  if(mode==='result'&&!s.players.some(p=>p.vote))beep(860,.35)
 }
 if(mode==='play'){
  if(me()?.hit&&!spectator(s)){recapture(s,false);return}
  run?.sync(s,sentPose)
 }
}

let polling=false,actionBusy=false,version=0
function warn(b){
 if(fail===b)return
 fail=b
 $('#warning').innerHTML=b?'連線中斷，正嘗試重連…'+(state?.pin?'　回房碼 '+state.pin:''):''
}
async function request(op,data={}){
 const watching=op==='watch'||op==='sync'

 if(watching&&(actionBusy||polling))return
 if(!watching&&actionBusy)return
 if(watching)polling=true
 else {actionBusy=true;version++}
 const own=version,session=epoch,before=Date.now()
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),5000)
 try{
  const packet={op,code:state?.code,token:state?.token,match:state?.match,device,...data}
  const offline=(op==='demo'||offlinePractice.owns(state))&&typeof crypto.randomUUID==='function'
  const out=offline?await offlinePractice.send(packet):await (await fetch('/api/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(packet),signal:controller.signal})).json()
  if(session!==epoch||version!==own)return
  warn(false)
  if(out.error){
   if(!state&&location.hash&&!dialog.open)home()
   if(out.error.includes('回房碼')&&$('#return'))$('#return').open=true
   if(watching&&/已離開|已關閉|請輸入 5 位房號/.test(out.error)){const old=state.code;localStorage.removeItem('seat-'+old);home();if(code)joinForm(old)}
   else if(watching){next=Date.now()+1000;if(!out.error.includes('回合已更新'))warn(true)}
   toast(/D1_|SQLITE|database/i.test(out.error)?'房間暫時繁忙，請再試':out.error);return
  }
  if(!watching&&!['take','work','fire'].includes(op)||state?.phase&&state.phase!==out.phase&&modal!=='network')close()
  if(op==='take'&&run&&out.phase==='play'){
   run.ownTake(out.events?.at(-1)?.t)
   fxSound('take');beep(1080,.22)
   if(out.kind===2)run.status('扮工成功 · 下一次要轉工位')
   else run.status(out.kind===1&&out.private.count%2===0?'得手！補充子彈':'得手！轉個位置再偷')
  }
  state=out
  stamp=Date.now()-Math.min(350,(Date.now()-before)/2)
  if(op==='join'||op==='edit')localStorage.partyNick=data.name
  if(state.pin&&sessionStorage.oldPin!==state.pin)sessionStorage.oldPin=state.pin
  if(state.pin&&String(me().face)!==localStorage.partyFace)localStorage.partyFace=me().face
  if(!watching&&['join','create','demo'].includes(op)&&state.phase!=='closed'){
   sessionStorage.partySeat=JSON.stringify({code:state.code,token:state.token})
   if(!state.host&&!state.demo)localStorage['seat-'+state.code]=state.token
   if(location.hash)history.replaceState(null,'',location.pathname)
  }
  render(data.pose)
  next=mode==='play'?Math.max(Date.now()+18,before+(offline?45:lan?70:125)):Date.now()+(mode==='lobby'?800:500)
 }catch(e){
  if(session!==epoch||version!==own)return
  if(e instanceof TypeError&&!String(e).includes('fetch')&&state?.phase){console.error(e)}
  sent='';if(state)warn(true)
  else {if(location.hash&&!dialog.open)home();toast('連唔到伺服器，請檢查網絡再試')}
  next=Date.now()+1000
 }finally{
  clearTimeout(timeout)
  if(watching)polling=false
  else actionBusy=false
 }
}
let sent='',lastSend=0
setInterval(()=>{
 if(!state||state.demo&&(state.phase==='result'||dialog.open)||Date.now()<next||document.hidden||actionBusy||polling)return
 if(run&&state.phase==='play'&&!state.host&&!me()?.hit&&state.elapsed>=0){
  const pose=run.pose(),id=JSON.stringify(pose)
  if(id!==sent||Date.now()-lastSend>1500){sent=id;lastSend=Date.now();request('sync',{pose});return}
 }
 request('watch')
},24)
function pausePractice(){
 if(offlinePractice.owns(state))offlinePractice.pause(document.hidden||dialog.open)
 if(!document.hidden&&!dialog.open)next=0
}
document.addEventListener('visibilitychange',pausePractice)
dialog.addEventListener('close',()=>{modal='';pausePractice()})
window.addEventListener('pagehide',()=>{if(offlinePractice.owns(state))offlinePractice.pause(true)})
window.addEventListener('pageshow',pausePractice)
window.addEventListener('online',()=>{next=0})
root.addEventListener('change',e=>{
 if(e.target.id==='cap'){
  cap=Number(e.target.value)
  if(state?.host)request('cap',{cap})
  else $('#balance').textContent='滿房　'+info(cap,kind)
 }
 if(e.target.id==='ip'){ip=e.target.value;screen='';render()}})
root.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.classList.contains('edit'))request('edit',{face,name:$('#editName').value.trim()})
 else request('join',{face,name:$('#nick').value.trim(),code:$('#code').value.toUpperCase().trim(),pin:$('#pin').value.trim()})
})
root.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-act]')
 if(!btn)return
 const [id,a,b]=btn.dataset.act.split(':')
 if(id!=='submit')e.preventDefault()
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
 if(id!=='sound')beep()
 switch(id){
 case 'help':help();break
 case 'sound':sound=!sound;localStorage.sfx=sound?'on':'off';beep();topbar();break
 case 'full':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('請用瀏覽器嘅全螢幕功能')}break
 case 'exit':if(!state||state.demo){home();break}
  popup(state.host?'關閉房間？':'離開畫面？','<p>'+(state.host?'所有玩家會離開，分數會清除。':'掃原本 QR Code 可以返嚟。')+'</p>'+button('leave','確認離開','','gold'));break
 case 'leave':if(state?.host)request('end');else home();break
 case 'join':joinForm();break
 case 'host':hostMenu();break
 case 'lan':case 'network':network();break
 case 'local':switchTo(local);break
 case 'online':switchTo(online);break
 case 'close':close();break
 case 'demo':solo();break
 case 'training':request('demo',{map,kind:1,training:true});break
 case 'challenge':clearRecap();mode='recap';render();request('demo',{map,kind:1});break
 case 'spectate':if(state?.phase==='play'&&me()?.hit){watchingMatch=state.match;clearRecap();render()}break
 case 'report':clearRecap();mode='recap';render();break
 case 'retry':{const {map,kind,practice,training}=state;clearRecap();mode='recap';render();request('demo',{map,kind,practice,training});break}
 case 'try':request('demo',{map,kind,practice:a==='1'});break
 case 'kind':kind=Number(a);if(dialog.open){if(modal==='solo')solo();else hostMenu()}else if(state.kind!==kind){if(state.round)popup('更換模式？','<p>轉模式會清除上個模式嘅分數。</p>'+button('changeKind','轉去'+modes[kind],'play','gold'));else request('kind',{kind})}break
 case 'changeKind':request('kind',{kind});break
 case 'vote':request('vote',{choice:a});break
 case 'map':map=Number(a);if(dialog.open){if(modal==='solo')solo();else hostMenu()}else request('map',{map});break
 case 'create':request('create',{cap,map,kind});break
 case 'start':case 'lobby':request(id);break
 case 'manage':popup('玩家管理',roster(true)+button('reset','中止今局，返回大堂','','white'));break
 case 'reset':popup('中止今局？','<p>今局唔計分，保留之前嘅分數。</p>'+button('lobby','返回大堂','','gold'));break
 case 'kick':popup('移除 '+esc(state.players.find(p=>p.id===a).name)+'？','<p>對方會被踢出房間。'+(state.phase==='play'?'今局會中止，大家返回大堂。':'')+'</p>'+button('confirm:'+a,'確認踢走','','gold'));break
 case 'confirm':request('kick',{id:a});break
 case 'copy':try{await navigator.clipboard.writeText(invite());toast('已複製邀請連結')}catch{popup('邀請連結','<input readonly value="'+esc(invite())+'">');$('dialog input').select()}break
 case 'edit':editProfile();break
 case 'color':face=Math.floor(face/6)*6+Number(a);avatar();break
 case 'mood':face=Math.floor(face/24)*24+(face+6)%24;avatar();break
 case 'suit':face=Number(a)*24+face%24;avatar();break
 }
})
let run=null
function matchUI(){
 const s=state,p=me(),tv=spectator(s),guard=p?.detective
 return '<div class="match '+(tv?'broadcast':'')+'"><canvas id="floor" aria-label="'+(tv?'全場即時俯視':'第一身遊戲畫面')+'"></canvas><canvas id="fx"></canvas><div id="role"></div><div id="score"></div><div id="time"></div><div id="cue"></div><div id="story"></div><div id="brief"></div><div id="deadline" role="status"></div><div id="mission"></div><div id="trail"></div><div id="feed"></div><div id="guessTip"></div>'+(tv?'':'<div id="stick"><span></span></div><button id="use" class="focusbutton">'+(guard?'射擊':'偷取')+'</button><button id="alt" class="secondary">'+(guard?'放大':'扮工')+'</button><div id="hint"></div>')+'</div>'
}
function startMatch(){
 const board=$('#floor'),overlay=$('#fx'),hud=overlay.getContext('2d'),v=viewport(board)
 const f=layout(state.map),me0=me(),tv=spectator(state),guard=me0?.detective,slot=me0?.slot
 const training=state.training,free=state.kind===1,hunt=state.kind===2,copName=hunt?'獵人':'保安'
 let armed=guard,timer,once=0
 const drive=driver()
 let frozen=false,serverTime=state.elapsed,previousCut=state.cut
 const player={...state.private?.pose,bob:0,pitch:.165,zoom:1}
 const stepper=$('#stick'),use=$('#use'),alt=$('#alt')
 const listeners=new AbortController()
 const keys=new Set(),others=[],cop={}
 let stick=null,look=null,dx=0,dz=0,last=performance.now(),walk=0,hold=null,aim=-1,target=-1,zoom=false,bang=-500,reload=0,lastClock='',hints=true
 let seen='',flash='',until=0,confirmHit=0
 const textAt=(id,msg)=>{const el=$(id);if(el&&el.textContent!==msg)el.textContent=msg}
 const time=()=>state.elapsed+(fail?0:Math.min(2200,Date.now()-stamp))
 const pose=()=>({x:+player.x.toFixed(3),z:+player.z.toFixed(3),a:+player.a.toFixed(4),v:player.v||0})
 const status=(msg,ms=1900)=>{flash=msg;until=performance.now()+ms}
 const reports=[]
 if(tv)$('#feed').innerHTML='<strong>現場動態</strong><span>留意邊個有可疑動作</span>'
 const news=e=>{
  if(e.type==='theft')return f.loot[f.items[e.item].kind]+' 被偷走'
  if(e.type==='catch')return e.name+(free?' 被擊倒':' 被捉到')
  if(e.type==='cut')return (e.names||[]).slice(0,2).join('、')+(e.n>2?' 等 '+e.n+' 人':'')+' 盤點出局'
  return ({miss:'有人射失',npc:'有人誤射 NPC',tie:'盤點同分，無人出局',whistle:'有人吹口哨'})[e.type]
 }
 const controls={pose,status,match:state.match,freeze(){frozen=true;clearTimeout(timer);listeners.abort();reset();board.closest('.match').classList.add('paused')},ownTake(t){once=t},stop(){clearTimeout(timer);listeners.abort();v.destroy()},sync(s,sentPose){
  const q=s.private?.pose
  if(!tv)drive.acknowledge(q,sentPose)
  if(tv){
   let changed=false
   for(const e of s.events){
    const id=[e.t,e.type,e.item,e.x,e.z,e.name].join('/')
    if(reports.some(r=>r.id===id))continue
    const sec=Math.floor(e.t/1000)
    reports.unshift({id,row:'<span><b>'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</b>'+esc(news(e))+'</span>'})
    changed=true
   }
   reports.length=Math.min(12,reports.length)
   if(changed)$('#feed').innerHTML='<strong>現場動態</strong>'+reports.slice(0,3).map(r=>r.row).join('')
  }
  if(s.cut>previousCut){
   const cut=s.events?.find(e=>e.type==='cut'&&e.t===previousCut)
   previousCut=s.cut
   status((cut?cut.n+' 人出局':'盤點完成')+(tv?' · 新一段開始':' · 你過關喇，繼續偷！'),3200)
   return
  }
  const e=s.events?.at(-1)
  if(e&&seen!==e.type+e.t){
   seen=e.type+e.t
   const theft=e.type==='theft',noise=e.type==='whistle',d=tv?0:dist(player,e)
   const side=tv?0:Math.sin(wrap(angle(player,e)-player.a))
   const behind=!tv&&Math.cos(wrap(angle(player,e)-player.a))<-.72
   const where=tv?'':behind?'身後':Math.abs(side)<.35?'前面':side<0?'左邊':'右邊'
   if(theft&&d<8&&e.t!==once){
    fxSound('take',side||0);beep(900,.16)
    status(tv?'失物通報　'+f.loot[f.items[e.item].kind]+' 唔見咗':where+'有聲！有人落手偷嘢')
   }
   if(noise&&d<11){
    beep(1350,.46)
    status(tv?'有人吹口哨！':d<.15?'你吹咗口哨！快啲轉位':where+'傳嚟口哨聲')
   }
   if(e.by!==s.me&&['npc','catch','miss'].includes(e.type))fxSound('bang',side||0)
   if(e.type==='npc'){beep(110,.3);status(free?'誤射 NPC！射手曝光 30 秒':e.by===s.me?'誤射 NPC！扣一發子彈':copName+' 誤射 NPC！',2300)}
   if(e.type==='cut')status('盤點完畢 · '+e.n+' 人出局',2600)
   if(e.type==='tie')status('最低同分 · 全員留低',2000)
   if(e.type==='catch'||e.type==='miss'){
    beep(e.name?810:134,.24)
    const mine=!!s.me&&e.by===s.me
    if(mine&&e.name)confirmHit=performance.now()+380
    status(e.name?(mine?'你擊中咗 '+e.name+'！':e.name+' 被擊中！'):mine?'射失！扣一發子彈':'有人開槍射失！',2300)
   }
  }
 }}
 run=controls
 board.addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  if(run!==controls||!board.isConnected||frozen)return
  // Safari can evict a canvas after switching apps. Rebuild the arena
  // using software instead of waiting indefinitely on a black screen.
  fallbackGraphics=true;screen='';render();toast('已切換畫面模式，繼續遊戲')
 },{signal:listeners.signal})
 v.build(b=>interior(b,f,tv))
 function frameSize(){
  const d=Math.min(devicePixelRatio||1,1.65)
  overlay.width=Math.round(overlay.clientWidth*d);overlay.height=Math.round(overlay.clientHeight*d)
  hud.setTransform(d,0,0,d,0,0)
 }
 frameSize()
 window.addEventListener('resize',frameSize,{signal:listeners.signal})
 const canGuess=tv&&!state.host&&me0?.hit
 let suspect=canGuess&&prediction?.match===state.match&&prediction.me===state.me?prediction.slot:-1
 if(canGuess){
  textAt('#guessTip',suspect<0?'估邊個係真人？撳一個員工，完場揭曉':'已揀好 · 完場揭曉')
  board.addEventListener('pointerdown',e=>{
   if(suspect>=0||frozen)return
   let best=Infinity,choice=-1
   const r=board.getBoundingClientRect()
   others.forEach((person,i)=>{
    if(person.hit)return
    const point=v.project(person.x,.94,person.z)
    const d=Math.hypot(point.x-e.clientX+r.left,point.y-e.clientY+r.top)
    if(d<best&&d<Math.max(24,point.sc*.95)){choice=i;best=d}
   })
   if(choice<0){status('撳近啲員工再試');return}
   prediction={match:state.match,me:state.me,slot:choice}
   suspect=choice
   try{sessionStorage.guess=JSON.stringify(prediction)}catch{}
   beep(730,.15);textAt('#guessTip','已揀好 · 完場揭曉')
  },{signal:listeners.signal})
 }
 const role=tv?(me0?.hit?me0.reason+' · 觀戰':f.name+' · '+modes[state.kind]):guard?copName:free?'神偷':hunt?'員工':'小偷'
 if(free&&!tv)textAt('#alt','拔槍')
 if(hunt&&!tv&&!guard)alt.hidden=true
 function complete(){
  if(!hold||!use.isConnected||state.ending||fail||dialog.open||run!==controls)return
  if(player.v>.6||hold.item!==nearItem(f,player,state.taken)){release();return}
  const item=hold.item
  release()
  request('take',{pose:pose(),item})
 }
 textAt('#role',role)
 function press(){
  try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
  if(state.ending||fail||actionBusy)return
  const wait=Math.max(0,-time())
  if(wait&&(armed||wait>1400)){status('等倒數完結先',800);return}
  hints=false
  if(armed){
   if(free&&state.private.cuff>time()){status('上銬中 · 收槍繼續偷');return}
   if(!state.life){status('冇子彈，收槍再偷嘢');return}
   if(performance.now()<reload)return
   bang=performance.now();reload=bang+860;fxSound('bang')
   request('fire',{pose:pose(),slot:aim})
  }else if(target>=0){
   if((hunt||free)&&f.items[target].desk===state.private.lastDesk){status(hunt?'去另一個工位扮工':'去另一張枱再偷');return}
   release();hold={at:performance.now()+wait,item:target}
   timer=setTimeout(complete,1050+wait)
  }else status(hunt?'搵個新工位，對準黃點':'去另一張枱，對準黃點再長按',1500)
 }
 function release(){clearTimeout(timer);hold=null;use?.style.setProperty('--fill','0%')}
 function secondary(){
  hints=false
  if(free){
   if(time()<0)return
   if(training&&state.private.count<2){status('先偷兩件，再試拔槍');return}
   release()
   if(!armed&&(state.private.cuff>time()||!state.life)){status(state.private.cuff>time()?'上銬中，繼續偷嘢':'每偷兩件補一發');return}
   fxSound('click');armed=!armed;textAt('#alt',armed?'收槍':'拔槍');use.classList.remove('dim')
   return
  }
  if(hunt&&!guard)return
  if(guard){zoom=!zoom;textAt('#alt',zoom?'還原':'放大')}
  else if(time()>=0&&!actionBusy){request('work',{pose:pose()});status('扮工中 · 郁動可以離開')}
 }
 function pointer(e){
  if(!stick||stick.id!==e.pointerId)return
  const x=e.clientX-stick.x,z=e.clientY-stick.y,len=Math.max(39,Math.hypot(x,z))
  dx=x/len;dz=z/len
  stepper.firstChild.style.transform='translate('+dx*39+'px,'+dz*39+'px)'
 }
 const reset=()=>{drive.reset();stick=look=null;keys.clear();dx=dz=0;release();if(stepper)stepper.firstChild.style.transform=''}
 if(!tv&&!me0.hit){
  stepper.onpointerdown=e=>{
   const b=stepper.getBoundingClientRect()
   stick={id:e.pointerId,x:b.left+b.width/2,y:b.top+b.height/2}
   stepper.setPointerCapture(e.pointerId);pointer(e);hints=false
  }
  stepper.onpointermove=pointer
  stepper.onpointerup=stepper.onpointercancel=stepper.onlostpointercapture=e=>{
   if(e.pointerId!==stick?.id)return;stick=null;dx=dz=0;stepper.firstChild.style.transform=''
  }
  board.onpointerdown=e=>{look={id:e.pointerId,x:e.clientX,y:e.clientY};board.setPointerCapture(e.pointerId);hints=false}
  board.onpointermove=e=>{
   if(!look||look.id!==e.pointerId)return
   const k=3.15/Math.min(660,board.clientWidth)/player.zoom
   drive.pan((e.clientX-look.x)*k,(e.clientY-look.y)*k*.68)
   look.x=e.clientX;look.y=e.clientY
  }
  board.onpointerup=board.onpointercancel=()=>look=null
  use.onpointerdown=e=>{use.setPointerCapture(e.pointerId);press()}
  const finishPress=()=>{
   if(hold&&performance.now()-hold.at>=1050){complete();return}
   if(hold)status('按住直至圓圈填滿，放手會中斷',1650)
   release()
  }
  use.onpointerup=finishPress
  use.onpointercancel=use.onlostpointercapture=release
  alt.onclick=secondary
  window.addEventListener('keydown',e=>{
   if(dialog.open)return
   if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
   keys.add(e.code);hints=false
   if(!e.repeat&&['Space','KeyE'].includes(e.code))press()
   if(!e.repeat&&e.code==='KeyF')secondary()
  },{signal:listeners.signal})
  window.addEventListener('keyup',e=>{keys.delete(e.code);if(['Space','KeyE'].includes(e.code))finishPress()},{signal:listeners.signal})
  document.addEventListener('visibilitychange',reset,{signal:listeners.signal})
  window.addEventListener('blur',reset,{signal:listeners.signal})
  dialog.addEventListener('close',reset,{signal:listeners.signal})
 }
 function motion(dt,t){
  if(tv)return
  if(dialog.open||fail)reset()
  const k=key=>keys.has(key)?1:0
  player.a=wrap(player.a+(k('ArrowRight')-k('ArrowLeft'))*dt*2.14)
  player.pitch=clamp(player.pitch+(k('ArrowDown')-k('ArrowUp'))*dt*1.3,-.8,1)
  const a=dx+k('KeyD')-k('KeyA'),b=dz+k('KeyS')-k('KeyW')
  drive.step(player,f,dt,a,b,t>=0&&!fail?(guard?3.02:1.98):0)
  const lastStep=Math.floor(walk/Math.PI)
  walk+=player.v*dt*5
  if(lastStep!==Math.floor(walk/Math.PI))fxSound('step')
  player.bob+=(Math.sin(walk)*.007*Math.min(1,player.v)-player.bob)*(1-Math.exp(-dt*16))
  player.zoom+=((zoom?1.72:1)-player.zoom)*Math.min(1,dt*13)
  target=nearItem(f,player,state.taken)
  if((hunt||free)&&target>=0&&f.items[target].desk===state.private.lastDesk)target=-1
 }
 function stroke(x,y,X,Y,color,width=2){
  hud.strokeStyle=color;hud.lineWidth=width;hud.beginPath();hud.moveTo(x,y);hud.lineTo(X,Y);hud.stroke()
 }
 function dot(x,y,r,color,fill=false,width=2){
  hud.beginPath();hud.arc(x,y,r,0,Math.PI*2)
  if(fill){hud.fillStyle=color;hud.fill()}else{hud.lineWidth=width;hud.strokeStyle=color;hud.stroke()}
 }
 function label(p,txt,color='#fff',size=15){
  hud.font='900 '+size+'px system-ui';hud.textAlign='center';hud.lineWidth=4;hud.strokeStyle='#18112b'
  hud.strokeText(txt,p.x,p.y);hud.fillStyle=color;hud.fillText(txt,p.x,p.y)
 }
 function nameTag(p,txt,color='#fff',size=14){
  hud.font='800 '+size+'px system-ui,-apple-system,sans-serif'
  const tw=hud.measureText(txt).width,pw=tw+16,ph=size+10,rx=p.x-pw/2,ry=p.y-ph-4,r=ph/2
  hud.beginPath()
  if(hud.roundRect)hud.roundRect(rx,ry,pw,ph,r);else hud.rect(rx,ry,pw,ph)
  hud.fillStyle='rgba(20,14,38,.86)';hud.fill()
  hud.lineWidth=2;hud.strokeStyle=color;hud.stroke()
  hud.textAlign='center';hud.textBaseline='middle';hud.fillStyle='#fff'
  hud.fillText(txt,p.x,ry+ph/2+.5)
  hud.textBaseline='alphabetic'
 }
 function overlayUI(w,h,t,ts){
  const X=w/2,Y=h/2
  hud.clearRect(0,0,w,h)
  const g=free?null:v.project(cop.x,1.98,cop.z)
  if(free)others.forEach((q,i)=>{
   if(!(q.cuff>Math.max(0,t))||q.hit||(!tv&&slot===i))return
   const p=v.project(q.x,1.03,q.z)
   if(!tv&&p.d<.14)return
   const r=clamp(p.sc*.43,10,90)
   dot(p.x,p.y,r,'#ff315e',false,4)
   dot(p.x,p.y,r,'#ff315e40',true)
   label({x:p.x,y:p.y-r-(state.host&&q.name?32:7)},'曝光 '+Math.ceil((q.cuff-t)/1000)+'s','#ff829b',15)
  })
  if(tv&&!free){
   const base=v.project(cop.x,.05,cop.z)
   hud.beginPath();hud.moveTo(base.x,base.y)
   for(let i=-9;i<=9;i++){
    const a=cop.a+i*.069
    let end
    for(let r=.12;r<7;r+=.18){
     const next={x:cop.x+Math.sin(a)*r,z:cop.z-Math.cos(a)*r}
     if(Math.abs(next.x)>10.5||Math.abs(next.z)>7.6||!f.clear(cop,next))break
     end=next
    }
    if(end){const p=v.project(end.x,.05,end.z);hud.lineTo(p.x,p.y)}
   }
   hud.closePath();hud.fillStyle='#fff37e41';hud.fill()
   dot(base.x,base.y,Math.max(9,base.sc*.53),'#fcee5c',false,3)
   const guardPlayer=state.players.find(p=>p.detective)
   nameTag(g,guardPlayer?copName+' · '+guardPlayer.name:copName,'#ffed57',15)
  }
  const ev=state.events?.at(-1)
  if(ev&&t>=ev.t&&t-ev.t<1450){
   const q=v.project(ev.x,.9,ev.z)
   if(!tv&&ev.type==='whistle'&&q.d>.28&&dist(player,ev)<11&&f.clear(player,ev)){
    const ring=v.project(ev.x,1.91,ev.z)
    dot(ring.x,ring.y,8+((t-ev.t)%550)*.04,'#ffe867',false,2)
    dot(ring.x,ring.y,5,'#fff6b5',true)
   }else if(tv&&Number.isFinite(ev.a)){
    const end=v.project(ev.x+Math.sin(ev.a)*6,1,ev.z-Math.cos(ev.a)*6)
    stroke(q.x,q.y,end.x,end.y,ev.name?'#72ffe0':'#ff684c',4)
   }else if(tv){
    dot(q.x,q.y,16+((t-ev.t)%760)*.052,'#ffda51',false,3)
   }
  }
  if(tv){
   if(state.host){
    for(const q of others){
     if(q.hit||!q.name)continue
     const head=v.project(q.x,2.02,q.z)
     nameTag(head,q.name,colors[(q.face||0)%colors.length]||'#ffffff',14)
    }
   }
   if(suspect>=0&&others[suspect]&&!others[suspect].hit){
    const q=others[suspect],p=v.project(q.x,.94,q.z)
    dot(p.x,p.y,Math.max(16,p.sc*.83),'#62ffff',false,3)
    label({x:p.x,y:p.y-Math.max(20,p.sc*.87)},'？','#97fff7',18)
   }
   return
  }
  let nearest=Infinity;aim=-1
  if(armed)others.forEach((q,i)=>{
   if(i===slot||q.hit||dist(player,q)<.35||!f.clear(player,q))return
   const p=v.project(q.x,1.02,q.z)
   if(p.d>.15&&p.d<nearest&&Math.abs(p.x-X)<Math.max(13,p.sc*.39)&&Math.abs(p.y-Y)<Math.max(18,p.sc*.9)){aim=i;nearest=p.d}
  })
  if(!armed){
   let nearestItem=null,best=Infinity,marker=false
   for(const [i,q] of f.items.entries()){
    if(((hunt||free)&&state.private.lastDesk===q.desk)||state.taken.includes(i))continue
    const distance=dist(player,q),canSee=f.clear(player,q),cost=distance+(canSee?0:7)
    if(cost<best){best=cost;nearestItem=q}
    if(!canSee||distance>6.6)continue
    const p=v.project(q.x,1.25,q.z)
    if(p.d<.28)continue
    const on=i===target
    if(p.x>12&&p.y>90&&p.x<w-12&&p.y<h-60)marker=true
    if(on){
     const pulse=16+Math.sin(ts*.005)*2
     dot(p.x,p.y,pulse,'#ffe561a6',false,2)
     if(hold){
      hud.beginPath();hud.arc(p.x,p.y,23,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp((ts-hold.at)/1050,0,1))
      hud.strokeStyle='#66ffce';hud.lineWidth=4;hud.stroke()
     }
    }
    dot(p.x,p.y,on?8:4,'#ffea69',true)
    dot(p.x,p.y,on?12:6,'#3e2139',false)
    if(on)label({x:p.x,y:p.y-20},hunt?'長按扮工':f.loot[q.kind]+(free?' +1':q.kind===2?' +3':' +2'),'#ffee85')
   }
   let guide=''
   if(nearestItem&&!marker&&t>0){
    const dir=wrap(angle(player,nearestItem)-player.a)
    guide=(hunt?'下一個工位':'下一件貨')+'喺'+(Math.abs(dir)>2.5?'身後':Math.abs(dir)<.48?'前面':dir>0?'右邊':'左邊')
   }
   textAt('#trail',guide)
   if(g&&g.d>.25&&f.clear(player,cop))label(g,copName,'#ffe34f')
   if(hold){
    if(hold.item!==target||player.v>.6){release();status(hunt?'扮工中斷，企定再試':'偷取中斷，企定再試',900)}
    else{
     const pct=clamp((ts-hold.at)/1050,0,1)
     use.style.setProperty('--fill',100*pct+'%')
     if(pct>=1)complete()
    }
   }
   textAt('#use',t<0?(hold?'繼續按住':'準備 '+Math.ceil(-t/1000)):hold?(hunt?'扮緊…':'偷緊…'):target<0?'搵目標':hunt?'長按扮工':'長按偷取')
   use.classList.toggle('dim',target<0)
  }else{
   textAt('#trail','')
   const u=Math.min(w*.0026,h*.003,2.3)*(.93+.07*player.zoom)
   const recoil=clamp((ts-bang)/165,0,1)
   hud.save();hud.translate(X+w*.104,h+Math.sin(walk)*2-12*Math.sin(recoil*Math.PI));hud.scale(u,u)
   const shape=(color,...pts)=>{
    hud.fillStyle=color;hud.beginPath()
    for(let j=0;j<pts.length;j+=2)hud.lineTo(pts[j],pts[j+1])
    hud.closePath();hud.fill()
   }
   shape('#111931',-52,8,-39,-58,29,-68,92,9)
   shape('#354766',-19,3,15,-50,53,-41,98,7)
   shape('#e59558',-37,-47,-30,-63,32,-78,52,-37,16,-8,-10,-7)
   shape('#10162c',-48,-136,-9,-136,36,-70,26,-28,-28,-25,-49,-113)
   shape('#293756',-45,-125,-27,-62,-23,-29,22,-32,33,-62,-12,-127)
   shape('#637b98',-48,-136,-10,-136,24,-80,-26,-80)
   shape('#23345a',-42,-134,-18,-134,5,-86,-22,-86)
   shape('#ffc53e',-44,-112,3,-112,8,-104,-41,-104)
   shape('#0f1830',-32,-89,19,-89,30,-73,-27,-73)
   shape('#63ffcf',-36,-141,-28,-141,-27,-132,-35,-132)
   shape('#080f23',-22,-70,22,-70,19,-43,-19,-43)
   label({x:0,y:-50},String(state.life).padStart(2,'0'),'#5effd0',18)
   if(recoil<.52)shape('#fff4ba',-48,-142,-66,-163,-42,-157,-56,-191,-24,-164,-14,-167,-16,-146)
   hud.restore()
   textAt('#use',t<0?'準備 '+Math.ceil(-t/1000):ts<reload?'裝彈':'射擊')
   if(ts-bang<160)dot(X,Y,13+(ts-bang)*.31,'#fff9a0',false,6)
  }
  if(ts<confirmHit){
   for(const i of [-1,1])for(const j of [-1,1])stroke(X+8*i,Y+8*j,X+18*i,Y+18*j,'#65ffdf',4)
  }
  const color=armed&&aim>=0?'#ffd836':'white'
  hud.shadowColor='#171126';hud.shadowBlur=3
  dot(X,Y,3,color,true)
  for(const s of [-1,1]){stroke(X+7*s,Y,X+14*s,Y,color,2.6);stroke(X,Y+7*s,X,Y+14*s,color,2.6)}
  hud.shadowBlur=0
 }
 function frame(ts){
  if(frozen||!board.isConnected||run!==controls||state?.phase!=='play')return
  requestAnimationFrame(frame)
  if(document.hidden||ts<=last||state.demo&&dialog.open)return
  v.tune(ts-last)
  const dt=Math.min(.085,(ts-last)/1000);last=ts
  const clock=time()
  serverTime=Math.abs(clock-serverTime)>950?clock:serverTime+dt*1000+clamp(clock-serverTime-dt*1000,-dt*100,dt*100)
  const t=serverTime,w=board.clientWidth,h=board.clientHeight
  motion(dt,t)
  const age=(Date.now()-stamp)/1000
  if(!free)track(cop,state.guard,dt,state.elapsed,age)
  if(free&&!tv&&armed&&(state.private.cuff>Math.max(0,t)||!state.life))secondary()
  state.people.forEach((q,i)=>track(others[i]??={},q,dt,state.elapsed,age))
  v.start(player,tv)
  for(const [i,q] of f.items.entries())if(!hunt&&!state.taken.includes(i)&&v.visible(q))prize(v.box,q,f.id,t+i*80)
  for(const [i,q] of others.entries()){
   if(q.hit||(!tv&&(i===slot||dist(player,q)<.35))||!v.visible(q))continue
   q.close=!tv&&dist(player,q)<7.5
   staff(v.box,q,t,f.id,i,false)
  }
  if(!free&&(tv||!guard&&dist(player,cop)>.35))staff(v.box,cop,t,f.id,3,true)
  v.end();overlayUI(w,h,t,ts)
  const secs=Math.max(0,Math.ceil((state.duration-Math.max(0,t))/1000))
  textAt('#time',training?'練習':Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'))
  $('#time').classList.toggle('urgent',secs<=10)
  const sec=Math.max(0,Math.ceil((state.cut-Math.max(0,t))/1000)),audit=state.cut<state.duration?sec+' 秒後盤點':'最後衝刺'
  const locked=free&&!tv&&state.private.cuff>Math.max(0,t)
  textAt('#score',free?(tv?'餘 '+state.remaining+' 人 · 已偷 '+state.total+' 件':'共 '+state.private.count+' 件 · 子彈 '+state.life):tv?'仲有 '+state.remaining+' 人 · 子彈 '+state.life:guard?'餘 '+state.remaining+' 人 · 子彈 '+state.life:hunt?'扮工 '+state.private.count+' 次':'已偷 '+state.private.count+' 件')
  textAt('#brief',training&&t<0?'跟住黃點練習':t<0?Math.ceil(-t/1000)+'　'+(tv?modes[state.kind]:free?'偷得最多贏 · 每段都要偷':hunt?(guard?'搵出假員工':'轉工位，扮員工'):guard?'觀察邊個偷嘢':'扮員工，偷發光物品'):'')
  if(!tv)textAt('#hint',hints&&t<4200?(window.matchMedia('(pointer:fine)').matches&&w>950?'WASD 行路 · 拖畫面轉身 · 空白鍵行動':'左邊行路 · 拖畫面轉身'):armed?'準星變黃可射擊 · 小心誤射':hunt?'行近新工位嘅黃點，長按扮工':free?(target>=0?'企定長按偷取 · 每兩件補一發':'轉枱再偷 · 每兩件補一發'):target>=0?'企定長按，附近會聽到聲':'行近發光物品，面向佢')
  const noise=Math.ceil(((state.private?.noiseAt||0)-Math.max(0,t))/1000)
  textAt('#cue',training?('任務 '+Math.min(3,state.private.count+1)+' / 3 · 練習唔會出局'):free?(tv?audit:'本段 '+state.private.roundCount+' 件 · '+audit):tv?(hunt?'追蹤中':'失竊 '+state.taken.length+' 件')+'　·　'+copName+' '+state.players.find(p=>p.detective).name:guard?'靠腳步同行為認人':noise>0?noise+' 秒後吹口哨':'小心暴露！')
  const due=free&&state.cut<state.duration&&t>0&&sec<=10&&!tv
  textAt('#deadline',due?(sec===0?'盤點中…':sec+' 秒後盤點 · '+(!state.private.roundCount?'未偷貨會出局':'本段最低會出局')):'')
  if(due&&sec!==lastClock&&sec<=5){beep(520,.06);lastClock=sec}
  textAt('#mission',training?'':t<0?(tv?'請睇自己手機嘅任務':guard?'拖畫面瞄準 · 留意唔自然嘅動作':free?'每 30 秒盤點 · 今段最低會出局':hunt?'長按扮工，再去第二個工位':'對準黃點，企定長按偷取'):'')
  const desktop=w>950&&window.matchMedia('(pointer:fine)').matches
  const task=training?(state.private.count<2?(target>=0?(hold?'繼續按住，等黃圈填滿':desktop?'企定，長按空白鍵或黃色偷取掣':'企定，長按黃色偷取掣'):desktop?'拖畫面轉身，用 WASD 行近新黃點':'拖畫面轉身，用左邊搖桿行近新黃點'):armed?(aim>=0?'準星變黃喇，撳射擊！':'轉身瞄準員工，再試射一槍'):desktop?'撳 F 或「拔槍」準備射擊':'撳「拔槍」準備射擊'):''
  textAt('#story',training&&t>=0?(ts<until&&flash.includes('中斷')?flash:task):locked?'上銬曝光 '+Math.ceil((state.private.cuff-t)/1000)+' 秒 · 可以繼續偷':ts<until?flash:tv?(free?'每段都要偷 · 最後鬥總件數':hunt?'誰在扮工？留意邊個轉工位':'員工之中有小偷，睇吓邊個落手！'):'')
 }
 requestAnimationFrame(frame)
}
let wakeLock,wakePending=false
async function keepAwake(){
 if(!navigator.wakeLock||wakePending)return
 if(document.hidden||!state?.phase||state.phase==='closed'){
  if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}
 }else if(!wakeLock||wakeLock.released){
  wakePending=true
  try{wakeLock=await navigator.wakeLock.request('screen')}catch{}finally{wakePending=false}
  if(wakeLock&&!state?.phase)keepAwake()
 }
}
document.addEventListener('visibilitychange',keepAwake)
const code=new URLSearchParams(location.search).get('room')?.toUpperCase()
let seat=null
try{seat=JSON.parse(sessionStorage.partySeat||'null')}catch{sessionStorage.removeItem('partySeat')}
const hash=location.hash
if(['#thief','#guard','#heist','#hunt','#hide','#learn'].includes(hash)){topbar();request('demo',{map,training:hash==='#learn',kind:['#heist','#learn'].includes(hash)?1:['#hunt','#hide'].includes(hash)?2:0,practice:hash==='#thief'||hash==='#hide'})}else if(hash.startsWith('#move=')||hash==='#create'){
 topbar()
 try{request('create',hash==='#create'?{}:{transfer:JSON.parse(decodeURIComponent(hash.slice(6)))})}catch{home()}
}else if(code&&localStorage['seat-'+code]||!code&&seat){
 state=code?{code,token:localStorage['seat-'+code]}:seat
 topbar();$('#stage').className='center';$('#stage').innerHTML='<h2>重新連線中…</h2>'
 request('watch')
}else if(code||!isPC)joinForm(code||'')
else home()
window.addEventListener('load',()=>{if(state?.phase==='lobby'&&!$('.qr')){screen='';render()}})
})()
