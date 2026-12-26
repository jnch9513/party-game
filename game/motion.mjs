import {wrap,clamp} from './floor.mjs'
// Smooth movement with a time constant independent of display refresh rate.
export function driver(){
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
export function track(prev,q,dt,at,age){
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
export function verdict(s,p){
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
