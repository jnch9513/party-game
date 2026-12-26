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
