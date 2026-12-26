// Optional single-process HTTP target for the exported v4 engine. No npm packages.
import http from 'node:http'
import {readFileSync,mkdirSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {DatabaseSync} from 'node:sqlite'
import {play} from '../source/game/engine.mjs'

const root=new URL('../source/',import.meta.url)
const read=path=>readFileSync(new URL(path,root))
const types={
 'party.js':'text/javascript','party.css':'text/css','qr.js':'text/javascript',
 'logo.svg':'image/svg+xml','favicon.svg':'image/svg+xml','market.webp':'image/webp',
 'party-kit.zip':'application/zip','QR-LICENSE.txt':'text/plain'
}
export function createGame(filename){
 const assets=new Map([['/', ['text/html; charset=utf-8',Buffer.from(read('game/index.html').toString().replace('區域網絡','扮工大盜'))]]])
 for (const [key,type] of Object.entries(types))assets.set('/'+key,[type,read('public/'+key)])
 mkdirSync(dirname(resolve(filename)),{recursive:true})
 const db=new DatabaseSync(filename)
 db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;')
 if(!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='rooms'").get()){
  db.exec(read('drizzle/0000_cooing_phil_sheldon.sql').toString())
 }
 const select=db.prepare('SELECT data,rev FROM rooms WHERE code=? AND expires>?')
 const add=db.prepare('INSERT OR IGNORE INTO rooms(code,rev,data,expires) VALUES (?,1,?,?)')
 const change=db.prepare('UPDATE rooms SET data=?,rev=rev+1,expires=? WHERE code=? AND rev=?')
 const prune=db.prepare('DELETE FROM rooms WHERE expires<=?')
 const store={
  load(code){
   const row=select.get(code,Date.now())
   return row?{room:JSON.parse(row.data),rev:row.rev}:null
  },
  // Every write including motion advances the revision, so conflicting writes retry.
  save(code,room,rev){
   const data=JSON.stringify(room),until=Date.now()+21600000
   return (rev?change.run(data,until,code,rev):add.run(code,data,until)).changes===1
  }
 }
 const gc=setInterval(()=>prune.run(Date.now()),60000)
 gc.unref()
 const server=http.createServer({requestTimeout:15000,headersTimeout:10000},async(req,res)=>{
  const send=(status,type,data)=>{
   res.writeHead(status,{'content-type':type,'cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'})
   res.end(req.method==='HEAD'?undefined:data)
  }
  const json=(status,data)=>send(status,'application/json; charset=utf-8',JSON.stringify(data))
  try{
   const path=req.url.split('?')[0]
   if(req.method==='GET'||req.method==='HEAD'){
    if(path==='/healthz')return json(200,{ok:db.prepare('SELECT 1 AS ok').get().ok===1})
    const asset=assets.get(path)
    if(asset)return send(200,...asset)
   }
   if(path!=='/api/game')return json(404,{error:'Not found'})
   if(req.method!=='POST')return json(405,{error:'POST only'})
   if(req.headers['content-type']?.split(';')[0].trim().toLowerCase()!=='application/json')return json(415,{error:'JSON required'})
   if(req.headers['sec-fetch-site']==='cross-site')return json(403,{error:'Same origin only'})
   let bytes=0
   const body=[]
   for await(const data of req){
    bytes+=data.length
    if(bytes>20000)return json(413,{error:'Payload too large'})
    body.push(data)
   }
   const text=Buffer.concat(body).toString('utf8')
   if(text.length>5000)return json(413,{error:'Payload too large'})
   let packet
   try{packet=JSON.parse(text)}catch{return json(400,{error:'無效資料'})}
   const result=await play(store,packet)
   if(typeof result.error==='string'&&/sqlite|database|constraint|readonly|disk|no such table/i.test(result.error))return json(503,{error:'房間暫時繁忙，請再試'})
   json(200,result)
  }catch{
   if(!res.headersSent)json(500,{error:'房間暫時繁忙，請再試'})
  }
 })
 server.once('close',()=>{clearInterval(gc);db.close()})
 return server
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT||8080),host=process.env.HOST||'127.0.0.1'
 if(!Number.isInteger(port)||port<1||port>65535||port===3210)throw Error('Choose a valid port other than 3210, which selects LAN mode.')
 const database=process.env.PARTY_DB||fileURLToPath(new URL('./data/rooms.sqlite',import.meta.url))
 const server=createGame(database)
 server.listen(port,host,()=>console.log('Party Game v4 listening on',host,port))
 for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>server.close())
}
