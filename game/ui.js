;(()=>{
'use strict'
const $=s=>document.querySelector(s), root=$('#party')
if(!root||root.dataset.active)return
root.dataset.active=1
const online='https://party-game.jnch9513.workers.dev', local='http://localhost:3210'
const lan=location.port==='3210', isPC=!lan||location.hostname==='localhost'||location.hostname==='127.0.0.1'
const iconPaths={
 tv:'<rect x="2" y="4" width="20" height="14" rx="3"/><path d="M8 21h8M12 18v3M9 11h4M11 9v4M16 10h.1M17.5 12h.1"/>',
 phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 5h4M11 19h2"/>',
 game:'<path d="M8 6h8c4 0 4.6 4 5.8 10q.2 5-4 2l-3-3H9l-3 3q-4 3-4-2C3 10 4 6 8 6ZM6 11h4M8 9v4M15 11.5h.1M17.5 9.5h.1"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17h.01"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5"/>',
 full:'<path d="M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
 wifi:'<path d="M2 8q10-8 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 19h.1"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
 people:'<circle cx="9" cy="8" r="4"/><path d="M2 20q0-6 7-6t7 6M16 5q6 3 0 6M18 15q4 1 4 5"/>',
 home:'<path d="m2 11 10-9 10 9M5 9v12h14V9M10 21v-7h4v7"/>',
 star:'<path d="m12 2 3 6.5 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',
 play:'<path d="M6 3v18l14-9Z" fill="currentColor"/>'
}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[n]+'</svg>'
const button=(id,label,icon='',style='')=>'<button data-act="'+id+'" class="'+style+'">'+(icon?ic(icon):'')+label+'</button>'
const round=(id,icon,label)=>'<button data-act="'+id+'" title="'+label+'" aria-label="'+label+'" class="round">'+ic(icon)+'</button>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const colors=['#51f2c5','#ffd03b','#ff729b','#a892ff','#71cdfa','#f72729'], colNames=['薄荷綠','檸檬黃','蜜桃粉'], acts=['彈跳','搖擺','瞓覺'], zones=['魚蛋檔','燒賣檔','糖水舖','茶餐廳']
const thumbnails=new Map()
function jelly(f=0){
 if(!thumbnails.has(f)){
  const c=document.createElement('canvas');c.width=c.height=144
  software(c)(.17,.09,f);thumbnails.set(f,c.toDataURL())
 }
 return '<img alt="" class="jelly" src="'+thumbnails.get(f)+'">'
}
let sound=localStorage.sfx!=='off',audio, state, mode='home',face=0,ip, screen='',pending=false,epoch=0,noticeTimer,delay=0,selected=-1,fail=false,next=0,modal='',stamp=0,lastBeat=-1
let device=localStorage.partyPlayer
if(!device){device=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');localStorage.partyPlayer=device}
function beep(freq=520,len=.09){
 if(!sound||!audio||audio.state!=='running')return
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='sine';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*1.5,audio.currentTime+len)
 g.gain.setValueAtTime(.068,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+len)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+len)
}
// Short mechanical effects with a shared noise sample. Respects the mute toggle.
let noiseSample
function fxSound(type,pan=0){
 if(!sound||!audio||audio.state!=='running')return
 if(!noiseSample){
  noiseSample=audio.createBuffer(1,Math.floor(audio.sampleRate*.32),audio.sampleRate)
  const data=noiseSample.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }
 const burst=(hz,len,volume,offset=0)=>{
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  src.buffer=noiseSample;filter.type='lowpass'
  const at=audio.currentTime+offset
  filter.frequency.setValueAtTime(hz,at)
  filter.frequency.exponentialRampToValueAtTime(hz*.23,at+len)
  gain.gain.setValueAtTime(volume,at)
  gain.gain.exponentialRampToValueAtTime(.0001,at+len)
  src.connect(filter);filter.connect(gain)
  if(audio.createStereoPanner&&pan){const p=audio.createStereoPanner();p.pan.value=pan;gain.connect(p);p.connect(audio.destination)}
  else gain.connect(audio.destination)
  src.start(at);src.stop(at+len)
 }
 if(type==='bang'){burst(5300,.1,.32);burst(700,.3,.82);burst(3800,.07,.12,.17)}
 if(type==='click'){burst(4700,.055,.18);burst(1900,.08,.15,.06)}
 if(type==='take'){burst(2200,.16,.13);burst(5800,.08,.09,.09)}
 if(type==='step')burst(640,.14,.079)
}
function toast(t){$('#notice').textContent=t;$('#notice').classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').classList.remove('on'),3400)}
root.innerHTML='<div id="top"></div><div id="stage"></div><div id="warning"></div><dialog></dialog><div role="status" id="notice"></div>'
const dialog=$('dialog')
function popup(title,body,type=''){
 modal=type
 dialog.innerHTML=round('close','close','關閉')+'<h2>'+title+'</h2>'+body
 if(!dialog.open)dialog.showModal()
 pausePractice()
 dialog.scrollTop=0
}
function close(){dialog.close();modal=''}
function topbar(){
 const host=state?.host&&!state.demo
 $('#top').innerHTML='<div>'+ (mode==='home'?button('help','玩法教學','help','small glass'):round('exit','home','返回主畫面'))+(host?button('network',lan?'區域網絡':'網上伺服器',lan?'wifi':'globe','small glass'):'')+'</div><div>'+(host&&state.phase==='play'?button('manage','玩家','people','small glass'):'')+(mode!=='home'?round('help','help','玩法教學'):'')+round('sound',sound?'sound':'mute',sound?'關閉音效':'開啟音效')+(document.fullscreenEnabled?round('full','full','全螢幕'):'')+'</div>'
}
function home(){
 clearRecap();watchingMatch=''
 run?.stop();run=null;epoch++;state=null;keepAwake();mode='home';screen='';close();sessionStorage.removeItem('partySeat')
 history.replaceState(null,'',location.pathname);topbar()
 fail=false;$('#warning').innerHTML=''
 $('#stage').className='home'
 $('#stage').innerHTML='<img class="logo" src="/logo.svg" alt="扮嘢大作戰"><div class="tag">扮工偷嘢，邊個捉到你？</div><div class="menu">'+(isPC?button('host','開房做主持','tv','gold big'):'')+button('join','加入房間','phone','white big')+'<div class="quick">'+button('demo','單人試玩','game','small glass')+button('training','新手練習','star','small glass')+'</div>'+'</div>'
}
function preview(){
 return '<div class="preview"><canvas width="700" height="410" aria-label="拖動旋轉 3D 角色"></canvas><div class="avatar"></div></div><div class="appearance">'+colors.map((c,i)=>'<button type="button" data-act="color:'+i+'" aria-label="'+(colNames[i]||['紫色','藍色','紅色'][i-3])+'" style="background:'+c+'"></button>').join('')+button('mood','換表情','','sub')+'</div><div class="suits">'+[4,0,1,2,3].map(i=>button('suit:'+i,costumes[i])).join('')+'</div>'
}
function avatar(){
 const canvas=$('.preview canvas')
 if(!canvas)return
 if(!canvas.dataset.done){
  canvas.dataset.done='1'
  if(window.partyModel?.(canvas,()=>face))$('.avatar').hidden=true
  else canvas.hidden=true
 }
 $('.avatar').innerHTML=jelly(face,Math.floor(face/6))
 document.querySelectorAll('.suits button').forEach((el,i)=>el.classList.toggle('active',[4,0,1,2,3][i]===Math.floor(face/24)))
 document.querySelectorAll('.appearance button').forEach((el,i)=>el.classList.toggle('active',i===face%6))
}
function editProfile(){
 face=me().face
 popup('我的角色','<form class="edit">'+preview()+'<label>暱稱<input required maxlength="10" id="editName" value="'+esc(me().name)+'"></label>'+button('submit','儲存','','gold')+'</form>')
 avatar()
}
function joinForm(code=''){
 mode='join';face=localStorage.partyFace===undefined?101:Number(localStorage.partyFace);topbar()
 $('#stage').className='center'
 $('#stage').innerHTML='<form class="card join"><h1>加入房間</h1>'+preview()+'<label>房號<input required id="code" autocapitalize="characters" autocomplete="off" maxlength="5" placeholder="5 位房號" value="'+esc(code)+'"></label><label>暱稱<input required id="nick" maxlength="10" autocomplete="off" placeholder="你叫咩名？" value="'+esc(localStorage.partyNick||'')+'"></label><details id="return"><summary>轉網絡後返原位</summary><input id="pin" placeholder="舊畫面嘅 6 位回房碼" inputmode="numeric" maxlength="6" value="'+esc(sessionStorage.oldPin||'')+'"></details>'+button('submit','入場','play','gold')+'</form>'
 avatar()
}
const rules=[
 '保安靠行為認人。小偷偷普通貨 +2、金貨 +3，偷過又逃脫 +2。',
 '全員扮員工。每 30 秒重新鬥偷貨，總件數最多贏。誤射 NPC 會上銬及曝光 30 秒。',
 '只得獵人有槍。其他人輪流去唔同工位扮工，避過追捕。'
]
function help(){
 popup('點樣玩？','<section>主持揀模式、人數上限同場景，大家用手機掃碼。入場後會換上同 NPC 一樣嘅制服。<h3>神偷爭霸 · 件數決勝</h3>'+rules[1]+' 每次轉枱先可以再偷，每件貨計一件，被擊倒都保留紀錄。每段結束，冇偷嘢嘅人全部出局。人人有偷就淘汰該段最低嘅一個，同分最低一齊留低。最尾一段直接結算，同分並列。<br>每人有 1 發子彈，每偷滿 2 件補 1 發，最多儲 2 發。撳「拔槍」再射擊。擊倒對手唔加分。上銬期間可以走同偷，唔可以射。<h3>保安捉賊</h3>'+rules[0]+'<h3>獵人追蹤</h3>'+rules[2]+' 對準工位長按，做過嘢又生還加 5 分。<h3>追捕規則</h3>保安同獵人按人數輪流做。捉到一個 +3，捉晒另加 3。射空或射錯都扣彈。彈數係被追人數加 2，5 個起加 3。22 秒冇偷或冇轉工位就吹口哨。<h3>操作</h3>左邊搖桿行路，拖畫面轉身。行近黃點，對準企定長按一秒。電腦用 WASD 行、方向鍵轉視角、空白鍵行動、F 切換。'+(state?.pin?pinInfo():'')+'</section>'+button('close','明白','','gold'))
}
let map=0,cap=6,kind=1
const kinds=id=>'<div class="maps kinds">'+[1,0,2].map(i=>button('kind:'+i,modes[i],'',id===i?'active':'')).join('')+'</div><p class="rules">'+rules[id]+'</p>'
const maps=(id)=>'<div class="maps">'+plans.map((m,i)=>button('map:'+i,m.name,'',id===i?'active':'')).join('')+'</div>'
const capacity=(n,lower=2)=>'<label class="capacity">人數上限<select aria-label="人數上限" id="cap">'+Array.from({length:13-lower},(_,i)=>'<option value="'+(lower+i)+'" '+(lower+i===n?'selected':'')+'>'+(lower+i)+' 人</option>').join('')+'</select></label>'
const info=(n,k)=>{const b=balance(n,k);return (k===1?'全員有槍 · 每人 1 發起':(k===2?'1 獵人 · '+(n-1)+' 員工':'1 保安 · '+(n-1)+' 小偷')+' · '+b.ammo+' 發子彈')+' · '+b.duration/1000+' 秒'}
function hostMenu(){
 popup('開房做主持',kinds(kind)+maps(map)+capacity(cap)+'<p id="balance">滿房　'+info(cap,kind)+'</p>'+button(lan?'online':'create','網上伺服器','globe','gold')+'<p>朋友可以用 Wi-Fi 或流動數據加入。</p>'+button(lan?'create':'lan','區域網絡','wifi','white')+'<p>同一個 Wi-Fi，斷咗外網都玩到。</p>','settings')
}
function solo(){
 popup('單人試玩',kinds(kind)+maps(map)+(kind===1?button('try:2','挑戰 3 個電腦對手','game','gold')+'<p>長按偷取，撳「拔槍」切換。每偷兩件補一發。</p>':button('try:1',kind===2?'扮員工':'做小偷','game','gold')+button('try:0',kind===2?'做獵人':'做保安','search','white')+'<p>1 個追捕者，3 個目標，5 發子彈。扮員工或做小偷時，單獨挑戰電腦。</p>'),'solo')
}
function network(){
 const move=!!state?.transfer
 const msg=move?'<p>保留已完成回合嘅分數，今局由頭玩。請先叫大家記低手機嘅<strong>回房碼</strong>，再掃新 QR Code，用原名同回房碼入場。</p>':''
 if(lan)popup('轉去網上伺服器',msg+button('online','開網上房間','globe','gold'),'network')
 else popup('區域網絡',msg+'<section><h3>第一次用</h3>趁有網絡，先喺主持電腦裝好 Node.js 20 或以上，再下載同解壓遊戲包。<a href="/party-kit.zip" download>下載區域網絡遊戲包</a><h3>每次開房</h3>Windows 雙擊 Start.cmd，macOS 或 Linux 喺解壓後嘅資料夾執行 <code>node server.mjs</code>。保持視窗開啟，所有人連同一個 Wi-Fi。</section>'+button('local',move?'轉去本機繼續':'已啟動，開本機房間','wifi','gold')+'<p>如果連唔到，請先啟動本機伺服器。</p>','network')
}
function switchTo(url){
 const data=state?.transfer||{players:[],round:0,map,cap,kind}
 const hash=data?'#move='+encodeURIComponent(JSON.stringify(data)):'#create'
 window.open(url+'/'+hash,'_blank','noopener,noreferrer')
}
function QR(url){
 if(!window.PartyQR)return ''
 const qr=new window.PartyQR(-1,0);qr.addData(url);qr.make()
 const n=qr.getModuleCount();let path=''
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path+='M'+x+' '+y+'h1v1h-1Z'
 return '<svg class="qr" role="img" aria-label="掃碼入房" viewBox="-4 -4 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><path d="'+path+'" fill="#140c2e"/></svg>'
}
const invite=()=> (lan?ip:location.origin)+'/?room='+state.code
const me=()=>state.players.find(p=>p.id===state.me)
const pinInfo=()=>'<small class="pin">轉網絡用嘅回房碼　<b>'+state.pin+'</b></small>'
function roster(manage=false){
 return '<div class="roster">'+state.players.map(p=>'<div>'+jelly(p.face,Math.floor(p.face/6))+'<span>'+esc(p.name)+(p.away?' · 待回房':'')+(p.id===state.me?' (你)':'')+'</span>'+(manage?round('kick:'+p.id,'close','踢走 '+esc(p.name)):'')+'</div>').join('')+'</div>'
}
function lobby(){
 const n=state.players.length,host=state.host
 if(lan&&host&&!state.ips.includes(ip))ip=state.ips[0]
 const ready=n>=2&&!state.players.some(p=>p.away)
 return '<div class="card lobby '+(host?'':'slim')+'">'+(host?'<div class="scan"><h2>掃碼加入</h2>'+(lan&&!ip?'<p>搵唔到區域網絡 IP，請連接 Wi-Fi。</p>':QR(invite()))+'<div class="roomcode">'+state.code+'</div>'+button('copy','複製邀請連結','copy','sub')+(lan&&ip?'<select aria-label="本機 IP" id="ip">'+state.ips.map(x=>'<option '+(x===ip?'selected':'')+'>'+x+'</option>').join('')+'</select>':'')+'</div>':'')+'<div class="list"><h2>'+(host?'等緊大家入場':'已入房 · '+state.code)+'</h2><p>'+n+' / '+state.cap+' 位玩家</p>'+(host?kinds(state.kind)+maps(state.map)+capacity(state.cap,Math.max(2,n))+'<p class="setup">'+(n<2?'滿房　':'開局　')+info(n<2?state.cap:n,state.kind)+'</p>':'<p>'+modes[state.kind]+' · '+plans[state.map].name+'</p><p class="rules">'+rules[state.kind]+'</p>')+(n?roster(host):'<div class="empty">'+jelly(101)+'<p>等緊第一位玩家…</p></div>')+(host?'<button class="gold" data-act="start" '+(ready?'':'disabled')+'>'+ic('play')+(ready?(state.round&&state.round<n?'繼續遊戲':'開始遊戲'):n<2?'至少 2 人開局':'等緊玩家回房')+'</button>':button('edit','改名同造型','','white')+'<p>等主持開局</p>'+pinInfo())+'</div></div>'
}
let prediction
try{prediction=JSON.parse(sessionStorage.guess||'null')}catch{}
function revealGuess(s){
 if(s.phase!=='result'||prediction?.match!==s.match||prediction.me!==s.me)return ''
 const person=s.players.find(p=>p.slot===prediction.slot)
 return '<p class="guessLine">'+(person?'估中！你揀嘅係 '+esc(person.name):'睇走眼喇！你揀嘅係 NPC')+'</p>'
}
let watchingMatch='',recapTimer,recapMatch='',recapType=''
const spectator=s=>s.host||!!(me()?.hit&&watchingMatch===s.match)
function clearRecap(){
 clearTimeout(recapTimer);$('#recap')?.remove();recapType=recapMatch=''
}
function recapture(s,end){
 const p=me(),[title,why]=verdict(s,p)
 const op=s.training?'challenge':end?'report':'spectate'
 if(recapMatch===s.match&&recapType===op)return
 clearRecap();recapType=op;recapMatch=s.match
 const panel=document.createElement('div')
 panel.id='recap';panel.setAttribute('role','alertdialog');panel.setAttribute('aria-label',title)
 const next=s.training?'挑戰電腦對手':end?'查看成績表':'開始觀戰'
 const btn=s.demo?'再試一局':''
 const details=s.training&&s.reason==='訓練完成'?'已識移動、偷取同射擊':p&&!p.detective?(s.kind===2?'扮工 '+p.count+' 次':'已偷 '+p.count+' 件')+'　·　命中 '+p.kills+' 人':modes[s.kind]
 panel.innerHTML='<section><div class="ticket">'+(end?(s.training?'新手練習':p?.hit?'回合結束　/　'+esc(s.reason):modes[s.kind]+'　/　回合結束'):'你已出局　/　仲有 '+s.remaining+' 人')+'</div><h2>'+esc(title)+'</h2><p>'+esc(why)+'</p><strong>'+details+'</strong>'+revealGuess(s)+button(op,next,'play','gold')+(btn?button('retry',btn,'game','glass small')+button('exit','返回主畫面','','backHome'):'')+(end&&!s.demo?'<small>3 秒後顯示成績同投票</small>':'')+'</section>'
 root.appendChild(panel)
 run?.freeze()
 if(end&&!s.demo)recapTimer=setTimeout(()=>{clearRecap();render()},2700)
 beep(p?.hit?165:765,.26)
}
function result(){
 const s=state,free=s.kind===1,hunt=s.kind===2,end=free||s.round>=s.players.length||s.demo
 const ranked=[...s.players].sort((a,b)=>b.score-a.score),top=ranked[0]?.score||0
 const title=free?'神偷爭霸':modes[s.kind]+' · 第 '+s.round+' 回合'
 const winners=ranked.filter(p=>p.score===top).map(p=>esc(p.name))
 const personal=me()?.hit?verdict(s,me()):null
 const win=top===0?'今局冇人得分':(end?'冠軍':'暫時領先')+'　'+winners.join('、')+(free?'　'+top+' 件':'')
 // Show one earned highlight without breaking tied rankings.
 const feats=[]
 const badge=(key,label,unit)=>{
  const max=Math.max(...s.players.map(p=>p[key]||0))
  const leaders=s.players.filter(p=>p[key]===max)
  if(max&&leaders.length===1)feats.push('<span><b>'+label+'</b> '+esc(leaders[0].name)+' · '+max+unit+'</span>')
 }
 badge('count',hunt?'最勤力員工':'快手神偷',hunt?' 次':' 件')
 badge('kills','神射手',' 人')
 badge('errors','誤射王',' 次')
 const highlights=feats.length?'<div class="badges">'+feats.join('')+'</div>':''
 const votes=a=>s.players.filter(p=>p.vote===a).length
 const answer=me()?.vote,nextLabel=end?'再玩一場':'下一回合'
 const tally='<div class="vote"><div id="voteClock"></div><div class="maps">'+['again','back'].map((a,i)=>{
  const label=(i?'返回大堂':nextLabel)+'　'+votes(a)+'/'+s.players.length
  return s.host?'<strong>'+label+'</strong>':button('vote:'+a,label,'',answer===a?'active':'')
 }).join('')+'</div></div>'
 return '<div class="card result report"><div class="fileline"><b>第 '+s.round+' 局　/　'+s.code+'</b><span>'+plans[s.map].name+'</span></div><h1>'+title+'</h1><p>'+esc(s.reason)+' · 全場 '+s.guesses.length+' 槍 · 誤射 '+s.players.reduce((n,p)=>n+p.errors,0)+' 次</p>'+(personal?'<p class="lossLine">'+esc(personal.join(' · '))+'</p>':'')+revealGuess(s)+'<h3>'+win+'</h3>'+highlights+'<table><thead><tr><th>玩家</th><th>'+(hunt?'扮工':'偷取')+'</th><th>命中</th><th>誤射</th><th>狀態</th>'+(free?'':'<th>總分</th>')+'</tr></thead><tbody>'+ranked.map(p=>'<tr class="'+(p.id===s.me?'mine':'')+'"><td>'+jelly(p.face)+'<b>'+esc(p.name)+'</b></td><td>'+(p.detective?'—':p.count)+'</td><td>'+p.kills+'</td><td>'+p.errors+'</td><td><span class="'+(p.detective?'blue':!p.hit?'green':p.reason.includes('出局')?'amber':'red')+'">'+(p.detective?(hunt?'獵人':'保安'):p.reason||'生還')+'</span></td>'+(free?'':'<td>'+p.score+'</td>')+'</tr>').join('')+'</tbody></table>'+(s.demo?button('demo','再試一次','game','gold')+button('exit','返回主畫面','','sub'):tally+(s.host?'<div class="hostActions">'+button('start',nextLabel,'play','gold')+button('lobby','返回大堂','','white')+'</div>':pinInfo()))+'</div>'
}
setInterval(()=>{
 const el=$('#voteClock')
 if(!el||state?.phase!=='result')return
 const t=Math.ceil((state.voteTime-Date.now()+stamp)/1000)
 const n=state.players.filter(p=>p.vote==='again').length
 const decision=n>state.players.length/2?'夠票再玩 · '+t+' 秒後開局':state.players.some(p=>p.vote)?'暫時未夠票 · '+t+' 秒後返大堂':'投票仲有 '+t+' 秒 · 過半票就繼續'
 el.textContent=t>0?decision:'投票結束 · 等主持決定'
 document.querySelectorAll('[data-act^="vote:"]').forEach(b=>b.disabled=t<=0)
},150)
function render(sentPose){
 const s=state
 if(recapMatch&&recapMatch!==s.match)clearRecap()
 if(s.phase==='result'&&mode==='play'&&run&&run.match===s.match){recapture(s,true);mode='recap';return}
 if(['report','challenge'].includes(recapType)&&s.phase==='result')return
 if(s.phase==='lobby'&&['play','recap'].includes(mode))toast('主持已中止今局，返回大堂')
 if(s.phase==='play'&&mode==='result')toast('新一局即將開始，留意倒數同身份')
 if(s.phase==='lobby'&&mode==='result')toast('回到大堂，可以揀下一場模式')
 if(s.phase==='closed'){home();return}
 mode=s.phase
 if(!dialog.open){kind=s.kind;map=s.map;cap=s.cap}
 const key=[s.kind,s.map,s.cap,s.code,s.match,mode,watchingMatch,mode==='play'?'':JSON.stringify(s.players),ip].join('|')
 if(key!==screen){
  run?.stop();run=null
  if(s.phase!=='lobby'&&$('dialog .edit'))close()
  screen=key;selected=-1;lastBeat=-1;topbar();keepAwake()
  $('#stage').className=mode==='play'?'playing':'center'
  $('#stage').innerHTML=mode==='lobby'?lobby():mode==='result'?result():matchUI()
  if(mode==='play'){sent='';startMatch()}
  if(mode==='result'&&!s.players.some(p=>p.vote))beep(860,.35)
 }
 if(mode==='play'){
  if(me()?.hit&&!spectator(s)){recapture(s,false);return}
  run?.sync(s,sentPose)
 }
}

let polling=false,actionBusy=false,version=0
function warn(b){
 if(fail===b)return
 fail=b
 $('#warning').innerHTML=b?'連線中斷，正嘗試重連…'+(state?.pin?'　回房碼 '+state.pin:''):''
}
async function request(op,data={}){
 const watching=op==='watch'||op==='sync'

 if(watching&&(actionBusy||polling))return
 if(!watching&&actionBusy)return
 if(watching)polling=true
 else {actionBusy=true;version++}
 const own=version,session=epoch,before=Date.now()
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),5000)
 try{
  const packet={op,code:state?.code,token:state?.token,match:state?.match,device,...data}
  const offline=(op==='demo'||offlinePractice.owns(state))&&typeof crypto.randomUUID==='function'
  const out=offline?await offlinePractice.send(packet):await (await fetch('/api/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(packet),signal:controller.signal})).json()
  if(session!==epoch||version!==own)return
  warn(false)
  if(out.error){
   if(!state&&location.hash&&!dialog.open)home()
   if(out.error.includes('回房碼')&&$('#return'))$('#return').open=true
   if(watching&&/已離開|已關閉|請輸入 5 位房號/.test(out.error)){const old=state.code;localStorage.removeItem('seat-'+old);home();if(code)joinForm(old)}
   else if(watching){next=Date.now()+1000;if(!out.error.includes('回合已更新'))warn(true)}
   toast(/D1_|SQLITE|database/i.test(out.error)?'房間暫時繁忙，請再試':out.error);return
  }
  if(!watching&&!['take','work','fire'].includes(op)||state?.phase&&state.phase!==out.phase&&modal!=='network')close()
  if(op==='take'&&run&&out.phase==='play'){
   run.ownTake(out.events?.at(-1)?.t)
   fxSound('take');beep(1080,.22)
   if(out.kind===2)run.status('扮工成功 · 下一次要轉工位')
   else run.status(out.kind===1&&out.private.count%2===0?'得手！補充子彈':'得手！轉個位置再偷')
  }
  state=out
  stamp=Date.now()-Math.min(350,(Date.now()-before)/2)
  if(op==='join'||op==='edit')localStorage.partyNick=data.name
  if(state.pin&&sessionStorage.oldPin!==state.pin)sessionStorage.oldPin=state.pin
  if(state.pin&&String(me().face)!==localStorage.partyFace)localStorage.partyFace=me().face
  if(!watching&&['join','create','demo'].includes(op)&&state.phase!=='closed'){
   sessionStorage.partySeat=JSON.stringify({code:state.code,token:state.token})
   if(!state.host&&!state.demo)localStorage['seat-'+state.code]=state.token
   if(location.hash)history.replaceState(null,'',location.pathname)
  }
  render(data.pose)
  next=mode==='play'?Math.max(Date.now()+18,before+(offline?45:lan?70:125)):Date.now()+(mode==='lobby'?800:500)
 }catch(e){
  if(session!==epoch||version!==own)return
  if(e instanceof TypeError&&!String(e).includes('fetch')&&state?.phase){console.error(e)}
  sent='';if(state)warn(true)
  else {if(location.hash&&!dialog.open)home();toast('連唔到伺服器，請檢查網絡再試')}
  next=Date.now()+1000
 }finally{
  clearTimeout(timeout)
  if(watching)polling=false
  else actionBusy=false
 }
}
let sent='',lastSend=0
setInterval(()=>{
 if(!state||state.demo&&(state.phase==='result'||dialog.open)||Date.now()<next||document.hidden||actionBusy||polling)return
 if(run&&state.phase==='play'&&!state.host&&!me()?.hit&&state.elapsed>=0){
  const pose=run.pose(),id=JSON.stringify(pose)
  if(id!==sent||Date.now()-lastSend>1500){sent=id;lastSend=Date.now();request('sync',{pose});return}
 }
 request('watch')
},24)
function pausePractice(){
 if(offlinePractice.owns(state))offlinePractice.pause(document.hidden||dialog.open)
 if(!document.hidden&&!dialog.open)next=0
}
document.addEventListener('visibilitychange',pausePractice)
dialog.addEventListener('close',()=>{modal='';pausePractice()})
window.addEventListener('pagehide',()=>{if(offlinePractice.owns(state))offlinePractice.pause(true)})
window.addEventListener('pageshow',pausePractice)
window.addEventListener('online',()=>{next=0})
root.addEventListener('change',e=>{
 if(e.target.id==='cap'){
  cap=Number(e.target.value)
  if(state?.host)request('cap',{cap})
  else $('#balance').textContent='滿房　'+info(cap,kind)
 }
 if(e.target.id==='ip'){ip=e.target.value;screen='';render()}})
root.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.classList.contains('edit'))request('edit',{face,name:$('#editName').value.trim()})
 else request('join',{face,name:$('#nick').value.trim(),code:$('#code').value.toUpperCase().trim(),pin:$('#pin').value.trim()})
})
root.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-act]')
 if(!btn)return
 const [id,a,b]=btn.dataset.act.split(':')
 if(id!=='submit')e.preventDefault()
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
 if(id!=='sound')beep()
 switch(id){
 case 'help':help();break
 case 'sound':sound=!sound;localStorage.sfx=sound?'on':'off';beep();topbar();break
 case 'full':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('請用瀏覽器嘅全螢幕功能')}break
 case 'exit':if(!state||state.demo){home();break}
  popup(state.host?'關閉房間？':'離開畫面？','<p>'+(state.host?'所有玩家會離開，分數會清除。':'掃原本 QR Code 可以返嚟。')+'</p>'+button('leave','確認離開','','gold'));break
 case 'leave':if(state?.host)request('end');else home();break
 case 'join':joinForm();break
 case 'host':hostMenu();break
 case 'lan':case 'network':network();break
 case 'local':switchTo(local);break
 case 'online':switchTo(online);break
 case 'close':close();break
 case 'demo':solo();break
 case 'training':request('demo',{map,kind:1,training:true});break
 case 'challenge':clearRecap();mode='recap';render();request('demo',{map,kind:1});break
 case 'spectate':if(state?.phase==='play'&&me()?.hit){watchingMatch=state.match;clearRecap();render()}break
 case 'report':clearRecap();mode='recap';render();break
 case 'retry':{const {map,kind,practice,training}=state;clearRecap();mode='recap';render();request('demo',{map,kind,practice,training});break}
 case 'try':request('demo',{map,kind,practice:a==='1'});break
 case 'kind':kind=Number(a);if(dialog.open){if(modal==='solo')solo();else hostMenu()}else if(state.kind!==kind){if(state.round)popup('更換模式？','<p>轉模式會清除上個模式嘅分數。</p>'+button('changeKind','轉去'+modes[kind],'play','gold'));else request('kind',{kind})}break
 case 'changeKind':request('kind',{kind});break
 case 'vote':request('vote',{choice:a});break
 case 'map':map=Number(a);if(dialog.open){if(modal==='solo')solo();else hostMenu()}else request('map',{map});break
 case 'create':request('create',{cap,map,kind});break
 case 'start':case 'lobby':request(id);break
 case 'manage':popup('玩家管理',roster(true)+button('reset','中止今局，返回大堂','','white'));break
 case 'reset':popup('中止今局？','<p>今局唔計分，保留之前嘅分數。</p>'+button('lobby','返回大堂','','gold'));break
 case 'kick':popup('移除 '+esc(state.players.find(p=>p.id===a).name)+'？','<p>對方會被踢出房間。'+(state.phase==='play'?'今局會中止，大家返回大堂。':'')+'</p>'+button('confirm:'+a,'確認踢走','','gold'));break
 case 'confirm':request('kick',{id:a});break
 case 'copy':try{await navigator.clipboard.writeText(invite());toast('已複製邀請連結')}catch{popup('邀請連結','<input readonly value="'+esc(invite())+'">');$('dialog input').select()}break
 case 'edit':editProfile();break
 case 'color':face=Math.floor(face/6)*6+Number(a);avatar();break
 case 'mood':face=Math.floor(face/24)*24+(face+6)%24;avatar();break
 case 'suit':face=Number(a)*24+face%24;avatar();break
 }
})
let run=null
function matchUI(){
 const s=state,p=me(),tv=spectator(s),guard=p?.detective
 return '<div class="match '+(tv?'broadcast':'')+'"><canvas id="floor" aria-label="'+(tv?'全場即時俯視':'第一身遊戲畫面')+'"></canvas><canvas id="fx"></canvas><div id="role"></div><div id="score"></div><div id="time"></div><div id="cue"></div><div id="story"></div><div id="brief"></div><div id="deadline" role="status"></div><div id="mission"></div><div id="trail"></div><div id="feed"></div><div id="guessTip"></div>'+(tv?'':'<div id="stick"><span></span></div><button id="use" class="focusbutton">'+(guard?'射擊':'偷取')+'</button><button id="alt" class="secondary">'+(guard?'放大':'扮工')+'</button><div id="hint"></div>')+'</div>'
}
function startMatch(){
 const board=$('#floor'),overlay=$('#fx'),hud=overlay.getContext('2d'),v=viewport(board)
 const f=layout(state.map),me0=me(),tv=spectator(state),guard=me0?.detective,slot=me0?.slot
 const training=state.training,free=state.kind===1,hunt=state.kind===2,copName=hunt?'獵人':'保安'
 let armed=guard,timer,once=0
 const drive=driver()
 let frozen=false,serverTime=state.elapsed,previousCut=state.cut
 const player={...state.private?.pose,bob:0,pitch:.165,zoom:1}
 const stepper=$('#stick'),use=$('#use'),alt=$('#alt')
 const listeners=new AbortController()
 const keys=new Set(),others=[],cop={}
 let stick=null,look=null,dx=0,dz=0,last=performance.now(),walk=0,hold=null,aim=-1,target=-1,zoom=false,bang=-500,reload=0,lastClock='',hints=true
 let seen='',flash='',until=0,confirmHit=0
 const textAt=(id,msg)=>{const el=$(id);if(el&&el.textContent!==msg)el.textContent=msg}
 const time=()=>state.elapsed+(fail?0:Math.min(2200,Date.now()-stamp))
 const pose=()=>({x:+player.x.toFixed(3),z:+player.z.toFixed(3),a:+player.a.toFixed(4),v:player.v||0})
 const status=(msg,ms=1900)=>{flash=msg;until=performance.now()+ms}
 const reports=[]
 if(tv)$('#feed').innerHTML='<strong>現場動態</strong><span>留意邊個有可疑動作</span>'
 const news=e=>{
  if(e.type==='theft')return f.loot[f.items[e.item].kind]+' 被偷走'
  if(e.type==='catch')return e.name+(free?' 被擊倒':' 被捉到')
  if(e.type==='cut')return (e.names||[]).slice(0,2).join('、')+(e.n>2?' 等 '+e.n+' 人':'')+' 盤點出局'
  return ({miss:'有人射失',npc:'有人誤射 NPC',tie:'盤點同分，無人出局',whistle:'有人吹口哨'})[e.type]
 }
 const controls={pose,status,match:state.match,freeze(){frozen=true;clearTimeout(timer);listeners.abort();reset();board.closest('.match').classList.add('paused')},ownTake(t){once=t},stop(){clearTimeout(timer);listeners.abort();v.destroy()},sync(s,sentPose){
  const q=s.private?.pose
  if(!tv)drive.acknowledge(q,sentPose)
  if(tv){
   let changed=false
   for(const e of s.events){
    const id=[e.t,e.type,e.item,e.x,e.z,e.name].join('/')
    if(reports.some(r=>r.id===id))continue
    const sec=Math.floor(e.t/1000)
    reports.unshift({id,row:'<span><b>'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</b>'+esc(news(e))+'</span>'})
    changed=true
   }
   reports.length=Math.min(12,reports.length)
   if(changed)$('#feed').innerHTML='<strong>現場動態</strong>'+reports.slice(0,3).map(r=>r.row).join('')
  }
  if(s.cut>previousCut){
   const cut=s.events?.find(e=>e.type==='cut'&&e.t===previousCut)
   previousCut=s.cut
   status((cut?cut.n+' 人出局':'盤點完成')+(tv?' · 新一段開始':' · 你過關喇，繼續偷！'),3200)
   return
  }
  const e=s.events?.at(-1)
  if(e&&seen!==e.type+e.t){
   seen=e.type+e.t
   const theft=e.type==='theft',noise=e.type==='whistle',d=tv?0:dist(player,e)
   const side=tv?0:Math.sin(wrap(angle(player,e)-player.a))
   const behind=!tv&&Math.cos(wrap(angle(player,e)-player.a))<-.72
   const where=tv?'':behind?'身後':Math.abs(side)<.35?'前面':side<0?'左邊':'右邊'
   if(theft&&d<8&&e.t!==once){
    fxSound('take',side||0);beep(900,.16)
    status(tv?'失物通報　'+f.loot[f.items[e.item].kind]+' 唔見咗':where+'有聲！有人落手偷嘢')
   }
   if(noise&&d<11){
    beep(1350,.46)
    status(tv?'有人吹口哨！':d<.15?'你吹咗口哨！快啲轉位':where+'傳嚟口哨聲')
   }
   if(e.by!==s.me&&['npc','catch','miss'].includes(e.type))fxSound('bang',side||0)
   if(e.type==='npc'){beep(110,.3);status(free?'誤射 NPC！射手曝光 30 秒':e.by===s.me?'誤射 NPC！扣一發子彈':copName+' 誤射 NPC！',2300)}
   if(e.type==='cut')status('盤點完畢 · '+e.n+' 人出局',2600)
   if(e.type==='tie')status('最低同分 · 全員留低',2000)
   if(e.type==='catch'||e.type==='miss'){
    beep(e.name?810:134,.24)
    const mine=!!s.me&&e.by===s.me
    if(mine&&e.name)confirmHit=performance.now()+380
    status(e.name?(mine?'你擊中咗 '+e.name+'！':e.name+' 被擊中！'):mine?'射失！扣一發子彈':'有人開槍射失！',2300)
   }
  }
 }}
 run=controls
 board.addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  if(run!==controls||!board.isConnected||frozen)return
  // Safari can evict a canvas after switching apps. Rebuild the arena
  // using software instead of waiting indefinitely on a black screen.
  fallbackGraphics=true;screen='';render();toast('已切換畫面模式，繼續遊戲')
 },{signal:listeners.signal})
 v.build(b=>interior(b,f,tv))
 function frameSize(){
  const d=Math.min(devicePixelRatio||1,1.65)
  overlay.width=Math.round(overlay.clientWidth*d);overlay.height=Math.round(overlay.clientHeight*d)
  hud.setTransform(d,0,0,d,0,0)
 }
 frameSize()
 window.addEventListener('resize',frameSize,{signal:listeners.signal})
 const canGuess=tv&&!state.host&&me0?.hit
 let suspect=canGuess&&prediction?.match===state.match&&prediction.me===state.me?prediction.slot:-1
 if(canGuess){
  textAt('#guessTip',suspect<0?'估邊個係真人？撳一個員工，完場揭曉':'已揀好 · 完場揭曉')
  board.addEventListener('pointerdown',e=>{
   if(suspect>=0||frozen)return
   let best=Infinity,choice=-1
   const r=board.getBoundingClientRect()
   others.forEach((person,i)=>{
    if(person.hit)return
    const point=v.project(person.x,.94,person.z)
    const d=Math.hypot(point.x-e.clientX+r.left,point.y-e.clientY+r.top)
    if(d<best&&d<Math.max(24,point.sc*.95)){choice=i;best=d}
   })
   if(choice<0){status('撳近啲員工再試');return}
   prediction={match:state.match,me:state.me,slot:choice}
   suspect=choice
   try{sessionStorage.guess=JSON.stringify(prediction)}catch{}
   beep(730,.15);textAt('#guessTip','已揀好 · 完場揭曉')
  },{signal:listeners.signal})
 }
 const role=tv?(me0?.hit?me0.reason+' · 觀戰':f.name+' · '+modes[state.kind]):guard?copName:free?'神偷':hunt?'員工':'小偷'
 if(free&&!tv)textAt('#alt','拔槍')
 if(hunt&&!tv&&!guard)alt.hidden=true
 function complete(){
  if(!hold||!use.isConnected||state.ending||fail||dialog.open||run!==controls)return
  if(player.v>.6||hold.item!==nearItem(f,player,state.taken)){release();return}
  const item=hold.item
  release()
  request('take',{pose:pose(),item})
 }
 textAt('#role',role)
 function press(){
  try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
  if(state.ending||fail||actionBusy)return
  const wait=Math.max(0,-time())
  if(wait&&(armed||wait>1400)){status('等倒數完結先',800);return}
  hints=false
  if(armed){
   if(free&&state.private.cuff>time()){status('上銬中 · 收槍繼續偷');return}
   if(!state.life){status('冇子彈，收槍再偷嘢');return}
   if(performance.now()<reload)return
   bang=performance.now();reload=bang+860;fxSound('bang')
   request('fire',{pose:pose(),slot:aim})
  }else if(target>=0){
   if((hunt||free)&&f.items[target].desk===state.private.lastDesk){status(hunt?'去另一個工位扮工':'去另一張枱再偷');return}
   release();hold={at:performance.now()+wait,item:target}
   timer=setTimeout(complete,1050+wait)
  }else status(hunt?'搵個新工位，對準黃點':'去另一張枱，對準黃點再長按',1500)
 }
 function release(){clearTimeout(timer);hold=null;use?.style.setProperty('--fill','0%')}
 function secondary(){
  hints=false
  if(free){
   if(time()<0)return
   if(training&&state.private.count<2){status('先偷兩件，再試拔槍');return}
   release()
   if(!armed&&(state.private.cuff>time()||!state.life)){status(state.private.cuff>time()?'上銬中，繼續偷嘢':'每偷兩件補一發');return}
   fxSound('click');armed=!armed;textAt('#alt',armed?'收槍':'拔槍');use.classList.remove('dim')
   return
  }
  if(hunt&&!guard)return
  if(guard){zoom=!zoom;textAt('#alt',zoom?'還原':'放大')}
  else if(time()>=0&&!actionBusy){request('work',{pose:pose()});status('扮工中 · 郁動可以離開')}
 }
 function pointer(e){
  if(!stick||stick.id!==e.pointerId)return
  const x=e.clientX-stick.x,z=e.clientY-stick.y,len=Math.max(39,Math.hypot(x,z))
  dx=x/len;dz=z/len
  stepper.firstChild.style.transform='translate('+dx*39+'px,'+dz*39+'px)'
 }
 const reset=()=>{drive.reset();stick=look=null;keys.clear();dx=dz=0;release();if(stepper)stepper.firstChild.style.transform=''}
 if(!tv&&!me0.hit){
  stepper.onpointerdown=e=>{
   const b=stepper.getBoundingClientRect()
   stick={id:e.pointerId,x:b.left+b.width/2,y:b.top+b.height/2}
   stepper.setPointerCapture(e.pointerId);pointer(e);hints=false
  }
  stepper.onpointermove=pointer
  stepper.onpointerup=stepper.onpointercancel=stepper.onlostpointercapture=e=>{
   if(e.pointerId!==stick?.id)return;stick=null;dx=dz=0;stepper.firstChild.style.transform=''
  }
  board.onpointerdown=e=>{look={id:e.pointerId,x:e.clientX,y:e.clientY};board.setPointerCapture(e.pointerId);hints=false}
  board.onpointermove=e=>{
   if(!look||look.id!==e.pointerId)return
   const k=3.15/Math.min(660,board.clientWidth)/player.zoom
   drive.pan((e.clientX-look.x)*k,(e.clientY-look.y)*k*.68)
   look.x=e.clientX;look.y=e.clientY
  }
  board.onpointerup=board.onpointercancel=()=>look=null
  use.onpointerdown=e=>{use.setPointerCapture(e.pointerId);press()}
  const finishPress=()=>{
   if(hold&&performance.now()-hold.at>=1050){complete();return}
   if(hold)status('按住直至圓圈填滿，放手會中斷',1650)
   release()
  }
  use.onpointerup=finishPress
  use.onpointercancel=use.onlostpointercapture=release
  alt.onclick=secondary
  window.addEventListener('keydown',e=>{
   if(dialog.open)return
   if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
   keys.add(e.code);hints=false
   if(!e.repeat&&['Space','KeyE'].includes(e.code))press()
   if(!e.repeat&&e.code==='KeyF')secondary()
  },{signal:listeners.signal})
  window.addEventListener('keyup',e=>{keys.delete(e.code);if(['Space','KeyE'].includes(e.code))finishPress()},{signal:listeners.signal})
  document.addEventListener('visibilitychange',reset,{signal:listeners.signal})
  window.addEventListener('blur',reset,{signal:listeners.signal})
  dialog.addEventListener('close',reset,{signal:listeners.signal})
 }
 function motion(dt,t){
  if(tv)return
  if(dialog.open||fail)reset()
  const k=key=>keys.has(key)?1:0
  player.a=wrap(player.a+(k('ArrowRight')-k('ArrowLeft'))*dt*2.14)
  player.pitch=clamp(player.pitch+(k('ArrowDown')-k('ArrowUp'))*dt*1.3,-.8,1)
  const a=dx+k('KeyD')-k('KeyA'),b=dz+k('KeyS')-k('KeyW')
  drive.step(player,f,dt,a,b,t>=0&&!fail?(guard?3.02:1.98):0)
  const lastStep=Math.floor(walk/Math.PI)
  walk+=player.v*dt*5
  if(lastStep!==Math.floor(walk/Math.PI))fxSound('step')
  player.bob+=(Math.sin(walk)*.007*Math.min(1,player.v)-player.bob)*(1-Math.exp(-dt*16))
  player.zoom+=((zoom?1.72:1)-player.zoom)*Math.min(1,dt*13)
  target=nearItem(f,player,state.taken)
  if((hunt||free)&&target>=0&&f.items[target].desk===state.private.lastDesk)target=-1
 }
 function stroke(x,y,X,Y,color,width=2){
  hud.strokeStyle=color;hud.lineWidth=width;hud.beginPath();hud.moveTo(x,y);hud.lineTo(X,Y);hud.stroke()
 }
 function dot(x,y,r,color,fill=false,width=2){
  hud.beginPath();hud.arc(x,y,r,0,Math.PI*2)
  if(fill){hud.fillStyle=color;hud.fill()}else{hud.lineWidth=width;hud.strokeStyle=color;hud.stroke()}
 }
 function label(p,txt,color='#fff',size=15){
  hud.font='900 '+size+'px system-ui';hud.textAlign='center';hud.lineWidth=4;hud.strokeStyle='#18112b'
  hud.strokeText(txt,p.x,p.y);hud.fillStyle=color;hud.fillText(txt,p.x,p.y)
 }
 function nameTag(p,txt,color='#fff',size=14){
  hud.font='800 '+size+'px system-ui,-apple-system,sans-serif'
  const tw=hud.measureText(txt).width,pw=tw+16,ph=size+10,rx=p.x-pw/2,ry=p.y-ph-4,r=ph/2
  hud.beginPath()
  if(hud.roundRect)hud.roundRect(rx,ry,pw,ph,r);else hud.rect(rx,ry,pw,ph)
  hud.fillStyle='rgba(20,14,38,.86)';hud.fill()
  hud.lineWidth=2;hud.strokeStyle=color;hud.stroke()
  hud.textAlign='center';hud.textBaseline='middle';hud.fillStyle='#fff'
  hud.fillText(txt,p.x,ry+ph/2+.5)
  hud.textBaseline='alphabetic'
 }
 function overlayUI(w,h,t,ts){
  const X=w/2,Y=h/2
  hud.clearRect(0,0,w,h)
  const g=free?null:v.project(cop.x,1.98,cop.z)
  if(free)others.forEach((q,i)=>{
   if(!(q.cuff>Math.max(0,t))||q.hit||(!tv&&slot===i))return
   const p=v.project(q.x,1.03,q.z)
   if(!tv&&p.d<.14)return
   const r=clamp(p.sc*.43,10,90)
   dot(p.x,p.y,r,'#ff315e',false,4)
   dot(p.x,p.y,r,'#ff315e40',true)
   label({x:p.x,y:p.y-r-(state.host&&q.name?32:7)},'曝光 '+Math.ceil((q.cuff-t)/1000)+'s','#ff829b',15)
  })
  if(tv&&!free){
   const base=v.project(cop.x,.05,cop.z)
   hud.beginPath();hud.moveTo(base.x,base.y)
   for(let i=-9;i<=9;i++){
    const a=cop.a+i*.069
    let end
    for(let r=.12;r<7;r+=.18){
     const next={x:cop.x+Math.sin(a)*r,z:cop.z-Math.cos(a)*r}
     if(Math.abs(next.x)>10.5||Math.abs(next.z)>7.6||!f.clear(cop,next))break
     end=next
    }
    if(end){const p=v.project(end.x,.05,end.z);hud.lineTo(p.x,p.y)}
   }
   hud.closePath();hud.fillStyle='#fff37e41';hud.fill()
   dot(base.x,base.y,Math.max(9,base.sc*.53),'#fcee5c',false,3)
   const guardPlayer=state.players.find(p=>p.detective)
   nameTag(g,guardPlayer?copName+' · '+guardPlayer.name:copName,'#ffed57',15)
  }
  const ev=state.events?.at(-1)
  if(ev&&t>=ev.t&&t-ev.t<1450){
   const q=v.project(ev.x,.9,ev.z)
   if(!tv&&ev.type==='whistle'&&q.d>.28&&dist(player,ev)<11&&f.clear(player,ev)){
    const ring=v.project(ev.x,1.91,ev.z)
    dot(ring.x,ring.y,8+((t-ev.t)%550)*.04,'#ffe867',false,2)
    dot(ring.x,ring.y,5,'#fff6b5',true)
   }else if(tv&&Number.isFinite(ev.a)){
    const end=v.project(ev.x+Math.sin(ev.a)*6,1,ev.z-Math.cos(ev.a)*6)
    stroke(q.x,q.y,end.x,end.y,ev.name?'#72ffe0':'#ff684c',4)
   }else if(tv){
    dot(q.x,q.y,16+((t-ev.t)%760)*.052,'#ffda51',false,3)
   }
  }
  if(tv){
   if(state.host){
    for(const q of others){
     if(q.hit||!q.name)continue
     const head=v.project(q.x,2.02,q.z)
     nameTag(head,q.name,colors[(q.face||0)%colors.length]||'#ffffff',14)
    }
   }
   if(suspect>=0&&others[suspect]&&!others[suspect].hit){
    const q=others[suspect],p=v.project(q.x,.94,q.z)
    dot(p.x,p.y,Math.max(16,p.sc*.83),'#62ffff',false,3)
    label({x:p.x,y:p.y-Math.max(20,p.sc*.87)},'？','#97fff7',18)
   }
   return
  }
  let nearest=Infinity;aim=-1
  if(armed)others.forEach((q,i)=>{
   if(i===slot||q.hit||dist(player,q)<.35||!f.clear(player,q))return
   const p=v.project(q.x,1.02,q.z)
   if(p.d>.15&&p.d<nearest&&Math.abs(p.x-X)<Math.max(13,p.sc*.39)&&Math.abs(p.y-Y)<Math.max(18,p.sc*.9)){aim=i;nearest=p.d}
  })
  if(!armed){
   let nearestItem=null,best=Infinity,marker=false
   for(const [i,q] of f.items.entries()){
    if(((hunt||free)&&state.private.lastDesk===q.desk)||state.taken.includes(i))continue
    const distance=dist(player,q),canSee=f.clear(player,q),cost=distance+(canSee?0:7)
    if(cost<best){best=cost;nearestItem=q}
    if(!canSee||distance>6.6)continue
    const p=v.project(q.x,1.25,q.z)
    if(p.d<.28)continue
    const on=i===target
    if(p.x>12&&p.y>90&&p.x<w-12&&p.y<h-60)marker=true
    if(on){
     const pulse=16+Math.sin(ts*.005)*2
     dot(p.x,p.y,pulse,'#ffe561a6',false,2)
     if(hold){
      hud.beginPath();hud.arc(p.x,p.y,23,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp((ts-hold.at)/1050,0,1))
      hud.strokeStyle='#66ffce';hud.lineWidth=4;hud.stroke()
     }
    }
    dot(p.x,p.y,on?8:4,'#ffea69',true)
    dot(p.x,p.y,on?12:6,'#3e2139',false)
    if(on)label({x:p.x,y:p.y-20},hunt?'長按扮工':f.loot[q.kind]+(free?' +1':q.kind===2?' +3':' +2'),'#ffee85')
   }
   let guide=''
   if(nearestItem&&!marker&&t>0){
    const dir=wrap(angle(player,nearestItem)-player.a)
    guide=(hunt?'下一個工位':'下一件貨')+'喺'+(Math.abs(dir)>2.5?'身後':Math.abs(dir)<.48?'前面':dir>0?'右邊':'左邊')
   }
   textAt('#trail',guide)
   if(g&&g.d>.25&&f.clear(player,cop))label(g,copName,'#ffe34f')
   if(hold){
    if(hold.item!==target||player.v>.6){release();status(hunt?'扮工中斷，企定再試':'偷取中斷，企定再試',900)}
    else{
     const pct=clamp((ts-hold.at)/1050,0,1)
     use.style.setProperty('--fill',100*pct+'%')
     if(pct>=1)complete()
    }
   }
   textAt('#use',t<0?(hold?'繼續按住':'準備 '+Math.ceil(-t/1000)):hold?(hunt?'扮緊…':'偷緊…'):target<0?'搵目標':hunt?'長按扮工':'長按偷取')
   use.classList.toggle('dim',target<0)
  }else{
   textAt('#trail','')
   const u=Math.min(w*.0026,h*.003,2.3)*(.93+.07*player.zoom)
   const recoil=clamp((ts-bang)/165,0,1)
   hud.save();hud.translate(X+w*.104,h+Math.sin(walk)*2-12*Math.sin(recoil*Math.PI));hud.scale(u,u)
   const shape=(color,...pts)=>{
    hud.fillStyle=color;hud.beginPath()
    for(let j=0;j<pts.length;j+=2)hud.lineTo(pts[j],pts[j+1])
    hud.closePath();hud.fill()
   }
   shape('#111931',-52,8,-39,-58,29,-68,92,9)
   shape('#354766',-19,3,15,-50,53,-41,98,7)
   shape('#e59558',-37,-47,-30,-63,32,-78,52,-37,16,-8,-10,-7)
   shape('#10162c',-48,-136,-9,-136,36,-70,26,-28,-28,-25,-49,-113)
   shape('#293756',-45,-125,-27,-62,-23,-29,22,-32,33,-62,-12,-127)
   shape('#637b98',-48,-136,-10,-136,24,-80,-26,-80)
   shape('#23345a',-42,-134,-18,-134,5,-86,-22,-86)
   shape('#ffc53e',-44,-112,3,-112,8,-104,-41,-104)
   shape('#0f1830',-32,-89,19,-89,30,-73,-27,-73)
   shape('#63ffcf',-36,-141,-28,-141,-27,-132,-35,-132)
   shape('#080f23',-22,-70,22,-70,19,-43,-19,-43)
   label({x:0,y:-50},String(state.life).padStart(2,'0'),'#5effd0',18)
   if(recoil<.52)shape('#fff4ba',-48,-142,-66,-163,-42,-157,-56,-191,-24,-164,-14,-167,-16,-146)
   hud.restore()
   textAt('#use',t<0?'準備 '+Math.ceil(-t/1000):ts<reload?'裝彈':'射擊')
   if(ts-bang<160)dot(X,Y,13+(ts-bang)*.31,'#fff9a0',false,6)
  }
  if(ts<confirmHit){
   for(const i of [-1,1])for(const j of [-1,1])stroke(X+8*i,Y+8*j,X+18*i,Y+18*j,'#65ffdf',4)
  }
  const color=armed&&aim>=0?'#ffd836':'white'
  hud.shadowColor='#171126';hud.shadowBlur=3
  dot(X,Y,3,color,true)
  for(const s of [-1,1]){stroke(X+7*s,Y,X+14*s,Y,color,2.6);stroke(X,Y+7*s,X,Y+14*s,color,2.6)}
  hud.shadowBlur=0
 }
 function frame(ts){
  if(frozen||!board.isConnected||run!==controls||state?.phase!=='play')return
  requestAnimationFrame(frame)
  if(document.hidden||ts<=last||state.demo&&dialog.open)return
  v.tune(ts-last)
  const dt=Math.min(.085,(ts-last)/1000);last=ts
  const clock=time()
  serverTime=Math.abs(clock-serverTime)>950?clock:serverTime+dt*1000+clamp(clock-serverTime-dt*1000,-dt*100,dt*100)
  const t=serverTime,w=board.clientWidth,h=board.clientHeight
  motion(dt,t)
  const age=(Date.now()-stamp)/1000
  if(!free)track(cop,state.guard,dt,state.elapsed,age)
  if(free&&!tv&&armed&&(state.private.cuff>Math.max(0,t)||!state.life))secondary()
  state.people.forEach((q,i)=>track(others[i]??={},q,dt,state.elapsed,age))
  v.start(player,tv)
  for(const [i,q] of f.items.entries())if(!hunt&&!state.taken.includes(i)&&v.visible(q))prize(v.box,q,f.id,t+i*80)
  for(const [i,q] of others.entries()){
   if(q.hit||(!tv&&(i===slot||dist(player,q)<.35))||!v.visible(q))continue
   q.close=!tv&&dist(player,q)<7.5
   staff(v.box,q,t,f.id,i,false)
  }
  if(!free&&(tv||!guard&&dist(player,cop)>.35))staff(v.box,cop,t,f.id,3,true)
  v.end();overlayUI(w,h,t,ts)
  const secs=Math.max(0,Math.ceil((state.duration-Math.max(0,t))/1000))
  textAt('#time',training?'練習':Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'))
  $('#time').classList.toggle('urgent',secs<=10)
  const sec=Math.max(0,Math.ceil((state.cut-Math.max(0,t))/1000)),audit=state.cut<state.duration?sec+' 秒後盤點':'最後衝刺'
  const locked=free&&!tv&&state.private.cuff>Math.max(0,t)
  textAt('#score',free?(tv?'餘 '+state.remaining+' 人 · 已偷 '+state.total+' 件':'共 '+state.private.count+' 件 · 子彈 '+state.life):tv?'仲有 '+state.remaining+' 人 · 子彈 '+state.life:guard?'餘 '+state.remaining+' 人 · 子彈 '+state.life:hunt?'扮工 '+state.private.count+' 次':'已偷 '+state.private.count+' 件')
  textAt('#brief',training&&t<0?'跟住黃點練習':t<0?Math.ceil(-t/1000)+'　'+(tv?modes[state.kind]:free?'偷得最多贏 · 每段都要偷':hunt?(guard?'搵出假員工':'轉工位，扮員工'):guard?'觀察邊個偷嘢':'扮員工，偷發光物品'):'')
  if(!tv)textAt('#hint',hints&&t<4200?(window.matchMedia('(pointer:fine)').matches&&w>950?'WASD 行路 · 拖畫面轉身 · 空白鍵行動':'左邊行路 · 拖畫面轉身'):armed?'準星變黃可射擊 · 小心誤射':hunt?'行近新工位嘅黃點，長按扮工':free?(target>=0?'企定長按偷取 · 每兩件補一發':'轉枱再偷 · 每兩件補一發'):target>=0?'企定長按，附近會聽到聲':'行近發光物品，面向佢')
  const noise=Math.ceil(((state.private?.noiseAt||0)-Math.max(0,t))/1000)
  textAt('#cue',training?('任務 '+Math.min(3,state.private.count+1)+' / 3 · 練習唔會出局'):free?(tv?audit:'本段 '+state.private.roundCount+' 件 · '+audit):tv?(hunt?'追蹤中':'失竊 '+state.taken.length+' 件')+'　·　'+copName+' '+state.players.find(p=>p.detective).name:guard?'靠腳步同行為認人':noise>0?noise+' 秒後吹口哨':'小心暴露！')
  const due=free&&state.cut<state.duration&&t>0&&sec<=10&&!tv
  textAt('#deadline',due?(sec===0?'盤點中…':sec+' 秒後盤點 · '+(!state.private.roundCount?'未偷貨會出局':'本段最低會出局')):'')
  if(due&&sec!==lastClock&&sec<=5){beep(520,.06);lastClock=sec}
  textAt('#mission',training?'':t<0?(tv?'請睇自己手機嘅任務':guard?'拖畫面瞄準 · 留意唔自然嘅動作':free?'每 30 秒盤點 · 今段最低會出局':hunt?'長按扮工，再去第二個工位':'對準黃點，企定長按偷取'):'')
  const desktop=w>950&&window.matchMedia('(pointer:fine)').matches
  const task=training?(state.private.count<2?(target>=0?(hold?'繼續按住，等黃圈填滿':desktop?'企定，長按空白鍵或黃色偷取掣':'企定，長按黃色偷取掣'):desktop?'拖畫面轉身，用 WASD 行近新黃點':'拖畫面轉身，用左邊搖桿行近新黃點'):armed?(aim>=0?'準星變黃喇，撳射擊！':'轉身瞄準員工，再試射一槍'):desktop?'撳 F 或「拔槍」準備射擊':'撳「拔槍」準備射擊'):''
  textAt('#story',training&&t>=0?(ts<until&&flash.includes('中斷')?flash:task):locked?'上銬曝光 '+Math.ceil((state.private.cuff-t)/1000)+' 秒 · 可以繼續偷':ts<until?flash:tv?(free?'每段都要偷 · 最後鬥總件數':hunt?'誰在扮工？留意邊個轉工位':'員工之中有小偷，睇吓邊個落手！'):'')
 }
 requestAnimationFrame(frame)
}
let wakeLock,wakePending=false
async function keepAwake(){
 if(!navigator.wakeLock||wakePending)return
 if(document.hidden||!state?.phase||state.phase==='closed'){
  if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}
 }else if(!wakeLock||wakeLock.released){
  wakePending=true
  try{wakeLock=await navigator.wakeLock.request('screen')}catch{}finally{wakePending=false}
  if(wakeLock&&!state?.phase)keepAwake()
 }
}
document.addEventListener('visibilitychange',keepAwake)
const code=new URLSearchParams(location.search).get('room')?.toUpperCase()
let seat=null
try{seat=JSON.parse(sessionStorage.partySeat||'null')}catch{sessionStorage.removeItem('partySeat')}
const hash=location.hash
if(['#thief','#guard','#heist','#hunt','#hide','#learn'].includes(hash)){topbar();request('demo',{map,training:hash==='#learn',kind:['#heist','#learn'].includes(hash)?1:['#hunt','#hide'].includes(hash)?2:0,practice:hash==='#thief'||hash==='#hide'})}else if(hash.startsWith('#move=')||hash==='#create'){
 topbar()
 try{request('create',hash==='#create'?{}:{transfer:JSON.parse(decodeURIComponent(hash.slice(6)))})}catch{home()}
}else if(code&&localStorage['seat-'+code]||!code&&seat){
 state=code?{code,token:localStorage['seat-'+code]}:seat
 topbar();$('#stage').className='center';$('#stage').innerHTML='<h2>重新連線中…</h2>'
 request('watch')
}else if(code||!isPC)joinForm(code||'')
else home()
window.addEventListener('load',()=>{if(state?.phase==='lobby'&&!$('.qr')){screen='';render()}})
})()
