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
