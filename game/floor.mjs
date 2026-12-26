// Shared metres, floor plans and collision rules. +Z is south on the broadcast.
export const plans=[
 {name:'辦公室',loot:['機密文件','手提電腦','金色硬碟'],spots:[[-6.7,-3.5],[-2.3,-2.4],[2.3,-3.5],[6.7,-2.4],[-6.7,2.4],[-2.3,3.5],[2.3,2.4],[6.7,3.5]],width:2.75,depth:1.46},
 {name:'茶餐廳',loot:['利是封','收銀機','金菠蘿包'],spots:[[-7.6,-3.6],[-2.7,-4.1],[2.7,-4.1],[7.6,-3.6],[-7.6,3.6],[-2.7,4.1],[2.7,4.1],[7.6,3.6],[0,0]],width:2.28,depth:1.7},
 {name:'博物館',loot:['名畫','古董花瓶','黃金皇冠'],spots:[[-7,-4.4],[0,-5],[7,-4.4],[-4,0],[4,0],[-7,4.4],[0,5],[7,4.4]],width:1.85,depth:1.85}
]
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const angle=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
export function layout(id){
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
export function nearItem(floor,pos,taken){
 let found=-1,d=1.94
 floor.items.forEach((it,i)=>{
  const len=dist(pos,it)
  if(!taken.includes(i)&&len<d&&Math.abs(wrap(angle(pos,it)-pos.a))<1.06&&floor.clear(pos,it)){
   found=i;d=len
  }
 })
 return found
}
export const modes=['保安捉賊','神偷爭霸','獵人追蹤']
export function balance(total,kind=0){
 if(kind===1)return {ammo:1,duration:total<=5?90000:120000,staff:15+total}
 const thieves=total-1
 return {ammo:thieves+(thieves<5?2:3),duration:total<=3?70000:total<=5?80000:total<=9?95000:110000,staff:15+thieves}
}
