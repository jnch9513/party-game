// Offline HTTP integration test. Uses a fresh temporary database, no production URL.
import {createGame} from './server.mjs'
import {once} from 'node:events'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dir=mkdtempSync(join(tmpdir(),'party-http-'))
let app,base
async function start(){
 app=createGame(join(dir,'test.sqlite'))
 app.listen(0,'127.0.0.1')
 await once(app,'listening')
 base='http://127.0.0.1:'+app.address().port
}
async function stop(){
 const done=once(app,'close')
 app.close()
 await done
}
async function call(op,who={},data={}){
 const response=await fetch(base+'/api/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,code:who.code,token:who.token,match:who.match,...data})})
 assert.equal(response.status,200)
 const result=await response.json()
 assert(!result.error,result.error)
 return result
}
try{
 await start()
 for(const key of ['/?room=ABCDE','/party.css?v=4','/party.js','/qr.js','/party-kit.zip','/healthz','/logo.svg','/market.webp']){
  const r=await fetch(base+key)
  assert.equal(r.status,200,key)
  assert((await r.arrayBuffer()).byteLength>0)
 }
 for(const path of ['/game/engine.mjs','/.openai/hosting.json','/HANDOFF.md','/rooms.sqlite']){
  assert.equal((await fetch(base+path)).status,404)
 }
 const host=await call('create',{},{cap:12,map:1,kind:1})
 const seats=await Promise.all(Array.from({length:12},(_,i)=>call('join',host,{name:'測試'+i,device:'device'+i})))
 assert.equal((await call('watch',host)).players.length,12)
 const match=await call('start',host)
 assert.equal(match.phase,'play')
 await stop()
 await start()
 const recovered=await call('watch',seats[0])
 assert.equal(recovered.me,seats[0].me)
 assert.equal(recovered.match,match.match)
 assert.equal(recovered.phase,'play')
 const lobby=await call('lobby',match)
 assert.equal(lobby.phase,'lobby')
 assert.equal((await call('end',lobby)).phase,'closed')
 console.log('PASS SQLite HTTP, static files, 12 joins, restart and resume, room closed')
}finally{
 if(app?.listening)await stop()
 rmSync(dir,{recursive:true,force:true})
}
