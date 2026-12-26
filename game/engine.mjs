import {init,act,update,snapshot,position} from './sim.mjs'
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
export async function play(store,a,now=Date.now()){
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
