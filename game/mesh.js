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
