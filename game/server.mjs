import {spawn} from 'node:child_process'
import http from 'node:http'
import {networkInterfaces} from 'node:os'
import {readFile} from 'node:fs/promises'
import {play} from './engine.mjs'
const rooms=new Map()
const port=3210
const ips=()=>Object.values(networkInterfaces()).flat().filter(x=>x.family==='IPv4'&&!x.internal).map(x=>'http://'+x.address+':'+port)
const store={
 async load(c){return structuredClone(rooms.get(c))},
 async save(c,room,rev){
  if((rooms.get(c)?.rev||0)!==rev)return false
  rooms.set(c,{room,rev:rev+1,time:Date.now()});return true
 }
}
setInterval(()=>{for(const [c,r] of rooms)if(Date.now()-r.time>21600000)rooms.delete(c)},60000).unref()
const types={'party.css':'text/css','party.js':'text/javascript','qr.js':'text/javascript','logo.svg':'image/svg+xml','market.webp':'image/webp','favicon.svg':'image/svg+xml','index.html':'text/html'}
http.createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname
  if(path==='/api/game'&&req.method==='POST'){
   if(!req.headers['content-type']?.startsWith('application/json'))throw Error()
   let body=''
   req.setEncoding('utf8')
   for await(const chunk of req){body+=chunk;if(body.length>5000)throw Error()}
   const a=JSON.parse(body)
   if(['create','demo'].includes(a.op)&&!['::1','127.0.0.1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)){
    res.writeHead(403);res.end(JSON.stringify({error:'請喺主持電腦用 localhost 開房'}));return
   }
   const out=await play(store,a)
   if(out.host)out.ips=ips()
   res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'})
   res.end(JSON.stringify(out));return
  }
  const name=path==='/'?'index.html':path.slice(1)
  if(!Object.hasOwn(types,name))throw Error()
  const data=await readFile(new URL(name,import.meta.url))
  res.writeHead(200,{'content-type':types[name]});res.end(data)
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'0.0.0.0',()=>{
 console.log('TV: http://localhost:3210\nPhones:',ips().join(' or '),'\nKeep this window open. Press Ctrl+C to stop.')
 if(process.platform==='win32'&&process.argv.includes('--open')){
  spawn('cmd.exe',['/d','/c','start','','http://localhost:3210'],{stdio:'ignore'}).on('error',()=>console.log('Open http://localhost:3210 manually'))
 }
})
