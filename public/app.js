var hn={office:{name:"\u73FE\u4EE3\u8FA6\u516C\u5BA4",subtitle:"\u6703\u8B70\u5BA4 \xB7 \u8001\u95C6\u623F \xB7 \u8336\u6C34\u9593 \xB7 \u6A5F\u623F"},christmas:{name:"\u8056\u8A95\u6D3E\u5C0D\u5C4B",subtitle:"\u5DE8\u578B\u8056\u8A95\u6A39 \xB7 \u5BB4\u6703\u5EF3 \xB7 \u706B\u7210\u5BA2\u5EF3 \xB7 \u9152\u5427"},gas:{name:"\u591C\u9593\u6CB9\u7AD9",subtitle:"\u4FBF\u5229\u5E97\u8CA8\u67B6 \xB7 \u6536\u9280\u53F0 \xB7 \u6236\u5916\u6CB9\u6CF5"}};function Ei(s,t,e,n,i,r=.34){if(Math.abs(n)>t-r-.1||Math.abs(i)>e-r-.1)return!1;for(let a of s)if(Math.abs(n-a.x)<a.w+r&&Math.abs(i-a.z)<a.d+r)return!1;return!0}function qn(s,t,e,n,i,r=!0,a=0){let o=n-t,c=i-e;for(let l of s){if(r&&!l.blocksSight)continue;let h=0,d=1,f=l.w+a;if(Math.abs(o)<1e-7){if(Math.abs(t-l.x)>f)continue}else{let g=(l.x-f-t)/o,v=(l.x+f-t)/o;if(h=Math.max(h,Math.min(g,v)),d=Math.min(d,Math.max(g,v)),h>d)continue}let u=l.d+a;if(Math.abs(c)<1e-7){if(Math.abs(e-l.z)>u)continue}else{let g=(l.z-u-e)/c,v=(l.z+u-e)/c;if(h=Math.max(h,Math.min(g,v)),d=Math.min(d,Math.max(g,v)),h>d)continue}if(h<=d&&d>=0&&h<=1)return!1}return!0}function Sr(s,t,e,n,i,r,a=.34){let o=Math.max(1,Math.ceil(Math.hypot(i,r)/.14)),c=i/o,l=r/o;for(let h=0;h<o;h++)Ei(s,t,e,n.x+c,n.z,a)&&(n.x+=c),Ei(s,t,e,n.x,n.z+l,a)&&(n.z+=l)}function Mn(s,t,e,n,i,r=2.6,a="wall",o=2.9){if(i===void 0){s.push({x:(e+n)/2,z:t,w:Math.abs(n-e)/2,d:.18,h:o,kind:a,blocksSight:a==="wall"});return}let l=i-r/2,h=i+r/2;l-e>.3&&s.push({x:(e+l)/2,z:t,w:(l-e)/2,d:.18,h:o,kind:a,blocksSight:a==="wall"}),n-h>.3&&s.push({x:(h+n)/2,z:t,w:(n-h)/2,d:.18,h:o,kind:a,blocksSight:a==="wall"})}function Xn(s,t,e,n,i,r=2.6,a="wall",o=2.9){if(i===void 0){s.push({x:t,z:(e+n)/2,w:.18,d:Math.abs(n-e)/2,h:o,kind:a,blocksSight:a==="wall"});return}let l=i-r/2,h=i+r/2;l-e>.3&&s.push({x:t,z:(e+l)/2,w:.18,d:(l-e)/2,h:o,kind:a,blocksSight:a==="wall"}),n-h>.3&&s.push({x:t,z:(h+n)/2,w:.18,d:(n-h)/2,h:o,kind:a,blocksSight:a==="wall"})}function Uo(s,t,e,n){for(let h of s)if(!(h.kind==="wall"||h.kind==="glass"))for(let d of[-1,1])for(let f of[-1,1]){let u=h.x+d*(h.w+.78),g=h.z+f*(h.d+.78);Ei(s,t,e,u,g,.42)&&(n.some(v=>Math.hypot(v.x-u,v.z-g)<.85)||n.push({x:u,z:g}))}let i=n.filter(h=>Ei(s,t,e,h.x,h.z,.38)),r=h=>{let d=h.map(()=>[]);for(let f=0;f<h.length;f++)for(let u=f+1;u<h.length;u++){let g=h[f],v=h[u];Math.hypot(g.x-v.x,g.z-v.z)>12.5||qn(s,g.x,g.z,v.x,v.z,!1,.34)&&(d[f].push(u),d[u].push(f))}return d},a=r(i),o=new Uint8Array(i.length),c=[];for(let h=0;h<i.length;h++){if(o[h])continue;let d=[],f=[h];for(o[h]=1;f.length;){let u=f.shift();d.push(u);for(let g of a[u])o[g]||(o[g]=1,f.push(g))}d.length>c.length&&(c=d)}let l=c.map(h=>i[h]);return n.length=0,n.push(...l),r(n)}function Wu(s){let t=s==="full",e=t?16.5:12.5,n=t?12:9.2,i=t?1:.76,r=[],a=[{name:"\u6703\u8B70\u5BA4",x:-e+5.2*i,z:-n+4.1*i,w:5.1*i,d:4*i,floorColor:14410991},{name:"\u8001\u95C6\u623F",x:e-4.8*i,z:-n+4.1*i,w:4.7*i,d:4*i,floorColor:15130064},{name:"\u8336\u6C34\u9593",x:-e+4.8*i,z:n-4*i,w:4.7*i,d:3.9*i,floorColor:15721428},{name:"\u6A5F\u623F",x:e-4.8*i,z:n-4*i,w:4.7*i,d:3.9*i,floorColor:13621219}],o=-e+10.2*i,c=-n+8*i;Xn(r,o,-n,c,-n+4.4*i,2.7,"glass"),Mn(r,c,-e,o,-e+5.2*i,2.7,"wall");let l=e-9.4*i,h=-n+8*i;Xn(r,l,-n,h,-n+4.2*i,2.7,"wall"),Mn(r,h,l,e,e-4.8*i,2.7,"glass");let d=-e+9.4*i,f=n-7.8*i;Xn(r,d,f,n,n-3.8*i,2.7,"wall"),Mn(r,f,-e,d,-e+4.8*i,2.7,"wall");let u=e-9.4*i,g=n-7.8*i;Xn(r,u,g,n,n-3.8*i,2.7,"wall"),Mn(r,g,u,e,e-4.8*i,2.7,"wall");let v=[],p=(I,N,k,X,G,q)=>{v.push({id:v.length,x:I,y:N,z:k,kind:X,label:G,points:q})},m=-e+4.8*i,y=-n+3.9*i;r.push({x:m,z:y,w:2.3*i,d:1.05*i,h:.78,kind:"table",color:9399115,blocksSight:!1}),p(m-1.3*i,.85,y-.35,"laptop","\u624B\u63D0\u96FB\u8166",2),p(m+1.3*i,.85,y+.35,"file","\u6A5F\u5BC6\u6587\u4EF6",1),p(m,.85,y,"gold","\u6A5F\u5BC6\u91D1\u789F",3);let T=e-4.2*i,M=-n+3.5*i;r.push({x:T,z:M,w:1.75*i,d:.85*i,h:.8,kind:"desk",color:7293490,blocksSight:!1}),p(T-.7*i,.86,M,"laptop","\u8001\u95C6\u7B46\u96FB",2),p(T+.75*i,.88,M,"trophy","\u9EC3\u91D1\u734E\u76C3",3),r.push({x:e-1,z:-n+1.4*i,w:.55,d:1.1,h:1.8,kind:"shelf",color:6044712,blocksSight:!0}),p(e-1.1,1.05,-n+1.4*i,"file","\u4FDD\u96AA\u7BB1\u6587\u4EF6",2);let w=-e+2.2*i,_=n-2.3*i;r.push({x:w,z:_,w:1.5*i,d:.65,h:.9,kind:"counter",color:15854819,blocksSight:!1}),p(w-.5*i,.96,_,"drink","\u7CBE\u54C1\u5496\u5561\u8C46",1),p(w+.6*i,.96,_,"snack","\u624B\u5DE5\u9905\u4E7E",1),r.push({x:-e+6*i,z:n-2.6*i,w:1.2*i,d:.7,h:.72,kind:"sofa",color:3900024,blocksSight:!1}),p(-e+6*i,.78,n-2.6*i,"file","\u9580\u7981\u5361",2);let x=e-4.5*i,b=n-3.6*i;r.push({x:x-1.5*i,z:b,w:.65,d:1.5*i,h:1.95,kind:"rack",color:2765892,blocksSight:!0}),r.push({x:x+1.5*i,z:b,w:.65,d:1.5*i,h:1.95,kind:"rack",color:2765892,blocksSight:!0}),p(x-1.45*i,1,b+.6,"drive","\u52A0\u5BC6\u786C\u789F",2),p(x+1.45*i,1,b-.6,"gold","\u6838\u5FC3\u6676\u7247",3),p(x+1.45*i,1,b+.6,"drive","\u5099\u4EFD\u78C1\u789F",1);let C=t?[[-3.2,-3.4],[3.2,-3.4],[-3.2,3.4],[3.2,3.4],[0,0]]:[[-2.3,-2.2],[2.3,-2.2],[-2.3,2.2],[2.3,2.2]];if(C.forEach(([I,N],k)=>{let X=I===0&&N===0;r.push({x:I,z:N,w:X?1.5:1.45*i,d:X?1.1:.85*i,h:.76,kind:"desk",color:X?6452366:15065304,blocksSight:!1}),p(I-.65*i,.84,N,k%2===0?"laptop":"file",k%2===0?"\u624B\u63D0\u96FB\u8166":"\u5408\u7D04\u6587\u4EF6",k%2===0?2:1),p(I+.65*i,.84,N,X?"trophy":"file",X?"\u5927\u5EF3\u91D1\u50CF":"\u5099\u5FD8\u9304",X?3:1)}),t)for(let[I,N]of[[0,-7.8],[0,7.8],[-9.8,0],[9.8,0]])r.push({x:I,z:N,w:.55,d:.55,h:3,kind:"pillar",color:13358561,blocksSight:!0});for(let[I,N,k,X]of[[0,-n+1.1,"\u5370\u8868\u6A5F\u5BC6\u4EF6",1],[0,n-1.1,"\u63A5\u5F85\u8655\u9396\u5319",2],[-e+1.1,0,"\u5FEB\u905E\u5305\u88F9",1],[e-1.1,0,"\u5916\u8CE3\u76D2",1]])r.push({x:I,z:N,w:.7,d:.5,h:.76,kind:"table",color:14275269,blocksSight:!1}),p(I,.84,N,X===2?"cash":"file",k,X);let A=[{x:0,z:-n+2.7},{x:0,z:-5.4*i},{x:0,z:-2.2*i},{x:0,z:2.2*i},{x:0,z:5.4*i},{x:0,z:n-2.7},{x:-e+2.4,z:0},{x:-6.8*i,z:0},{x:-3.2*i,z:0},{x:3.2*i,z:0},{x:6.8*i,z:0},{x:e-2.4,z:0},{x:o,z:-n+4.4*i},{x:-e+5.2*i,z:c},{x:l,z:-n+4.2*i},{x:e-4.8*i,z:h},{x:d,z:n-3.8*i},{x:-e+4.8*i,z:f},{x:u,z:n-3.8*i},{x:e-4.8*i,z:g},{x:m-2.2*i,z:y+1.9*i,faceX:m,faceZ:y,pause:!0},{x:m,z:y+2.1*i,faceX:m,faceZ:y,pause:!0},{x:m+2.4*i,z:y+1.8*i,faceX:m,faceZ:y,pause:!0},{x:m,z:y-2*i,faceX:m,faceZ:y,pause:!0},{x:m+2.8*i,z:y-1.8*i,faceX:m,faceZ:y,pause:!0},{x:T-2.2*i,z:M+1.8*i,faceX:T,faceZ:M,pause:!0},{x:T,z:M+2*i,faceX:T,faceZ:M,pause:!0},{x:T+1.8*i,z:M+2*i,faceX:T,faceZ:M,pause:!0},{x:T-2.2*i,z:M-1.4*i,faceX:T,faceZ:M,pause:!0},{x:w+.5*i,z:_-1.6*i,faceX:w,faceZ:_,pause:!0},{x:w+2.6*i,z:_-1.8*i,faceX:w,faceZ:_,pause:!0},{x:-e+5.6*i,z:n-4.6*i,faceX:-e+6*i,faceZ:n-2.6*i,pause:!0},{x:-e+7.2*i,z:n-5.2*i},{x,z:b-2*i,faceX:x,faceZ:b,pause:!0},{x,z:b+1.9*i,faceX:x,faceZ:b,pause:!0},{x,z:b,faceX:x+1.5*i,faceZ:b,pause:!0},{x:e-7*i,z:n-5.2*i}];for(let[I,N]of C)A.push({x:I,z:N-1.75,faceX:I,faceZ:N,pause:!0}),A.push({x:I,z:N+1.75,faceX:I,faceZ:N,pause:!0}),A.push({x:I-2.1*i,z:N,faceX:I,faceZ:N,pause:!0}),A.push({x:I+2.1*i,z:N,faceX:I,faceZ:N,pause:!0});let D=Uo(r,e,n,A),F=A.map(I=>({x:I.x,z:I.z,yaw:I.faceX!==void 0?Math.atan2(I.faceX-I.x,I.faceZ-I.z):0}));return{id:"office",size:s,name:hn.office.name,subtitle:hn.office.subtitle,halfW:e,halfD:n,skyColor:1844536,ambientColor:16774632,floorColor:15330802,wallColor:16054009,accentColor:3900150,zones:a,boxes:r,loot:v,waypoints:A,edges:D,spawnPoints:F}}function Xu(s){let t=s==="full",e=t?16.5:12.5,n=t?12:9.2,i=t?1:.76,r=[],a=[{name:"\u5BB4\u6703\u5EF3",x:-e+5.2*i,z:-n+4.1*i,w:5.1*i,d:4*i,floorColor:8141622},{name:"\u706B\u7210\u5BA2\u5EF3",x:e-4.8*i,z:-n+4.1*i,w:4.7*i,d:4*i,floorColor:7031608},{name:"\u6D3E\u5C0D\u9152\u5427",x:-e+4.8*i,z:n-4*i,w:4.7*i,d:3.9*i,floorColor:4931427},{name:"\u79AE\u7269\u5EAB\u623F",x:e-4.8*i,z:n-4*i,w:4.7*i,d:3.9*i,floorColor:3955274}],o=-e+10*i,c=-n+8*i;Xn(r,o,-n,c,-n+4.2*i,2.8,"wall"),Mn(r,c,-e,o,-e+5*i,2.8,"wall");let l=e-9.4*i,h=-n+8*i;Xn(r,l,-n,h,-n+4.2*i,2.8,"wall"),Mn(r,h,l,e,e-4.8*i,2.8,"wall");let d=-e+9.4*i,f=n-7.8*i;Xn(r,d,f,n,n-3.8*i,2.8,"wall"),Mn(r,f,-e,d,-e+4.8*i,2.8,"wall");let u=e-9.4*i,g=n-7.8*i;Xn(r,u,g,n,n-3.8*i,2.8,"wall"),Mn(r,g,u,e,e-4.8*i,2.8,"wall");let v=[],p=(I,N,k,X,G,q)=>{v.push({id:v.length,x:I,y:N,z:k,kind:X,label:G,points:q})};r.push({x:0,z:0,w:1.55,d:1.55,h:4.2,kind:"tree",color:1994563,blocksSight:!0}),p(-1.95,.35,-1.2,"gift","\u8056\u8A95\u5927\u79AE\u76D2",2),p(1.95,.35,-1.2,"gift","\u795E\u79D8\u7D05\u79AE\u7269",2),p(-1.95,.35,1.2,"gift","\u7D72\u5E36\u79AE\u76D2",1),p(1.95,.35,1.2,"gold","\u8056\u8A95\u91D1\u661F\u76D2",3);let m=-e+4.8*i,y=-n+3.9*i;r.push({x:m,z:y,w:2.4*i,d:1*i,h:.78,kind:"table",color:10169388,blocksSight:!1}),p(m-1.3*i,.86,y,"champagne","\u5E74\u4EFD\u9999\u6AB3",2),p(m,.86,y,"trophy","\u91D1\u706B\u96DE\u64FA\u8A2D",3),p(m+1.3*i,.86,y,"snack","\u8591\u9905\u5C4B",1);let T=e-1.2,M=-n+3.8*i;r.push({x:T,z:M,w:.7,d:1.8*i,h:2.2,kind:"fireplace",color:9124395,blocksSight:!0}),r.push({x:e-5.2*i,z:-n+3.8*i,w:.9,d:1.8*i,h:.75,kind:"sofa",color:10038074,blocksSight:!1}),p(T-.85,.9,M-.7,"gift","\u8056\u8A95\u896A\u91D1\u5E63",2),p(T-.85,.9,M+.7,"gold","\u58C1\u7210\u5BF6\u76D2",3),p(e-5.2*i,.82,-n+3.8*i,"gift","\u6BDB\u6C08\u79AE\u7269",1);let w=-e+3.6*i,_=n-2.6*i;r.push({x:w,z:_,w:2.1*i,d:.72,h:1,kind:"counter",color:3877455,blocksSight:!1}),p(w-1.1*i,1.06,_,"champagne","\u6C23\u6CE1\u9152",2),p(w,1.06,_,"drink","\u71B1\u7D05\u9152",1),p(w+1.1*i,1.06,_,"cash","\u6D3E\u5C0D\u5229\u662F",2);let x=e-4.4*i,b=n-3.6*i;r.push({x:x-1.4*i,z:b,w:.85,d:1.2*i,h:1.1,kind:"table",color:3106889,blocksSight:!1}),r.push({x:x+1.4*i,z:b,w:.85,d:1.2*i,h:1.1,kind:"table",color:3106889,blocksSight:!1}),p(x-1.4*i,1.16,b-.4,"gift","\u9650\u91CF\u79AE\u76D2",2),p(x-1.4*i,1.16,b+.5,"gift","\u5C0F\u9A5A\u559C\u5305",1),p(x+1.4*i,1.16,b,"gold","\u8056\u8A95\u5927\u734E",3);let C=[[-4.2*i,-4*i,"\u9EDE\u5FC3\u789F",1],[4.2*i,-4*i,"\u97F3\u6A02\u76D2",2],[-4.2*i,4*i,"\u82B1\u74B0\u76D2",1],[4.2*i,4*i,"\u5F69\u71C8\u76D2",1]];for(let[I,N,k,X]of C)r.push({x:I,z:N,w:.85,d:.85,h:.76,kind:"table",color:12093010,blocksSight:!1}),p(I,.84,N,X===2?"gift":"snack",k,X);if(t)for(let[I,N]of[[-6.5,0],[6.5,0],[0,-7.2],[0,7.2]])r.push({x:I,z:N,w:.52,d:.52,h:3.1,kind:"pillar",color:16050388,blocksSight:!0});let A=[{x:-3.2,z:-2.6,faceX:0,faceZ:0,pause:!0},{x:3.2,z:-2.6,faceX:0,faceZ:0,pause:!0},{x:-3.2,z:2.6,faceX:0,faceZ:0,pause:!0},{x:3.2,z:2.6,faceX:0,faceZ:0,pause:!0},{x:0,z:-3.4,faceX:0,faceZ:0,pause:!0},{x:0,z:3.4,faceX:0,faceZ:0,pause:!0},{x:-3.4,z:0,faceX:0,faceZ:0,pause:!0},{x:3.4,z:0,faceX:0,faceZ:0,pause:!0},{x:0,z:-n+2.4},{x:0,z:n-2.4},{x:-e+2.2,z:0},{x:e-2.2,z:0},{x:-5.4*i,z:-1.8*i},{x:5.4*i,z:-1.8*i},{x:-5.4*i,z:1.8*i},{x:5.4*i,z:1.8*i},{x:o,z:-n+4.2*i},{x:-e+5*i,z:c},{x:l,z:-n+4.2*i},{x:e-4.8*i,z:h},{x:d,z:n-3.8*i},{x:-e+4.8*i,z:f},{x:u,z:n-3.8*i},{x:e-4.8*i,z:g},{x:m,z:y+2*i,faceX:m,faceZ:y,pause:!0},{x:m-2.2*i,z:y+1.8*i,faceX:m,faceZ:y,pause:!0},{x:m+2.2*i,z:y+1.8*i,faceX:m,faceZ:y,pause:!0},{x:m,z:y-2*i,faceX:m,faceZ:y,pause:!0},{x:e-3*i,z:M,faceX:T,faceZ:M,pause:!0},{x:e-3.2*i,z:M+2.2*i,faceX:T,faceZ:M,pause:!0},{x:e-7*i,z:M+1.8*i,faceX:T,faceZ:M,pause:!0},{x:w-1.2*i,z:_-1.8*i,faceX:w,faceZ:_,pause:!0},{x:w+1.2*i,z:_-1.8*i,faceX:w,faceZ:_,pause:!0},{x:w+3.2*i,z:_-1.2*i,faceX:w,faceZ:_,pause:!0},{x,z:b-2*i,faceX:x,faceZ:b,pause:!0},{x,z:b,faceX:x+1.4*i,faceZ:b,pause:!0},{x,z:b+2*i,faceX:x,faceZ:b,pause:!0}];for(let[I,N]of C)A.push({x:I,z:N+(N<0?-1.7:1.7),faceX:I,faceZ:N,pause:!0}),A.push({x:I+(I<0?-1.7:1.7),z:N,faceX:I,faceZ:N,pause:!0});let D=Uo(r,e,n,A),F=A.map(I=>({x:I.x,z:I.z,yaw:I.faceX!==void 0?Math.atan2(I.faceX-I.x,I.faceZ-I.z):0}));return{id:"christmas",size:s,name:hn.christmas.name,subtitle:hn.christmas.subtitle,halfW:e,halfD:n,skyColor:1186092,ambientColor:16770754,floorColor:10252880,wallColor:16182233,accentColor:15680580,zones:a,boxes:r,loot:v,waypoints:A,edges:D,spawnPoints:F}}function qu(s){let t=s==="full",e=t?16.5:12.5,n=t?12:9.2,i=t?1:.76,r=[],a=-1.6*i,o=[{name:"\u4FBF\u5229\u5E97",x:-1.8*i,z:(-n+a)/2,w:e-3.6*i,d:(a+n)/2,floorColor:14870768},{name:"\u5132\u7269\u5BA4",x:e-3.6*i,z:(-n+a)/2,w:3.5*i,d:(a+n)/2,floorColor:13358561},{name:"\u6CB9\u7AD9\u524D\u5EAD",x:0,z:(a+n)/2,w:e,d:(n-a)/2,floorColor:4674921}],c=-5.5*i,l=3.5*i;Mn(r,a,-e,-.8*i,c,2.8,"glass"),Mn(r,a,-.8*i,e-7.2*i,l,2.8,"glass"),Mn(r,a,e-7.2*i,e,e-3.4*i,2.6,"wall"),Xn(r,e-7.2*i,-n,a,-n+4.4*i,2.6,"wall");let h=[],d=(x,b,C,A,D,F)=>{h.push({id:h.length,x,y:b,z:C,kind:A,label:D,points:F})},f=t?[-11.5,-7.2,-2.8]:[-8.6,-5.2,-1.8],u=-n+4.2*i;for(let[x,b]of f.entries())r.push({x:b,z:u,w:.65,d:2.3*i,h:1.45,kind:"shelf",color:16317180,blocksSight:!1}),d(b-.45,1,u-.9*i,"snack","\u85AF\u7247\u96F6\u98DF",1),d(b+.45,1,u+.9*i,"drink",x===1?"\u80FD\u91CF\u98F2\u54C1":"\u51CD\u6AB8\u8336",x===1?2:1);let g=3.2*i,v=-n+3.2*i;r.push({x:g,z:v,w:2*i,d:.72,h:.95,kind:"counter",color:3359061,blocksSight:!1}),d(g-.8*i,1.02,v,"cash","\u6536\u9280\u6A5F\u73FE\u91D1",3),d(g+.8*i,1.02,v,"snack","\u6AC3\u53F0\u7CD6\u679C",1);let p=e-3.5*i,m=-n+3.5*i;r.push({x:p+1*i,z:m-1.2*i,w:1.2*i,d:.9,h:1.1,kind:"rack",color:6583435,blocksSight:!1}),d(p+1*i,1.18,m-1.2*i,"gold","\u4FDD\u96AA\u7BB1\u91D1\u689D",3),d(p+1*i,1.18,m+1.8*i,"cash","\u71DF\u696D\u984D\u888B",2);let y=t?[-9,-1.5,6]:[-6.6,0,6.6],T=n-5.2*i;for(let[x,b]of y.entries())r.push({x:b,z:T,w:.75,d:1.35,h:1.75,kind:"pump",color:14427686,blocksSight:!0}),d(b,1,T-1.05,"drink","\u6A5F\u6CB9\u7F50",1),d(b,1,T+1.05,x===1?"cash":"snack",x===1?"\u6CB9\u7AD9\u9280\u5305":"\u8ECA\u7528\u5DE5\u5177",x===1?2:1);t&&(r.push({x:12.2,z:5.5,w:1.4,d:2.9,h:2.1,kind:"van",color:15857145,blocksSight:!0}),d(10.6,.8,5.5,"gold","\u8CA8\u8ECA\u79D8\u5BF6\u7BB1",3));let M=[{x:-e+2,z:-n+2},{x:-e+2,z:a-1.6},{x:c,z:a-1.6},{x:c,z:a},{x:c,z:a+1.8},{x:l,z:a-1.6},{x:l,z:a},{x:l,z:a+1.8},{x:e-3.4*i,z:a-1.6},{x:e-3.4*i,z:a},{x:e-3.4*i,z:a+1.8},{x:e-7.2*i,z:-n+4.4*i},{x:g,z:v+1.9,faceX:g,faceZ:v,pause:!0},{x:g-2.2*i,z:v+1.8,faceX:g,faceZ:v,pause:!0},{x:p-1.2*i,z:m,faceX:p+1*i,faceZ:m-1.2*i,pause:!0},{x:p,z:m+1.6*i,faceX:p+1*i,faceZ:m+1.8*i,pause:!0},{x:-e+2.2,z:a+2.2},{x:0,z:a+2.2},{x:e-2.4,z:a+2.2},{x:-e+2.2,z:n-1.8},{x:-4.5*i,z:n-1.8},{x:3*i,z:n-1.8},{x:e-3,z:n-1.8}];for(let x of f)M.push({x:x-1.5,z:u,faceX:x,faceZ:u,pause:!0}),M.push({x:x+1.5,z:u,faceX:x,faceZ:u,pause:!0}),M.push({x,z:-n+1.4});for(let x of y)M.push({x:x-1.9,z:T,faceX:x,faceZ:T,pause:!0}),M.push({x:x+1.9,z:T,faceX:x,faceZ:T,pause:!0}),M.push({x,z:T-2.3,faceX:x,faceZ:T,pause:!0}),M.push({x,z:T+2.3,faceX:x,faceZ:T,pause:!0});let w=Uo(r,e,n,M),_=M.map(x=>({x:x.x,z:x.z,yaw:x.faceX!==void 0?Math.atan2(x.faceX-x.x,x.faceZ-x.z):0}));return{id:"gas",size:s,name:hn.gas.name,subtitle:hn.gas.subtitle,halfW:e,halfD:n,skyColor:1446441,ambientColor:16766896,floorColor:3884116,wallColor:14870768,accentColor:16347926,zones:o,boxes:r,loot:h,waypoints:M,edges:w,spawnPoints:_}}var wc=new Map;function Ti(s,t){let e=`${s}:${t}`,n=wc.get(e);return n||(n=s==="christmas"?Xu(t):s==="gas"?qu(t):Wu(t),wc.set(e,n)),n}function Ac(s){return s<=4?"compact":"full"}var wt={COUNTDOWN_MS:4500,ELIM_INTERVAL_MS:6e4,WHISTLE_IDLE_MS:25e3,WHISTLE_REPEAT_MS:1e4,LOOT_RESPAWN_MS:28e3,STEAL_RANGE:2.25,STAB_RANGE:1.95,STAB_CONE_RAD:1.05,STAB_COOLDOWN_MS:4e3,SHOOT_RANGE:14.5,SHOOT_COOLDOWN_MS:1100,START_AMMO:2,MAX_AMMO:3,AMMO_REFILL_SCORE:6,NPC_WALK_SPEED:1.85,PLAYER_WALK_SPEED:2.15,PLAYER_SPRINT_SPEED:3.65,STAMINA_DRAIN_PER_SEC:34,STAMINA_REGEN_PER_SEC:18,MIN_PLAYERS:2,MAX_PLAYERS:10,DEFAULT_CAP:7,STEAL_SOUND_RANGE:8.5,WHISTLE_SOUND_RANGE:11,NPC_KILL_PENALTY_SCORE:2,NPC_KILL_PENALTY_MS:5e3,HOT_LOOT_ROTATE_MS:18e3},Ce=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ne=(s,t,e)=>Math.min(e,Math.max(t,s)),Qe=(s,t,e,n)=>Math.hypot(s-e,t-n);function Rc(s,t){return Math.min(34,(t==="compact"?14:22)+Math.max(2,s))}function ws(s,t,e,n,i){let r=-1,a=wt.STEAL_RANGE;for(let o of s.loot){if(i.has(o.id))continue;let c=Qe(t,e,o.x,o.z);if(c>=a)continue;let l=Math.atan2(o.x-t,o.z-e);(c<1.15||Math.abs(Ce(l-n))<1.25)&&(r=o.id,a=c)}return r}function Cc(s,t,e){let n=s.waypoints.length;if(t===e||t<0||e<0||t>=n||e>=n)return[t];let i=new Float64Array(n).fill(1/0),r=new Int32Array(n).fill(-1),a=new Uint8Array(n);i[t]=0;for(let c=0;c<n;c++){let l=-1,h=1/0;for(let f=0;f<n;f++)!a[f]&&i[f]<h&&(h=i[f],l=f);if(l===-1||l===e)break;a[l]=1;let d=s.waypoints[l];for(let f of s.edges[l]){if(a[f])continue;let u=s.waypoints[f],g=h+Math.hypot(d.x-u.x,d.z-u.z);g<i[f]&&(i[f]=g,r[f]=l)}}if(r[e]===-1)return[t];let o=[];for(let c=e;c!==-1;c=r[c])o.push(c);return o.reverse(),o}function Fo(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}var je=["#51f2c5","#ffd03b","#ff6b8b","#a892ff","#58c9ff","#ff8a4c","#7df96b","#f472b6","#fde047","#38bdf8"];var Oo=class{ctx=null;noiseBuf=null;bgmTimer=null;bgmStep=0;bgmMap="christmas";bgmUrgent=!1;bgmActive=!1;bgmGainScale=1;muted=localStorage.getItem("an_mute")==="1";bgmMuted=localStorage.getItem("an_bgm_mute")==="1";unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}toggleMute(){this.muted=!this.muted;try{localStorage.setItem("an_mute",this.muted?"1":"0")}catch{}return this.muted}toggleBgm(){this.bgmMuted=!this.bgmMuted;try{localStorage.setItem("an_bgm_mute",this.bgmMuted?"1":"0")}catch{}return this.bgmMuted}startBgm(t,e){this.bgmMap=t,this.bgmGainScale=e?1:.45,!this.bgmActive&&(this.bgmActive=!0,this.bgmStep=0,this.bgmTimer=setInterval(()=>this.tickBgm(),240))}setBgmUrgent(t){this.bgmUrgent=t}stopBgm(){this.bgmActive=!1,this.bgmTimer&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}tickBgm(){if(!this.bgmActive||this.muted||this.bgmMuted||!this.ctx||this.ctx.state!=="running")return;let t=this.bgmStep++%16,e=.042*this.bgmGainScale,n={christmas:[196,0,246.9,0,293.7,0,246.9,220,174.6,0,220,0,261.6,0,246.9,196],office:[130.8,0,155.6,0,196,0,185,155.6,130.8,0,174.6,0,196,0,155.6,146.8],gas:[110,0,110,130.8,146.8,0,130.8,0,98,0,110,123.5,130.8,0,110,0]},i={christmas:[784,0,0,659,587,0,659,0,784,0,880,0,784,0,659,0],office:[0,0,523.3,0,0,622.3,0,0,0,0,587.3,0,0,466.2,0,0],gas:[440,0,0,0,523.3,0,0,0,392,0,0,0,493.9,0,0,0]},r=n[this.bgmMap][t];r>0&&this.tone(r,r*.98,.16,e*1.15,"triangle",0);let a=i[this.bgmMap][t];a>0&&this.tone(a,a,.24,e*(this.bgmMap==="christmas"?.8:.55),"sine",.01),this.bgmUrgent&&(t%4===0&&(this.tone(86,42,.14,e*2.8,"sine",0),this.tone(72,38,.12,e*2.1,"sine",.13)),t%2===1&&this.tone(1800,1600,.035,e*.65,"square",0))}getNoise(){if(!this.ctx)return null;if(!this.noiseBuf){let t=Math.floor(this.ctx.sampleRate*.4);this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let e=this.noiseBuf.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1}return this.noiseBuf}tone(t,e,n,i=.08,r="sine",a=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(t,o),e!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+n+.01)}footstep(t=!1){let e=t?145+Math.random()*25:105+Math.random()*20;this.tone(e,58,.055,t?.048:.025,"triangle",0)}draw(){this.tone(920,1480,.045,.065,"square",0),this.tone(1620,1180,.055,.055,"triangle",.05)}holster(){this.tone(440,260,.06,.045,"triangle",0)}steal(t=1,e=1,n=!1){let i=.09*e;this.tone(660,880,.085,i,"triangle",0),this.tone(880,1174,.11,i,"triangle",.055),(t>=3||n)&&this.tone(1318,1760,.18,i*1.15,"sine",.11),n&&this.tone(1760,2093,.24,i*1.2,"sine",.17)}whistle(t=1){let e=.085*t;this.tone(1180,1560,.17,e,"sine",0),this.tone(1520,1100,.23,e,"sine",.19)}gunshot(t=1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let e=this.getNoise();if(!e)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=e;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(180,n+.28);let a=this.ctx.createGain();a.gain.setValueAtTime(.32*t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.3),i.connect(r),r.connect(a),a.connect(this.ctx.destination),i.start(n),i.stop(n+.32),this.tone(210,45,.18,.22*t,"sawtooth",0),this.tone(140,62,.14,.06*t,"triangle",.09)}stab(t=1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let e=this.getNoise();if(!e)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=e;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(3e3,n),r.frequency.exponentialRampToValueAtTime(520,n+.13);let a=this.ctx.createGain();a.gain.setValueAtTime(.18*t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.15),i.connect(r),r.connect(a),a.connect(this.ctx.destination),i.start(n),i.stop(n+.17),this.tone(260,110,.09,.09*t,"triangle",.02)}kill(){this.tone(260,92,.32,.15,"sawtooth",0),this.tone(587,440,.24,.1,"triangle",.04),this.tone(880,659,.28,.08,"sine",.1)}penalty(){this.tone(220,175,.16,.16,"sawtooth",0),this.tone(165,110,.32,.18,"sawtooth",.15),this.tone(110,82,.22,.12,"square",.28)}elim(){this.tone(146.8,73.4,.65,.19,"sawtooth",0),this.tone(293.7,220,.5,.11,"triangle",.06),this.tone(440,311,.45,.08,"sine",.14)}tick(t=!1){this.tone(t?940:620,t?980:620,.065,t?.085:.045,"sine",0)}victory(){this.tone(523.3,523.3,.18,.1,"triangle",0),this.tone(659.3,659.3,.18,.1,"triangle",.12),this.tone(784,784,.22,.11,"triangle",.24),this.tone(1046.5,1046.5,.5,.13,"triangle",.36),this.tone(784,784,.45,.07,"sine",.36)}},Wt=new Oo;var Er=class{constructor(t,e,n,i){this.touchZone=t;this.stickRing=e;this.stickKnob=n;this.callbacks=i;let r=this.abort.signal;window.addEventListener("keydown",o=>{if(document.activeElement?.tagName==="INPUT")return;let c=o.code;this.keys.add(c),c==="KeyE"?i.onSteal():c==="KeyQ"||c==="KeyF"?i.onStab():c==="KeyR"?i.onGunToggle():c==="Space"?(o.preventDefault(),i.onGunPrimary()):c==="KeyV"&&i.onCamToggle()},{signal:r}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)},{signal:r}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouch()},{signal:r}),document.addEventListener("mousemove",o=>{document.pointerLockElement===t&&(this.yawDelta-=o.movementX*.0028,this.pitchDelta-=o.movementY*.0022)},{signal:r}),t.addEventListener("contextmenu",o=>{document.pointerLockElement===t&&(o.preventDefault(),i.onGunToggle())},{signal:r}),t.addEventListener("pointerdown",o=>{let c=o.target;if(c.closest("button")||c.closest(".hud-top"))return;if(o.pointerType==="mouse"){if(document.pointerLockElement===t){o.button===0?i.onGunPrimary():o.button===2&&i.onGunToggle();return}this.lookId=o.pointerId,this.lookLast={x:o.clientX,y:o.clientY};return}let l=t.getBoundingClientRect();(o.clientX-l.left)/l.width<.46&&this.stickId===null?(this.stickId=o.pointerId,this.stickOrigin={x:o.clientX,y:o.clientY},this.stickVec={x:0,y:0},this.stickRing&&(this.stickRing.classList.add("floating"),this.stickRing.style.left=`${o.clientX}px`,this.stickRing.style.top=`${o.clientY}px`),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")):this.lookId===null&&(this.lookId=o.pointerId,this.lookLast={x:o.clientX,y:o.clientY})},{signal:r}),window.addEventListener("pointermove",o=>{if(o.pointerId===this.stickId){let l=o.clientX-this.stickOrigin.x,h=o.clientY-this.stickOrigin.y,d=Math.hypot(l,h),f=5;if(d<f){this.stickVec={x:0,y:0},this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)");return}let u=Math.min(54,d),g=(u-f)/(54-f),v=l/d*g,p=h/d*g;this.stickVec={x:v,y:-p},this.stickKnob&&(this.stickKnob.style.transform=`translate(${l/d*u*.72}px, ${h/d*u*.72}px)`)}else if(o.pointerId===this.lookId){let c=o.clientX-this.lookLast.x,l=o.clientY-this.lookLast.y;this.lookLast={x:o.clientX,y:o.clientY};let h=o.pointerType==="mouse"?.0052:.0074;this.yawDelta-=c*h,this.pitchDelta-=l*(h*.68)}},{signal:r});let a=o=>{o.pointerId===this.stickId?(this.stickId=null,this.stickVec={x:0,y:0},this.stickRing&&(this.stickRing.classList.remove("floating"),this.stickRing.style.left="",this.stickRing.style.top=""),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")):o.pointerId===this.lookId&&(this.lookId=null)};window.addEventListener("pointerup",a,{signal:r}),window.addEventListener("pointercancel",a,{signal:r})}touchZone;stickRing;stickKnob;callbacks;keys=new Set;stickId=null;stickOrigin={x:0,y:0};stickVec={x:0,y:0};lookId=null;lookLast={x:0,y:0};yawDelta=0;pitchDelta=0;sprintToggle=!1;sprintHeld=!1;abort=new AbortController;resetTouch(){this.stickId=null,this.lookId=null,this.stickVec={x:0,y:0},this.sprintHeld=!1,this.sprintToggle=!1,this.stickRing&&(this.stickRing.classList.remove("floating"),this.stickRing.style.left="",this.stickRing.style.top=""),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")}sample(t){let e=l=>this.keys.has(l)?1:0,n=e("KeyD")-e("KeyA")+this.stickVec.x,i=e("KeyW")-e("KeyS")+this.stickVec.y,r=Math.hypot(n,i);r>1&&(n/=r,i/=r);let a=(e("ArrowLeft")-e("ArrowRight"))*t*2.4,o=(e("ArrowUp")-e("ArrowDown"))*t*1.45,c={moveX:n,moveZ:i,sprint:this.sprintToggle||this.sprintHeld||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),yawDelta:this.yawDelta+a,pitchDelta:this.pitchDelta+o};return this.yawDelta=0,this.pitchDelta=0,c}applyLook(t,e){t.yaw=Ce(t.yaw+e.yawDelta),t.pitch=Ne(t.pitch+e.pitchDelta,-.58,.62)}destroy(){this.abort.abort()}};var $u=["\u963F\u6A02","\u8766\u9903","\u5C0F\u864E","\u963F\u73CD","\u5927\u6587","\u7F8E\u73B2","\u963F\u5091","\u6CE2\u4ED4"];function Bo(s,t){return[...(s??"").replace(/[\x00-\x1f<>\u202a-\u202e]/gu,"").trim()].slice(0,10).join("")||t}var Tr=class{code;hostToken;phase="lobby";mapId="office";mapSize="compact";cap=wt.DEFAULT_CAP;botFill=0;round=0;countdownEnd=0;roundStart=0;nextElimAt=0;lastTickAt=0;seed=1;players=[];actors=[];takenLoot=new Map;hotLootId=-1;nextHotLootAt=0;events=[];nextEventId=1;winner;rng=Fo(12345);constructor(t,e){this.code=t,this.hostToken=e??crypto.randomUUID()}get map(){return Ti(this.mapId,this.mapSize)}setConfig(t){this.phase!=="lobby"&&this.phase!=="result"||(t.mapId&&["office","christmas","gas"].includes(t.mapId)&&(this.mapId=t.mapId),t.cap!==void 0&&Number.isInteger(t.cap)&&(this.cap=Ne(t.cap,wt.MIN_PLAYERS,wt.MAX_PLAYERS)),t.botFill!==void 0&&Number.isInteger(t.botFill)&&(this.botFill=Ne(t.botFill,0,6)))}joinPlayer(t){if(t.token){let h=this.players.find(d=>!d.bot&&d.token===t.token);if(h)return h.connected=!0,this.phase==="lobby"&&t.name&&(h.name=Bo(t.name,h.name)),{player:h}}if(this.phase!=="lobby")return{error:"\u904A\u6232\u9032\u884C\u4E2D\uFF0C\u8ACB\u7B49\u5462\u5C40\u5B8C\u5497\u518D\u52A0\u5165"};let e=this.players.filter(h=>!h.bot);if(e.length>=this.cap)return{error:"\u623F\u9593\u5DF2\u6EFF"};let n=new Set(e.map(h=>h.color)),i=je.find(h=>!n.has(h))??je[e.length%je.length],r=t.color&&je.includes(t.color)?t.color:i,a=Bo(t.name,`\u73A9\u5BB6${e.length+1}`),o=a,c=2;for(;e.some(h=>h.name===o);)o=`${[...a].slice(0,8).join("")}${c++}`;let l={id:crypto.randomUUID().slice(0,8),token:t.token||crypto.randomUUID(),name:o,color:r,bot:!1,connected:!0,slot:-1,alive:!0,score:0,ammo:wt.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:0,npcKills:0,penaltyUntil:0,reason:"",killedBy:"",eliminatedAt:0,botNextActionAt:0};return this.players.push(l),{player:l}}updateProfile(t,e,n){if(this.phase!=="lobby")return;let i=this.players.find(a=>a.id===t&&!a.bot);if(!i)return;let r=Bo(e,i.name);this.players.some(a=>a!==i&&!a.bot&&a.name===r)||(i.name=r),je.includes(n)&&(i.color=n)}setDisconnected(t){let e=this.players.find(n=>n.id===t&&!n.bot);e&&(e.connected=!1)}kickPlayer(t){let e=this.players.findIndex(n=>n.id===t&&!n.bot);e<0||(this.players.splice(e,1),this.phase!=="lobby"&&this.returnToLobby())}returnToLobby(){this.players=this.players.filter(t=>!t.bot),this.phase="lobby",this.actors=[],this.takenLoot.clear(),this.events=[],this.winner=void 0}startMatch(t=Date.now(),e){this.players=this.players.filter(u=>!u.bot);let n=Math.min(this.botFill,Math.max(0,this.cap-this.players.length));if(this.players.length+n<wt.MIN_PLAYERS)return{ok:!1,error:"\u81F3\u5C11\u9700\u8981 2 \u4F4D\u73A9\u5BB6\uFF08\u6216\u52A0\u5165 AI \u88DC\u4F4D\uFF09"};let r=new Set(this.players.map(u=>u.name)),a=new Set(this.players.map(u=>u.color));for(let u=0;u<n;u++){let g=$u.find(p=>!r.has(p))??`\u96FB\u8166${u+1}`;r.add(g);let v=je.find(p=>!a.has(p))??je[(this.players.length+u)%je.length];a.add(v),this.players.push({id:`bot-${u+1}`,token:"",name:g,color:v,bot:!0,connected:!0,slot:-1,alive:!0,score:0,ammo:wt.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:0,npcKills:0,penaltyUntil:0,reason:"",killedBy:"",eliminatedAt:0,botNextActionAt:0})}this.round++,this.seed=e??(t^this.round*2654435761)>>>0,this.rng=Fo(this.seed),this.mapSize=Ac(this.players.length);let o=this.map,c=Rc(this.players.length,this.mapSize),l=this.players.length+c;this.phase="countdown",this.countdownEnd=t+wt.COUNTDOWN_MS,this.roundStart=this.countdownEnd,this.nextElimAt=this.roundStart+wt.ELIM_INTERVAL_MS,this.lastTickAt=t,this.takenLoot.clear(),this.events=[],this.winner=void 0;let h=Array.from({length:l},(u,g)=>g);for(let u=h.length-1;u>0;u--){let g=Math.floor(this.rng()*(u+1));[h[u],h[g]]=[h[g],h[u]]}let d=Array.from({length:o.waypoints.length},(u,g)=>g);for(let u=d.length-1;u>0;u--){let g=Math.floor(this.rng()*(u+1));[d[u],d[g]]=[d[g],d[u]]}let f=new Map;return this.players.forEach((u,g)=>{let v=h[g];u.slot=v,u.alive=!0,u.score=0,u.ammo=wt.START_AMMO,u.ammoEarnedTier=0,u.stamina=100,u.weaponDrawn=!1,u.weaponFlashUntil=0,u.lastStealAt=this.roundStart,u.lastWhistleAt=this.roundStart,u.lastShootAt=0,u.lastStabAt=0,u.kills=0,u.npcKills=0,u.penaltyUntil=0,u.feedback=void 0,u.reason="",u.killedBy="",u.eliminatedAt=0,u.botNextActionAt=this.roundStart+4e3+this.rng()*5e3,f.set(v,u)}),this.actors=Array.from({length:l},(u,g)=>{let v=d[g%d.length],p=o.waypoints[v],m=g>=d.length?.55:0,y=m?(this.rng()-.5)*m:0,T=m?(this.rng()-.5)*m:0,M=Ei(o.boxes,o.halfW,o.halfD,p.x+y,p.z+T)?p.x+y:p.x,w=Ei(o.boxes,o.halfW,o.halfD,p.x+y,p.z+T)?p.z+T:p.z,_=p.faceX!==void 0?Math.atan2(p.faceX-M,p.faceZ-w):(this.rng()*2-1)*Math.PI,x=f.get(g)??null;return{slot:g,playerId:x?.id??null,x:M,z:w,yaw:_,spd:0,alive:!0,deathAt:0,deathDir:0,weapon:0,weaponUntil:0,action:0,actionUntil:0,variant:Math.floor(this.rng()*8),wpIndex:v,path:[v],pathPos:0,pauseUntil:this.roundStart+600+this.rng()*2600,walkSpeed:wt.NPC_WALK_SPEED*(.94+this.rng()*.12)}}),this.rotateHotLoot(this.roundStart),{ok:!0}}rotateHotLoot(t){let e=this.map,n=e.loot.filter(o=>!this.takenLoot.has(o.id)&&o.id!==this.hotLootId),i=n.length>0?n:e.loot.filter(o=>!this.takenLoot.has(o.id));if(i.length===0){this.hotLootId=-1,this.nextHotLootAt=t+5e3;return}let r=i.filter(o=>o.points>=2),a=r.length>0?r:i;this.hotLootId=a[Math.floor(this.rng()*a.length)].id,this.nextHotLootAt=t+wt.HOT_LOOT_ROTATE_MS}pushEvent(t){this.events.push({id:this.nextEventId++,...t}),this.events.length>16&&this.events.splice(0,this.events.length-16)}pickNextPath(t,e){let n=e.waypoints.length;if(n<2)return;let i=t.wpIndex;for(let a=0;a<8;a++){let o=Math.floor(this.rng()*n);if(o!==t.wpIndex){i=o;break}}let r=Cc(e,t.wpIndex,i);r.length>=2&&(t.path=r,t.pathPos=1)}stepAutonomousActor(t,e,n,i){if(!t.alive){t.spd=0;return}if(n<t.pauseUntil){t.spd=0;let d=i.waypoints[t.wpIndex];if(d?.faceX!==void 0){let f=Math.atan2(d.faceX-t.x,d.faceZ-t.z);t.yaw=Ce(t.yaw+Ce(f-t.yaw)*Math.min(1,e*6))}return}if(t.pathPos>=t.path.length&&(this.pickNextPath(t,i),t.pathPos>=t.path.length)){t.pauseUntil=n+2e3,t.spd=0;return}let r=t.path[t.pathPos],a=i.waypoints[r],o=a.x-t.x,c=a.z-t.z,l=Math.hypot(o,c),h=t.walkSpeed*e;if(l<=h+.08)t.x=a.x,t.z=a.z,t.wpIndex=r,t.pathPos++,t.pathPos>=t.path.length&&(t.spd=0,t.pauseUntil=n+(a.pause?1800+this.rng()*3200:400+this.rng()*1200));else{let d=Math.atan2(o,c);t.yaw=Ce(t.yaw+Ce(d-t.yaw)*Math.min(1,e*10)),t.x+=o/l*h,t.z+=c/l*h,t.spd=t.walkSpeed}}tick(t=Date.now()){if(this.phase==="lobby"||this.phase==="result"){this.lastTickAt=t;return}let e=Ne((t-this.lastTickAt)/1e3,0,.12);if(this.lastTickAt=t,this.phase==="countdown")if(t>=this.countdownEnd)this.phase="play";else return;let n=this.map;for(let[a,o]of this.takenLoot.entries())t>=o&&this.takenLoot.delete(a);(t>=this.nextHotLootAt||this.hotLootId<0||this.takenLoot.has(this.hotLootId))&&this.rotateHotLoot(t);for(let a of this.actors){if(a.weaponUntil>0&&t>=a.weaponUntil){let c=a.playerId?this.players.find(l=>l.id===a.playerId):null;a.weapon=c?.weaponDrawn?1:0,a.weaponUntil=0}if(a.actionUntil>0&&t>=a.actionUntil&&(a.action=0,a.actionUntil=0),!a.alive)continue;let o=a.playerId?this.players.find(c=>c.id===a.playerId):null;!o||o.bot?this.stepAutonomousActor(a,e,t,n):(a.spd<=wt.PLAYER_WALK_SPEED+.15&&(o.stamina=Ne(o.stamina+wt.STAMINA_REGEN_PER_SEC*e,0,100)),a.spd=Math.max(0,a.spd-e*1.2))}let i=new Set(this.takenLoot.keys());for(let a of this.players){if(!a.alive)continue;let o=this.actors[a.slot];if(!(!o||!o.alive)&&(t-a.lastStealAt>=wt.WHISTLE_IDLE_MS&&t-a.lastWhistleAt>=wt.WHISTLE_REPEAT_MS&&(a.lastWhistleAt=t,o.action=2,o.actionUntil=t+1300,this.pushEvent({at:t,type:"whistle",x:o.x,z:o.z,actorName:a.name})),a.bot&&t>=a.botNextActionAt)){a.botNextActionAt=t+1800+this.rng()*2400;let c=ws(n,o.x,o.z,o.yaw,i);if(c>=0&&t-a.lastStealAt>4500){this.handleSteal(a.id,c,t),i.add(c);continue}let l=this.actors.find(h=>h.slot===o.slot||!h.alive||h.weapon===0&&h.action!==2?!1:Qe(o.x,o.z,h.x,h.z)<7.5&&qn(n.boxes,o.x,o.z,h.x,h.z,!0));if(l&&this.rng()<.42){let h=Math.atan2(l.x-o.x,l.z-o.z);o.yaw=h,Qe(o.x,o.z,l.x,l.z)<=wt.STAB_RANGE?this.handleStab(a.id,h,l.slot,t):a.ammo>0&&this.handleShoot(a.id,h,l.slot,t)}}}this.players.filter(a=>a.alive).length>1&&t>=this.nextElimAt&&this.runElimination(t),this.checkWin(t)}runElimination(t){let e=this.players.filter(a=>a.alive);if(e.length<=1)return;let n=Math.min(...e.map(a=>a.score)),i=e.filter(a=>a.score===n),r=[];if(n===0&&i.length<e.length||i.length===1?r=i:i.length<e.length&&(i.sort((a,o)=>a.lastStealAt-o.lastStealAt),r=[i[0]]),r.length>0){for(let o of r){o.alive=!1,o.reason=n===0?"\u96F6\u5206\u6DD8\u6C70":"\u6700\u4F4E\u5206\u6DD8\u6C70",o.eliminatedAt=t;let c=this.actors[o.slot];c&&(c.alive=!1,c.deathAt=t,c.deathDir=c.yaw,c.spd=0)}let a=this.actors[r[0].slot];this.pushEvent({at:t,type:"elim",x:a?.x??0,z:a?.z??0,targetName:r.map(o=>o.name).join("\u3001"),points:n,count:r.length})}else this.pushEvent({at:t,type:"tie",x:0,z:0,points:n});this.nextElimAt+=wt.ELIM_INTERVAL_MS}checkWin(t){if(this.phase!=="play")return;let e=this.players.filter(n=>n.alive);if(e.length<=1){this.phase="result";let n=e[0]??[...this.players].sort((i,r)=>r.score-i.score||r.eliminatedAt-i.eliminatedAt)[0];if(n){let i=n.kills>=2?"\u51B7\u8840\u5F71\u5E1D":n.score>=10?"\u4E16\u7D00\u795E\u5077":n.npcKills===0?"\u5B8C\u7F8E\u507D\u88DD\u8005":"\u6700\u5F8C\u751F\u9084\u8005";this.winner={id:n.id,name:n.name,color:n.color,score:n.score,kills:n.kills,title:i}}}}handleMove(t,e,n,i,r,a,o=Date.now()){if(this.phase!=="play")return;let c=this.players.find(w=>w.id===t&&!w.bot);if(!c||!c.alive)return;let l=this.actors[c.slot];if(!l||!l.alive||![e,n,i,r].every(Number.isFinite))return;let h=this.map,d=c.penaltyUntil>o,f=a&&c.stamina>2&&!d,u=f?wt.PLAYER_SPRINT_SPEED:d?wt.PLAYER_WALK_SPEED*.78:wt.PLAYER_WALK_SPEED,g=e-l.x,v=n-l.z,p=Math.hypot(g,v),m=u*.25+.55,y=e,T=n;p>m&&(y=l.x+g/p*m,T=l.z+v/p*m);let M={x:l.x,z:l.z};Sr(h.boxes,h.halfW,h.halfD,M,y-l.x,T-l.z),l.x=M.x,l.z=M.z,l.yaw=Ce(i),l.spd=Ne(r,0,u),f&&l.spd>wt.PLAYER_WALK_SPEED+.2?c.stamina=Ne(c.stamina-wt.STAMINA_DRAIN_PER_SEC*.055,0,100):c.stamina=Ne(c.stamina+wt.STAMINA_REGEN_PER_SEC*.055,0,100)}handleSteal(t,e,n=Date.now()){if(this.phase!=="play")return!1;let i=this.players.find(f=>f.id===t);if(!i||!i.alive)return!1;let r=this.actors[i.slot];if(!r||!r.alive||this.takenLoot.has(e))return!1;let o=this.map.loot[e];if(!o||Qe(r.x,r.z,o.x,o.z)>wt.STEAL_RANGE+.35)return!1;let c=e===this.hotLootId,l=o.points+(c?1:0);this.takenLoot.set(e,n+wt.LOOT_RESPAWN_MS),c&&this.rotateHotLoot(n),i.score+=l,i.lastStealAt=n,r.action=1,r.actionUntil=n+650;let h=Math.floor(i.score/wt.AMMO_REFILL_SCORE),d=!1;if(h>i.ammoEarnedTier){let f=i.ammo;i.ammo=Math.min(wt.MAX_AMMO,i.ammo+(h-i.ammoEarnedTier)),i.ammoEarnedTier=h,d=i.ammo>f}return(c||d)&&(i.feedback={id:this.nextEventId,kind:"ok",text:c?`\u{1F525} \u6436\u8D70\u7126\u9EDE\u5927\u734E\u300C${o.label}\u300D+${l} \u5206${d?" \xB7 \u{1F52B} +1\u5F48":""}\uFF01`:"\u{1F52B} \u5077\u6EFF\u5206\u6578\uFF01\u88DC\u5145 1 \u767C\u5B50\u5F48\uFF01"}),this.pushEvent({at:n,type:"steal",x:o.x,z:o.z,actorName:i.name,itemLabel:o.label,points:l,...c?{hot:!0}:{}}),!0}handleDraw(t,e,n=Date.now()){if(this.phase!=="play")return;let i=this.players.find(a=>a.id===t);if(!i||!i.alive||e&&i.penaltyUntil>n)return;i.weaponDrawn=e&&i.ammo>0;let r=this.actors[i.slot];r&&r.alive&&(r.weapon=i.weaponDrawn?1:0,r.weaponUntil=0)}resolveTarget(t,e,n,i,r){let a=this.map;if(r!==void 0&&r>=0&&r<this.actors.length&&r!==t.slot){let l=this.actors[r];if(l.alive){let h=Qe(t.x,t.z,l.x,l.z),d=Math.atan2(l.x-t.x,l.z-t.z),f=Math.max(i,Math.atan2(.55,Math.max(.5,h)));if(h<=n&&Math.abs(Ce(d-e))<=f&&qn(a.boxes,t.x,t.z,l.x,l.z,!0))return l}}let o=null,c=n;for(let l of this.actors){if(l.slot===t.slot||!l.alive)continue;let h=Qe(t.x,t.z,l.x,l.z);if(h>c)continue;let d=Math.atan2(l.x-t.x,l.z-t.z),f=Math.max(i,Math.atan2(.45,Math.max(.5,h)));Math.abs(Ce(d-e))<=f&&qn(a.boxes,t.x,t.z,l.x,l.z,!0)&&(o=l,c=h)}return o}applyNpcPenalty(t,e,n,i,r){t.npcKills++;let a=Math.min(t.score,wt.NPC_KILL_PENALTY_SCORE);t.score=Math.max(0,t.score-wt.NPC_KILL_PENALTY_SCORE),t.penaltyUntil=r+wt.NPC_KILL_PENALTY_MS,t.weaponDrawn=!1,t.feedback={id:this.nextEventId,kind:"bad",text:`\u274C \u6BBA\u932F\u7121\u8F9C NPC\uFF01${a>0?`\u6263 ${a} \u5206 \xB7 `:""}\u7981\u6B66\u66B4\u9732 ${wt.NPC_KILL_PENALTY_MS/1e3} \u79D2`},this.pushEvent({at:r,type:"npc_kill",x:e.x,z:e.z,tx:n.x,tz:n.z,actorName:t.name,points:a,weapon:i})}handleShoot(t,e,n,i=Date.now()){if(this.phase!=="play")return!1;let r=this.players.find(c=>c.id===t);if(!r||!r.alive||r.ammo<=0||r.penaltyUntil>i||i-r.lastShootAt<wt.SHOOT_COOLDOWN_MS)return!1;let a=this.actors[r.slot];if(!a||!a.alive)return!1;r.ammo--,r.lastShootAt=i,r.ammo<=0&&(r.weaponDrawn=!1),a.yaw=Ce(e),a.weapon=1,a.weaponUntil=i+1600;let o=this.resolveTarget(a,e,wt.SHOOT_RANGE,.22,n);if(o)if(o.alive=!1,o.deathAt=i,o.deathDir=e,o.spd=0,o.playerId){let c=this.players.find(l=>l.id===o.playerId);c&&(c.alive=!1,c.reason="\u4E2D\u69CD\u51FA\u5C40",c.killedBy=r.name,c.eliminatedAt=i,r.kills++,r.feedback={id:this.nextEventId,kind:"ok",text:`\u{1F3AF} \u4E00\u69CD\u6DD8\u6C70\u771F\u4EBA\uFF1A${c.name}\uFF01`},this.pushEvent({at:i,type:"kill",x:a.x,z:a.z,tx:o.x,tz:o.z,actorName:r.name,targetName:c.name,weapon:"gun"}),this.checkWin(i))}else this.applyNpcPenalty(r,a,o,"gun",i);else{let c=a.x+Math.sin(e)*9,l=a.z+Math.cos(e)*9;this.pushEvent({at:i,type:"shoot",x:a.x,z:a.z,tx:c,tz:l,actorName:r.name,weapon:"gun"})}return!0}handleStab(t,e,n,i=Date.now()){if(this.phase!=="play")return!1;let r=this.players.find(c=>c.id===t);if(!r||!r.alive||r.penaltyUntil>i||i-r.lastStabAt<wt.STAB_COOLDOWN_MS)return!1;let a=this.actors[r.slot];if(!a||!a.alive)return!1;r.lastStabAt=i,a.yaw=Ce(e),a.weapon=2,a.weaponUntil=i+750;let o=this.resolveTarget(a,e,wt.STAB_RANGE,wt.STAB_CONE_RAD,n);if(o)if(o.alive=!1,o.deathAt=i,o.deathDir=e,o.spd=0,o.playerId){let c=this.players.find(l=>l.id===o.playerId);c&&(c.alive=!1,c.reason="\u906D\u6697\u6BBA\u51FA\u5C40",c.killedBy=r.name,c.eliminatedAt=i,r.kills++,r.feedback={id:this.nextEventId,kind:"ok",text:`\u{1F52A} \u7121\u8072\u6697\u6BBA\u771F\u4EBA\uFF1A${c.name}\uFF01`},this.pushEvent({at:i,type:"kill",x:a.x,z:a.z,tx:o.x,tz:o.z,actorName:r.name,targetName:c.name,weapon:"stab"}),this.checkWin(i))}else this.applyNpcPenalty(r,a,o,"stab",i);else this.pushEvent({at:i,type:"stab",x:a.x,z:a.z,actorName:r.name,weapon:"stab"});return!0}getSnapshot(t,e=Date.now()){let n=t.role==="host",i=!n&&t.playerId?this.players.find(l=>l.id===t.playerId):void 0,r=this.phase==="result",a=this.players.map(l=>({id:l.id,name:l.name,color:l.color,alive:l.alive,bot:l.bot,connected:l.connected,...r||l===i?{score:l.score,kills:l.kills,npcKills:l.npcKills,reason:l.reason,survivedSec:l.alive?Math.max(0,Math.floor((e-this.roundStart)/1e3)):Math.max(0,Math.floor((l.eliminatedAt-this.roundStart)/1e3))}:{}})),o;if(n&&this.phase==="play"){let l=this.players.filter(h=>h.alive);if(l.length>=2){let h=Math.min(...l.map(f=>f.score));Math.max(...l.map(f=>f.score))>h&&(o=l.filter(f=>f.score===h).map(f=>f.id))}}let c={type:"state",code:this.code,phase:this.phase,mapId:this.mapId,mapSize:this.mapSize,cap:this.cap,botFill:this.botFill,round:this.round,now:e,countdownEnd:this.countdownEnd,roundStart:this.roundStart,nextElimAt:this.nextElimAt,elimInterval:wt.ELIM_INTERVAL_MS,aliveCount:this.players.filter(l=>l.alive).length,npcCount:this.actors.filter(l=>!l.playerId&&l.alive).length,host:n,me:i?.id,mySlot:i?i.slot:void 0,players:a,...o?{dangerIds:o}:{},winner:this.winner};if((this.phase==="countdown"||this.phase==="play"||this.phase==="result")&&(c.actors=this.actors.map(l=>{let h=l.playerId?this.players.find(f=>f.id===l.playerId):void 0,d=!!h&&h.penaltyUntil>e;return{i:l.slot,x:+l.x.toFixed(2),z:+l.z.toFixed(2),yaw:+l.yaw.toFixed(3),spd:+l.spd.toFixed(2),alive:l.alive,deathAt:l.deathAt,deathDir:+l.deathDir.toFixed(2),weapon:l.weapon,action:l.action,...d?{penalty:!0}:{},variant:l.variant,...n&&h?{name:h.name,color:h.color,pid:h.id,bot:h.bot}:{}}}),c.takenLoot=Array.from(this.takenLoot.keys()),c.hotLootId=this.hotLootId,c.events=this.events.map(l=>n||r?l:l.type==="steal"||l.type==="whistle"||l.type==="shoot"||l.type==="stab"||l.type==="npc_kill"?{...l,actorName:void 0,targetName:void 0}:l)),i){let l=Math.max(i.lastStealAt+wt.WHISTLE_IDLE_MS,i.lastWhistleAt+wt.WHISTLE_REPEAT_MS);c.self={score:i.score,ammo:i.ammo,maxAmmo:wt.MAX_AMMO,stamina:Math.round(i.stamina),whistleIn:Math.max(0,l-e),stabReadyIn:Math.max(0,i.lastStabAt+wt.STAB_COOLDOWN_MS-e),shootReadyIn:Math.max(0,i.lastShootAt+wt.SHOOT_COOLDOWN_MS-e),penaltyIn:Math.max(0,i.penaltyUntil-e),weaponDrawn:i.weaponDrawn,alive:i.alive,reason:i.reason,killedBy:i.killedBy,kills:i.kills,npcKills:i.npcKills,feedback:i.feedback}}return c}};var wr=class{constructor(t,e,n){this.code=t;this.hello=e;this.handlers=n;this.connect()}code;hello;handlers;ws=null;closed=!1;retryTimer=null;connect(){if(this.closed)return;let t=location.protocol==="https:"?"wss:":"ws:",e=new WebSocket(`${t}//${location.host}/ws/${this.code}`);this.ws=e,e.addEventListener("open",()=>{this.handlers.onStatus(!0),e.send(JSON.stringify({type:"hello",...this.hello}))}),e.addEventListener("message",n=>{let i;try{i=JSON.parse(String(n.data))}catch{return}if(i.type==="welcome"){let r=String(i.token||"");this.hello.token=r,this.handlers.onWelcome({role:i.role,code:String(i.code),token:r,playerId:i.playerId?String(i.playerId):void 0})}else i.type==="state"?this.handlers.onState(i):i.type==="error"&&this.handlers.onError(String(i.message||"\u9023\u7DDA\u932F\u8AA4"))}),e.addEventListener("close",n=>{this.handlers.onStatus(!1),!(this.closed||n.code>=4e3)&&(this.retryTimer=setTimeout(()=>this.connect(),1200))}),e.addEventListener("error",()=>{})}send(t){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(t))}close(){this.closed=!0,this.retryTimer&&clearTimeout(this.retryTimer);try{this.ws?.close(1e3)}catch{}this.ws=null}},Ar=class{constructor(t,e){this.onState=e;if(this.role=t.role,this.engine=new Tr("SOLO"),this.engine.setConfig({mapId:t.mapId,cap:7,botFill:t.botCount??4}),t.role==="player"){let i=this.engine.joinPlayer({name:t.playerName||"\u4F60"});this.playerId=i.player?.id}this.engine.startMatch(Date.now());let n=()=>{this.engine.tick(Date.now()),this.onState(this.engine.getSnapshot(this.role==="host"?{role:"host"}:{role:"player",playerId:this.playerId},Date.now()))};n(),this.timer=setInterval(n,50)}onState;engine;timer;playerId;role;send(t){let e=Date.now();t.type==="start"?this.engine.startMatch(e):t.type==="config"?this.engine.setConfig({mapId:t.mapId,cap:t.cap,botFill:t.botFill}):this.playerId&&(t.type==="move"?this.engine.handleMove(this.playerId,t.x,t.z,t.yaw,t.spd,t.sprint,e):t.type==="steal"?this.engine.handleSteal(this.playerId,t.lootId,e):t.type==="draw"?this.engine.handleDraw(this.playerId,t.drawn,e):t.type==="shoot"?this.engine.handleShoot(this.playerId,t.yaw,t.targetSlot,e):t.type==="stab"&&this.engine.handleStab(this.playerId,t.yaw,t.targetSlot,e))}close(){clearInterval(this.timer)}};var sh=0,_l=1,rh=2;var js=1,Da=2,ms=3,gi=0,$e=1,ke=2,Ni=0,gs=1,yl=2,vl=3,Ml=4,ah=5;var Ui=100,oh=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,bl=204,Sl=205,mh=206,gh=207,xh=208,_h=209,yh=210,vh=211,Mh=212,bh=213,Sh=214,ia=0,sa=1,ra=2,is=3,aa=4,oa=5,la=6,ca=7,El=0,Eh=1,Th=2,kn=0,Tl=1,wl=2,Al=3,tr=4,Rl=5,Cl=6,Il=7;var Pl=300,ii=301,xi=302,er=303,nr=304,Pi=1e3,Dn=1001,ha=1002,ge=1003,Na=1004;var Ll=1005;var We=1006,wh=1007;var Fi=1008;var Ze=1009,Dl=1010,Nl=1011,xs=1012,Ua=1013,An=1014,mn=1015,Rn=1016,Fa=1017,Oa=1018,Oi=1020,Ul=35902,Fl=35899,Ol=1021,Bl=1022,Cn=1023,Un=1026,Hn=1027,zl=1028,Ba=1029,_i=1030,za=1031;var ka=1033,ir=33776,sr=33777,rr=33778,ar=33779,Ha=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,$a=37496,Ya=37488,Za=37489,or=37490,Ka=37491,Ja=37808,Qa=37809,ja=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,ho=37821,uo=36492,fo=36494,po=36495,mo=36283,go=36284,lr=36285,xo=36286;var Ps=2300,ua=2301,ea=2302,cl=2303,hl=2400,ul=2401,dl=2402;var Ah=3200;var _o=0,Rh=1,si="",Ve="srgb",Ls="srgb-linear",Ds="linear",ie="srgb";var na=7680;var Ch=519,Ih=512,Ph=513,Lh=514,kl=515,Dh=516,Nh=517,Hl=518,Gl=519,Uh=35044;var Vl="300 es",dn=2e3,ss=2001;function Yu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zu.Float16Array=Float16Array);function Ku(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fh(){let s=Ns("canvas");return s.style.display="block",s}var Ic={},rs=null;function Wl(...s){let t="THREE."+s.shift();rs?rs("log",t,...s):console.log(t,...s)}function Oh(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Oh(s);let t="THREE."+s.shift();if(rs)rs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=Oh(s);let t="THREE."+s.shift();if(rs)rs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Nn(...s){let t=s.join(" ");t in Ic||(Ic[t]=!0,Ft(...s))}function Bh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zh={[ia]:ia,[ra]:la,[aa]:aa,[is]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:is},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,da=180/Math.PI;function cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Ju(s,t){return(s%t+t)%t}function ko(s,t,e){return(1-e)*s+e*t}function yo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Xl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ju(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||c!==f||l!==u||h!==g){let p=c*f+l*u+h*g+d*v;p<0&&(f=-f,u=-u,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,c=c*m+f*o,l=l*m+u*o,h=h*m+g*o,d=d*m+v*o}else{c=c*m+f*o,l=l*m+u*o,h=h*m+g*o,d=d*m+v*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-o*u,t[e+2]=l*g+h*u+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),f=c(n/2),u=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new O,Pc=new On,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=i[0],p=i[3],m=i[6],y=i[1],T=i[4],M=i[7],w=i[2],_=i[5],x=i[8];return r[0]=a*v+o*y+c*w,r[3]=a*p+o*T+c*_,r[6]=a*m+o*M+c*x,r[1]=l*v+h*y+d*w,r[4]=l*p+h*T+d*_,r[7]=l*m+h*M+d*x,r[2]=f*v+u*y+g*w,r[5]=f*p+u*T+g*_,r[8]=f*m+u*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Go=new Ot,Lc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){let s={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Ds:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ls]:{primaries:t,whitePoint:n,transfer:Ds,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}var Jt=td();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vi,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=Ns("canvas")),Vi.width=t.width,Vi.height=t.height;let i=Vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ns("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,as=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vo(i[a].image)):r.push(Vo(i[a]))}else r=Vo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var nd=0,Wo=new O,Xe=class s extends Fn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=We,a=Fi,o=Cn,c=Ze,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=cr(),this.name="",this.source=new as(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Pl;Xe.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(u+1)/2,w=(m+1)/2,_=(h+f)/4,x=(d+v)/4,b=(g+p)/4;return T>M&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=_/n,r=x/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=_/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new as(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ge,this.minFilter=ge,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ge,this.minFilter=ge,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,c,l,h,d,f,u,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,d,f,u,g,v,p)}set(t,e,n,i,r,a,o,c,l,h,d,f,u,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ai.crossVectors(n,tn),ai.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ai.crossVectors(n,tn)),ai.normalize(),Rr.crossVectors(tn,ai),i[0]=ai.x,i[4]=Rr.x,i[8]=tn.x,i[1]=ai.y,i[5]=Rr.y,i[9]=tn.y,i[2]=ai.z,i[6]=Rr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],T=n[7],M=n[11],w=n[15],_=i[0],x=i[4],b=i[8],C=i[12],A=i[1],D=i[5],F=i[9],I=i[13],N=i[2],k=i[6],X=i[10],G=i[14],q=i[3],V=i[7],J=i[11],at=i[15];return r[0]=a*_+o*A+c*N+l*q,r[4]=a*x+o*D+c*k+l*V,r[8]=a*b+o*F+c*X+l*J,r[12]=a*C+o*I+c*G+l*at,r[1]=h*_+d*A+f*N+u*q,r[5]=h*x+d*D+f*k+u*V,r[9]=h*b+d*F+f*X+u*J,r[13]=h*C+d*I+f*G+u*at,r[2]=g*_+v*A+p*N+m*q,r[6]=g*x+v*D+p*k+m*V,r[10]=g*b+v*F+p*X+m*J,r[14]=g*C+v*I+p*G+m*at,r[3]=y*_+T*A+M*N+w*q,r[7]=y*x+T*D+M*k+w*V,r[11]=y*b+T*F+M*X+w*J,r[15]=y*C+T*I+M*G+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],p=t[11],m=t[15],y=c*u-l*f,T=o*u-l*d,M=o*f-c*d,w=a*u-l*h,_=a*f-c*h,x=a*d-o*h;return e*(v*y-p*T+m*M)-n*(g*y-p*w+m*_)+i*(g*T-v*w+m*x)-r*(g*M-v*_+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=e*o-n*a,T=e*c-i*a,M=e*l-r*a,w=n*c-i*o,_=n*l-r*o,x=i*l-r*c,b=h*v-d*g,C=h*p-f*g,A=h*m-u*g,D=d*p-f*v,F=d*m-u*v,I=f*m-u*p,N=y*I-T*F+M*D+w*A-_*C+x*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return t[0]=(o*I-c*F+l*D)*k,t[1]=(i*F-n*I-r*D)*k,t[2]=(v*x-p*_+m*w)*k,t[3]=(f*_-d*x-u*w)*k,t[4]=(c*A-a*I-l*C)*k,t[5]=(e*I-i*A+r*C)*k,t[6]=(p*M-g*x-m*T)*k,t[7]=(h*x-f*M+u*T)*k,t[8]=(a*F-o*A+l*b)*k,t[9]=(n*A-e*F-r*b)*k,t[10]=(g*_-v*M+m*y)*k,t[11]=(d*M-h*_-u*y)*k,t[12]=(o*C-a*D-c*b)*k,t[13]=(e*D-n*C+i*b)*k,t[14]=(v*T-g*w-p*y)*k,t[15]=(h*w-d*T+f*y)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,v=a*h,p=a*d,m=o*d,y=c*l,T=c*h,M=c*d,w=n.x,_=n.y,x=n.z;return i[0]=(1-(v+m))*w,i[1]=(u+M)*w,i[2]=(g-T)*w,i[3]=0,i[4]=(u-M)*_,i[5]=(1-(f+m))*_,i[6]=(p+y)*_,i[7]=0,i[8]=(g+T)*x,i[9]=(p-y)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(i[0],i[1],i[2]).length(),o=Wi.set(i[4],i[5],i[6]).length(),c=Wi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,h=1/o,d=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=dn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===dn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ss)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=dn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===dn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ss)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new O,bn=new ue,id=new O(0,0,0),sd=new O(1,1,1),ai=new O,Rr=new O,tn=new O,Nc=new ue,Uc=new On,jn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rd=0,Fc=new O,Xi=new On,$n=new ue,Cr=new O,As=new O,ad=new O,od=new On,Oc=new O(1,0,0),Bc=new O(0,1,0),zc=new O(0,0,1),kc={type:"added"},ld={type:"removed"},qi={type:"childadded",child:null},Xo={type:"childremoved",child:null},qo=!0,$o=!0,qe=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new jn,n=new On,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ot}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=qo,this.matrixWorldAutoUpdate=$o,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(As,Cr,this.up):$n.lookAt(Cr,As,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix($n),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),qi.child=t,this.dispatchEvent(qi),qi.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o=t}};qe.DEFAULT_UP=new O(0,1,0);var jt=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Ju(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yo(a,r,t+1/3),this.g=Yo(a,r,t),this.b=Yo(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Jt.workingToColorSpace(Be.copy(this),t),Math.round(Qt(Be.r*255,0,255))*65536+Math.round(Qt(Be.g*255,0,255))*256+Math.round(Qt(Be.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Be.copy(this),e);let n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ve){Jt.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,i=Be.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(wi),Sn.s===0&&(Sn.h=wi.h),wi.s===0&&(wi.h=Sn.h);let n=ko(Sn.h,wi.h,e),i=ko(Sn.s,wi.s,e),r=ko(Sn.l,wi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Ht;Ht.NAMES=kh;var ls=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new O,Yn=new O,Zo=new O,Zn=new O,$i=new O,Yi=new O,Hc=new O,Ko=new O,Jo=new O,Qo=new O,jo=new le,tl=new le,el=new le,Bs=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){En.subVectors(i,e),Yn.subVectors(n,e),Zo.subVectors(t,e);let a=En.dot(En),o=En.dot(Yn),c=En.dot(Zo),l=Yn.dot(Yn),h=Yn.dot(Zo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return jo.setScalar(0),tl.setScalar(0),el.setScalar(0),jo.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,n),el.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),Yn.subVectors(t,e),En.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$i.subVectors(i,n),Yi.subVectors(r,n),Ko.subVectors(t,n);let c=$i.dot(Ko),l=Yi.dot(Ko);if(c<=0&&l<=0)return e.copy(n);Jo.subVectors(t,i);let h=$i.dot(Jo),d=Yi.dot(Jo);if(h>=0&&d<=h)return e.copy(i);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector($i,a);Qo.subVectors(t,r);let u=$i.dot(Qo),g=Yi.dot(Qo);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Yi,o);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Hc.subVectors(r,i),o=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(Hc,o);let m=1/(p+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector($i,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),Pr.subVectors(this.max,Rs),Zi.subVectors(t.a,Rs),Ki.subVectors(t.b,Rs),Ji.subVectors(t.c,Rs),!nl(hd,Zi,Ki,Ji,Pr)))return!1;oi.subVectors(Ki,Zi),li.subVectors(Ji,Ki),Ai.subVectors(Zi,Ji);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,li.z,0,-li.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ai.y,Ai.x,0];return nl(e,Zi,Ki,Ji,Pr)?(Lr.crossVectors(oi,li),e=[Lr.x,Lr.y,Lr.z],nl(e,Zi,Ki,Ji,Pr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new O,new O,new O,new O,new O,new O,new O,new O],Tn=new O,Ir=new hi,Zi=new O,Ki=new O,Ji=new O,oi=new O,li=new O,Ai=new O,Rs=new O,Pr=new O,Lr=new O,Ri=new O,hd=[1,0,0,0,1,0,0,0,1];function nl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ri.fromArray(s,r);let o=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Se=new O,Dr=new zt,ud=0,fn=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.array)}};var zs=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ks=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},dd=new hi,Cs=new O,il=new O,Li=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(il)),this.expandByPoint(Cs.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fd=0,un=new ue,sl=new qe,Qi=new O,en=new hi,Is=new hi,Pn=new O,Nr=new O,Ur=new O,Ie=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?ks:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,en.min),Ur.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Nr),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Nr.addVectors(en.min,Is.min),Ur.addVectors(en.max,Is.max),en.expandByPoint(Nr),en.expandByPoint(Ur)):(en.expandByPoint(Is.min),en.expandByPoint(Is.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pn.fromBufferAttribute(o,l),c&&(Qi.fromBufferAttribute(t,l),Pn.add(Qi)),i=Math.max(i,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,c[C]=new O;let h=new O,d=new O,f=new O,u=new zt,g=new zt,v=new zt,p=new O,m=new O;function y(C,A,D){l[C]=l[A]=l[D]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),u.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),d.sub(h),f.sub(h),g.sub(u),v.sub(u);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(F),o[C].add(p),o[A].add(p),o[D].add(p),c[C].add(m),c[A].add(m),c[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,A=T.length;C<A;++C){let D=T[C],F=D.start,I=D.count;for(let N=F,k=Math.min(t.count,F+I);N<k;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new O,w=new O,_=new O,x=new O;function b(C){_.fromBufferAttribute(i,C),x.copy(_);let A=o[C];M.copy(A),M.sub(_.multiplyScalar(_.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,A);let F=w.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[u++]}return new fn(f,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rl=new O,pd=new O,md=new Ot,wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=rl.subVectors(n,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(rl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||md.getNormalMatrix(t),i=this.coplanarPoint(rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gd=0,ti=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=gs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Sl,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new O,al=new O,Fr=new O,Or=new O,Hs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){al.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fr),o=Or.dot(this.direction),c=-Or.dot(Fr),l=Or.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(al).addScaledVector(Fr,f),u}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(c),w=Math.abs(l),_=Math.abs(h),x,b,C,A,D,F,I,N,k,X,G,q;if(M>=w&&M>=_?(C=c,F=d,k=g,q=m,c>=0?(x=l,b=h,A=f,D=u,I=v,N=p,X=y,G=T):(x=h,b=l,A=u,D=f,I=p,N=v,X=T,G=y)):w>=_?(C=l,F=f,k=v,q=y,l>=0?(x=h,b=c,A=u,D=d,I=p,N=g,X=T,G=m):(x=c,b=h,A=d,D=u,I=g,N=p,X=m,G=T)):(C=h,F=u,k=p,q=T,h>=0?(x=c,b=l,A=d,D=f,I=g,N=v,X=m,G=y):(x=l,b=c,A=f,D=d,I=v,N=g,X=y,G=m)),C===0)return null;let V=x/C,J=b/C,at=1/C,Mt=A-V*F,Yt=D-J*F,Q=I-V*k,xt=N-J*k,St=X-V*q,It=G-J*q,_t=St*xt-It*Q,kt=Mt*It-Yt*St,Me=Q*Yt-xt*Mt;if(i){if(_t<0||kt<0||Me<0)return null}else if((_t<0||kt<0||Me<0)&&(_t>0||kt>0||Me>0))return null;let Pt=_t+kt+Me;if(Pt===0)return null;let se=at*(_t*F+kt*k+Me*q);return(Pt>0?se<0:se>0)?null:this.at(se/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gc=new ue,Ci=new Hs,Br=new Li,Vc=new O,zr=new O,kr=new O,Hr=new O,Wc=new O,Xc=new O,qc=new O,Gr=new zt,Vr=new zt,Wr=new zt,ol=new le,Xr=new le,$c=new O,qr=new O,$=class extends qe{constructor(t=new Ie,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Xr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(ol.fromBufferAttribute(a[l],e),o?Xr.addScaledVector(ol,d):Xr.addScaledVector(ol.sub(n),d))}n.add(Xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Br.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Br,Vc)===null||Ci.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,w=T;M<w;M+=3){let _=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);i=$r(this,m,t,n,l,h,d,_,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);i=$r(this,a,t,n,l,h,d,y,T,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,w=T;M<w;M+=3){let _=M,x=M+1,b=M+2;i=$r(this,m,t,n,l,h,d,_,x,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let y=p,T=p+1,M=p+2;i=$r(this,a,t,n,l,h,d,y,T,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function xd(s,t,e,n,i,r,a,o){let c;if(t.side===$e?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===gi,o),c===null)return null;qr.copy(o),qr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(qr);return l<e.near||l>e.far?null:{distance:l,point:qr.clone(),object:s}}function $r(s,t,e,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,zr),s.getVertexAttribute("position",c,kr),s.getVertexAttribute("position",l,Hr);let h=xd(s,t,e,n,zr,kr,Hr,$c);if(h){let d=new O;Bs.getBarycoord($c,zr,kr,Hr,d),i&&(s.getVertexAttribute("uv",o,Gr),s.getVertexAttribute("uv",c,Vr),s.getVertexAttribute("uv",l,Wr),h.uv=new zt().addScaledVector(Gr,d.x).addScaledVector(Vr,d.y).addScaledVector(Wr,d.z)),r&&(s.getVertexAttribute("uv1",o,Gr),s.getVertexAttribute("uv1",c,Vr),s.getVertexAttribute("uv1",l,Wr),h.uv1=new zt().addScaledVector(Gr,d.x).addScaledVector(Vr,d.y).addScaledVector(Wr,d.z)),a&&(s.getVertexAttribute("normal",o,Wc),s.getVertexAttribute("normal",c,Xc),s.getVertexAttribute("normal",l,qc),h.normal=new O().addScaledVector(Wc,d.x).addScaledVector(Xc,d.y).addScaledVector(qc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Bs.getNormal(zr,kr,Hr,f.normal),h.face=f,h.barycoord=d}return h}var ga=class extends Xe{constructor(t=null,e=1,n=1,i,r,a,o,c,l=ge,h=ge,d,f){super(null,a,o,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=new Li,_d=new zt(.5,.5),Yr=new O,ui=class{constructor(t=new wn,e=new wn,n=new wn,i=new wn,r=new wn,a=new wn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],T=r[13],M=r[14],w=r[15];if(i[0].setComponents(l-a,u-h,m-g,w-y).normalize(),i[1].setComponents(l+a,u+h,m+g,w+y).normalize(),i[2].setComponents(l+o,u+d,m+v,w+T).normalize(),i[3].setComponents(l-o,u-d,m-v,w-T).normalize(),n)i[4].setComponents(c,f,p,M).normalize(),i[5].setComponents(l-c,u-f,m-p,w-M).normalize();else if(i[4].setComponents(l-c,u-f,m-p,w-M).normalize(),e===dn)i[5].setComponents(l+c,u+f,m+p,w+M).normalize();else if(e===ss)i[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=_d.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Yr.x=i.normal.x>0?t.max.x:t.min.x,Yr.y=i.normal.y>0?t.max.y:t.min.y,Yr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yc=new ue,xa=class s{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ui),n[i].setFromProjectionMatrix(Yc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ui),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var cs=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zc=new ue,fl=new Hs,Zr=new Li,Kr=new O,Gs=class extends qe{constructor(t=new Ie,e=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Zc.copy(i).invert(),fl.copy(t.ray).applyMatrix4(Zc);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let p=l.getX(g);Kr.fromBufferAttribute(d,p),Kc(Kr,p,c,i,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)Kr.fromBufferAttribute(d,g),Kc(Kr,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(s,t,e,n,i,r,a){let o=fl.distanceSqToPoint(s);if(o<e){let c=new O;fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vs=class extends Xe{constructor(t=[],e=ii,n,i,r,a,o,c,l,h){super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ws=class extends Xe{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends Xe{constructor(t,e,n=An,i,r,a,o=ge,c=ge,l,h=Un,d=1){if(h!==Un&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new as(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends ei{constructor(t,e=An,n=ii,i,r,a=ge,o=ge,c,l=Un){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vt=class s extends Ie{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function g(v,p,m,y,T,M,w,_,x,b,C){let A=M/x,D=w/b,F=M/2,I=w/2,N=_/2,k=x+1,X=b+1,G=0,q=0,V=new O;for(let J=0;J<X;J++){let at=J*D-I;for(let Mt=0;Mt<k;Mt++){let Yt=Mt*A-F;V[v]=Yt*y,V[p]=at*T,V[m]=N,l.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[m]=_>0?1:-1,h.push(V.x,V.y,V.z),d.push(Mt/x),d.push(1-J/b),G+=1}}for(let J=0;J<b;J++)for(let at=0;at<x;at++){let Mt=f+at+k*J,Yt=f+at+k*(J+1),Q=f+(at+1)+k*(J+1),xt=f+(at+1)+k*J;c.push(Mt,Yt,xt),c.push(Yt,Q,xt),q+=6}o.addGroup(u,q,C),u+=q,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hs=class s extends Ie{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=n*2+r,v=i+1,p=new O,m=new O;for(let y=0;y<=g;y++){let T=0,M=0,w=0,_=0;if(y<=n){let C=y/n,A=C*Math.PI/2;M=-h-t*Math.cos(A),w=t*Math.sin(A),_=-t*Math.cos(A),T=C*d}else if(y<=n+r){let C=(y-n)/r;M=-h+C*e,w=t,_=0,T=d+C*f}else{let C=(y-n-r)/n,A=C*Math.PI/2;M=h+t*Math.sin(A),w=t*Math.cos(A),_=t*Math.sin(A),T=d+f+C*d}let x=Math.max(0,Math.min(1,T/u)),b=0;y===0?b=-.5/i:y===g&&(b=.5/i);for(let C=0;C<=i;C++){let A=C/i,D=A*Math.PI*2,F=Math.sin(D),I=Math.cos(D);m.x=-w*I,m.y=M,m.z=w*F,o.push(m.x,m.y,m.z),p.set(-w*I,_,w*F),p.normalize(),c.push(p.x,p.y,p.z),l.push(A+b,x)}if(y>0){let C=(y-1)*v;for(let A=0;A<i;A++){let D=C+A,F=C+A+1,I=y*v+A,N=y*v+A+1;a.push(D,F,I),a.push(F,N,I)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$s=class s extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new zt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class s extends Ie{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],p=n/2,m=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function y(){let M=new O,w=new O,_=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,D=A*(e-t)+t;for(let F=0;F<=i;F++){let I=F/i,N=I*c+o,k=Math.sin(N),X=Math.cos(N);w.x=D*k,w.y=-A*n+p,w.z=D*X,d.push(w.x,w.y,w.z),M.set(k,x,X).normalize(),f.push(M.x,M.y,M.z),u.push(I,1-A),C.push(g++)}v.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let A=v[C][b],D=v[C+1][b],F=v[C+1][b+1],I=v[C][b+1];(t>0||C!==0)&&(h.push(A,D,I),_+=3),(e>0||C!==r-1)&&(h.push(D,F,I),_+=3)}l.addGroup(m,_,0),m+=_}function T(M){let w=g,_=new zt,x=new O,b=0,C=M===!0?t:e,A=M===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*A,0),f.push(0,A,0),u.push(.5,.5),g++;let D=g;for(let F=0;F<=i;F++){let N=F/i*c+o,k=Math.cos(N),X=Math.sin(N);x.x=C*X,x.y=p*A,x.z=C*k,d.push(x.x,x.y,x.z),f.push(0,A,0),_.x=k*.5+.5,_.y=X*.5*A+.5,u.push(_.x,_.y),g++}for(let F=0;F<i;F++){let I=w+F,N=D+F;M===!0?h.push(N,N+1,I):h.push(N+1,N,I),b+=3}l.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ni=class s extends xe{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class s extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new O,M=new O,w=new O;for(let _=0;_<e.length;_+=3)u(e[_+0],T),u(e[_+1],M),u(e[_+2],w),c(T,M,w,y)}function c(y,T,M,w){let _=w+1,x=[];for(let b=0;b<=_;b++){x[b]=[];let C=y.clone().lerp(M,b/_),A=T.clone().lerp(M,b/_),D=_-b;for(let F=0;F<=D;F++)F===0&&b===_?x[b][F]=C:x[b][F]=C.clone().lerp(A,F/D)}for(let b=0;b<_;b++)for(let C=0;C<2*(_-b)-1;C++){let A=Math.floor(C/2);C%2===0?(f(x[b][A+1]),f(x[b+1][A]),f(x[b][A])):(f(x[b][A+1]),f(x[b+1][A+1]),f(x[b+1][A]))}}function l(y){let T=new O;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let y=new O;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=p(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(M,1-w)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let T=a[y+0],M=a[y+2],w=a[y+4],_=Math.max(T,M,w),x=Math.min(T,M,w);_>.9&&x<.1&&(T<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,T){let M=y*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){let y=new O,T=new O,M=new O,w=new O,_=new zt,x=new zt,b=new zt;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),_.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),w.copy(y).add(T).add(M).divideScalar(3);let D=p(w);v(_,A+0,y,D),v(x,A+2,T,D),v(b,A+4,M,D)}}function v(y,T,M,w){w<0&&y.x===1&&(a[T]=y.x-1),M.x===0&&M.z===0&&(a[T]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var us=class s extends _a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},pn=class s extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=t/o,f=e/c,u=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let T=0;T<l;T++){let M=T*d-r;g.push(M,-y,0),v.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let T=y+l*m,M=y+l*(m+1),w=y+1+l*(m+1),_=y+1+l*m;u.push(T,M,_),u.push(M,w,_)}this.setIndex(u),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Di=class s extends Ie{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],d=t,f=(e-t)/i,u=new O,g=new zt;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<i;v++){let p=v*(n+1);for(let m=0;m<n;m++){let y=m+p,T=y,M=y+n+1,w=y+n+2,_=y+1;o.push(T,M,_),o.push(M,w,_)}}this.setIndex(o),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pe=class s extends Ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new O,f=new O,u=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],T=m/n,M=a+T*o,w=t*Math.cos(M),_=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=i+C*r;d.x=-_*Math.cos(A),d.y=w,d.z=_*Math.sin(A),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(C+x,1-T),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let T=h[m][y+1],M=h[m][y],w=h[m+1][y],_=h[m+1][y+1];(m!==0||a>0)&&u.push(T,M,_),(m!==n-1||c<Math.PI)&&u.push(M,w,_)}this.setIndex(u),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bn=class s extends Ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],f=new O,u=new O,g=new O;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=i;m++){let y=m/i*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,y=(i+1)*(v-1)+p-1,T=(i+1)*(v-1)+p,M=(i+1)*v+p;c.push(m,y,M),c.push(y,T,M)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Jc(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Jc(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function He(s){let t={};for(let e=0;e<s.length;e++){let n=Bi(s[e]);for(let i in n)t[i]=n[i]}return t}function Jc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function yd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ql(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Hh={clone:Bi,merge:He},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ya=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lt=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ji(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Jr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var di=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends di{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ul:r=t,o=2*e-n;break;case dl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ul:a=t,c=2*n-e;break;case dl:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,T=(-1-u)*p+(1.5+u)*v+.5*g,M=u*p-u*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[l+w]+T*a[c+w]+M*a[d+w];return r}},Sa=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Ea=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends di{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let v=a[l+g],p=a[c+g],m=u*f+g*2,y=d[m],T=d[m+1],M=t*f+g*2,w=h[M],_=h[M+1],x=Sd(n,e,y,w,i);r[g]=Gh(x,v,T,_,p)}return r}};function Gh(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function bd(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Sd(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Gh(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let c=bd(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ji(e,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ji(t.times,Array),values:ji(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Jr(t.settings)&&(n.settings={inTangents:ji(t.settings.inTangents,Array),outTangents:ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Jr(this.settings)&&(Qc(this.settings.inTangents,t),Qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Jr(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Ku(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Jr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qc(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function jc(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ua;var fi=class extends sn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ps;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};wa.prototype.ValueTypeName="color";var Aa=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Aa.prototype.ValueTypeName="number";var Ra=class extends di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ys=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends sn{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ps;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}};Ca.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new Ia,Pa=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zs=class extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ll=new ue,th=new O,eh=new O,Ks=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ze,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qr=new O,jr=new On,Ln=new O,Js=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qr,jr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Qr,jr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Ln.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ci=new O,nh=new zt,ih=new zt,ze=class extends Js{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pl=class extends Ks{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0}},mi=class extends ds{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends Js{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ml=class extends Ks{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new ml}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ts=-90,es=1,ps=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(ts,es,t,e);i.layers=this.layers,this.add(i);let r=new ze(ts,es,t,e);r.layers=this.layers,this.add(r);let a=new ze(ts,es,t,e);a.layers=this.layers,this.add(a);let o=new ze(ts,es,t,e);o.layers=this.layers,this.add(o);let c=new ze(ts,es,t,e);c.layers=this.layers,this.add(c);let l=new ze(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},La=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $l="\\[\\]\\.:\\/",Ed=new RegExp("["+$l+"]","g"),Yl="[^"+$l+"]",Td="[^"+$l.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Ad=/(WCOD+)?/.source.replace("WCOD",Td),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Id=new RegExp("^"+wd+Ad+Rd+Cd+"$"),Pd=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],gl=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(t){let e=Id.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(e.objectIndex)||ta.includes(i)||ta.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=gl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xg=new Float32Array(1);var xl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Zl(s,t,e,n){let i=Ld(n);switch(e){case Ol:return s*t;case zl:return s*t/i.components*i.byteLength;case Ba:return s*t/i.components*i.byteLength;case _i:return s*t*2/i.components*i.byteLength;case za:return s*t*2/i.components*i.byteLength;case Bl:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case ka:return s*t*4/i.components*i.byteLength;case ir:case sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(s,16)*Math.max(t,8)/4;case Ha:case Va:return Math.max(s,8)*Math.max(t,8)/2;case Xa:case qa:case Ya:case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $a:case or:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case uo:case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mo:case go:return Math.ceil(s/4)*Math.ceil(t/4)*8;case lr:case xo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(s){switch(s){case Ze:case Dl:return{byteLength:1,components:1};case xs:case Nl:case Rn:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case An:case Ua:case mn:return{byteLength:4,components:1};case Ul:case Fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nd(s){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,f=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let d=l.array,f=l.updateRanges;if(s.bindBuffer(h,c),f.length===0)s.bufferSubData(h,0,d);else{f.sort(i);let u=0;for(let g=1;g<f.length;g++){let v=f[u],p=f[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++u,f[u]=p)}f.length=u+1;for(let g=0,v=f.length;g<v;g++){let p=f[g];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,af=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Af=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Df=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ip=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,am=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:Ud,alphahash_pars_fragment:Fd,alphamap_fragment:Od,alphamap_pars_fragment:Bd,alphatest_fragment:zd,alphatest_pars_fragment:kd,aomap_fragment:Hd,aomap_pars_fragment:Gd,batching_pars_vertex:Vd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:qd,bsdfs:$d,iridescence_fragment:Yd,bumpmap_pars_fragment:Zd,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:jd,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:xf,fog_vertex:_f,fog_pars_vertex:yf,fog_fragment:vf,fog_pars_fragment:Mf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Sf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Tf,lights_pars_begin:wf,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:If,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Uf,lights_fragment_end:Ff,lightprobes_pars_fragment:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Yf,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Qf,normal_fragment_begin:jf,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:yp,shadowmask_pars_fragment:vp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:wp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Up,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Hp,depth_frag:Gp,distance_vert:Vp,distance_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:Kp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:jp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},dr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new vt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ni});r.uniforms.tEquirect.value=e;let a=new $(i,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=We),new ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ps(1,10,null),this._boxMesh=new $(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ii||t.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function So(s,t,e){return new dr(s,{minFilter:Fi,generateMipmaps:t,type:Rn,colorSpace:Ls,depthBuffer:e})}function ys(s,t,e){return new zn({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:$e,blending:Ni,depthTest:!1,depthWrite:!1})}function Wh(s){return ys(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xh(s){return ys(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mm=256,qh=256,gm=512,Ql=class{constructor(t){this._cubeMapGenerator=new bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(yo(6/r),16),mm),o=Math.min(2*a,qh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=So(a,!1,!1),n.texture.minFilter=We);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ii||t.mapping===xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(i),qh),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=So(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xm(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var gt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Vn={basic:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:He([gt.common,gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:He([gt.lights,gt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Vn.physical={uniforms:He([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var vo={r:0,b:0,g:0},_m=new ue,du=new Ot;du.set(-1,0,0,0,1,0,0,0,1);function ym(s,t,e,n,i,r){let a=new Ht(0),o=i===!0?0:1,c,l,h=null,d=0,f=null,u=new WeakMap,g=null;function v(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let x=_.mapping;(x===ii||x===xi||x===er||x===nr)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(w):_=t.get(_)}return _}function p(w){let _=w.background,x=u.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==b){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Ql(s)),x.renderTarget=g.fromTexture(_,b,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(w){let _=!1,x=v(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,_){let x=v(_);x&&x.isCubeTexture?(l===void 0&&(l=new $(new vt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Bi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(du),l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ie,(h!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $(new pn(2,2),new zn({name:"BackgroundMaterial",uniforms:Bi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function T(w,_){w.getRGB(vo,ql(s)),e.buffers.color.setClear(vo.r,vo.g,vo.b,_,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),o=_,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:y,dispose:M}}function vm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(D,F,I,N,k){let X=!1,G=d(D,N,I,F);r!==G&&(r=G,l(r.object)),X=u(D,N,I,k),X&&g(D,N,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(D,F,I,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,F,I,N){let k=N.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let G=D.isInstancedMesh===!0?D.id:0,q=X[G];q===void 0&&(q={},X[G]=q);let V=q[I.id];V===void 0&&(V={},q[I.id]=V);let J=V[k];return J===void 0&&(J=f(c()),V[k]=J),J}function f(D){let F=[],I=[],N=[];for(let k=0;k<e;k++)F[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:N,object:D,attributes:{},index:null}}function u(D,F,I,N){let k=r.attributes,X=F.attributes,G=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let at=k[V],Mt=X[V];if(Mt===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),at===void 0||at.attribute!==Mt||Mt&&at.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(D,F,I,N){let k={},X=F.attributes,G=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let at=X[V];at===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let Mt={};Mt.attribute=at,at&&at.data&&(Mt.data=at.data),k[V]=Mt,G++}r.attributes=k,r.attributesNum=G,r.index=N}function v(){let D=r.newAttributes;for(let F=0,I=D.length;F<I;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[D]=1,N[D]===0&&(s.enableVertexAttribArray(D),N[D]=1),k[D]!==F&&(s.vertexAttribDivisor(D,F),k[D]=F)}function y(){let D=r.newAttributes,F=r.enabledAttributes;for(let I=0,N=F.length;I<N;I++)F[I]!==D[I]&&(s.disableVertexAttribArray(I),F[I]=0)}function T(D,F,I,N,k,X,G){G===!0?s.vertexAttribIPointer(D,F,I,k,X):s.vertexAttribPointer(D,F,I,N,k,X)}function M(D,F,I,N){v();let k=N.attributes,X=I.getAttributes(),G=F.defaultAttributeValues;for(let q in X){let V=X[q];if(V.location>=0){let J=k[q];if(J===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let at=J.normalized,Mt=J.itemSize,Yt=t.get(J);if(Yt===void 0)continue;let Q=Yt.buffer,xt=Yt.type,St=Yt.bytesPerElement,It=xt===s.INT||xt===s.UNSIGNED_INT||J.gpuType===Ua;if(J.isInterleavedBufferAttribute){let _t=J.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Me=J.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Pt=0;Pt<V.locationSize;Pt++)T(V.location+Pt,Mt/V.locationSize,xt,at,kt*St,(Me+Mt/V.locationSize*Pt)*St,It)}else{if(J.isInstancedBufferAttribute){for(let _t=0;_t<V.locationSize;_t++)m(V.location+_t,J.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<V.locationSize;_t++)p(V.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let _t=0;_t<V.locationSize;_t++)T(V.location+_t,Mt/V.locationSize,xt,at,Mt*St,Mt/V.locationSize*_t*St,It)}}else if(G!==void 0){let at=G[q];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(V.location,at);break;case 3:s.vertexAttrib3fv(V.location,at);break;case 4:s.vertexAttrib4fv(V.location,at);break;default:s.vertexAttrib1fv(V.location,at)}}}}y()}function w(){C();for(let D in n){let F=n[D];for(let I in F){let N=F[I];for(let k in N){let X=N[k];for(let G in X)h(X[G].object),delete X[G];delete N[k]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let I in F){let N=F[I];for(let k in N){let X=N[k];for(let G in X)h(X[G].object),delete X[G];delete N[k]}}delete n[D.id]}function x(D){for(let F in n){let I=n[F];for(let N in I){let k=I[N];if(k[D.id]===void 0)continue;let X=k[D.id];for(let G in X)h(X[G].object),delete X[G];delete k[D.id]}}}function b(D){for(let F in n){let I=n[F],N=D.isInstancedMesh===!0?D.id:0,k=I[N];if(k!==void 0){for(let X in k){let G=k[X];for(let q in G)h(G[q].object),delete G[q];delete k[X]}delete I[N],Object.keys(I).length===0&&delete n[F]}}}function C(){A(),a=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Mm(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Cn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ze&&x!==mn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:_}}function Sm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new wn,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,T=y*4,M=m.clippingState||null;c.value=M,M=h(g,f,T,u);for(let w=0;w!==T;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=u+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=u;T!==v;++T,M+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var $h=256,Em=3,Tm=20,fu=256,pu=16,wm=3,Am=new O,Rm=new Ht,Eo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Am}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Rm));let p=new ps(n,i,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($h,yo(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===xi?this._setSize(t.image.length===0?$h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=So(t,!1,!1),n=Math.log2(t)-Em;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=So(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=Im());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-wm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pm());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Cm(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Im(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pm(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lm(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===er||u===nr)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new dr(g.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===er||u===nr,v=u===ii||u===xi;if(g||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Eo(s)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Eo(s)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===er?f.mapping=ii:u===nr&&(f.mapping=xi),f}function c(f){let u=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&u++;return u===g}function l(f){let u=f.target;u.removeEventListener("dispose",l);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Dm(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Nn("WebGLRenderer: "+n+" extension not supported."),i}}}function Nm(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,T=p.count>=65535?ks:zs,M=new T(Math.ceil(y/3)*6,1),w=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,C=0;b<y;b+=3){let A=x[b+0],D=x[b+1],F=x[b+2];w[C++]=A,w[C++]=D,w[C++]=D,w[C++]=F,w[C++]=F,w[C++]=A}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,A=x+1,D=x+2;w[b++]=C,w[b++]=A,w[b++]=A,w[b++]=D,w[b++]=D,w[b++]=C}}M.version=m;let _=r.get(g);_&&t.remove(_),r.set(g,M)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in i){let v=i[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Um(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let v=0;for(let p=0;p<u;p++)v+=f[p];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Om(s,t,e){let n=new WeakMap,i=new le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*w*4*d),x=new Us(_,M,w,d);x.type=mn,x.needsUpdate=!0;let b=T*4;for(let A=0;A<d;A++){let D=p[A],F=m[A],I=y[A],N=M*w*4*A;for(let k=0;k<D.count;k++){let X=k*b;u===!0&&(i.fromBufferAttribute(D,k),_[N+X+0]=i.x,_[N+X+1]=i.y,_[N+X+2]=i.z,_[N+X+3]=0),g===!0&&(i.fromBufferAttribute(F,k),_[N+X+4]=i.x,_[N+X+5]=i.y,_[N+X+6]=i.z,_[N+X+7]=0),v===!0&&(i.fromBufferAttribute(I,k),_[N+X+8]=i.x,_[N+X+9]=i.y,_[N+X+10]=i.z,_[N+X+11]=I.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new zt(M,w)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Bm(s,t,e,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var zm={[Tl]:"LINEAR_TONE_MAPPING",[wl]:"REINHARD_TONE_MAPPING",[Al]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[Cl]:"AGX_TONE_MAPPING",[Il]:"NEUTRAL_TONE_MAPPING",[Rl]:"CUSTOM_TONE_MAPPING"};function km(s,t,e,n,i,r){let a=new nn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ie;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new $(h,d),u=new Qs(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,T=[],M=!1,w=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),c!==null&&c.setSize(_,x);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(_,x)}},this.setEffects=function(_){T=_,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,b=a.height;T.length>0&&o===null&&(o=new nn(x,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(x,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ei(x,b),r===!0&&(l.format=Hn,l.type=Oi)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let D=T[A];D.setSize&&D.setSize(x,b),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(_,x){if(p||_.toneMapping===kn&&T.length===0)return!1;if(y=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return M===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=kn,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=m,p=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let C=a,A=o;for(let D=0;D<T.length;D++){let F=T[D];F.enabled!==!1&&(F.render(_,A,C,b),F.needsSwap!==!1&&(C=A,A=A===o?c:o))}if(g!==_.outputColorSpace||v!==_.toneMapping){g=_.outputColorSpace,v=_.toneMapping,d.defines={},Jt.getTransfer(g)===ie&&(d.defines.SRGB_TRANSFER="");let D=zm[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(y),_.render(f,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var mu=new Xe,gu=new ei(1,1),xu=new Xs(1),_u=new Us,yu=new ma,vu=new Vs,Yh=[],Zh=[],Kh=new Float32Array(16),Jh=new Float32Array(9),Qh=new Float32Array(4);function vs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yh[i];if(r===void 0&&(r=new Float32Array(i),Yh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wo(s,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function Vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function Wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function Xm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Qh.set(n),s.uniformMatrix2fv(this.addr,!1,Qh),Ae(e,n)}}function qm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Jh.set(n),s.uniformMatrix3fv(this.addr,!1,Jh),Ae(e,n)}}function $m(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Kh.set(n),s.uniformMatrix4fv(this.addr,!1,Kh),Ae(e,n)}}function Ym(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function Km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function Jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function Qm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function t0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function e0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function Ao(s){return s.version===0&&(s.compareFunction=Gl,s.needsUpdate=!0),s}function n0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ao(gu):r=mu,e.setTexture2D(t||r,i)}function i0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yu,i)}function s0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ao(xu):r=vu,e.setTextureCube(t||r,i)}function r0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_u,i)}function a0(s){switch(s){case 5126:return Hm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return $m;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return jm;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function o0(s,t){s.uniform1fv(this.addr,t)}function l0(s,t){let e=vs(t,this.size,2);s.uniform2fv(this.addr,e)}function c0(s,t){let e=vs(t,this.size,3);s.uniform3fv(this.addr,e)}function h0(s,t){let e=vs(t,this.size,4);s.uniform4fv(this.addr,e)}function u0(s,t){let e=vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function d0(s,t){let e=vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function f0(s,t){let e=vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function p0(s,t){s.uniform1iv(this.addr,t)}function m0(s,t){s.uniform2iv(this.addr,t)}function g0(s,t){s.uniform3iv(this.addr,t)}function x0(s,t){s.uniform4iv(this.addr,t)}function _0(s,t){s.uniform1uiv(this.addr,t)}function y0(s,t){s.uniform2uiv(this.addr,t)}function v0(s,t){s.uniform3uiv(this.addr,t)}function M0(s,t){s.uniform4uiv(this.addr,t)}function b0(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ao(gu):a=mu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function S0(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||yu,r[a])}function E0(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ao(xu):a=vu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function T0(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_u,r[a])}function w0(s){switch(s){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return u0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return _0;case 36294:return y0;case 36295:return v0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return T0}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a0(e.type)}},tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}},ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function jh(s,t){s.seq.push(t),s.map[t.id]=t}function A0(s,t,e){let n=s.name,i=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),a=Kl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){jh(e,l===void 0?new jl(o,s,t):new tc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new ec(o),jh(e,d)),e=d}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);A0(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function tu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var R0=37297,C0=0;function I0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var eu=new Ot;function P0(s){Jt._getMatrix(eu,Jt.workingColorSpace,s);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Ds:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+I0(s.getShaderSource(t),o)}else return r}function L0(s,t){let e=P0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D0={[Tl]:"Linear",[wl]:"Reinhard",[Al]:"Cineon",[tr]:"ACESFilmic",[Cl]:"AgX",[Il]:"Neutral",[Rl]:"Custom"};function N0(s,t){let e=D0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new O;function U0(){Jt.getLuminanceCoefficients(Mo);let s=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function O0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ur(s){return s!==""}function iu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(s){return s.replace(z0,k0)}function k0(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nc(e)}var H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(s){return s.replace(H0,G0)}function G0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function au(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var V0={[js]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function W0(s){return V0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var X0={[xi]:"ENVMAP_MODE_REFRACTION"};function q0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":X0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $0={[El]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function Y0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$0[s.combine]||"ENVMAP_BLENDING_NONE"}function Z0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=W0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q0(e),d=Y0(e),f=F0(e),u=O0(r),g=i.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(v=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==kn?N0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),U0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=nc(a),a=iu(a,e),a=su(a,e),o=nc(o),o=iu(o,e),o=su(o,e),a=ru(a),o=ru(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,T=m+p+o,M=tu(i,i.VERTEX_SHADER,y),w=tu(i,i.FRAGMENT_SHADER,T);i.attachShader(g,M),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function _(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(w)||"",N=D.trim(),k=F.trim(),X=I.trim(),G=!0,q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,w);else{let V=nu(i,M,"vertex"),J=nu(i,w,"fragment");Nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+V+`
`+J)}else N!==""?Ft("WebGLProgram: Program Info Log:",N):(k===""||X==="")&&(q=!1);q&&(A.diagnostics={runnable:G,programLog:N,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:p}})}i.deleteShader(M),i.deleteShader(w),x=new _s(i,g),b=B0(i,g)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,R0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var K0=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sc(t),e.set(t,n)),n}},sc=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function J0(s){return s===_i||s===or||s===lr}function Q0(s,t,e,n,i,r){let a=new Fs,o=new ic,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,A,D,F){let I=A.fog,N=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||k,X),q=f[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=J!==void 0?J.length:0,Mt=0;N.morphAttributes.position!==void 0&&(Mt=1),N.morphAttributes.normal!==void 0&&(Mt=2),N.morphAttributes.color!==void 0&&(Mt=3);let Yt,Q,xt,St;if(q){let mt=Vn[q];Yt=mt.vertexShader,Q=mt.fragmentShader}else{Yt=x.vertexShader,Q=x.fragmentShader;let mt=o.getVertexShaderStage(x),Vt=o.getFragmentShaderStage(x);o.update(x,mt,Vt),xt=mt.id,St=Vt.id}let It=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,Pt=!!x.map,se=!!x.matcap,de=!!G,Zt=de&&G.isPMREMTexture===!0,Le=!!x.aoMap,_e=!!x.lightMap,an=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,_n=!!x.displacementMap,De=!!x.emissiveMap,Je=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,U=x.clearcoat>0,cn=x.diffuseRoughness>0,pe=x.dispersion>0,me=x.retroreflectivity>0,ct=x.iridescence>0,Ee=x.sheen>0,Lt=x.transmission>0,Bt=ln&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,et=cn&&!!x.diffuseRoughnessMap,j=ct&&!!x.iridescenceMap,rt=ct&&!!x.iridescenceThicknessMap,ht=Ee&&!!x.sheenColorMap,Z=Ee&&!!x.sheenRoughnessMap,K=!!x.specularMap,ot=!!x.specularColorMap,bt=!!x.specularIntensityMap,P=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,ft=x.alphaTest>0,pt=!!x.alphaHash,Dt=!!x.extensions,it=kn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(it=s.toneMapping);let Gt=Zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Rt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:Q,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:se,envMap:de,envMapMode:de&&G.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Gt.length-1:null,envMapSize:Zt?Gt[0].width:null,aoMap:Le,lightMap:_e,bumpMap:an,normalMap:fe,displacementMap:_n,emissiveMap:De,normalMapObjectSpace:fe&&x.normalMapType===Rh,normalMapTangentSpace:fe&&x.normalMapType===_o,packedNormalMap:fe&&x.normalMapType===_o&&J0(x.normalMap.format),metalnessMap:Je,roughnessMap:on,anisotropy:ln,anisotropyMap:Bt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:cn,diffuseRoughnessMap:et,dispersion:pe,retroreflection:me,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Ee,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ot,specularIntensityMap:bt,transmission:Lt,transmissionMap:P,thicknessMap:Y,gradientMap:nt,opaque:x.transparent===!1&&x.blending===gs&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:pt,combine:x.combine,mapUv:Pt&&u(x.map.channel),aoMapUv:Le&&u(x.aoMap.channel),lightMapUv:_e&&u(x.lightMap.channel),bumpMapUv:an&&u(x.bumpMap.channel),normalMapUv:fe&&u(x.normalMap.channel),displacementMapUv:_n&&u(x.displacementMap.channel),emissiveMapUv:De&&u(x.emissiveMap.channel),metalnessMapUv:Je&&u(x.metalnessMap.channel),roughnessMapUv:on&&u(x.roughnessMap.channel),anisotropyMapUv:Bt&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(x.sheenRoughnessMap.channel),specularMapUv:K&&u(x.specularMap.channel),specularColorMapUv:ot&&u(x.specularColorMap.channel),specularIntensityMapUv:bt&&u(x.specularIntensityMap.channel),transmissionMapUv:P&&u(x.transmissionMap.channel),thicknessMapUv:Y&&u(x.thicknessMap.channel),alphaMapUv:st&&u(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(fe||ln),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Pt||st),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=f[x.type],C;if(b){let A=Vn[b];C=Hh.clone(A.uniforms)}else C=x.uniforms;return C}function T(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Z0(s,b,x,i),l.push(C),h.set(b,C)),C}function M(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:_}}function j0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function tg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ou(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,v,p,m){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=g,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function c(f,u,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(f,u,g,v,p,m);g.transmission>0?n.push(T):g.transparent===!0?i.push(T):e.push(T)}function l(f,u,g,v,p,m){let y=o(f,u,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||tg),n.length>1&&n.sort(u||ou),i.length>1&&i.sort(u||ou)}function d(){for(let f=t,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function eg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new lu,s.set(n,[a])):i>=r.length?(a=new lu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ng(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ht};break;case"SpotLight":e={position:new O,direction:new O,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function ig(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var sg=0;function rg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ag(s){let t=new ng,e=ig(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,r=new ue,a=new ue;function o(l){let h=0,d=0,f=0,u=0,g=0,v=0,p=0,m=0,y=0,T=0,M=0,w=0,_=0,x=0,b=0,C=0;l.sort(rg);for(let D=0,F=l.length;D<F;D++){let I=l[D],N=I.color,k=I.intensity,X=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_i?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*k,d+=N.g*k,f+=N.b*k;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=G;let at=V.getViewportCount();for(let Mt=0;Mt<at;Mt++)n.sunShadowMatrix[v+Mt]=V.getMatrix(Mt),n.sunShadowCascade[v+Mt]=V._cascadeData[Mt];v+=at,g++}n.sun[u]=q,u++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=q,p++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(N).multiplyScalar(k),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let V=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=V.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=G,x++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(N).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=q,T++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let V=I.shadow,J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,_++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[M]=q,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.sunLength!==u||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==_||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=u,A.directionalLength=p,A.pointLength=m,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=_,A.numSpotShadows=x,A.numSpotMaps=b,n.version=sg++)}function c(l,h){let d=0,f=0,u=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let M=l[y];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function cu(s){let t=new ag(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function og(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new cu(s),t.set(i,[o])):r>=a.length?(o=new cu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ug=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],hu=new ue,hr=new O,Jl=new O;function dg(s,t,e){let n=new ui,i=new zt,r=new zt,a=new le,o=new va,c=new Ma,l={},h=e.maxTextureSize,d={[gi]:$e,[$e]:gi,[ke]:ke},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:lg,fragmentShader:cg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(_,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Da&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=_.length;N<k;N++){let X=_[N],G=X.shadow;if(G===void 0){Ft("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let q=G.getFrameExtents();i.multiply(q),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,G.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ms){if(X.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new nn(i.x,i.y,{format:_i,type:Rn,minFilter:We,magFilter:We,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new ei(i.x,i.y,mn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Un,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge}else X.isPointLight?(G.map=new dr(i.x),G.map.depthTexture=new Xs(i.x,An)):(G.map=new nn(i.x,i.y),G.map.depthTexture=new ei(i.x,i.y,An)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Un,this.type===js?(G.map.depthTexture.compareFunction=V?Hl:kl,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,b);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Mt=0;Mt<J;Mt++){let Yt=G.getCamera(Mt);if(X.isPointLight){let Q=G.camera,xt=G.matrix,St=X.distance||Q.far;St!==Q.far&&(Q.far=St,Q.updateProjectionMatrix()),hr.setFromMatrixPosition(X.matrixWorld),Q.position.copy(hr),Jl.copy(Q.position),Jl.add(hg[Mt]),Q.up.copy(ug[Mt]),Q.lookAt(Jl),Q.updateMatrixWorld(),xt.makeTranslation(-hr.x,-hr.y,-hr.z),hu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hu,Q.coordinateSystem,Q.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(G.map),s.clear());let Q=G.getViewport(Mt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}n=G.getFrustum(Mt),M(x,b,Yt,X,at,this.type)}G.isPointLightShadow!==!0&&this.type===ms&&y(G,b),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,A,D)};function y(_,x){let b=t.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new nn(i.x,i.y,{format:_i,type:Rn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(x,null,b,f,v,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(x,null,b,u,v,null)}function T(_,x,b,C){let A=null,D=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?c:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,I=x.uuid,N=l[F];N===void 0&&(N={},l[F]=N);let k=N[I];k===void 0&&(k=A.clone(),N[I]=k,x.addEventListener("dispose",w)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,C===ms?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=b}return A}function M(_,x,b,C,A,D){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===ms)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let N=t.update(_),k=_.material;if(Array.isArray(k)){let X=N.groups;for(let G=0,q=X.length;G<q;G++){let V=X[G],J=k[V.materialIndex];if(J&&J.visible){let at=T(_,J,C,D);_.onBeforeShadow(s,_,x,b,N,at,V),s.renderBufferDirect(b,null,N,at,_,V),_.onAfterShadow(s,_,x,b,N,at,V)}}}else if(k.visible){let X=T(_,k,C,D);_.onBeforeShadow(s,_,x,b,N,X,null),s.renderBufferDirect(b,null,N,X,_,null),_.onAfterShadow(s,_,x,b,N,X,null)}}let I=_.children;for(let N=0,k=I.length;N<k;N++)M(I[N],x,b,C,A,D)}function w(_){_.target.removeEventListener("dispose",w);for(let b in l){let C=l[b],A=_.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function fg(s,t){function e(){let P=!1,Y=new le,nt=null,st=new le(0,0,0,0);return{setMask:function(ft){nt!==ft&&!P&&(s.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){P=ft},setClear:function(ft,pt,Dt,it,Gt){Gt===!0&&(ft*=it,pt*=it,Dt*=it),Y.set(ft,pt,Dt,it),st.equals(Y)===!1&&(s.clearColor(ft,pt,Dt,it),st.copy(Y))},reset:function(){P=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let P=!1,Y=!1,nt=null,st=null,ft=null;return{setReversed:function(pt){if(Y!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=pt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(pt){pt?_t(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!P&&(s.depthMask(pt),nt=pt)},setFunc:function(pt){if(Y&&(pt=zh[pt]),st!==pt){switch(pt){case ia:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ft!==pt&&(ft=pt,Y&&(pt=1-pt),s.clearDepth(pt))},reset:function(){P=!1,nt=null,st=null,ft=null,Y=!1}}}function i(){let P=!1,Y=null,nt=null,st=null,ft=null,pt=null,Dt=null,it=null,Gt=null;return{setTest:function(Rt){P||(Rt?_t(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!P&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,mt,Vt){(nt!==Rt||st!==mt||ft!==Vt)&&(s.stencilFunc(Rt,mt,Vt),nt=Rt,st=mt,ft=Vt)},setOp:function(Rt,mt,Vt){(pt!==Rt||Dt!==mt||it!==Vt)&&(s.stencilOp(Rt,mt,Vt),pt=Rt,Dt=mt,it=Vt)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Gt!==Rt&&(s.clearStencil(Rt),Gt=Rt)},reset:function(){P=!1,Y=null,nt=null,st=null,ft=null,pt=null,Dt=null,it=null,Gt=null}}}let r=new e,a=new n,o=new i,c={},l=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],v=null,p=!1,m=null,y=null,T=null,M=null,w=null,_=null,x=null,b=new Ht(0,0,0),C=0,A=!1,D=null,F=null,I=null,N=null,k=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=q>=2);let J=null,at={},Mt=s.getParameter(s.SCISSOR_BOX),Yt=s.getParameter(s.VIEWPORT),Q=new le().fromArray(Mt),xt=new le().fromArray(Yt);function St(P,Y,nt,st){let ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(P,pt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<nt;Dt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(Y+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}let It={};It[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),a.setFunc(is),fe(!1),_n(_l),_t(s.CULL_FACE),_e(Ni);function _t(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function kt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Me(P,Y){return P===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Y&&f[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),f[s.DRAW_FRAMEBUFFER]=Y,f[s.READ_FRAMEBUFFER]=Y,!0):f[P]===Y?!1:(s.bindFramebuffer(P,Y),f[P]=Y,!0)}function Pt(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),f[P]||null}function se(P,Y){let nt=g,st=!1;if(P){nt=u.get(Y),nt===void 0&&(nt=[],u.set(Y,nt));let ft=P.textures;if(nt.length!==ft.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Dt=ft.length;pt<Dt;pt++)nt[pt]=s.COLOR_ATTACHMENT0+pt;nt.length=ft.length,st=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,st=!0);st&&s.drawBuffers(nt)}function de(P){return v!==P?(s.useProgram(P),v=P,!0):!1}let Zt={[Ui]:s.FUNC_ADD,[oh]:s.FUNC_SUBTRACT,[lh]:s.FUNC_REVERSE_SUBTRACT};Zt[ch]=s.MIN,Zt[hh]=s.MAX;let Le={[uh]:s.ZERO,[dh]:s.ONE,[fh]:s.SRC_COLOR,[bl]:s.SRC_ALPHA,[yh]:s.SRC_ALPHA_SATURATE,[xh]:s.DST_COLOR,[mh]:s.DST_ALPHA,[ph]:s.ONE_MINUS_SRC_COLOR,[Sl]:s.ONE_MINUS_SRC_ALPHA,[_h]:s.ONE_MINUS_DST_COLOR,[gh]:s.ONE_MINUS_DST_ALPHA,[vh]:s.CONSTANT_COLOR,[Mh]:s.ONE_MINUS_CONSTANT_COLOR,[bh]:s.CONSTANT_ALPHA,[Sh]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(P,Y,nt,st,ft,pt,Dt,it,Gt,Rt){if(P===Ni){p===!0&&(kt(s.BLEND),p=!1);return}if(p===!1&&(_t(s.BLEND),p=!0),P!==ah){if(P!==m||Rt!==A){if((y!==Ui||w!==Ui)&&(s.blendEquation(s.FUNC_ADD),y=Ui,w=Ui),Rt)switch(P){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFunc(s.ONE,s.ONE);break;case vl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",P);break}else switch(P){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vl:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",P);break}T=null,M=null,_=null,x=null,b.set(0,0,0),C=0,m=P,A=Rt}return}ft=ft||Y,pt=pt||nt,Dt=Dt||st,(Y!==y||ft!==w)&&(s.blendEquationSeparate(Zt[Y],Zt[ft]),y=Y,w=ft),(nt!==T||st!==M||pt!==_||Dt!==x)&&(s.blendFuncSeparate(Le[nt],Le[st],Le[pt],Le[Dt]),T=nt,M=st,_=pt,x=Dt),(it.equals(b)===!1||Gt!==C)&&(s.blendColor(it.r,it.g,it.b,Gt),b.copy(it),C=Gt),m=P,A=!1}function an(P,Y){P.side===ke?kt(s.CULL_FACE):_t(s.CULL_FACE);let nt=P.side===$e;Y&&(nt=!nt),fe(nt),P.blending===gs&&P.transparent===!1?_e(Ni):_e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let st=P.stencilWrite;o.setTest(st),st&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Je(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(P){D!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),D=P)}function _n(P){P!==sh?(_t(s.CULL_FACE),P!==F&&(P===_l?s.cullFace(s.BACK):P===rh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),F=P}function De(P){P!==I&&(G&&s.lineWidth(P),I=P)}function Je(P,Y,nt){P?(_t(s.POLYGON_OFFSET_FILL),(N!==Y||k!==nt)&&(N=Y,k=nt,a.getReversed()&&(Y=-Y,nt=-nt),s.polygonOffset(Y,nt))):kt(s.POLYGON_OFFSET_FILL)}function on(P){P?_t(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function ln(P){P===void 0&&(P=s.TEXTURE0+X-1),J!==P&&(s.activeTexture(P),J=P)}function U(P,Y,nt){nt===void 0&&(J===null?nt=s.TEXTURE0+X-1:nt=J);let st=at[nt];st===void 0&&(st={type:void 0,texture:void 0},at[nt]=st),(st.type!==P||st.texture!==Y)&&(J!==nt&&(s.activeTexture(nt),J=nt),s.bindTexture(P,Y||It[P]),st.type=P,st.texture=Y)}function cn(){let P=at[J];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function me(){try{s.compressedTexImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function ct(){try{s.texSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Ee(){try{s.texSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function R(){try{s.texStorage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function S(){try{s.texStorage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function B(){try{s.texImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function et(){try{s.texImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function rt(P,Y){d[P]!==Y&&(s.pixelStorei(P,Y),d[P]=Y)}function ht(P){Q.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function Z(P){xt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),xt.copy(P))}function K(P,Y){let nt=l.get(Y);nt===void 0&&(nt=new WeakMap,l.set(Y,nt));let st=nt.get(P);st===void 0&&(st=s.getUniformBlockIndex(Y,P.name),s.uniformBlockBinding(Y,st,st),nt.set(P,st))}function ot(P,Y,nt){let ft=l.get(Y).get(P);c[ft]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,nt),c[ft]=nt)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,at={},f={},c={},u=new WeakMap,g=[],v=null,p=!1,m=null,y=null,T=null,M=null,w=null,_=null,x=null,b=new Ht(0,0,0),C=0,A=!1,D=null,F=null,I=null,N=null,k=null,Q.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:kt,bindFramebuffer:Me,getBoundFramebuffer:Pt,drawBuffers:se,useProgram:de,setBlending:_e,setMaterial:an,setFlipSided:fe,setCullFace:_n,setLineWidth:De,setPolygonOffset:Je,setScissorTest:on,activeTexture:ln,bindTexture:U,unbindTexture:cn,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:B,texImage3D:et,pixelStorei:rt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:S,texSubImage2D:ct,texSubImage3D:Ee,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Bt,scissor:ht,viewport:Z,reset:bt}}function pg(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Ns("canvas")}function y(R,S,B){let et=1,j=Bt(R);if((j.width>B||j.height>B)&&(et=B/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(et*j.width),ht=Math.floor(et*j.height);f===void 0&&(f=m(rt,ht));let Z=S?m(rt,ht):f;return Z.width=rt,Z.height=ht,Z.getContext("2d").drawImage(R,0,0,rt,ht),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ht+")."),Z}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,S,B,et,j,rt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),B===s.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),S===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),B===s.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),B===s.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),S===s.RGBA){let K=rt?Ds:Jt.getTransfer(j);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=K===ie?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),B===s.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,S){let B;return R?S===null||S===An||S===Oi?B=s.DEPTH24_STENCIL8:S===mn?B=s.DEPTH32F_STENCIL8:S===xs&&(B=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===An||S===Oi?B=s.DEPTH_COMPONENT24:S===mn?B=s.DEPTH_COMPONENT32F:S===xs&&(B=s.DEPTH_COMPONENT16),B}function b(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==We?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),v.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function D(R){I(R.target)}function F(R){N(R.target)}function I(R){R.removeEventListener("dispose",D),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",F),A(R),q(R)}function k(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):I(S))}g.clear(),d.clear()}function X(R){let S=n.get(R);if(S.__webglInit===void 0)return;let B=R.source,et=u.get(B);if(et){let j=et[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(R),Object.keys(et).length===0&&u.delete(B)}n.remove(R)}function G(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let B=R.source,et=u.get(B);delete et[S.__cacheKey],a.memory.textures--}function q(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&I(B),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let rt=0;rt<S.__webglFramebuffer[j].length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[j][rt]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,rt=et.length;j<rt;j++){let ht=n.get(et[j]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(R)}let V=0;function J(){V=0}function at(){return V}function Mt(R){V=R}function Yt(){let R=V;return R>=i.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,R}function Q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xt(R,S){let B=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let et=R.image;if(et===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function St(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){_e(B,R,S);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function It(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){_e(B,R,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function _t(R,S){let B=n.get(R);if(R.version>0&&B.__version!==R.version){an(B,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let kt={[Pi]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},Me={[ge]:s.NEAREST,[Na]:s.NEAREST_MIPMAP_NEAREST,[Ll]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[wh]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},Pt={[Ih]:s.NEVER,[Gl]:s.ALWAYS,[Ph]:s.LESS,[kl]:s.LEQUAL,[Lh]:s.EQUAL,[Hl]:s.GEQUAL,[Dh]:s.GREATER,[Nh]:s.NOTEQUAL};function se(R,S){let B=S.magFilter,et=S.minFilter;if(S.type===mn&&S.format!==Un&&S.format!==Hn&&t.has("OES_texture_float_linear")===!1&&((B!==ge||et!==ge&&et!==Na)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ge,et=et!==ge&&et!==We&&S.mipmaps.length>0?Na:ge),s.texParameteri(R,s.TEXTURE_WRAP_S,kt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,kt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,kt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Me[B]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Me[et]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ge||S.minFilter!==Ll&&S.minFilter!==Fi||S.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function de(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),C(S));let et=S.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let rt=Q(S);if(rt!==R.__cacheKey){j[rt]===void 0&&(j[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[rt].usedTimes++;let ht=j[R.__cacheKey];ht!==void 0&&(j[R.__cacheKey].usedTimes--,ht.usedTimes===0&&G(S)),R.__cacheKey=rt,R.__webglTexture=j[rt].texture}return B}function Zt(R,S,B){return Math.floor(Math.floor(R/B)/S)}function Le(R,S,B,et){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,et,S.data);else{rt.sort((bt,P)=>bt.start-P.start);let ht=0;for(let bt=1;bt<rt.length;bt++){let P=rt[ht],Y=rt[bt],nt=P.start+P.count,st=Zt(Y.start,S.width,4),ft=Zt(P.start,S.width,4);Y.start<=nt+1&&st===ft&&Zt(Y.start+Y.count-1,S.width,4)===st?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++ht,rt[ht]=Y)}rt.length=ht+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let bt=0,P=rt.length;bt<P;bt++){let Y=rt[bt],nt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ft=nt%S.width,pt=Math.floor(nt/S.width),Dt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,pt,Dt,it,B,et,S.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function _e(R,S,B){let et=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=s.TEXTURE_3D);let j=de(R,S),rt=S.source;e.bindTexture(et,R.__webglTexture,s.TEXTURE0+B);let ht=n.get(rt);if(rt.version!==ht.__version||j===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=Jt.getPrimaries(Jt.workingColorSpace),Gt=S.colorSpace===si?null:Jt.getPrimaries(S.colorSpace),Rt=S.colorSpace===si||it===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let K=y(S.image,!1,i.maxTextureSize);K=Lt(S,K);let ot=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),P=_(S.internalFormat,ot,bt,S.normalized,S.colorSpace,S.isVideoTexture);se(et,S);let Y,nt=S.mipmaps,st=S.isVideoTexture!==!0,ft=ht.__version===void 0||j===!0,pt=rt.dataReady,Dt=b(S,K);if(S.isDepthTexture)P=x(S.format===Hn,S.type),ft&&(st?e.texStorage2D(s.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,ot,bt,null));else if(S.isDataTexture)if(nt.length>0){st&&ft&&e.texStorage2D(s.TEXTURE_2D,Dt,P,nt[0].width,nt[0].height);for(let it=0,Gt=nt.length;it<Gt;it++)Y=nt[it],st?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,bt,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,ot,bt,Y.data);S.generateMipmaps=!1}else st?(ft&&e.texStorage2D(s.TEXTURE_2D,Dt,P,K.width,K.height),pt&&Le(S,K,ot,bt)):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,ot,bt,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,P,nt[0].width,nt[0].height,K.depth);for(let it=0,Gt=nt.length;it<Gt;it++)if(Y=nt[it],S.format!==Cn)if(ot!==null)if(st){if(pt)if(S.layerUpdates.size>0){let Rt=Zl(Y.width,Y.height,S.format,S.type);for(let mt of S.layerUpdates){let Vt=Y.data.subarray(mt*Rt/Y.data.BYTES_PER_ELEMENT,(mt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,mt,Y.width,Y.height,1,ot,Vt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ot,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ot,bt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,K.depth,0,ot,bt,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(s.TEXTURE_2D,Dt,P,nt[0].width,nt[0].height);for(let it=0,Gt=nt.length;it<Gt;it++)Y=nt[it],S.format!==Cn?ot!==null?st?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,bt,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,ot,bt,Y.data)}else if(S.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,P,K.width,K.height,K.depth),pt)if(S.layerUpdates.size>0){let it=Zl(K.width,K.height,S.format,S.type);for(let Gt of S.layerUpdates){let Rt=K.data.subarray(Gt*it/K.data.BYTES_PER_ELEMENT,(Gt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Gt,K.width,K.height,1,ot,bt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ot,bt,K.data);else if(S.isData3DTexture)st?(ft&&e.texStorage3D(s.TEXTURE_3D,Dt,P,K.width,K.height,K.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)):e.texImage3D(s.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ot,bt,K.data);else if(S.isFramebufferTexture){if(ft)if(st)e.texStorage2D(s.TEXTURE_2D,Dt,P,K.width,K.height);else{let it=K.width,Gt=K.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,P,it,Gt,0,ot,bt,null),it>>=1,Gt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),d.add(S),it.onpaint=Vt=>{let be=Vt.changedElements;for(let yn of d)be.includes(yn.image)&&(yn.needsUpdate=!0)},it.requestPaint();return}let Gt;try{Gt=it.getElementImageDefaultSize(K)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;it.requestPaint();return}let Rt=Math.ceil(Gt.width),mt=Math.ceil(Gt.height);if(Rt===0||mt===0)return;(ft||R.__width!==Rt||R.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&ft){let it=Bt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Dt,P,it.width,it.height)}for(let it=0,Gt=nt.length;it<Gt;it++)Y=nt[it],st?pt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ot,bt,Y):e.texImage2D(s.TEXTURE_2D,it,P,ot,bt,Y);S.generateMipmaps=!1}else if(st){if(ft){let it=Bt(K);e.texStorage2D(s.TEXTURE_2D,Dt,P,it.width,it.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,bt,K)}else e.texImage2D(s.TEXTURE_2D,0,P,ot,bt,K);T(S)&&S.mipmapsAutoUpdate===!0&&M(et),ht.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function an(R,S,B){if(S.image.length!==6)return;let et=de(R,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);let rt=n.get(j);if(j.version!==rt.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ht=Jt.getPrimaries(Jt.workingColorSpace),Z=S.colorSpace===si?null:Jt.getPrimaries(S.colorSpace),K=S.colorSpace===si||ht===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!ot&&!bt?P[mt]=y(S.image[mt],!0,i.maxCubemapSize):P[mt]=bt?S.image[mt].image:S.image[mt],P[mt]=Lt(S,P[mt]);let Y=P[0],nt=r.convert(S.format,S.colorSpace),st=r.convert(S.type),ft=_(S.internalFormat,nt,st,S.normalized,S.colorSpace),pt=S.isVideoTexture!==!0,Dt=rt.__version===void 0||et===!0,it=j.dataReady,Gt=b(S,Y);se(s.TEXTURE_CUBE_MAP,S);let Rt;if(S.isDepthTexture){if(ft=x(S.format===Hn,S.type),Dt)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,Y.width,Y.height,0,nt,st,null)}else if(ot){pt&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,ft,Y.width,Y.height);for(let mt=0;mt<6;mt++){Rt=P[mt].mipmaps;for(let Vt=0;Vt<Rt.length;Vt++){let be=Rt[Vt];S.format!==Cn?nt!==null?pt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,be.width,be.height,nt,be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,ft,be.width,be.height,0,be.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,be.width,be.height,nt,st,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,ft,be.width,be.height,0,nt,st,be.data)}}}else{if(Rt=S.mipmaps,pt&&Dt){Rt.length>0&&Gt++;let mt=Bt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(bt){pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,nt,st,P[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,P[mt].width,P[mt].height,0,nt,st,P[mt].data);for(let Vt=0;Vt<Rt.length;Vt++){let yn=Rt[Vt].image[mt].image;pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,yn.width,yn.height,nt,st,yn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,ft,yn.width,yn.height,0,nt,st,yn.data)}}else{pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,nt,st,P[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,nt,st,P[mt]);for(let Vt=0;Vt<Rt.length;Vt++){let be=Rt[Vt];pt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,nt,st,be.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,ft,nt,st,be.image[mt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),rt.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function fe(R,S,B,et,j,rt){let ht=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),K=_(B.internalFormat,ht,Z,B.normalized,B.colorSpace),ot=n.get(S),bt=n.get(B);if(bt.__renderTarget=S,!ot.__hasExternalTextures){let P=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,K,P,Y,S.depth,0,ht,Z,null):e.texImage2D(j,rt,K,P,Y,0,ht,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ct(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,bt.__webglTexture,0,me(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,bt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _n(R,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let et=S.depthTexture,j=et&&et.isDepthTexture?et.type:null,rt=x(S.stencilBuffer,j),ht=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(S),rt,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(S),rt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,R)}else{let et=S.textures;for(let j=0;j<et.length;j++){let rt=et[j],ht=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),K=_(rt.internalFormat,ht,Z,rt.normalized,rt.colorSpace);ct(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(S),K,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(S),K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(R,S,B){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let rt=et?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),et?_t(S.depthTexture,0):xt(S.depthTexture,0);let ht=j.__webglTexture,Z=me(S),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ot=S.depthTexture.format===Hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Un)ct(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ht,0);else if(S.depthTexture.format===Hn)ct(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(R){let S=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=et}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)De(S.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?De(S.__webglFramebuffer[0],R,0):De(S.__webglFramebuffer,R,0);else if(B){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=s.createRenderbuffer(),_n(S.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),_n(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function on(R,S,B){let et=n.get(R);S!==void 0&&fe(et.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Je(R)}function ln(R){let S=R.texture,B=n.get(R),et=n.get(S);R.addEventListener("dispose",F),C(R);let j=R.textures,rt=R.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=S.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let K=0;K<S.mipmaps.length;K++)B.__webglFramebuffer[Z][K]=s.createFramebuffer()}else B.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)B.__webglFramebuffer[Z]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ht)for(let Z=0,K=j.length;Z<K;Z++){let ot=n.get(j[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];B.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ot=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),P=_(K.internalFormat,ot,bt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Y=me(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,P,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),_n(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),se(s.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)fe(B.__webglFramebuffer[Z][K],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else fe(B.__webglFramebuffer[Z],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,K=j.length;Z<K;Z++){let ot=j[Z],bt=n.get(ot),P=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),se(P,ot),fe(B.__webglFramebuffer,R,ot,s.COLOR_ATTACHMENT0+Z,P,0),T(ot)&&M(P)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),se(Z,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)fe(B.__webglFramebuffer[K],R,S,s.COLOR_ATTACHMENT0,Z,K);else fe(B.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,Z,0);T(S)?M(Z):S.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Je(R)}function U(R){let S=R.textures;for(let B=0,et=S.length;B<et;B++){let j=S[B];if(T(j)&&j.mipmapsAutoUpdate===!0){let rt=w(R),ht=n.get(j).__webglTexture;e.bindTexture(rt,ht),M(rt),e.unbindTexture()}}}let cn=[];function pe(R){if(R.samples>0){if(ct(R)===!1){let S=R.textures,B=R.width,et=R.height,j=s.COLOR_BUFFER_BIT,rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(R),Z=S.length>1;if(Z)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=n.get(S[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,j,s.NEAREST),c===!0&&(cn.length=0,cn.push(s.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=n.get(S[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function me(R){return Math.min(i.maxSamples,R.samples)}function ct(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Lt(R,S){let B=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ls&&B!==si&&(Jt.getTransfer(B)===ie?(et!==Cn||j!==Ze)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),S}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Yt,this.resetTextureUnits=J,this.getTextureUnits=at,this.setTextureUnits=Mt,this.setTexture2D=xt,this.setTexture2DArray=St,this.setTexture3D=It,this.setTextureCube=_t,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ct,this.dispose=k}function mg(s,t){function e(n,i=si){let r,a=Jt.getTransfer(i);if(n===Ze)return s.UNSIGNED_BYTE;if(n===Fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return s.BYTE;if(n===Nl)return s.SHORT;if(n===xs)return s.UNSIGNED_SHORT;if(n===Ua)return s.INT;if(n===An)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===Ol)return s.ALPHA;if(n===Bl)return s.RGB;if(n===Cn)return s.RGBA;if(n===Un)return s.DEPTH_COMPONENT;if(n===Hn)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===Ba)return s.RED_INTEGER;if(n===_i)return s.RG;if(n===za)return s.RG_INTEGER;if(n===ka)return s.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===$a||n===Ya||n===Za||n===or||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===lr||n===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:gg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Fn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",p=new rc,m={},y=e.getContextAttributes(),T=null,M=null,w=[],_=[],x=new zt,b=null,C=null,A=new ze;A.viewport=new le;let D=new ze;D.viewport=new le;let F=[A,D],I=new La,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xt=w[Q];return xt===void 0&&(xt=new os,w[Q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Q){let xt=w[Q];return xt===void 0&&(xt=new os,w[Q]=xt),xt.getGripSpace()},this.getHand=function(Q){let xt=w[Q];return xt===void 0&&(xt=new os,w[Q]=xt),xt.getHandSpace()};function X(Q){let xt=_.indexOf(Q.inputSource);if(xt===-1)return;let St=w[xt];St!==void 0&&(St.update(Q.inputSource,Q.frame,l||a),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",q);for(let Q=0;Q<w.length;Q++){let xt=_[Q];xt!==null&&(_[Q]=null,w[Q].disconnect(xt))}N=null,k=null,p.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(T),u=null,f=null,d=null,i=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Hn:Un,It=y.stencil?Oi:An);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(kt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new nn(f.textureWidth,f.textureHeight,{format:Cn,type:Ze,depthTexture:new ei(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new nn(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Q){for(let xt=0;xt<Q.removed.length;xt++){let St=Q.removed[xt],It=_.indexOf(St);It>=0&&(_[It]=null,w[It].disconnect(St))}for(let xt=0;xt<Q.added.length;xt++){let St=Q.added[xt],It=_.indexOf(St);if(It===-1){for(let kt=0;kt<w.length;kt++)if(kt>=_.length){_.push(St),It=kt;break}else if(_[kt]===null){_[kt]=St,It=kt;break}if(It===-1)break}let _t=w[It];_t&&_t.connect(St)}}function V(Q,xt){xt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let xt=Q.near,St=Q.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),I.near=D.near=A.near=xt,I.far=D.far=A.far=St,(N!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=Q.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let It=Q.parent,_t=I.cameras;V(I,It);for(let kt=0;kt<_t.length;kt++)V(_t[kt],It);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,I,It)};function J(Q,xt,St){St===null?Q.matrix.copy(xt.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xt.projectionMatrix),Q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=da*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let at=null;function Mt(Q,xt){if(h=xt.getViewerPose(l||a),g=xt,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let It=!1;St.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Pt=0;Pt<St.length;Pt++){let se=St[Pt],de=null;if(u!==null)de=u.getViewport(se);else{let Le=d.getViewSubImage(f,se);de=Le.viewport,Pt===0&&(t.setRenderTargetTextures(M,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(M))}let Zt=F[Pt];Zt===void 0&&(Zt=new ze,Zt.layers.enable(Pt),Zt.viewport=new le,F[Pt]=Zt),Zt.matrix.fromArray(se.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(se.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(de.x,de.y,de.width,de.height),Pt===0&&(I.matrix.copy(Zt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Zt)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Pt=d.getDepthInformation(St[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,i.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Pt=0;Pt<St.length;Pt++){let se=St[Pt].camera;if(se){let de=m[se];de||(de=new qs,m[se]=de);let Zt=d.getCameraImage(se);de.sourceTexture=Zt}}}}for(let St=0;St<w.length;St++){let It=_[St],_t=w[St];It!==null&&_t!==void 0&&_t.update(It,xt,l||a)}at&&at(Q,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Yt=new uu;Yt.setAnimationLoop(Mt),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}},_g=new ue,Mu=new Ot;Mu.set(-1,0,0,0,1,0,0,0,1);function yg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ql(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,M=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vg(s,t,e,n){let i={},r={};function a(y,T){let M=T.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,T){let M=i[y.id];M===void 0&&(g(y),M=c(y),i[y.id]=M,y.addEventListener("dispose",p));let w=T.program;n.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let T=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function l(y){let T=i[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let _=0,x=M.length;_<x;_++){let b=M[_];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],_,C,w);else h(b,_,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,T,M,w){if(f(y,T,M,w)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let A=x[C],D=v(A,!0);d(A,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function d(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function f(y,T,M,w){let _=y.value,x=T+"_"+M;if(Array.isArray(_)){w[x]===void 0&&(w[x]=[]);let b=w[x],C=!1;for(let A=0;A<_.length;A++)u(_[A],b,A)===!0&&(C=!0);return C}return u(_,w,x)}function u(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let w=T[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let T=y.uniforms,M=0,w=16;for(let x=0,b=T.length;x<b;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,D=C.length;A<D;A++){let F=C[A],I=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(T[x])||Array.isArray(F.value),k=M;for(let G=0,q=I.length;G<q;G++){let V=I[G],J=v(V,N),at=M%w,Mt=at%J.boundary,Yt=at+Mt;M+=Mt,Yt!==0&&w-Yt<J.storage&&(M+=w-Yt),G===0&&(k=M),M+=J.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let _=M%w;return _>0&&(M+=w-_),y.__size=M,y.__cache={},this}function v(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let T=y.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var Mg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function bg(){return Gn===null&&(Gn=new ga(Mg,16,16,_i,Rn),Gn.name="DFG_LUT",Gn.minFilter=We,Gn.magFilter=We,Gn.wrapS=Dn,Gn.wrapT=Dn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var To=class{constructor(t={}){let{canvas:e=Fh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ze}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=u,p=new Set([ka,za,Ba]),m=new Set([Ze,An,xs,Oi,Fa,Oa]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,F=null,I=null,N=null,k=null;this._outputColorSpace=Ve;let X=0,G=0,q=null,V=-1,J=null,at=new le,Mt=new le,Yt=null,Q=new Ht(0),xt=0,St=e.width,It=e.height,_t=1,kt=null,Me=null,Pt=new le(0,0,St,It),se=new le(0,0,St,It),de=!1,Zt=new ui,Le=new xa,_e=!1,an=!1,fe=new ue,_n=new O,De=new le,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function ln(){return q===null?_t:1}let U=n;function cn(E,L){return e.getContext(E,L)}let pe,me,ct,Ee,Lt,Bt,R,S,B,et,j,rt,ht,Z,K,ot,bt,P,Y,nt,st,ft,pt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){let L="webgl2";if(U=cn(L,E),U===null)throw cn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(E){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+E.message),E}function Dt(){pe=new Dm(U),pe.init(),st=new mg(U,pe),me=new bm(U,pe,t,st),ct=new fg(U,pe),me.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),I=U.createFramebuffer(),N=U.createFramebuffer(),k=U.createFramebuffer(),Ee=new Fm(U),Lt=new j0,Bt=new pg(U,pe,ct,Lt,me,st,Ee),R=new Lm(A),S=new Nd(U),ft=new vm(U,S),B=new Nm(U,S,Ee,ft),et=new Bm(U,B,S,ft,Ee),P=new Om(U,me,Bt),K=new Sm(Lt),j=new Q0(A,R,pe,me,ft,K),rt=new yg(A,Lt),ht=new eg,Z=new og(pe),bt=new ym(A,R,ct,et,g,c),ot=new dg(A,et,me),pt=new vg(U,Ee,me,ct),Y=new Mm(U,pe,Ee),nt=new Um(U,pe,Ee),Ee.programs=j.programs,A.capabilities=me,A.extensions=pe,A.properties=Lt,A.renderLists=ht,A.shadowMap=ot,A.state=ct,A.info=Ee}v!==Ze&&(C=new km(v,e.width,e.height,o,i,r));let it=new ac(A,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(St,It,!1))},this.getSize=function(E){return E.set(St,It)},this.setSize=function(E,L,W=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}St=E,It=L,e.width=Math.floor(E*_t),e.height=Math.floor(L*_t),W===!0&&(e.style.width=E+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(St*_t,It*_t).floor()},this.setDrawingBufferSize=function(E,L,W){St=E,It=L,_t=W,e.width=Math.floor(E*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(v===Ze){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,L,W,z){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,L,W,z),ct.viewport(at.copy(Pt).multiplyScalar(ln()).round())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,L,W,z){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,L,W,z),ct.scissor(Mt.copy(se).multiplyScalar(ln()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){ct.setScissorTest(de=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,W=!0){let z=0;if(E){let H=!1;if(q!==null){let ut=q.texture.format;H=p.has(ut)}if(H){let ut=q.texture.type,Et=m.has(ut),dt=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=dt.r,Ut=dt.g,Kt=dt.b;Et?(y[0]=Ct,y[1]=Ut,y[2]=Kt,y[3]=yt,U.clearBufferuiv(U.COLOR,0,y)):(T[0]=Ct,T[1]=Ut,T[2]=Kt,T[3]=yt,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}L&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),C!==null&&C.dispose(),bt.dispose(),ht.dispose(),Z.dispose(),Bt.dispose(),Lt.dispose(),R.dispose(),et.dispose(),B.dispose(),ft.dispose(),pt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",gc),it.removeEventListener("sessionend",xc),Mi.stop()};function Gt(E){E.preventDefault(),Wl("WebGLRenderer: Context Lost."),D=!0}function Rt(){Wl("WebGLRenderer: Context Restored."),D=!1;let E=Ee.autoReset,L=ot.enabled,W=ot.autoUpdate,z=ot.needsUpdate,H=ot.type;Dt(),Ee.autoReset=E,ot.enabled=L,ot.autoUpdate=W,ot.needsUpdate=z,ot.type=H}function mt(E){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){let L=E.target;L.removeEventListener("dispose",Vt),be(L)}function be(E){yn(E),Lt.remove(E)}function yn(E){let L=Lt.get(E).programs;L!==void 0&&(L.forEach(function(W){j.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,W,z,H,ut){L===null&&(L=Je);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=Hu(E,L,W,z,H);ct.setMaterial(z,Et);let yt=W.index,Ct=1;if(z.wireframe===!0){if(yt=B.getWireframeAttribute(W),yt===void 0)return;Ct=2}let Ut=W.drawRange,Kt=W.attributes.position,At=Ut.start*Ct,$t=(Ut.start+Ut.count)*Ct;ut!==null&&(At=Math.max(At,ut.start*Ct),$t=Math.min($t,(ut.start+ut.count)*Ct)),yt!==null?(At=Math.max(At,0),$t=Math.min($t,yt.count)):Kt!=null&&(At=Math.max(At,0),$t=Math.min($t,Kt.count));let ye=$t-At;if(ye<0||ye===1/0)return;ft.setup(H,z,dt,W,yt);let oe,ae=Y;if(yt!==null&&(oe=S.get(yt),ae=nt,ae.setIndex(oe)),H.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*ln()),ae.setMode(U.LINES)):ae.setMode(U.TRIANGLES);else if(H.isLine){let Ue=z.linewidth;Ue===void 0&&(Ue=1),ct.setLineWidth(Ue*ln()),H.isLineSegments?ae.setMode(U.LINES):H.isLineLoop?ae.setMode(U.LINE_LOOP):ae.setMode(U.LINE_STRIP)}else H.isPoints?ae.setMode(U.POINTS):H.isSprite&&ae.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ue=H._multiDrawStarts,Tt=H._multiDrawCounts,Ge=H._multiDrawCount,ne=yt?S.get(yt).bytesPerElement:1,bi=Lt.get(z).currentProgram.getUniforms();for(let Fe=0;Fe<Ge;Fe++)bi.setValue(U,"_gl_DrawID",Fe),ae.render(Ue[Fe]/ne,Tt[Fe])}else if(H.isInstancedMesh)ae.renderInstances(At,ye,H.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,Ue);ae.renderInstances(At,ye,Tt)}else ae.render(At,ye)};function mc(E,L,W,z){F!==null&&E.isNodeMaterial&&F.setObject(z,E),_e===!0&&K.setState(E,W,!1),E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Ts(E,L,z),E.side=gi,E.needsUpdate=!0,Ts(E,L,z),E.side=ke):Ts(E,L,z)}this.compile=function(E,L,W=null){W===null&&(W=E),F!==null&&F.renderStart(E,L,W),_=Z.get(W),_.init(L),b.push(_),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),an=this.localClippingEnabled,_e=K.init(this.clippingPlanes,an),_e===!0&&K.setGlobalState(this.clippingPlanes,L),F!==null&&ot.render(_.state.shadowsArray,W,L);let z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ut=H.material;if(ut)if(Array.isArray(ut))for(let Et=0;Et<ut.length;Et++){let dt=ut[Et];mc(dt,W,L,H),z.add(dt)}else mc(ut,W,L,H),z.add(ut)}),_=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(E,L,W=null){let z=this.compile(E,L,W);return new Promise(H=>{function ut(){if(z.forEach(function(Et){let yt=Lt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Et)}),z.size===0){H(E);return}setTimeout(ut,10)}pe.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Do=null;function zu(E){Do&&Do(E)}function gc(){Mi.stop()}function xc(){Mi.start()}let Mi=new uu;Mi.setAnimationLoop(zu),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(E){Do=E,it.setAnimationLoop(E),E===null?Mi.stop():Mi.start()},it.addEventListener("sessionstart",gc),it.addEventListener("sessionend",xc),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,L);let W=it.enabled===!0&&it.isPresenting===!0,z=C!==null&&(q===null||W)&&C.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,L,q),_=Z.get(E,b.length),_.init(L),_.state.textureUnits=Bt.getTextureUnits(),b.push(_),fe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Le.setFromArrayCamera(L):Zt.setFromProjectionMatrix(fe,dn,L.reversedDepth),an=this.localClippingEnabled,_e=K.init(this.clippingPlanes,an),w=ht.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=A.xr.getDepthSensingMesh();Et!==null&&No(Et,L,-1/0,A.sortObjects)}No(E,L,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(_.state.lightsArray),A.sortObjects===!0&&w.sort(kt,Me),on=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,on&&bt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&K.beginShadows();let H=_.state.shadowsArray;if(ot.render(H,E,L),_e===!0&&K.endShadows(),(z&&C.hasRenderPass())===!1){let Et=w.opaque,dt=w.transmissive;if(_.setupLights(),L.isArrayCamera){let yt=L.cameras;if(dt.length>0)for(let Ct=0,Ut=yt.length;Ct<Ut;Ct++){let Kt=yt[Ct];yc(Et,dt,E,Kt)}on&&bt.render(E);for(let Ct=0,Ut=yt.length;Ct<Ut;Ct++){let Kt=yt[Ct];_c(w,E,Kt,Kt.viewport)}}else dt.length>0&&yc(Et,dt,E,L),on&&bt.render(E),_c(w,E,L)}q!==null&&G===0&&(Bt.updateMultisampleRenderTarget(q),Bt.updateRenderTargetMipmap(q)),z&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,L),ft.resetDefaultState(),V=-1,J=null,b.pop(),b.length>0?(_=b[b.length-1],Bt.setTextureUnits(_.state.textureUnits),_e===!0&&K.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function No(E,L,W,z){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Et=L.isArrayCamera?Le:Zt;if(!E.frustumCulled||E.intersectsFrustum(Et)){z&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let dt=et.update(E),yt=E.material;yt.visible&&w.push(E,dt,yt,W,De.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=L.isArrayCamera?Le:Zt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let dt=et.update(E),yt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),De.copy(dt.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(yt)){let Ct=dt.groups;for(let Ut=0,Kt=Ct.length;Ut<Kt;Ut++){let At=Ct[Ut],$t=yt[At.materialIndex];$t&&$t.visible&&w.push(E,dt,$t,W,De.z,At,L)}}else yt.visible&&w.push(E,dt,yt,W,De.z,null,L)}}}let ut=E.children;for(let Et=0,dt=ut.length;Et<dt;Et++)No(ut[Et],L,W,z)}function _c(E,L,W,z){let{opaque:H,transmissive:ut,transparent:Et}=E;_.setupLightsView(W),_e===!0&&K.setGlobalState(A.clippingPlanes,W),z&&ct.viewport(at.copy(z)),H.length>0&&Mr(H,L,W),ut.length>0&&Mr(ut,L,W),Et.length>0&&Mr(Et,L,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function yc(E,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[z.id]===void 0){let At=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[z.id]=new nn(1,1,{generateMipmaps:!0,type:At?Rn:Ze,minFilter:Fi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ut=_.state.transmissionRenderTarget[z.id],Et=z.viewport||at;ut.setSize(Et.z*A.transmissionResolutionScale,Et.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),yt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor(Q),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),on&&bt.render(W);let Ut=A.toneMapping;A.toneMapping=kn;let Kt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),_.setupLightsView(z),_e===!0&&K.setGlobalState(A.clippingPlanes,z),Mr(E,W,z),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),pe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let $t=0,ye=L.length;$t<ye;$t++){let oe=L[$t],{object:ae,geometry:Ue,material:Tt,group:Ge}=oe;if(Tt.side===ke&&ae.layers.test(z.layers)){let ne=Tt.side;Tt.side=$e,Tt.needsUpdate=!0,vc(ae,W,z,Ue,Tt,Ge),Tt.side=ne,Tt.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}A.setRenderTarget(dt,yt,Ct),A.setClearColor(Q,xt),Kt!==void 0&&(z.viewport=Kt),A.toneMapping=Ut}function Mr(E,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ut=E.length;H<ut;H++){let Et=E[H],{object:dt,geometry:yt,group:Ct}=Et,Ut=Et.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),dt.layers.test(W.layers)&&vc(dt,L,W,yt,Ut,Ct)}}function vc(E,L,W,z,H,ut){F!==null&&H.isNodeMaterial&&F.setObject(E,H),E.onBeforeRender(A,L,W,z,H,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(A,L,W,z,E,ut),H.transparent===!0&&H.side===ke&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,A.renderBufferDirect(W,L,z,H,E,ut),H.side=gi,H.needsUpdate=!0,A.renderBufferDirect(W,L,z,H,E,ut),H.side=ke):A.renderBufferDirect(W,L,z,H,E,ut),E.onAfterRender(A,L,W,z,H,ut)}function Mc(E){let L=0;for(let W of E)W.texture!==null&&L++;return L}function Ts(E,L,W){L.isScene!==!0&&(L=Je);let z=Lt.get(E),H=_.state.lights,ut=_.state.shadowsArray,Et=H.state.version,dt=j.getParameters(E,H.state,ut,L,W,_.state.lightProbeGridArray),yt=j.getProgramCacheKey(dt),Ct=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Vt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Kt=Ct.get(yt);if(Kt!==void 0){if(z.currentProgram===Kt&&z.lightsStateVersion===Et)return Sc(E,dt),Kt}else dt.uniforms=j.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,W,dt),E.onBeforeCompile(dt,A),Kt=j.acquireProgram(dt,yt),Ct.set(yt,Kt),z.uniforms=dt.uniforms;let At=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=K.uniform),Sc(E,dt),z.needsLights=Vu(E),z.lightsStateVersion=Et,z.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Mc(_.state.lightProbeGridArray),z.currentProgram=Kt,z.uniformsList=null,Kt}function ku(E,L,W,z,H){let ut=Lt.get(E),Et=ut.currentProgram.id+","+z+","+H,dt=ut.programVariants.get(Et);return dt===void 0?(dt=Ts(E,L,W),ut.programVariants.set(Et,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=z,ut.toneMapping=H),dt}function bc(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=_s.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function Sc(E,L){let W=Lt.get(E);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Hu(E,L,W,z,H){L.isScene!==!0&&(L=Je),Bt.resetTextureUnits();let ut=L.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,dt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Jt.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=R.get(z.envMap||Et,yt),Ut=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,ye=!!W.morphAttributes.color,oe=kn;z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(oe=A.toneMapping);let ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ue=ae!==void 0?ae.length:0,Tt=Lt.get(z),Ge=_.state.lights;if(_e===!0&&(an===!0||E!==J)){let ce=E===J&&z.id===V;K.setState(z,E,ce)}let ne=!1,bi=!1;z.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ge.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||z.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Kt||Tt.morphTargets!==At||Tt.morphNormals!==$t||Tt.morphColors!==ye||Tt.morphTargetsCount!==Ue||Tt.numLightProbeGrids!==Mc(_.state.lightProbeGridArray)?ne=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==oe)&&(bi=!0):(ne=!0,Tt.__version=z.version);let Fe=Tt.currentProgram;(ne===!0||bi===!0)&&(Fe=bi===!0?ku(z,L,H,dt,oe):Ts(z,L,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Fe,Tt));let br=!1,ri=!1,Si=!1,te=Fe.getUniforms(),Re=Tt.uniforms;if(ct.useProgram(Fe.program)&&(br=!0,ri=!0,Si=!0),z.id!==V&&(V=z.id,ri=!0),br||J!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),te.setValue(U,"projectionMatrix",E.projectionMatrix),te.setValue(U,"viewMatrix",E.matrixWorldInverse);let Te=te.map.cameraPosition;Te!==void 0&&Te.setValue(U,_n.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&te.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&te.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,ri=!0,Si=!0)}if(Tt.needsLights&&(Ge.state.sunShadowMap.length>0&&te.setValue(U,"sunShadowMap",Ge.state.sunShadowMap,Bt),Ge.state.directionalShadowMap.length>0&&te.setValue(U,"directionalShadowMap",Ge.state.directionalShadowMap,Bt),Ge.state.spotShadowMap.length>0&&te.setValue(U,"spotShadowMap",Ge.state.spotShadowMap,Bt),Ge.state.pointShadowMap.length>0&&te.setValue(U,"pointShadowMap",Ge.state.pointShadowMap,Bt)),H.isSkinnedMesh){te.setOptional(U,H,"bindMatrix"),te.setOptional(U,H,"bindMatrixInverse");let ce=H.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),te.setValue(U,"boneTexture",ce.boneTexture,Bt))}H.isBatchedMesh&&(te.setOptional(U,H,"batchingTexture"),te.setValue(U,"batchingTexture",H._matricesTexture,Bt),te.setOptional(U,H,"batchingIdTexture"),te.setValue(U,"batchingIdTexture",H._indirectTexture,Bt),te.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&te.setValue(U,"batchingColorTexture",H._colorsTexture,Bt));let vn=W.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&P.update(H,W,Fe),(ri||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,te.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Re.envMapIntensity.value=L.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=bg()),ri){if(te.setValue(U,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&Gu(Re,Si),ut&&z.fog===!0&&rt.refreshFogUniforms(Re,ut),rt.refreshMaterialUniforms(Re,z,_t,It,_.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ce=M,Te=0;for(let In of _.state.lightProbeGridArray)In.texture!==null&&(ce.textures[Te]=In.texture,ce.min[Te]=In.boundingBox.min,ce.max[Te]=In.boundingBox.max,ce.resolution[Te]=In.resolution,ce.intensity[Te]=In.intensity,Te++);for(let In in ce)ce[In].length=Te;Re.probesSH.value=ce.textures,Re.probesMin.value=ce.min,Re.probesMax.value=ce.max,Re.probesResolution.value=ce.resolution,Re.probesIntensity.value=ce.intensity}_s.upload(U,bc(Tt),Re,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_s.upload(U,bc(Tt),Re,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&te.setValue(U,"center",H.center),te.setValue(U,"modelViewMatrix",H.modelViewMatrix),te.setValue(U,"normalMatrix",H.normalMatrix),te.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ce=z.uniformsGroups;for(let Te=0,In=ce.length;Te<In;Te++){let Tc=ce[Te];pt.update(Tc,Fe),pt.bind(Tc,Fe)}}return Fe}function Gu(E,L){E.ambientLightColor.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function Vu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,L,W){let z=Lt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=L,Lt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let W=Lt.get(E);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,W=0){q=E,X=L,G=W;let z=null,H=!1,ut=!1;if(E){let dt=Lt.get(E);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),at.copy(E.viewport),Mt.copy(E.scissor),Yt=E.scissorTest,ct.viewport(at),ct.scissor(Mt),ct.setScissorTest(Yt),V=-1;return}else if(dt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(dt.__hasExternalTextures)Bt.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(dt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}let yt=E.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let Ct=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?z=Ct[L][W]:z=Ct[L],H=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?z=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,at.copy(E.viewport),Mt.copy(E.scissor),Yt=E.scissorTest}else at.copy(Pt).multiplyScalar(_t).round(),Mt.copy(se).multiplyScalar(_t).round(),Yt=de;if(W!==0&&(z=I),ct.bindFramebuffer(U.FRAMEBUFFER,z)&&ct.drawBuffers(E,z),ct.viewport(at),ct.scissor(Mt),ct.setScissorTest(Yt),H){let dt=Lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,W)}else if(ut){let dt=L;for(let yt=0;yt<E.textures.length;yt++){let Ct=Lt.get(E.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,W,dt)}}else if(E!==null&&W!==0){let dt=Lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,W)}V=-1};function Ec(E){let L=Lt.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=me.textureFormatReadable(E.format),L.__typeReadable=me.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,W,z,H,ut,Et,dt=0){if(!(E&&E.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,yt);try{let Ut=E.textures[dt],Kt=Ut.format,At=Ut.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let $t=Ec(Ut);if($t.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-z&&W>=0&&W<=E.height-H&&U.readPixels(L,W,z,H,st.convert(Kt),st.convert(At),ut)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,L,W,z,H,ut,Et,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=E.width-z&&W>=0&&W<=E.height-H){let Ct=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,yt);let Ut=E.textures[dt],Kt=Ut.format,At=Ut.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let $t=Ec(Ut);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(L,W,z,H,st.convert(Kt),st.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let oe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bh(U,oe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ye),U.deleteSync(oe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(E.image.width*z),ut=Math.floor(E.image.height*z),Et=L!==null?L.x:0,dt=L!==null?L.y:0;Bt.setTexture2D(E,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Et,dt,H,ut),ct.unbindTexture()},this.copyTextureToTexture=function(E,L,W=null,z=null,H=0,ut=0){let Et,dt,yt,Ct,Ut,Kt,At,$t,ye,oe=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(W!==null)Et=W.max.x-W.min.x,dt=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ut=W.min.y,Kt=W.isBox3?W.min.z:0;else{let te=Math.pow(2,-H);Et=Math.floor(E.width*te),dt=Math.floor(E.height*te),E.isDataArrayTexture?yt=oe.depth:E.isData3DTexture?yt=Math.floor(oe.depth*te):yt=1,Ct=0,Ut=0,Kt=0}z!==null?(At=z.x,$t=z.y,ye=z.z):(At=0,$t=0,ye=0);let ae=st.convert(L.format),Ue=st.convert(L.type),Tt;L.isData3DTexture?(Bt.setTexture3D(L,0),Tt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Bt.setTexture2DArray(L,0),Tt=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(L,0),Tt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Ge=ct.getParameter(U.UNPACK_ROW_LENGTH),ne=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),bi=ct.getParameter(U.UNPACK_SKIP_PIXELS),Fe=ct.getParameter(U.UNPACK_SKIP_ROWS),br=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,oe.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let ri=E.isDataArrayTexture||E.isData3DTexture,Si=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let te=Lt.get(E),Re=Lt.get(L),vn=Lt.get(te.__renderTarget),ce=Lt.get(Re.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<yt;Te++)ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,H,Kt+Te),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,ut,ye+Te)),U.blitFramebuffer(Ct,Ut,Ct+Et,Ut+dt,At,$t,At+Et,$t+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Lt.has(E)){let te=Lt.get(E),Re=Lt.get(L);ct.bindFramebuffer(U.READ_FRAMEBUFFER,N),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let vn=0;vn<yt;vn++)ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,te.__webglTexture,H,Kt+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,te.__webglTexture,H),Si?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.__webglTexture,ut,ye+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,ut),H!==0?U.blitFramebuffer(Ct,Ut,Ct+Et,Ut+dt,At,$t,At+Et,$t+dt,U.COLOR_BUFFER_BIT,U.NEAREST):Si?U.copyTexSubImage3D(Tt,ut,At,$t,ye+vn,Ct,Ut,Et,dt):U.copyTexSubImage2D(Tt,ut,At,$t,Ct,Ut,Et,dt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Si?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Tt,ut,At,$t,ye,Et,dt,yt,ae,Ue,oe.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ut,At,$t,ye,oe.width,oe.height,yt,ae,oe.data):U.texSubImage3D(Tt,ut,At,$t,ye,Et,dt,yt,ae,Ue,oe):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,At,$t,Et,dt,ae,Ue,oe.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,At,$t,oe.width,oe.height,ae,oe.data):U.texSubImage2D(U.TEXTURE_2D,ut,At,$t,Et,dt,ae,Ue,oe);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ge),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ne),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,bi),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,br),ut===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){X=0,G=0,q=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var gn=new Map;function Ms(s,t,e,n=1,i=1){let r=document.createElement("canvas");r.width=s,r.height=t;let a=r.getContext("2d");e(a,s,t);let o=new Ws(r);return o.colorSpace=Ve,o.wrapS=Pi,o.wrapT=Pi,o.repeat.set(n,i),o.anisotropy=4,o}function oc(s){return"#"+s.toString(16).padStart(6,"0")}function Su(s=10,t=8){let e=`wood:${s}:${t}`,n=gn.get(e);if(n)return n;let i=Ms(256,256,(r,a,o)=>{r.fillStyle="#8d6241",r.fillRect(0,0,a,o);let c=8,l=o/c,h=["#9b6d49","#875c3c","#a3754f","#7d5436","#946744"];for(let d=0;d<c;d++){let f=d*l,u=d%2*(a*.42);for(let g=-1;g<3;g++){let v=g*(a*.5)+u;r.fillStyle=h[(d*3+g+4)%h.length],r.fillRect(v,f,a*.5,l),r.strokeStyle="rgba(54, 31, 14, 0.16)",r.lineWidth=1;for(let p=0;p<3;p++)r.beginPath(),r.moveTo(v+2,f+6+p*9),r.lineTo(v+a*.5-2,f+7+p*9),r.stroke();r.strokeStyle="rgba(42, 24, 12, 0.42)",r.lineWidth=1.5,r.strokeRect(v+.5,f+.5,a*.5-1,l-1)}}},s,t);return gn.set(e,i),i}function Eu(s=12,t=9){let e=`office:${s}:${t}`,n=gn.get(e);if(n)return n;let i=Ms(256,256,(r,a,o)=>{r.fillStyle="#e7ecf3",r.fillRect(0,0,a,o);let c=64;for(let l=0;l<o;l+=c)for(let h=0;h<a;h+=c){let d=(h/c+l/c|0)%2===0;r.fillStyle=d?"#edf1f7":"#e1e7f0",r.fillRect(h,l,c,c),r.fillStyle="rgba(100,116,139,0.12)";for(let f=0;f<6;f++){let u=h+(f*19+h)%(c-6)+3,g=l+(f*29+l)%(c-6)+3;r.fillRect(u,g,2,2)}r.strokeStyle="rgba(148,163,184,0.28)",r.lineWidth=1,r.strokeRect(h+.5,l+.5,c-1,c-1)}},s,t);return gn.set(e,i),i}function lc(s=9,t=7){let e=`asphalt:${s}:${t}`,n=gn.get(e);if(n)return n;let i=Ms(256,256,(r,a,o)=>{r.fillStyle="#333d4b",r.fillRect(0,0,a,o);let c=1337,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);for(let h=0;h<1600;h++){let d=l()*a,f=l()*o,u=l()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.14)";r.fillStyle=u,r.fillRect(d,f,2,2)}},s,t);return gn.set(e,i),i}function Tu(s,t){let e=`rug:${s}:${t?1:0}`,n=gn.get(e);if(n)return n;let i=oc(s),r=Ms(256,256,(a,o,c)=>{a.fillStyle=i,a.fillRect(0,0,o,c),a.fillStyle="rgba(255,255,255,0.05)";for(let l=0;l<o;l+=8)a.fillRect(l,0,2,c),a.fillRect(0,l,o,2);if(t){a.strokeStyle="rgba(253, 224, 71, 0.55)",a.lineWidth=6,a.strokeRect(12,12,o-24,c-24),a.strokeStyle="rgba(255, 255, 255, 0.25)",a.lineWidth=2,a.strokeRect(22,22,o-44,c-44),a.fillStyle="rgba(253, 224, 71, 0.45)";for(let[l,h]of[[28,28],[o-28,28],[28,c-28],[o-28,c-28]])a.beginPath(),a.moveTo(l,h-8),a.lineTo(l+8,h),a.lineTo(l,h+8),a.lineTo(l-8,h),a.closePath(),a.fill()}else a.strokeStyle="rgba(15, 23, 42, 0.12)",a.lineWidth=4,a.strokeRect(6,6,o-12,c-12)},1,1);return gn.set(e,r),r}function wu(s,t,e){let n=`wall:${s}:${t}:${e?1:0}`,i=gn.get(n);if(i)return i;let r=Ms(256,256,(a,o,c)=>{a.fillStyle=oc(s),a.fillRect(0,0,o,c),a.fillStyle=e?"rgba(180, 120, 70, 0.08)":"rgba(15, 23, 42, 0.035)";for(let h=0;h<o;h+=24)a.fillRect(h,0,10,c);let l=Math.round(c*.64);a.fillStyle=e?"#734a2e":"#d8e0ea",a.fillRect(0,l,o,c-l),a.fillStyle=e?"#9c6b44":oc(t),a.fillRect(0,l-6,o,8),a.strokeStyle=e?"rgba(42, 22, 10, 0.35)":"rgba(71, 85, 105, 0.22)",a.lineWidth=3;for(let h=16;h<o;h+=64)a.strokeRect(h,l+14,44,c-l-28);a.fillStyle=e?"#4a2c18":"#94a3b8",a.fillRect(0,c-12,o,12)},1,1);return gn.set(n,r),r}function Au(){let s="brick",t=gn.get(s);if(t)return t;let e=Ms(256,256,(n,i,r)=>{n.fillStyle="#c9bfb3",n.fillRect(0,0,i,r);let a=8,o=4,c=r/a,l=i/o,h=["#963b2c","#823124","#a84433","#7a2f24","#9e4131"];for(let d=0;d<a;d++){let f=d%2*(l/2);for(let u=-1;u<=o;u++)n.fillStyle=h[(d*5+u+6)%h.length],n.fillRect(u*l+f+2,d*c+2,l-4,c-4)}},2,2);return gn.set(s,e),e}var Ru=[{torso:2900567,accent:14870768,pants:1976635,hair:2759959,skin:16241325,style:0,glasses:!1},{torso:3042136,accent:16638023,pants:2306109,hair:5059361,skin:15910556,style:1,glasses:!0},{torso:9383231,accent:16317180,pants:2369588,hair:1775382,skin:16373944,style:2,glasses:!1},{torso:4674938,accent:16486972,pants:2436155,hair:7030571,skin:15647126,style:3,glasses:!0},{torso:10251844,accent:16707722,pants:2895416,hair:2300695,skin:16175271,style:4,glasses:!1},{torso:3498621,accent:16020150,pants:2042167,hair:4008221,skin:15845279,style:1,glasses:!1},{torso:6046579,accent:6809849,pants:2238264,hair:2038040,skin:16109488,style:2,glasses:!0},{torso:4156999,accent:15680580,pants:2502458,hair:5782566,skin:15778970,style:0,glasses:!1}],Ro=class{constructor(t,e){this.canvas=t;this.hudCanvas=e,this.hud=e.getContext("2d"),this.renderer=new To({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Da,this.renderer.toneMapping=tr,this.renderer.toneMappingExposure=1.12,this.scene=new Os,this.camera=new ze(58,16/9,.15,120),this.scene.add(this.mapGroup),this.scene.add(this.lootGroup),this.scene.add(this.actorGroup),this.scene.add(this.fxGroup),this.muzzleLight=new mi(16758861,0,10),this.fxGroup.add(this.muzzleLight),this.resize(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(t)}canvas;renderer;scene;camera;mapGroup=new jt;actorGroup=new jt;lootGroup=new jt;fxGroup=new jt;hudCanvas;hud;currentMapKey="";mapData=null;isTVMode=!1;rigs=new Map;lootMeshes=new Map;fireLight=null;flames=[];treeLights=[];blinkLeds=[];snowPoints=null;hotBeam=null;tvSpotCone=null;directorFocus=null;tvCamPos=new O(0,18,12);tvCamLook=new O(0,0,0);tvCamInit=!1;particles=[];tracers=[];floatTexts=[];muzzleLight;muzzleLightLife=0;shakeMag=0;hitmarkerUntil=0;hitmarkerKind="kill";processedFxEventId=0;geoHead=new Pe(.245,16,14);geoTorso=new hs(.23,.36,6,14);geoLimb=new hs(.078,.28,4,10);geoShoe=new vt(.14,.08,.22);geoHand=new Pe(.068,8,8);geoEye=new Pe(.032,8,8);geoEyeGlint=new Pe(.012,6,6);geoBlush=new Pe(.036,8,6);geoShadow=new $s(.38,18);geoPenaltyRing=new Di(.42,.56,24);geoParticle=new vt(.11,.11,.11);geoDust=new Pe(.12,6,6);matEye=new lt({color:1119002,roughness:.25});matWhite=new re({color:16777215});matBlush=new lt({color:16747937,roughness:.9,transparent:!0,opacity:.52});matShoe=new lt({color:1974312,roughness:.7});matBelt=new lt({color:2497815,roughness:.65});matBuckle=new lt({color:16498468,metalness:.7,roughness:.25});matGlasses=new lt({color:1976635,metalness:.5,roughness:.3});matShadow=new re({color:461330,transparent:!0,opacity:.34,depthWrite:!1});matGun=new lt({color:1975598,metalness:.72,roughness:.28});matGunGrip=new lt({color:6044193,roughness:.75});matKnife=new lt({color:14870768,metalness:.88,roughness:.18});tmpVec=new O;resizeObs;triggerShake(t){this.shakeMag=Math.max(this.shakeMag,t)}triggerHitmarker(t){this.hitmarkerKind=t,this.hitmarkerUntil=performance.now()+420}resize(){let t=Math.max(2,this.canvas.clientWidth),e=Math.max(2,this.canvas.clientHeight),n=Math.min(window.devicePixelRatio||1,1.75);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let i=Math.min(window.devicePixelRatio||1,2);this.hudCanvas.width=Math.round(t*i),this.hudCanvas.height=Math.round(e*i),this.hud.setTransform(i,0,0,i,0,0)}spawnParticles(t,e,n,i,r,a=3.2,o=!1){for(let c=0;c<i&&!(this.particles.length>140);c++){let l=new re({color:r,transparent:!0,opacity:o?.55:.95}),h=new $(o?this.geoDust:this.geoParticle,l);h.position.set(t,e,n),this.fxGroup.add(h);let d=Math.random()*Math.PI*2,f=(.35+Math.random()*.85)*a;this.particles.push({mesh:h,vx:Math.cos(d)*f,vy:o?.4+Math.random()*.5:1.6+Math.random()*3.1,vz:Math.sin(d)*f,life:0,maxLife:o?.45+Math.random()*.2:.45+Math.random()*.4,gravity:o?.3:8.5,scale0:o?.65+Math.random()*.5:.7+Math.random()*.65,spin:(Math.random()-.5)*10})}}spawnTracer(t,e,n,i,r){let a=n-t,o=i-e,c=Math.max(.2,Math.hypot(a,o)),l=new xe(.032,.032,c,6);l.rotateX(Math.PI/2);let h=new re({color:r,transparent:!0,opacity:.95}),d=new $(l,h);d.position.set((t+n)/2,1.08,(e+i)/2),d.rotation.y=Math.atan2(a,o),this.fxGroup.add(d),this.tracers.push({mesh:d,life:0,maxLife:.26}),this.muzzleLight.position.set(t,1.35,e),this.muzzleLight.intensity=6.5,this.muzzleLightLife=.14}spawnFloat(t,e,n,i,r,a=1400){this.floatTexts.push({x:t,y:e,z:n,text:i,color:r,born:performance.now(),dur:a}),this.floatTexts.length>24&&this.floatTexts.shift()}ingestEvents(t,e){if(t){for(let n of t)if(!(n.id<=this.processedFxEventId))if(this.processedFxEventId=n.id,n.type==="steal"){let i=n.hot?16638023:n.points&&n.points>=3?16498468:4906624;this.spawnParticles(n.x,.95,n.z,n.hot?18:10,i,n.hot?3.8:2.5),e?(this.spawnFloat(n.x,1.85,n.z,n.hot?`\u{1F525} +${n.points}!`:`+${n.points}`,n.hot?"#fde047":"#86efac",1500),n.hot&&(this.directorFocus={x:n.x,z:n.z,until:performance.now()+2100,color:16638023})):this.spawnFloat(n.x,1.25,n.z,n.hot?`\u{1F525} +${n.points}`:`+${n.points}`,n.hot?"#fde047":"#86efac",1100)}else if(n.type==="shoot")n.tx!==void 0&&n.tz!==void 0&&(this.spawnTracer(n.x,n.z,n.tx,n.tz,16638023),this.spawnParticles(n.x,1.15,n.z,7,16755021,2.2));else if(n.type==="kill"){let i=n.tx??n.x,r=n.tz??n.z;n.weapon!=="stab"&&n.tx!==void 0&&n.tz!==void 0&&this.spawnTracer(n.x,n.z,i,r,16731501),this.spawnParticles(i,1.05,r,22,16731501,4.4),this.spawnParticles(i,1.05,r,10,16638023,3.2),e&&(this.spawnFloat(i,2.1,r,`\u{1F480} ${n.targetName||"\u6DD8\u6C70"}!`,"#ff6b8b",2200),this.directorFocus={x:i,z:r,until:performance.now()+2600,color:16731501},this.triggerShake(.28))}else if(n.type==="npc_kill"){let i=n.tx??n.x,r=n.tz??n.z;n.weapon!=="stab"&&n.tx!==void 0&&n.tz!==void 0&&this.spawnTracer(n.x,n.z,i,r,16486972),this.spawnParticles(i,1,r,14,16347926,3.2),e&&(this.spawnFloat(n.x,2.25,n.z,`\u274C \u8AA4\u6BBA -${n.points??0}\u5206`,"#ff5470",2200),this.directorFocus={x:n.x,z:n.z,until:performance.now()+2200,color:16733296},this.triggerShake(.18))}else n.type==="stab"?this.spawnParticles(n.x,1.05,n.z,6,14870768,2):n.type==="elim"?(this.spawnParticles(n.x,1.1,n.z,26,16731501,4.6),this.spawnParticles(n.x,1.4,n.z,12,16638023,3.4),e&&(this.spawnFloat(n.x,2.2,n.z,"\u23F0 \u6700\u4F4E\u5206\u51FA\u5C40\uFF01","#ff5470",2800),this.directorFocus={x:n.x,z:n.z,until:performance.now()+2900,color:16731501},this.triggerShake(.32))):n.type==="whistle"&&this.spawnFloat(n.x,2.15,n.z,"\u266A \u266B","#fde047",1300)}}updateParticles(t){this.muzzleLightLife>0&&(this.muzzleLightLife-=t,this.muzzleLightLife<=0?this.muzzleLight.intensity=0:this.muzzleLight.intensity=6.5*(this.muzzleLightLife/.14));for(let e=this.particles.length-1;e>=0;e--){let n=this.particles[e];if(n.life+=t,n.life>=n.maxLife){this.fxGroup.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}let i=n.life/n.maxLife;n.vy-=n.gravity*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y=Math.max(.05,n.mesh.position.y+n.vy*t),n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.spin*t,n.mesh.rotation.y+=n.spin*t,n.mesh.scale.setScalar(n.scale0*(1-i*.75)),n.mesh.material.opacity=(1-i)*.9}for(let e=this.tracers.length-1;e>=0;e--){let n=this.tracers[e];if(n.life+=t,n.life>=n.maxLife){this.fxGroup.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(e,1);continue}let i=n.life/n.maxLife;n.mesh.material.opacity=1-i,n.mesh.scale.set(1-i*.5,1-i*.5,1)}}loadMap(t,e){let n=`${t.id}:${t.size}:${e?"tv":"p"}`;if(this.currentMapKey===n)return;this.currentMapKey=n,this.mapData=t,this.isTVMode=e,this.tvCamInit=!1,this.directorFocus=null,this.mapGroup.clear(),this.lootGroup.clear(),this.lootMeshes.clear(),this.rigs.clear(),this.actorGroup.clear(),this.fireLight=null,this.flames=[],this.treeLights=[],this.blinkLeds=[],this.snowPoints=null,this.hotBeam=null,this.tvSpotCone=null,this.scene.background=new Ht(t.skyColor),this.scene.fog=t.id==="gas"&&!e?new ls(1054759,.032):t.id==="christmas"&&!e?new ls(1709864,.015):null;let i=new Zs(t.id==="christmas"?16771271:t.id==="gas"?9417960:16054527,t.id==="christmas"?5386532:t.id==="gas"?1976635:4674921,t.id==="gas"?.9:1.08);this.mapGroup.add(i);let r=new fs(t.id==="christmas"?16769202:t.id==="gas"?13097471:16777215,t.id==="gas"?.95:1.22);r.position.set(14,24,11),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-t.halfW-4,r.shadow.camera.right=t.halfW+4,r.shadow.camera.top=t.halfD+4,r.shadow.camera.bottom=-t.halfD-4,r.shadow.camera.near=2,r.shadow.camera.far=56,r.shadow.bias=-9e-4,this.mapGroup.add(r);let a=new fs(t.id==="christmas"?9684477:16639626,.34);a.position.set(-14,12,-12),this.mapGroup.add(a);let o=t.id==="christmas"?Su(Math.round(t.halfW*.75),Math.round(t.halfD*.75)):t.id==="office"?Eu(Math.round(t.halfW*.8),Math.round(t.halfD*.8)):lc(Math.round(t.halfW*.7),Math.round(t.halfD*.7)),c=new $(new pn(t.halfW*2+.6,t.halfD*2+.6),new lt({map:o,roughness:t.id==="christmas"?.74:t.id==="gas"?.88:.78,metalness:t.id==="office"?.05:.02}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.mapGroup.add(c);let l=new lt({color:t.id==="christmas"?14412542:t.id==="gas"?1976635:2502983,roughness:.95}),h=new $(new pn(t.halfW*4.5,t.halfD*4.5),l);h.rotation.x=-Math.PI/2,h.position.y=-.06,this.mapGroup.add(h);for(let _ of t.zones){let b=t.id==="gas"&&_.name==="\u6CB9\u7AD9\u524D\u5EAD"?new lt({map:lc(6,3),roughness:.9}):new lt({map:Tu(_.floorColor,t.id==="christmas"),roughness:.92}),C=new $(new pn(_.w*2,_.d*2),b);C.rotation.x=-Math.PI/2,C.position.set(_.x,.008,_.z),C.receiveShadow=!0,this.mapGroup.add(C)}if(t.id==="gas"){let _=new re({color:16498468,transparent:!0,opacity:.75});for(let x=-t.halfW+3;x<t.halfW-2;x+=3.2){let b=new $(new pn(1.6,.16),_);b.rotation.x=-Math.PI/2,b.position.set(x,.015,t.halfD-1.3),this.mapGroup.add(b)}}let d=e?1.4:3.1,f=wu(t.wallColor,t.accentColor,t.id==="christmas"),u=new lt({map:f,roughness:.78}),g=new lt({color:t.id==="christmas"?7028515:t.accentColor,roughness:.5}),v=(_,x,b,C)=>{let A=new $(new vt(b,d,C),u);A.position.set(_,d/2,x),A.castShadow=!e,A.receiveShadow=!0,this.mapGroup.add(A);let D=new $(new vt(b+.08,.12,C+.08),g);D.position.set(_,d+.05,x),this.mapGroup.add(D)};if(v(0,-t.halfD-.16,t.halfW*2+.64,.32),v(0,t.halfD+.16,t.halfW*2+.64,.32),v(-t.halfW-.16,0,.32,t.halfD*2),v(t.halfW+.16,0,.32,t.halfD*2),t.id==="christmas"){for(let _ of[-t.halfW*.6,0,t.halfW*.6])this.buildWreath(_,e?.92:1.95,-t.halfD+.04);this.buildSnowfall(t.halfW,t.halfD)}let p=new lt({color:12248829,transparent:!0,opacity:.28,roughness:.12,metalness:.18}),m=new lt({color:2502978,roughness:.45,metalness:.3});for(let _ of t.boxes)if(_.kind==="wall"){let x=e?1.42:_.h,b=new $(new vt(_.w*2,x,_.d*2),u);b.position.set(_.x,x/2,_.z),b.castShadow=!0,b.receiveShadow=!0,this.mapGroup.add(b);let C=new $(new vt(_.w*2+.06,.1,_.d*2+.06),g);C.position.set(_.x,x+.04,_.z),this.mapGroup.add(C)}else if(_.kind==="glass"){let x=e?1.35:_.h,b=new $(new vt(_.w*2,x,_.d*2),p);b.position.set(_.x,x/2,_.z),this.mapGroup.add(b);let C=new $(new vt(_.w*2+.04,.1,_.d*2+.04),m);C.position.set(_.x,x,_.z),this.mapGroup.add(C);let A=new $(new vt(_.w*2+.04,.18,_.d*2+.04),m);A.position.set(_.x,.09,_.z),this.mapGroup.add(A)}else _.kind==="tree"?this.buildChristmasTree(_.x,_.z):_.kind==="fireplace"?this.buildFireplace(_.x,_.z,_.w*2,_.d*2):_.kind==="pump"?this.buildGasPump(_.x,_.z):_.kind==="van"?this.buildVan(_.x,_.z):_.kind==="desk"?this.buildDesk(_.x,_.z,_.w*2,_.d*2,_.h,_.color??12887172):_.kind==="table"?this.buildTable(_.x,_.z,_.w*2,_.d*2,_.h,_.color??12887172,t.id==="christmas"):_.kind==="counter"?this.buildCounter(_.x,_.z,_.w*2,_.d*2,_.h,_.color??4674921,t.id):_.kind==="sofa"?this.buildSofa(_.x,_.z,_.w*2,_.d*2,_.color??4674921):_.kind==="rack"?this.buildRack(_.x,_.z,_.w*2,_.d*2,_.h,_.color??2502978):_.kind==="shelf"?this.buildShelf(_.x,_.z,_.w*2,_.d*2,_.h,_.color??14870768,t.id==="gas"):_.kind==="pillar"&&this.buildPillar(_.x,_.z,_.w*2,e?1.65:_.h,_.color??14870768,t.id==="christmas");for(let _ of t.loot)this.buildLootItem(_);let y=new jt,T=new re({color:16638023,transparent:!0,opacity:.22,side:ke,depthWrite:!1}),M=new $(new xe(.16,.55,4.4,16,1,!0),T);M.position.y=2.2,y.add(M);let w=new $(new Di(.42,.56,24),new re({color:16707722,side:ke,transparent:!0,opacity:.88}));if(w.rotation.x=-Math.PI/2,w.position.y=.04,y.add(w),y.visible=!1,this.lootGroup.add(y),this.hotBeam=y,e){let _=new ni(2.4,9.5,24,1,!0),x=new re({color:16731501,transparent:!0,opacity:.18,side:ke,depthWrite:!1}),b=new $(_,x);b.position.y=4.75,b.visible=!1,this.fxGroup.add(b),this.tvSpotCone=b}}buildSnowfall(t,e){let i=new Float32Array(540);for(let c=0;c<180;c++)i[c*3]=(Math.random()-.5)*(t*2.8),i[c*3+1]=Math.random()*7+.5,i[c*3+2]=(Math.random()-.5)*(e*2.8);let r=new Ie;r.setAttribute("position",new fn(i,3));let a=new cs({color:16777215,size:.14,transparent:!0,opacity:.72,depthWrite:!1}),o=new Gs(r,a);this.mapGroup.add(o),this.snowPoints=o}buildWreath(t,e,n){let i=new jt;i.position.set(t,e,n);let r=new $(new Bn(.32,.09,8,16),new lt({color:1467700,roughness:.85}));i.add(r);let a=new $(new vt(.24,.14,.08),new lt({color:14427686,roughness:.5}));a.position.set(0,-.32,.06),i.add(a);for(let o=0;o<6;o++){let c=o/6*Math.PI*2,l=new $(new Pe(.04,6,6),new re({color:o%2===0?16638023:15680580}));l.position.set(Math.cos(c)*.32,Math.sin(c)*.32,.08),i.add(l)}this.mapGroup.add(i)}buildPillar(t,e,n,i,r,a){let o=new jt;o.position.set(t,0,e);let c=new lt({color:r,roughness:.65}),l=new $(new xe(n*.42,n*.45,i,14),c);l.position.y=i/2,l.castShadow=!0,l.receiveShadow=!0,o.add(l);let h=new $(new vt(n*1.05,.18,n*1.05),c);if(h.position.y=.09,o.add(h),a){let d=new $(new Bn(n*.45,.04,6,14),new lt({color:14427686,roughness:.45}));d.rotation.x=Math.PI/2,d.position.y=i*.72,o.add(d)}this.mapGroup.add(o)}buildTable(t,e,n,i,r,a,o){let c=new jt,l=new lt({color:a,roughness:.58}),h=new $(new vt(n,.11,i),l);h.position.set(t,r-.055,e),h.castShadow=!0,h.receiveShadow=!0,c.add(h);let d=new $(new vt(n-.16,.09,i-.16),new lt({color:3876376,roughness:.7}));if(d.position.set(t,r-.14,e),c.add(d),o&&n>2.2){let v=new $(new vt(n*.88,.015,i*.34),new lt({color:16498468,roughness:.55}));v.position.set(t,r+.006,e),c.add(v)}let f=new lt({color:2958108,roughness:.65}),u=n/2-.14,g=i/2-.14;for(let v of[-1,1])for(let p of[-1,1]){let m=new $(new xe(.045,.038,r-.08,8),f);m.position.set(t+v*u,(r-.08)/2,e+p*g),c.add(m)}if(n>=2.2){let v=new lt({color:o?8330525:4674921,roughness:.75});for(let p of[-n*.28,n*.28])for(let m of[-1,1]){let y=new $(new vt(.42,.07,.38),v);y.position.set(t+p,.44,e+m*(i/2-.05)),c.add(y);let T=new $(new vt(.42,.46,.07),v);T.position.set(t+p,.68,e+m*(i/2+.12)),c.add(T)}}this.mapGroup.add(c)}buildDesk(t,e,n,i,r,a){this.buildTable(t,e,n,i,r,a,!1);let o=new jt;o.position.set(t,r,e);let c=new $(new vt(.14,.16,.1),new lt({color:3359061,metalness:.4,roughness:.4}));c.position.set(0,.08,-i*.25),o.add(c);let l=new $(new vt(.58,.36,.04),new lt({color:1976635,roughness:.4}));l.position.set(0,.32,-i*.25),o.add(l);let h=new $(new pn(.52,.3),new re({color:3718648}));h.position.set(0,.32,-i*.25+.025),o.add(h);let d=new $(new vt(.36,.02,.13),new lt({color:3359061,roughness:.6}));d.position.set(0,.015,-i*.02),o.add(d),this.mapGroup.add(o)}buildCounter(t,e,n,i,r,a,o){let c=new jt;c.position.set(t,0,e);let l=new $(new vt(n,r-.1,i),new lt({color:a,roughness:.72}));l.position.y=(r-.1)/2,l.castShadow=!0,l.receiveShadow=!0,c.add(l);let h=new $(new vt(n+.12,.1,i+.12),new lt({color:o==="christmas"?6043425:14870768,roughness:.35}));h.position.y=r-.05,h.castShadow=!0,c.add(h);let d=new $(new vt(n*.9,.05,i+.04),new re({color:o==="christmas"?16498468:o==="gas"?3718648:9741240}));d.position.y=r-.18,c.add(d);let f=new $(new vt(.42,.3,.34),new lt({color:1976635,metalness:.5,roughness:.35}));f.position.set(-n*.32,r+.15,0),c.add(f),this.mapGroup.add(c)}buildSofa(t,e,n,i,r){let a=new jt;a.position.set(t,0,e);let o=new lt({color:r,roughness:.88}),c=new lt({color:new Ht(r).offsetHSL(0,0,.06),roughness:.92}),l=new $(new vt(n,.3,i),o);l.position.y=.18,l.castShadow=!0,l.receiveShadow=!0,a.add(l);let h=new $(new vt(n*.9,.16,i*.86),c);h.position.y=.38,a.add(h);let d=n>=i,f=new $(new vt(d?n:.28,.46,d?.28:i),o);f.position.set(d?0:-n/2+.14,.56,d?-i/2+.14:0),f.castShadow=!0,a.add(f);for(let g of[-1,1]){let v=new $(new vt(d?.2:n*.85,.34,d?i*.9:.2),o);v.position.set(d?g*(n/2-.1):0,.45,d?0:g*(i/2-.1)),a.add(v)}let u=new $(new vt(.28,.26,.12),new lt({color:16498468,roughness:.9}));u.position.set(d?-n*.28:-n*.15,.56,d?-i*.15:-i*.26),u.rotation.set(-.2,.35,.15),a.add(u),this.mapGroup.add(a)}buildRack(t,e,n,i,r,a){let o=new jt;o.position.set(t,0,e);let c=new $(new vt(n,r,i),new lt({color:a,roughness:.42,metalness:.45}));c.position.y=r/2,c.castShadow=!0,o.add(c);let l=[3718648,4906624,16498468];for(let h=0;h<4;h++){let d=new $(new vt(n+.04,.05,i*.72),new re({color:l[h%l.length]}));d.position.y=r*(.28+h*.18),o.add(d),this.blinkLeds.push(d)}this.mapGroup.add(o)}buildShelf(t,e,n,i,r,a,o){let c=new jt;c.position.set(t,0,e);let l=new lt({color:a,roughness:.6}),h=new $(new vt(n*.3,r,i),l);h.position.y=r/2,h.castShadow=!0,c.add(h);let d=3,f=[15680580,3900150,2278750,16096779,11032055,15485081];for(let u=0;u<d;u++){let g=.25+u*((r-.35)/d),v=new $(new vt(n,.06,i),l);if(v.position.y=g,c.add(v),o){let p=Math.max(3,Math.floor(i/.45));for(let m=0;m<p;m++){let y=-i/2+.26+m*(i-.52)/Math.max(1,p-1);for(let T of[-1,1]){let M=new $(new vt(.18,.22,.22),new lt({color:f[(m+u*2+(T>0?1:0))%f.length],roughness:.5}));M.position.set(T*(n*.32),g+.14,y),c.add(M)}}}}this.mapGroup.add(c)}buildChristmasTree(t,e){let n=new jt;n.position.set(t,0,e);let i=new $(new xe(1.42,1.52,.05,24),new lt({color:10033947,roughness:.9}));i.position.y=.025,i.receiveShadow=!0,n.add(i);let r=new $(new xe(.26,.34,.78,12),new lt({color:6043165,roughness:.92}));r.position.y=.39,n.add(r);let a=new lt({color:1467700,roughness:.78}),o=new lt({color:15792639,roughness:.65}),c=[{y:1.25,r:1.52,h:1.4},{y:2.05,r:1.24,h:1.25},{y:2.8,r:.92,h:1.08},{y:3.45,r:.58,h:.88}];for(let u of c){let g=new $(new ni(u.r,u.h,14),a);g.position.y=u.y,g.castShadow=!0,n.add(g);let v=new $(new ni(u.r*.42,u.h*.32,14),o);v.position.y=u.y+u.h*.34,n.add(v)}let l=new $(new us(.35,0),new lt({color:16707722,emissive:16096779,emissiveIntensity:1.5,roughness:.18}));l.position.y=4.12,n.add(l),this.treeLights.push(l);let h=[15680580,16638023,3718648,16020150,4906624];for(let u=0;u<24;u++){let g=u/24,v=.95+g*2.65,p=1.38*(1-g*.68),m=g*Math.PI*7.5,y=new $(new Pe(.095,8,8),new re({color:h[u%h.length]}));y.position.set(Math.cos(m)*p,v,Math.sin(m)*p),n.add(y),this.treeLights.push(y)}let d=[14427686,2450411,16096779,1483594];for(let u=0;u<6;u++){let g=u/6*Math.PI*2+.3,v=new $(new vt(.36,.28,.36),new lt({color:d[u%d.length],roughness:.55}));v.position.set(Math.cos(g)*.85,.16,Math.sin(g)*.85),v.rotation.y=g,n.add(v)}let f=new mi(16765565,2.8,14);f.position.set(0,2.6,0),n.add(f),this.mapGroup.add(n)}buildFireplace(t,e,n,i){let r=new jt;r.position.set(t,0,e);let a=new lt({map:Au(),roughness:.92}),o=new $(new vt(n,2.1,i),a);o.position.y=1.05,o.castShadow=!0,r.add(o);let c=new $(new vt(n+.24,.14,i+.22),new lt({color:4859153,roughness:.5}));c.position.y=1.48,r.add(c);let l=new lt({color:14427686,roughness:.8}),h=new lt({color:16317180,roughness:.9});for(let u of[-i*.3,0,i*.3]){let g=new $(new vt(.08,.28,.14),l);g.position.set(-n/2-.08,1.24,u),r.add(g);let v=new $(new vt(.1,.08,.16),h);v.position.set(-n/2-.08,1.38,u),r.add(v)}let d=new $(new vt(.24,.82,i*.56),new re({color:1444358}));d.position.set(-n/2+.08,.44,0),r.add(d);let f=[16739072,16754176,16769126];for(let u=0;u<3;u++){let g=new $(new ni(.15-u*.025,.56-u*.08,8),new re({color:f[u]}));g.position.set(-n/2-.02,.36,(u-1)*.22),r.add(g),this.flames.push(g)}this.fireLight=new mi(16747579,3,13),this.fireLight.position.set(t-1.1,1.1,e),this.mapGroup.add(this.fireLight),this.mapGroup.add(r)}buildGasPump(t,e){let n=new jt;n.position.set(t,0,e);let i=new $(new vt(1.3,.16,2.3),new lt({color:6583435,roughness:.85}));i.position.y=.08,n.add(i);let r=new $(new vt(.92,1.55,1.7),new lt({color:14427686,roughness:.35}));r.position.y=.92,r.castShadow=!0,n.add(r);let a=new $(new vt(.96,.32,1.74),new lt({color:16317180,roughness:.35}));a.position.y=1.65,n.add(a);let o=new $(new vt(.98,.42,.85),new re({color:8246268}));o.position.y=1.24,n.add(o);let c=new mi(14742270,1.6,10);c.position.set(0,3,0),n.add(c),this.mapGroup.add(n)}buildVan(t,e){let n=new jt;n.position.set(t,0,e);let i=new $(new vt(2.35,1.62,5.1),new lt({color:15857145,roughness:.38,metalness:.15}));i.position.y=1.15,i.castShadow=!0,n.add(i);let r=new $(new vt(2.4,.24,5.14),new lt({color:2450411,roughness:.4}));r.position.y=.88,n.add(r);let a=new $(new vt(2.4,.62,1.35),new lt({color:988970,roughness:.12,metalness:.6}));a.position.set(0,1.48,-1.55),n.add(a);let o=new lt({color:1120295,roughness:.9});for(let h of[-1.15,1.15])for(let d of[-1.5,1.5]){let f=new $(new xe(.42,.42,.26,12),o);f.rotation.z=Math.PI/2,f.position.set(h,.42,d),n.add(f)}let c=new re({color:16707722}),l=new re({color:15680580});for(let h of[-.75,.75]){let d=new $(new vt(.36,.2,.08),c);d.position.set(h,.78,-2.56),n.add(d);let f=new $(new vt(.36,.2,.08),l);f.position.set(h,.78,2.56),n.add(f)}this.mapGroup.add(n)}buildLootItem(t){let e=new jt;e.position.set(t.x,t.y,t.z);let n=t.points===3;if(t.kind==="gift"){let r=new $(new vt(.36,.3,.36),new lt({color:15680580,roughness:.4,emissive:3869194,emissiveIntensity:.35})),a=new lt({color:16638023,roughness:.25,metalness:.3}),o=new $(new vt(.38,.32,.075),a),c=new $(new vt(.075,.32,.38),a),l=new $(new Bn(.09,.032,6,10),a);l.position.y=.2,e.add(r,o,c,l)}else if(t.kind==="trophy"){let r=new lt({color:16498468,metalness:.85,roughness:.18,emissive:7877903,emissiveIntensity:.4}),a=new $(new xe(.14,.16,.08,12),new lt({color:3876376,roughness:.5}));a.position.y=-.14;let o=new $(new xe(.04,.06,.16,10),r);o.position.y=-.02;let c=new $(new xe(.16,.09,.22,12),r);c.position.y=.14,e.add(a,o,c)}else if(t.kind==="champagne"){let r=new lt({color:1409085,roughness:.22,metalness:.25,emissive:339478,emissiveIntensity:.4}),a=new $(new xe(.09,.1,.26,12),r),o=new $(new xe(.035,.065,.16,10),r);o.position.y=.2;let c=new $(new xe(.038,.042,.09,10),new lt({color:16638023,metalness:.8,roughness:.2}));c.position.y=.26;let l=new $(new xe(.095,.095,.1,12),new lt({color:16708551,roughness:.6}));e.add(a,o,c,l)}else if(t.kind==="gold"){let r=new $(new us(.24,0),new lt({color:16638023,metalness:.8,roughness:.12,emissive:11817737,emissiveIntensity:.55}));r.scale.set(1,1.25,1),e.add(r)}else if(t.kind==="laptop"){let r=new lt({color:13358561,metalness:.65,roughness:.25}),a=new $(new vt(.4,.04,.28),r),o=new $(new vt(.4,.25,.03),r);o.position.set(0,.13,-.13),o.rotation.x=-.18;let c=new $(new pn(.35,.2),new re({color:6333946}));c.position.set(0,.13,-.11),c.rotation.x=-.18,e.add(a,o,c)}else if(t.kind==="cash"){let r=new $(new vt(.36,.14,.2),new lt({color:2278750,roughness:.55,emissive:339478,emissiveIntensity:.35})),a=new $(new vt(.08,.15,.21),new lt({color:16638023,roughness:.35}));e.add(r,a)}else if(t.kind==="drive"){let r=new $(new vt(.3,.09,.2),new lt({color:1976635,metalness:.6,roughness:.3})),a=new $(new vt(.24,.03,.03),new re({color:3718648}));a.position.set(0,.05,.08),e.add(r,a)}else if(t.kind==="drink"){let r=new $(new xe(.11,.09,.26,12),new lt({color:16347926,roughness:.35})),a=new $(new xe(.115,.115,.04,12),new lt({color:16777215,roughness:.4}));a.position.y=.13,e.add(r,a)}else{let r=new $(new vt(.34,.12,.26),new lt({color:t.kind==="snack"?14251782:15857145,roughness:.55})),a=new $(new vt(.12,.13,.12),new re({color:15680580}));e.add(r,a)}let i=new $(new Di(.26,.37,22),new re({color:n?16638023:4906624,side:ke,transparent:!0,opacity:.65}));i.rotation.x=-Math.PI/2,i.position.y=-.1,e.add(i),this.lootGroup.add(e),this.lootMeshes.set(t.id,{id:t.id,group:e,ring:i,baseY:t.y,points:t.points})}createRig(t){let e=Ru[t%Ru.length],n=this.mapData?.id==="christmas",i=new jt,r=new jt;i.add(r);let a=new lt({color:e.skin,roughness:.58}),o=new lt({color:e.torso,roughness:.72}),c=new lt({color:e.accent,roughness:.65}),l=new lt({color:e.pants,roughness:.82}),h=new lt({color:e.hair,roughness:.8}),d=new $(this.geoShadow,this.matShadow);d.rotation.x=-Math.PI/2,d.position.y=.02,i.add(d);let f=new $(this.geoPenaltyRing,new re({color:16723541,side:ke,transparent:!0,opacity:.9}));f.rotation.x=-Math.PI/2,f.position.y=.035,f.visible=!1,i.add(f);let u=q=>{let V=new jt;V.position.set(q,.5,0);let J=new $(this.geoLimb,l);J.position.y=-.2,J.castShadow=!0,V.add(J);let at=new $(this.geoShoe,this.matShoe);return at.position.set(0,-.44,.04),V.add(at),V},g=u(-.115),v=u(.115);r.add(g,v);let p=new $(this.geoTorso,o);p.position.y=.85,p.castShadow=!0,r.add(p);let m=new $(new xe(.235,.235,.07,14),this.matBelt);m.position.y=.62,r.add(m);let y=new $(new vt(.09,.075,.05),this.matBuckle);y.position.set(0,.62,.22),r.add(y);let T=new $(new Bn(.17,.052,8,14),c);if(T.rotation.x=Math.PI/2,T.position.y=1.13,r.add(T),e.style%2===0){let q=new $(new xe(.236,.236,.09,14),c);q.position.y=.88,r.add(q)}else{let q=new $(new vt(.075,.28,.05),c);q.position.set(0,.94,.22),r.add(q)}let M=new jt;M.position.y=1.41;let w=new $(this.geoHead,a);w.castShadow=!0,M.add(w);for(let q of[-.088,.088]){let V=new $(this.geoEye,this.matEye);V.position.set(q,.02,.215),M.add(V);let J=new $(this.geoEyeGlint,this.matWhite);J.position.set(q+.012,.032,.242),M.add(J);let at=new $(this.geoBlush,this.matBlush);if(at.scale.set(1.2,.65,.5),at.position.set(q*1.45,-.045,.19),M.add(at),e.glasses){let Mt=new $(new Bn(.055,.012,6,12),this.matGlasses);Mt.position.set(q,.02,.232),M.add(Mt)}}if(n&&t%3===0){let q=new $(new Bn(.23,.055,8,16),new lt({color:16317180,roughness:.9}));q.rotation.x=Math.PI/2,q.position.y=.15,M.add(q);let V=new $(new ni(.22,.42,12),new lt({color:14427686,roughness:.75}));V.position.set(0,.34,-.04),V.rotation.x=-.25,M.add(V);let J=new $(new Pe(.068,8,8),new lt({color:16777215,roughness:.9}));J.position.set(0,.53,-.11),M.add(J)}else if(e.style===3){let q=new $(new Pe(.258,12,10,0,Math.PI*2,0,Math.PI*.55),c);q.position.y=.04,M.add(q);let V=new $(new Pe(.065,8,8),c);V.position.y=.31,M.add(V)}else{let q=new $(new Pe(.258,14,10,0,Math.PI*2,0,Math.PI*.58),h);if(q.position.set(0,.04,-.02),M.add(q),e.style===2){let V=new $(new Pe(.11,10,8),h);V.position.set(0,.1,-.24),M.add(V)}else{let V=new $(new Pe(.09,8,8),h);V.scale.set(1.4,.75,1),V.position.set(.06,.23,.1),M.add(V)}}r.add(M);let _=new jt;_.position.set(-.31,1.05,0);let x=new $(this.geoLimb,o);x.position.y=-.17,x.castShadow=!0;let b=new $(this.geoHand,a);b.position.y=-.35,_.add(x,b),r.add(_);let C=new jt;C.position.set(.31,1.05,0);let A=new $(this.geoLimb,o);A.position.y=-.17,A.castShadow=!0;let D=new $(this.geoHand,a);D.position.y=-.35,C.add(A,D);let F=new jt;F.position.set(0,-.36,.22);let I=new $(new vt(.065,.075,.3),this.matGun),N=new $(new vt(.058,.14,.075),this.matGunGrip);N.position.set(0,-.075,-.08),N.rotation.x=.18,F.add(I,N),F.visible=!1,C.add(F);let k=new jt;k.position.set(0,-.36,.22);let X=new $(new vt(.025,.055,.34),this.matKnife),G=new $(new vt(.11,.04,.04),this.matBuckle);return G.position.z=-.14,k.add(X,G),k.visible=!1,C.add(k),r.add(C),this.actorGroup.add(i),{root:i,body:r,headGroup:M,leftLeg:g,rightLeg:v,leftArm:_,rightArm:C,gun:F,knife:k,shadow:d,penaltyRing:f,x:0,z:0,yaw:0,spd:0,phase:Math.random()*Math.PI*2,idleSeed:Math.random()*100,fall:0,recoil:0,dustCd:0}}syncActors(t,e,n,i,r,a,o){let c=new Set;for(let l of t){c.add(l.i);let h=this.rigs.get(l.i);h||(h=this.createRig(l.variant),h.x=l.x,h.z=l.z,h.yaw=l.yaw,this.rigs.set(l.i,h));let d=!r&&i===l.i&&!!o&&l.alive;if(d&&o)h.x=o.x,h.z=o.z,h.yaw=o.yaw,h.spd=o.spd;else{let u=1-Math.exp(-e*15);h.x+=(l.x-h.x)*u,h.z+=(l.z-h.z)*u,h.yaw=Ce(h.yaw+Ce(l.yaw-h.yaw)*u),h.spd+=(l.spd-h.spd)*u}if(h.root.visible=!(d&&!a),h.root.position.set(h.x,0,h.z),h.root.rotation.y=h.yaw,h.penaltyRing.visible=l.alive&&!!l.penalty,h.penaltyRing.visible){let u=1+Math.sin(n*12)*.16;h.penaltyRing.scale.setScalar(u)}if(!l.alive){h.fall=Math.min(1,h.fall+e*5.8),h.body.rotation.x=h.fall*(Math.PI/2),h.body.position.y=.24*h.fall,h.gun.visible=!1,h.knife.visible=!1,h.shadow.scale.setScalar(1.35);continue}h.fall=0;let f=h.spd>2.55;if(h.body.rotation.x=f?.16:0,h.shadow.scale.setScalar(1),f&&(h.dustCd-=e,h.dustCd<=0&&(h.dustCd=.16,this.spawnParticles(h.x,.08,h.z,2,14870768,.85,!0))),h.spd>.12){h.phase+=e*(5.2+h.spd*2.2);let u=Math.sin(h.phase)*Math.min(.75,h.spd*.29);h.leftLeg.rotation.x=u,h.rightLeg.rotation.x=-u,h.leftArm.rotation.x=-u*.85,h.body.position.y=Math.abs(Math.sin(h.phase))*.068,h.body.rotation.z=Math.sin(h.phase)*.045,h.headGroup.rotation.y*=.85}else h.leftLeg.rotation.x*=.82,h.rightLeg.rotation.x*=.82,h.leftArm.rotation.x*=.82,h.body.rotation.z*=.82,h.body.position.y=Math.sin(n*2.4+h.idleSeed)*.016,h.headGroup.rotation.y=Math.sin(n*.85+h.idleSeed)*.34;h.gun.visible=l.weapon===1,h.knife.visible=l.weapon===2,l.weapon===1?h.rightArm.rotation.x=-1.52-h.recoil:l.weapon===2?(h.rightArm.rotation.x=-1.85,h.body.rotation.y=.28):l.action===1?(h.rightArm.rotation.x=-1.05,h.body.rotation.y=0):h.spd>.12?(h.rightArm.rotation.x=Math.sin(h.phase)*Math.min(.62,h.spd*.25),h.body.rotation.y=0):(h.rightArm.rotation.x*=.82,h.body.rotation.y*=.82),h.recoil=Math.max(0,h.recoil-e*6)}for(let[l,h]of this.rigs.entries())c.has(l)||(this.actorGroup.remove(h.root),this.rigs.delete(l))}updateCamera(t,e,n){let i=this.shakeMag>.002?(Math.random()-.5)*this.shakeMag:0,r=this.shakeMag>.002?(Math.random()-.5)*this.shakeMag:0;if(this.shakeMag=Math.max(0,this.shakeMag-n*1.4),t.isTV||!t.localPose||!t.snap.self?.alive){let C=Math.max(.7,this.camera.aspect),A=52*Math.PI/180;Math.abs(this.camera.fov-52)>.2&&(this.camera.fov=52,this.camera.updateProjectionMatrix());let D=e.halfD*2+2.2,F=e.halfW*2+2.2,I=Math.max(D/(2*Math.tan(A/2)),F/(2*Math.tan(A/2)*C))*1.03,N=.44,k=t.now*25e-5,X=new O(Math.sin(k)*.8,I*Math.cos(N),I*Math.sin(N)+1),G=new O(0,.2,.3),q=performance.now();if(t.isTV&&t.autoDirector&&this.directorFocus&&q<this.directorFocus.until&&this.directorFocus){let J=this.directorFocus.x,at=this.directorFocus.z;X=new O(J*.85,Math.min(I*.56,12.5),at*.85+7.2),G=new O(J,.8,at),this.tvSpotCone&&(this.tvSpotCone.visible=!0,this.tvSpotCone.position.set(J,4.75,at),this.tvSpotCone.material.color.setHex(this.directorFocus.color))}else this.tvSpotCone&&(this.tvSpotCone.visible=!1);if(!this.tvCamInit)this.tvCamPos.copy(X),this.tvCamLook.copy(G),this.tvCamInit=!0;else{let J=1-Math.exp(-n*4.5);this.tvCamPos.lerp(X,J),this.tvCamLook.lerp(G,J)}this.camera.position.set(this.tvCamPos.x+i,this.tvCamPos.y+r,this.tvCamPos.z),this.camera.lookAt(this.tvCamLook);return}let a=t.sprinting?65:58;Math.abs(this.camera.fov-a)>.05&&(this.camera.fov+=(a-this.camera.fov)*Math.min(1,n*9),this.camera.updateProjectionMatrix());let{x:o,z:c,yaw:l,pitch:h}=t.localPose;if(!t.thirdPerson){let C=1.48+(t.localPose.spd>.2?Math.sin(t.now*.015)*.035:0);this.camera.position.set(o+i*.4,C+r*.4,c);let A=o+Math.sin(l)*Math.cos(h)*6,D=C+Math.sin(h)*6,F=c+Math.cos(l)*Math.cos(h)*6;this.camera.lookAt(A,D,F);return}let d=1.56,f=3.25,u=-Math.sin(l),g=-Math.cos(l),v=Math.cos(l),p=-Math.sin(l),m=.34,y=f;for(let C=.5;C<=f;C+=.22){let A=o+u*C+v*m,D=c+g*C+p*m;if(Math.abs(A)>e.halfW-.3||Math.abs(D)>e.halfD-.3||!qn(e.boxes,o,c,A,D,!0,.22)){y=Math.max(.65,C-.28);break}}let T=Ne(d+.85-h*1.9,.7,3.35),M=o+u*y+v*m*(y/f),w=c+g*y+p*m*(y/f);this.camera.position.set(M+i*.5,T+r*.5,w);let _=o+Math.sin(l)*7+v*.2,x=Ne(1.38+Math.sin(h)*5.2,.2,3.4),b=c+Math.cos(l)*7+p*.2;this.camera.lookAt(_,x,b)}project(t,e,n){let i=this.canvas.clientWidth,r=this.canvas.clientHeight;this.tmpVec.set(t,e,n);let a=this.camera.position.distanceTo(this.tmpVec);this.tmpVec.project(this.camera);let o=this.tmpVec.z>=-1&&this.tmpVec.z<=1;return{x:(this.tmpVec.x*.5+.5)*i,y:(-this.tmpVec.y*.5+.5)*r,visible:o,dist:a}}drawNamePill(t,e,n,i,r,a){let o=this.hud,c=r?`\u{1F916} ${n}`:n;o.font='800 13px "PingFang HK", system-ui, sans-serif';let h=o.measureText(c).width+20,d=25,f=t-h/2,u=e-d-8;if(o.beginPath(),o.moveTo(t-5,u+d),o.lineTo(t+5,u+d),o.lineTo(t,u+d+6),o.closePath(),o.fillStyle=i,o.fill(),o.beginPath(),o.roundRect?o.roundRect(f,u,h,d,12.5):o.rect(f,u,h,d),o.fillStyle="rgba(11, 16, 30, 0.88)",o.fill(),o.lineWidth=2.4,o.strokeStyle=i,o.stroke(),o.beginPath(),o.arc(f+10.5,u+d/2,3.8,0,Math.PI*2),o.fillStyle=i,o.fill(),o.textAlign="left",o.textBaseline="middle",o.fillStyle="#ffffff",o.fillText(c,f+19,u+d/2+.5),a){o.font='900 11px "PingFang HK", system-ui, sans-serif';let g=o.measureText(a.text).width+14,v=20,p=t-g/2,m=u-v-4;o.beginPath(),o.roundRect?o.roundRect(p,m,g,v,10):o.rect(p,m,g,v),o.fillStyle=a.bg,o.fill(),o.textAlign="center",o.textBaseline="middle",o.fillStyle=a.fg,o.fillText(a.text,t,m+v/2+.5)}}drawOverlay(t,e){let n=this.hud,i=this.canvas.clientWidth,r=this.canvas.clientHeight;n.clearRect(0,0,i,r);let a=t.snap.actors??[],o=t.snap.events??[],c=performance.now();for(let u=this.floatTexts.length-1;u>=0;u--){let g=this.floatTexts[u],v=c-g.born;if(v>=g.dur){this.floatTexts.splice(u,1);continue}let p=v/g.dur,m=this.project(g.x,g.y+p*.9,g.z);m.visible&&(n.save(),n.globalAlpha=1-p*p,n.font='900 16px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=4,n.strokeStyle="rgba(10, 14, 26, 0.85)",n.strokeText(g.text,m.x,m.y),n.fillStyle=g.color,n.fillText(g.text,m.x,m.y),n.restore())}if(t.isTV||!t.snap.self?.alive){n.font='800 12px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle";for(let p of e.zones){let m=this.project(p.x,.12,p.z);m.visible&&(n.fillStyle="rgba(255,255,255,0.48)",n.strokeStyle="rgba(10,14,26,0.55)",n.lineWidth=3,n.strokeText(p.name,m.x,m.y),n.fillText(p.name,m.x,m.y))}let u=t.snap.hotLootId??-1;if(u>=0&&e.loot[u]&&!(t.snap.takenLoot??[]).includes(u)){let p=e.loot[u],m=this.project(p.x,p.y+1.15,p.z);if(m.visible){n.font='900 12px "PingFang HK", system-ui, sans-serif';let y=`\u{1F525} \u7126\u9EDE\u5927\u734E +${p.points+1}`,T=n.measureText(y).width+16;n.beginPath(),n.roundRect?n.roundRect(m.x-T/2,m.y-12,T,22,11):n.rect(m.x-T/2,m.y-12,T,22),n.fillStyle="rgba(180, 83, 9, 0.92)",n.fill(),n.strokeStyle="#fde047",n.lineWidth=1.8,n.stroke(),n.fillStyle="#fef08a",n.fillText(y,m.x,m.y-.5)}}for(let p of o){let m=t.now-p.at;if(m<0||m>1600)continue;let y=m/1600,T=this.project(p.x,.9,p.z);if(!T.visible)continue;let M=p.type==="steal"?`rgba(74, 222, 128, ${1-y})`:p.type==="whistle"?`rgba(250, 204, 21, ${1-y})`:p.type==="elim"||p.type==="kill"?`rgba(255, 70, 100, ${1-y})`:`rgba(255, 160, 80, ${1-y})`;n.strokeStyle=M,n.lineWidth=3,n.beginPath(),n.arc(T.x,T.y,12+y*50,0,Math.PI*2),n.stroke()}let g=new Set(t.snap.dangerIds??[]),v=Math.max(0,Math.ceil((t.snap.nextElimAt-t.snap.now)/1e3));if(t.isTV&&t.showTVNames)for(let p of a){if(!p.name)continue;let m=this.rigs.get(p.i),y=m?m.x:p.x,T=m?m.z:p.z,M=this.project(y,p.alive?2.02:.72,T);if(M.visible)if(p.alive){let w;p.penalty?w={text:"\u274C \u8AA4\u6BBA\u7981\u6B66!",bg:"#dc2626",fg:"#ffffff"}:p.weapon===1?w={text:"\u{1F52B} \u62D4\u69CD!",bg:"#ea580c",fg:"#fff7ed"}:p.weapon===2?w={text:"\u{1F52A} \u51FA\u5200!",bg:"#e11d48",fg:"#ffffff"}:p.action===2?w={text:"\u{1F3B5} \u53E3\u54E8!",bg:"#ca8a04",fg:"#fef9c3"}:t.showTVDanger&&p.pid&&g.has(p.pid)&&v<=25&&(w={text:"\u26A0\uFE0F \u588A\u5E95\u5371\u96AA",bg:"rgba(185, 28, 28, 0.92)",fg:"#fecaca"}),this.drawNamePill(M.x,M.y,p.name,p.color||"#ffffff",!!p.bot,w)}else t.now-p.deathAt<7e3&&(n.font='800 12px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.fillStyle="rgba(255, 120, 140, 0.92)",n.fillText(`\u{1F480} ${p.name}`,M.x,M.y))}return}if(t.nearLootId>=0){let u=e.loot[t.nearLootId];if(u){let g=t.nearLootId===t.snap.hotLootId,v=u.points+(g?1:0),p=this.project(u.x,u.y+.62,u.z);if(p.visible){n.font='800 13px "PingFang HK", system-ui, sans-serif';let m=g?`\u{1F525} ${u.label} (+${v} \u7126\u9EDE)`:`${u.label} (+${v})`,y=n.measureText(m).width;n.beginPath(),n.roundRect?n.roundRect(p.x-y/2-12,p.y-16,y+24,28,14):n.rect(p.x-y/2-12,p.y-16,y+24,28),n.fillStyle=g?"rgba(120, 53, 15, 0.92)":"rgba(10, 32, 22, 0.9)",n.fill(),n.lineWidth=2.2,n.strokeStyle=g||u.points===3?"#fde047":"#4ade80",n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=g||u.points===3?"#fef08a":"#86efac",n.fillText(m,p.x,p.y-2)}}}for(let u of a){if(!u.alive||u.i===t.snap.mySlot)continue;let g=this.rigs.get(u.i),v=g?g.x:u.x,p=g?g.z:u.z,m=t.localPose?Qe(t.localPose.x,t.localPose.z,v,p):0;if(u.penalty&&m<16){let y=this.project(v,2.15,p);if(y.visible){n.font='900 13px "PingFang HK", system-ui, sans-serif';let T="\u26A0\uFE0F \u8AA4\u6BBA\u66DD\u5149!",M=n.measureText(T).width+14;n.beginPath(),n.roundRect?n.roundRect(y.x-M/2,y.y-12,M,24,12):n.rect(y.x-M/2,y.y-12,M,24),n.fillStyle="rgba(220, 38, 38, 0.94)",n.fill(),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",n.fillText(T,y.x,y.y)}}else if(u.action===2&&m<=wt.WHISTLE_SOUND_RANGE){let y=this.project(v,2.05,p);y.visible&&(n.font="900 22px system-ui",n.textAlign="center",n.fillStyle="#fde047",n.fillText("\u266A",y.x,y.y))}}let l=i/2,h=r/2,d=!!t.snap.self?.weaponDrawn,f=d?t.aimTargetSlot>=0:t.stabTargetSlot>=0;if(d||f){let u=f?"#ff4d6d":"#fde047";n.strokeStyle=u,n.lineWidth=2.5,n.beginPath(),n.arc(l,h,d?15:10,0,Math.PI*2),n.stroke(),d&&(n.beginPath(),n.moveTo(l-22,h),n.lineTo(l-8,h),n.moveTo(l+8,h),n.lineTo(l+22,h),n.moveTo(l,h-22),n.lineTo(l,h-8),n.moveTo(l,h+8),n.lineTo(l,h+22),n.stroke())}else n.fillStyle="rgba(255,255,255,0.72)",n.beginPath(),n.arc(l,h,2.8,0,Math.PI*2),n.fill();if(c<this.hitmarkerUntil){let u=(this.hitmarkerUntil-c)/420;n.save(),n.globalAlpha=u,n.strokeStyle=this.hitmarkerKind==="kill"?"#ff4d6d":"#f59e0b",n.lineWidth=3.2;let g=13;n.beginPath(),n.moveTo(l-g,h-g),n.lineTo(l-4,h-4),n.moveTo(l+g,h-g),n.lineTo(l+4,h-4),n.moveTo(l-g,h+g),n.lineTo(l-4,h+4),n.moveTo(l+g,h+g),n.lineTo(l+4,h+4),n.stroke(),n.restore()}}render(t,e,n){this.loadMap(e,t.isTV),this.ingestEvents(t.snap.events,t.isTV),this.updateParticles(n);let i=new Set(t.snap.takenLoot??[]),r=t.snap.hotLootId??-1,a=t.now*.001,o=!1;for(let[c,l]of this.lootMeshes.entries()){let h=i.has(c);if(l.group.visible=!h,!h){let d=c===t.nearLootId,f=c===r;l.group.position.y=l.baseY+Math.sin(a*2.8+c)*(f?.09:.05),l.group.rotation.y=a*(f?2.1:1.1)+c,l.ring.scale.setScalar(f?1.55+Math.sin(a*6)*.18:d?1.45+Math.sin(a*7)*.14:.85);let u=l.ring.material;u.color.setHex(f||l.points===3?16638023:4906624),u.opacity=f||d?.96:.34,f&&this.hotBeam&&(this.hotBeam.visible=!0,this.hotBeam.position.set(l.group.position.x,l.baseY-.1,l.group.position.z),this.hotBeam.rotation.y=a*1.4,o=!0)}}!o&&this.hotBeam&&(this.hotBeam.visible=!1),this.fireLight&&(this.fireLight.intensity=2.6+Math.sin(a*14)*.45+Math.cos(a*23)*.25);for(let c=0;c<this.flames.length;c++){let l=this.flames[c];l.scale.y=.8+Math.sin(a*16+c*2.1)*.3,l.scale.x=.88+Math.cos(a*13+c)*.14}if(this.treeLights.length>0){this.treeLights[0].rotation.y=a*1.4;for(let c=1;c<this.treeLights.length;c++){let l=.85+Math.sin(a*5+c*1.3)*.28;this.treeLights[c].scale.setScalar(l)}}for(let c=0;c<this.blinkLeds.length;c++)this.blinkLeds[c].visible=Math.sin(a*6+c*2.4)>-.35;if(this.snowPoints){let c=this.snowPoints.geometry.getAttribute("position");for(let l=0;l<c.count;l++){let h=c.getY(l)-n*.95,d=c.getX(l)+Math.sin(a+l)*n*.22;h<.1&&(h=7.5),c.setXY(l,d,h)}c.needsUpdate=!0}this.syncActors(t.snap.actors??[],n,a,t.snap.mySlot,t.isTV,t.thirdPerson,t.localPose),this.updateCamera(t,e,n),this.renderer.render(this.scene,this.camera),this.drawOverlay(t,e)}dispose(){this.resizeObs.disconnect(),this.renderer.dispose()}};var Ke=document.getElementById("app"),xn=s=>s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Gi="",ve=null,tt=null,ki=!1,fr=!0,Ss=!0,pr=!0,mr=!0,Io="christmas",vi=localStorage.getItem("an_color")||je[0],Hi=localStorage.getItem("an_nick")||"",cc=null,xr=0,_r=0,hc=-1,uc="",Du="info",Nu=0,dc="",fc=0,Wn=null,Ye=null,gr=0,qt={x:0,z:0,yaw:0,pitch:-.06,spd:0,initialized:!1},Cu=0,pc=0,Co=0,Iu=null;function rn(s,t=2400){let e=document.getElementById("toast");e||(e=document.createElement("div"),e.id="toast",document.body.appendChild(e)),e.textContent=s,e.classList.add("on"),cc&&clearTimeout(cc),cc=setTimeout(()=>e?.classList.remove("on"),t)}function yi(s,t="info",e=2600){uc=s,Du=t,Nu=performance.now()+e}function Pu(s,t=520){dc=s,fc=performance.now()+t}async function Uu(){try{"wakeLock"in navigator&&!Iu&&(Iu=await navigator.wakeLock.request("screen"))}catch{}}function Es(){if(gr&&cancelAnimationFrame(gr),gr=0,Wt.stopBgm(),Ye?.destroy(),Ye=null,Wn?.dispose(),Wn=null,qt.initialized=!1,document.pointerLockElement)try{document.exitPointerLock()}catch{}}function yr(){Es(),ve?.close(),ve=null,tt=null,ki=!1,xr=0,_r=0,history.replaceState(null,"","/"),vr()}function Sg(s){if(!window.qrcode)return"";try{let t=window.qrcode(0,"M");return t.addData(s),t.make(),t.createSvgTag(6,2)}catch{return""}}function Eg(s,t,e,n){let i=Ti(s,t);for(let r of i.zones)if(Math.abs(e-r.x)<=r.w&&Math.abs(n-r.z)<=r.d)return r.name;return s==="christmas"?"\u8056\u8A95\u6A39\u5927\u5EF3":s==="office"?"\u4E2D\u592E\u8FA6\u516C\u5340":"\u4E3B\u901A\u9053"}function vr(){Es(),Gi="home",Ke.innerHTML=`
    <div class="shell home">
      <div class="snow-bg" aria-hidden="true"></div>
      <header class="brand">
        <div class="badge-pill">\u{1F384} \u8056\u8A95\u6D3E\u5C0D\u7248 \xB7 STEAL OR DIE</div>
        <h1 class="title">\u626E\u5622\u5927\u4F5C\u6230</h1>
        <p class="subtitle">ACT NORMAL \xB7 \u96FB\u8996\u5C0E\u64AD\u7747\u6232 \xD7 \u624B\u6A5F\u6DF7\u5165\u4EBA\u7FA4\u5077\u5622\u6697\u6BBA</p>
      </header>

      <div class="home-actions">
        <button class="btn primary big" id="btn-host">
          <span class="ico">\u{1F4FA}</span>
          <span>\u958B\u623F\u6295\u5F71\uFF08\u96FB\u8996\u4E3B\u6301\uFF09</span>
        </button>
        <button class="btn secondary big" id="btn-join">
          <span class="ico">\u{1F4F1}</span>
          <span>\u624B\u6A5F\u52A0\u5165\u623F\u9593</span>
        </button>
        <div class="solo-row">
          <button class="btn ghost" id="btn-solo">\u{1F3AE} \u55AE\u4EBA\u8A66\u73A9\uFF08\u5C0D AI\uFF09</button>
          <button class="btn ghost" id="btn-tvdemo">\u{1F440} \u96FB\u8996\u7747\u6232\u8A66\u73A9</button>
          <button class="btn ghost" id="btn-rules">\u{1F4D6} \u9EDE\u73A9\uFF1F</button>
        </div>
      </div>

      <div class="map-preview-strip">
        ${["christmas","office","gas"].map(s=>`
          <button class="map-chip ${Io===s?"active":""}" data-map="${s}">
            <strong>${s==="christmas"?"\u{1F384}":s==="office"?"\u{1F3E2}":"\u26FD"} ${hn[s].name}</strong>
            <span>${hn[s].subtitle}</span>
          </button>`).join("")}
      </div>
    </div>
  `,Ke.querySelectorAll(".map-chip").forEach(s=>{s.onclick=()=>{Wt.unlock(),Io=s.dataset.map,vr()}}),document.getElementById("btn-host").onclick=()=>{Wt.unlock(),wg()},document.getElementById("btn-join").onclick=()=>{Wt.unlock(),Fu("")},document.getElementById("btn-solo").onclick=()=>{Wt.unlock(),Lu("player")},document.getElementById("btn-tvdemo").onclick=()=>{Wt.unlock(),Lu("host")},document.getElementById("btn-rules").onclick=()=>Tg()}function Tg(){let s=document.createElement("dialog");s.className="modal",s.innerHTML=`
    <h2>\u{1F4D6} Act Normal: Steal or Die \u73A9\u6CD5</h2>
    <ul class="rules-list">
      <li><b>\u5168\u54E1\u540C\u6B3E\u8CD3\u5BA2\u5916\u8868</b>\uFF1A\u771F\u4EBA\u540C NPC \u5171\u7528\u540C\u4E00\u5957\u9020\u578B\uFF0C\u9760\u884C\u8DEF\u7BC0\u594F\u3001\u505C\u9813\u540C\u5077\u5622\u7834\u7DBB\u8A8D\u4EBA\uFF01</li>
      <li><b>\u6BCF 60 \u79D2\u6DD8\u6C70\u6700\u4F4E\u5206</b>\uFF1A\u5206\u6578\u5B8C\u5168\u96B1\u85CF\uFF01\u5468\u570D\u5077\u7DA0\u8272\u767C\u5149\u7269\u54C1\uFF08+1/+2/+3\u5206\uFF09\uFF0C\u6436<b>\u{1F525} \u7126\u9EDE\u5927\u734E\u5149\u67F1</b>\u984D\u5916 +1 \u5206\uFF01\u592A\u8010\u5514\u5077\u6703\u5439\u53E3\u54E8\u9732\u9921\u3002</li>
      <li><b>\u6697\u85CF\u624B\u69CD \uFF0B \u8FD1\u8EAB\u6697\u6BBA</b>\uFF1A\u8D77\u624B 2 \u767C\u5B50\u5F48\uFF08\u6BCF\u5077 6 \u5206\u88DC 1 \u767C\uFF09\uFF0B\u8FD1\u8EAB\u5315\u9996\u3002<b>\u26A0\uFE0F \u8AA4\u6BBA\u7121\u8F9C NPC \u6703\u5373\u6263 2 \u5206\u3001\u7981\u6B66\u6E1B\u901F\u517C\u5168\u5834\u7D05\u8272\u66DD\u5149 5 \u79D2\uFF01</b></li>
      <li><b>\u6D41\u66A2\u591A\u9EDE\u89F8\u63A7</b>\uFF1A\u5DE6\u624B\u96A8\u610F\u6383\u63A7\u6D6E\u52D5\u6416\u687F\uFF08\u5167\u5708\uFF1DNPC \u6B65\u901F\uFF09\uFF0C\u53F3\u624B\u540C\u6642\u8F49\u8996\u89D2\u3001\u5077\u5622\u3001\u958B\u69CD\u3001\u6536\u69CD\u6216\u9EDE\u4E00\u4E0B\u958B\u95DC\u5954\u8DD1\uFF01</li>
      <li><b>\u96FB\u8996\u81EA\u52D5\u5C0E\u64AD</b>\uFF1A\u96FB\u8996\u4E0A\u5E1D\u8996\u89D2\u982D\u9802\u986F\u793A\u5F69\u8272\u540D\u724C\uFF0B\u5BE6\u6642\u52D5\u4F5C\u6A19\u7C64\uFF0C\u767C\u751F\u6697\u6BBA\uFF0F\u6DD8\u6C70\u81EA\u52D5\u62C9\u8FD1\u93E1\u982D\u6253\u805A\u5149\u71C8\uFF01</li>
    </ul>
    <button class="btn primary" id="close-rules">\u660E\u767D\uFF01\u5373\u523B\u958B\u73A9</button>
  `,document.body.appendChild(s),s.showModal(),s.querySelector("#close-rules").addEventListener("click",()=>{s.close(),s.remove()}),s.addEventListener("click",t=>{t.target===s&&(s.close(),s.remove())})}function Fu(s){Es(),Gi="join",Ke.innerHTML=`
    <div class="shell center">
      <form class="card join-card" id="join-form">
        <div class="card-head">
          <button type="button" class="icon-btn" id="back-home">\u2190</button>
          <h2>\u{1F4F1} \u52A0\u5165\u623F\u9593</h2>
        </div>

        <label class="field">
          <span>4 \u4F4D\u623F\u865F</span>
          <input id="inp-code" required maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="\u4F8B\u5982 K7MP" value="${xn(s)}" />
        </label>

        <label class="field">
          <span>\u4F60\u5605\u66B1\u7A31\uFF08\u6703\u986F\u793A\u55BA\u96FB\u8996\u982D\u9802\uFF09</span>
          <input id="inp-nick" required maxlength="10" autocomplete="off" placeholder="\u8F38\u5165\u540D\u5B57" value="${xn(Hi)}" />
        </label>

        <div class="field">
          <span>\u63C0\u4F60\u5605\u540D\u724C\u984F\u8272</span>
          <div class="color-row">
            ${je.map(e=>`<button type="button" class="swatch ${e===vi?"active":""}" data-color="${e}" style="background:${e}"></button>`).join("")}
          </div>
        </div>

        <button type="submit" class="btn primary big">\u{1F680} \u7ACB\u5373\u5165\u5834</button>
      </form>
    </div>
  `,document.getElementById("back-home").onclick=()=>vr(),Ke.querySelectorAll(".swatch").forEach(e=>{e.onclick=()=>{vi=e.dataset.color,Ke.querySelectorAll(".swatch").forEach(n=>n.classList.remove("active")),e.classList.add("active")}});let t=document.getElementById("join-form");t.onsubmit=e=>{e.preventDefault(),Wt.unlock();let n=document.getElementById("inp-code").value.trim().toUpperCase(),i=document.getElementById("inp-nick").value.trim();if(n.length<4){rn("\u8ACB\u8F38\u5165 4 \u4F4D\u623F\u865F");return}if(!i){rn("\u8ACB\u8F38\u5165\u66B1\u7A31");return}Hi=i;try{localStorage.setItem("an_nick",i),localStorage.setItem("an_color",vi)}catch{}Po(n,{role:"player",name:i,color:vi,token:localStorage.getItem(`an_tok_${n}`)||void 0})}}async function wg(){rn("\u5EFA\u7ACB\u623F\u9593\u4E2D\u2026");try{let s=await fetch("/api/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({mapId:Io})}),t=await s.json();if(!s.ok||!t.code||!t.hostToken){rn(t.error||"\u958B\u623F\u5931\u6557\uFF0C\u8ACB\u518D\u8A66");return}try{sessionStorage.setItem(`an_host_${t.code}`,t.hostToken)}catch{}Po(t.code,{role:"host",token:t.hostToken})}catch{rn("\u9023\u7DDA\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u7D61")}}function Po(s,t){ve?.close(),ki=!1,xr=0,_r=0,Uu(),ve=new wr(s,t,{onWelcome:e=>{try{e.role==="host"?sessionStorage.setItem(`an_host_${e.code}`,e.token):(localStorage.setItem(`an_tok_${e.code}`,e.token),history.replaceState(null,"",`/?room=${e.code}`))}catch{}},onState:e=>Ou(e),onError:e=>{rn(e,3200),tt||vr()},onStatus:e=>{let n=document.getElementById("conn-dot");n&&n.classList.toggle("off",!e)}})}function Lu(s){ve?.close(),ki=!0,xr=0,_r=0,Uu(),ve=new Ar({mapId:Io,role:s,playerName:Hi||"\u4F60",botCount:s==="host"?5:4},t=>Ou(t))}function Ou(s){let t=tt?.phase;if(tt=s,!tt.host&&tt.self?.feedback&&tt.self.feedback.id!==_r){_r=tt.self.feedback.id;let e=tt.self.feedback;e.kind==="bad"?(Wt.penalty(),yi(e.text,"bad",3400),Pu("bad",650),Wn?.triggerShake(.35),Wn?.triggerHitmarker("bad")):(yi(e.text,"ok",2800),Pu("good",480),Wn?.triggerHitmarker("kill"))}if(tt.events)for(let e of tt.events)e.id<=xr||(xr=e.id,Ag(e,tt));tt.phase==="lobby"?(t&&t!=="lobby"&&Es(),Rg(tt)):tt.phase==="countdown"||tt.phase==="play"?(Gi!=="arena"&&Cg(tt),Ig(tt)):tt.phase==="result"&&(t!=="result"&&(Wt.stopBgm(),Wt.victory(),Es()),Pg(tt))}function Ag(s,t){let e=t.mySlot!==void 0?t.actors?.[t.mySlot]:void 0,n=!t.host&&e?Qe(e.x,e.z,s.x,s.z):0,i=t.host?.9:Ne(1-n/15,.14,1);s.type==="steal"?((t.host||n<=wt.STEAL_SOUND_RANGE)&&Wt.steal(s.points||1,i,!!s.hot),t.host&&(s.hot||(s.points??0)>=3)&&yi(s.hot?`\u{1F525} ${s.actorName} \u6436\u8D70\u7126\u9EDE\u5927\u734E\u300C${s.itemLabel}\u300D(+${s.points})\uFF01`:`\u{1F48E} ${s.actorName} \u5077\u8D70 ${s.itemLabel} (+${s.points})\uFF01`,"hot",2600)):s.type==="whistle"?(t.host||n<=wt.WHISTLE_SOUND_RANGE)&&Wt.whistle(i):s.type==="shoot"?(Wt.gunshot(i),!t.host&&n<6&&Wn?.triggerShake(.14)):s.type==="stab"?(t.host||n<=6.5)&&Wt.stab(i):s.type==="kill"?(s.weapon==="stab"?(t.host||n<=8)&&Wt.stab(i):Wt.gunshot(i),Wt.kill(),t.host?yi(s.weapon==="stab"?`\u{1F52A} ${s.actorName} \u8FD1\u8EAB\u6697\u6BBA\u5497 ${s.targetName}\uFF01`:`\u{1F480} ${s.actorName} \u4E00\u69CD\u6DD8\u6C70\u5497 ${s.targetName}\uFF01`,"kill",3200):yi(`\u{1F480} ${s.targetName||"\u6709\u4EBA"} \u88AB\u6DD8\u6C70\u51FA\u5C40\uFF01`,"kill",2600)):s.type==="npc_kill"?(s.weapon==="stab"?(t.host||n<=7)&&Wt.stab(i):Wt.gunshot(i),t.host&&(Wt.penalty(),yi(`\u{1F605} ${s.actorName} \u6BBA\u932F\u7121\u8F9C NPC\uFF01${s.points?`\u6263 ${s.points} \u5206 \xB7 `:""}\u7981\u6B66 5 \u79D2`,"bad",2800))):s.type==="elim"?(Wt.elim(),yi(`\u23F0 60 \u79D2\u6DD8\u6C70\uFF01${s.targetName} \u5206\u6578\u6700\u4F4E\u51FA\u5C40\uFF01`,"kill",3800)):s.type==="tie"&&(Wt.tick(!0),yi("\u2696\uFE0F 60 \u79D2\u7D50\u7B97\u540C\u5206\uFF01\u5168\u54E1\u9A5A\u96AA\u7559\u4F4E\uFF01","info",2800))}function Rg(s){Gi="lobby";let t=`${location.origin}/?room=${s.code}`;if(s.host){let n=s.players.length+s.botFill>=wt.MIN_PLAYERS;Ke.innerHTML=`
      <div class="shell lobby-tv">
        <div class="lobby-top">
          <div class="brand-mini">\u{1F384} \u626E\u5622\u5927\u4F5C\u6230 \xB7 <strong>STEAL OR DIE</strong></div>
          <div class="top-controls">
            <span class="conn-pill"><i id="conn-dot"></i>\u9023\u7DDA\u4E2D</span>
            <button class="btn small ghost" id="btn-full">\u26F6 \u5168\u87A2\u5E55</button>
            <button class="btn small ghost" id="btn-exit">\u96E2\u958B</button>
          </div>
        </div>

        <div class="lobby-grid">
          <section class="panel qr-panel">
            <h2>\u624B\u6A5F\u6383\u78BC\u5165\u5834</h2>
            <div class="qr-box">${Sg(t)}</div>
            <div class="room-code-big">${s.code}</div>
            <p class="url-hint">${xn(t)}</p>
            <button class="btn small ghost" id="btn-copy">\u{1F4CB} \u8907\u88FD\u9023\u7D50</button>
          </section>

          <section class="panel setup-panel">
            <div class="setup-header">
              <h2>\u5DF2\u5165\u5834\u73A9\u5BB6 <em>${s.players.length} / ${s.cap}</em></h2>
              <span class="size-badge">${s.players.length+s.botFill<=4?"\u7CBE\u7C21\u5730\u5716":"\u5B8C\u6574\u5927\u5730\u5716"}</span>
            </div>

            <div class="player-grid">
              ${s.players.length===0?'<div class="empty-slot">\u7B49\u670B\u53CB\u7528\u624B\u6A5F\u6383\u78BC\u52A0\u5165\u2026\uFF08\u6216\u958B AI \u88DC\u4F4D\u5373\u73A9\uFF09</div>':s.players.map(i=>`
                  <div class="p-card" style="border-color:${i.color}">
                    <span class="p-dot" style="background:${i.color}"></span>
                    <strong>${xn(i.name)}</strong>
                    ${i.connected?"":'<span class="away">\u65B7\u7DDA</span>'}
                    <button class="kick-btn" data-kick="${i.id}" title="\u8E22\u8D70">\u2715</button>
                  </div>`).join("")}
            </div>

            <div class="cfg-section">
              <div class="cfg-label">\u63C0\u5834\u5730</div>
              <div class="seg-row">
                ${["christmas","office","gas"].map(i=>`<button class="seg ${s.mapId===i?"active":""}" data-map="${i}">${i==="christmas"?"\u{1F384}":i==="office"?"\u{1F3E2}":"\u26FD"} ${hn[i].name}</button>`).join("")}
              </div>

              <div class="cfg-split">
                <div>
                  <div class="cfg-label">\u4EBA\u6578\u4E0A\u9650\uFF1A<b>${s.cap} \u4EBA</b></div>
                  <div class="seg-row">
                    ${[4,7,10].map(i=>`<button class="seg ${s.cap===i?"active":""}" data-cap="${i}">${i}\u4EBA</button>`).join("")}
                  </div>
                </div>
                <div>
                  <div class="cfg-label">AI \u88DC\u4F4D\uFF1A<b>${s.botFill} \u500B</b></div>
                  <div class="seg-row">
                    ${[0,2,4].map(i=>`<button class="seg ${s.botFill===i?"active":""}" data-bot="${i}">${i===0?"\u7121":"+"+i}</button>`).join("")}
                  </div>
                </div>
              </div>
            </div>

            <button class="btn primary big start-btn" id="btn-start" ${n?"":"disabled"}>
              ${n?"\u{1F525} \u958B\u59CB\u904A\u6232\uFF08Steal or Die\uFF09":"\u81F3\u5C11\u8981 2 \u4EBA\u5148\u53EF\u4EE5\u958B\u59CB"}
            </button>
          </section>
        </div>
      </div>
    `,document.getElementById("btn-exit").onclick=()=>yr(),document.getElementById("btn-full").onclick=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},document.getElementById("btn-copy").onclick=()=>{navigator.clipboard?.writeText(t).then(()=>rn("\u5DF2\u8907\u88FD\u9023\u7D50\uFF01")).catch(()=>rn(t))},document.getElementById("btn-start").onclick=()=>{Wt.unlock(),ve?.send({type:"start"})},Ke.querySelectorAll("[data-map]").forEach(i=>{i.onclick=()=>ve?.send({type:"config",mapId:i.dataset.map})}),Ke.querySelectorAll("[data-cap]").forEach(i=>{i.onclick=()=>ve?.send({type:"config",cap:Number(i.dataset.cap)})}),Ke.querySelectorAll("[data-bot]").forEach(i=>{i.onclick=()=>ve?.send({type:"config",botFill:Number(i.dataset.bot)})}),Ke.querySelectorAll("[data-kick]").forEach(i=>{i.onclick=()=>ve?.send({type:"kick",playerId:i.dataset.kick})});return}let e=s.players.find(n=>n.id===s.me);Ke.innerHTML=`
    <div class="shell center">
      <div class="card phone-lobby">
        <div class="room-pill">\u623F\u9593 ${s.code} \xB7 ${hn[s.mapId].name}</div>
        <h2>\u5DF2\u52A0\u5165\u623F\u9593\uFF01</h2>
        <p class="wait-hint">\u671B\u5BE6\u96FB\u8996\u756B\u9762\uFF0C\u7B49\u4E3B\u6301\u958B\u6CE2\u2026</p>

        <div class="my-badge" style="border-color:${e?.color||vi}">
          <span class="p-dot" style="background:${e?.color||vi}"></span>
          <strong>${xn(e?.name||Hi)}</strong>
        </div>

        <div class="color-row compact">
          ${je.map(n=>`<button type="button" class="swatch ${n===e?.color?"active":""}" data-pcolor="${n}" style="background:${n}"></button>`).join("")}
        </div>

        <div class="mini-roster">
          ${s.players.map(n=>`<span class="mini-tag" style="border-color:${n.color}">${xn(n.name)}</span>`).join("")}
        </div>

        <button class="btn ghost small" id="btn-leave-p">\u96E2\u958B\u623F\u9593</button>
      </div>
    </div>
  `,document.getElementById("btn-leave-p").onclick=()=>yr(),Ke.querySelectorAll("[data-pcolor]").forEach(n=>{n.onclick=()=>{let i=n.dataset.pcolor;vi=i;try{localStorage.setItem("an_color",i)}catch{}ve?.send({type:"profile",name:e?.name||Hi,color:i})}})}function bs(s,t){s&&s.addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),Wt.unlock(),t()})}function Cg(s){Es(),Gi="arena",hc=-1,Co=0;let t=s.host;Ke.innerHTML=`
    <div class="arena-wrap ${t?"tv-mode":"phone-mode"}" id="arena-wrap">
      <canvas id="gl-canvas"></canvas>
      <canvas id="fx-canvas"></canvas>
      <div class="vignette" id="hud-vignette"></div>

      <div class="hud-top">
        <div class="hud-left">
          ${t?`<div class="pill strong">\u{1F4FA} ${hn[s.mapId].name}</div>
                 <div class="pill" id="hud-alive">\u5B58\u6D3B ${s.aliveCount} \u4EBA</div>`:`<div class="pill score-pill" id="hud-score">\u{1F4B0} 0 \u5206</div>
                 <div class="pill ammo-pill" id="hud-ammo">\u{1F52B} \u25CF\u25CF</div>
                 <div class="pill zone-pill" id="hud-zone">\u{1F384} \u63A2\u7D22\u4E2D</div>`}
        </div>

        <div class="hud-center">
          <div class="elim-clock" id="hud-clock">
            <span class="lbl">\u6DD8\u6C70\u5012\u6578</span>
            <strong id="clock-num">60s</strong>
          </div>
        </div>

        <div class="hud-right">
          ${t?`<button class="pill btn-pill" id="btn-names">\u{1F3F7}\uFE0F \u540D\u724C ${fr?"\u958B":"\u95DC"}</button>
                 <button class="pill btn-pill" id="btn-dir">\u{1F3A5} \u5C0E\u64AD ${pr?"\u958B":"\u95DC"}</button>
                 <button class="pill btn-pill" id="btn-danger">\u26A0\uFE0F \u6230\u6CC1 ${Ss?"\u958B":"\u95DC"}</button>`:`<div class="pill alive-mini" id="hud-alive-p">\u{1F464} ${s.aliveCount}</div>
                 <button class="pill btn-pill" id="btn-cam">${mr?"3P":"1P"}</button>`}
          <button class="pill btn-pill" id="btn-bgm" title="\u80CC\u666F\u97F3\u6A02">${Wt.bgmMuted?"\u{1F507}\u{1F3B5}":"\u{1F3B5}"}</button>
          <button class="pill btn-pill" id="btn-mute" title="\u97F3\u6548">${Wt.muted?"\u{1F507}":"\u{1F50A}"}</button>
          <button class="pill btn-pill" id="btn-quit">\u2715</button>
        </div>
      </div>

      <div class="banner-box" id="hud-banner"></div>
      <div class="countdown-overlay" id="hud-countdown"></div>
      <div class="whistle-warn" id="hud-whistle"></div>

      ${t?`<div class="tv-feed" id="tv-feed"></div>
             <div class="tv-roster" id="tv-roster"></div>`:`<div class="spectate-bar" id="spectate-bar" hidden></div>
             <div class="phone-controls" id="phone-controls">
               <div class="stick-pad" id="stick-pad">
                 <div class="stick-ring" id="stick-ring">
                   <div class="stick-pace-ring"></div>
                   <div class="stick-knob" id="stick-knob"></div>
                 </div>
                 <div class="stamina-wrap"><div class="stamina-fill" id="stamina-fill"></div></div>
               </div>

               <div class="act-cluster">
                 <button class="act-btn holster" id="act-holster" hidden>\u2B07\uFE0F<small>\u6536\u69CD</small></button>
                 <button class="act-btn sprint" id="act-sprint">\u{1F3C3}<small id="sprint-lbl">\u5954\u8DD1</small></button>
                 <button class="act-btn stab" id="act-stab">\u{1F52A}<small id="stab-lbl">\u523A\u6BBA</small></button>
                 <button class="act-btn gun" id="act-gun">\u{1F52B}<small id="gun-lbl">\u62D4\u69CD</small></button>
                 <button class="act-btn steal" id="act-steal">\u{1F48E}<small id="steal-lbl">\u5077\u53D6</small></button>
               </div>
             </div>`}
    </div>
  `;let e=document.getElementById("gl-canvas"),n=document.getElementById("fx-canvas");if(Wn=new Ro(e,n),Wt.startBgm(s.mapId,t),document.getElementById("btn-bgm").onclick=()=>{Wt.unlock();let i=Wt.toggleBgm();document.getElementById("btn-bgm").textContent=i?"\u{1F507}\u{1F3B5}":"\u{1F3B5}"},document.getElementById("btn-mute").onclick=()=>{Wt.unlock();let i=Wt.toggleMute();document.getElementById("btn-mute").textContent=i?"\u{1F507}":"\u{1F50A}"},document.getElementById("btn-quit").onclick=()=>{ki?yr():s.host?ve?.send({type:"lobby"}):yr()},t)document.getElementById("btn-names").onclick=()=>{fr=!fr,document.getElementById("btn-names").textContent=`\u{1F3F7}\uFE0F \u540D\u724C ${fr?"\u958B":"\u95DC"}`},document.getElementById("btn-dir").onclick=()=>{pr=!pr,document.getElementById("btn-dir").textContent=`\u{1F3A5} \u5C0E\u64AD ${pr?"\u958B":"\u95DC"}`},document.getElementById("btn-danger").onclick=()=>{Ss=!Ss,document.getElementById("btn-danger").textContent=`\u26A0\uFE0F \u6230\u6CC1 ${Ss?"\u958B":"\u95DC"}`};else{let i=()=>{mr=!mr;let u=document.getElementById("btn-cam");u&&(u.textContent=mr?"3P":"1P")};bs(document.getElementById("btn-cam"),i);let r=()=>{if(!tt||tt.phase!=="play"||!tt.self?.alive)return;let u=Ti(tt.mapId,tt.mapSize),g=ws(u,qt.x,qt.z,qt.yaw,new Set(tt.takenLoot??[]));g>=0?ve?.send({type:"steal",lootId:g}):rn("\u884C\u8FD1\u767C\u5149\u7269\u54C1\u5148\u5077\u5230\uFF01",1100)},a=()=>{if(!tt||tt.phase!=="play"||!tt.self?.alive)return;if(tt.self.penaltyIn>0){rn(`\u8AA4\u6BBA\u61F2\u7F70\u4E2D\uFF01\u7981\u6B66\u5269\u9918 ${Math.ceil(tt.self.penaltyIn/1e3)} \u79D2`,1200);return}if(tt.self.stabReadyIn>0)return;let u=Lo(tt,wt.STAB_RANGE,wt.STAB_CONE_RAD);ve?.send({type:"stab",yaw:qt.yaw,targetSlot:u>=0?u:void 0})},o=()=>{if(!tt||tt.phase!=="play"||!tt.self?.alive)return;if(tt.self.penaltyIn>0){rn(`\u8AA4\u6BBA\u61F2\u7F70\u4E2D\uFF01\u7981\u6B66\u5269\u9918 ${Math.ceil(tt.self.penaltyIn/1e3)} \u79D2`,1200);return}if(tt.self.ammo<=0){rn("\u5187\u5B50\u5F48\uFF01\u5077\u6EFF 6 \u5206\u81EA\u52D5\u88DC 1 \u767C\uFF0C\u6216\u7528\u8FD1\u8EAB\u523A\u6BBA",1500);return}if(!tt.self.weaponDrawn){Wt.draw(),ve?.send({type:"draw",drawn:!0});return}if(tt.self.shootReadyIn>0)return;let u=Lo(tt,wt.SHOOT_RANGE,.22);Wn?.triggerShake(.2),ve?.send({type:"shoot",yaw:qt.yaw,targetSlot:u>=0?u:void 0})},c=()=>{!tt||tt.phase!=="play"||!tt.self?.alive||tt.self.weaponDrawn&&(Wt.holster(),ve?.send({type:"draw",drawn:!1}))},l=()=>{if(!tt||tt.phase!=="play"||!tt.self?.alive||tt.self.penaltyIn>0)return;let u=!tt.self.weaponDrawn;u&&tt.self.ammo<=0||(u?Wt.draw():Wt.holster(),ve?.send({type:"draw",drawn:u}))},h=document.getElementById("arena-wrap"),d=document.getElementById("stick-ring"),f=document.getElementById("stick-knob");Ye=new Er(h,d,f,{onSteal:r,onStab:a,onGunPrimary:o,onGunToggle:l,onCamToggle:i}),bs(document.getElementById("act-steal"),r),bs(document.getElementById("act-stab"),a),bs(document.getElementById("act-gun"),o),bs(document.getElementById("act-holster"),c),bs(document.getElementById("act-sprint"),()=>{if(Ye){if(tt?.self&&tt.self.penaltyIn>0){Ye.sprintToggle=!1,rn("\u8AA4\u6BBA\u66B4\u9732\u671F\u9593\u5514\u53EF\u4EE5\u5954\u8DD1\uFF01",1100);return}Ye.sprintToggle=!Ye.sprintToggle}})}pc=performance.now(),gr=requestAnimationFrame(Bu)}function Lo(s,t,e){let n=Ti(s.mapId,s.mapSize),i=-1,r=t;for(let a of s.actors??[]){if(!a.alive||a.i===s.mySlot)continue;let o=Qe(qt.x,qt.z,a.x,a.z);if(o>r)continue;let c=Math.atan2(a.x-qt.x,a.z-qt.z),l=Math.max(e,Math.atan2(.45,Math.max(.5,o)));Math.abs(Ce(c-qt.yaw))<=l&&qn(n.boxes,qt.x,qt.z,a.x,a.z,!0)&&(i=a.i,r=o)}return i}function Bu(s){if(Gi!=="arena"||!tt||!Wn)return;gr=requestAnimationFrame(Bu);let t=Ne((s-pc)/1e3,.001,.06);pc=s;let e=Ti(tt.mapId,tt.mapSize),n=!1;if(!tt.host&&tt.mySlot!==void 0){let l=tt.actors?.find(h=>h.i===tt.mySlot);if(l&&!qt.initialized)qt.x=l.x,qt.z=l.z,qt.yaw=l.yaw,qt.pitch=-.08,qt.initialized=!0;else if(l&&tt.self?.alive&&tt.phase==="play"&&Ye){let h=Ye.sample(t);Ye.applyLook(qt,h);let d=tt.self.penaltyIn>0;(d||tt.self.stamina<=2)&&Ye.sprintToggle&&(Ye.sprintToggle=!1);let f=!d&&h.sprint&&tt.self.stamina>2,u=d?wt.PLAYER_WALK_SPEED*.78:wt.PLAYER_WALK_SPEED,g=f?wt.PLAYER_SPRINT_SPEED:u,v=Math.hypot(h.moveX,h.moveZ),p=v>.04?g*Ne(v,0,1):0;n=f&&p>u+.2;let m=Math.sin(qt.yaw),y=Math.cos(qt.yaw),T=h.moveZ*m-h.moveX*y,M=h.moveZ*y+h.moveX*m,w=Math.hypot(T,M);w>.04&&p>.05?(Sr(e.boxes,e.halfW,e.halfD,qt,T/w*p*t,M/w*p*t),qt.spd=p,Co+=p*t,Co>=(n?1.15:1.35)&&(Co=0,Wt.footstep(n))):qt.spd=0,Qe(qt.x,qt.z,l.x,l.z)>2.2&&(qt.x=l.x,qt.z=l.z);let x=document.getElementById("hud-zone");x&&(x.textContent=`\u{1F4CD} ${Eg(tt.mapId,tt.mapSize,qt.x,qt.z)}`),s-Cu>=48&&(Cu=s,ve?.send({type:"move",x:+qt.x.toFixed(3),z:+qt.z.toFixed(3),yaw:+qt.yaw.toFixed(4),spd:+qt.spd.toFixed(2),sprint:f}))}}let i=!tt.host&&tt.self?.alive&&tt.phase==="play"?ws(e,qt.x,qt.z,qt.yaw,new Set(tt.takenLoot??[])):-1,r=!tt.host&&tt.self?.alive&&tt.self.weaponDrawn?Lo(tt,wt.SHOOT_RANGE,.22):-1,a=!tt.host&&tt.self?.alive&&tt.self.stabReadyIn<=0&&tt.self.penaltyIn<=0?Lo(tt,wt.STAB_RANGE,wt.STAB_CONE_RAD):-1;if(!tt.host&&tt.self?.alive){let l=Math.ceil((tt.self.penaltyIn||0)/1e3),h=document.getElementById("act-steal"),d=document.getElementById("steal-lbl");if(h&&d){let T=i>=0&&i===tt.hotLootId;h.classList.toggle("ready",i>=0),h.classList.toggle("hot",T);let M=i>=0?e.loot[i].points+(T?1:0):0;d.textContent=i>=0?`${T?"\u{1F525}":""}+${M} \u5077!`:"\u5077\u53D6"}let f=document.getElementById("act-stab"),u=document.getElementById("stab-lbl");if(f&&u){let T=Math.ceil((tt.self.stabReadyIn||0)/1e3);f.classList.toggle("ready",l<=0&&T<=0&&a>=0),f.classList.toggle("cooling",l>0||T>0),u.textContent=l>0?`\u7981\u6B66${l}s`:T>0?`${T}s`:"\u523A\u6BBA"}let g=document.getElementById("act-gun"),v=document.getElementById("gun-lbl");g&&v&&(g.classList.toggle("armed",l<=0&&tt.self.weaponDrawn),g.classList.toggle("ready",l<=0&&tt.self.weaponDrawn&&r>=0),g.classList.toggle("cooling",l>0||tt.self.ammo<=0),v.textContent=l>0?`\u7981\u6B66${l}s`:tt.self.ammo<=0?"\u5187\u5F48":tt.self.weaponDrawn?"\u958B\u69CD!":"\u62D4\u69CD");let p=document.getElementById("act-holster");p&&(p.hidden=!tt.self.weaponDrawn);let m=document.getElementById("act-sprint"),y=document.getElementById("sprint-lbl");m&&y&&Ye&&(m.classList.toggle("active",Ye.sprintToggle&&l<=0),m.classList.toggle("cooling",l>0),y.textContent=l>0?"\u6E1B\u901F":Ye.sprintToggle?"\u8DD1\u7DCA":"\u5954\u8DD1")}let o=document.getElementById("hud-vignette");if(o){let l=Math.max(0,Math.ceil((tt.nextElimAt-tt.now)/1e3)),h=tt.phase==="play"&&l<=10,d=!tt.host&&!!tt.self?.alive&&tt.self.penaltyIn>0,f=!tt.host&&!!tt.self?.alive&&tt.phase==="play"&&tt.self.whistleIn<=6e3,u=performance.now(),g=dc==="bad"&&u<fc,v=dc==="good"&&u<fc;o.classList.toggle("urgent",h&&!d&&!g),o.classList.toggle("penalty",d||g),o.classList.toggle("whistle",f&&!d&&!g),o.classList.toggle("good",v&&!d)}let c=document.getElementById("hud-banner");if(c){let l=performance.now()<Nu&&uc;c.textContent=l?uc:"",c.className=`banner-box ${l?"on":""} kind-${Du}`}Wn.render({snap:tt,isTV:tt.host,showTVNames:fr,showTVDanger:Ss,autoDirector:pr,thirdPerson:mr,sprinting:n,localPose:tt.host?void 0:qt,nearLootId:i,aimTargetSlot:r,stabTargetSlot:a,now:tt.now},e,t)}function Ig(s){let t=document.getElementById("hud-countdown");if(t)if(s.phase==="countdown"){let g=Math.max(1,Math.ceil((s.countdownEnd-s.now)/1e3));t.innerHTML=`<div class="cd-num">${g}</div><div class="cd-sub">${s.host?"\u{1F4FA} \u81EA\u52D5\u5C0E\u64AD\u5C31\u7DD2 \xB7 \u982D\u9802\u5F69\u8272\u540D\u724C\u5DF2\u958B\u555F":"\u{1F3AD} \u626E\u597D\u8CD3\u5BA2 \xB7 \u6436\u{1F525}\u7126\u9EDE\u5927\u734E \xB7 \u5514\u597D\u6BBA\u932F\u7121\u8F9C NPC\uFF01"}</div>`,t.classList.add("on")}else t.classList.remove("on");let e=Math.max(0,Math.ceil((s.nextElimAt-s.now)/1e3)),n=document.getElementById("clock-num"),i=document.getElementById("hud-clock"),r=s.phase==="play"&&e<=12;if(Wt.setBgmUrgent(r),n&&i&&(n.textContent=s.phase==="countdown"?"60s":`${e}s`,i.classList.toggle("urgent",s.phase==="play"&&e<=10),s.phase==="play"&&e!==hc&&e<=5&&e>0&&(hc=e,Wt.tick(!0))),s.host){let g=document.getElementById("hud-alive");g&&(g.textContent=`\u5B58\u6D3B ${s.aliveCount} / ${s.players.length}`);let v=new Set(s.dangerIds??[]),p=Ss&&s.phase==="play"&&e<=25,m=document.getElementById("tv-roster");m&&(m.innerHTML=s.players.map(T=>{let M=T.alive&&p&&v.has(T.id);return`<span class="tv-chip ${T.alive?"":"dead"} ${M?"danger":""}" style="border-color:${T.color}"><i style="background:${T.color}"></i>${xn(T.name)}${M?" \u26A0\uFE0F":""}</span>`}).join(""));let y=document.getElementById("tv-feed");if(y&&s.events){let T=s.events.slice(-5).reverse().map(M=>{let w=M.type==="steal"?`${M.hot?"\u{1F525}":"\u{1F48E}"} ${M.actorName} \u5077\u5497 ${M.itemLabel} (+${M.points})`:M.type==="kill"?`${M.weapon==="stab"?"\u{1F52A}":"\u{1F480}"} ${M.actorName} \u6DD8\u6C70\u5497 ${M.targetName}\uFF01`:M.type==="npc_kill"?`\u274C ${M.actorName} \u6BBA\u932F\u7121\u8F9C NPC${M.points?` (-${M.points}\u5206)`:""}`:M.type==="whistle"?`\u{1F3B5} ${M.actorName} \u592A\u8010\u5514\u5077\u5FCD\u5514\u4F4F\u5439\u53E3\u54E8`:M.type==="elim"?`\u23F0 60\u79D2\u6DD8\u6C70\uFF1A${M.targetName} \u6700\u4F4E\u5206\u51FA\u5C40\uFF01`:M.type==="tie"?"\u2696\uFE0F \u76E4\u9EDE\u540C\u5206\uFF0C\u5168\u54E1\u9A5A\u96AA\u7559\u4F4E\uFF01":`\u{1F52B} ${M.actorName} \u958B\u5497\u4E00\u69CD`;return`<div class="feed-row type-${M.type}">${xn(w)}</div>`}).join("");y.innerHTML=T||'<div class="feed-row muted">\u{1F440} \u7559\u610F\u908A\u500B\u884C\u8DEF\u6700\u53EF\u7591\u3001\u908A\u500B\u53BB\u6436\u{1F525}\u7126\u9EDE\u5927\u734E\u2026</div>'}return}let a=s.self;if(!a)return;let o=document.getElementById("hud-score");o&&(o.textContent=`\u{1F4B0} ${a.score} \u5206`);let c=document.getElementById("hud-ammo");if(c){let g=wt.AMMO_REFILL_SCORE-a.score%wt.AMMO_REFILL_SCORE,v=`${"\u25CF".repeat(a.ammo)}${"\u25CB".repeat(Math.max(0,a.maxAmmo-a.ammo))}`;c.textContent=a.ammo<a.maxAmmo?`\u{1F52B} ${v} (+${g}\u5206\u88DC\u5F48)`:`\u{1F52B} ${v}`}let l=document.getElementById("hud-alive-p");l&&(l.textContent=`\u{1F464} ${s.aliveCount}`);let h=document.getElementById("stamina-fill");h&&(h.style.width=`${a.stamina}%`);let d=document.getElementById("hud-whistle");if(d){let g=Math.ceil(a.whistleIn/1e3),v=Math.ceil(a.penaltyIn/1e3);s.phase==="play"&&a.alive&&v>0?(d.textContent=`\u{1F6A8} \u8AA4\u6BBA NPC \u66DD\u5149\u4E2D\uFF01\u7981\u6B66\u6E1B\u901F ${v} \u79D2`,d.className="whistle-warn on bad"):s.phase==="play"&&a.alive&&g<=6?(d.textContent=`\u{1F3B5} ${g} \u79D2\u5F8C\u5439\u53E3\u54E8\u9732\u9921\uFF01\u5FEB\u53BB\u5077\u5622`,d.className="whistle-warn on"):(d.textContent="",d.className="whistle-warn")}let f=document.getElementById("phone-controls"),u=document.getElementById("spectate-bar");f&&u&&(f.hidden=!a.alive,u.hidden=a.alive,a.alive||(u.textContent=`\u{1F47B} \u4F60\u5DF2\u51FA\u5C40\uFF08${a.reason}${a.killedBy?" \xB7 "+a.killedBy:""}\uFF09\u2014 \u4E0A\u5E1D\u8996\u89D2\u89C0\u6230\u4E2D`))}function Pg(s){Gi="result";let t=[...s.players].sort((i,r)=>Number(r.alive)-Number(i.alive)||(r.score||0)-(i.score||0));Ke.innerHTML=`
    <div class="shell center">
      <div class="card result-card">
        <div class="winner-banner">
          <div class="crown">\u{1F3C6}</div>
          <h1>${xn(s.winner?.name||t[0]?.name||"\u5E73\u5C40")} \u52DD\u51FA\uFF01</h1>
          <div class="win-title">${xn(s.winner?.title||"\u6700\u5F8C\u751F\u9084\u8005")} \xB7 \u5077\u53D6 ${s.winner?.score??0} \u5206 \xB7 \u64CA\u6BBA ${s.winner?.kills??0} \u4EBA</div>
        </div>

        <table class="score-table">
          <thead>
            <tr><th>\u73A9\u5BB6</th><th>\u5077\u53D6\u5206</th><th>\u64CA\u6BBA</th><th>\u8AA4\u6BBANPC</th><th>\u72C0\u614B</th></tr>
          </thead>
          <tbody>
            ${t.map(i=>`
              <tr class="${i.id===s.me?"is-me":""}">
                <td><span class="p-dot" style="background:${i.color}"></span><b>${xn(i.name)}</b></td>
                <td><b>${i.score??0}</b></td>
                <td>${i.kills??0}</td>
                <td>${i.npcKills??0}</td>
                <td><span class="tag-pill ${i.alive?"win":"out"}">${i.alive?"\u751F\u9084\u52DD\u51FA":xn(i.reason||"\u51FA\u5C40")}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>

        <div class="result-actions">
          ${s.host||ki?`<button class="btn primary big" id="btn-again">\u{1F525} \u518D\u73A9\u4E00\u5C40</button>
                 <button class="btn ghost" id="btn-back-lobby">${ki?"\u8FD4\u56DE\u4E3B\u9801":"\u8FD4\u56DE\u5927\u5802\u63DB\u5730\u5716"}</button>`:'<p class="wait-hint">\u7B49\u4E3B\u6301\u958B\u4E0B\u4E00\u5C40\u2026</p>'}
        </div>
      </div>
    </div>
  `;let e=document.getElementById("btn-again");e&&(e.onclick=()=>{Wt.unlock(),ve?.send({type:"start"})});let n=document.getElementById("btn-back-lobby");n&&(n.onclick=()=>{ki?yr():ve?.send({type:"lobby"})})}var Lg=new URLSearchParams(location.search),zi=Lg.get("room")?.trim().toUpperCase();if(zi&&/^[A-Z0-9]{4,5}$/.test(zi)){let s=sessionStorage.getItem(`an_host_${zi}`),t=localStorage.getItem(`an_tok_${zi}`);s?Po(zi,{role:"host",token:s}):t&&Hi?Po(zi,{role:"player",token:t,name:Hi,color:vi}):Fu(zi)}else vr();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
