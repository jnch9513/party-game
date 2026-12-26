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
