var fn={christmas:{name:"\u8056\u8A95\u8C6A\u5B85\u6D3E\u5C0D",subtitle:"9\u5927\u7A7A\u9593 \xB7 \u5BB4\u6703\u5EF3 \xB7 \u92FC\u7434\u6C99\u9F8D \xB7 \u4E3B\u5EDA\u5EDA\u623F \xB7 \u706B\u7210\u5BA2\u5EF3 \xB7 \u9152\u7A96\u9152\u5427"},office:{name:"\u8DE8\u570B\u4F01\u696D\u7E3D\u90E8",subtitle:"9\u5927\u7A7A\u9593 \xB7 \u73BB\u7483\u6703\u8B70\u5BA4 \xB7 \u958B\u653E\u5DE5\u4F4D \xB7 CEO\u623F \xB7 \u6A5F\u623F \xB7 \u6A94\u6848\u5496\u5561\u5427"},gas:{name:"\u6DF1\u591C\u516C\u8DEF\u6CB9\u7AD9",subtitle:"6\u5927\u5340\u57DF \xB7 24H\u4FBF\u5229\u5E97 \xB7 \u7D93\u7406\u623F \xB7 \u5378\u8CA8\u5009 \xB7 \u4FEE\u8ECA\u623F \xB7 \u9713\u8679\u6CB9\u6CF5\u524D\u5EAD"}};function Ci(s,e,t,n,i,r=.34){if(Math.abs(n)>e-r-.1||Math.abs(i)>t-r-.1)return!1;for(let a of s)if(Math.abs(n-a.x)<a.w+r&&Math.abs(i-a.z)<a.d+r)return!1;return!0}function $n(s,e,t,n,i,r=!0,a=0){let o=n-e,c=i-t;for(let l of s){if(r&&!l.blocksSight)continue;let h=0,u=1,d=l.w+a;if(Math.abs(o)<1e-7){if(Math.abs(e-l.x)>d)continue}else{let m=(l.x-d-e)/o,y=(l.x+d-e)/o;if(h=Math.max(h,Math.min(m,y)),u=Math.min(u,Math.max(m,y)),h>u)continue}let f=l.d+a;if(Math.abs(c)<1e-7){if(Math.abs(t-l.z)>f)continue}else{let m=(l.z-f-t)/c,y=(l.z+f-t)/c;if(h=Math.max(h,Math.min(m,y)),u=Math.min(u,Math.max(m,y)),h>u)continue}if(h<=u&&u>=0&&h<=1)return!1}return!0}function Ir(s,e,t,n,i,r,a=.34){let o=Math.max(1,Math.ceil(Math.hypot(i,r)/.14)),c=i/o,l=r/o;for(let h=0;h<o;h++)Ci(s,e,t,n.x+c,n.z,a)&&(n.x+=c),Ci(s,e,t,n.x,n.z+l,a)&&(n.z+=l)}function Xt(s,e,t,n,i=[],r=2.6,a="wall",o=3.1){let l=[...i].sort((u,d)=>u-d),h=t;for(let u of l){let d=u-r/2;d-h>.35&&s.push({x:(h+d)/2,z:e,w:(d-h)/2,d:.2,h:o,kind:a,blocksSight:a==="wall"}),h=Math.max(h,u+r/2)}n-h>.35&&s.push({x:(h+n)/2,z:e,w:(n-h)/2,d:.2,h:o,kind:a,blocksSight:a==="wall"})}function qt(s,e,t,n,i=[],r=2.6,a="wall",o=3.1){let l=[...i].sort((u,d)=>u-d),h=t;for(let u of l){let d=u-r/2;d-h>.35&&s.push({x:e,z:(h+d)/2,w:.2,d:(d-h)/2,h:o,kind:a,blocksSight:a==="wall"}),h=Math.max(h,u+r/2)}n-h>.35&&s.push({x:e,z:(h+n)/2,w:.2,d:(n-h)/2,h:o,kind:a,blocksSight:a==="wall"})}function Ae(s,e,t,n,i,r,a){let o=Math.max(0,e.w-.28),c=Math.max(0,e.d-.28),l=+(e.x+Math.max(-1,Math.min(1,t))*o).toFixed(2),h=+(e.z+Math.max(-1,Math.min(1,n))*c).toFixed(2),u=+(e.h+.14).toFixed(2);s.push({id:s.length,x:l,y:u,z:h,kind:i,label:r,points:a})}function zo(s,e,t,n){let i=(u,d,f,m)=>{Ci(s,e,t,u,d,.4)&&(n.some(y=>Math.hypot(y.x-u,y.z-d)<.75)||n.push(f!==void 0?{x:+u.toFixed(2),z:+d.toFixed(2),faceX:f,faceZ:m,pause:!0}:{x:+u.toFixed(2),z:+d.toFixed(2)}))};for(let u of s)if(!(u.kind==="wall"||u.kind==="glass")){i(u.x,u.z-u.d-.85,u.x,u.z),i(u.x,u.z+u.d+.85,u.x,u.z),i(u.x-u.w-.85,u.z,u.x,u.z),i(u.x+u.w+.85,u.z,u.x,u.z);for(let d of[-1,1])for(let f of[-1,1])i(u.x+d*(u.w+.85),u.z+f*(u.d+.85))}let r=n.filter(u=>Ci(s,e,t,u.x,u.z,.38)),a=u=>{let d=u.map(()=>[]);for(let f=0;f<u.length;f++)for(let m=f+1;m<u.length;m++){let y=u[f],p=u[m];Math.hypot(y.x-p.x,y.z-p.z)>13.5||$n(s,y.x,y.z,p.x,p.z,!1,.34)&&(d[f].push(m),d[m].push(f))}return d},o=a(r),c=new Uint8Array(r.length),l=[];for(let u=0;u<r.length;u++){if(c[u])continue;let d=[],f=[u];for(c[u]=1;f.length;){let m=f.shift();d.push(m);for(let y of o[m])c[y]||(c[y]=1,f.push(y))}d.length>l.length&&(l=d)}let h=l.map(u=>r[u]);return n.length=0,n.push(...h),a(n)}function Ku(s){let e=s==="full"?1:.8,t=+(22*e).toFixed(1),n=+(16*e).toFixed(1),i=[],r=[],a=[],o=$=>(i.push($),$),c=-13*e,l=-7*e,h=7*e,u=13*e,d=-5.8*e,f=5.8*e,m=Math.max(2.3,2.7*e),y=[{name:"\u6B63\u5F0F\u5BB4\u6703\u5EF3",x:(-t+l)/2,z:(-n+d)/2,w:(l+t)/2,d:(d+n)/2,floorColor:8072493},{name:"\u92FC\u7434\u6C99\u9F8D",x:0,z:(-n+d)/2,w:h,d:(d+n)/2,floorColor:6047286},{name:"\u706B\u7210\u5BA2\u5EF3",x:(h+t)/2,z:(-n+d)/2,w:(t-h)/2,d:(d+n)/2,floorColor:7030581},{name:"\u4E3B\u5EDA\u5EDA\u623F",x:(-t+c)/2,z:0,w:(c+t)/2,d:f,floorColor:14279144},{name:"\u8056\u8A95\u6A39\u5927\u5EF3",x:0,z:0,w:u,d:f,floorColor:9264700},{name:"\u7D05\u9152\u79AE\u7269\u5EAB\u623F",x:(u+t)/2,z:0,w:(t-u)/2,d:f,floorColor:3494979},{name:"\u96DE\u5C3E\u9152\u5427",x:(-t+l)/2,z:(f+n)/2,w:(l+t)/2,d:(n-f)/2,floorColor:4535644},{name:"\u8863\u5E3D\u7384\u95DC",x:0,z:(f+n)/2,w:h,d:(n-f)/2,floorColor:8009784},{name:"\u79C1\u4EBA\u66F8\u9F4B",x:(h+t)/2,z:(f+n)/2,w:(t-h)/2,d:(n-f)/2,floorColor:3953227}];Xt(i,d,-t,l,[-18.5*e,-10.2*e],m,"wall"),Xt(i,d,l,h,[0],m*1.25,"glass"),Xt(i,d,h,t,[10.2*e,18.5*e],m,"wall"),qt(i,l,-n,d,[-10.8*e],m,"wall"),qt(i,h,-n,d,[-10.8*e],m,"wall"),qt(i,c,d,f,[-2.2*e,2.4*e],m,"wall"),qt(i,u,d,f,[-2.2*e,2.4*e],m,"wall"),Xt(i,f,-t,l,[-18.5*e,-10.2*e],m,"wall"),Xt(i,f,l,h,[0],m*1.25,"glass"),Xt(i,f,h,t,[10.2*e,18.5*e],m,"wall"),qt(i,l,f,n,[10.8*e],m,"wall"),qt(i,h,f,n,[10.8*e],m,"wall"),o({x:0,z:0,w:1.55,d:1.55,h:4.3,kind:"tree",color:1467700,blocksSight:!0}),r.push({id:r.length,x:-1.32,y:.18,z:-1.18,kind:"gift",label:"\u6A39\u4E0B\u7D05\u79AE\u76D2",points:2},{id:r.length+1,x:1.32,y:.18,z:-1.18,kind:"gift",label:"\u91D1\u7D72\u5E36\u79AE\u76D2",points:1},{id:r.length+2,x:-1.32,y:.18,z:1.18,kind:"gift",label:"\u8056\u8A95\u9A5A\u559C\u76D2",points:2},{id:r.length+3,x:1.32,y:.18,z:1.18,kind:"gold",label:"\u8056\u8A95\u91D1\u661F\u5927\u79AE",points:3});for(let[$,ce]of[[-7.5*e,-2.5*e],[7.5*e,-2.5*e],[-7.5*e,2.5*e],[7.5*e,2.5*e]])o({x:$,z:ce,w:.48,d:.48,h:3.1,kind:"pillar",color:16050904,blocksSight:!0});let p=o({x:-4.6*e,z:-2.6*e,w:.85,d:.85,h:.78,kind:"table",color:9395e3,blocksSight:!1});Ae(r,p,0,0,"snack","\u5927\u5EF3\u8591\u9905\u789F",1);let x=o({x:4.6*e,z:2.6*e,w:.85,d:.85,h:.78,kind:"table",color:9395e3,blocksSight:!1});Ae(r,x,0,0,"champagne","\u8FCE\u8CD3\u9999\u6AB3",2);let v=o({x:-14.5*e,z:-10.8*e,w:3.4*e,d:1.05*e,h:.8,kind:"table",color:10169388,blocksSight:!1});Ae(r,v,-.72,0,"champagne","\u9673\u5E74\u9999\u6AB3",2),Ae(r,v,0,0,"trophy","\u91D1\u706B\u96DE\u71ED\u53F0",3),Ae(r,v,.72,0,"snack","\u7687\u5BB6\u8591\u9905\u5C4B",1);let w=o({x:-t+1.1,z:-11.2*e,w:.7,d:2.3*e,h:.9,kind:"counter",color:6043425,blocksSight:!1});Ae(r,w,0,-.5,"drink","\u71B1\u860B\u679C\u9152",1),o({x:-t+1.1,z:-n+1.1,w:.52,d:.52,h:1.35,kind:"plant",blocksSight:!1});let g=o({x:-1.6*e,z:-11.6*e,w:1.75*e,d:1.25*e,h:.96,kind:"piano",color:1120295,blocksSight:!1});Ae(r,g,.4,-.2,"gold","\u53E4\u8463\u91D1\u61F7\u9336",3);let T=o({x:3.4*e,z:-10.8*e,w:1*e,d:.85*e,h:.74,kind:"table",color:10776904,blocksSight:!1});Ae(r,T,0,0,"gift","\u97F3\u6A02\u76D2\u79AE\u888B",2),o({x:3.4*e,z:-13.6*e,w:1.6*e,d:.72,h:.78,kind:"sofa",color:1981023,blocksSight:!1}),o({x:t-.95,z:-10.8*e,w:.75,d:2.1*e,h:2.2,kind:"fireplace",color:9124395,blocksSight:!0});let E=o({x:15.8*e,z:-10.8*e,w:1.05*e,d:1.65*e,h:.62,kind:"table",color:7029286,blocksSight:!1});Ae(r,E,0,-.55,"gift","\u8056\u8A95\u896A\u91D1\u5E63",2),Ae(r,E,0,.55,"gold","\u58C1\u7210\u73E0\u5BF6\u76D2",3),o({x:12.2*e,z:-10.8*e,w:.85,d:2.2*e,h:.78,kind:"sofa",color:10038074,blocksSight:!1});let _=o({x:14.5*e,z:-n+.8,w:2.2*e,d:.55,h:1.9,kind:"bookshelf",color:6043165,blocksSight:!0});Ae(r,_,.4,.1,"file","\u838A\u5712\u79D8\u518A",1);let M=o({x:-16.6*e,z:0,w:1.15*e,d:2*e,h:.92,kind:"kitchen",color:9741240,blocksSight:!1});Ae(r,M,0,-.6,"snack","\u9ED1\u677E\u9732\u79AE\u76D2",2),Ae(r,M,0,.6,"trophy","\u4E3B\u5EDA\u9280\u9910\u5177",2),o({x:-t+.78,z:-2.2*e,w:.6,d:1.3*e,h:2,kind:"fridge",color:14870768,blocksSight:!0});let C=o({x:-t+.78,z:2.2*e,w:.6,d:1.7*e,h:.9,kind:"counter",color:13358561,blocksSight:!1});Ae(r,C,0,0,"drink","\u79D8\u88FD\u71B1\u6731\u53E4\u529B",1);let R=o({x:t-1.2,z:-2.4*e,w:.8,d:1.6*e,h:1.05,kind:"barrel",color:7028515,blocksSight:!1});Ae(r,R,0,0,"champagne","\u73CD\u85CF\u6CE2\u723E\u591A",2);let D=o({x:t-1.2,z:2.4*e,w:.8,d:1.6*e,h:1.05,kind:"barrel",color:7028515,blocksSight:!1});Ae(r,D,0,0,"gift","\u9650\u91CF\u91D1\u79AE\u76D2",2);let U=o({x:16.5*e,z:0,w:1.15*e,d:1.65*e,h:.96,kind:"table",color:2511932,blocksSight:!1});Ae(r,U,0,0,"gold","\u7687\u51A0\u8056\u8A95\u5927\u734E",3);let P=o({x:-16.2*e,z:12.6*e,w:2.9*e,d:.78,h:1.02,kind:"counter",color:3876436,blocksSight:!1});Ae(r,P,-.7,0,"champagne","\u7C89\u7D05\u6C23\u6CE1\u9152",2),Ae(r,P,0,0,"drink","\u9999\u6599\u71B1\u7D05\u9152",1),Ae(r,P,.7,0,"cash","\u9152\u5427\u5C0F\u8CBB\u76D2",2);let O=o({x:-11.4*e,z:9.6*e,w:1.05*e,d:1.05*e,h:.76,kind:"table",color:5978990,blocksSight:!1});Ae(r,O,0,0,"cash","\u6D3E\u5C0D\u5229\u662F\u5C01",1),o({x:-t+1.1,z:9.5*e,w:.75,d:1.8*e,h:.78,kind:"sofa",color:7153881,blocksSight:!1});let B=o({x:-2.4*e,z:12.6*e,w:1.8*e,d:.72,h:.95,kind:"counter",color:7553574,blocksSight:!1});Ae(r,B,-.5,0,"cash","\u4EE3\u5BA2\u6CCA\u8ECA\u9396\u5319",2),Ae(r,B,.5,0,"gift","\u8CD3\u5BA2\u56DE\u79AE\u76D2",1),o({x:3.4*e,z:12.6*e,w:1.6*e,d:.7,h:.74,kind:"sofa",color:10033947,blocksSight:!1}),o({x:-5.4*e,z:n-1.1,w:.52,d:.52,h:1.35,kind:"plant",blocksSight:!1}),o({x:5.4*e,z:n-1.1,w:.52,d:.52,h:1.35,kind:"plant",blocksSight:!1});let Z=o({x:15.6*e,z:11.4*e,w:2*e,d:.95*e,h:.82,kind:"desk",color:6043165,blocksSight:!1});Ae(r,Z,-.55,0,"laptop","\u4E3B\u4EBA\u7B46\u96FB",2),Ae(r,Z,.55,0,"gold","\u66F8\u623F\u91D1\u5370\u7AE0",3),o({x:t-.85,z:11.4*e,w:.55,d:2.3*e,h:1.9,kind:"bookshelf",color:4860436,blocksSight:!0});let W=o({x:10.6*e,z:12.6*e,w:.9*e,d:.9*e,h:.74,kind:"table",color:8146994,blocksSight:!1});Ae(r,W,0,0,"file","\u79D8\u5BC6\u8CD3\u5BA2\u540D\u55AE",1),a.push({x:-3.2,z:-2.8,faceX:0,faceZ:0,pause:!0},{x:3.2,z:-2.8,faceX:0,faceZ:0,pause:!0},{x:-3.2,z:2.8,faceX:0,faceZ:0,pause:!0},{x:3.2,z:2.8,faceX:0,faceZ:0,pause:!0},{x:0,z:-3.6,faceX:0,faceZ:0,pause:!0},{x:0,z:3.6,faceX:0,faceZ:0,pause:!0},{x:-9.8*e,z:0},{x:9.8*e,z:0},{x:-18.5*e,z:d},{x:-10.2*e,z:d},{x:0,z:d},{x:10.2*e,z:d},{x:18.5*e,z:d},{x:l,z:-10.8*e},{x:h,z:-10.8*e},{x:c,z:-2.2*e},{x:c,z:2.4*e},{x:u,z:-2.2*e},{x:u,z:2.4*e},{x:-18.5*e,z:f},{x:-10.2*e,z:f},{x:0,z:f},{x:10.2*e,z:f},{x:18.5*e,z:f},{x:l,z:10.8*e},{x:h,z:10.8*e},{x:-14.5*e,z:-8*e,faceX:-14.5*e,faceZ:-10.8*e,pause:!0},{x:-14.5*e,z:-13.6*e,faceX:-14.5*e,faceZ:-10.8*e,pause:!0},{x:.5*e,z:-8.6*e,faceX:-1.6*e,faceZ:-11.6*e,pause:!0},{x:15.8*e,z:-8*e,faceX:t-1,faceZ:-10.8*e,pause:!0},{x:18.6*e,z:-10.8*e,faceX:t-1,faceZ:-10.8*e,pause:!0},{x:-14.8*e,z:0,faceX:-17.4*e,faceZ:0,pause:!0},{x:14.5*e,z:0,faceX:16.5*e,faceZ:0,pause:!0},{x:-16.2*e,z:10.2*e,faceX:-16.2*e,faceZ:12.6*e,pause:!0},{x:0,z:10.2*e,faceX:-2.4*e,faceZ:12.6*e,pause:!0},{x:15.6*e,z:8.6*e,faceX:15.6*e,faceZ:11.4*e,pause:!0});let q=zo(i,t,n,a),H=a.map($=>({x:$.x,z:$.z,yaw:$.faceX!==void 0?Math.atan2($.faceX-$.x,$.faceZ-$.z):0}));return{id:"christmas",size:s,name:fn.christmas.name,subtitle:fn.christmas.subtitle,halfW:t,halfD:n,skyColor:988970,ambientColor:16770236,floorColor:10252880,wallColor:16182233,accentColor:14427686,zones:y,boxes:i,loot:r,waypoints:a,edges:q,spawnPoints:H}}function Ju(s){let e=s==="full"?1:.8,t=+(22*e).toFixed(1),n=+(16*e).toFixed(1),i=[],r=[],a=[],o=B=>(i.push(B),B),c=-13*e,l=-7*e,h=7*e,u=13*e,d=-5.8*e,f=5.8*e,m=Math.max(2.3,2.7*e),y=[{name:"\u8463\u4E8B\u6703\u8B70\u5BA4",x:(-t+l)/2,z:(-n+d)/2,w:(l+t)/2,d:(d+n)/2,floorColor:14411506},{name:"\u5496\u5561\u8336\u6C34\u5427",x:0,z:(-n+d)/2,w:h,d:(d+n)/2,floorColor:15853272},{name:"CEO \u8FA6\u516C\u5BA4",x:(h+t)/2,z:(-n+d)/2,w:(t-h)/2,d:(d+n)/2,floorColor:15129808},{name:"\u8CA1\u52D9\u6A94\u6848\u5BA4",x:(-t+c)/2,z:0,w:(c+t)/2,d:f,floorColor:14476010},{name:"\u958B\u653E\u5DE5\u4F5C\u5340",x:0,z:0,w:u,d:f,floorColor:15331060},{name:"\u9AD8\u5BC6\u6A5F\u623F",x:(u+t)/2,z:0,w:(t-u)/2,d:f,floorColor:12964063},{name:"\u90F5\u4EF6\u5F71\u5370\u5BA4",x:(-t+l)/2,z:(f+n)/2,w:(l+t)/2,d:(n-f)/2,floorColor:14870768},{name:"\u5927\u5802\u63A5\u5F85\u8655",x:0,z:(f+n)/2,w:h,d:(n-f)/2,floorColor:14477299},{name:"\u7814\u767C\u5BE6\u9A57\u5BA4",x:(h+t)/2,z:(f+n)/2,w:(t-h)/2,d:(n-f)/2,floorColor:13753576}];Xt(i,d,-t,l,[-18.5*e,-10.5*e],m,"glass"),Xt(i,d,l,h,[0],m*1.25,"wall"),Xt(i,d,h,t,[10.5*e,18.5*e],m,"glass"),qt(i,l,-n,d,[-10.8*e],m,"glass"),qt(i,h,-n,d,[-10.8*e],m,"wall"),qt(i,c,d,f,[-2.2*e,2.4*e],m,"wall"),qt(i,u,d,f,[-2.2*e,2.4*e],m,"wall"),Xt(i,f,-t,l,[-18.5*e,-10.5*e],m,"wall"),Xt(i,f,l,h,[0],m*1.25,"glass"),Xt(i,f,h,t,[10.5*e,18.5*e],m,"wall"),qt(i,l,f,n,[10.8*e],m,"wall"),qt(i,h,f,n,[10.8*e],m,"glass");let p=o({x:-14.5*e,z:-10.8*e,w:3.3*e,d:1.15*e,h:.8,kind:"table",color:8150078,blocksSight:!1});Ae(r,p,-.7,0,"laptop","\u8463\u4E8B\u6703\u7B46\u96FB",2),Ae(r,p,0,0,"gold","\u6A5F\u5BC6\u4F75\u8CFC\u789F",3),Ae(r,p,.7,0,"file","\u5B63\u5EA6\u8CA1\u5831",1),o({x:-t+1,z:-10.8*e,w:.55,d:2*e,h:1.75,kind:"bookshelf",color:4674921,blocksSight:!0});let x=o({x:0,z:-n+1.3,w:3.2*e,d:.75,h:.96,kind:"counter",color:15854819,blocksSight:!1});Ae(r,x,-.65,0,"drink","\u7CBE\u54C1\u624B\u6C96\u8C46",1),Ae(r,x,.65,0,"snack","\u884C\u653F\u8336\u9EDE\u76D2",1),o({x:-4.8*e,z:-n+1.1,w:.8,d:.7,h:1.95,kind:"vending",color:2450411,blocksSight:!0});let v=o({x:3*e,z:-9.8*e,w:1.15*e,d:.9*e,h:.76,kind:"table",color:14074789,blocksSight:!1});Ae(r,v,0,0,"file","\u907A\u7559\u9580\u7981\u5361",2);let w=o({x:15.2*e,z:-11.4*e,w:2.2*e,d:.95*e,h:.82,kind:"desk",color:6044193,blocksSight:!1});Ae(r,w,-.55,0,"laptop","\u7E3D\u88C1\u7B46\u96FB",2),Ae(r,w,.55,0,"trophy","\u5E74\u5EA6\u9EC3\u91D1\u734E\u76C3",3),o({x:11.4*e,z:-9.6*e,w:.82,d:1.8*e,h:.78,kind:"sofa",color:3359061,blocksSight:!1});let g=o({x:t-1.2,z:-13.5*e,w:.8,d:.8,h:.95,kind:"table",color:4674921,blocksSight:!1});Ae(r,g,0,0,"cash","\u7E3D\u88C1\u4FDD\u96AA\u7BB1\u73FE\u91D1",3),o({x:-t+.95,z:-2.2*e,w:.6,d:1.6*e,h:1.85,kind:"bookshelf",color:6583435,blocksSight:!0}),o({x:-t+.95,z:2.2*e,w:.6,d:1.6*e,h:1.85,kind:"bookshelf",color:6583435,blocksSight:!0});let T=o({x:-17.2*e,z:0,w:1.25*e,d:1.75*e,h:.8,kind:"desk",color:13358561,blocksSight:!1});Ae(r,T,0,-.5,"file","\u6838\u6578\u6A5F\u5BC6\u5E33\u672C",2),Ae(r,T,0,.5,"cash","\u96F6\u7528\u73FE\u91D1\u76D2",2);let E=[[-6.6*e,-2.5*e,"\u8A2D\u8A08\u90E8\u7B46\u96FB","laptop",2],[6.6*e,-2.5*e,"\u5DE5\u7A0B\u5408\u7D04","file",1],[-6.6*e,2.5*e,"\u52A0\u5BC6\u96A8\u8EAB\u789F","drive",2],[6.6*e,2.5*e,"\u5BA2\u6236\u540D\u55AE","file",1]];for(let[B,Z,W,q,H]of E){let $=o({x:B,z:Z,w:1.65*e,d:.92*e,h:.78,kind:"cubicle",color:14870768,blocksSight:!1});Ae(r,$,.45,0,q,W,H)}let _=o({x:0,z:0,w:1.6*e,d:1.15*e,h:.8,kind:"desk",color:6583435,blocksSight:!1});Ae(r,_,-.4,0,"trophy","\u5927\u5EF3\u516C\u53F8\u91D1\u50CF",3),Ae(r,_,.45,0,"file","\u4E3B\u7BA1\u5099\u5FD8\u9304",1),o({x:t-1.4,z:-2.4*e,w:.75,d:1.65*e,h:2.05,kind:"rack",color:1976635,blocksSight:!0}),o({x:t-1.4,z:2.4*e,w:.75,d:1.65*e,h:2.05,kind:"rack",color:1976635,blocksSight:!0}),o({x:15.8*e,z:-2.6*e,w:.7,d:1.3*e,h:2.05,kind:"rack",color:1976635,blocksSight:!0});let M=o({x:16.4*e,z:2.2*e,w:1.15*e,d:1.4*e,h:.88,kind:"desk",color:3359061,blocksSight:!1});Ae(r,M,0,-.45,"drive","\u6838\u5FC3\u52A0\u5BC6\u786C\u789F",2),Ae(r,M,0,.45,"gold","\u91CF\u5B50\u4E3B\u6676\u7247",3);let C=o({x:-16.4*e,z:11.4*e,w:2.4*e,d:.85,h:.9,kind:"counter",color:13358561,blocksSight:!1});Ae(r,C,-.55,0,"gift","VIP \u5FEB\u905E\u5305\u88F9",2),Ae(r,C,.55,0,"file","\u5BC6\u4EF6\u4FE1\u5C01",1),o({x:-10.8*e,z:13*e,w:1.2*e,d:.7,h:1.45,kind:"shelf",color:9741240,blocksSight:!1});let R=o({x:0,z:12.2*e,w:2.4*e,d:.8,h:.98,kind:"counter",color:3359061,blocksSight:!1});Ae(r,R,-.5,0,"cash","\u63A5\u5F85\u8655\u9396\u5319\u76D2",2),Ae(r,R,.5,0,"file","\u8A2A\u5BA2\u767B\u8A18\u7C3F",1),o({x:-4.8*e,z:10.6*e,w:.55,d:.55,h:1.35,kind:"plant",blocksSight:!1}),o({x:4.8*e,z:10.6*e,w:.55,d:.55,h:1.35,kind:"plant",blocksSight:!1});let D=o({x:15.2*e,z:11.4*e,w:2.4*e,d:.95*e,h:.86,kind:"kitchen",color:6583435,blocksSight:!1});Ae(r,D,-.55,0,"drive","\u539F\u578B\u6A5F SSD",2),Ae(r,D,.55,0,"gold","\u5BE6\u9A57\u5BA4\u9EC3\u91D1\u6A23\u54C1",3);let U=o({x:10.4*e,z:12.8*e,w:.95*e,d:.85*e,h:.8,kind:"table",color:9741240,blocksSight:!1});Ae(r,U,0,0,"laptop","\u6E2C\u8A66\u5DE5\u7A0B\u7B46\u96FB",2),a.push({x:-3.2*e,z:0},{x:3.2*e,z:0},{x:0,z:-3.2*e},{x:0,z:3.2*e},{x:-10*e,z:0},{x:10*e,z:0},{x:-18.5*e,z:d},{x:-10.5*e,z:d},{x:0,z:d},{x:10.5*e,z:d},{x:18.5*e,z:d},{x:l,z:-10.8*e},{x:h,z:-10.8*e},{x:c,z:-2.2*e},{x:c,z:2.4*e},{x:u,z:-2.2*e},{x:u,z:2.4*e},{x:-18.5*e,z:f},{x:-10.5*e,z:f},{x:0,z:f},{x:10.5*e,z:f},{x:18.5*e,z:f},{x:l,z:10.8*e},{x:h,z:10.8*e},{x:-14.5*e,z:-8.2*e,faceX:-14.5*e,faceZ:-10.8*e,pause:!0},{x:0,z:-11.5*e,faceX:0,faceZ:-n+1.3,pause:!0},{x:15.2*e,z:-8.5*e,faceX:15.2*e,faceZ:-11.4*e,pause:!0},{x:-14.8*e,z:0,faceX:-17.2*e,faceZ:0,pause:!0},{x:18.5*e,z:0,faceX:16.4*e,faceZ:2.2*e,pause:!0},{x:-16.4*e,z:9*e,faceX:-16.4*e,faceZ:11.4*e,pause:!0},{x:0,z:9.5*e,faceX:0,faceZ:12.2*e,pause:!0},{x:15.2*e,z:8.6*e,faceX:15.2*e,faceZ:11.4*e,pause:!0});let P=zo(i,t,n,a),O=a.map(B=>({x:B.x,z:B.z,yaw:B.faceX!==void 0?Math.atan2(B.faceX-B.x,B.faceZ-B.z):0}));return{id:"office",size:s,name:fn.office.name,subtitle:fn.office.subtitle,halfW:t,halfD:n,skyColor:1450035,ambientColor:16317180,floorColor:15330802,wallColor:16054009,accentColor:3900150,zones:y,boxes:i,loot:r,waypoints:a,edges:P,spawnPoints:O}}function Qu(s){let e=s==="full"?1:.8,t=+(22*e).toFixed(1),n=+(16*e).toFixed(1),i=[],r=[],a=[],o=M=>(i.push(M),M),c=-2*e,l=3.5*e,h=12.2*e,u=-12*e,d=Math.max(2.4,2.8*e),f=[{name:"24H \u4FBF\u5229\u5E97",x:(-t+l)/2,z:(-n+c)/2,w:(l+t)/2,d:(c+n)/2,floorColor:14870768},{name:"\u7D93\u7406\u8FA6\u516C\u5BA4",x:(l+h)/2,z:(-n+c)/2,w:(h-l)/2,d:(c+n)/2,floorColor:13950440},{name:"\u5378\u8CA8\u5009\u5EAB",x:(h+t)/2,z:(-n+c)/2,w:(t-h)/2,d:(c+n)/2,floorColor:13358561},{name:"\u9732\u5929\u4F11\u606F\u5340",x:(-t+u)/2,z:(c+n)/2,w:(u+t)/2,d:(n-c)/2,floorColor:3885145},{name:"\u9713\u8679\u6CB9\u6CF5\u524D\u5EAD",x:(u+h)/2,z:(c+n)/2,w:(h-u)/2,d:(n-c)/2,floorColor:3358543},{name:"\u6DF1\u591C\u4FEE\u8ECA\u623F",x:(h+t)/2,z:(c+n)/2,w:(t-h)/2,d:(n-c)/2,floorColor:4937059}];Xt(i,c,-t,l,[-14.5*e,-4.5*e],d,"glass"),Xt(i,c,l,h,[7.8*e],d,"wall"),Xt(i,c,h,t,[17*e],d,"wall"),qt(i,l,-n,c,[-10.5*e,-5*e],d,"glass"),qt(i,h,-n,c,[-9*e],d,"wall"),qt(i,h,c,n,[3.2*e,11.2*e],d*1.1,"wall");let m=[-17.8*e,-13.2*e,-8.6*e,-4*e],y=-8.6*e;m.forEach((M,C)=>{let R=o({x:M,z:y,w:.65,d:2.7*e,h:1.4,kind:"shelf",color:16317180,blocksSight:!1});Ae(r,R,0,-.65,"snack",C%2===0?"\u9650\u91CF\u85AF\u7247":"\u9032\u53E3\u6731\u53E4\u529B",1),Ae(r,R,0,.65,"drink",C===1?"\u63D0\u795E\u80FD\u91CF\u98F2":"\u51CD\u6AB8\u6AAC\u8336",C===1?2:1)}),o({x:-15.5*e,z:-n+.85,w:2.2*e,d:.62,h:2,kind:"fridge",color:14742270,blocksSight:!0}),o({x:-7.5*e,z:-n+.85,w:2.2*e,d:.62,h:2,kind:"fridge",color:14742270,blocksSight:!0});let p=o({x:.4*e,z:-10*e,w:1.75*e,d:.78,h:.96,kind:"counter",color:3359061,blocksSight:!1});Ae(r,p,-.5,0,"cash","\u6536\u9280\u6A5F\u73FE\u91D1",3),Ae(r,p,.5,0,"snack","\u6AC3\u53F0\u6731\u53E4\u529B",1);let x=o({x:7.8*e,z:-11.4*e,w:1.9*e,d:.9,h:.82,kind:"desk",color:6583435,blocksSight:!1});Ae(r,x,-.5,0,"laptop","CCTV \u76E3\u63A7\u96FB\u8166",2),Ae(r,x,.5,0,"gold","\u6CB9\u7AD9\u4FDD\u96AA\u91D1\u689D",3),o({x:7.8*e,z:-n+.8,w:1.8*e,d:.55,h:1.8,kind:"bookshelf",color:4674921,blocksSight:!0});let v=o({x:17*e,z:-10.8*e,w:1.8*e,d:1.15*e,h:.9,kind:"table",color:7893356,blocksSight:!1});Ae(r,v,-.5,0,"cash","\u591C\u9593\u71DF\u696D\u984D\u888B",2),Ae(r,v,.5,0,"gift","\u672A\u62C6\u5C01\u8CA8\u7BB1",2),o({x:t-1,z:-6.5*e,w:.7,d:2*e,h:1.8,kind:"rack",color:4674921,blocksSight:!0}),o({x:-t+.95,z:3.5*e,w:.72,d:1.5*e,h:1.95,kind:"vending",color:14427686,blocksSight:!0});let w=o({x:-16.8*e,z:4*e,w:1.2*e,d:.95*e,h:.78,kind:"table",color:9395e3,blocksSight:!1});Ae(r,w,0,0,"drink","\u6DF1\u591C\u51B0\u5496\u5561",1);let g=o({x:-16.8*e,z:10.6*e,w:1.2*e,d:.95*e,h:.78,kind:"table",color:9395e3,blocksSight:!1});Ae(r,g,0,0,"cash","\u65C5\u5BA2\u907A\u5931\u9280\u5305",2);for(let[M,C,R,D,U]of[[-7.2*e,4.2*e,!0,"\u6A5F\u6CB9\u79AE\u76D2",1],[-.4*e,4.2*e,!1,"",1],[6.4*e,4.2*e,!0,"\u6CB9\u5361\u9280\u5305",2],[-7.2*e,11*e,!1,"",1],[-.4*e,11*e,!0,"\u8ECA\u968A\u73FE\u91D1\u888B",2],[6.4*e,11*e,!1,"",1]])if(o({x:M,z:C,w:.72,d:1.25,h:1.75,kind:"pump",color:14427686,blocksSight:!0}),R){let P=o({x:M,z:C+1.9,w:.55,d:.45,h:.82,kind:"table",color:4674921,blocksSight:!1});Ae(r,P,0,0,U===2?"cash":"drink",D,U)}o({x:-11*e,z:7.5*e,w:1.35,d:2.65,h:2,kind:"van",color:15857145,blocksSight:!0}),o({x:9.2*e,z:7.6*e,w:1.15,d:2.2,h:1.35,kind:"car",color:2450411,blocksSight:!1}),o({x:16.5*e,z:4.6*e,w:1.2,d:2.2,h:1.35,kind:"car",color:16096779,blocksSight:!1});let T=o({x:t-1,z:10.4*e,w:.78,d:2.4*e,h:.92,kind:"kitchen",color:3359061,blocksSight:!1});Ae(r,T,0,-.55,"gold","\u8D85\u8DD1\u91D1\u8ECA\u5319",3),Ae(r,T,0,.55,"drive","\u884C\u8ECA\u96FB\u8166\u6676\u7247",2),a.push({x:-14.5*e,z:c},{x:-4.5*e,z:c},{x:7.8*e,z:c},{x:17*e,z:c},{x:l,z:-10.5*e},{x:l,z:-5*e},{x:h,z:-9*e},{x:h,z:3.2*e},{x:h,z:11.2*e},{x:-15.5*e,z:-4.5*e,pause:!0},{x:-10.9*e,z:-8.6*e,pause:!0},{x:-6.3*e,z:-8.6*e,pause:!0},{x:.4*e,z:-6.8*e,faceX:.4*e,faceZ:-10*e,pause:!0},{x:7.8*e,z:-8.4*e,faceX:7.8*e,faceZ:-11.4*e,pause:!0},{x:17*e,z:-7.5*e,faceX:17*e,faceZ:-10.8*e,pause:!0},{x:-14.5*e,z:7.5*e},{x:-3.8*e,z:7.5*e},{x:3*e,z:7.5*e},{x:0,z:1*e},{x:0,z:14.2*e},{x:16.5*e,z:10.6*e,faceX:t-1,faceZ:10.4*e,pause:!0});let E=zo(i,t,n,a),_=a.map(M=>({x:M.x,z:M.z,yaw:M.faceX!==void 0?Math.atan2(M.faceX-M.x,M.faceZ-M.z):0}));return{id:"gas",size:s,name:fn.gas.name,subtitle:fn.gas.subtitle,halfW:t,halfD:n,skyColor:791330,ambientColor:16770229,floorColor:3884116,wallColor:14870768,accentColor:16347926,zones:f,boxes:i,loot:r,waypoints:a,edges:E,spawnPoints:_}}var Lc=new Map;function oi(s,e){let t=`${s}:${e}`,n=Lc.get(t);return n||(n=s==="christmas"?Ku(e):s==="gas"?Qu(e):Ju(e),Lc.set(t,n)),n}function Dc(s){return s<=4?"compact":"full"}var Me={COUNTDOWN_MS:4500,ELIM_INTERVAL_MS:6e4,WHISTLE_IDLE_MS:25e3,WHISTLE_REPEAT_MS:1e4,LOOT_RESPAWN_MS:28e3,STEAL_RANGE:2.25,STAB_RANGE:1.95,STAB_CONE_RAD:1.05,STAB_COOLDOWN_MS:4e3,SHOOT_RANGE:14.5,SHOOT_COOLDOWN_MS:1100,START_AMMO:2,MAX_AMMO:3,AMMO_REFILL_SCORE:6,NPC_WALK_SPEED:2.05,PLAYER_WALK_SPEED:2.35,PLAYER_SPRINT_SPEED:4.05,STAMINA_DRAIN_PER_SEC:30,STAMINA_REGEN_PER_SEC:20,MIN_PLAYERS:2,MAX_PLAYERS:10,DEFAULT_CAP:7,STEAL_SOUND_RANGE:9.5,WHISTLE_SOUND_RANGE:13,NPC_KILL_PENALTY_SCORE:2,NPC_KILL_PENALTY_MS:5e3,HOT_LOOT_ROTATE_MS:18e3},Dt=s=>Math.atan2(Math.sin(s),Math.cos(s)),wt=(s,e,t)=>Math.min(t,Math.max(e,s)),sn=(s,e,t,n)=>Math.hypot(s-t,e-n);function Nc(s,e){return Math.min(40,(e==="compact"?20:28)+Math.max(2,s))}function As(s,e,t,n,i){let r=-1,a=Me.STEAL_RANGE;for(let o of s.loot){if(i.has(o.id))continue;let c=sn(e,t,o.x,o.z);if(c>=a)continue;let l=Math.atan2(o.x-e,o.z-t);(c<1.15||Math.abs(Dt(l-n))<1.25)&&(r=o.id,a=c)}return r}function Uc(s,e,t){let n=s.waypoints.length;if(e===t||e<0||t<0||e>=n||t>=n)return[e];let i=new Float64Array(n).fill(1/0),r=new Int32Array(n).fill(-1),a=new Uint8Array(n);i[e]=0;for(let c=0;c<n;c++){let l=-1,h=1/0;for(let d=0;d<n;d++)!a[d]&&i[d]<h&&(h=i[d],l=d);if(l===-1||l===t)break;a[l]=1;let u=s.waypoints[l];for(let d of s.edges[l]){if(a[d])continue;let f=s.waypoints[d],m=h+Math.hypot(u.x-f.x,u.z-f.z);m<i[d]&&(i[d]=m,r[d]=l)}}if(r[t]===-1)return[e];let o=[];for(let c=t;c!==-1;c=r[c])o.push(c);return o.reverse(),o}function Ho(s){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Mt=["#51f2c5","#ffd03b","#ff6b8b","#a892ff","#58c9ff","#ff8a4c","#7df96b","#f472b6","#fde047","#38bdf8"];var Go=class{ctx=null;noiseBuf=null;bgmTimer=null;bgmStep=0;bgmMap="christmas";bgmUrgent=!1;bgmActive=!1;bgmGainScale=1;muted=localStorage.getItem("an_mute")==="1";bgmMuted=localStorage.getItem("an_bgm_mute")==="1";unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}toggleMute(){this.muted=!this.muted;try{localStorage.setItem("an_mute",this.muted?"1":"0")}catch{}return this.muted}toggleBgm(){this.bgmMuted=!this.bgmMuted;try{localStorage.setItem("an_bgm_mute",this.bgmMuted?"1":"0")}catch{}return this.bgmMuted}startBgm(e,t){this.bgmMap=e,this.bgmGainScale=t?1:.45,!this.bgmActive&&(this.bgmActive=!0,this.bgmStep=0,this.bgmTimer=setInterval(()=>this.tickBgm(),240))}setBgmUrgent(e){this.bgmUrgent=e}stopBgm(){this.bgmActive=!1,this.bgmTimer&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}tickBgm(){if(!this.bgmActive||this.muted||this.bgmMuted||!this.ctx||this.ctx.state!=="running")return;let e=this.bgmStep++%16,t=.042*this.bgmGainScale,n={christmas:[196,0,246.9,0,293.7,0,246.9,220,174.6,0,220,0,261.6,0,246.9,196],office:[130.8,0,155.6,0,196,0,185,155.6,130.8,0,174.6,0,196,0,155.6,146.8],gas:[110,0,110,130.8,146.8,0,130.8,0,98,0,110,123.5,130.8,0,110,0]},i={christmas:[784,0,0,659,587,0,659,0,784,0,880,0,784,0,659,0],office:[0,0,523.3,0,0,622.3,0,0,0,0,587.3,0,0,466.2,0,0],gas:[440,0,0,0,523.3,0,0,0,392,0,0,0,493.9,0,0,0]},r=n[this.bgmMap][e];r>0&&this.tone(r,r*.98,.16,t*1.15,"triangle",0);let a=i[this.bgmMap][e];a>0&&this.tone(a,a,.24,t*(this.bgmMap==="christmas"?.8:.55),"sine",.01),this.bgmUrgent&&(e%4===0&&(this.tone(86,42,.14,t*2.8,"sine",0),this.tone(72,38,.12,t*2.1,"sine",.13)),e%2===1&&this.tone(1800,1600,.035,t*.65,"square",0))}getNoise(){if(!this.ctx)return null;if(!this.noiseBuf){let e=Math.floor(this.ctx.sampleRate*.4);this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let t=this.noiseBuf.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}return this.noiseBuf}tone(e,t,n,i=.08,r="sine",a=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(e,o),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+n+.01)}footstep(e=!1){let t=e?145+Math.random()*25:105+Math.random()*20;this.tone(t,58,.055,e?.048:.025,"triangle",0)}draw(){this.tone(920,1480,.045,.065,"square",0),this.tone(1620,1180,.055,.055,"triangle",.05)}holster(){this.tone(440,260,.06,.045,"triangle",0)}steal(e=1,t=1,n=!1){let i=.09*t;this.tone(660,880,.085,i,"triangle",0),this.tone(880,1174,.11,i,"triangle",.055),(e>=3||n)&&this.tone(1318,1760,.18,i*1.15,"sine",.11),n&&this.tone(1760,2093,.24,i*1.2,"sine",.17)}whistle(e=1){let t=.085*e;this.tone(1180,1560,.17,t,"sine",0),this.tone(1520,1100,.23,t,"sine",.19)}gunshot(e=1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let t=this.getNoise();if(!t)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(180,n+.28);let a=this.ctx.createGain();a.gain.setValueAtTime(.32*e,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.3),i.connect(r),r.connect(a),a.connect(this.ctx.destination),i.start(n),i.stop(n+.32),this.tone(210,45,.18,.22*e,"sawtooth",0),this.tone(140,62,.14,.06*e,"triangle",.09)}stab(e=1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let t=this.getNoise();if(!t)return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(3e3,n),r.frequency.exponentialRampToValueAtTime(520,n+.13);let a=this.ctx.createGain();a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(1e-4,n+.15),i.connect(r),r.connect(a),a.connect(this.ctx.destination),i.start(n),i.stop(n+.17),this.tone(260,110,.09,.09*e,"triangle",.02)}kill(){this.tone(260,92,.32,.15,"sawtooth",0),this.tone(587,440,.24,.1,"triangle",.04),this.tone(880,659,.28,.08,"sine",.1)}penalty(){this.tone(220,175,.16,.16,"sawtooth",0),this.tone(165,110,.32,.18,"sawtooth",.15),this.tone(110,82,.22,.12,"square",.28)}elim(){this.tone(146.8,73.4,.65,.19,"sawtooth",0),this.tone(293.7,220,.5,.11,"triangle",.06),this.tone(440,311,.45,.08,"sine",.14)}tick(e=!1){this.tone(e?940:620,e?980:620,.065,e?.085:.045,"sine",0)}victory(){this.tone(523.3,523.3,.18,.1,"triangle",0),this.tone(659.3,659.3,.18,.1,"triangle",.12),this.tone(784,784,.22,.11,"triangle",.24),this.tone(1046.5,1046.5,.5,.13,"triangle",.36),this.tone(784,784,.45,.07,"sine",.36)}},qe=new Go;var Pr=class{constructor(e,t,n,i){this.touchZone=e;this.stickRing=t;this.stickKnob=n;this.callbacks=i;let r=this.abort.signal;window.addEventListener("keydown",o=>{if(document.activeElement?.tagName==="INPUT")return;let c=o.code;this.keys.add(c),c==="KeyE"?i.onSteal():c==="KeyQ"||c==="KeyF"?i.onStab():c==="KeyR"?i.onGunToggle():c==="KeyC"?i.onEmote?.():c==="Space"?(o.preventDefault(),i.onGunPrimary()):c==="KeyV"&&i.onCamToggle()},{signal:r}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)},{signal:r}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouch()},{signal:r}),document.addEventListener("mousemove",o=>{document.pointerLockElement===e&&(this.yawDelta-=o.movementX*.0028,this.pitchDelta-=o.movementY*.0022)},{signal:r}),e.addEventListener("contextmenu",o=>{document.pointerLockElement===e&&(o.preventDefault(),i.onGunToggle())},{signal:r}),e.addEventListener("pointerdown",o=>{let c=o.target;if(c.closest("button")||c.closest(".hud-top"))return;if(o.pointerType==="mouse"){if(document.pointerLockElement===e){o.button===0?i.onGunPrimary():o.button===2&&i.onGunToggle();return}this.lookId=o.pointerId,this.lookLast={x:o.clientX,y:o.clientY};return}let l=e.getBoundingClientRect();(o.clientX-l.left)/l.width<.46&&this.stickId===null?(this.stickId=o.pointerId,this.stickOrigin={x:o.clientX,y:o.clientY},this.stickVec={x:0,y:0},this.stickRing&&(this.stickRing.classList.add("floating"),this.stickRing.style.left=`${o.clientX}px`,this.stickRing.style.top=`${o.clientY}px`),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")):this.lookId===null&&(this.lookId=o.pointerId,this.lookLast={x:o.clientX,y:o.clientY})},{signal:r}),window.addEventListener("pointermove",o=>{if(o.pointerId===this.stickId){let l=o.clientX-this.stickOrigin.x,h=o.clientY-this.stickOrigin.y,u=Math.hypot(l,h),d=5;if(u<d){this.stickVec={x:0,y:0},this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)");return}let f=Math.min(54,u),m=(f-d)/(54-d),y=l/u*m,p=h/u*m;this.stickVec={x:y,y:-p},this.stickKnob&&(this.stickKnob.style.transform=`translate(${l/u*f*.72}px, ${h/u*f*.72}px)`)}else if(o.pointerId===this.lookId){let c=o.clientX-this.lookLast.x,l=o.clientY-this.lookLast.y;this.lookLast={x:o.clientX,y:o.clientY};let h=o.pointerType==="mouse"?.0052:.0074;this.yawDelta-=c*h,this.pitchDelta-=l*(h*.68)}},{signal:r});let a=o=>{o.pointerId===this.stickId?(this.stickId=null,this.stickVec={x:0,y:0},this.stickRing&&(this.stickRing.classList.remove("floating"),this.stickRing.style.left="",this.stickRing.style.top=""),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")):o.pointerId===this.lookId&&(this.lookId=null)};window.addEventListener("pointerup",a,{signal:r}),window.addEventListener("pointercancel",a,{signal:r})}touchZone;stickRing;stickKnob;callbacks;keys=new Set;stickId=null;stickOrigin={x:0,y:0};stickVec={x:0,y:0};lookId=null;lookLast={x:0,y:0};yawDelta=0;pitchDelta=0;sprintToggle=!1;sprintHeld=!1;abort=new AbortController;resetTouch(){this.stickId=null,this.lookId=null,this.stickVec={x:0,y:0},this.sprintHeld=!1,this.sprintToggle=!1,this.stickRing&&(this.stickRing.classList.remove("floating"),this.stickRing.style.left="",this.stickRing.style.top=""),this.stickKnob&&(this.stickKnob.style.transform="translate(0px, 0px)")}sample(e){let t=l=>this.keys.has(l)?1:0,n=t("KeyD")-t("KeyA")+this.stickVec.x,i=t("KeyW")-t("KeyS")+this.stickVec.y,r=Math.hypot(n,i);r>1&&(n/=r,i/=r);let a=(t("ArrowLeft")-t("ArrowRight"))*e*2.4,o=(t("ArrowUp")-t("ArrowDown"))*e*1.45,c={moveX:n,moveZ:i,sprint:this.sprintToggle||this.sprintHeld||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),yawDelta:this.yawDelta+a,pitchDelta:this.pitchDelta+o};return this.yawDelta=0,this.pitchDelta=0,c}applyLook(e,t){e.yaw=Dt(e.yaw+t.yawDelta),e.pitch=wt(e.pitch+t.pitchDelta,-.58,.62)}destroy(){this.abort.abort()}};var ju=["\u963F\u6A02","\u8766\u9903","\u5C0F\u864E","\u963F\u73CD","\u5927\u6587","\u7F8E\u73B2","\u963F\u5091","\u6CE2\u4ED4"];function Rs(s,e){return[...(s??"").replace(/[\x00-\x1f<>\u202a-\u202e]/gu,"").trim()].slice(0,10).join("")||e}var Lr=class s{code;hostToken;phase="lobby";mapId="office";mapSize="compact";cap=Me.DEFAULT_CAP;botFill=0;round=0;countdownEnd=0;roundStart=0;nextElimAt=0;lastTickAt=0;seed=1;players=[];actors=[];takenLoot=new Map;hotLootId=-1;nextHotLootAt=0;events=[];nextEventId=1;winner;rng=Ho(12345);constructor(e,t){this.code=e,this.hostToken=t??crypto.randomUUID()}toPersistedState(){let e=this.phase==="result"?this.players:this.players.filter(t=>!t.bot);return{code:this.code,hostToken:this.hostToken,phase:this.phase,mapId:this.mapId,mapSize:this.mapSize,cap:this.cap,botFill:this.botFill,round:this.round,roundStart:this.roundStart,winner:this.winner,players:e.map(t=>({id:t.id,token:t.token,name:t.name,color:t.color,bot:t.bot,connected:t.connected,alive:t.alive,score:t.score,kills:t.kills,npcKills:t.npcKills,reason:t.reason,killedBy:t.killedBy,eliminatedAt:t.eliminatedAt}))}}static fromPersistedState(e){let t=new s(e.code||"ROOM",e.hostToken);(e.mapId==="office"||e.mapId==="christmas"||e.mapId==="gas")&&(t.mapId=e.mapId),(e.mapSize==="compact"||e.mapSize==="full")&&(t.mapSize=e.mapSize),Number.isInteger(e.cap)&&(t.cap=wt(e.cap,Me.MIN_PLAYERS,Me.MAX_PLAYERS)),Number.isInteger(e.botFill)&&(t.botFill=wt(e.botFill,0,6)),Number.isInteger(e.round)&&(t.round=Math.max(0,e.round)),typeof e.roundStart=="number"&&(t.roundStart=e.roundStart);let n=e.phase==="result";t.phase=n?"result":"lobby",n&&(t.winner=e.winner);let i=Array.isArray(e.players)?e.players:[];for(let r of i)!n&&r.bot||r.id&&t.players.push({id:r.id,token:r.token||"",name:Rs(r.name,"\u73A9\u5BB6"),color:Mt.includes(r.color)?r.color:Mt[t.players.length%Mt.length],bot:!!r.bot,connected:!!r.connected,slot:-1,alive:n?!!r.alive:!0,score:n&&Number(r.score)||0,ammo:Me.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:n&&Number(r.kills)||0,npcKills:n&&Number(r.npcKills)||0,penaltyUntil:0,reason:n&&r.reason||"",killedBy:n&&r.killedBy||"",eliminatedAt:n&&Number(r.eliminatedAt)||0,botNextActionAt:0});return t}ensureHydratedPlayer(e){if(this.players.some(l=>l.id===e.id||e.token&&!l.bot&&l.token===e.token))return;let t=this.players.filter(l=>!l.bot),n=new Set(t.map(l=>l.color)),i=Mt.find(l=>!n.has(l))??Mt[t.length%Mt.length],r=e.color&&Mt.includes(e.color)?e.color:i,a=Rs(e.name,`\u73A9\u5BB6${t.length+1}`),o=a,c=2;for(;t.some(l=>l.name===o);)o=`${[...a].slice(0,8).join("")}${c++}`;this.players.push({id:e.id,token:e.token,name:o,color:r,bot:!1,connected:!0,slot:-1,alive:!0,score:0,ammo:Me.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:0,npcKills:0,penaltyUntil:0,reason:"",killedBy:"",eliminatedAt:0,botNextActionAt:0})}get map(){return oi(this.mapId,this.mapSize)}setConfig(e){this.phase!=="lobby"&&this.phase!=="result"||(e.mapId&&["office","christmas","gas"].includes(e.mapId)&&(this.mapId=e.mapId),e.cap!==void 0&&Number.isInteger(e.cap)&&(this.cap=wt(e.cap,Me.MIN_PLAYERS,Me.MAX_PLAYERS)),e.botFill!==void 0&&Number.isInteger(e.botFill)&&(this.botFill=wt(e.botFill,0,6)))}joinPlayer(e){if(e.token){let h=this.players.find(u=>!u.bot&&u.token===e.token);if(h){if(h.connected=!0,this.phase==="lobby"){if(e.name){let u=Rs(e.name,h.name);this.players.some(d=>d!==h&&!d.bot&&d.name===u)||(h.name=u)}e.color&&Mt.includes(e.color)&&(h.color=e.color)}return{player:h}}}if(this.phase!=="lobby")return{error:"\u904A\u6232\u9032\u884C\u4E2D\uFF0C\u8ACB\u7B49\u5462\u5C40\u5B8C\u5497\u518D\u52A0\u5165"};let t=this.players.filter(h=>!h.bot);if(t.length>=this.cap)return{error:"\u623F\u9593\u5DF2\u6EFF"};let n=new Set(t.map(h=>h.color)),i=Mt.find(h=>!n.has(h))??Mt[t.length%Mt.length],r=e.color&&Mt.includes(e.color)?e.color:i,a=Rs(e.name,`\u73A9\u5BB6${t.length+1}`),o=a,c=2;for(;t.some(h=>h.name===o);)o=`${[...a].slice(0,8).join("")}${c++}`;let l={id:crypto.randomUUID().slice(0,8),token:e.token||crypto.randomUUID(),name:o,color:r,bot:!1,connected:!0,slot:-1,alive:!0,score:0,ammo:Me.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:0,npcKills:0,penaltyUntil:0,reason:"",killedBy:"",eliminatedAt:0,botNextActionAt:0};return this.players.push(l),{player:l}}updateProfile(e,t,n){if(this.phase!=="lobby")return;let i=this.players.find(a=>a.id===e&&!a.bot);if(!i)return;let r=Rs(t,i.name);this.players.some(a=>a!==i&&!a.bot&&a.name===r)||(i.name=r),Mt.includes(n)&&(i.color=n)}setDisconnected(e){let t=this.players.find(n=>n.id===e&&!n.bot);t&&(t.connected=!1)}leavePlayer(e){if(this.phase==="lobby"){let t=this.players.findIndex(n=>n.id===e&&!n.bot);t>=0&&this.players.splice(t,1)}else this.setDisconnected(e)}kickPlayer(e){let t=this.players.findIndex(n=>n.id===e&&!n.bot);t<0||(this.players.splice(t,1),this.phase!=="lobby"&&this.returnToLobby())}returnToLobby(){this.players=this.players.filter(e=>!e.bot),this.phase="lobby",this.actors=[],this.takenLoot.clear(),this.events=[],this.winner=void 0}startMatch(e=Date.now(),t){this.players=this.players.filter(f=>!f.bot);let n=Math.min(this.botFill,Math.max(0,this.cap-this.players.length));if(this.players.length+n<Me.MIN_PLAYERS)return{ok:!1,error:"\u81F3\u5C11\u9700\u8981 2 \u4F4D\u73A9\u5BB6\uFF08\u6216\u52A0\u5165 AI \u88DC\u4F4D\uFF09"};let r=new Set(this.players.map(f=>f.name)),a=new Set(this.players.map(f=>f.color));for(let f=0;f<n;f++){let m=ju.find(p=>!r.has(p))??`\u96FB\u8166${f+1}`;r.add(m);let y=Mt.find(p=>!a.has(p))??Mt[(this.players.length+f)%Mt.length];a.add(y),this.players.push({id:`bot-${f+1}`,token:"",name:m,color:y,bot:!0,connected:!0,slot:-1,alive:!0,score:0,ammo:Me.START_AMMO,ammoEarnedTier:0,stamina:100,weaponDrawn:!1,weaponFlashUntil:0,lastStealAt:0,lastWhistleAt:0,lastShootAt:0,lastStabAt:0,kills:0,npcKills:0,penaltyUntil:0,reason:"",killedBy:"",eliminatedAt:0,botNextActionAt:0})}this.round++,this.seed=t??(e^this.round*2654435761)>>>0,this.rng=Ho(this.seed),this.mapSize=Dc(this.players.length);let o=this.map,c=Nc(this.players.length,this.mapSize),l=this.players.length+c;this.phase="countdown",this.countdownEnd=e+Me.COUNTDOWN_MS,this.roundStart=this.countdownEnd,this.nextElimAt=this.roundStart+Me.ELIM_INTERVAL_MS,this.lastTickAt=e,this.takenLoot.clear(),this.events=[],this.winner=void 0;let h=Array.from({length:l},(f,m)=>m);for(let f=h.length-1;f>0;f--){let m=Math.floor(this.rng()*(f+1));[h[f],h[m]]=[h[m],h[f]]}let u=Array.from({length:o.waypoints.length},(f,m)=>m);for(let f=u.length-1;f>0;f--){let m=Math.floor(this.rng()*(f+1));[u[f],u[m]]=[u[m],u[f]]}let d=new Map;return this.players.forEach((f,m)=>{let y=h[m];f.slot=y,f.alive=!0,f.score=0,f.ammo=Me.START_AMMO,f.ammoEarnedTier=0,f.stamina=100,f.weaponDrawn=!1,f.weaponFlashUntil=0,f.lastStealAt=this.roundStart,f.lastWhistleAt=this.roundStart,f.lastShootAt=0,f.lastStabAt=0,f.kills=0,f.npcKills=0,f.penaltyUntil=0,f.feedback=void 0,f.reason="",f.killedBy="",f.eliminatedAt=0,f.botNextActionAt=this.roundStart+4e3+this.rng()*5e3,d.set(y,f)}),this.actors=Array.from({length:l},(f,m)=>{let y=u[m%u.length],p=o.waypoints[y],x=m>=u.length?.55:0,v=x?(this.rng()-.5)*x:0,w=x?(this.rng()-.5)*x:0,g=Ci(o.boxes,o.halfW,o.halfD,p.x+v,p.z+w)?p.x+v:p.x,T=Ci(o.boxes,o.halfW,o.halfD,p.x+v,p.z+w)?p.z+w:p.z,E=p.faceX!==void 0?Math.atan2(p.faceX-g,p.faceZ-T):(this.rng()*2-1)*Math.PI,_=d.get(m)??null;return{slot:m,playerId:_?.id??null,x:g,z:T,yaw:E,spd:0,alive:!0,deathAt:0,deathDir:0,weapon:0,weaponUntil:0,action:0,actionUntil:0,variant:Math.floor(this.rng()*8),wpIndex:y,path:[y],pathPos:0,pauseUntil:this.roundStart+600+this.rng()*2600,walkSpeed:Me.NPC_WALK_SPEED*(.94+this.rng()*.12)}}),this.rotateHotLoot(this.roundStart),{ok:!0}}rotateHotLoot(e){let t=this.map,n=t.loot.filter(o=>!this.takenLoot.has(o.id)&&o.id!==this.hotLootId),i=n.length>0?n:t.loot.filter(o=>!this.takenLoot.has(o.id));if(i.length===0){this.hotLootId=-1,this.nextHotLootAt=e+5e3;return}let r=i.filter(o=>o.points>=2),a=r.length>0?r:i;this.hotLootId=a[Math.floor(this.rng()*a.length)].id,this.nextHotLootAt=e+Me.HOT_LOOT_ROTATE_MS}pushEvent(e){this.events.push({id:this.nextEventId++,...e}),this.events.length>16&&this.events.splice(0,this.events.length-16)}pickNextPath(e,t){let n=t.waypoints.length;if(n<2)return;let i=e.wpIndex;for(let a=0;a<8;a++){let o=Math.floor(this.rng()*n);if(o!==e.wpIndex){i=o;break}}let r=Uc(t,e.wpIndex,i);r.length>=2&&(e.path=r,e.pathPos=1)}stepAutonomousActor(e,t,n,i){if(!e.alive){e.spd=0;return}if(n<e.pauseUntil){e.spd=0;let u=i.waypoints[e.wpIndex];if(u?.faceX!==void 0){let d=Math.atan2(u.faceX-e.x,u.faceZ-e.z);e.yaw=Dt(e.yaw+Dt(d-e.yaw)*Math.min(1,t*6))}return}if(e.pathPos>=e.path.length&&(this.pickNextPath(e,i),e.pathPos>=e.path.length)){e.pauseUntil=n+2e3,e.spd=0;return}let r=e.path[e.pathPos],a=i.waypoints[r],o=a.x-e.x,c=a.z-e.z,l=Math.hypot(o,c),h=e.walkSpeed*t;if(l<=h+.08)e.x=a.x,e.z=a.z,e.wpIndex=r,e.pathPos++,e.pathPos>=e.path.length&&(e.spd=0,e.pauseUntil=n+(a.pause?2e3+this.rng()*3400:400+this.rng()*1200),a.pause&&this.rng()<.55&&(e.action=3,e.actionUntil=n+2200));else{let u=Math.atan2(o,c);e.yaw=Dt(e.yaw+Dt(u-e.yaw)*Math.min(1,t*10)),e.x+=o/l*h,e.z+=c/l*h,e.spd=e.walkSpeed}}tick(e=Date.now()){if(this.phase==="lobby"||this.phase==="result"){this.lastTickAt=e;return}let t=wt((e-this.lastTickAt)/1e3,0,.12);if(this.lastTickAt=e,this.phase==="countdown")if(e>=this.countdownEnd)this.phase="play";else return;let n=this.map;for(let[a,o]of this.takenLoot.entries())e>=o&&this.takenLoot.delete(a);(e>=this.nextHotLootAt||this.hotLootId<0||this.takenLoot.has(this.hotLootId))&&this.rotateHotLoot(e);for(let a of this.actors){if(a.weaponUntil>0&&e>=a.weaponUntil){let c=a.playerId?this.players.find(l=>l.id===a.playerId):null;a.weapon=c?.weaponDrawn?1:0,a.weaponUntil=0}if(a.actionUntil>0&&e>=a.actionUntil&&(a.action=0,a.actionUntil=0),!a.alive)continue;let o=a.playerId?this.players.find(c=>c.id===a.playerId):null;!o||o.bot?this.stepAutonomousActor(a,t,e,n):(a.spd<=Me.PLAYER_WALK_SPEED+.15&&(o.stamina=wt(o.stamina+Me.STAMINA_REGEN_PER_SEC*t,0,100)),a.spd=Math.max(0,a.spd-t*1.2))}let i=new Set(this.takenLoot.keys());for(let a of this.players){if(!a.alive)continue;let o=this.actors[a.slot];if(!(!o||!o.alive)&&(e-a.lastStealAt>=Me.WHISTLE_IDLE_MS&&e-a.lastWhistleAt>=Me.WHISTLE_REPEAT_MS&&(a.lastWhistleAt=e,o.action=2,o.actionUntil=e+1300,this.pushEvent({at:e,type:"whistle",x:o.x,z:o.z,actorName:a.name})),a.bot&&e>=a.botNextActionAt)){a.botNextActionAt=e+1800+this.rng()*2400;let c=As(n,o.x,o.z,o.yaw,i);if(c>=0&&e-a.lastStealAt>4500){this.handleSteal(a.id,c,e),i.add(c);continue}let l=this.actors.find(h=>h.slot===o.slot||!h.alive||h.weapon===0&&h.action!==2?!1:sn(o.x,o.z,h.x,h.z)<7.5&&$n(n.boxes,o.x,o.z,h.x,h.z,!0));if(l&&this.rng()<.42){let h=Math.atan2(l.x-o.x,l.z-o.z);o.yaw=h,sn(o.x,o.z,l.x,l.z)<=Me.STAB_RANGE?this.handleStab(a.id,h,l.slot,e):a.ammo>0&&this.handleShoot(a.id,h,l.slot,e)}}}this.players.filter(a=>a.alive).length>1&&e>=this.nextElimAt&&this.runElimination(e),this.checkWin(e)}runElimination(e){let t=this.players.filter(a=>a.alive);if(t.length<=1)return;let n=Math.min(...t.map(a=>a.score)),i=t.filter(a=>a.score===n),r=[];if(n===0&&i.length<t.length||i.length===1?r=i:i.length<t.length&&(i.sort((a,o)=>a.lastStealAt-o.lastStealAt),r=[i[0]]),r.length>0){for(let o of r){o.alive=!1,o.reason=n===0?"\u96F6\u5206\u6DD8\u6C70":"\u6700\u4F4E\u5206\u6DD8\u6C70",o.eliminatedAt=e;let c=this.actors[o.slot];c&&(c.alive=!1,c.deathAt=e,c.deathDir=c.yaw,c.spd=0)}let a=this.actors[r[0].slot];this.pushEvent({at:e,type:"elim",x:a?.x??0,z:a?.z??0,targetName:r.map(o=>o.name).join("\u3001"),points:n,count:r.length})}else this.pushEvent({at:e,type:"tie",x:0,z:0,points:n});this.nextElimAt+=Me.ELIM_INTERVAL_MS}checkWin(e){if(this.phase!=="play")return;let t=this.players.filter(n=>n.alive);if(t.length<=1){this.phase="result";let n=t[0]??[...this.players].sort((i,r)=>r.score-i.score||r.eliminatedAt-i.eliminatedAt)[0];if(n){let i=n.kills>=2?"\u51B7\u8840\u5F71\u5E1D":n.score>=10?"\u4E16\u7D00\u795E\u5077":n.npcKills===0?"\u5B8C\u7F8E\u507D\u88DD\u8005":"\u6700\u5F8C\u751F\u9084\u8005";this.winner={id:n.id,name:n.name,color:n.color,score:n.score,kills:n.kills,title:i}}}}handleMove(e,t,n,i,r,a,o=Date.now()){if(this.phase!=="play")return;let c=this.players.find(T=>T.id===e&&!T.bot);if(!c||!c.alive)return;let l=this.actors[c.slot];if(!l||!l.alive||![t,n,i,r].every(Number.isFinite))return;let h=this.map,u=c.penaltyUntil>o,d=a&&c.stamina>2&&!u,f=d?Me.PLAYER_SPRINT_SPEED:u?Me.PLAYER_WALK_SPEED*.78:Me.PLAYER_WALK_SPEED,m=t-l.x,y=n-l.z,p=Math.hypot(m,y),x=f*.25+.55,v=t,w=n;p>x&&(v=l.x+m/p*x,w=l.z+y/p*x);let g={x:l.x,z:l.z};Ir(h.boxes,h.halfW,h.halfD,g,v-l.x,w-l.z),l.x=g.x,l.z=g.z,l.yaw=Dt(i),l.spd=wt(r,0,f),d&&l.spd>Me.PLAYER_WALK_SPEED+.2?c.stamina=wt(c.stamina-Me.STAMINA_DRAIN_PER_SEC*.055,0,100):c.stamina=wt(c.stamina+Me.STAMINA_REGEN_PER_SEC*.055,0,100)}handleSteal(e,t,n=Date.now()){if(this.phase!=="play")return!1;let i=this.players.find(d=>d.id===e);if(!i||!i.alive)return!1;let r=this.actors[i.slot];if(!r||!r.alive||this.takenLoot.has(t))return!1;let o=this.map.loot[t];if(!o||sn(r.x,r.z,o.x,o.z)>Me.STEAL_RANGE+.35)return!1;let c=t===this.hotLootId,l=o.points+(c?1:0);this.takenLoot.set(t,n+Me.LOOT_RESPAWN_MS),c&&this.rotateHotLoot(n),i.score+=l,i.lastStealAt=n,r.action=1,r.actionUntil=n+650;let h=Math.floor(i.score/Me.AMMO_REFILL_SCORE),u=!1;if(h>i.ammoEarnedTier){let d=i.ammo;i.ammo=Math.min(Me.MAX_AMMO,i.ammo+(h-i.ammoEarnedTier)),i.ammoEarnedTier=h,u=i.ammo>d}return(c||u)&&(i.feedback={id:this.nextEventId,kind:"ok",text:c?`\u{1F525} \u6436\u8D70\u7126\u9EDE\u5927\u734E\u300C${o.label}\u300D+${l} \u5206${u?" \xB7 \u{1F52B} +1\u5F48":""}\uFF01`:"\u{1F52B} \u5077\u6EFF\u5206\u6578\uFF01\u88DC\u5145 1 \u767C\u5B50\u5F48\uFF01"}),this.pushEvent({at:n,type:"steal",x:o.x,z:o.z,actorName:i.name,itemLabel:o.label,points:l,...c?{hot:!0}:{}}),!0}handleDraw(e,t,n=Date.now()){if(this.phase!=="play")return;let i=this.players.find(a=>a.id===e);if(!i||!i.alive||t&&i.penaltyUntil>n)return;i.weaponDrawn=t&&i.ammo>0;let r=this.actors[i.slot];r&&r.alive&&(r.weapon=i.weaponDrawn?1:0,r.weaponUntil=0)}handleEmote(e,t=Date.now()){if(this.phase!=="play")return;let n=this.players.find(r=>r.id===e);if(!n||!n.alive)return;let i=this.actors[n.slot];!i||!i.alive||(n.weaponDrawn=!1,i.weapon=0,i.weaponUntil=0,i.action=3,i.actionUntil=t+2400)}resolveTarget(e,t,n,i,r){let a=this.map;if(r!==void 0&&r>=0&&r<this.actors.length&&r!==e.slot){let l=this.actors[r];if(l.alive){let h=sn(e.x,e.z,l.x,l.z),u=Math.atan2(l.x-e.x,l.z-e.z),d=Math.max(i,Math.atan2(.55,Math.max(.5,h)));if(h<=n&&Math.abs(Dt(u-t))<=d&&$n(a.boxes,e.x,e.z,l.x,l.z,!0))return l}}let o=null,c=n;for(let l of this.actors){if(l.slot===e.slot||!l.alive)continue;let h=sn(e.x,e.z,l.x,l.z);if(h>c)continue;let u=Math.atan2(l.x-e.x,l.z-e.z),d=Math.max(i,Math.atan2(.45,Math.max(.5,h)));Math.abs(Dt(u-t))<=d&&$n(a.boxes,e.x,e.z,l.x,l.z,!0)&&(o=l,c=h)}return o}applyNpcPenalty(e,t,n,i,r){e.npcKills++;let a=Math.min(e.score,Me.NPC_KILL_PENALTY_SCORE);e.score=Math.max(0,e.score-Me.NPC_KILL_PENALTY_SCORE),e.penaltyUntil=r+Me.NPC_KILL_PENALTY_MS,e.weaponDrawn=!1,e.feedback={id:this.nextEventId,kind:"bad",text:`\u274C \u6BBA\u932F\u7121\u8F9C NPC\uFF01${a>0?`\u6263 ${a} \u5206 \xB7 `:""}\u7981\u6B66\u66B4\u9732 ${Me.NPC_KILL_PENALTY_MS/1e3} \u79D2`},this.pushEvent({at:r,type:"npc_kill",x:t.x,z:t.z,tx:n.x,tz:n.z,actorName:e.name,points:a,weapon:i})}handleShoot(e,t,n,i=Date.now()){if(this.phase!=="play")return!1;let r=this.players.find(c=>c.id===e);if(!r||!r.alive||r.ammo<=0||r.penaltyUntil>i||i-r.lastShootAt<Me.SHOOT_COOLDOWN_MS)return!1;let a=this.actors[r.slot];if(!a||!a.alive)return!1;r.ammo--,r.lastShootAt=i,r.ammo<=0&&(r.weaponDrawn=!1),a.yaw=Dt(t),a.weapon=1,a.weaponUntil=i+1600;let o=this.resolveTarget(a,t,Me.SHOOT_RANGE,.22,n);if(o)if(o.alive=!1,o.deathAt=i,o.deathDir=t,o.spd=0,o.playerId){let c=this.players.find(l=>l.id===o.playerId);c&&(c.alive=!1,c.reason="\u4E2D\u69CD\u51FA\u5C40",c.killedBy=r.name,c.eliminatedAt=i,r.kills++,r.feedback={id:this.nextEventId,kind:"ok",text:`\u{1F3AF} \u4E00\u69CD\u6DD8\u6C70\u771F\u4EBA\uFF1A${c.name}\uFF01`},this.pushEvent({at:i,type:"kill",x:a.x,z:a.z,tx:o.x,tz:o.z,actorName:r.name,targetName:c.name,weapon:"gun"}),this.checkWin(i))}else this.applyNpcPenalty(r,a,o,"gun",i);else{let c=a.x+Math.sin(t)*9,l=a.z+Math.cos(t)*9;this.pushEvent({at:i,type:"shoot",x:a.x,z:a.z,tx:c,tz:l,actorName:r.name,weapon:"gun"})}return!0}handleStab(e,t,n,i=Date.now()){if(this.phase!=="play")return!1;let r=this.players.find(c=>c.id===e);if(!r||!r.alive||r.penaltyUntil>i||i-r.lastStabAt<Me.STAB_COOLDOWN_MS)return!1;let a=this.actors[r.slot];if(!a||!a.alive)return!1;r.lastStabAt=i,a.yaw=Dt(t),a.weapon=2,a.weaponUntil=i+750;let o=this.resolveTarget(a,t,Me.STAB_RANGE,Me.STAB_CONE_RAD,n);if(o)if(o.alive=!1,o.deathAt=i,o.deathDir=t,o.spd=0,o.playerId){let c=this.players.find(l=>l.id===o.playerId);c&&(c.alive=!1,c.reason="\u906D\u6697\u6BBA\u51FA\u5C40",c.killedBy=r.name,c.eliminatedAt=i,r.kills++,r.feedback={id:this.nextEventId,kind:"ok",text:`\u{1F52A} \u7121\u8072\u6697\u6BBA\u771F\u4EBA\uFF1A${c.name}\uFF01`},this.pushEvent({at:i,type:"kill",x:a.x,z:a.z,tx:o.x,tz:o.z,actorName:r.name,targetName:c.name,weapon:"stab"}),this.checkWin(i))}else this.applyNpcPenalty(r,a,o,"stab",i);else this.pushEvent({at:i,type:"stab",x:a.x,z:a.z,actorName:r.name,weapon:"stab"});return!0}getSnapshot(e,t=Date.now()){let n=e.role==="host",i=!n&&e.playerId?this.players.find(l=>l.id===e.playerId):void 0,r=this.phase==="result",a=this.players.map(l=>({id:l.id,name:l.name,color:l.color,alive:l.alive,bot:l.bot,connected:l.connected,...r||l===i?{score:l.score,kills:l.kills,npcKills:l.npcKills,reason:l.reason,survivedSec:l.alive?Math.max(0,Math.floor((t-this.roundStart)/1e3)):Math.max(0,Math.floor((l.eliminatedAt-this.roundStart)/1e3))}:{}})),o;if(n&&this.phase==="play"){let l=this.players.filter(h=>h.alive);if(l.length>=2){let h=Math.min(...l.map(d=>d.score));Math.max(...l.map(d=>d.score))>h&&(o=l.filter(d=>d.score===h).map(d=>d.id))}}let c={type:"state",code:this.code,phase:this.phase,mapId:this.mapId,mapSize:this.mapSize,cap:this.cap,botFill:this.botFill,round:this.round,now:t,countdownEnd:this.countdownEnd,roundStart:this.roundStart,nextElimAt:this.nextElimAt,elimInterval:Me.ELIM_INTERVAL_MS,aliveCount:this.players.filter(l=>l.alive).length,npcCount:this.actors.filter(l=>!l.playerId&&l.alive).length,host:n,me:i?.id,mySlot:i?i.slot:void 0,players:a,...o?{dangerIds:o}:{},winner:this.winner};if((this.phase==="countdown"||this.phase==="play"||this.phase==="result")&&(c.actors=this.actors.map(l=>{let h=l.playerId?this.players.find(d=>d.id===l.playerId):void 0,u=!!h&&h.penaltyUntil>t;return{i:l.slot,x:+l.x.toFixed(2),z:+l.z.toFixed(2),yaw:+l.yaw.toFixed(3),spd:+l.spd.toFixed(2),alive:l.alive,deathAt:l.deathAt,deathDir:+l.deathDir.toFixed(2),weapon:l.weapon,action:l.action,...u?{penalty:!0}:{},variant:l.variant,...n&&h?{name:h.name,color:h.color,pid:h.id,bot:h.bot}:{}}}),c.takenLoot=Array.from(this.takenLoot.keys()),c.hotLootId=this.hotLootId,c.events=this.events.map(l=>n||r?l:l.type==="steal"||l.type==="whistle"||l.type==="shoot"||l.type==="stab"||l.type==="npc_kill"?{...l,actorName:void 0,targetName:void 0}:l)),i){let l=Math.max(i.lastStealAt+Me.WHISTLE_IDLE_MS,i.lastWhistleAt+Me.WHISTLE_REPEAT_MS);c.self={score:i.score,ammo:i.ammo,maxAmmo:Me.MAX_AMMO,stamina:Math.round(i.stamina),whistleIn:Math.max(0,l-t),stabReadyIn:Math.max(0,i.lastStabAt+Me.STAB_COOLDOWN_MS-t),shootReadyIn:Math.max(0,i.lastShootAt+Me.SHOOT_COOLDOWN_MS-t),penaltyIn:Math.max(0,i.penaltyUntil-t),weaponDrawn:i.weaponDrawn,alive:i.alive,reason:i.reason,killedBy:i.killedBy,kills:i.kills,npcKills:i.npcKills,feedback:i.feedback}}return c}};var Dr=class{constructor(e,t,n){this.code=e;this.hello=t;this.handlers=n;this.connect()}code;hello;handlers;ws=null;closed=!1;retryTimer=null;pingTimer=null;clearPing(){this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null)}connect(){if(this.closed)return;this.clearPing();let e=location.protocol==="https:"?"wss:":"ws:",t=new WebSocket(`${e}//${location.host}/ws/${this.code}`);this.ws=t,t.addEventListener("open",()=>{this.ws!==t||this.closed||(this.handlers.onStatus(!0),t.send(JSON.stringify({type:"hello",...this.hello})),this.pingTimer=setInterval(()=>{if(this.ws===t&&t.readyState===WebSocket.OPEN)try{t.send("ping")}catch{}},25e3))}),t.addEventListener("message",n=>{if(this.ws!==t)return;let i=String(n.data);if(i==="pong")return;let r;try{r=JSON.parse(i)}catch{return}if(r.type==="welcome"){let a=String(r.token||"");this.hello.token=a,this.handlers.onWelcome({role:r.role,code:String(r.code),token:a,playerId:r.playerId?String(r.playerId):void 0})}else r.type==="state"?this.handlers.onState(r):r.type==="error"&&this.handlers.onError(String(r.message||"\u9023\u7DDA\u932F\u8AA4"))}),t.addEventListener("close",n=>{this.ws===t&&(this.clearPing(),this.handlers.onStatus(!1),!(this.closed||n.code>=4e3)&&(this.retryTimer=setTimeout(()=>this.connect(),1200)))}),t.addEventListener("error",()=>{})}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}close(){this.closed=!0,this.clearPing(),this.retryTimer&&clearTimeout(this.retryTimer);try{this.ws?.close(1e3)}catch{}this.ws=null}},Nr=class{constructor(e,t){this.onState=t;if(this.role=e.role,this.engine=new Lr("SOLO"),this.engine.setConfig({mapId:e.mapId,cap:7,botFill:e.botCount??4}),e.role==="player"){let i=this.engine.joinPlayer({name:e.playerName||"\u4F60"});this.playerId=i.player?.id}this.engine.startMatch(Date.now());let n=()=>{this.engine.tick(Date.now()),this.onState(this.engine.getSnapshot(this.role==="host"?{role:"host"}:{role:"player",playerId:this.playerId},Date.now()))};n(),this.timer=setInterval(n,50)}onState;engine;timer;playerId;role;send(e){let t=Date.now();e.type==="start"?this.engine.startMatch(t):e.type==="config"?this.engine.setConfig({mapId:e.mapId,cap:e.cap,botFill:e.botFill}):this.playerId&&(e.type==="move"?this.engine.handleMove(this.playerId,e.x,e.z,e.yaw,e.spd,e.sprint,t):e.type==="steal"?this.engine.handleSteal(this.playerId,e.lootId,t):e.type==="draw"?this.engine.handleDraw(this.playerId,e.drawn,t):e.type==="shoot"?this.engine.handleShoot(this.playerId,e.yaw,e.targetSlot,t):e.type==="stab"?this.engine.handleStab(this.playerId,e.yaw,e.targetSlot,t):e.type==="emote"&&this.engine.handleEmote(this.playerId,t))}close(){clearInterval(this.timer)}};var hh=0,Ml=1,uh=2;var ir=1,ka=2,xs=3,yi=0,Jt=1,Ot=2,Oi=0,_s=1,Sl=2,El=3,wl=4,dh=5;var Bi=100,fh=101,ph=102,mh=103,gh=104,xh=200,_h=201,yh=202,vh=203,Tl=204,Al=205,bh=206,Mh=207,Sh=208,Eh=209,wh=210,Th=211,Ah=212,Rh=213,Ch=214,ha=0,ua=1,da=2,rs=3,fa=4,pa=5,ma=6,ga=7,Rl=0,Ih=1,Ph=2,Gn=0,Cl=1,Il=2,Pl=3,sr=4,Ll=5,Dl=6,Nl=7;var Ul=300,si=301,vi=302,rr=303,ar=304,Ui=1e3,Fn=1001,xa=1002,yt=1003,za=1004;var Fl=1005;var Yt=1006,Lh=1007;var ki=1008;var en=1009,Ol=1010,Bl=1011,ys=1012,Ha=1013,In=1014,yn=1015,Pn=1016,Ga=1017,Va=1018,zi=1020,kl=35902,zl=35899,Hl=1021,Gl=1022,Ln=1023,Bn=1026,Vn=1027,Vl=1028,Wa=1029,bi=1030,Xa=1031;var qa=1033,or=33776,lr=33777,cr=33778,hr=33779,$a=35840,Ya=35841,Za=35842,Ka=35843,Ja=36196,Qa=37492,ja=37496,eo=37488,to=37489,ur=37490,no=37491,io=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,_o=36492,yo=36494,vo=36495,bo=36283,Mo=36284,dr=36285,So=36286;var Ds=2300,_a=2301,la=2302,fl=2303,pl=2400,ml=2401,gl=2402;var Dh=3200;var Eo=0,Nh=1,ri="",$t="srgb",Ns="srgb-linear",Us="linear",rt="srgb";var ca=7680;var Uh=519,Fh=512,Oh=513,Bh=514,Wl=515,kh=516,zh=517,Xl=518,ql=519,Hh=35044;var $l="300 es",mn=2e3,as=2001;function ed(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(td.Float16Array=Float16Array);function nd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gh(){let s=Fs("canvas");return s.style.display="block",s}var Fc={},os=null;function Yl(...s){let e="THREE."+s.shift();os?os("log",e,...s):console.log(e,...s)}function Vh(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Oe(...s){s=Vh(s);let e="THREE."+s.shift();if(os)os("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=Vh(s);let e="THREE."+s.shift();if(os)os("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function On(...s){let e=s.join(" ");e in Fc||(Fc[e]=!0,Oe(...s))}function Wh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xh={[ha]:ha,[da]:ma,[fa]:fa,[rs]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:rs},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,ya=180/Math.PI;function fr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function id(s,e){return(s%e+e)%e}function Wo(s,e,t){return(1-t)*s+t*e}function wo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Zl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function rd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*y;p<0&&(d=-d,f=-f,m=-m,y=-y,p=-p);let x=1-o;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);x=Math.sin(x*v)/w,o=Math.sin(o*v)/w,c=c*x+d*o,l=l*x+f*o,h=h*x+m*o,u=u*x+y*o}else{c=c*x+d*o,l=l*x+f*o,h=h*x+m*o,u=u*x+y*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xo.copy(this).projectOnVector(e),this.sub(Xo)}reflect(e){return this.sub(Xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xo=new F,Oc=new zn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=i[0],p=i[3],x=i[6],v=i[1],w=i[4],g=i[7],T=i[2],E=i[5],_=i[8];return r[0]=a*y+o*v+c*T,r[3]=a*p+o*w+c*E,r[6]=a*x+o*g+c*_,r[1]=l*y+h*v+u*T,r[4]=l*p+h*w+u*E,r[7]=l*x+h*g+u*_,r[2]=d*y+f*v+m*T,r[5]=d*p+f*w+m*E,r[8]=d*x+f*g+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=d*y,e[4]=(h*t-i*c)*y,e[5]=(i*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qo.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qo.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qo=new Be,Bc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let s={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Us:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ns]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}var je=ad();function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xi,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=Fs("canvas")),Xi.width=e.width,Xi.height=e.height;let i=Xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push($o(i[a].image)):r.push($o(i[a]))}else r=$o(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function $o(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var ld=0,Yo=new F,Zt=class s extends kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=Yt,a=ki,o=Ln,c=en,l=s.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=fr(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Ul;Zt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],p=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,g=(f+1)/2,T=(x+1)/2,E=(h+d)/4,_=(u+y)/4,M=(m+p)/4;return w>g&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=_/n):g>T?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=E/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ls(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yt,this.minFilter=yt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yt,this.minFilter=yt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,m,y,p)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,m,y,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=y,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,hd)}lookAt(e,t,n){let i=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),Ur.crossVectors(rn,li),i[0]=li.x,i[4]=Ur.x,i[8]=rn.x,i[1]=li.y,i[5]=Ur.y,i[9]=rn.y,i[2]=li.z,i[6]=Ur.z,i[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],x=n[14],v=n[3],w=n[7],g=n[11],T=n[15],E=i[0],_=i[4],M=i[8],C=i[12],R=i[1],D=i[5],U=i[9],P=i[13],O=i[2],B=i[6],Z=i[10],W=i[14],q=i[3],H=i[7],$=i[11],ce=i[15];return r[0]=a*E+o*R+c*O+l*q,r[4]=a*_+o*D+c*B+l*H,r[8]=a*M+o*U+c*Z+l*$,r[12]=a*C+o*P+c*W+l*ce,r[1]=h*E+u*R+d*O+f*q,r[5]=h*_+u*D+d*B+f*H,r[9]=h*M+u*U+d*Z+f*$,r[13]=h*C+u*P+d*W+f*ce,r[2]=m*E+y*R+p*O+x*q,r[6]=m*_+y*D+p*B+x*H,r[10]=m*M+y*U+p*Z+x*$,r[14]=m*C+y*P+p*W+x*ce,r[3]=v*E+w*R+g*O+T*q,r[7]=v*_+w*D+g*B+T*H,r[11]=v*M+w*U+g*Z+T*$,r[15]=v*C+w*P+g*W+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],x=e[15],v=c*f-l*d,w=o*f-l*u,g=o*d-c*u,T=a*f-l*h,E=a*d-c*h,_=a*u-o*h;return t*(y*v-p*w+x*g)-n*(m*v-p*T+x*E)+i*(m*w-y*T+x*_)-r*(m*g-y*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],x=e[15],v=t*o-n*a,w=t*c-i*a,g=t*l-r*a,T=n*c-i*o,E=n*l-r*o,_=i*l-r*c,M=h*y-u*m,C=h*p-d*m,R=h*x-f*m,D=u*p-d*y,U=u*x-f*y,P=d*x-f*p,O=v*P-w*U+g*D+T*R-E*C+_*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(o*P-c*U+l*D)*B,e[1]=(i*U-n*P-r*D)*B,e[2]=(y*_-p*E+x*T)*B,e[3]=(d*E-u*_-f*T)*B,e[4]=(c*R-a*P-l*C)*B,e[5]=(t*P-i*R+r*C)*B,e[6]=(p*g-m*_-x*w)*B,e[7]=(h*_-d*g+f*w)*B,e[8]=(a*U-o*R+l*M)*B,e[9]=(n*R-t*U-r*M)*B,e[10]=(m*E-y*g+x*v)*B,e[11]=(u*g-h*E-f*v)*B,e[12]=(o*C-a*D-c*M)*B,e[13]=(t*D-n*C+i*M)*B,e[14]=(y*w-m*T-p*v)*B,e[15]=(h*T-u*w+d*v)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,y=a*h,p=a*u,x=o*u,v=c*l,w=c*h,g=c*u,T=n.x,E=n.y,_=n.z;return i[0]=(1-(y+x))*T,i[1]=(f+g)*T,i[2]=(m-w)*T,i[3]=0,i[4]=(f-g)*E,i[5]=(1-(d+x))*E,i[6]=(p+v)*E,i[7]=0,i[8]=(m+w)*_,i[9]=(p-v)*_,i[10]=(1-(d+y))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qi.set(i[0],i[1],i[2]).length(),o=qi.set(i[4],i[5],i[6]).length(),c=qi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),wn.copy(this);let l=1/a,h=1/o,u=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=mn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===mn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===as)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===mn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===as)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new F,wn=new ft,cd=new F(0,0,0),hd=new F(1,1,1),li=new F,Ur=new F,rn=new F,zc=new ft,Hc=new zn,ei=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ud=0,Gc=new F,$i=new zn,Yn=new ft,Fr=new F,Cs=new F,dd=new F,fd=new zn,Vc=new F(1,0,0),Wc=new F(0,1,0),Xc=new F(0,0,1),qc={type:"added"},pd={type:"removed"},Yi={type:"childadded",child:null},Zo={type:"childremoved",child:null},Ko=!0,Jo=!0,Kt=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new ei,n=new zn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Be}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ko,this.matrixWorldAutoUpdate=Jo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Cs,Fr,this.up):Yn.lookAt(Fr,Cs,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Yn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo=e}};Kt.DEFAULT_UP=new F(0,1,0);var Ge=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),x=this._getHandJoint(l,y);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Qo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=id(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qo(a,r,e+1/3),this.g=Qo(a,r,e),this.b=Qo(a,r,e-1/3)}return je.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return je.workingToColorSpace(Ht.copy(this),e),Math.round(et(Ht.r*255,0,255))*65536+Math.round(et(Ht.g*255,0,255))*256+Math.round(et(Ht.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,i=Ht.g,r=Ht.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=$t){je.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,i=Ht.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ii),Tn.s===0&&(Tn.h=Ii.h),Ii.s===0&&(Ii.h=Tn.h);let n=Wo(Tn.h,Ii.h,t),i=Wo(Tn.s,Ii.s,t),r=Wo(Tn.l,Ii.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ve;Ve.NAMES=qh;var hs=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new F,Zn=new F,jo=new F,Kn=new F,Zi=new F,Ki=new F,$c=new F,el=new F,tl=new F,nl=new F,il=new ht,sl=new ht,rl=new ht,zs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),An.subVectors(e,t),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){An.subVectors(i,t),Zn.subVectors(n,t),jo.subVectors(e,t);let a=An.dot(An),o=An.dot(Zn),c=An.dot(jo),l=Zn.dot(Zn),h=Zn.dot(jo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(e,t,n,i){return An.subVectors(n,t),Zn.subVectors(e,t),An.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Zi.subVectors(i,n),Ki.subVectors(r,n),el.subVectors(e,n);let c=Zi.dot(el),l=Ki.dot(el);if(c<=0&&l<=0)return t.copy(n);tl.subVectors(e,i);let h=Zi.dot(tl),u=Ki.dot(tl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Zi,a);nl.subVectors(e,r);let f=Zi.dot(nl),m=Ki.dot(nl);if(m>=0&&f<=m)return t.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ki,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return $c.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector($c,o);let x=1/(p+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Is),Br.subVectors(this.max,Is),Ji.subVectors(e.a,Is),Qi.subVectors(e.b,Is),ji.subVectors(e.c,Is),!al(gd,Ji,Qi,ji,Br)))return!1;ci.subVectors(Qi,Ji),hi.subVectors(ji,Qi),Pi.subVectors(Ji,ji);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Pi.y,Pi.x,0];return al(t,Ji,Qi,ji,Br)?(kr.crossVectors(ci,hi),t=[kr.x,kr.y,kr.z],al(t,Ji,Qi,ji,Br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,Or=new di,Ji=new F,Qi=new F,ji=new F,ci=new F,hi=new F,Pi=new F,Is=new F,Br=new F,kr=new F,Li=new F,gd=[1,0,0,0,1,0,0,0,1];function al(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Li.fromArray(s,r);let o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tt=new F,zr=new ze,xd=0,gn=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rd(e,this.array)}};var Hs=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new di,Ps=new F,ol=new F,Fi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(ol)),this.expandByPoint(Ps.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,pn=new ft,ll=new Kt,es=new F,an=new di,Ls=new di,Nn=new F,Hr=new F,Gr=new F,Nt=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?Gs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,an.min),Gr.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(an.min,Ls.min),Gr.addVectors(an.max,Ls.max),an.expandByPoint(Hr),an.expandByPoint(Gr)):(an.expandByPoint(Ls.min),an.expandByPoint(Ls.max))}an.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nn.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(e,l),Nn.add(es)),i=Math.max(i,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,c[C]=new F;let h=new F,u=new F,d=new F,f=new ze,m=new ze,y=new ze,p=new F,x=new F;function v(C,R,D){l[C]=l[R]=l[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(U),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(U),o[C].add(p),o[R].add(p),o[D].add(p),c[C].add(x),c[R].add(x),c[D].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let D=w[C],U=D.start,P=D.count;for(let O=U,B=Math.min(e.count,U+P);O<B;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let g=new F,T=new F,E=new F,_=new F;function M(C){E.fromBufferAttribute(i,C),_.copy(E);let R=o[C];g.copy(R),g.sub(E.multiplyScalar(E.dot(R))).normalize(),g.lengthSq()===0&&(Math.abs(_.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(_,g).normalize()),T.crossVectors(_,R);let U=T.dot(c[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,U)}for(let C=0,R=n.count;C<R;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let x=0;x<h;x++)d[m++]=l[f++]}return new gn(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cl=new F,vd=new F,bd=new Be,Cn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cl.subVectors(n,t).cross(vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(cl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),i=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Md=0,ti=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=_s,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qn=new F,hl=new F,Vr=new F,Wr=new F,Vs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Wr.dot(this.direction),c=-Wr.dot(Vr),l=Wr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hl).addScaledVector(Vr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,y=t.y-a.y,p=t.z-a.z,x=n.x-a.x,v=n.y-a.y,w=n.z-a.z,g=Math.abs(c),T=Math.abs(l),E=Math.abs(h),_,M,C,R,D,U,P,O,B,Z,W,q;if(g>=T&&g>=E?(C=c,U=u,B=m,q=x,c>=0?(_=l,M=h,R=d,D=f,P=y,O=p,Z=v,W=w):(_=h,M=l,R=f,D=d,P=p,O=y,Z=w,W=v)):T>=E?(C=l,U=d,B=y,q=v,l>=0?(_=h,M=c,R=f,D=u,P=p,O=m,Z=w,W=x):(_=c,M=h,R=u,D=f,P=m,O=p,Z=x,W=w)):(C=h,U=f,B=p,q=w,h>=0?(_=c,M=l,R=u,D=d,P=m,O=y,Z=x,W=v):(_=l,M=c,R=d,D=u,P=y,O=m,Z=v,W=x)),C===0)return null;let H=_/C,$=M/C,ce=1/C,be=R-H*U,Ke=D-$*U,Q=P-H*B,_e=O-$*B,Ee=Z-H*q,Pe=W-$*q,ye=Ee*_e-Pe*Q,He=be*Pe-Ke*Ee,St=Q*Ke-_e*be;if(i){if(ye<0||He<0||St<0)return null}else if((ye<0||He<0||St<0)&&(ye>0||He>0||St>0))return null;let Le=ye+He+St;if(Le===0)return null;let at=ce*(ye*U+He*B+St*q);return(Le>0?at<0:at>0)?null:this.at(at/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yc=new ft,Di=new Vs,Xr=new Fi,Zc=new F,qr=new F,$r=new F,Yr=new F,Kc=new F,Jc=new F,Qc=new F,Zr=new ze,Kr=new ze,Jr=new ze,ul=new ht,Qr=new ht,jc=new F,jr=new F,G=class extends Kt{constructor(e=new Nt,t=new it){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Qr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ul.fromBufferAttribute(a[l],t),o?Qr.addScaledVector(ul,u):Qr.addScaledVector(ul.sub(n),u))}n.add(Qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(Xr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Xr,Zc)===null||Di.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(Yc.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],x=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,T=w;g<T;g+=3){let E=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=ea(this,x,e,n,l,h,u,E,_,M),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let v=o.getX(p),w=o.getX(p+1),g=o.getX(p+2);i=ea(this,a,e,n,l,h,u,v,w,g),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],x=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,T=w;g<T;g+=3){let E=g,_=g+1,M=g+2;i=ea(this,x,e,n,l,h,u,E,_,M),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let v=p,w=p+1,g=p+2;i=ea(this,a,e,n,l,h,u,v,w,g),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Sd(s,e,t,n,i,r,a,o){let c;if(e.side===Jt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===yi,o),c===null)return null;jr.copy(o),jr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(jr);return l<t.near||l>t.far?null:{distance:l,point:jr.clone(),object:s}}function ea(s,e,t,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,qr),s.getVertexAttribute("position",c,$r),s.getVertexAttribute("position",l,Yr);let h=Sd(s,e,t,n,qr,$r,Yr,jc);if(h){let u=new F;zs.getBarycoord(jc,qr,$r,Yr,u),i&&(s.getVertexAttribute("uv",o,Zr),s.getVertexAttribute("uv",c,Kr),s.getVertexAttribute("uv",l,Jr),h.uv=new ze().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),r&&(s.getVertexAttribute("uv1",o,Zr),s.getVertexAttribute("uv1",c,Kr),s.getVertexAttribute("uv1",l,Jr),h.uv1=new ze().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),a&&(s.getVertexAttribute("normal",o,Kc),s.getVertexAttribute("normal",c,Jc),s.getVertexAttribute("normal",l,Qc),h.normal=new F().addScaledVector(Kc,u.x).addScaledVector(Jc,u.y).addScaledVector(Qc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};zs.getNormal(qr,$r,Yr,d.normal),h.face=d,h.barycoord=u}return h}var Sa=class extends Zt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=yt,h=yt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=new Fi,Ed=new ze(.5,.5),ta=new F,fi=class{constructor(e=new Cn,t=new Cn,n=new Cn,i=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],x=r[11],v=r[12],w=r[13],g=r[14],T=r[15];if(i[0].setComponents(l-a,f-h,x-m,T-v).normalize(),i[1].setComponents(l+a,f+h,x+m,T+v).normalize(),i[2].setComponents(l+o,f+u,x+y,T+w).normalize(),i[3].setComponents(l-o,f-u,x-y,T-w).normalize(),n)i[4].setComponents(c,d,p,g).normalize(),i[5].setComponents(l-c,f-d,x-p,T-g).normalize();else if(i[4].setComponents(l-c,f-d,x-p,T-g).normalize(),t===mn)i[5].setComponents(l+c,f+d,x+p,T+g).normalize();else if(t===as)i[5].setComponents(c,d,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Ed.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ta.x=i.normal.x>0?e.max.x:e.min.x,ta.y=i.normal.y>0?e.max.y:e.min.y,ta.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new ft,Ea=class s{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new fi),n[i].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new fi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var us=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},th=new ft,xl=new Vs,na=new Fi,ia=new F,Ws=class extends Kt{constructor(e=new Nt,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;th.copy(i).invert(),xl.copy(e.ray).applyMatrix4(th);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,y=f;m<y;m++){let p=l.getX(m);ia.fromBufferAttribute(u,p),nh(ia,p,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,y=f;m<y;m++)ia.fromBufferAttribute(u,m),nh(ia,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nh(s,e,t,n,i,r,a){let o=xl.distanceSqToPoint(s);if(o<t){let c=new F;xl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xs=class extends Zt{constructor(e=[],t=si,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends Zt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Zt{constructor(e,t,n=In,i,r,a,o=yt,c=yt,l,h=Bn,u=1){if(h!==Bn&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$s=class extends ni{constructor(e,t=In,n=si,i,r,a=yt,o=yt,c,l=Bn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ae=class s extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function m(y,p,x,v,w,g,T,E,_,M,C){let R=g/_,D=T/M,U=g/2,P=T/2,O=E/2,B=_+1,Z=M+1,W=0,q=0,H=new F;for(let $=0;$<Z;$++){let ce=$*D-P;for(let be=0;be<B;be++){let Ke=be*R-U;H[y]=Ke*v,H[p]=ce*w,H[x]=O,l.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[x]=E>0?1:-1,h.push(H.x,H.y,H.z),u.push(be/_),u.push(1-$/M),W+=1}}for(let $=0;$<M;$++)for(let ce=0;ce<_;ce++){let be=d+ce+B*$,Ke=d+ce+B*($+1),Q=d+(ce+1)+B*($+1),_e=d+(ce+1)+B*$;c.push(be,Ke,_e),c.push(Ke,Q,_e),q+=6}o.addGroup(f,q,C),f+=q,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ds=class s extends Nt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,y=i+1,p=new F,x=new F;for(let v=0;v<=m;v++){let w=0,g=0,T=0,E=0;if(v<=n){let C=v/n,R=C*Math.PI/2;g=-h-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),w=C*u}else if(v<=n+r){let C=(v-n)/r;g=-h+C*t,T=e,E=0,w=u+C*d}else{let C=(v-n-r)/n,R=C*Math.PI/2;g=h+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),w=u+d+C*u}let _=Math.max(0,Math.min(1,w/f)),M=0;v===0?M=-.5/i:v===m&&(M=.5/i);for(let C=0;C<=i;C++){let R=C/i,D=R*Math.PI*2,U=Math.sin(D),P=Math.cos(D);x.x=-T*P,x.y=g,x.z=T*U,o.push(x.x,x.y,x.z),p.set(-T*P,E,T*U),p.normalize(),c.push(p.x,p.y,p.z),l.push(R+M,_)}if(v>0){let C=(v-1)*y;for(let R=0;R<i;R++){let D=C+R,U=C+R+1,P=v*y+R,O=v*y+R+1;a.push(D,U,P),a.push(U,O,P)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Zs=class s extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,h=new ze;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class s extends Nt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=n/2,x=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){let g=new F,T=new F,E=0,_=(t-e)/n;for(let M=0;M<=r;M++){let C=[],R=M/r,D=R*(t-e)+e;for(let U=0;U<=i;U++){let P=U/i,O=P*c+o,B=Math.sin(O),Z=Math.cos(O);T.x=D*B,T.y=-R*n+p,T.z=D*Z,u.push(T.x,T.y,T.z),g.set(B,_,Z).normalize(),d.push(g.x,g.y,g.z),f.push(P,1-R),C.push(m++)}y.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let R=y[C][M],D=y[C+1][M],U=y[C+1][M+1],P=y[C][M+1];(e>0||C!==0)&&(h.push(R,D,P),E+=3),(t>0||C!==r-1)&&(h.push(D,U,P),E+=3)}l.addGroup(x,E,0),x+=E}function w(g){let T=m,E=new ze,_=new F,M=0,C=g===!0?e:t,R=g===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let U=0;U<=i;U++){let O=U/i*c+o,B=Math.cos(O),Z=Math.sin(O);_.x=C*Z,_.y=p*R,_.z=C*B,u.push(_.x,_.y,_.z),d.push(0,R,0),E.x=B*.5+.5,E.y=Z*.5*R+.5,f.push(E.x,E.y),m++}for(let U=0;U<i;U++){let P=T+U,O=D+U;g===!0?h.push(O,O+1,P):h.push(O+1,O,P),M+=3}l.addGroup(x,M,g===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class s extends lt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class s extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new F,g=new F,T=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],w),f(t[E+1],g),f(t[E+2],T),c(w,g,T,v)}function c(v,w,g,T){let E=T+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let C=v.clone().lerp(g,M/E),R=w.clone().lerp(g,M/E),D=E-M;for(let U=0;U<=D;U++)U===0&&M===E?_[M][U]=C:_[M][U]=C.clone().lerp(R,U/D)}for(let M=0;M<E;M++)for(let C=0;C<2*(E-M)-1;C++){let R=Math.floor(C/2);C%2===0?(d(_[M][R+1]),d(_[M+1][R]),d(_[M][R])):(d(_[M][R+1]),d(_[M+1][R+1]),d(_[M+1][R]))}}function l(v){let w=new F;for(let g=0;g<r.length;g+=3)w.x=r[g+0],w.y=r[g+1],w.z=r[g+2],w.normalize().multiplyScalar(v),r[g+0]=w.x,r[g+1]=w.y,r[g+2]=w.z}function h(){let v=new F;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let g=p(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;a.push(g,1-T)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],g=a[v+2],T=a[v+4],E=Math.max(w,g,T),_=Math.min(w,g,T);E>.9&&_<.1&&(w<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let g=v*3;w.x=e[g+0],w.y=e[g+1],w.z=e[g+2]}function m(){let v=new F,w=new F,g=new F,T=new F,E=new ze,_=new ze,M=new ze;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),g.set(r[C+6],r[C+7],r[C+8]),E.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),T.copy(v).add(w).add(g).divideScalar(3);let D=p(T);y(E,R+0,v,D),y(_,R+2,w,D),y(M,R+4,g,D)}}function y(v,w,g,T){T<0&&v.x===1&&(a[w]=v.x-1),g.x===0&&g.z===0&&(a[w]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Js=class s extends Ks{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var fs=class s extends Ks{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},xn=class s extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],y=[],p=[];for(let x=0;x<h;x++){let v=x*d-a;for(let w=0;w<l;w++){let g=w*u-r;m.push(g,-v,0),y.push(0,0,1),p.push(w/o),p.push(1-x/c)}}for(let x=0;x<c;x++)for(let v=0;v<o;v++){let w=v+l*x,g=v+l*(x+1),T=v+1+l*(x+1),E=v+1+l*x;f.push(w,g,E),f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},pi=class s extends Nt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new F,m=new ze;for(let y=0;y<=i;y++){for(let p=0;p<=n;p++){let x=r+p/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<i;y++){let p=y*(n+1);for(let x=0;x<n;x++){let v=x+p,w=v,g=v+n+1,T=v+n+2,E=v+1;o.push(w,g,E),o.push(g,T,E)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ct=class s extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,f=[],m=[],y=[],p=[];for(let x=0;x<=n;x++){let v=[],w=x/n,g=a+w*o,T=e*Math.cos(g),E=Math.sqrt(e*e-T*T),_=0;x===0&&a===0?_=.5/t:x===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let C=M/t,R=i+C*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(C+_,1-w),v.push(l++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let w=h[x][v+1],g=h[x][v],T=h[x+1][v],E=h[x+1][v+1];(x!==0||a>0)&&f.push(w,g,E),(x!==n-1||c<Math.PI)&&f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class s extends Nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],d=new F,f=new F,m=new F;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let x=0;x<=i;x++){let v=x/i*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/i),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=i;p++){let x=(i+1)*y+p-1,v=(i+1)*(y-1)+p-1,w=(i+1)*(y-1)+p,g=(i+1)*y+p;c.push(x,v,g),c.push(v,w,g)}this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Hi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(ih(i))i.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ih(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Vt(s){let e={};for(let t=0;t<s.length;t++){let n=Hi(s[t]);for(let i in n)e[i]=n[i]}return e}function ih(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Kl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var $h={clone:Hi,merge:Vt},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},se=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ta=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ts(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function sa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var mi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends mi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ml:r=e,o=2*t-n;break;case gl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ml:a=e,c=2*n-t;break;case gl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),y=m*m,p=y*m,x=-d*p+2*d*y-d*m,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*y+.5*m,g=f*p-f*y;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+v*a[l+T]+w*a[c+T]+g*a[u+T];return r}},Ca=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ia=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends mi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),y=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[l+m],p=a[c+m],x=f*d+m*2,v=u[x],w=u[x+1],g=e*d+m*2,T=h[g],E=h[g+1],_=Cd(n,t,v,T,i);r[m]=Yh(_,y,w,E,p)}return r}};function Yh(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Rd(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Cd(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Yh(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=Rd(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),sa(e.settings)&&(n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;sa(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;sa(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ue("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ue("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&nd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,sa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function rh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=_a;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ds;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};La.prototype.ValueTypeName="color";var Da=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Da.prototype.ValueTypeName="number";var Na=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qs=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends ln{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ds;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zh=new Fa,Oa=class{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dl=new ft,ah=new F,oh=new F,er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===as||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new F,aa=new zn,Un=new F,tr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,aa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ra,aa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Un.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ui=new F,lh=new ze,ch=new ze,Gt=class extends tr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,lh,ch),t.subVectors(ch,lh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _l=class extends er{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},_i=class extends ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends tr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yl=class extends er{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ns=-90,is=1,gs=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(ns,is,e,t);i.layers=this.layers,this.add(i);let r=new Gt(ns,is,e,t);r.layers=this.layers,this.add(r);let a=new Gt(ns,is,e,t);a.layers=this.layers,this.add(a);let o=new Gt(ns,is,e,t);o.layers=this.layers,this.add(o);let c=new Gt(ns,is,e,t);c.layers=this.layers,this.add(c);let l=new Gt(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ba=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jl="\\[\\]\\.:\\/",Id=new RegExp("["+Jl+"]","g"),Ql="[^"+Jl+"]",Pd="[^"+Jl.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Fd=new RegExp("^"+Ld+Dd+Nd+Ud+"$"),Od=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],vl=class{constructor(e,t,n){let i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Fd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(t.objectIndex)||oa.includes(i)||oa.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=vl;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jg=new Float32Array(1);var bl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function jl(s,e,t,n){let i=Bd(n);switch(t){case Hl:return s*e;case Vl:return s*e/i.components*i.byteLength;case Wa:return s*e/i.components*i.byteLength;case bi:return s*e*2/i.components*i.byteLength;case Xa:return s*e*2/i.components*i.byteLength;case Gl:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case qa:return s*e*4/i.components*i.byteLength;case or:case lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ka:return Math.max(s,16)*Math.max(e,8)/4;case $a:case Za:return Math.max(s,8)*Math.max(e,8)/2;case Ja:case Qa:case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ja:case ur:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ro:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _o:case yo:case vo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bo:case Mo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dr:case So:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bd(s){switch(s){case en:case Ol:return{byteLength:1,components:1};case ys:case Bl:case Pn:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case In:case Ha:case yn:return{byteLength:4,components:1};case kl:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xu(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zd(s){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(s.bindBuffer(h,c),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let y=d[f],p=d[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(s.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Df=`#ifdef USE_ANISOTROPY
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,kf=`uniform sampler2D dfgLUT;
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
}`,zf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform float backgroundBlurriness;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:Vd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:$d,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:Kd,begin_vertex:Jd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:hf,common:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:xf,colorspace_pars_fragment:_f,envmap_fragment:yf,envmap_common_pars_fragment:vf,envmap_pars_fragment:bf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Df,envmap_vertex:Sf,fog_vertex:Ef,fog_pars_vertex:wf,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Pf,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:kf,lights_fragment_begin:zf,lights_fragment_maps:Hf,lights_fragment_end:Gf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:Yf,map_pars_fragment:Zf,map_particle_fragment:Kf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:jf,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:xp,project_vertex:_p,dithering_fragment:yp,dithering_pars_fragment:vp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:Ep,shadowmap_vertex:wp,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:Rp,skinning_vertex:Cp,skinnormal_vertex:Ip,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Np,transmission_fragment:Up,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:kp,worldpos_vertex:zp,background_vert:Hp,background_frag:Gp,backgroundCube_vert:Vp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:qp,depth_vert:$p,depth_frag:Yp,distance_vert:Zp,distance_frag:Kp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:jp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:_m,sprite_vert:ym,sprite_frag:vm},gr=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Oi});r.uniforms.tEquirect.value=t;let a=new G(i,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=Yt),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ro=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gs(1,10,null),this._boxMesh=new G(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===si||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Co(s,e,t){return new gr(s,{minFilter:ki,generateMipmaps:e,type:Pn,colorSpace:Ns,depthBuffer:t})}function bs(s,e,t){return new Hn({name:s,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Jt,blending:Oi,depthTest:!1,depthWrite:!1})}function Kh(s){return bs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jh(s){return bs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bm=256,Qh=256,Mm=512,nc=class{constructor(e){this._cubeMapGenerator=new Ro(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(wo(6/r),16),bm),o=Math.min(2*a,Qh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Co(a,!1,!1),n.texture.minFilter=Yt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===si||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wo(i),Qh),Mm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Co(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sm(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Xn={basic:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Vt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Vt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Vt([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Vt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Vt([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Vt([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Vt([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Vt([xe.lights,xe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Xn.physical={uniforms:Vt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var To={r:0,b:0,g:0},Em=new ft,_u=new Be;_u.set(-1,0,0,0,1,0,0,0,1);function wm(s,e,t,n,i,r){let a=new Ve(0),o=i===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let _=E.mapping;(_===si||_===vi||_===rr||_===ar)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){let E=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let M=T.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new nc(s)),_.renderTarget=m.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function x(T){let E=!1,_=y(T);_===null?w(a,o):_&&_.isColor&&(w(_,1),E=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,E){let _=y(E);_&&_.isCubeTexture?(l===void 0&&(l=new G(new ae(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Hi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_u),l.material.toneMapped=je.getTransfer(_.colorSpace)!==rt,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new G(new xn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Hi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=je.getTransfer(_.colorSpace)!==rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,E){T.getRGB(To,Kl(s)),t.buffers.color.setClear(To.r,To.g,To.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:v,dispose:g}}function Tm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,U,P,O,B){let Z=!1,W=u(D,O,P,U);r!==W&&(r=W,l(r.object)),Z=f(D,O,P,B),Z&&m(D,O,P,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,g(D,U,P,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,U,P,O){let B=O.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let W=D.isInstancedMesh===!0?D.id:0,q=Z[W];q===void 0&&(q={},Z[W]=q);let H=q[P.id];H===void 0&&(H={},q[P.id]=H);let $=H[B];return $===void 0&&($=d(c()),H[B]=$),$}function d(D){let U=[],P=[],O=[];for(let B=0;B<t;B++)U[B]=0,P[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,U,P,O){let B=r.attributes,Z=U.attributes,W=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let ce=B[H],be=Z[H];if(be===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(D,U,P,O){let B={},Z=U.attributes,W=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let ce=Z[H];ce===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),B[H]=be,W++}r.attributes=B,r.attributesNum=W,r.index=O}function y(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function p(D){x(D,0)}function x(D,U){let P=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;P[D]=1,O[D]===0&&(s.enableVertexAttribArray(D),O[D]=1),B[D]!==U&&(s.vertexAttribDivisor(D,U),B[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,O=U.length;P<O;P++)U[P]!==D[P]&&(s.disableVertexAttribArray(P),U[P]=0)}function w(D,U,P,O,B,Z,W){W===!0?s.vertexAttribIPointer(D,U,P,B,Z):s.vertexAttribPointer(D,U,P,O,B,Z)}function g(D,U,P,O){y();let B=O.attributes,Z=P.getAttributes(),W=U.defaultAttributeValues;for(let q in Z){let H=Z[q];if(H.location>=0){let $=B[q];if($===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let ce=$.normalized,be=$.itemSize,Ke=e.get($);if(Ke===void 0)continue;let Q=Ke.buffer,_e=Ke.type,Ee=Ke.bytesPerElement,Pe=_e===s.INT||_e===s.UNSIGNED_INT||$.gpuType===Ha;if($.isInterleavedBufferAttribute){let ye=$.data,He=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,St=$.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)x(H.location+Le,ye.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Le=0;Le<H.locationSize;Le++)p(H.location+Le);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Le=0;Le<H.locationSize;Le++)w(H.location+Le,be/H.locationSize,_e,ce,He*Ee,(St+be/H.locationSize*Le)*Ee,Pe)}else{if($.isInstancedBufferAttribute){for(let ye=0;ye<H.locationSize;ye++)x(H.location+ye,$.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<H.locationSize;ye++)p(H.location+ye);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ye=0;ye<H.locationSize;ye++)w(H.location+ye,be/H.locationSize,_e,ce,be*Ee,be/H.locationSize*ye*Ee,Pe)}}else if(W!==void 0){let ce=W[q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(H.location,ce);break;case 3:s.vertexAttrib3fv(H.location,ce);break;case 4:s.vertexAttrib4fv(H.location,ce);break;default:s.vertexAttrib1fv(H.location,ce)}}}}v()}function T(){C();for(let D in n){let U=n[D];for(let P in U){let O=U[P];for(let B in O){let Z=O[B];for(let W in Z)h(Z[W].object),delete Z[W];delete O[B]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let P in U){let O=U[P];for(let B in O){let Z=O[B];for(let W in Z)h(Z[W].object),delete Z[W];delete O[B]}}delete n[D.id]}function _(D){for(let U in n){let P=n[U];for(let O in P){let B=P[O];if(B[D.id]===void 0)continue;let Z=B[D.id];for(let W in Z)h(Z[W].object),delete Z[W];delete B[D.id]}}}function M(D){for(let U in n){let P=n[U],O=D.isInstancedMesh===!0?D.id:0,B=P[O];if(B!==void 0){for(let Z in B){let W=B[Z];for(let q in W)h(W[q].object),delete W[q];delete B[Z]}delete P[O],Object.keys(P).length===0&&delete n[U]}}}function C(){R(),a=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Am(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Ln&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==en&&_!==yn&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),g=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:g,maxSamples:T,samples:E}}function Cm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Cn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,x=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,w=v*4,g=x.clippingState||null;c.value=g,g=h(m,d,w,f);for(let T=0;T!==w;++T)g[T]=t[T];x.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,m!==!0||p===null){let x=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,g=f;w!==y;++w,g+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(p,g),p[g+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var jh=256,Im=3,Pm=20,yu=256,vu=16,Lm=3,Dm=new F,Nm=new Ve,Io=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ro(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Dm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Nm));let p=new gs(n,i,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,wo(e))}_fromTexture(e,t){e.mapping===si||e.mapping===vi?this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Co(e,!1,!1),n=Math.log2(e)-Im;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Co(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Um(),this._integrationMaterial=Fm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Lm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Om());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Um(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yu}u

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
	`)}function Fm(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vu}},`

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
	`)}function Om(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pm}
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
	`)}function Bm(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rr||f===ar)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new gr(m.height);return y.fromEquirectangularTexture(s,d),e.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===rr||f===ar,y=f===si||f===vi;if(m||y){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Io(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Io(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===rr?d.mapping=si:f===ar&&(d.mapping=vi),d}function c(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function km(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&On("WebGLRenderer: "+n+" extension not supported."),i}}}function zm(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],s.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,w=p.count>=65535?Gs:Hs,g=new w(Math.ceil(v/3)*6,1),T=g.array;if(y!==null){let _=y.array;x=y.version;for(let M=0,C=0;M<v;M+=3){let R=_[M+0],D=_[M+1],U=_[M+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=U,T[C++]=U,T[C++]=R}}else{x=p.version;for(let _=0,M=0;_<v;_+=3){let C=_+0,R=_+1,D=_+2;T[M++]=C,T[M++]=R,T[M++]=R,T[M++]=D,T[M++]=D,T[M++]=C}}g.version=x;let E=r.get(m);E&&e.remove(E),r.set(m,g)}function d(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let y=i[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Hm(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vm(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let g=o.attributes.position.count*w,T=1;g>e.maxTextureSize&&(T=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*T*4*u),_=new Os(E,g,T,u);_.type=yn,_.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let D=p[R],U=x[R],P=v[R],O=g*T*4*R;for(let B=0;B<D.count;B++){let Z=B*M;f===!0&&(i.fromBufferAttribute(D,B),E[O+Z+0]=i.x,E[O+Z+1]=i.y,E[O+Z+2]=i.z,E[O+Z+3]=0),m===!0&&(i.fromBufferAttribute(U,B),E[O+Z+4]=i.x,E[O+Z+5]=i.y,E[O+Z+6]=i.z,E[O+Z+7]=0),y===!0&&(i.fromBufferAttribute(P,B),E[O+Z+8]=i.x,E[O+Z+9]=i.y,E[O+Z+10]=i.z,E[O+Z+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ze(g,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Wm(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Xm={[Cl]:"LINEAR_TONE_MAPPING",[Il]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function qm(s,e,t,n,i,r){let a=new on(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Nt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(h,u),f=new nr(-1,1,1,-1,0,1),m=null,y=null,p=!1,x,v=null,w=[],g=!1,T=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),c!==null&&c.setSize(E,_);for(let M=0;M<w.length;M++){let C=w[M];C.setSize&&C.setSize(E,_)}},this.setEffects=function(E){w=E,g=w.length>0&&w[0].isRenderPass===!0;let _=a.width,M=a.height;w.length>0&&o===null&&(o=new on(_,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new on(_,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ni(_,M),r===!0&&(l.format=Vn,l.type=zi)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(_,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(E,_){if(p||E.toneMapping===Gn&&w.length===0)return!1;if(v=_,_!==null){let M=_.width,C=_.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return g===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Gn,!0},this.hasRenderPass=function(){return g},this.end=function(E){E.toneMapping=x,p=!0;let _=performance.now(),M=(_-T)/1e3;T=_;let C=a,R=o;for(let D=0;D<w.length;D++){let U=w[D];U.enabled!==!1&&(U.render(E,R,C,M),U.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,u.defines={},je.getTransfer(m)===rt&&(u.defines.SRGB_TRANSFER="");let D=Xm[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var bu=new Zt,Mu=new ni(1,1),Su=new $s(1),Eu=new Os,wu=new Ma,Tu=new Xs,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Ms(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=eu[i];if(r===void 0&&(r=new Float32Array(i),eu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lo(s,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function $m(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function Zm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function Km(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function Jm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;su.set(n),s.uniformMatrix2fv(this.addr,!1,su),Pt(t,n)}}function Qm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;iu.set(n),s.uniformMatrix3fv(this.addr,!1,iu),Pt(t,n)}}function jm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;nu.set(n),s.uniformMatrix4fv(this.addr,!1,nu),Pt(t,n)}}function e0(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function t0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function n0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function i0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function s0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function r0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function a0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function o0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function Do(s){return s.version===0&&(s.compareFunction=ql,s.needsUpdate=!0),s}function l0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Do(Mu):r=bu,t.setTexture2D(e||r,i)}function c0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wu,i)}function h0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Do(Su):r=Tu,t.setTextureCube(e||r,i)}function u0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Eu,i)}function d0(s){switch(s){case 5126:return $m;case 35664:return Ym;case 35665:return Zm;case 35666:return Km;case 35674:return Jm;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(s,e){s.uniform1fv(this.addr,e)}function p0(s,e){let t=Ms(e,this.size,2);s.uniform2fv(this.addr,t)}function m0(s,e){let t=Ms(e,this.size,3);s.uniform3fv(this.addr,t)}function g0(s,e){let t=Ms(e,this.size,4);s.uniform4fv(this.addr,t)}function x0(s,e){let t=Ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _0(s,e){let t=Ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function y0(s,e){let t=Ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function v0(s,e){s.uniform1iv(this.addr,e)}function b0(s,e){s.uniform2iv(this.addr,e)}function M0(s,e){s.uniform3iv(this.addr,e)}function S0(s,e){s.uniform4iv(this.addr,e)}function E0(s,e){s.uniform1uiv(this.addr,e)}function w0(s,e){s.uniform2uiv(this.addr,e)}function T0(s,e){s.uniform3uiv(this.addr,e)}function A0(s,e){s.uniform4uiv(this.addr,e)}function R0(s,e,t){let n=this.cache,i=e.length,r=Lo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Do(Mu):a=bu;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function C0(s,e,t){let n=this.cache,i=e.length,r=Lo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||wu,r[a])}function I0(s,e,t){let n=this.cache,i=e.length,r=Lo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Do(Su):a=Tu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function P0(s,e,t){let n=this.cache,i=e.length,r=Lo(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Eu,r[a])}function L0(s){switch(s){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return v0;case 35667:case 35671:return b0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return E0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return P0}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}},sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}},rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function ru(s,e){s.seq.push(e),s.map[e.id]=e}function D0(s,e,t){let n=s.name,i=n.length;for(ec.lastIndex=0;;){let r=ec.exec(n),a=ec.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ru(t,l===void 0?new ic(o,s,e):new sc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new rc(o),ru(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);D0(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function au(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var N0=37297,U0=0;function F0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ou=new Be;function O0(s){je._getMatrix(ou,je.workingColorSpace,s);let e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case Us:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+F0(s.getShaderSource(e),o)}else return r}function B0(s,e){let t=O0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k0={[Cl]:"Linear",[Il]:"Reinhard",[Pl]:"Cineon",[sr]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ll]:"Custom"};function z0(s,e){let t=k0[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ao=new F;function H0(){je.getLuminanceCoefficients(Ao);let s=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function V0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function mr(s){return s!==""}function cu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(X0,q0)}function q0(s,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ac(t)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(s){return s.replace($0,Y0)}function Y0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function du(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Z0={[ir]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function K0(s){return Z0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J0={[vi]:"ENVMAP_MODE_REFRACTION"};function Q0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":J0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j0={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Ih]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function eg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":j0[s.combine]||"ENVMAP_BLENDING_NONE"}function tg(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=K0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q0(t),u=eg(t),d=G0(t),f=V0(r),m=i.createProgram(),y,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(y=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Gn?z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,B0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=ac(a),a=cu(a,t),a=hu(a,t),o=ac(o),o=cu(o,t),o=hu(o,t),a=uu(a),o=uu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+y+a,w=x+p+o,g=au(i,i.VERTEX_SHADER,v),T=au(i,i.FRAGMENT_SHADER,w);i.attachShader(m,g),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(m)||"",U=i.getShaderInfoLog(g)||"",P=i.getShaderInfoLog(T)||"",O=D.trim(),B=U.trim(),Z=P.trim(),W=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,g,T);else{let H=lu(i,g,"vertex"),$=lu(i,T,"fragment");Ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+$)}else O!==""?Oe("WebGLProgram: Program Info Log:",O):(B===""||Z==="")&&(q=!1);q&&(R.diagnostics={runnable:W,programLog:O,vertexShader:{log:B,prefix:y},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(g),i.deleteShader(T),_=new vs(i,m),M=W0(i,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,N0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=g,this.fragmentShader=T,this}var ng=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lc(e),t.set(e,n)),n}},lc=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(s){return s===bi||s===ur||s===dr}function sg(s,e,t,n,i,r){let a=new Bs,o=new oc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,C,R,D,U){let P=R.fog,O=D.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||B,Z),q=d[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=$!==void 0?$.length:0,be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let Ke,Q,_e,Ee;if(q){let ge=Xn[q];Ke=ge.vertexShader,Q=ge.fragmentShader}else{Ke=_.vertexShader,Q=_.fragmentShader;let ge=o.getVertexShaderStage(_),Xe=o.getFragmentShaderStage(_);o.update(_,ge,Xe),_e=ge.id,Ee=Xe.id}let Pe=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,St=D.isBatchedMesh===!0,Le=!!_.map,at=!!_.matcap,pt=!!W,Je=pt&&W.isPMREMTexture===!0,Ut=!!_.aoMap,vt=!!_.lightMap,cn=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,Mn=!!_.displacementMap,Ft=!!_.emissiveMap,nn=!!_.metalnessMap,hn=!!_.roughnessMap,un=_.anisotropy>0,N=_.clearcoat>0,dn=_.diffuseRoughness>0,gt=_.dispersion>0,xt=_.retroreflectivity>0,he=_.iridescence>0,At=_.sheen>0,De=_.transmission>0,ke=un&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,b=N&&!!_.clearcoatNormalMap,k=N&&!!_.clearcoatRoughnessMap,te=dn&&!!_.diffuseRoughnessMap,j=he&&!!_.iridescenceMap,oe=he&&!!_.iridescenceThicknessMap,ue=At&&!!_.sheenColorMap,K=At&&!!_.sheenRoughnessMap,J=!!_.specularMap,le=!!_.specularColorMap,Se=!!_.specularIntensityMap,I=De&&!!_.transmissionMap,Y=De&&!!_.thicknessMap,ne=!!_.gradientMap,re=!!_.alphaMap,pe=_.alphaTest>0,me=!!_.alphaHash,Ne=!!_.extensions,ie=Gn;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ie=s.toneMapping);let We=Je?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ce={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:Q,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:St,batchingColor:St&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:at,envMap:pt,envMapMode:pt&&W.mapping,envMapPMREM:Je,envMapMaxLod:Je?We.length-1:null,envMapSize:Je?We[0].width:null,aoMap:Ut,lightMap:vt,bumpMap:cn,normalMap:mt,displacementMap:Mn,emissiveMap:Ft,normalMapObjectSpace:mt&&_.normalMapType===Nh,normalMapTangentSpace:mt&&_.normalMapType===Eo,packedNormalMap:mt&&_.normalMapType===Eo&&ig(_.normalMap.format),metalnessMap:nn,roughnessMap:hn,anisotropy:un,anisotropyMap:ke,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:dn,diffuseRoughnessMap:te,dispersion:gt,retroreflection:xt,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:At,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:J,specularColorMap:le,specularIntensityMap:Se,transmission:De,transmissionMap:I,thicknessMap:Y,gradientMap:ne,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:me,combine:_.combine,mapUv:Le&&f(_.map.channel),aoMapUv:Ut&&f(_.aoMap.channel),lightMapUv:vt&&f(_.lightMap.channel),bumpMapUv:cn&&f(_.bumpMap.channel),normalMapUv:mt&&f(_.normalMap.channel),displacementMapUv:Mn&&f(_.displacementMap.channel),emissiveMapUv:Ft&&f(_.emissiveMap.channel),metalnessMapUv:nn&&f(_.metalnessMap.channel),roughnessMapUv:hn&&f(_.roughnessMap.channel),anisotropyMapUv:ke&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:Se&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(mt||un),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Le||re),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ot,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&_.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(M,_),x(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=d[_.type],C;if(M){let R=Xn[M];C=$h.clone(R.uniforms)}else C=_.uniforms;return C}function w(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new tg(s,M,_,i),l.push(C),h.set(M,C)),C}function g(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:g,releaseShaderCache:T,programs:l,dispose:E}}function rg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ag(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function fu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,y,p,x){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:x},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=x),e++,v}function c(d,f,m,y,p,x,v){v.reversedDepth===!0&&(p=-p);let w=o(d,f,m,y,p,x);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):t.push(w)}function l(d,f,m,y,p,x){let v=o(d,f,m,y,p,x);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||ag),n.length>1&&n.sort(f||fu),i.length>1&&i.sort(f||fu)}function u(){for(let d=e,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function og(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new pu,s.set(n,[a])):i>=r.length?(a=new pu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function lg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ve};break;case"SpotLight":t={position:new F,direction:new F,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function cg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var hg=0;function ug(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function dg(s){let e=new lg,t=cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new ft,a=new ft;function o(l){let h=0,u=0,d=0,f=0,m=0,y=0,p=0,x=0,v=0,w=0,g=0,T=0,E=0,_=0,M=0,C=0;l.sort(ug);for(let D=0,U=l.length;D<U;D++){let P=l[D],O=P.color,B=P.intensity,Z=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bi?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,$=t.get(P);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=W;let ce=H.getViewportCount();for(let be=0;be<ce;be++)n.sunShadowMatrix[y+be]=H.getMatrix(be),n.sunShadowCascade[y+be]=H._cascadeData[be];y+=ce,m++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,$=t.get(P);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(B),q.distance=Z,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let H=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,H.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=H.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=W,_++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(O).multiplyScalar(B),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=q,w++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let H=P.shadow,$=t.get(P);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=P.shadow.matrix,E++}n.point[x]=q,x++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(B),q.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[g]=q,g++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==g||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=x,n.hemi.length=g,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=x,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=g,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=M,n.version=hg++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,p=0,x=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let g=l[v];if(g.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(g.matrixWorld),T.direction.transformDirection(x),u++}else if(g.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),d++}else if(g.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),m++}else if(g.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(g.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(g.width*.5,0,0),T.halfHeight.set(0,g.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(g.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(x),f++}else if(g.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(g.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:o,setupView:c,state:n}}function mu(s){let e=new dg(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fg(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new mu(s),e.set(i,[o])):r>=a.length?(o=new mu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`,gg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],xg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gu=new ft,pr=new F,tc=new F;function _g(s,e,t){let n=new fi,i=new ze,r=new ze,a=new ht,o=new Ta,c=new Aa,l={},h=t.maxTextureSize,u={[yi]:Jt,[Jt]:yi,[Ot]:Ot},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new G(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let x=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===ka&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Oi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=x!==this.type;P&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=E.length;O<B;O++){let Z=E[O],W=Z.shadow;if(W===void 0){Oe("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let q=W.getFrameExtents();i.multiply(q),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,W.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=H,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===xs){if(Z.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new on(i.x,i.y,{format:bi,type:Pn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new ni(i.x,i.y,yn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Bn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=yt,W.map.depthTexture.magFilter=yt}else Z.isPointLight?(W.map=new gr(i.x),W.map.depthTexture=new $s(i.x,In)):(W.map=new on(i.x,i.y),W.map.depthTexture=new ni(i.x,i.y,In)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Bn,this.type===ir?(W.map.depthTexture.compareFunction=H?Xl:Wl,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=yt,W.map.depthTexture.magFilter=yt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,M);let ce=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let be=0;be<$;be++){let Ke=W.getCamera(be);if(Z.isPointLight){let Q=W.camera,_e=W.matrix,Ee=Z.distance||Q.far;Ee!==Q.far&&(Q.far=Ee,Q.updateProjectionMatrix()),pr.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(pr),tc.copy(Q.position),tc.add(gg[be]),Q.up.copy(xg[be]),Q.lookAt(tc),Q.updateMatrixWorld(),_e.makeTranslation(-pr.x,-pr.y,-pr.z),gu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(gu,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,be),s.clear();else{be===0&&(s.setRenderTarget(W.map),s.clear());let Q=W.getViewport(be);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}n=W.getFrustum(be),g(_,M,Ke,Z,ce,this.type)}W.isPointLightShadow!==!0&&this.type===xs&&v(W,M),W.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,D)};function v(E,_){let M=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new on(i.x,i.y,{format:bi,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,M,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,M,f,y,null)}function w(E,_,M,C){let R=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?c:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,P=_.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let B=O[P];B===void 0&&(B=R.clone(),O[P]=B,_.addEventListener("dispose",T)),R=B}if(R.visible=_.visible,R.wireframe=_.wireframe,C===xs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=M}return R}function g(E,_,M,C,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===xs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let O=e.update(E),B=E.material;if(Array.isArray(B)){let Z=O.groups;for(let W=0,q=Z.length;W<q;W++){let H=Z[W],$=B[H.materialIndex];if($&&$.visible){let ce=w(E,$,C,D);E.onBeforeShadow(s,E,_,M,O,ce,H),s.renderBufferDirect(M,null,O,ce,E,H),E.onAfterShadow(s,E,_,M,O,ce,H)}}}else if(B.visible){let Z=w(E,B,C,D);E.onBeforeShadow(s,E,_,M,O,Z,null),s.renderBufferDirect(M,null,O,Z,E,null),E.onAfterShadow(s,E,_,M,O,Z,null)}}let P=E.children;for(let O=0,B=P.length;O<B;O++)g(P[O],_,M,C,R,D)}function T(E){E.target.removeEventListener("dispose",T);for(let M in l){let C=l[M],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function yg(s,e){function t(){let I=!1,Y=new ht,ne=null,re=new ht(0,0,0,0);return{setMask:function(pe){ne!==pe&&!I&&(s.colorMask(pe,pe,pe,pe),ne=pe)},setLocked:function(pe){I=pe},setClear:function(pe,me,Ne,ie,We){We===!0&&(pe*=ie,me*=ie,Ne*=ie),Y.set(pe,me,Ne,ie),re.equals(Y)===!1&&(s.clearColor(pe,me,Ne,ie),re.copy(Y))},reset:function(){I=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,ne=null,re=null,pe=null;return{setReversed:function(me){if(Y!==me){let Ne=e.get("EXT_clip_control");me?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Y=me;let ie=pe;pe=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(me){me?ye(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(me){ne!==me&&!I&&(s.depthMask(me),ne=me)},setFunc:function(me){if(Y&&(me=Xh[me]),re!==me){switch(me){case ha:s.depthFunc(s.NEVER);break;case ua:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case rs:s.depthFunc(s.LEQUAL);break;case fa:s.depthFunc(s.EQUAL);break;case pa:s.depthFunc(s.GEQUAL);break;case ma:s.depthFunc(s.GREATER);break;case ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=me}},setLocked:function(me){I=me},setClear:function(me){pe!==me&&(pe=me,Y&&(me=1-me),s.clearDepth(me))},reset:function(){I=!1,ne=null,re=null,pe=null,Y=!1}}}function i(){let I=!1,Y=null,ne=null,re=null,pe=null,me=null,Ne=null,ie=null,We=null;return{setTest:function(Ce){I||(Ce?ye(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Ce){Y!==Ce&&!I&&(s.stencilMask(Ce),Y=Ce)},setFunc:function(Ce,ge,Xe){(ne!==Ce||re!==ge||pe!==Xe)&&(s.stencilFunc(Ce,ge,Xe),ne=Ce,re=ge,pe=Xe)},setOp:function(Ce,ge,Xe){(me!==Ce||Ne!==ge||ie!==Xe)&&(s.stencilOp(Ce,ge,Xe),me=Ce,Ne=ge,ie=Xe)},setLocked:function(Ce){I=Ce},setClear:function(Ce){We!==Ce&&(s.clearStencil(Ce),We=Ce)},reset:function(){I=!1,Y=null,ne=null,re=null,pe=null,me=null,Ne=null,ie=null,We=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,x=null,v=null,w=null,g=null,T=null,E=null,_=null,M=new Ve(0,0,0),C=0,R=!1,D=null,U=null,P=null,O=null,B=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=q>=2);let $=null,ce={},be=s.getParameter(s.SCISSOR_BOX),Ke=s.getParameter(s.VIEWPORT),Q=new ht().fromArray(be),_e=new ht().fromArray(Ke);function Ee(I,Y,ne,re){let pe=new Uint8Array(4),me=s.createTexture();s.bindTexture(I,me),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<ne;Ne++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(Y+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return me}let Pe={};Pe[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(s.DEPTH_TEST),a.setFunc(rs),mt(!1),Mn(Ml),ye(s.CULL_FACE),vt(Oi);function ye(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function He(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function St(I,Y){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(s.bindFramebuffer(I,Y),d[I]=Y,!0)}function Le(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function at(I,Y){let ne=m,re=!1;if(I){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));let pe=I.textures;if(ne.length!==pe.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ne=pe.length;me<Ne;me++)ne[me]=s.COLOR_ATTACHMENT0+me;ne.length=pe.length,re=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,re=!0);re&&s.drawBuffers(ne)}function pt(I){return y!==I?(s.useProgram(I),y=I,!0):!1}let Je={[Bi]:s.FUNC_ADD,[fh]:s.FUNC_SUBTRACT,[ph]:s.FUNC_REVERSE_SUBTRACT};Je[mh]=s.MIN,Je[gh]=s.MAX;let Ut={[xh]:s.ZERO,[_h]:s.ONE,[yh]:s.SRC_COLOR,[Tl]:s.SRC_ALPHA,[wh]:s.SRC_ALPHA_SATURATE,[Sh]:s.DST_COLOR,[bh]:s.DST_ALPHA,[vh]:s.ONE_MINUS_SRC_COLOR,[Al]:s.ONE_MINUS_SRC_ALPHA,[Eh]:s.ONE_MINUS_DST_COLOR,[Mh]:s.ONE_MINUS_DST_ALPHA,[Th]:s.CONSTANT_COLOR,[Ah]:s.ONE_MINUS_CONSTANT_COLOR,[Rh]:s.CONSTANT_ALPHA,[Ch]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(I,Y,ne,re,pe,me,Ne,ie,We,Ce){if(I===Oi){p===!0&&(He(s.BLEND),p=!1);return}if(p===!1&&(ye(s.BLEND),p=!0),I!==dh){if(I!==x||Ce!==R){if((v!==Bi||T!==Bi)&&(s.blendEquation(s.FUNC_ADD),v=Bi,T=Bi),Ce)switch(I){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.ONE,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",I);break}else switch(I){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case El:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",I);break}w=null,g=null,E=null,_=null,M.set(0,0,0),C=0,x=I,R=Ce}return}pe=pe||Y,me=me||ne,Ne=Ne||re,(Y!==v||pe!==T)&&(s.blendEquationSeparate(Je[Y],Je[pe]),v=Y,T=pe),(ne!==w||re!==g||me!==E||Ne!==_)&&(s.blendFuncSeparate(Ut[ne],Ut[re],Ut[me],Ut[Ne]),w=ne,g=re,E=me,_=Ne),(ie.equals(M)===!1||We!==C)&&(s.blendColor(ie.r,ie.g,ie.b,We),M.copy(ie),C=We),x=I,R=!1}function cn(I,Y){I.side===Ot?He(s.CULL_FACE):ye(s.CULL_FACE);let ne=I.side===Jt;Y&&(ne=!ne),mt(ne),I.blending===_s&&I.transparent===!1?vt(Oi):vt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),nn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function Mn(I){I!==hh?(ye(s.CULL_FACE),I!==U&&(I===Ml?s.cullFace(s.BACK):I===uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),U=I}function Ft(I){I!==P&&(W&&s.lineWidth(I),P=I)}function nn(I,Y,ne){I?(ye(s.POLYGON_OFFSET_FILL),(O!==Y||B!==ne)&&(O=Y,B=ne,a.getReversed()&&(Y=-Y,ne=-ne),s.polygonOffset(Y,ne))):He(s.POLYGON_OFFSET_FILL)}function hn(I){I?ye(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function un(I){I===void 0&&(I=s.TEXTURE0+Z-1),$!==I&&(s.activeTexture(I),$=I)}function N(I,Y,ne){ne===void 0&&($===null?ne=s.TEXTURE0+Z-1:ne=$);let re=ce[ne];re===void 0&&(re={type:void 0,texture:void 0},ce[ne]=re),(re.type!==I||re.texture!==Y)&&($!==ne&&(s.activeTexture(ne),$=ne),s.bindTexture(I,Y||Pe[I]),re.type=I,re.texture=Y)}function dn(){let I=ce[$];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function gt(){try{s.compressedTexImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function xt(){try{s.compressedTexImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function he(){try{s.texSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function At(){try{s.texSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function De(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function ke(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function b(){try{s.texStorage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function k(){try{s.texImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}}function te(){try{s.texImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function oe(I,Y){u[I]!==Y&&(s.pixelStorei(I,Y),u[I]=Y)}function ue(I){Q.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function K(I){_e.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),_e.copy(I))}function J(I,Y){let ne=l.get(Y);ne===void 0&&(ne=new WeakMap,l.set(Y,ne));let re=ne.get(I);re===void 0&&(re=s.getUniformBlockIndex(Y,I.name),s.uniformBlockBinding(Y,re,re),ne.set(I,re))}function le(I,Y,ne){let pe=l.get(Y).get(I);c[pe]!==ne&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,ne),c[pe]=ne)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ce={},d={},c={},f=new WeakMap,m=[],y=null,p=!1,x=null,v=null,w=null,g=null,T=null,E=null,_=null,M=new Ve(0,0,0),C=0,R=!1,D=null,U=null,P=null,O=null,B=null,Q.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:He,bindFramebuffer:St,getBoundFramebuffer:Le,drawBuffers:at,useProgram:pt,setBlending:vt,setMaterial:cn,setFlipSided:mt,setCullFace:Mn,setLineWidth:Ft,setPolygonOffset:nn,setScissorTest:hn,activeTexture:un,bindTexture:N,unbindTexture:dn,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:k,texImage3D:te,pixelStorei:oe,getParameter:j,updateUBOMapping:J,uniformBlockBinding:le,texStorage2D:A,texStorage3D:b,texSubImage2D:he,texSubImage3D:At,compressedTexSubImage2D:De,compressedTexSubImage3D:ke,scissor:ue,viewport:K,reset:Se}}function vg(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,b){return p?new OffscreenCanvas(A,b):Fs("canvas")}function v(A,b,k){let te=1,j=ke(A);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let oe=Math.floor(te*j.width),ue=Math.floor(te*j.height);d===void 0&&(d=x(oe,ue));let K=b?x(oe,ue):d;return K.width=oe,K.height=ue,K.getContext("2d").drawImage(A,0,0,oe,ue),Oe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+ue+")."),K}else return"data"in A&&Oe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function g(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,b,k,te,j,oe=!1){if(A!==null){if(s[A]!==void 0)return s[A];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),k===s.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),b===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),k===s.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),k===s.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let J=oe?Us:je.getTransfer(j);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=J===rt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),k===s.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(A,b){let k;return A?b===null||b===In||b===zi?k=s.DEPTH24_STENCIL8:b===yn?k=s.DEPTH32F_STENCIL8:b===ys&&(k=s.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===In||b===zi?k=s.DEPTH_COMPONENT24:b===yn?k=s.DEPTH_COMPONENT32F:b===ys&&(k=s.DEPTH_COMPONENT16),k}function M(A,b){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==yt&&A.minFilter!==Yt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=new WeakRef(A);n.get(A).__ref=b,m.add(b),y.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function D(A){P(A.target)}function U(A){O(A.target)}function P(A){A.removeEventListener("dispose",D),R(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",U),R(A),q(A)}function B(){for(let A of m){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):P(b))}m.clear(),u.clear()}function Z(A){let b=n.get(A);if(b.__webglInit===void 0)return;let k=A.source,te=f.get(k);if(te){let j=te[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(A),Object.keys(te).length===0&&f.delete(k)}n.remove(A)}function W(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let k=A.source,te=f.get(k);delete te[b.__cacheKey],a.memory.textures--}function q(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let oe=0;oe<b.__webglFramebuffer[j].length;oe++)s.deleteFramebuffer(b.__webglFramebuffer[j][oe]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let te=A.textures;for(let j=0,oe=te.length;j<oe;j++){let ue=n.get(te[j]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(A)}let H=0;function $(){H=0}function ce(){return H}function be(A){H=A}function Ke(){let A=H;return A>=i.maxTextures&&Oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,A}function Q(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function _e(A,b){let k=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let te=A.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function Ee(A,b){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){vt(k,A,b);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function Pe(A,b){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){vt(k,A,b);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function ye(A,b){let k=n.get(A);if(A.version>0&&k.__version!==A.version){cn(k,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let He={[Ui]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},St={[yt]:s.NEAREST,[za]:s.NEAREST_MIPMAP_NEAREST,[Fl]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[Lh]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},Le={[Fh]:s.NEVER,[ql]:s.ALWAYS,[Oh]:s.LESS,[Wl]:s.LEQUAL,[Bh]:s.EQUAL,[Xl]:s.GEQUAL,[kh]:s.GREATER,[zh]:s.NOTEQUAL};function at(A,b){let k=b.magFilter,te=b.minFilter;if(b.type===yn&&b.format!==Bn&&b.format!==Vn&&e.has("OES_texture_float_linear")===!1&&((k!==yt||te!==yt&&te!==za)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=yt,te=te!==yt&&te!==Yt&&b.mipmaps.length>0?za:yt),s.texParameteri(A,s.TEXTURE_WRAP_S,He[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,He[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,He[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,St[k]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,St[te]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yt||b.minFilter!==Fl&&b.minFilter!==ki||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pt(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",D),C(b));let te=b.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let oe=Q(b);if(oe!==A.__cacheKey){j[oe]===void 0&&(j[oe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[oe].usedTimes++;let ue=j[A.__cacheKey];ue!==void 0&&(j[A.__cacheKey].usedTimes--,ue.usedTimes===0&&W(b)),A.__cacheKey=oe,A.__webglTexture=j[oe].texture}return k}function Je(A,b,k){return Math.floor(Math.floor(A/k)/b)}function Ut(A,b,k,te){let oe=A.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,te,b.data);else{oe.sort((Se,I)=>Se.start-I.start);let ue=0;for(let Se=1;Se<oe.length;Se++){let I=oe[ue],Y=oe[Se],ne=I.start+I.count,re=Je(Y.start,b.width,4),pe=Je(I.start,b.width,4);Y.start<=ne+1&&re===pe&&Je(Y.start+Y.count-1,b.width,4)===re?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ue,oe[ue]=Y)}oe.length=ue+1;let K=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Se=0,I=oe.length;Se<I;Se++){let Y=oe[Se],ne=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),pe=ne%b.width,me=Math.floor(ne/b.width),Ne=re,ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,me),t.texSubImage2D(s.TEXTURE_2D,0,pe,me,Ne,ie,k,te,b.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function vt(A,b,k){let te=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=s.TEXTURE_3D);let j=pt(A,b),oe=b.source;t.bindTexture(te,A.__webglTexture,s.TEXTURE0+k);let ue=n.get(oe);if(oe.version!==ue.__version||j===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ie=je.getPrimaries(je.workingColorSpace),We=b.colorSpace===ri?null:je.getPrimaries(b.colorSpace),Ce=b.colorSpace===ri||ie===We?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let J=v(b.image,!1,i.maxTextureSize);J=De(b,J);let le=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),I=E(b.internalFormat,le,Se,b.normalized,b.colorSpace,b.isVideoTexture);at(te,b);let Y,ne=b.mipmaps,re=b.isVideoTexture!==!0,pe=ue.__version===void 0||j===!0,me=oe.dataReady,Ne=M(b,J);if(b.isDepthTexture)I=_(b.format===Vn,b.type),pe&&(re?t.texStorage2D(s.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,I,J.width,J.height,0,le,Se,null));else if(b.isDataTexture)if(ne.length>0){re&&pe&&t.texStorage2D(s.TEXTURE_2D,Ne,I,ne[0].width,ne[0].height);for(let ie=0,We=ne.length;ie<We;ie++)Y=ne[ie],re?me&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Y.width,Y.height,le,Se,Y.data):t.texImage2D(s.TEXTURE_2D,ie,I,Y.width,Y.height,0,le,Se,Y.data);b.generateMipmaps=!1}else re?(pe&&t.texStorage2D(s.TEXTURE_2D,Ne,I,J.width,J.height),me&&Ut(b,J,le,Se)):t.texImage2D(s.TEXTURE_2D,0,I,J.width,J.height,0,le,Se,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,I,ne[0].width,ne[0].height,J.depth);for(let ie=0,We=ne.length;ie<We;ie++)if(Y=ne[ie],b.format!==Ln)if(le!==null)if(re){if(me)if(b.layerUpdates.size>0){let Ce=jl(Y.width,Y.height,b.format,b.type);for(let ge of b.layerUpdates){let Xe=Y.data.subarray(ge*Ce/Y.data.BYTES_PER_ELEMENT,(ge+1)*Ce/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,ge,Y.width,Y.height,1,le,Xe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,J.depth,le,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,J.depth,le,Se,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,I,Y.width,Y.height,J.depth,0,le,Se,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(s.TEXTURE_2D,Ne,I,ne[0].width,ne[0].height);for(let ie=0,We=ne.length;ie<We;ie++)Y=ne[ie],b.format!==Ln?le!==null?re?me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,Y.width,Y.height,le,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,I,Y.width,Y.height,0,Y.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Y.width,Y.height,le,Se,Y.data):t.texImage2D(s.TEXTURE_2D,ie,I,Y.width,Y.height,0,le,Se,Y.data)}else if(b.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,I,J.width,J.height,J.depth),me)if(b.layerUpdates.size>0){let ie=jl(J.width,J.height,b.format,b.type);for(let We of b.layerUpdates){let Ce=J.data.subarray(We*ie/J.data.BYTES_PER_ELEMENT,(We+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,We,J.width,J.height,1,le,Se,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,le,Se,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,le,Se,J.data);else if(b.isData3DTexture)re?(pe&&t.texStorage3D(s.TEXTURE_3D,Ne,I,J.width,J.height,J.depth),me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,le,Se,J.data)):t.texImage3D(s.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,le,Se,J.data);else if(b.isFramebufferTexture){if(pe)if(re)t.texStorage2D(s.TEXTURE_2D,Ne,I,J.width,J.height);else{let ie=J.width,We=J.height;for(let Ce=0;Ce<Ne;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,I,ie,We,0,le,Se,null),ie>>=1,We>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ie=s.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),u.add(b),ie.onpaint=Xe=>{let Et=Xe.changedElements;for(let Sn of u)Et.includes(Sn.image)&&(Sn.needsUpdate=!0)},ie.requestPaint();return}let We;try{We=ie.getElementImageDefaultSize(J)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ie.requestPaint();return}let Ce=Math.ceil(We.width),ge=Math.ceil(We.height);if(Ce===0||ge===0)return;(pe||A.__width!==Ce||A.__height!==ge)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ce,ge,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Ce,A.__height=ge),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Ce,height:ge}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&pe){let ie=ke(ne[0]);t.texStorage2D(s.TEXTURE_2D,Ne,I,ie.width,ie.height)}for(let ie=0,We=ne.length;ie<We;ie++)Y=ne[ie],re?me&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,le,Se,Y):t.texImage2D(s.TEXTURE_2D,ie,I,le,Se,Y);b.generateMipmaps=!1}else if(re){if(pe){let ie=ke(J);t.texStorage2D(s.TEXTURE_2D,Ne,I,ie.width,ie.height)}me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,Se,J)}else t.texImage2D(s.TEXTURE_2D,0,I,le,Se,J);w(b)&&b.mipmapsAutoUpdate===!0&&g(te),ue.__version=oe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function cn(A,b,k){if(b.image.length!==6)return;let te=pt(A,b),j=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let oe=n.get(j);if(j.version!==oe.__version||te===!0){t.activeTexture(s.TEXTURE0+k);let ue=je.getPrimaries(je.workingColorSpace),K=b.colorSpace===ri?null:je.getPrimaries(b.colorSpace),J=b.colorSpace===ri||ue===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,Se=b.image[0]&&b.image[0].isDataTexture,I=[];for(let ge=0;ge<6;ge++)!le&&!Se?I[ge]=v(b.image[ge],!0,i.maxCubemapSize):I[ge]=Se?b.image[ge].image:b.image[ge],I[ge]=De(b,I[ge]);let Y=I[0],ne=r.convert(b.format,b.colorSpace),re=r.convert(b.type),pe=E(b.internalFormat,ne,re,b.normalized,b.colorSpace),me=b.isVideoTexture!==!0,Ne=oe.__version===void 0||te===!0,ie=j.dataReady,We=M(b,Y);at(s.TEXTURE_CUBE_MAP,b);let Ce;if(b.isDepthTexture){if(pe=_(b.format===Vn,b.type),Ne)if(me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,Y.width,Y.height,0,ne,re,null)}else if(le){me&&Ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,We,pe,Y.width,Y.height);for(let ge=0;ge<6;ge++){Ce=I[ge].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let Et=Ce[Xe];b.format!==Ln?ne!==null?me?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Et.width,Et.height,ne,Et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,Et.width,Et.height,0,Et.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Et.width,Et.height,ne,re,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,Et.width,Et.height,0,ne,re,Et.data)}}}else{if(Ce=b.mipmaps,me&&Ne){Ce.length>0&&We++;let ge=ke(I[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,We,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){me?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,I[ge].width,I[ge].height,ne,re,I[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,I[ge].width,I[ge].height,0,ne,re,I[ge].data);for(let Xe=0;Xe<Ce.length;Xe++){let Sn=Ce[Xe].image[ge].image;me?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,Sn.width,Sn.height,ne,re,Sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,Sn.width,Sn.height,0,ne,re,Sn.data)}}else{me?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne,re,I[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,ne,re,I[ge]);for(let Xe=0;Xe<Ce.length;Xe++){let Et=Ce[Xe];me?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,ne,re,Et.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,ne,re,Et.image[ge])}}}w(b)&&b.mipmapsAutoUpdate===!0&&g(s.TEXTURE_CUBE_MAP),oe.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function mt(A,b,k,te,j,oe){let ue=r.convert(k.format,k.colorSpace),K=r.convert(k.type),J=E(k.internalFormat,ue,K,k.normalized,k.colorSpace),le=n.get(b),Se=n.get(k);if(Se.__renderTarget=b,!le.__hasExternalTextures){let I=Math.max(1,b.width>>oe),Y=Math.max(1,b.height>>oe);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,J,I,Y,b.depth,0,ue,K,null):t.texImage2D(j,oe,J,I,Y,0,ue,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,j,Se.__webglTexture,0,xt(b)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,j,Se.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mn(A,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let te=b.depthTexture,j=te&&te.isDepthTexture?te.type:null,oe=_(b.stencilBuffer,j),ue=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(b),oe,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(b),oe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,oe,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,A)}else{let te=b.textures;for(let j=0;j<te.length;j++){let oe=te[j],ue=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),J=E(oe.internalFormat,ue,K,oe.normalized,oe.colorSpace);he(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(b),J,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(b),J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(A,b,k){let te=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let oe=te?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||oe.width!==b.width||oe.height!==b.height)&&(oe.width=b.width,oe.height=b.height,b.depthTexture.needsUpdate=!0),te?ye(b.depthTexture,0):_e(b.depthTexture,0);let ue=j.__webglTexture,K=xt(b),J=te?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,le=b.depthTexture.format===Vn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Bn)he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,J,ue,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,le,J,ue,0);else if(b.depthTexture.format===Vn)he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,J,ue,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,le,J,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(A){let b=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=te}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Ft(b.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],A,0):Ft(b.__webglFramebuffer,A,0);else if(k){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=s.createRenderbuffer(),Mn(b.__webglDepthbuffer[te],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,oe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Mn(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function hn(A,b,k){let te=n.get(A);b!==void 0&&mt(te.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&nn(A)}function un(A){let b=A.texture,k=n.get(A),te=n.get(b);A.addEventListener("dispose",U),C(A);let j=A.textures,oe=A.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=b.version,a.memory.textures++),oe){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let J=0;J<b.mipmaps.length;J++)k.__webglFramebuffer[K][J]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ue)for(let K=0,J=j.length;K<J;K++){let le=n.get(j[K]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let le=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),I=E(J.internalFormat,le,Se,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Mn(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),at(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)mt(k.__webglFramebuffer[K][J],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else mt(k.__webglFramebuffer[K],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(b)?g(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,J=j.length;K<J;K++){let le=j[K],Se=n.get(le),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,Se.__webglTexture),at(I,le),mt(k.__webglFramebuffer,A,le,s.COLOR_ATTACHMENT0+K,I,0),w(le)&&g(I)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),at(K,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)mt(k.__webglFramebuffer[J],A,b,s.COLOR_ATTACHMENT0,K,J);else mt(k.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,K,0);w(b)?g(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&nn(A)}function N(A){let b=A.textures;for(let k=0,te=b.length;k<te;k++){let j=b[k];if(w(j)&&j.mipmapsAutoUpdate===!0){let oe=T(A),ue=n.get(j).__webglTexture;t.bindTexture(oe,ue),g(oe),t.unbindTexture()}}}let dn=[];function gt(A){if(A.samples>0){if(he(A)===!1){let b=A.textures,k=A.width,te=A.height,j=s.COLOR_BUFFER_BIT,oe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=n.get(A),K=b.length>1;if(K)for(let le=0;le<b.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<b.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let Se=n.get(b[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Se,0)}s.blitFramebuffer(0,0,k,te,0,0,k,te,j,s.NEAREST),c===!0&&(dn.length=0,dn.push(s.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&dn.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<b.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let Se=n.get(b[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,Se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function xt(A){return Math.min(i.maxSamples,A.samples)}function he(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function De(A,b){let k=A.colorSpace,te=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ns&&k!==ri&&(je.getTransfer(k)===rt?(te!==Ln||j!==en)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",k)),b}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ke,this.resetTextureUnits=$,this.getTextureUnits=ce,this.setTextureUnits=be,this.setTexture2D=_e,this.setTexture2DArray=Ee,this.setTexture3D=Pe,this.setTextureCube=ye,this.rebindTextures=hn,this.setupRenderTarget=un,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=he,this.dispose=B}function bg(s,e){function t(n,i=ri){let r,a=je.getTransfer(i);if(n===en)return s.UNSIGNED_BYTE;if(n===Ga)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return s.BYTE;if(n===Bl)return s.SHORT;if(n===ys)return s.UNSIGNED_SHORT;if(n===Ha)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Pn)return s.HALF_FLOAT;if(n===Hl)return s.ALPHA;if(n===Gl)return s.RGB;if(n===Ln)return s.RGBA;if(n===Bn)return s.DEPTH_COMPONENT;if(n===Vn)return s.DEPTH_STENCIL;if(n===Vl)return s.RED;if(n===Wa)return s.RED_INTEGER;if(n===bi)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ya||n===Za||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===ja||n===eo||n===to||n===ur||n===no)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Qa)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eo)return r.COMPRESSED_R11_EAC;if(n===to)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===no)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===so)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===yo||n===vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===Mo||n===dr||n===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends kn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new cc,x={},v=t.getContextAttributes(),w=null,g=null,T=[],E=[],_=new ze,M=null,C=null,R=new Gt;R.viewport=new ht;let D=new Gt;D.viewport=new ht;let U=[R,D],P=new Ba,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=T[Q];return _e===void 0&&(_e=new cs,T[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=T[Q];return _e===void 0&&(_e=new cs,T[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=T[Q];return _e===void 0&&(_e=new cs,T[Q]=_e),_e.getHandSpace()};function Z(Q){let _e=E.indexOf(Q.inputSource);if(_e===-1)return;let Ee=T[_e];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,l||a),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",q);for(let Q=0;Q<T.length;Q++){let _e=E[Q];_e!==null&&(E[Q]=null,T[Q].disconnect(_e))}O=null,B=null,p.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(w),f=null,d=null,u=null,i=null,g=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Pe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Vn:Bn,Pe=v.stencil?zi:In);let He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new on(d.textureWidth,d.textureHeight,{format:Ln,type:en,depthTexture:new ni(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new on(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:en,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ke.setContext(i),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Q){for(let _e=0;_e<Q.removed.length;_e++){let Ee=Q.removed[_e],Pe=E.indexOf(Ee);Pe>=0&&(E[Pe]=null,T[Pe].disconnect(Ee))}for(let _e=0;_e<Q.added.length;_e++){let Ee=Q.added[_e],Pe=E.indexOf(Ee);if(Pe===-1){for(let He=0;He<T.length;He++)if(He>=E.length){E.push(Ee),Pe=He;break}else if(E[He]===null){E[He]=Ee,Pe=He;break}if(Pe===-1)break}let ye=T[Pe];ye&&ye.connect(Ee)}}function H(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let _e=Q.near,Ee=Q.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),P.near=D.near=R.near=_e,P.far=D.far=R.far=Ee,(O!==P.near||B!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,B=P.far),P.layers.mask=Q.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Pe=Q.parent,ye=P.cameras;H(P,Pe);for(let He=0;He<ye.length;He++)H(ye[He],Pe);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,P,Pe)};function $(Q,_e,Ee){Ee===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ya*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Q){return x[Q]};let ce=null;function be(Q,_e){if(h=_e.getViewerPose(l||a),m=_e,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Pe=!1;Ee.length!==P.cameras.length&&(P.cameras.length=0,Pe=!0);for(let Le=0;Le<Ee.length;Le++){let at=Ee[Le],pt=null;if(f!==null)pt=f.getViewport(at);else{let Ut=u.getViewSubImage(d,at);pt=Ut.viewport,Le===0&&(e.setRenderTargetTextures(g,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(g))}let Je=U[Le];Je===void 0&&(Je=new Gt,Je.layers.enable(Le),Je.viewport=new ht,U[Le]=Je),Je.matrix.fromArray(at.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(at.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(pt.x,pt.y,pt.width,pt.height),Le===0&&(P.matrix.copy(Je.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pe===!0&&P.cameras.push(Je)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Le=u.getDepthInformation(Ee[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,i.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<Ee.length;Le++){let at=Ee[Le].camera;if(at){let pt=x[at];pt||(pt=new Ys,x[at]=pt);let Je=u.getCameraImage(at);pt.sourceTexture=Je}}}}for(let Ee=0;Ee<T.length;Ee++){let Pe=E[Ee],ye=T[Ee];Pe!==null&&ye!==void 0&&ye.update(Pe,_e,l||a)}ce&&ce(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}let Ke=new xu;Ke.setAnimationLoop(be),this.setAnimationLoop=function(Q){ce=Q},this.dispose=function(){}}},Eg=new ft,Au=new Be;Au.set(-1,0,0,0,1,0,0,0,1);function wg(s,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Kl(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,v,w,g){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,g)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),y(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?c(p,x,v,w):x.isSpriteMaterial?l(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Jt&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Jt&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),w=v.envMap,g=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Au),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function c(p,x,v,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=w*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function l(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jt&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function y(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tg(s,e,t,n){let i={},r={};function a(v,w){let g=w.program;n.uniformBlockBinding(v,g,i[v.id])}function o(v,w){let g=i[v.id];g===void 0&&(m(v),g=c(v),i[v.id]=g,v.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(v,T);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let w=s.createBuffer(),g=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,g,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function l(v){let w=i[v.id],g=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,_=g.length;E<_;E++){let M=g[E];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)h(M[C],E,C,T);else h(M,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,w,g,T){if(d(v,w,g,T)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let R=_[C],D=y(R,!0);u(R,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,w,g){typeof v=="number"||typeof v=="boolean"?w[g]=v:v.isMatrix3?(w[g]=v.elements[0],w[g+1]=v.elements[1],w[g+2]=v.elements[2],w[g+3]=0,w[g+4]=v.elements[3],w[g+5]=v.elements[4],w[g+6]=v.elements[5],w[g+7]=0,w[g+8]=v.elements[6],w[g+9]=v.elements[7],w[g+10]=v.elements[8],w[g+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-g),g):v.toArray(w,g)}function d(v,w,g,T){let E=v.value,_=w+"_"+g;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let M=T[_],C=!1;for(let R=0;R<E.length;R++)f(E[R],M,R)===!0&&(C=!0);return C}return f(E,T,_)}function f(v,w,g){if(w[g]===void 0)return typeof v=="number"||typeof v=="boolean"?w[g]=v:ArrayBuffer.isView(v)?w[g]=v.slice():w[g]=v.clone(),!0;{let T=w[g];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[g]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let w=v.uniforms,g=0,T=16;for(let _=0,M=w.length;_<M;_++){let C=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,D=C.length;R<D;R++){let U=C[R],P=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(w[_])||Array.isArray(U.value),B=g;for(let W=0,q=P.length;W<q;W++){let H=P[W],$=y(H,O),ce=g%T,be=ce%$.boundary,Ke=ce+be;g+=be,Ke!==0&&T-Ke<$.storage&&(g+=T-Ke),W===0&&(B=g),g+=$.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((g-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let E=g%T;return E>0&&(g+=T-E),v.__size=g,v.__cache={},this}function y(v,w){let g={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=16,g.storage=48):v.isMatrix4?(g.boundary=16,g.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(g.boundary=16,g.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function p(v){let w=v.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Rg(){return Wn===null&&(Wn=new Sa(Ag,16,16,bi,Pn),Wn.name="DFG_LUT",Wn.minFilter=Yt,Wn.magFilter=Yt,Wn.wrapS=Fn,Wn.wrapT=Fn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var Po=class{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,p=new Set([qa,Xa,Wa]),x=new Set([en,In,ys,zi,Ga,Va]),v=new Uint32Array(4),w=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,_=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,U=null,P=null,O=null,B=null;this._outputColorSpace=$t;let Z=0,W=0,q=null,H=-1,$=null,ce=new ht,be=new ht,Ke=null,Q=new Ve(0),_e=0,Ee=t.width,Pe=t.height,ye=1,He=null,St=null,Le=new ht(0,0,Ee,Pe),at=new ht(0,0,Ee,Pe),pt=!1,Je=new fi,Ut=new Ea,vt=!1,cn=!1,mt=new ft,Mn=new F,Ft=new ht,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function un(){return q===null?ye:1}let N=n;function dn(S,L){return t.getContext(S,L)}let gt,xt,he,At,De,ke,A,b,k,te,j,oe,ue,K,J,le,Se,I,Y,ne,re,pe,me;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let L="webgl2";if(N=dn(L,S),N===null)throw dn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue("WebGLRenderer: "+S.message),S}function Ne(){gt=new km(N),gt.init(),re=new bg(N,gt),xt=new Rm(N,gt,e,re),he=new yg(N,gt),xt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),P=N.createFramebuffer(),O=N.createFramebuffer(),B=N.createFramebuffer(),At=new Gm(N),De=new rg,ke=new vg(N,gt,he,De,xt,re,At),A=new Bm(R),b=new zd(N),pe=new Tm(N,b),k=new zm(N,b,At,pe),te=new Wm(N,k,b,pe,At),I=new Vm(N,xt,ke),J=new Cm(De),j=new sg(R,A,gt,xt,pe,J),oe=new wg(R,De),ue=new og,K=new fg(gt),Se=new wm(R,A,he,te,m,c),le=new _g(R,te,xt),me=new Tg(N,At,xt,he),Y=new Am(N,gt,At),ne=new Hm(N,gt,At),At.programs=j.programs,R.capabilities=xt,R.extensions=gt,R.properties=De,R.renderLists=ue,R.shadowMap=le,R.state=he,R.info=At}y!==en&&(C=new qm(y,t.width,t.height,o,i,r));let ie=new hc(R,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=gt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=gt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(S){S===void 0||S===ye||(ye=S,this.setSize(Ee,Pe,!1))},this.getSize=function(S){return S.set(Ee,Pe)},this.setSize=function(S,L,X=!0){if(ie.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Pe=L,t.width=Math.floor(S*ye),t.height=Math.floor(L*ye),X===!0&&(t.style.width=S+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(Ee*ye,Pe*ye).floor()},this.setDrawingBufferSize=function(S,L,X){Ee=S,Pe=L,ye=X,t.width=Math.floor(S*X),t.height=Math.floor(L*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(y===en){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ce)},this.getViewport=function(S){return S.copy(Le)},this.setViewport=function(S,L,X,z){S.isVector4?Le.set(S.x,S.y,S.z,S.w):Le.set(S,L,X,z),he.viewport(ce.copy(Le).multiplyScalar(un()).round())},this.getScissor=function(S){return S.copy(at)},this.setScissor=function(S,L,X,z){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,L,X,z),he.scissor(be.copy(at).multiplyScalar(un()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){he.setScissorTest(pt=S)},this.setOpaqueSort=function(S){He=S},this.setTransparentSort=function(S){St=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,X=!0){let z=0;if(S){let V=!1;if(q!==null){let de=q.texture.format;V=p.has(de)}if(V){let de=q.texture.type,we=x.has(de),fe=Se.getClearColor(),ve=Se.getClearAlpha(),Ie=fe.r,Fe=fe.g,Qe=fe.b;we?(v[0]=Ie,v[1]=Fe,v[2]=Qe,v[3]=ve,N.clearBufferuiv(N.COLOR,0,v)):(w[0]=Ie,w[1]=Fe,w[2]=Qe,w[3]=ve,N.clearBufferiv(N.COLOR,0,w))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),Se.dispose(),ue.dispose(),K.dispose(),ke.dispose(),De.dispose(),A.dispose(),te.dispose(),k.dispose(),pe.dispose(),me.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Mc),ie.removeEventListener("sessionend",Sc),Ti.stop()};function We(S){S.preventDefault(),Yl("WebGLRenderer: Context Lost."),D=!0}function Ce(){Yl("WebGLRenderer: Context Restored."),D=!1;let S=At.autoReset,L=le.enabled,X=le.autoUpdate,z=le.needsUpdate,V=le.type;Ne(),At.autoReset=S,le.enabled=L,le.autoUpdate=X,le.needsUpdate=z,le.type=V}function ge(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xe(S){let L=S.target;L.removeEventListener("dispose",Xe),Et(L)}function Et(S){Sn(S),De.remove(S)}function Sn(S){let L=De.get(S).programs;L!==void 0&&(L.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,X,z,V,de){L===null&&(L=nn);let we=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=$u(S,L,X,z,V);he.setMaterial(z,we);let ve=X.index,Ie=1;if(z.wireframe===!0){if(ve=k.getWireframeAttribute(X),ve===void 0)return;Ie=2}let Fe=X.drawRange,Qe=X.attributes.position,Re=Fe.start*Ie,Ze=(Fe.start+Fe.count)*Ie;de!==null&&(Re=Math.max(Re,de.start*Ie),Ze=Math.min(Ze,(de.start+de.count)*Ie)),ve!==null?(Re=Math.max(Re,0),Ze=Math.min(Ze,ve.count)):Qe!=null&&(Re=Math.max(Re,0),Ze=Math.min(Ze,Qe.count));let bt=Ze-Re;if(bt<0||bt===1/0)return;pe.setup(V,z,fe,X,ve);let ct,ot=Y;if(ve!==null&&(ct=b.get(ve),ot=ne,ot.setIndex(ct)),V.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*un()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(V.isLine){let Bt=z.linewidth;Bt===void 0&&(Bt=1),he.setLineWidth(Bt*un()),V.isLineSegments?ot.setMode(N.LINES):V.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else V.isPoints?ot.setMode(N.POINTS):V.isSprite&&ot.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bt=V._multiDrawStarts,Te=V._multiDrawCounts,Wt=V._multiDrawCount,st=ve?b.get(ve).bytesPerElement:1,Ai=De.get(z).currentProgram.getUniforms();for(let kt=0;kt<Wt;kt++)Ai.setValue(N,"_gl_DrawID",kt),ot.render(Bt[kt]/st,Te[kt])}else if(V.isInstancedMesh)ot.renderInstances(Re,bt,V.count);else if(X.isInstancedBufferGeometry){let Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Bt);ot.renderInstances(Re,bt,Te)}else ot.render(Re,bt)};function bc(S,L,X,z){U!==null&&S.isNodeMaterial&&U.setObject(z,S),vt===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===Ot&&S.forceSinglePass===!1?(S.side=Jt,S.needsUpdate=!0,Ts(S,L,z),S.side=yi,S.needsUpdate=!0,Ts(S,L,z),S.side=Ot):Ts(S,L,z)}this.compile=function(S,L,X=null){X===null&&(X=S),U!==null&&U.renderStart(S,L,X),E=K.get(X),E.init(L),M.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),cn=this.localClippingEnabled,vt=J.init(this.clippingPlanes,cn),vt===!0&&J.setGlobalState(this.clippingPlanes,L),U!==null&&le.render(E.state.shadowsArray,X,L);let z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){let fe=de[we];bc(fe,X,L,V),z.add(fe)}else bc(de,X,L,V),z.add(de)}),E=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(S,L,X=null){let z=this.compile(S,L,X);return new Promise(V=>{function de(){if(z.forEach(function(we){let ve=De.get(we).currentProgram;(ve===void 0||ve.isReady())&&z.delete(we)}),z.size===0){V(S);return}setTimeout(de,10)}gt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Bo=null;function Xu(S){Bo&&Bo(S)}function Mc(){Ti.stop()}function Sc(){Ti.start()}let Ti=new xu;Ti.setAnimationLoop(Xu),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(S){Bo=S,ie.setAnimationLoop(S),S===null?Ti.stop():Ti.start()},ie.addEventListener("sessionstart",Mc),ie.addEventListener("sessionend",Sc),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,L);let X=ie.enabled===!0&&ie.isPresenting===!0,z=C!==null&&(q===null||X)&&C.begin(R,q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,L,q),E=K.get(S,M.length),E.init(L),E.state.textureUnits=ke.getTextureUnits(),M.push(E),mt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ut.setFromArrayCamera(L):Je.setFromProjectionMatrix(mt,mn,L.reversedDepth),cn=this.localClippingEnabled,vt=J.init(this.clippingPlanes,cn),T=ue.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&ko(we,L,-1/0,R.sortObjects)}ko(S,L,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(He,St),hn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,hn&&Se.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),vt===!0&&J.beginShadows();let V=E.state.shadowsArray;if(le.render(V,S,L),vt===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let we=T.opaque,fe=T.transmissive;if(E.setupLights(),L.isArrayCamera){let ve=L.cameras;if(fe.length>0)for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Qe=ve[Ie];wc(we,fe,S,Qe)}hn&&Se.render(S);for(let Ie=0,Fe=ve.length;Ie<Fe;Ie++){let Qe=ve[Ie];Ec(T,S,Qe,Qe.viewport)}}else fe.length>0&&wc(we,fe,S,L),hn&&Se.render(S),Ec(T,S,L)}q!==null&&W===0&&(ke.updateMultisampleRenderTarget(q),ke.updateRenderTargetMipmap(q)),z&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,L),pe.resetDefaultState(),H=-1,$=null,M.pop(),M.length>0?(E=M[M.length-1],ke.setTextureUnits(E.state.textureUnits),vt===!0&&J.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function ko(S,L,X,z){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let we=L.isArrayCamera?Ut:Je;if(!S.frustumCulled||S.intersectsFrustum(we)){z&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(mt);let fe=te.update(S),ve=S.material;ve.visible&&T.push(S,fe,ve,X,Ft.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let we=L.isArrayCamera?Ut:Je;if(!S.frustumCulled||S.intersectsFrustum(we)){let fe=te.update(S),ve=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ft.copy(fe.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(mt)),Array.isArray(ve)){let Ie=fe.groups;for(let Fe=0,Qe=Ie.length;Fe<Qe;Fe++){let Re=Ie[Fe],Ze=ve[Re.materialIndex];Ze&&Ze.visible&&T.push(S,fe,Ze,X,Ft.z,Re,L)}}else ve.visible&&T.push(S,fe,ve,X,Ft.z,null,L)}}}let de=S.children;for(let we=0,fe=de.length;we<fe;we++)ko(de[we],L,X,z)}function Ec(S,L,X,z){let{opaque:V,transmissive:de,transparent:we}=S;E.setupLightsView(X),vt===!0&&J.setGlobalState(R.clippingPlanes,X),z&&he.viewport(ce.copy(z)),V.length>0&&Rr(V,L,X),de.length>0&&Rr(de,L,X),we.length>0&&Rr(we,L,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function wc(S,L,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Re=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new on(1,1,{generateMipmaps:!0,type:Re?Pn:en,minFilter:ki,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let de=E.state.transmissionRenderTarget[z.id],we=z.viewport||ce;de.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(Q),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),hn&&Se.render(X);let Fe=R.toneMapping;R.toneMapping=Gn;let Qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),vt===!0&&J.setGlobalState(R.clippingPlanes,z),Rr(S,X,z),ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ze=0,bt=L.length;Ze<bt;Ze++){let ct=L[Ze],{object:ot,geometry:Bt,material:Te,group:Wt}=ct;if(Te.side===Ot&&ot.layers.test(z.layers)){let st=Te.side;Te.side=Jt,Te.needsUpdate=!0,Tc(ot,X,z,Bt,Te,Wt),Te.side=st,Te.needsUpdate=!0,Re=!0}}Re===!0&&(ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de))}R.setRenderTarget(fe,ve,Ie),R.setClearColor(Q,_e),Qe!==void 0&&(z.viewport=Qe),R.toneMapping=Fe}function Rr(S,L,X){let z=L.isScene===!0?L.overrideMaterial:null;for(let V=0,de=S.length;V<de;V++){let we=S[V],{object:fe,geometry:ve,group:Ie}=we,Fe=we.material;Fe.allowOverride===!0&&z!==null&&(Fe=z),fe.layers.test(X.layers)&&Tc(fe,L,X,ve,Fe,Ie)}}function Tc(S,L,X,z,V,de){U!==null&&V.isNodeMaterial&&U.setObject(S,V),S.onBeforeRender(R,L,X,z,V,de),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,L,X,z,S,de),V.transparent===!0&&V.side===Ot&&V.forceSinglePass===!1?(V.side=Jt,V.needsUpdate=!0,R.renderBufferDirect(X,L,z,V,S,de),V.side=yi,V.needsUpdate=!0,R.renderBufferDirect(X,L,z,V,S,de),V.side=Ot):R.renderBufferDirect(X,L,z,V,S,de),S.onAfterRender(R,L,X,z,V,de)}function Ac(S){let L=0;for(let X of S)X.texture!==null&&L++;return L}function Ts(S,L,X){L.isScene!==!0&&(L=nn);let z=De.get(S),V=E.state.lights,de=E.state.shadowsArray,we=V.state.version,fe=j.getParameters(S,V.state,de,L,X,E.state.lightProbeGridArray),ve=j.getProgramCacheKey(fe),Ie=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Fe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Fe),z.envMapRotation=z.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",Xe),Ie=new Map,z.programs=Ie,z.programVariants=new Map);let Qe=Ie.get(ve);if(Qe!==void 0){if(z.currentProgram===Qe&&z.lightsStateVersion===we)return Cc(S,fe),Qe}else fe.uniforms=j.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,X,fe),S.onBeforeCompile(fe,R),Qe=j.acquireProgram(fe,ve),Ie.set(ve,Qe),z.uniforms=fe.uniforms;let Re=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=J.uniform),Cc(S,fe),z.needsLights=Zu(S),z.lightsStateVersion=we,z.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Ac(E.state.lightProbeGridArray),z.currentProgram=Qe,z.uniformsList=null,Qe}function qu(S,L,X,z,V){let de=De.get(S),we=de.currentProgram.id+","+z+","+V,fe=de.programVariants.get(we);return fe===void 0?(fe=Ts(S,L,X),de.programVariants.set(we,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=V),fe}function Rc(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=vs.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Cc(S,L){let X=De.get(S);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function $u(S,L,X,z,V){L.isScene!==!0&&(L=nn),ke.resetTextureUnits();let de=L.fog,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,fe=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:je.workingColorSpace,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ie=A.get(z.envMap||we,ve),Fe=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color,ct=Gn;z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ct=R.toneMapping);let ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Bt=ot!==void 0?ot.length:0,Te=De.get(z),Wt=E.state.lights;if(vt===!0&&(cn===!0||S!==$)){let ut=S===$&&z.id===H;J.setState(z,S,ut)}let st=!1,Ai=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Wt.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ie||z.fog===!0&&Te.fog!==de||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Fe||Te.vertexTangents!==Qe||Te.morphTargets!==Re||Te.morphNormals!==Ze||Te.morphColors!==bt||Te.morphTargetsCount!==Bt||Te.numLightProbeGrids!==Ac(E.state.lightProbeGridArray)?st=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==ct)&&(Ai=!0):(st=!0,Te.__version=z.version);let kt=Te.currentProgram;(st===!0||Ai===!0)&&(kt=Ai===!0?qu(z,L,V,fe,ct):Ts(z,L,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,kt,Te));let Cr=!1,ai=!1,Ri=!1,tt=kt.getUniforms(),Lt=Te.uniforms;if(he.useProgram(kt.program)&&(Cr=!0,ai=!0,Ri=!0),z.id!==H&&(H=z.id,ai=!0),Cr||$!==S){he.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),tt.setValue(N,"projectionMatrix",S.projectionMatrix),tt.setValue(N,"viewMatrix",S.matrixWorldInverse);let Rt=tt.map.cameraPosition;Rt!==void 0&&Rt.setValue(N,Mn.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&tt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&tt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,ai=!0,Ri=!0)}if(Te.needsLights&&(Wt.state.sunShadowMap.length>0&&tt.setValue(N,"sunShadowMap",Wt.state.sunShadowMap,ke),Wt.state.directionalShadowMap.length>0&&tt.setValue(N,"directionalShadowMap",Wt.state.directionalShadowMap,ke),Wt.state.spotShadowMap.length>0&&tt.setValue(N,"spotShadowMap",Wt.state.spotShadowMap,ke),Wt.state.pointShadowMap.length>0&&tt.setValue(N,"pointShadowMap",Wt.state.pointShadowMap,ke)),V.isSkinnedMesh){tt.setOptional(N,V,"bindMatrix"),tt.setOptional(N,V,"bindMatrixInverse");let ut=V.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),tt.setValue(N,"boneTexture",ut.boneTexture,ke))}V.isBatchedMesh&&(tt.setOptional(N,V,"batchingTexture"),tt.setValue(N,"batchingTexture",V._matricesTexture,ke),tt.setOptional(N,V,"batchingIdTexture"),tt.setValue(N,"batchingIdTexture",V._indirectTexture,ke),tt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&tt.setValue(N,"batchingColorTexture",V._colorsTexture,ke));let En=X.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&I.update(V,X,kt),(ai||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,tt.setValue(N,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Lt.envMapIntensity.value=L.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=Rg()),ai){if(tt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Yu(Lt,Ri),de&&z.fog===!0&&oe.refreshFogUniforms(Lt,de),oe.refreshMaterialUniforms(Lt,z,ye,Pe,E.state.transmissionRenderTarget[S.id]),Te.needsLights&&Te.numLightProbeGrids>0){let ut=g,Rt=0;for(let Dn of E.state.lightProbeGridArray)Dn.texture!==null&&(ut.textures[Rt]=Dn.texture,ut.min[Rt]=Dn.boundingBox.min,ut.max[Rt]=Dn.boundingBox.max,ut.resolution[Rt]=Dn.resolution,ut.intensity[Rt]=Dn.intensity,Rt++);for(let Dn in ut)ut[Dn].length=Rt;Lt.probesSH.value=ut.textures,Lt.probesMin.value=ut.min,Lt.probesMax.value=ut.max,Lt.probesResolution.value=ut.resolution,Lt.probesIntensity.value=ut.intensity}vs.upload(N,Rc(Te),Lt,ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vs.upload(N,Rc(Te),Lt,ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&tt.setValue(N,"center",V.center),tt.setValue(N,"modelViewMatrix",V.modelViewMatrix),tt.setValue(N,"normalMatrix",V.normalMatrix),tt.setValue(N,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ut=z.uniformsGroups;for(let Rt=0,Dn=ut.length;Rt<Dn;Rt++){let Pc=ut[Rt];me.update(Pc,kt),me.bind(Pc,kt)}}return kt}function Yu(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function Zu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(S,L,X){let z=De.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),De.get(S.texture).__webglTexture=L,De.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let X=De.get(S);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,X=0){q=S,Z=L,W=X;let z=null,V=!1,de=!1;if(S){let fe=De.get(S);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(N.FRAMEBUFFER,fe.__webglFramebuffer),ce.copy(S.viewport),be.copy(S.scissor),Ke=S.scissorTest,he.viewport(ce),he.scissor(be),he.setScissorTest(Ke),H=-1;return}else if(fe.__webglFramebuffer===void 0)ke.setupRenderTarget(S);else if(fe.__hasExternalTextures)ke.rebindTextures(S,De.get(S.texture).__webglTexture,De.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Fe=S.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&De.has(Fe)&&(S.width!==Fe.image.width||S.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(S)}}let ve=S.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);let Ie=De.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?z=Ie[L][X]:z=Ie[L],V=!0):S.samples>0&&ke.useMultisampledRTT(S)===!1?z=De.get(S).__webglMultisampledFramebuffer:Array.isArray(Ie)?z=Ie[X]:z=Ie,ce.copy(S.viewport),be.copy(S.scissor),Ke=S.scissorTest}else ce.copy(Le).multiplyScalar(ye).round(),be.copy(at).multiplyScalar(ye).round(),Ke=pt;if(X!==0&&(z=P),he.bindFramebuffer(N.FRAMEBUFFER,z)&&he.drawBuffers(S,z),he.viewport(ce),he.scissor(be),he.setScissorTest(Ke),V){let fe=De.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,X)}else if(de){let fe=L;for(let ve=0;ve<S.textures.length;ve++){let Ie=De.get(S.textures[ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ve,Ie.__webglTexture,X,fe)}}else if(S!==null&&X!==0){let fe=De.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,X)}H=-1};function Ic(S){let L=De.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=xt.textureFormatReadable(S.format),L.__typeReadable=xt.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,X,z,V,de,we,fe=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=De.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ie=he.getBoundFramebuffer(N.READ_FRAMEBUFFER);he.bindFramebuffer(N.READ_FRAMEBUFFER,ve);try{let Fe=S.textures[fe],Qe=Fe.format,Re=Fe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Ze=Ic(Fe);if(Ze.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-z&&X>=0&&X<=S.height-V&&N.readPixels(L,X,z,V,re.convert(Qe),re.convert(Re),de)}finally{he.bindFramebuffer(N.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(S,L,X,z,V,de,we,fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=De.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve)if(L>=0&&L<=S.width-z&&X>=0&&X<=S.height-V){let Ie=he.getBoundFramebuffer(N.READ_FRAMEBUFFER);he.bindFramebuffer(N.READ_FRAMEBUFFER,ve);let Fe=S.textures[fe],Qe=Fe.format,Re=Fe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Ze=Ic(Fe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),N.readPixels(L,X,z,V,re.convert(Qe),re.convert(Re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wh(N,ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(bt),N.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,X=0){let z=Math.pow(2,-X),V=Math.floor(S.image.width*z),de=Math.floor(S.image.height*z),we=L!==null?L.x:0,fe=L!==null?L.y:0;ke.setTexture2D(S,0),he.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,we,fe,V,de),he.unbindTexture()},this.copyTextureToTexture=function(S,L,X=null,z=null,V=0,de=0){let we,fe,ve,Ie,Fe,Qe,Re,Ze,bt,ct=S.isCompressedTexture?S.mipmaps[de]:S.image;if(X!==null)we=X.max.x-X.min.x,fe=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,Fe=X.min.y,Qe=X.isBox3?X.min.z:0;else{let tt=Math.pow(2,-V);we=Math.floor(S.width*tt),fe=Math.floor(S.height*tt),S.isDataArrayTexture?ve=ct.depth:S.isData3DTexture?ve=Math.floor(ct.depth*tt):ve=1,Ie=0,Fe=0,Qe=0}z!==null?(Re=z.x,Ze=z.y,bt=z.z):(Re=0,Ze=0,bt=0);let ot=re.convert(L.format),Bt=re.convert(L.type),Te;L.isData3DTexture?(ke.setTexture3D(L,0),Te=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),Te=N.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),Te=N.TEXTURE_2D),he.activeTexture(N.TEXTURE0),he.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Wt=he.getParameter(N.UNPACK_ROW_LENGTH),st=he.getParameter(N.UNPACK_IMAGE_HEIGHT),Ai=he.getParameter(N.UNPACK_SKIP_PIXELS),kt=he.getParameter(N.UNPACK_SKIP_ROWS),Cr=he.getParameter(N.UNPACK_SKIP_IMAGES);he.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),he.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),he.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let ai=S.isDataArrayTexture||S.isData3DTexture,Ri=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let tt=De.get(S),Lt=De.get(L),En=De.get(tt.__renderTarget),ut=De.get(Lt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Rt=0;Rt<ve;Rt++)ai&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(S).__webglTexture,V,Qe+Rt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(L).__webglTexture,de,bt+Rt)),N.blitFramebuffer(Ie,Fe,Ie+we,Fe+fe,Re,Ze,Re+we,Ze+fe,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||De.has(S)){let tt=De.get(S),Lt=De.get(L);he.bindFramebuffer(N.READ_FRAMEBUFFER,O),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let En=0;En<ve;En++)ai?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.__webglTexture,V,Qe+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,tt.__webglTexture,V),Ri?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,de,bt+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,de),V!==0?N.blitFramebuffer(Ie,Fe,Ie+we,Fe+fe,Re,Ze,Re+we,Ze+fe,N.COLOR_BUFFER_BIT,N.NEAREST):Ri?N.copyTexSubImage3D(Te,de,Re,Ze,bt+En,Ie,Fe,we,fe):N.copyTexSubImage2D(Te,de,Re,Ze,Ie,Fe,we,fe);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ri?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Te,de,Re,Ze,bt,we,fe,ve,ot,Bt,ct.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,de,Re,Ze,bt,ct.width,ct.height,ve,ot,ct.data):N.texSubImage3D(Te,de,Re,Ze,bt,we,fe,ve,ot,Bt,ct):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,Re,Ze,we,fe,ot,Bt,ct.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,Re,Ze,ct.width,ct.height,ot,ct.data):N.texSubImage2D(N.TEXTURE_2D,de,Re,Ze,we,fe,ot,Bt,ct);he.pixelStorei(N.UNPACK_ROW_LENGTH,Wt),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),he.pixelStorei(N.UNPACK_SKIP_PIXELS,Ai),he.pixelStorei(N.UNPACK_SKIP_ROWS,kt),he.pixelStorei(N.UNPACK_SKIP_IMAGES,Cr),de===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Te),he.unbindTexture()},this.initRenderTarget=function(S){De.get(S).__webglFramebuffer===void 0&&ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ke.setTextureCube(S,0):S.isData3DTexture?ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ke.setTexture2DArray(S,0):ke.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){Z=0,W=0,q=null,he.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var vn=new Map;function Ss(s,e,t,n=1,i=1){let r=document.createElement("canvas");r.width=s,r.height=e;let a=r.getContext("2d");t(a,s,e);let o=new qs(r);return o.colorSpace=$t,o.wrapS=Ui,o.wrapT=Ui,o.repeat.set(n,i),o.anisotropy=4,o}function uc(s){return"#"+s.toString(16).padStart(6,"0")}function Cu(s=10,e=8){let t=`wood:${s}:${e}`,n=vn.get(t);if(n)return n;let i=Ss(256,256,(r,a,o)=>{r.fillStyle="#8d6241",r.fillRect(0,0,a,o);let c=8,l=o/c,h=["#9b6d49","#875c3c","#a3754f","#7d5436","#946744"];for(let u=0;u<c;u++){let d=u*l,f=u%2*(a*.42);for(let m=-1;m<3;m++){let y=m*(a*.5)+f;r.fillStyle=h[(u*3+m+4)%h.length],r.fillRect(y,d,a*.5,l),r.strokeStyle="rgba(54, 31, 14, 0.16)",r.lineWidth=1;for(let p=0;p<3;p++)r.beginPath(),r.moveTo(y+2,d+6+p*9),r.lineTo(y+a*.5-2,d+7+p*9),r.stroke();r.strokeStyle="rgba(42, 24, 12, 0.42)",r.lineWidth=1.5,r.strokeRect(y+.5,d+.5,a*.5-1,l-1)}}},s,e);return vn.set(t,i),i}function dc(s=12,e=9){let t=`office:${s}:${e}`,n=vn.get(t);if(n)return n;let i=Ss(256,256,(r,a,o)=>{r.fillStyle="#e7ecf3",r.fillRect(0,0,a,o);let c=64;for(let l=0;l<o;l+=c)for(let h=0;h<a;h+=c){let u=(h/c+l/c|0)%2===0;r.fillStyle=u?"#edf1f7":"#e1e7f0",r.fillRect(h,l,c,c),r.fillStyle="rgba(100,116,139,0.12)";for(let d=0;d<6;d++){let f=h+(d*19+h)%(c-6)+3,m=l+(d*29+l)%(c-6)+3;r.fillRect(f,m,2,2)}r.strokeStyle="rgba(148,163,184,0.28)",r.lineWidth=1,r.strokeRect(h+.5,l+.5,c-1,c-1)}},s,e);return vn.set(t,i),i}function fc(s=9,e=7){let t=`asphalt:${s}:${e}`,n=vn.get(t);if(n)return n;let i=Ss(256,256,(r,a,o)=>{r.fillStyle="#333d4b",r.fillRect(0,0,a,o);let c=1337,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);for(let h=0;h<1600;h++){let u=l()*a,d=l()*o,f=l()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.14)";r.fillStyle=f,r.fillRect(u,d,2,2)}},s,e);return vn.set(t,i),i}function Iu(s,e){let t=`rug:${s}:${e?1:0}`,n=vn.get(t);if(n)return n;let i=uc(s),r=Ss(256,256,(a,o,c)=>{a.fillStyle=i,a.fillRect(0,0,o,c),a.fillStyle="rgba(255,255,255,0.05)";for(let l=0;l<o;l+=8)a.fillRect(l,0,2,c),a.fillRect(0,l,o,2);if(e){a.strokeStyle="rgba(253, 224, 71, 0.55)",a.lineWidth=6,a.strokeRect(12,12,o-24,c-24),a.strokeStyle="rgba(255, 255, 255, 0.25)",a.lineWidth=2,a.strokeRect(22,22,o-44,c-44),a.fillStyle="rgba(253, 224, 71, 0.45)";for(let[l,h]of[[28,28],[o-28,28],[28,c-28],[o-28,c-28]])a.beginPath(),a.moveTo(l,h-8),a.lineTo(l+8,h),a.lineTo(l,h+8),a.lineTo(l-8,h),a.closePath(),a.fill()}else a.strokeStyle="rgba(15, 23, 42, 0.12)",a.lineWidth=4,a.strokeRect(6,6,o-12,c-12)},1,1);return vn.set(t,r),r}function Pu(s,e,t){let n=`wall:${s}:${e}:${t?1:0}`,i=vn.get(n);if(i)return i;let r=Ss(256,256,(a,o,c)=>{a.fillStyle=uc(s),a.fillRect(0,0,o,c),a.fillStyle=t?"rgba(180, 120, 70, 0.08)":"rgba(15, 23, 42, 0.035)";for(let h=0;h<o;h+=24)a.fillRect(h,0,10,c);let l=Math.round(c*.64);a.fillStyle=t?"#734a2e":"#d8e0ea",a.fillRect(0,l,o,c-l),a.fillStyle=t?"#9c6b44":uc(e),a.fillRect(0,l-6,o,8),a.strokeStyle=t?"rgba(42, 22, 10, 0.35)":"rgba(71, 85, 105, 0.22)",a.lineWidth=3;for(let h=16;h<o;h+=64)a.strokeRect(h,l+14,44,c-l-28);a.fillStyle=t?"#4a2c18":"#94a3b8",a.fillRect(0,c-12,o,12)},1,1);return vn.set(n,r),r}function Lu(){let s="brick",e=vn.get(s);if(e)return e;let t=Ss(256,256,(n,i,r)=>{n.fillStyle="#c9bfb3",n.fillRect(0,0,i,r);let a=8,o=4,c=r/a,l=i/o,h=["#963b2c","#823124","#a84433","#7a2f24","#9e4131"];for(let u=0;u<a;u++){let d=u%2*(l/2);for(let f=-1;f<=o;f++)n.fillStyle=h[(u*5+f+6)%h.length],n.fillRect(f*l+d+2,u*c+2,l-4,c-4)}},2,2);return vn.set(s,t),t}var Du=[{torso:2900567,accent:14870768,pants:1976635,hair:2759959,skin:16241325,style:0,glasses:!1},{torso:3042136,accent:16638023,pants:2306109,hair:5059361,skin:15910556,style:1,glasses:!0},{torso:9383231,accent:16317180,pants:2369588,hair:1775382,skin:16373944,style:2,glasses:!1},{torso:4674938,accent:16486972,pants:2436155,hair:7030571,skin:15647126,style:3,glasses:!0},{torso:10251844,accent:16707722,pants:2895416,hair:2300695,skin:16175271,style:4,glasses:!1},{torso:3498621,accent:16020150,pants:2042167,hair:4008221,skin:15845279,style:1,glasses:!1},{torso:6046579,accent:6809849,pants:2238264,hair:2038040,skin:16109488,style:2,glasses:!0},{torso:4156999,accent:15680580,pants:2502458,hair:5782566,skin:15778970,style:0,glasses:!1}],xr=class{constructor(e,t){this.canvas=e;this.hudCanvas=t,this.hud=t.getContext("2d"),this.renderer=new Po({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ka,this.renderer.toneMapping=sr,this.renderer.toneMappingExposure=1.12,this.scene=new ks,this.camera=new Gt(58,16/9,.15,140),this.scene.add(this.mapGroup),this.scene.add(this.lootGroup),this.scene.add(this.actorGroup),this.scene.add(this.fxGroup),this.muzzleLight=new _i(16758861,0,10),this.fxGroup.add(this.muzzleLight),this.resize(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e)}canvas;renderer;scene;camera;mapGroup=new Ge;actorGroup=new Ge;lootGroup=new Ge;fxGroup=new Ge;hudCanvas;hud;currentMapKey="";mapData=null;rigs=new Map;lootMeshes=new Map;fireLight=null;flames=[];treeLights=[];blinkLeds=[];snowPoints=null;hotBeam=null;tvSpotCone=null;directorFocus=null;tvCamPos=new F(0,22,16);tvCamLook=new F(0,0,0);tvCamInit=!1;particles=[];tracers=[];floatTexts=[];muzzleLight;muzzleLightLife=0;shakeMag=0;hitmarkerUntil=0;hitmarkerKind="kill";processedFxEventId=0;geoHead=new Ct(.245,16,14);geoTorso=new ds(.23,.36,6,14);geoLimb=new ds(.078,.28,4,10);geoShoe=new ae(.14,.08,.22);geoHand=new Ct(.068,8,8);geoEye=new Ct(.032,8,8);geoEyeGlint=new Ct(.012,6,6);geoBlush=new Ct(.036,8,6);geoShadow=new Zs(.38,18);geoPenaltyRing=new pi(.42,.58,24);geoParticle=new ae(.11,.11,.11);geoDust=new Ct(.12,6,6);matEye=new se({color:1119002,roughness:.25});matWhite=new it({color:16777215});matBlush=new se({color:16747937,roughness:.9,transparent:!0,opacity:.52});matShoe=new se({color:1974312,roughness:.7});matBelt=new se({color:2497815,roughness:.65});matBuckle=new se({color:16498468,metalness:.7,roughness:.25});matGlasses=new se({color:1976635,metalness:.5,roughness:.3});matShadow=new it({color:461330,transparent:!0,opacity:.34,depthWrite:!1});matGun=new se({color:1975598,metalness:.72,roughness:.28});matGunGrip=new se({color:6044193,roughness:.75});matKnife=new se({color:14870768,metalness:.88,roughness:.18});tmpVec=new F;resizeObs;triggerShake(e){this.shakeMag=Math.max(this.shakeMag,e)}triggerHitmarker(e){this.hitmarkerKind=e,this.hitmarkerUntil=performance.now()+420}resize(){let e=Math.max(2,this.canvas.clientWidth),t=Math.max(2,this.canvas.clientHeight),n=Math.min(window.devicePixelRatio||1,1.75);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let i=Math.min(window.devicePixelRatio||1,2);this.hudCanvas.width=Math.round(e*i),this.hudCanvas.height=Math.round(t*i),this.hud.setTransform(i,0,0,i,0,0)}spawnParticles(e,t,n,i,r,a=3.2,o=!1){for(let c=0;c<i&&!(this.particles.length>140);c++){let l=new it({color:r,transparent:!0,opacity:o?.55:.95}),h=new G(o?this.geoDust:this.geoParticle,l);h.position.set(e,t,n),this.fxGroup.add(h);let u=Math.random()*Math.PI*2,d=(.35+Math.random()*.85)*a;this.particles.push({mesh:h,vx:Math.cos(u)*d,vy:o?.4+Math.random()*.5:1.6+Math.random()*3.1,vz:Math.sin(u)*d,life:0,maxLife:o?.45+Math.random()*.2:.45+Math.random()*.4,gravity:o?.3:8.5,scale0:o?.65+Math.random()*.5:.7+Math.random()*.65,spin:(Math.random()-.5)*10})}}spawnTracer(e,t,n,i,r){let a=n-e,o=i-t,c=Math.max(.2,Math.hypot(a,o)),l=new lt(.032,.032,c,6);l.rotateX(Math.PI/2);let h=new it({color:r,transparent:!0,opacity:.95}),u=new G(l,h);u.position.set((e+n)/2,1.08,(t+i)/2),u.rotation.y=Math.atan2(a,o),this.fxGroup.add(u),this.tracers.push({mesh:u,life:0,maxLife:.26}),this.muzzleLight.position.set(e,1.35,t),this.muzzleLight.intensity=6.5,this.muzzleLightLife=.14}spawnFloat(e,t,n,i,r,a=1400){this.floatTexts.push({x:e,y:t,z:n,text:i,color:r,born:performance.now(),dur:a}),this.floatTexts.length>24&&this.floatTexts.shift()}ingestEvents(e,t){if(e){for(let n of e)if(!(n.id<=this.processedFxEventId))if(this.processedFxEventId=n.id,n.type==="steal"){let i=n.hot?16638023:n.points&&n.points>=3?16498468:4906624;this.spawnParticles(n.x,.95,n.z,n.hot?18:10,i,n.hot?3.8:2.5),this.spawnFloat(n.x,t?1.9:1.35,n.z,n.hot?`\u{1F525} +${n.points}!`:`+${n.points}`,n.hot?"#fde047":"#86efac",t?1600:1100),t&&n.hot&&(this.directorFocus={x:n.x,z:n.z,until:performance.now()+2100,color:16638023})}else if(n.type==="shoot")n.tx!==void 0&&n.tz!==void 0&&(this.spawnTracer(n.x,n.z,n.tx,n.tz,16638023),this.spawnParticles(n.x,1.15,n.z,7,16755021,2.2));else if(n.type==="kill"){let i=n.tx??n.x,r=n.tz??n.z;n.weapon!=="stab"&&n.tx!==void 0&&n.tz!==void 0&&this.spawnTracer(n.x,n.z,i,r,16731501),this.spawnParticles(i,1.05,r,22,16731501,4.4),this.spawnParticles(i,1.05,r,10,16638023,3.2),t&&(this.spawnFloat(i,2.1,r,`\u{1F480} ${n.targetName||"\u6DD8\u6C70"}!`,"#ff6b8b",2200),this.directorFocus={x:i,z:r,until:performance.now()+2700,color:16731501},this.triggerShake(.28))}else if(n.type==="npc_kill"){let i=n.tx??n.x,r=n.tz??n.z;n.weapon!=="stab"&&n.tx!==void 0&&n.tz!==void 0&&this.spawnTracer(n.x,n.z,i,r,16486972),this.spawnParticles(i,1,r,14,16347926,3.2),t&&(this.spawnFloat(n.x,2.25,n.z,`\u274C \u8AA4\u6BBA -${n.points??0}\u5206`,"#ff5470",2200),this.directorFocus={x:n.x,z:n.z,until:performance.now()+2300,color:16733296},this.triggerShake(.18))}else n.type==="stab"?this.spawnParticles(n.x,1.05,n.z,6,14870768,2):n.type==="elim"?(this.spawnParticles(n.x,1.1,n.z,26,16731501,4.6),this.spawnParticles(n.x,1.4,n.z,12,16638023,3.4),t&&(this.spawnFloat(n.x,2.2,n.z,"\u23F0 \u6700\u4F4E\u5206\u51FA\u5C40\uFF01","#ff5470",2800),this.directorFocus={x:n.x,z:n.z,until:performance.now()+3e3,color:16731501},this.triggerShake(.32))):n.type==="whistle"&&this.spawnFloat(n.x,2.15,n.z,"\u266A \u266B","#fde047",1300)}}updateParticles(e){this.muzzleLightLife>0&&(this.muzzleLightLife-=e,this.muzzleLightLife<=0?this.muzzleLight.intensity=0:this.muzzleLight.intensity=6.5*(this.muzzleLightLife/.14));for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life+=e,n.life>=n.maxLife){this.fxGroup.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(t,1);continue}let i=n.life/n.maxLife;n.vy-=n.gravity*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y=Math.max(.05,n.mesh.position.y+n.vy*e),n.mesh.position.z+=n.vz*e,n.mesh.rotation.x+=n.spin*e,n.mesh.rotation.y+=n.spin*e,n.mesh.scale.setScalar(n.scale0*(1-i*.75)),n.mesh.material.opacity=(1-i)*.9}for(let t=this.tracers.length-1;t>=0;t--){let n=this.tracers[t];if(n.life+=e,n.life>=n.maxLife){this.fxGroup.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(t,1);continue}let i=n.life/n.maxLife;n.mesh.material.opacity=1-i,n.mesh.scale.set(1-i*.5,1-i*.5,1)}}loadMap(e,t){let n=`${e.id}:${e.size}:${t?"tv":"p"}`;if(this.currentMapKey===n)return;this.currentMapKey=n,this.mapData=e,this.tvCamInit=!1,this.directorFocus=null,this.mapGroup.clear(),this.lootGroup.clear(),this.lootMeshes.clear(),this.rigs.clear(),this.actorGroup.clear(),this.fireLight=null,this.flames=[],this.treeLights=[],this.blinkLeds=[],this.snowPoints=null,this.hotBeam=null,this.tvSpotCone=null,this.scene.background=new Ve(e.skyColor),this.scene.fog=e.id==="gas"&&!t?new hs(791330,.022):e.id==="christmas"&&!t?new hs(1250857,.011):null;let i=new js(e.id==="christmas"?16771271:e.id==="gas"?9417960:16054527,e.id==="christmas"?5386532:e.id==="gas"?1976635:4674921,e.id==="gas"?.88:1.05);this.mapGroup.add(i);let r=new ms(e.id==="christmas"?16768944:e.id==="gas"?13097471:16777215,e.id==="gas"?.92:1.2);r.position.set(18,30,14),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-e.halfW-4,r.shadow.camera.right=e.halfW+4,r.shadow.camera.top=e.halfD+4,r.shadow.camera.bottom=-e.halfD-4,r.shadow.camera.near=2,r.shadow.camera.far=72,r.shadow.bias=-9e-4,this.mapGroup.add(r);let a=new ms(e.id==="christmas"?9684477:16639626,.34);a.position.set(-18,14,-14),this.mapGroup.add(a);let o=e.id==="christmas"?Cu(Math.round(e.halfW*.72),Math.round(e.halfD*.72)):e.id==="office"?dc(Math.round(e.halfW*.8),Math.round(e.halfD*.8)):fc(Math.round(e.halfW*.7),Math.round(e.halfD*.7)),c=new G(new xn(e.halfW*2+.6,e.halfD*2+.6),new se({map:o,roughness:e.id==="christmas"?.74:e.id==="gas"?.88:.78,metalness:e.id==="office"?.05:.02}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.mapGroup.add(c);let l=new G(new xn(e.halfW*4.5,e.halfD*4.5),new se({color:e.id==="christmas"?13623285:e.id==="gas"?1581618:2108224,roughness:.95}));l.rotation.x=-Math.PI/2,l.position.y=-.06,this.mapGroup.add(l);for(let g of e.zones){let T=e.id==="gas"&&(g.name==="\u9713\u8679\u6CB9\u6CF5\u524D\u5EAD"||g.name==="\u9732\u5929\u4F11\u606F\u5340"),E=g.name==="\u4E3B\u5EDA\u5EDA\u623F",_=T?new se({map:fc(5,4),roughness:.9}):E?new se({map:dc(4,4),roughness:.65}):new se({map:Iu(g.floorColor,e.id==="christmas"),roughness:.92}),M=new G(new xn(g.w*2,g.d*2),_);M.rotation.x=-Math.PI/2,M.position.set(g.x,.008,g.z),M.receiveShadow=!0,this.mapGroup.add(M),!t&&!T&&this.buildCeilingFixture(g.x,g.z,e.id)}if(e.id==="gas"){let g=new it({color:16498468,transparent:!0,opacity:.78});for(let T=-e.halfW+3;T<e.halfW-2;T+=3.2){let E=new G(new xn(1.6,.16),g);E.rotation.x=-Math.PI/2,E.position.set(T,.015,e.halfD-1.4),this.mapGroup.add(E)}}let h=t?1.45:3.25,u=Pu(e.wallColor,e.accentColor,e.id==="christmas"),d=new se({map:u,roughness:.78}),f=new se({color:e.id==="christmas"?7028515:e.accentColor,roughness:.5}),m=(g,T,E,_)=>{let M=new G(new ae(E,h,_),d);M.position.set(g,h/2,T),M.castShadow=!t,M.receiveShadow=!0,this.mapGroup.add(M);let C=new G(new ae(E+.08,.12,_+.08),f);C.position.set(g,h+.05,T),this.mapGroup.add(C)};if(m(0,-e.halfD-.16,e.halfW*2+.64,.32),m(0,e.halfD+.16,e.halfW*2+.64,.32),m(-e.halfW-.16,0,.32,e.halfD*2),m(e.halfW+.16,0,.32,e.halfD*2),e.id==="christmas"){for(let g of[-e.halfW*.66,-e.halfW*.22,e.halfW*.22,e.halfW*.66])this.buildWreath(g,t?.96:2.1,-e.halfD+.04);this.buildSnowfall(e.halfW,e.halfD)}let y=new se({color:12248829,transparent:!0,opacity:.26,roughness:.12,metalness:.2}),p=new se({color:2502978,roughness:.45,metalness:.3});for(let g of e.boxes)if(g.kind==="wall"){let T=t?1.48:g.h,E=new G(new ae(g.w*2,T,g.d*2),d);E.position.set(g.x,T/2,g.z),E.castShadow=!0,E.receiveShadow=!0,this.mapGroup.add(E);let _=new G(new ae(g.w*2+.06,.1,g.d*2+.06),f);_.position.set(g.x,T+.04,g.z),this.mapGroup.add(_)}else if(g.kind==="glass"){let T=t?1.4:g.h,E=new G(new ae(g.w*2,T,g.d*2),y);E.position.set(g.x,T/2,g.z),this.mapGroup.add(E);let _=new G(new ae(g.w*2+.04,.1,g.d*2+.04),p);_.position.set(g.x,T,g.z),this.mapGroup.add(_);let M=new G(new ae(g.w*2+.04,.22,g.d*2+.04),p);M.position.set(g.x,.11,g.z),this.mapGroup.add(M)}else g.kind==="tree"?this.buildChristmasTree(g.x,g.z):g.kind==="fireplace"?this.buildFireplace(g.x,g.z,g.w*2,g.d*2):g.kind==="pump"?this.buildGasPump(g.x,g.z):g.kind==="van"?this.buildVan(g.x,g.z):g.kind==="car"?this.buildCar(g.x,g.z,g.color??2450411):g.kind==="desk"?this.buildDesk(g.x,g.z,g.w*2,g.d*2,g.h,g.color??12887172):g.kind==="cubicle"?this.buildCubicle(g.x,g.z,g.w*2,g.d*2,g.h,g.color??14870768):g.kind==="table"?this.buildTable(g.x,g.z,g.w*2,g.d*2,g.h,g.color??12887172,e.id==="christmas"):g.kind==="counter"?this.buildCounter(g.x,g.z,g.w*2,g.d*2,g.h,g.color??4674921,e.id):g.kind==="sofa"?this.buildSofa(g.x,g.z,g.w*2,g.d*2,g.color??4674921):g.kind==="rack"?this.buildRack(g.x,g.z,g.w*2,g.d*2,g.h,g.color??2502978):g.kind==="shelf"?this.buildShelf(g.x,g.z,g.w*2,g.d*2,g.h,g.color??14870768,e.id==="gas"):g.kind==="pillar"?this.buildPillar(g.x,g.z,g.w*2,t?1.65:g.h,g.color??14870768,e.id==="christmas"):g.kind==="piano"?this.buildPiano(g.x,g.z,g.w*2,g.d*2,g.h):g.kind==="kitchen"?this.buildKitchen(g.x,g.z,g.w*2,g.d*2,g.h,g.color??9741240):g.kind==="fridge"?this.buildFridge(g.x,g.z,g.w*2,g.d*2,g.h):g.kind==="bookshelf"?this.buildBookshelf(g.x,g.z,g.w*2,g.d*2,g.h,g.color??6043165):g.kind==="barrel"?this.buildBarrel(g.x,g.z,g.w*2,g.d*2,g.h):g.kind==="plant"?this.buildPlant(g.x,g.z,e.id==="christmas"):g.kind==="vending"&&this.buildVending(g.x,g.z,g.w*2,g.d*2,g.h,g.color??14427686);for(let g of e.loot)this.buildLootItem(g);let x=new Ge,v=new G(new lt(.18,.58,4.8,16,1,!0),new it({color:16638023,transparent:!0,opacity:.22,side:Ot,depthWrite:!1}));v.position.y=2.4,x.add(v);let w=new G(new pi(.42,.56,24),new it({color:16707722,side:Ot,transparent:!0,opacity:.9}));if(w.rotation.x=-Math.PI/2,w.position.y=.04,x.add(w),x.visible=!1,this.lootGroup.add(x),this.hotBeam=x,t){let g=new G(new ii(2.6,11,24,1,!0),new it({color:16731501,transparent:!0,opacity:.19,side:Ot,depthWrite:!1}));g.position.y=5.5,g.visible=!1,this.fxGroup.add(g),this.tvSpotCone=g}}buildCeilingFixture(e,t,n){let i=new Ge;if(i.position.set(e,3.35,t),n==="christmas"){let r=new G(new _n(.62,.045,6,16),new se({color:14251782,metalness:.8,roughness:.25}));r.rotation.x=Math.PI/2,i.add(r);let a=new it({color:16707722});for(let o=0;o<6;o++){let c=o/6*Math.PI*2,l=new G(new Ct(.075,8,8),a);l.position.set(Math.cos(c)*.62,.08,Math.sin(c)*.62),i.add(l)}}else{let r=new G(new ae(1.5,.08,.55),new it({color:n==="office"?15857145:12248829}));i.add(r)}this.mapGroup.add(i)}buildPiano(e,t,n,i,r){let a=new Ge;a.position.set(e,0,t);let o=new se({color:988970,roughness:.15,metalness:.35}),c=new G(new ae(n,.34,i*.85),o);c.position.set(0,r-.17,-i*.06),c.castShadow=!0,a.add(c);let l=new G(new ae(n*.94,.05,i*.72),o);l.position.set(0,r+.22,-i*.18),l.rotation.x=.36,a.add(l);let h=new G(new ae(n*.82,.06,.28),new se({color:16317180,roughness:.3}));h.position.set(0,r-.2,i*.38),a.add(h);for(let[u,d]of[[-n*.38,-i*.32],[n*.38,-i*.32],[0,i*.28]]){let f=new G(new lt(.055,.04,r-.3,8),o);f.position.set(u,(r-.3)/2,d),a.add(f)}this.mapGroup.add(a)}buildKitchen(e,t,n,i,r,a){let o=new Ge;o.position.set(e,0,t);let c=new G(new ae(n*.94,r-.08,i*.94),new se({color:3359061,roughness:.65}));c.position.y=(r-.08)/2,c.castShadow=!0,o.add(c);let l=new G(new ae(n,.08,i),new se({color:a,metalness:.55,roughness:.25}));l.position.y=r-.04,l.receiveShadow=!0,o.add(l);let h=new G(new ae(Math.min(n*.6,.8),.02,.72),new se({color:988970,roughness:.3}));h.position.set(0,r+.01,0),o.add(h);for(let u of[-.18,.18])for(let d of[-.18,.18]){let f=new G(new pi(.06,.09,12),new it({color:15680580,side:Ot}));f.rotation.x=-Math.PI/2,f.position.set(u,r+.024,d),o.add(f)}this.mapGroup.add(o)}buildFridge(e,t,n,i,r){let a=new Ge;a.position.set(e,0,t);let o=new G(new ae(n,r,i),new se({color:14870768,metalness:.35,roughness:.3}));o.position.y=r/2,o.castShadow=!0,a.add(o);let c=n>i?n*.86:n+.04,l=n>i?i+.04:i*.86,h=new G(new ae(c,r*.72,l),new it({color:12248829}));h.position.y=r*.54,a.add(h),this.mapGroup.add(a)}buildBookshelf(e,t,n,i,r,a){let o=new Ge;o.position.set(e,0,t);let c=new G(new ae(n,r,i),new se({color:a,roughness:.75}));c.position.y=r/2,c.castShadow=!0,o.add(c);let l=[14427686,2450411,1483594,14251782,8141549,16708551],h=n>=i,u=h?n-.28:i-.28,d=Math.max(4,Math.floor(u/.24));for(let f=0;f<3;f++){let m=.42+f*.46;for(let y=0;y<d;y++){let p=-u/2+.12+y*u/d,x=new G(new ae(h?.14:n+.04,.26+(y+f)%3*.04,h?i+.04:.14),new se({color:l[(y+f*2)%l.length],roughness:.65}));x.position.set(h?p:0,m,h?0:p),o.add(x)}}this.mapGroup.add(o)}buildBarrel(e,t,n,i,r){let a=new Ge;a.position.set(e,0,t);let o=new se({color:7028515,roughness:.85}),c=new se({color:1976635,metalness:.7,roughness:.35}),l=Math.max(2,Math.floor(i/.95));for(let u=0;u<l;u++){let d=-i/2+.45+u*(i-.9)/Math.max(1,l-1),f=new G(new lt(.36,.36,r-.06,12),o);f.position.set(0,(r-.06)/2,d),f.castShadow=!0,a.add(f);let m=new G(new _n(.37,.025,6,14),c);m.rotation.x=Math.PI/2,m.position.set(0,r*.65,d),a.add(m)}let h=new G(new ae(n,.08,i),new se({color:9395e3,roughness:.6}));h.position.y=r-.04,a.add(h),this.mapGroup.add(a)}buildPlant(e,t,n){let i=new Ge;i.position.set(e,0,t);let r=new G(new lt(.26,.2,.46,12),new se({color:n?10033947:11817737,roughness:.75}));r.position.y=.23,r.castShadow=!0,i.add(r);let a=new se({color:1409085,roughness:.8}),o=new se({color:15680580,roughness:.6});for(let c=0;c<6;c++){let l=c/6*Math.PI*2,h=new G(new Js(.24,0),n&&c%2===0?o:a);h.position.set(Math.cos(l)*.16,.75+c%2*.22,Math.sin(l)*.16),h.castShadow=!0,i.add(h)}this.mapGroup.add(i)}buildCubicle(e,t,n,i,r,a){this.buildDesk(e,t,n,i,r,a);let o=new G(new ae(n,.65,.08),new se({color:4674921,roughness:.9}));o.position.set(e,r+.3,t-i/2+.05),o.castShadow=!0,this.mapGroup.add(o)}buildCar(e,t,n){let i=new Ge;i.position.set(e,0,t);let r=new se({color:n,metalness:.45,roughness:.28}),a=new G(new ae(2.1,.65,4.1),r);a.position.y=.56,a.castShadow=!0,i.add(a);let o=new G(new ae(1.85,.55,2.1),new se({color:988970,roughness:.15,metalness:.6}));o.position.set(0,1.12,-.1),i.add(o);let c=new se({color:1120295,roughness:.9});for(let u of[-1.02,1.02])for(let d of[-1.25,1.25]){let f=new G(new lt(.35,.35,.22,12),c);f.rotation.z=Math.PI/2,f.position.set(u,.35,d),i.add(f)}let l=new it({color:16707722}),h=new it({color:15680580});for(let u of[-.68,.68]){let d=new G(new ae(.32,.15,.06),l);d.position.set(u,.58,-2.06),i.add(d);let f=new G(new ae(.32,.15,.06),h);f.position.set(u,.58,2.06),i.add(f)}this.mapGroup.add(i)}buildVending(e,t,n,i,r,a){let o=new Ge;o.position.set(e,0,t);let c=new G(new ae(n,r,i),new se({color:a,roughness:.4}));c.position.y=r/2,c.castShadow=!0,o.add(c);let l=new G(new ae(n>i?n*.72:n+.04,r*.58,n>i?i+.04:i*.72),new it({color:14742270}));l.position.y=r*.58,o.add(l),this.mapGroup.add(o)}buildSnowfall(e,t){let i=new Float32Array(720);for(let o=0;o<240;o++)i[o*3]=(Math.random()-.5)*(e*2.6),i[o*3+1]=Math.random()*8+.5,i[o*3+2]=(Math.random()-.5)*(t*2.6);let r=new Nt;r.setAttribute("position",new gn(i,3));let a=new Ws(r,new us({color:16777215,size:.15,transparent:!0,opacity:.74,depthWrite:!1}));this.mapGroup.add(a),this.snowPoints=a}buildWreath(e,t,n){let i=new Ge;i.position.set(e,t,n),i.add(new G(new _n(.34,.095,8,16),new se({color:1467700,roughness:.85})));let r=new G(new ae(.26,.15,.08),new se({color:14427686,roughness:.5}));r.position.set(0,-.34,.06),i.add(r);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,c=new G(new Ct(.042,6,6),new it({color:a%2===0?16638023:15680580}));c.position.set(Math.cos(o)*.34,Math.sin(o)*.34,.08),i.add(c)}this.mapGroup.add(i)}buildPillar(e,t,n,i,r,a){let o=new Ge;o.position.set(e,0,t);let c=new se({color:r,roughness:.65}),l=new G(new lt(n*.42,n*.45,i,14),c);l.position.y=i/2,l.castShadow=!0,l.receiveShadow=!0,o.add(l);let h=new G(new ae(n*1.05,.18,n*1.05),c);if(h.position.y=.09,o.add(h),a){let u=new G(new _n(n*.46,.04,6,14),new se({color:14427686,roughness:.45}));u.rotation.x=Math.PI/2,u.position.y=i*.72,o.add(u)}this.mapGroup.add(o)}buildTable(e,t,n,i,r,a,o){let c=new Ge,l=new G(new ae(n,.11,i),new se({color:a,roughness:.58}));l.position.set(e,r-.055,t),l.castShadow=!0,l.receiveShadow=!0,c.add(l);let h=new G(new ae(n-.16,.09,i-.16),new se({color:3876376,roughness:.7}));if(h.position.set(e,r-.14,t),c.add(h),o&&n>2.4){let m=new G(new ae(n*.88,.015,i*.34),new se({color:16498468,roughness:.55}));m.position.set(e,r+.006,t),c.add(m)}let u=new se({color:2958108,roughness:.65}),d=n/2-.14,f=i/2-.14;for(let m of[-1,1])for(let y of[-1,1]){let p=new G(new lt(.045,.038,r-.08,8),u);p.position.set(e+m*d,(r-.08)/2,t+y*f),c.add(p)}if(n>=2.4){let m=new se({color:o?8330525:4674921,roughness:.75}),y=n>5?[-n*.34,0,n*.34]:[-n*.28,n*.28];for(let p of y)for(let x of[-1,1]){let v=new G(new ae(.44,.07,.38),m);v.position.set(e+p,.44,t+x*(i/2-.04)),c.add(v);let w=new G(new ae(.44,.46,.07),m);w.position.set(e+p,.68,t+x*(i/2+.12)),c.add(w)}}this.mapGroup.add(c)}buildDesk(e,t,n,i,r,a){this.buildTable(e,t,n,i,r,a,!1);let o=new Ge;o.position.set(e,r,t);let c=new G(new ae(.14,.16,.1),new se({color:3359061,metalness:.4,roughness:.4}));c.position.set(0,.08,-i*.25),o.add(c);let l=new G(new ae(.58,.36,.04),new se({color:1976635,roughness:.4}));l.position.set(0,.32,-i*.25),o.add(l);let h=new G(new xn(.52,.3),new it({color:3718648}));h.position.set(0,.32,-i*.25+.025),o.add(h);let u=new G(new ae(.36,.02,.13),new se({color:3359061,roughness:.6}));u.position.set(0,.015,-i*.02),o.add(u),this.mapGroup.add(o)}buildCounter(e,t,n,i,r,a,o){let c=new Ge;c.position.set(e,0,t);let l=new G(new ae(n,r-.1,i),new se({color:a,roughness:.72}));l.position.y=(r-.1)/2,l.castShadow=!0,l.receiveShadow=!0,c.add(l);let h=new G(new ae(n+.12,.1,i+.12),new se({color:o==="christmas"?6043425:14870768,roughness:.35}));h.position.y=r-.05,h.castShadow=!0,c.add(h);let u=new G(new ae(n*.9,.05,i+.04),new it({color:o==="christmas"?16498468:o==="gas"?3718648:9741240}));u.position.y=r-.18,c.add(u),this.mapGroup.add(c)}buildSofa(e,t,n,i,r){let a=new Ge;a.position.set(e,0,t);let o=new se({color:r,roughness:.88}),c=new se({color:new Ve(r).offsetHSL(0,0,.06),roughness:.92}),l=new G(new ae(n,.3,i),o);l.position.y=.18,l.castShadow=!0,l.receiveShadow=!0,a.add(l);let h=new G(new ae(n*.9,.16,i*.86),c);h.position.y=.38,a.add(h);let u=n>=i,d=new G(new ae(u?n:.28,.46,u?.28:i),o);d.position.set(u?0:-n/2+.14,.56,u?-i/2+.14:0),d.castShadow=!0,a.add(d);for(let m of[-1,1]){let y=new G(new ae(u?.2:n*.85,.34,u?i*.9:.2),o);y.position.set(u?m*(n/2-.1):0,.45,u?0:m*(i/2-.1)),a.add(y)}let f=new G(new ae(.28,.26,.12),new se({color:16498468,roughness:.9}));f.position.set(u?-n*.28:-n*.15,.56,u?-i*.15:-i*.26),f.rotation.set(-.2,.35,.15),a.add(f),this.mapGroup.add(a)}buildRack(e,t,n,i,r,a){let o=new Ge;o.position.set(e,0,t);let c=new G(new ae(n,r,i),new se({color:a,roughness:.42,metalness:.45}));c.position.y=r/2,c.castShadow=!0,o.add(c);let l=[3718648,4906624,16498468];for(let h=0;h<4;h++){let u=new G(new ae(n+.04,.05,i*.72),new it({color:l[h%l.length]}));u.position.y=r*(.28+h*.18),o.add(u),this.blinkLeds.push(u)}this.mapGroup.add(o)}buildShelf(e,t,n,i,r,a,o){let c=new Ge;c.position.set(e,0,t);let l=new se({color:a,roughness:.6}),h=new G(new ae(n*.3,r,i),l);h.position.y=r/2,h.castShadow=!0,c.add(h);let u=[15680580,3900150,2278750,16096779,11032055,15485081];for(let f=0;f<3;f++){let m=.26+f*((r-.34)/3),y=new G(new ae(n,.06,i),l);if(y.position.y=m,c.add(y),o){let p=Math.max(3,Math.floor(i/.46));for(let x=0;x<p;x++){let v=-i/2+.26+x*(i-.52)/Math.max(1,p-1);for(let w of[-1,1]){let g=new G(new ae(.18,.22,.22),new se({color:u[(x+f*2+(w>0?1:0))%u.length],roughness:.5}));g.position.set(w*(n*.32),m+.14,v),c.add(g)}}}}let d=new G(new ae(n,.06,i),l);d.position.y=r-.03,c.add(d),this.mapGroup.add(c)}buildChristmasTree(e,t){let n=new Ge;n.position.set(e,0,t);let i=new G(new lt(1.75,1.85,.05,28),new se({color:10033947,roughness:.9}));i.position.y=.025,i.receiveShadow=!0,n.add(i);let r=new G(new lt(.26,.34,.85,12),new se({color:6043165,roughness:.92}));r.position.y=.42,n.add(r);let a=new se({color:1467700,roughness:.78}),o=new se({color:15792639,roughness:.65}),c=[{y:1.32,r:1.62,h:1.45},{y:2.15,r:1.32,h:1.3},{y:2.92,r:.98,h:1.12},{y:3.6,r:.62,h:.92}];for(let d of c){let f=new G(new ii(d.r,d.h,14),a);f.position.y=d.y,f.castShadow=!0,n.add(f);let m=new G(new ii(d.r*.42,d.h*.32,14),o);m.position.y=d.y+d.h*.34,n.add(m)}let l=new G(new fs(.38,0),new se({color:16707722,emissive:16096779,emissiveIntensity:1.5,roughness:.18}));l.position.y=4.28,n.add(l),this.treeLights.push(l);let h=[15680580,16638023,3718648,16020150,4906624];for(let d=0;d<28;d++){let f=d/28,m=.98+f*2.8,y=1.48*(1-f*.68),p=f*Math.PI*8.5,x=new G(new Ct(.095,8,8),new it({color:h[d%h.length]}));x.position.set(Math.cos(p)*y,m,Math.sin(p)*y),n.add(x),this.treeLights.push(x)}let u=new _i(16765565,3,16);u.position.set(0,2.7,0),n.add(u),this.mapGroup.add(n)}buildFireplace(e,t,n,i){let r=new Ge;r.position.set(e,0,t);let a=new G(new ae(n,2.2,i),new se({map:Lu(),roughness:.92}));a.position.y=1.1,a.castShadow=!0,r.add(a);let o=new G(new ae(n+.24,.14,i+.22),new se({color:4859153,roughness:.5}));o.position.y=1.54,r.add(o);let c=new se({color:14427686,roughness:.8}),l=new se({color:16317180,roughness:.9});for(let d of[-i*.3,0,i*.3]){let f=new G(new ae(.08,.28,.14),c);f.position.set(-n/2-.08,1.3,d),r.add(f);let m=new G(new ae(.1,.08,.16),l);m.position.set(-n/2-.08,1.44,d),r.add(m)}let h=new G(new ae(.24,.86,i*.56),new it({color:1444358}));h.position.set(-n/2+.08,.45,0),r.add(h);let u=[16739072,16754176,16769126];for(let d=0;d<3;d++){let f=new G(new ii(.16-d*.025,.6-d*.08,8),new it({color:u[d]}));f.position.set(-n/2-.02,.38,(d-1)*.24),r.add(f),this.flames.push(f)}this.fireLight=new _i(16747579,3.2,15),this.fireLight.position.set(e-1.2,1.15,t),this.mapGroup.add(this.fireLight),this.mapGroup.add(r)}buildGasPump(e,t){let n=new Ge;n.position.set(e,0,t);let i=new G(new ae(1.3,.16,2.3),new se({color:6583435,roughness:.85}));i.position.y=.08,n.add(i);let r=new G(new ae(.92,1.55,1.7),new se({color:14427686,roughness:.35}));r.position.y=.92,r.castShadow=!0,n.add(r);let a=new G(new ae(.96,.32,1.74),new se({color:16317180,roughness:.35}));a.position.y=1.65,n.add(a);let o=new G(new ae(.98,.42,.85),new it({color:8246268}));o.position.y=1.24,n.add(o);let c=new _i(14742270,1.5,11);c.position.set(0,3.1,0),n.add(c),this.mapGroup.add(n)}buildVan(e,t){let n=new Ge;n.position.set(e,0,t);let i=new G(new ae(2.35,1.62,5.1),new se({color:15857145,roughness:.38,metalness:.15}));i.position.y=1.15,i.castShadow=!0,n.add(i);let r=new G(new ae(2.4,.24,5.14),new se({color:2450411,roughness:.4}));r.position.y=.88,n.add(r);let a=new G(new ae(2.4,.62,1.35),new se({color:988970,roughness:.12,metalness:.6}));a.position.set(0,1.48,-1.55),n.add(a);let o=new se({color:1120295,roughness:.9});for(let c of[-1.15,1.15])for(let l of[-1.5,1.5]){let h=new G(new lt(.42,.42,.26,12),o);h.rotation.z=Math.PI/2,h.position.set(c,.42,l),n.add(h)}this.mapGroup.add(n)}buildLootItem(e){let t=new Ge,n=e.id*1.17%(Math.PI*2);t.position.set(e.x,e.y,e.z),t.rotation.y=n;let i=e.points===3;if(e.kind==="gift"){let a=new G(new ae(.36,.28,.36),new se({color:14427686,roughness:.42,emissive:3869194,emissiveIntensity:.28})),o=new se({color:16638023,roughness:.28,metalness:.3}),c=new G(new ae(.38,.3,.075),o),l=new G(new ae(.075,.3,.38),o),h=new G(new _n(.085,.03,6,10),o);h.position.y=.18,t.add(a,c,l,h)}else if(e.kind==="trophy"){let a=new se({color:16498468,metalness:.85,roughness:.18,emissive:7877903,emissiveIntensity:.32}),o=new G(new lt(.13,.15,.07,12),new se({color:3876376,roughness:.5}));o.position.y=-.1;let c=new G(new lt(.038,.055,.15,10),a);c.position.y=.01;let l=new G(new lt(.15,.085,.2,12),a);l.position.y=.16,t.add(o,c,l)}else if(e.kind==="champagne"){let a=new se({color:1409085,roughness:.22,metalness:.25,emissive:339478,emissiveIntensity:.35}),o=new G(new lt(.085,.095,.25,12),a),c=new G(new lt(.032,.06,.15,10),a);c.position.y=.19;let l=new G(new lt(.036,.04,.08,10),new se({color:16638023,metalness:.8,roughness:.2}));l.position.y=.25;let h=new G(new lt(.092,.092,.09,12),new se({color:16708551,roughness:.6}));t.add(o,c,l,h)}else if(e.kind==="gold"){let a=new G(new ae(.32,.12,.22),new se({color:4528643,roughness:.6}));a.position.y=-.07;let o=new G(new fs(.18,0),new se({color:16638023,metalness:.82,roughness:.12,emissive:11817737,emissiveIntensity:.45}));o.position.y=.12,t.add(a,o)}else if(e.kind==="laptop"){let a=new se({color:13358561,metalness:.65,roughness:.25}),o=new G(new ae(.38,.035,.26),a);o.position.y=-.1;let c=new G(new ae(.38,.24,.028),a);c.position.set(0,.03,-.12),c.rotation.x=-.18;let l=new G(new xn(.34,.19),new it({color:6333946}));l.position.set(0,.03,-.1),l.rotation.x=-.18,t.add(o,c,l)}else if(e.kind==="cash"){let a=new G(new ae(.34,.12,.19),new se({color:2278750,roughness:.55,emissive:339478,emissiveIntensity:.28}));a.position.y=-.06;let o=new G(new ae(.08,.13,.2),new se({color:16638023,roughness:.35}));o.position.y=-.06,t.add(a,o)}else if(e.kind==="drive"){let a=new G(new ae(.28,.08,.19),new se({color:1976635,metalness:.6,roughness:.3}));a.position.y=-.08;let o=new G(new ae(.22,.028,.028),new it({color:3718648}));o.position.set(0,-.035,.075),t.add(a,o)}else if(e.kind==="drink"){let a=new G(new lt(.1,.085,.24,12),new se({color:16347926,roughness:.35})),o=new G(new lt(.105,.105,.035,12),new se({color:16777215,roughness:.4}));o.position.y=.12,t.add(a,o)}else{let a=new G(new ae(.32,.11,.24),new se({color:e.kind==="snack"?14251782:15857145,roughness:.55}));a.position.y=-.07;let o=new G(new ae(.11,.12,.11),new it({color:15680580}));o.position.y=-.07,t.add(a,o)}let r=new G(new pi(.24,.34,22),new it({color:i?16638023:4906624,side:Ot,transparent:!0,opacity:.55}));r.rotation.x=-Math.PI/2,r.position.y=-.125,t.add(r),this.lootGroup.add(t),this.lootMeshes.set(e.id,{id:e.id,group:t,ring:r,baseY:e.y,baseRotY:n,points:e.points})}createRig(e){let t=Du[e%Du.length],n=this.mapData?.id==="christmas",i=new Ge,r=new Ge;i.add(r);let a=new se({color:t.skin,roughness:.58}),o=new se({color:t.torso,roughness:.72}),c=new se({color:t.accent,roughness:.65}),l=new se({color:t.pants,roughness:.82}),h=new se({color:t.hair,roughness:.8}),u=new G(this.geoShadow,this.matShadow);u.rotation.x=-Math.PI/2,u.position.y=.02,i.add(u);let d=new G(this.geoPenaltyRing,new it({color:16723541,side:Ot,transparent:!0,opacity:.9}));d.rotation.x=-Math.PI/2,d.position.y=.035,d.visible=!1,i.add(d);let f=q=>{let H=new Ge;H.position.set(q,.5,0);let $=new G(this.geoLimb,l);$.position.y=-.2,$.castShadow=!0,H.add($);let ce=new G(this.geoShoe,this.matShoe);return ce.position.set(0,-.44,.04),H.add(ce),H},m=f(-.115),y=f(.115);r.add(m,y);let p=new G(this.geoTorso,o);p.position.y=.85,p.castShadow=!0,r.add(p);let x=new G(new lt(.235,.235,.07,14),this.matBelt);x.position.y=.62,r.add(x);let v=new G(new ae(.09,.075,.05),this.matBuckle);v.position.set(0,.62,.22),r.add(v);let w=new G(new _n(.17,.052,8,14),c);if(w.rotation.x=Math.PI/2,w.position.y=1.13,r.add(w),t.style%2===0){let q=new G(new lt(.236,.236,.09,14),c);q.position.y=.88,r.add(q)}else{let q=new G(new ae(.075,.28,.05),c);q.position.set(0,.94,.22),r.add(q)}let g=new Ge;g.position.y=1.41;let T=new G(this.geoHead,a);T.castShadow=!0,g.add(T);for(let q of[-.088,.088]){let H=new G(this.geoEye,this.matEye);H.position.set(q,.02,.215),g.add(H);let $=new G(this.geoEyeGlint,this.matWhite);$.position.set(q+.012,.032,.242),g.add($);let ce=new G(this.geoBlush,this.matBlush);if(ce.scale.set(1.2,.65,.5),ce.position.set(q*1.45,-.045,.19),g.add(ce),t.glasses){let be=new G(new _n(.055,.012,6,12),this.matGlasses);be.position.set(q,.02,.232),g.add(be)}}if(n&&e%3===0){let q=new G(new _n(.23,.055,8,16),new se({color:16317180,roughness:.9}));q.rotation.x=Math.PI/2,q.position.y=.15,g.add(q);let H=new G(new ii(.22,.42,12),new se({color:14427686,roughness:.75}));H.position.set(0,.34,-.04),H.rotation.x=-.25,g.add(H);let $=new G(new Ct(.068,8,8),new se({color:16777215,roughness:.9}));$.position.set(0,.53,-.11),g.add($)}else if(t.style===3){let q=new G(new Ct(.258,12,10,0,Math.PI*2,0,Math.PI*.55),c);q.position.y=.04,g.add(q);let H=new G(new Ct(.065,8,8),c);H.position.y=.31,g.add(H)}else{let q=new G(new Ct(.258,14,10,0,Math.PI*2,0,Math.PI*.58),h);if(q.position.set(0,.04,-.02),g.add(q),t.style===2){let H=new G(new Ct(.11,10,8),h);H.position.set(0,.1,-.24),g.add(H)}else{let H=new G(new Ct(.09,8,8),h);H.scale.set(1.4,.75,1),H.position.set(.06,.23,.1),g.add(H)}}r.add(g);let E=new Ge;E.position.set(-.31,1.05,0);let _=new G(this.geoLimb,o);_.position.y=-.17,_.castShadow=!0;let M=new G(this.geoHand,a);M.position.y=-.35,E.add(_,M),r.add(E);let C=new Ge;C.position.set(.31,1.05,0);let R=new G(this.geoLimb,o);R.position.y=-.17,R.castShadow=!0;let D=new G(this.geoHand,a);D.position.y=-.35,C.add(R,D);let U=new Ge;U.position.set(0,-.36,.22);let P=new G(new ae(.065,.075,.3),this.matGun),O=new G(new ae(.058,.14,.075),this.matGunGrip);O.position.set(0,-.075,-.08),O.rotation.x=.18,U.add(P,O),U.visible=!1,C.add(U);let B=new Ge;B.position.set(0,-.36,.22);let Z=new G(new ae(.025,.055,.34),this.matKnife),W=new G(new ae(.11,.04,.04),this.matBuckle);return W.position.z=-.14,B.add(Z,W),B.visible=!1,C.add(B),r.add(C),this.actorGroup.add(i),{root:i,body:r,headGroup:g,leftLeg:m,rightLeg:y,leftArm:E,rightArm:C,gun:U,knife:B,shadow:u,penaltyRing:d,x:0,z:0,yaw:0,spd:0,phase:Math.random()*Math.PI*2,idleSeed:Math.random()*100,fall:0,recoil:0,dustCd:0}}syncActors(e,t,n,i,r,a,o){let c=new Set;for(let l of e){c.add(l.i);let h=this.rigs.get(l.i);h||(h=this.createRig(l.variant),h.x=l.x,h.z=l.z,h.yaw=l.yaw,this.rigs.set(l.i,h));let u=!r&&i===l.i&&!!o&&l.alive;if(u&&o)h.x=o.x,h.z=o.z,h.yaw=o.yaw,h.spd=o.spd;else{let f=1-Math.exp(-t*15);h.x+=(l.x-h.x)*f,h.z+=(l.z-h.z)*f,h.yaw=Dt(h.yaw+Dt(l.yaw-h.yaw)*f),h.spd+=(l.spd-h.spd)*f}if(h.root.visible=!(u&&!a),h.root.position.set(h.x,0,h.z),h.root.rotation.y=h.yaw,h.penaltyRing.visible=l.alive&&!!l.penalty,h.penaltyRing.visible&&h.penaltyRing.scale.setScalar(1+Math.sin(n*12)*.16),!l.alive){h.fall=Math.min(1,h.fall+t*5.8),h.body.rotation.x=h.fall*(Math.PI/2),h.body.position.y=.24*h.fall,h.gun.visible=!1,h.knife.visible=!1,h.shadow.scale.setScalar(1.35);continue}h.fall=0;let d=h.spd>2.75;if(h.body.rotation.x=d?.16:0,h.shadow.scale.setScalar(1),d&&(h.dustCd-=t,h.dustCd<=0&&(h.dustCd=.16,this.spawnParticles(h.x,.08,h.z,2,14870768,.85,!0))),h.spd>.12){h.phase+=t*(5.2+h.spd*2.1);let f=Math.sin(h.phase)*Math.min(.75,h.spd*.27);h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.85,h.body.position.y=Math.abs(Math.sin(h.phase))*.068,h.body.rotation.z=Math.sin(h.phase)*.045,h.headGroup.rotation.y*=.85,h.headGroup.rotation.x*=.85}else h.leftLeg.rotation.x*=.82,h.rightLeg.rotation.x*=.82,h.body.rotation.z*=.82,h.body.position.y=Math.sin(n*2.4+h.idleSeed)*.016,l.action===3?(h.headGroup.rotation.x=Math.sin(n*5.5+h.idleSeed)*.14,h.headGroup.rotation.y=Math.sin(n*1.8+h.idleSeed)*.25,h.leftArm.rotation.x=-.65+Math.sin(n*4.5+h.idleSeed)*.22):(h.leftArm.rotation.x*=.82,h.headGroup.rotation.x*=.85,h.headGroup.rotation.y=Math.sin(n*.85+h.idleSeed)*.34);h.gun.visible=l.weapon===1,h.knife.visible=l.weapon===2,l.weapon===1?h.rightArm.rotation.x=-1.52-h.recoil:l.weapon===2?(h.rightArm.rotation.x=-1.85,h.body.rotation.y=.28):l.action===1?(h.rightArm.rotation.x=-1.05,h.body.rotation.y=0):l.action===3&&h.spd<=.12?(h.rightArm.rotation.x=-.7+Math.cos(n*4.5+h.idleSeed)*.22,h.body.rotation.y=0):h.spd>.12?(h.rightArm.rotation.x=Math.sin(h.phase)*Math.min(.62,h.spd*.24),h.body.rotation.y=0):(h.rightArm.rotation.x*=.82,h.body.rotation.y*=.82),h.recoil=Math.max(0,h.recoil-t*6)}for(let[l,h]of this.rigs.entries())c.has(l)||(this.actorGroup.remove(h.root),this.rigs.delete(l))}updateCamera(e,t,n){let i=this.shakeMag>.002?(Math.random()-.5)*this.shakeMag:0,r=this.shakeMag>.002?(Math.random()-.5)*this.shakeMag:0;if(this.shakeMag=Math.max(0,this.shakeMag-n*1.4),e.isTV||!e.localPose||!e.snap.self?.alive){let _=Math.max(.7,this.camera.aspect),M=48*Math.PI/180;Math.abs(this.camera.fov-48)>.2&&(this.camera.fov=48,this.camera.updateProjectionMatrix());let C=t.halfD*2+2,R=t.halfW*2+2,D=Math.max(C/(2*Math.tan(M/2)),R/(2*Math.tan(M/2)*_))*1.04,U=.42,P=e.now*22e-5,O=new F(Math.sin(P)*.9,D*Math.cos(U),D*Math.sin(U)+1.2),B=new F(0,.2,.3),Z=performance.now();if(e.isTV&&e.autoDirector&&this.directorFocus&&Z<this.directorFocus.until&&this.directorFocus){let q=this.directorFocus.x,H=this.directorFocus.z;O=new F(q*.85,Math.min(D*.46,13.5),H*.85+8),B=new F(q,.8,H),this.tvSpotCone&&(this.tvSpotCone.visible=!0,this.tvSpotCone.position.set(q,5.5,H),this.tvSpotCone.material.color.setHex(this.directorFocus.color))}else this.tvSpotCone&&(this.tvSpotCone.visible=!1);if(!this.tvCamInit)this.tvCamPos.copy(O),this.tvCamLook.copy(B),this.tvCamInit=!0;else{let q=1-Math.exp(-n*4.5);this.tvCamPos.lerp(O,q),this.tvCamLook.lerp(B,q)}this.camera.position.set(this.tvCamPos.x+i,this.tvCamPos.y+r,this.tvCamPos.z),this.camera.lookAt(this.tvCamLook);return}let a=!!e.snap.self?.weaponDrawn,o=a?51:e.sprinting?65:58;Math.abs(this.camera.fov-o)>.05&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,n*9),this.camera.updateProjectionMatrix());let{x:c,z:l,yaw:h,pitch:u}=e.localPose;if(!e.thirdPerson){let _=1.48+(e.localPose.spd>.2?Math.sin(e.now*.015)*.035:0);this.camera.position.set(c+i*.4,_+r*.4,l),this.camera.lookAt(c+Math.sin(h)*Math.cos(u)*6,_+Math.sin(u)*6,l+Math.cos(h)*Math.cos(u)*6);return}let d=1.56,f=a?2.65:3.25,m=-Math.sin(h),y=-Math.cos(h),p=Math.cos(h),x=-Math.sin(h),v=a?.42:.34,w=f;for(let _=.5;_<=f;_+=.22){let M=c+m*_+p*v,C=l+y*_+x*v;if(Math.abs(M)>t.halfW-.3||Math.abs(C)>t.halfD-.3||!$n(t.boxes,c,l,M,C,!0,.22)){w=Math.max(.65,_-.28);break}}let g=wt(d+.85-u*1.9,.7,3.35),T=c+m*w+p*v*(w/f),E=l+y*w+x*v*(w/f);this.camera.position.set(T+i*.5,g+r*.5,E),this.camera.lookAt(c+Math.sin(h)*7+p*.2,wt(1.38+Math.sin(u)*5.2,.2,3.4),l+Math.cos(h)*7+x*.2)}project(e,t,n){let i=this.canvas.clientWidth,r=this.canvas.clientHeight;this.tmpVec.set(e,t,n);let a=this.camera.position.distanceTo(this.tmpVec);this.tmpVec.project(this.camera);let o=this.tmpVec.z>=-1&&this.tmpVec.z<=1;return{x:(this.tmpVec.x*.5+.5)*i,y:(-this.tmpVec.y*.5+.5)*r,visible:o,dist:a}}drawMinimap(e,t,n,i){if(!e.localPose)return;let r=this.hud,a=n<640?116:152,o=Math.round(a*(t.halfD/t.halfW)),c=14,l=n<640?60:66,h=g=>c+(g+t.halfW)/(t.halfW*2)*a,u=g=>l+(g+t.halfD)/(t.halfD*2)*o;r.save(),r.beginPath(),r.roundRect?r.roundRect(c-4,l-4,a+8,o+8,12):r.rect(c-4,l-4,a+8,o+8),r.fillStyle="rgba(9, 14, 28, 0.78)",r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.24)",r.lineWidth=1.5,r.stroke();for(let g of t.zones)r.fillStyle="rgba(148, 163, 184, 0.14)",r.fillRect(h(g.x-g.w),u(g.z-g.d),g.w*2/(t.halfW*2)*a,g.d*2/(t.halfD*2)*o);for(let g of t.boxes){if(g.kind!=="wall"&&g.kind!=="glass")continue;r.fillStyle=g.kind==="glass"?"rgba(125, 211, 252, 0.65)":"rgba(226, 232, 240, 0.72)";let T=h(g.x-g.w),E=u(g.z-g.d),_=Math.max(1.5,g.w*2/(t.halfW*2)*a),M=Math.max(1.5,g.d*2/(t.halfD*2)*o);r.fillRect(T,E,_,M)}let d=new Set(e.snap.takenLoot??[]),f=e.snap.hotLootId??-1;for(let g of t.loot){if(d.has(g.id))continue;let T=h(g.x),E=u(g.z);if(g.id===f){let _=3.2+Math.sin(e.now*.01)*1.2;r.beginPath(),r.arc(T,E,_,0,Math.PI*2),r.fillStyle="#fde047",r.fill()}else r.fillStyle=g.points===3?"rgba(251, 191, 36, 0.85)":"rgba(74, 222, 128, 0.62)",r.fillRect(T-1.3,E-1.3,2.6,2.6)}for(let g of e.snap.events??[]){if(g.type!=="shoot"&&g.type!=="kill"&&g.type!=="npc_kill"&&g.type!=="whistle")continue;let T=e.now-g.at;if(T<0||T>2200)continue;let E=T/2200;r.beginPath(),r.arc(h(g.x),u(g.z),3+E*14,0,Math.PI*2),r.strokeStyle=g.type==="whistle"?`rgba(250, 204, 21, ${1-E})`:`rgba(255, 77, 109, ${1-E})`,r.lineWidth=1.6,r.stroke()}let m=h(e.localPose.x),y=u(e.localPose.z),p=e.localPose.yaw;r.beginPath(),r.moveTo(m,y);let x=14,v=Math.atan2(Math.cos(p-.45),Math.sin(p-.45)),w=Math.atan2(Math.cos(p+.45),Math.sin(p+.45));r.lineTo(m+Math.sin(p-.48)*x,y+Math.cos(p-.48)*x),r.lineTo(m+Math.sin(p+.48)*x,y+Math.cos(p+.48)*x),r.closePath(),r.fillStyle="rgba(56, 189, 248, 0.28)",r.fill(),r.beginPath(),r.arc(m,y,3.6,0,Math.PI*2),r.fillStyle="#38bdf8",r.fill(),r.strokeStyle="#ffffff",r.lineWidth=1.4,r.stroke(),r.restore()}drawNamePill(e,t,n,i,r,a){let o=this.hud,c=r?`\u{1F916} ${n}`:n;o.font='800 12.5px "PingFang HK", system-ui, sans-serif';let h=o.measureText(c).width+18,u=23,d=e-h/2,f=t-u-7;if(o.beginPath(),o.moveTo(e-4.5,f+u),o.lineTo(e+4.5,f+u),o.lineTo(e,f+u+5.5),o.closePath(),o.fillStyle=i,o.fill(),o.beginPath(),o.roundRect?o.roundRect(d,f,h,u,11.5):o.rect(d,f,h,u),o.fillStyle="rgba(10, 15, 29, 0.88)",o.fill(),o.lineWidth=2.2,o.strokeStyle=i,o.stroke(),o.beginPath(),o.arc(d+9.5,f+u/2,3.4,0,Math.PI*2),o.fillStyle=i,o.fill(),o.textAlign="left",o.textBaseline="middle",o.fillStyle="#ffffff",o.fillText(c,d+17,f+u/2+.5),a){o.font='900 10.5px "PingFang HK", system-ui, sans-serif';let m=o.measureText(a.text).width+12,y=19,p=e-m/2,x=f-y-3;o.beginPath(),o.roundRect?o.roundRect(p,x,m,y,9.5):o.rect(p,x,m,y),o.fillStyle=a.bg,o.fill(),o.textAlign="center",o.textBaseline="middle",o.fillStyle=a.fg,o.fillText(a.text,e,x+y/2+.5)}}drawOverlay(e,t){let n=this.hud,i=this.canvas.clientWidth,r=this.canvas.clientHeight;n.clearRect(0,0,i,r);let a=e.snap.actors??[],o=e.snap.events??[],c=performance.now();for(let f=this.floatTexts.length-1;f>=0;f--){let m=this.floatTexts[f],y=c-m.born;if(y>=m.dur){this.floatTexts.splice(f,1);continue}let p=y/m.dur,x=this.project(m.x,m.y+p*.9,m.z);x.visible&&(n.save(),n.globalAlpha=1-p*p,n.font='900 16px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=4,n.strokeStyle="rgba(10, 14, 26, 0.85)",n.strokeText(m.text,x.x,x.y),n.fillStyle=m.color,n.fillText(m.text,x.x,x.y),n.restore())}if(e.isTV||!e.snap.self?.alive){n.font='800 11.5px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle";for(let p of t.zones){let x=this.project(p.x,.12,p.z);x.visible&&(n.fillStyle="rgba(255,255,255,0.5)",n.strokeStyle="rgba(10,14,26,0.6)",n.lineWidth=3,n.strokeText(p.name,x.x,x.y),n.fillText(p.name,x.x,x.y))}let f=e.snap.hotLootId??-1;if(f>=0&&t.loot[f]&&!(e.snap.takenLoot??[]).includes(f)){let p=t.loot[f],x=this.project(p.x,p.y+1.25,p.z);if(x.visible){n.font='900 11.5px "PingFang HK", system-ui, sans-serif';let v=`\u{1F525} \u7126\u9EDE\u5927\u734E +${p.points+1}`,w=n.measureText(v).width+14;n.beginPath(),n.roundRect?n.roundRect(x.x-w/2,x.y-11,w,21,10.5):n.rect(x.x-w/2,x.y-11,w,21),n.fillStyle="rgba(180, 83, 9, 0.92)",n.fill(),n.strokeStyle="#fde047",n.lineWidth=1.6,n.stroke(),n.fillStyle="#fef08a",n.fillText(v,x.x,x.y-.5)}}for(let p of o){let x=e.now-p.at;if(x<0||x>1600)continue;let v=x/1600,w=this.project(p.x,.9,p.z);if(!w.visible)continue;let g=p.type==="steal"?`rgba(74, 222, 128, ${1-v})`:p.type==="whistle"?`rgba(250, 204, 21, ${1-v})`:p.type==="elim"||p.type==="kill"?`rgba(255, 70, 100, ${1-v})`:`rgba(255, 160, 80, ${1-v})`;n.strokeStyle=g,n.lineWidth=2.8,n.beginPath(),n.arc(w.x,w.y,12+v*48,0,Math.PI*2),n.stroke()}let m=new Set(e.snap.dangerIds??[]),y=Math.max(0,Math.ceil((e.snap.nextElimAt-e.snap.now)/1e3));if(e.isTV&&e.showTVNames)for(let p of a){if(!p.name)continue;let x=this.rigs.get(p.i),v=x?x.x:p.x,w=x?x.z:p.z,g=this.project(v,p.alive?2.02:.72,w);if(g.visible)if(p.alive){let T;p.penalty?T={text:"\u274C \u8AA4\u6BBA\u7981\u6B66!",bg:"#dc2626",fg:"#ffffff"}:p.weapon===1?T={text:"\u{1F52B} \u62D4\u69CD!",bg:"#ea580c",fg:"#fff7ed"}:p.weapon===2?T={text:"\u{1F52A} \u51FA\u5200!",bg:"#e11d48",fg:"#ffffff"}:p.action===2?T={text:"\u{1F3B5} \u53E3\u54E8!",bg:"#ca8a04",fg:"#fef9c3"}:e.showTVDanger&&p.pid&&m.has(p.pid)&&y<=25&&(T={text:"\u26A0\uFE0F \u588A\u5E95\u5371\u96AA",bg:"rgba(185, 28, 28, 0.92)",fg:"#fecaca"}),this.drawNamePill(g.x,g.y,p.name,p.color||"#ffffff",!!p.bot,T)}else e.now-p.deathAt<7e3&&(n.font='800 12px "PingFang HK", system-ui, sans-serif',n.textAlign="center",n.fillStyle="rgba(255, 120, 140, 0.92)",n.fillText(`\u{1F480} ${p.name}`,g.x,g.y))}return}if(this.drawMinimap(e,t,i,r),e.nearLootId>=0){let f=t.loot[e.nearLootId];if(f){let m=e.nearLootId===e.snap.hotLootId,y=f.points+(m?1:0),p=this.project(f.x,f.y+.56,f.z);if(p.visible){n.font='800 13px "PingFang HK", system-ui, sans-serif';let x=m?`\u{1F525} ${f.label} (+${y} \u7126\u9EDE)`:`${f.label} (+${y})`,v=n.measureText(x).width;n.beginPath(),n.roundRect?n.roundRect(p.x-v/2-12,p.y-15,v+24,27,13.5):n.rect(p.x-v/2-12,p.y-15,v+24,27),n.fillStyle=m?"rgba(120, 53, 15, 0.92)":"rgba(10, 32, 22, 0.9)",n.fill(),n.lineWidth=2.2,n.strokeStyle=m||f.points===3?"#fde047":"#4ade80",n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=m||f.points===3?"#fef08a":"#86efac",n.fillText(x,p.x,p.y-1.5)}}}for(let f of a){if(!f.alive||f.i===e.snap.mySlot)continue;let m=this.rigs.get(f.i),y=m?m.x:f.x,p=m?m.z:f.z,x=e.localPose?sn(e.localPose.x,e.localPose.z,y,p):0;if(f.penalty&&x<18){let v=this.project(y,2.15,p);if(v.visible){n.font='900 13px "PingFang HK", system-ui, sans-serif';let w="\u26A0\uFE0F \u8AA4\u6BBA\u66DD\u5149!",g=n.measureText(w).width+14;n.beginPath(),n.roundRect?n.roundRect(v.x-g/2,v.y-12,g,24,12):n.rect(v.x-g/2,v.y-12,g,24),n.fillStyle="rgba(220, 38, 38, 0.94)",n.fill(),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",n.fillText(w,v.x,v.y)}}else if(f.action===2&&x<=Me.WHISTLE_SOUND_RANGE){let v=this.project(y,2.05,p);v.visible&&(n.font="900 22px system-ui",n.textAlign="center",n.fillStyle="#fde047",n.fillText("\u266A",v.x,v.y))}}let l=i/2,h=r/2,u=!!e.snap.self?.weaponDrawn,d=u?e.aimTargetSlot>=0:e.stabTargetSlot>=0;if(u||d){let f=d?"#ff4d6d":"#fde047";n.strokeStyle=f,n.lineWidth=2.5,n.beginPath(),n.arc(l,h,u?14:10,0,Math.PI*2),n.stroke(),u&&(n.beginPath(),n.moveTo(l-21,h),n.lineTo(l-8,h),n.moveTo(l+8,h),n.lineTo(l+21,h),n.moveTo(l,h-21),n.lineTo(l,h-8),n.moveTo(l,h+8),n.lineTo(l,h+21),n.stroke())}else n.fillStyle="rgba(255,255,255,0.72)",n.beginPath(),n.arc(l,h,2.8,0,Math.PI*2),n.fill();if(c<this.hitmarkerUntil){let f=(this.hitmarkerUntil-c)/420;n.save(),n.globalAlpha=f,n.strokeStyle=this.hitmarkerKind==="kill"?"#ff4d6d":"#f59e0b",n.lineWidth=3.2;let m=13;n.beginPath(),n.moveTo(l-m,h-m),n.lineTo(l-4,h-4),n.moveTo(l+m,h-m),n.lineTo(l+4,h-4),n.moveTo(l-m,h+m),n.lineTo(l-4,h+4),n.moveTo(l+m,h+m),n.lineTo(l+4,h+4),n.stroke(),n.restore()}}animateWorld(e,t){this.fireLight&&(this.fireLight.intensity=2.8+Math.sin(e*14)*.45+Math.cos(e*23)*.25);for(let n=0;n<this.flames.length;n++){let i=this.flames[n];i.scale.y=.8+Math.sin(e*16+n*2.1)*.3,i.scale.x=.88+Math.cos(e*13+n)*.14}if(this.treeLights.length>0){this.treeLights[0].rotation.y=e*1.4;for(let n=1;n<this.treeLights.length;n++)this.treeLights[n].scale.setScalar(.85+Math.sin(e*5+n*1.3)*.28)}for(let n=0;n<this.blinkLeds.length;n++)this.blinkLeds[n].visible=Math.sin(e*6+n*2.4)>-.35;if(this.snowPoints){let n=this.snowPoints.geometry.getAttribute("position");for(let i=0;i<n.count;i++){let r=n.getY(i)-t*.95,a=n.getX(i)+Math.sin(e+i)*t*.22;r<.1&&(r=8),n.setXY(i,a,r)}n.needsUpdate=!0}}renderPreview(e,t,n){this.loadMap(e,!0);let i=t*.001;this.animateWorld(i,n);let r=i*.14,a=Math.max(e.halfW,e.halfD)*1.25;this.camera.fov=46,this.camera.updateProjectionMatrix(),this.camera.position.set(Math.sin(r)*a,a*.72,Math.cos(r)*a),this.camera.lookAt(0,.8,0),this.renderer.render(this.scene,this.camera)}render(e,t,n){this.loadMap(t,e.isTV),this.ingestEvents(e.snap.events,e.isTV),this.updateParticles(n);let i=new Set(e.snap.takenLoot??[]),r=e.snap.hotLootId??-1,a=e.now*.001,o=!1;for(let[c,l]of this.lootMeshes.entries()){let h=i.has(c);if(l.group.visible=!h,!h){let u=c===e.nearLootId,d=c===r;l.group.position.y=d?l.baseY+Math.sin(a*3.2)*.06:l.baseY,l.group.rotation.y=d?a*1.6:l.baseRotY,l.ring.scale.setScalar(d?1.55+Math.sin(a*6)*.16:u?1.42+Math.sin(a*7)*.12:.85);let f=l.ring.material;f.color.setHex(d||l.points===3?16638023:4906624),f.opacity=d||u?.95:.28,d&&this.hotBeam&&(this.hotBeam.visible=!0,this.hotBeam.position.set(l.group.position.x,l.baseY-.12,l.group.position.z),this.hotBeam.rotation.y=a*1.4,o=!0)}}!o&&this.hotBeam&&(this.hotBeam.visible=!1),this.animateWorld(a,n),this.syncActors(e.snap.actors??[],n,a,e.snap.mySlot,e.isTV,e.thirdPerson,e.localPose),this.updateCamera(e,t,n),this.renderer.render(this.scene,this.camera),this.drawOverlay(e,t)}dispose(){this.resizeObs.disconnect(),this.renderer.dispose()}};var jt=document.getElementById("app"),bn=s=>s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wi="",_t=null,ee=null,Ei=!1,_r=!0,Es=!0,yr=!0,vr=!0,br="christmas",Si=localStorage.getItem("an_color")||Mt[0],Wi=localStorage.getItem("an_nick")||"",pc=null,wr=0,Tr=0,gc=-1,xc="",Bu="info",ku=0,_c="",yc=0,qn=null,Mr=null,Sr=0,mc=0,Qt=null,Er=0,Ye={x:0,z:0,yaw:0,pitch:-.06,spd:0,initialized:!1},Nu=0,vc=0,No=0,Uu=null;function tn(s,e=2400){let t=document.getElementById("toast");t||(t=document.createElement("div"),t.id="toast",document.body.appendChild(t)),t.textContent=s,t.classList.add("on"),pc&&clearTimeout(pc),pc=setTimeout(()=>t?.classList.remove("on"),e)}function Mi(s,e="info",t=2600){xc=s,Bu=e,ku=performance.now()+t}function Fu(s,e=520){_c=s,yc=performance.now()+e}async function zu(){try{"wakeLock"in navigator&&!Uu&&(Uu=await navigator.wakeLock.request("screen"))}catch{}}function Hu(){Sr&&cancelAnimationFrame(Sr),Sr=0,Mr?.dispose(),Mr=null}function ws(){if(Hu(),Er&&cancelAnimationFrame(Er),Er=0,qe.stopBgm(),Qt?.destroy(),Qt=null,qn?.dispose(),qn=null,Ye.initialized=!1,document.pointerLockElement)try{document.exitPointerLock()}catch{}}function Ar(){!Ei&&ee&&!ee.host&&_t?.send({type:"leave"}),ws(),_t?.close(),_t=null,ee=null,Ei=!1,wr=0,Tr=0,history.replaceState(null,"","/"),Oo()}function Cg(s){let e=window.PartyQR;if(!e)return"";try{let t=new e(-1,0);t.addData(s),t.make();let n=t.getModuleCount(),i=4,r=n+i*2,a="";for(let o=0;o<n;o++)for(let c=0;c<n;c++)t.isDark(o,c)&&(a+=`M${c+i},${o+i}h1v1h-1z`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${r}" shape-rendering="crispEdges" role="img" aria-label="\u6383\u78BC\u52A0\u5165\u623F\u9593 QR Code"><rect width="${r}" height="${r}" fill="#ffffff"/><path d="${a}" fill="#090d18"/></svg>`}catch{return""}}function Ig(s,e,t,n){let i=oi(s,e);for(let r of i.zones)if(Math.abs(t-r.x)<=r.w&&Math.abs(n-r.z)<=r.d)return r.name;return s==="christmas"?"\u8056\u8A95\u6A39\u5927\u5EF3":s==="office"?"\u958B\u653E\u5DE5\u4F5C\u5340":"\u6CB9\u7AD9\u524D\u5EAD"}function Oo(){ws(),wi="home",jt.innerHTML=`
    <div class="shell home">
      <canvas id="home-gl"></canvas>
      <canvas id="home-fx"></canvas>
      <div class="home-scrim" aria-hidden="true"></div>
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
        ${["christmas","office","gas"].map(t=>`
          <button class="map-chip ${br===t?"active":""}" data-map="${t}">
            <strong>${t==="christmas"?"\u{1F384}":t==="office"?"\u{1F3E2}":"\u26FD"} ${fn[t].name}</strong>
            <span>${fn[t].subtitle}</span>
          </button>`).join("")}
      </div>
    </div>
  `;let s=document.getElementById("home-gl"),e=document.getElementById("home-fx");if(s&&e)try{Mr=new xr(s,e),mc=performance.now();let t=n=>{if(wi!=="home"||!Mr)return;Sr=requestAnimationFrame(t);let i=wt((n-mc)/1e3,.001,.06);mc=n,Mr.renderPreview(oi(br,"full"),n,i)};Sr=requestAnimationFrame(t)}catch{}jt.querySelectorAll(".map-chip").forEach(t=>{t.onclick=()=>{qe.unlock(),br=t.dataset.map,jt.querySelectorAll(".map-chip").forEach(n=>n.classList.toggle("active",n===t))}}),document.getElementById("btn-host").onclick=()=>{qe.unlock(),Lg()},document.getElementById("btn-join").onclick=()=>{qe.unlock(),Gu("")},document.getElementById("btn-solo").onclick=()=>{qe.unlock(),Ou("player")},document.getElementById("btn-tvdemo").onclick=()=>{qe.unlock(),Ou("host")},document.getElementById("btn-rules").onclick=()=>Pg()}function Pg(){let s=document.createElement("dialog");s.className="modal",s.innerHTML=`
    <h2>\u{1F4D6} Act Normal: Steal or Die \u73A9\u6CD5</h2>
    <ul class="rules-list">
      <li><b>\u5168\u54E1\u540C\u6B3E\u8CD3\u5BA2\u5916\u8868</b>\uFF1A\u771F\u4EBA\u540C NPC \u5171\u7528\u540C\u4E00\u5957\u9020\u578B\uFF0C\u9760\u884C\u8DEF\u7BC0\u594F\u3001\u505C\u9813\u540C\u5077\u5622\u7834\u7DBB\u8A8D\u4EBA\uFF01</li>
      <li><b>\u6BCF 60 \u79D2\u6DD8\u6C70\u6700\u4F4E\u5206</b>\uFF1A\u5206\u6578\u5B8C\u5168\u96B1\u85CF\uFF01\u5468\u570D\u5077\u7DA0\u8272\u767C\u5149\u7269\u54C1\uFF08+1/+2/+3\u5206\uFF09\uFF0C\u6436<b>\u{1F525} \u7126\u9EDE\u5927\u734E\u5149\u67F1</b>\u984D\u5916 +1 \u5206\uFF01\u592A\u8010\u5514\u5077\u6703\u5439\u53E3\u54E8\u9732\u9921\u3002</li>
      <li><b>\u6697\u85CF\u624B\u69CD \uFF0B \u8FD1\u8EAB\u6697\u6BBA</b>\uFF1A\u8D77\u624B 2 \u767C\u5B50\u5F48\uFF08\u6BCF\u5077 6 \u5206\u88DC 1 \u767C\uFF09\uFF0B\u8FD1\u8EAB\u5315\u9996\u3002<b>\u26A0\uFE0F \u8AA4\u6BBA\u7121\u8F9C NPC \u6703\u5373\u6263 2 \u5206\u3001\u7981\u6B66\u6E1B\u901F\u517C\u5168\u5834\u7D05\u8272\u66DD\u5149 5 \u79D2\uFF01</b></li>
      <li><b>\u6D41\u66A2\u591A\u9EDE\u89F8\u63A7</b>\uFF1A\u5DE6\u624B\u96A8\u610F\u6383\u63A7\u6D6E\u52D5\u6416\u687F\uFF08\u5167\u5708\uFF1DNPC \u6B65\u901F\uFF09\uFF0C\u53F3\u624B\u540C\u6642\u8F49\u8996\u89D2\u3001\u5077\u5622\u3001\u958B\u69CD\u3001\u6536\u69CD\u6216\u9EDE\u4E00\u4E0B\u958B\u95DC\u5954\u8DD1\uFF01</li>
      <li><b>\u96FB\u8996\u81EA\u52D5\u5C0E\u64AD</b>\uFF1A\u96FB\u8996\u4E0A\u5E1D\u8996\u89D2\u982D\u9802\u986F\u793A\u5F69\u8272\u540D\u724C\uFF0B\u5BE6\u6642\u52D5\u4F5C\u6A19\u7C64\uFF0C\u767C\u751F\u6697\u6BBA\uFF0F\u6DD8\u6C70\u81EA\u52D5\u62C9\u8FD1\u93E1\u982D\u6253\u805A\u5149\u71C8\uFF01</li>
    </ul>
    <button class="btn primary" id="close-rules">\u660E\u767D\uFF01\u5373\u523B\u958B\u73A9</button>
  `,document.body.appendChild(s),s.showModal(),s.querySelector("#close-rules").addEventListener("click",()=>{s.close(),s.remove()}),s.addEventListener("click",e=>{e.target===s&&(s.close(),s.remove())})}function Gu(s){ws(),wi="join",jt.innerHTML=`
    <div class="shell center">
      <form class="card join-card" id="join-form">
        <div class="card-head">
          <button type="button" class="icon-btn" id="back-home">\u2190</button>
          <h2>\u{1F4F1} \u52A0\u5165\u623F\u9593</h2>
        </div>

        <label class="field">
          <span>4 \u4F4D\u623F\u865F</span>
          <input id="inp-code" required maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="\u4F8B\u5982 K7MP" value="${bn(s)}" />
        </label>

        <label class="field">
          <span>\u4F60\u5605\u66B1\u7A31\uFF08\u6703\u986F\u793A\u55BA\u96FB\u8996\u982D\u9802\uFF09</span>
          <input id="inp-nick" required maxlength="10" autocomplete="off" placeholder="\u8F38\u5165\u540D\u5B57" value="${bn(Wi)}" />
        </label>

        <div class="field">
          <span>\u63C0\u4F60\u5605\u540D\u724C\u984F\u8272</span>
          <div class="color-row">
            ${Mt.map(t=>`<button type="button" class="swatch ${t===Si?"active":""}" data-color="${t}" style="background:${t}"></button>`).join("")}
          </div>
        </div>

        <button type="submit" class="btn primary big">\u{1F680} \u7ACB\u5373\u5165\u5834</button>
      </form>
    </div>
  `,document.getElementById("back-home").onclick=()=>Oo(),jt.querySelectorAll(".swatch").forEach(t=>{t.onclick=()=>{Si=t.dataset.color,jt.querySelectorAll(".swatch").forEach(n=>n.classList.remove("active")),t.classList.add("active")}});let e=document.getElementById("join-form");e.onsubmit=t=>{t.preventDefault(),qe.unlock();let n=document.getElementById("inp-code").value.trim().toUpperCase(),i=document.getElementById("inp-nick").value.trim();if(n.length<4){tn("\u8ACB\u8F38\u5165 4 \u4F4D\u623F\u865F");return}if(!i){tn("\u8ACB\u8F38\u5165\u66B1\u7A31");return}Wi=i;try{localStorage.setItem("an_nick",i),localStorage.setItem("an_color",Si)}catch{}Uo(n,{role:"player",name:i,color:Si,token:localStorage.getItem(`an_tok_${n}`)||void 0})}}async function Lg(){tn("\u5EFA\u7ACB\u623F\u9593\u4E2D\u2026");try{let s=await fetch("/api/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({mapId:br})}),e=await s.json();if(!s.ok||!e.code||!e.hostToken){tn(e.error||"\u958B\u623F\u5931\u6557\uFF0C\u8ACB\u518D\u8A66");return}try{sessionStorage.setItem(`an_host_${e.code}`,e.hostToken)}catch{}Uo(e.code,{role:"host",token:e.hostToken})}catch{tn("\u9023\u7DDA\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u7D61")}}function Uo(s,e){_t?.close(),Ei=!1,wr=0,Tr=0,zu(),_t=new Dr(s,e,{onWelcome:t=>{try{t.role==="host"?sessionStorage.setItem(`an_host_${t.code}`,t.token):(localStorage.setItem(`an_tok_${t.code}`,t.token),history.replaceState(null,"",`/?room=${t.code}`))}catch{}},onState:t=>Vu(t),onError:t=>{tn(t,3200),ee||Oo()},onStatus:t=>{let n=document.getElementById("conn-dot");n&&n.classList.toggle("off",!t)}})}function Ou(s){_t?.close(),Ei=!0,wr=0,Tr=0,zu(),_t=new Nr({mapId:br,role:s,playerName:Wi||"\u4F60",botCount:s==="host"?5:4},e=>Vu(e))}function Vu(s){let e=ee?.phase;if(ee=s,!ee.host&&ee.self?.feedback&&ee.self.feedback.id!==Tr){Tr=ee.self.feedback.id;let t=ee.self.feedback;t.kind==="bad"?(qe.penalty(),Mi(t.text,"bad",3400),Fu("bad",650),qn?.triggerShake(.35),qn?.triggerHitmarker("bad")):(Mi(t.text,"ok",2800),Fu("good",480),qn?.triggerHitmarker("kill"))}if(ee.events)for(let t of ee.events)t.id<=wr||(wr=t.id,Dg(t,ee));ee.phase==="lobby"?(e&&e!=="lobby"&&ws(),Ng(ee)):ee.phase==="countdown"||ee.phase==="play"?(wi!=="arena"&&Ug(ee),Fg(ee)):ee.phase==="result"&&(e!=="result"&&(qe.stopBgm(),qe.victory(),ws()),Og(ee))}function Dg(s,e){let t=e.mySlot!==void 0?e.actors?.[e.mySlot]:void 0,n=!e.host&&t?sn(t.x,t.z,s.x,s.z):0,i=e.host?.9:wt(1-n/15,.14,1);s.type==="steal"?((e.host||n<=Me.STEAL_SOUND_RANGE)&&qe.steal(s.points||1,i,!!s.hot),e.host&&(s.hot||(s.points??0)>=3)&&Mi(s.hot?`\u{1F525} ${s.actorName} \u6436\u8D70\u7126\u9EDE\u5927\u734E\u300C${s.itemLabel}\u300D(+${s.points})\uFF01`:`\u{1F48E} ${s.actorName} \u5077\u8D70 ${s.itemLabel} (+${s.points})\uFF01`,"hot",2600)):s.type==="whistle"?(e.host||n<=Me.WHISTLE_SOUND_RANGE)&&qe.whistle(i):s.type==="shoot"?(qe.gunshot(i),!e.host&&n<6&&qn?.triggerShake(.14)):s.type==="stab"?(e.host||n<=6.5)&&qe.stab(i):s.type==="kill"?(s.weapon==="stab"?(e.host||n<=8)&&qe.stab(i):qe.gunshot(i),qe.kill(),e.host?Mi(s.weapon==="stab"?`\u{1F52A} ${s.actorName} \u8FD1\u8EAB\u6697\u6BBA\u5497 ${s.targetName}\uFF01`:`\u{1F480} ${s.actorName} \u4E00\u69CD\u6DD8\u6C70\u5497 ${s.targetName}\uFF01`,"kill",3200):Mi(`\u{1F480} ${s.targetName||"\u6709\u4EBA"} \u88AB\u6DD8\u6C70\u51FA\u5C40\uFF01`,"kill",2600)):s.type==="npc_kill"?(s.weapon==="stab"?(e.host||n<=7)&&qe.stab(i):qe.gunshot(i),e.host&&(qe.penalty(),Mi(`\u{1F605} ${s.actorName} \u6BBA\u932F\u7121\u8F9C NPC\uFF01${s.points?`\u6263 ${s.points} \u5206 \xB7 `:""}\u7981\u6B66 5 \u79D2`,"bad",2800))):s.type==="elim"?(qe.elim(),Mi(`\u23F0 60 \u79D2\u6DD8\u6C70\uFF01${s.targetName} \u5206\u6578\u6700\u4F4E\u51FA\u5C40\uFF01`,"kill",3800)):s.type==="tie"&&(qe.tick(!0),Mi("\u2696\uFE0F 60 \u79D2\u7D50\u7B97\u540C\u5206\uFF01\u5168\u54E1\u9A5A\u96AA\u7559\u4F4E\uFF01","info",2800))}function Ng(s){Hu(),wi="lobby";let e=`${location.origin}/?room=${s.code}`;if(s.host){let n=s.players.length+s.botFill>=Me.MIN_PLAYERS;jt.innerHTML=`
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
            <div class="qr-box">${Cg(e)}</div>
            <div class="room-code-big">${s.code}</div>
            <p class="url-hint">${bn(e)}</p>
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
                    <strong>${bn(i.name)}</strong>
                    ${i.connected?"":'<span class="away">\u65B7\u7DDA</span>'}
                    <button class="kick-btn" data-kick="${i.id}" title="\u8E22\u8D70">\u2715</button>
                  </div>`).join("")}
            </div>

            <div class="cfg-section">
              <div class="cfg-label">\u63C0\u5834\u5730</div>
              <div class="seg-row">
                ${["christmas","office","gas"].map(i=>`<button class="seg ${s.mapId===i?"active":""}" data-map="${i}">${i==="christmas"?"\u{1F384}":i==="office"?"\u{1F3E2}":"\u26FD"} ${fn[i].name}</button>`).join("")}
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
    `,document.getElementById("btn-exit").onclick=()=>Ar(),document.getElementById("btn-full").onclick=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},document.getElementById("btn-copy").onclick=()=>{navigator.clipboard?.writeText(e).then(()=>tn("\u5DF2\u8907\u88FD\u9023\u7D50\uFF01")).catch(()=>tn(e))},document.getElementById("btn-start").onclick=()=>{qe.unlock(),_t?.send({type:"start"})},jt.querySelectorAll("[data-map]").forEach(i=>{i.onclick=()=>_t?.send({type:"config",mapId:i.dataset.map})}),jt.querySelectorAll("[data-cap]").forEach(i=>{i.onclick=()=>_t?.send({type:"config",cap:Number(i.dataset.cap)})}),jt.querySelectorAll("[data-bot]").forEach(i=>{i.onclick=()=>_t?.send({type:"config",botFill:Number(i.dataset.bot)})}),jt.querySelectorAll("[data-kick]").forEach(i=>{i.onclick=()=>_t?.send({type:"kick",playerId:i.dataset.kick})});return}let t=s.players.find(n=>n.id===s.me);jt.innerHTML=`
    <div class="shell center">
      <div class="card phone-lobby">
        <div class="room-pill">\u623F\u9593 ${s.code} \xB7 ${fn[s.mapId].name}</div>
        <h2>\u5DF2\u52A0\u5165\u623F\u9593\uFF01</h2>
        <p class="wait-hint">\u671B\u5BE6\u96FB\u8996\u756B\u9762\uFF0C\u7B49\u4E3B\u6301\u958B\u6CE2\u2026</p>

        <div class="my-badge" style="border-color:${t?.color||Si}">
          <span class="p-dot" style="background:${t?.color||Si}"></span>
          <strong>${bn(t?.name||Wi)}</strong>
        </div>

        <div class="color-row compact">
          ${Mt.map(n=>`<button type="button" class="swatch ${n===t?.color?"active":""}" data-pcolor="${n}" style="background:${n}"></button>`).join("")}
        </div>

        <div class="mini-roster">
          ${s.players.map(n=>`<span class="mini-tag" style="border-color:${n.color}">${bn(n.name)}</span>`).join("")}
        </div>

        <button class="btn ghost small" id="btn-leave-p">\u96E2\u958B\u623F\u9593</button>
      </div>
    </div>
  `,document.getElementById("btn-leave-p").onclick=()=>Ar(),jt.querySelectorAll("[data-pcolor]").forEach(n=>{n.onclick=()=>{let i=n.dataset.pcolor;Si=i;try{localStorage.setItem("an_color",i)}catch{}_t?.send({type:"profile",name:t?.name||Wi,color:i})}})}function Gi(s,e){s&&s.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),qe.unlock(),e()})}function Ug(s){ws(),wi="arena",gc=-1,No=0;let e=s.host;jt.innerHTML=`
    <div class="arena-wrap ${e?"tv-mode":"phone-mode"}" id="arena-wrap">
      <canvas id="gl-canvas"></canvas>
      <canvas id="fx-canvas"></canvas>
      <div class="vignette" id="hud-vignette"></div>

      <div class="hud-top">
        <div class="hud-left">
          ${e?`<div class="pill strong">\u{1F4FA} ${fn[s.mapId].name}</div>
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
          ${e?`<button class="pill btn-pill" id="btn-names">\u{1F3F7}\uFE0F \u540D\u724C ${_r?"\u958B":"\u95DC"}</button>
                 <button class="pill btn-pill" id="btn-dir">\u{1F3A5} \u5C0E\u64AD ${yr?"\u958B":"\u95DC"}</button>
                 <button class="pill btn-pill" id="btn-danger">\u26A0\uFE0F \u6230\u6CC1 ${Es?"\u958B":"\u95DC"}</button>`:`<div class="pill alive-mini" id="hud-alive-p">\u{1F464} ${s.aliveCount}</div>
                 <button class="pill btn-pill" id="btn-cam">${vr?"3P":"1P"}</button>`}
          <button class="pill btn-pill" id="btn-bgm" title="\u80CC\u666F\u97F3\u6A02">${qe.bgmMuted?"\u{1F507}\u{1F3B5}":"\u{1F3B5}"}</button>
          <button class="pill btn-pill" id="btn-mute" title="\u97F3\u6548">${qe.muted?"\u{1F507}":"\u{1F50A}"}</button>
          <button class="pill btn-pill" id="btn-quit">\u2715</button>
        </div>
      </div>

      <div class="banner-box" id="hud-banner"></div>
      <div class="countdown-overlay" id="hud-countdown"></div>
      <div class="whistle-warn" id="hud-whistle"></div>

      ${e?`<div class="tv-feed" id="tv-feed"></div>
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
                 <div class="act-sub-row">
                   <button class="act-btn emote" id="act-emote">\u{1F3AD}<small>\u626E\u5622</small></button>
                   <button class="act-btn holster" id="act-holster" hidden>\u2B07\uFE0F<small>\u6536\u69CD</small></button>
                 </div>
                 <button class="act-btn sprint" id="act-sprint">\u{1F3C3}<small id="sprint-lbl">\u5954\u8DD1</small></button>
                 <button class="act-btn stab" id="act-stab">\u{1F52A}<small id="stab-lbl">\u523A\u6BBA</small></button>
                 <button class="act-btn gun" id="act-gun">\u{1F52B}<small id="gun-lbl">\u62D4\u69CD</small></button>
                 <button class="act-btn steal" id="act-steal">\u{1F48E}<small id="steal-lbl">\u5077\u53D6</small></button>
               </div>
             </div>`}
    </div>
  `;let t=document.getElementById("gl-canvas"),n=document.getElementById("fx-canvas");if(qn=new xr(t,n),qe.startBgm(s.mapId,e),document.getElementById("btn-bgm").onclick=()=>{qe.unlock();let i=qe.toggleBgm();document.getElementById("btn-bgm").textContent=i?"\u{1F507}\u{1F3B5}":"\u{1F3B5}"},document.getElementById("btn-mute").onclick=()=>{qe.unlock();let i=qe.toggleMute();document.getElementById("btn-mute").textContent=i?"\u{1F507}":"\u{1F50A}"},document.getElementById("btn-quit").onclick=()=>{Ei?Ar():s.host?_t?.send({type:"lobby"}):Ar()},e)document.getElementById("btn-names").onclick=()=>{_r=!_r,document.getElementById("btn-names").textContent=`\u{1F3F7}\uFE0F \u540D\u724C ${_r?"\u958B":"\u95DC"}`},document.getElementById("btn-dir").onclick=()=>{yr=!yr,document.getElementById("btn-dir").textContent=`\u{1F3A5} \u5C0E\u64AD ${yr?"\u958B":"\u95DC"}`},document.getElementById("btn-danger").onclick=()=>{Es=!Es,document.getElementById("btn-danger").textContent=`\u26A0\uFE0F \u6230\u6CC1 ${Es?"\u958B":"\u95DC"}`};else{let i=()=>{vr=!vr;let m=document.getElementById("btn-cam");m&&(m.textContent=vr?"3P":"1P")};Gi(document.getElementById("btn-cam"),i);let r=()=>{if(!ee||ee.phase!=="play"||!ee.self?.alive)return;let m=oi(ee.mapId,ee.mapSize),y=As(m,Ye.x,Ye.z,Ye.yaw,new Set(ee.takenLoot??[]));y>=0?_t?.send({type:"steal",lootId:y}):tn("\u884C\u8FD1\u767C\u5149\u7269\u54C1\u5148\u5077\u5230\uFF01",1100)},a=()=>{if(!ee||ee.phase!=="play"||!ee.self?.alive)return;if(ee.self.penaltyIn>0){tn(`\u8AA4\u6BBA\u61F2\u7F70\u4E2D\uFF01\u7981\u6B66\u5269\u9918 ${Math.ceil(ee.self.penaltyIn/1e3)} \u79D2`,1200);return}if(ee.self.stabReadyIn>0)return;let m=Fo(ee,Me.STAB_RANGE,Me.STAB_CONE_RAD);_t?.send({type:"stab",yaw:Ye.yaw,targetSlot:m>=0?m:void 0})},o=()=>{if(!ee||ee.phase!=="play"||!ee.self?.alive)return;if(ee.self.penaltyIn>0){tn(`\u8AA4\u6BBA\u61F2\u7F70\u4E2D\uFF01\u7981\u6B66\u5269\u9918 ${Math.ceil(ee.self.penaltyIn/1e3)} \u79D2`,1200);return}if(ee.self.ammo<=0){tn("\u5187\u5B50\u5F48\uFF01\u5077\u6EFF 6 \u5206\u81EA\u52D5\u88DC 1 \u767C\uFF0C\u6216\u7528\u8FD1\u8EAB\u523A\u6BBA",1500);return}if(!ee.self.weaponDrawn){qe.draw(),_t?.send({type:"draw",drawn:!0});return}if(ee.self.shootReadyIn>0)return;let m=Fo(ee,Me.SHOOT_RANGE,.22);qn?.triggerShake(.2),_t?.send({type:"shoot",yaw:Ye.yaw,targetSlot:m>=0?m:void 0})},c=()=>{!ee||ee.phase!=="play"||!ee.self?.alive||ee.self.weaponDrawn&&(qe.holster(),_t?.send({type:"draw",drawn:!1}))},l=()=>{!ee||ee.phase!=="play"||!ee.self?.alive||(_t?.send({type:"emote"}),tn("\u{1F3AD} \u88DD\u4F5C\u81EA\u7136\u804A\u5929\uFF0F\u53C3\u89C0\u4E2D\u2026",1300))},h=()=>{if(!ee||ee.phase!=="play"||!ee.self?.alive||ee.self.penaltyIn>0)return;let m=!ee.self.weaponDrawn;m&&ee.self.ammo<=0||(m?qe.draw():qe.holster(),_t?.send({type:"draw",drawn:m}))},u=document.getElementById("arena-wrap"),d=document.getElementById("stick-ring"),f=document.getElementById("stick-knob");Qt=new Pr(u,d,f,{onSteal:r,onStab:a,onGunPrimary:o,onGunToggle:h,onCamToggle:i,onEmote:l}),Gi(document.getElementById("act-steal"),r),Gi(document.getElementById("act-stab"),a),Gi(document.getElementById("act-gun"),o),Gi(document.getElementById("act-holster"),c),Gi(document.getElementById("act-emote"),l),Gi(document.getElementById("act-sprint"),()=>{if(Qt){if(ee?.self&&ee.self.penaltyIn>0){Qt.sprintToggle=!1,tn("\u8AA4\u6BBA\u66B4\u9732\u671F\u9593\u5514\u53EF\u4EE5\u5954\u8DD1\uFF01",1100);return}Qt.sprintToggle=!Qt.sprintToggle}})}vc=performance.now(),Er=requestAnimationFrame(Wu)}function Fo(s,e,t){let n=oi(s.mapId,s.mapSize),i=-1,r=e;for(let a of s.actors??[]){if(!a.alive||a.i===s.mySlot)continue;let o=sn(Ye.x,Ye.z,a.x,a.z);if(o>r)continue;let c=Math.atan2(a.x-Ye.x,a.z-Ye.z),l=Math.max(t,Math.atan2(.45,Math.max(.5,o)));Math.abs(Dt(c-Ye.yaw))<=l&&$n(n.boxes,Ye.x,Ye.z,a.x,a.z,!0)&&(i=a.i,r=o)}return i}function Wu(s){if(wi!=="arena"||!ee||!qn)return;Er=requestAnimationFrame(Wu);let e=wt((s-vc)/1e3,.001,.06);vc=s;let t=oi(ee.mapId,ee.mapSize),n=!1;if(!ee.host&&ee.mySlot!==void 0){let l=ee.actors?.find(h=>h.i===ee.mySlot);if(l&&!Ye.initialized)Ye.x=l.x,Ye.z=l.z,Ye.yaw=l.yaw,Ye.pitch=-.08,Ye.initialized=!0;else if(l&&ee.self?.alive&&ee.phase==="play"&&Qt){let h=Qt.sample(e);Qt.applyLook(Ye,h);let u=ee.self.penaltyIn>0;(u||ee.self.stamina<=2)&&Qt.sprintToggle&&(Qt.sprintToggle=!1);let d=!u&&h.sprint&&ee.self.stamina>2,f=u?Me.PLAYER_WALK_SPEED*.78:Me.PLAYER_WALK_SPEED,m=d?Me.PLAYER_SPRINT_SPEED:f,y=Math.hypot(h.moveX,h.moveZ),p=y>.04?m*wt(y,0,1):0;n=d&&p>f+.2;let x=Math.sin(Ye.yaw),v=Math.cos(Ye.yaw),w=h.moveZ*x-h.moveX*v,g=h.moveZ*v+h.moveX*x,T=Math.hypot(w,g);T>.04&&p>.05?(Ir(t.boxes,t.halfW,t.halfD,Ye,w/T*p*e,g/T*p*e),Ye.spd=p,No+=p*e,No>=(n?1.15:1.35)&&(No=0,qe.footstep(n))):Ye.spd=0,sn(Ye.x,Ye.z,l.x,l.z)>2.2&&(Ye.x=l.x,Ye.z=l.z);let _=document.getElementById("hud-zone");_&&(_.textContent=`\u{1F4CD} ${Ig(ee.mapId,ee.mapSize,Ye.x,Ye.z)}`),s-Nu>=48&&(Nu=s,_t?.send({type:"move",x:+Ye.x.toFixed(3),z:+Ye.z.toFixed(3),yaw:+Ye.yaw.toFixed(4),spd:+Ye.spd.toFixed(2),sprint:d}))}}let i=!ee.host&&ee.self?.alive&&ee.phase==="play"?As(t,Ye.x,Ye.z,Ye.yaw,new Set(ee.takenLoot??[])):-1,r=!ee.host&&ee.self?.alive&&ee.self.weaponDrawn?Fo(ee,Me.SHOOT_RANGE,.22):-1,a=!ee.host&&ee.self?.alive&&ee.self.stabReadyIn<=0&&ee.self.penaltyIn<=0?Fo(ee,Me.STAB_RANGE,Me.STAB_CONE_RAD):-1;if(!ee.host&&ee.self?.alive){let l=Math.ceil((ee.self.penaltyIn||0)/1e3),h=document.getElementById("act-steal"),u=document.getElementById("steal-lbl");if(h&&u){let w=i>=0&&i===ee.hotLootId;h.classList.toggle("ready",i>=0),h.classList.toggle("hot",w);let g=i>=0?t.loot[i].points+(w?1:0):0;u.textContent=i>=0?`${w?"\u{1F525}":""}+${g} \u5077!`:"\u5077\u53D6"}let d=document.getElementById("act-stab"),f=document.getElementById("stab-lbl");if(d&&f){let w=Math.ceil((ee.self.stabReadyIn||0)/1e3);d.classList.toggle("ready",l<=0&&w<=0&&a>=0),d.classList.toggle("cooling",l>0||w>0),f.textContent=l>0?`\u7981\u6B66${l}s`:w>0?`${w}s`:"\u523A\u6BBA"}let m=document.getElementById("act-gun"),y=document.getElementById("gun-lbl");m&&y&&(m.classList.toggle("armed",l<=0&&ee.self.weaponDrawn),m.classList.toggle("ready",l<=0&&ee.self.weaponDrawn&&r>=0),m.classList.toggle("cooling",l>0||ee.self.ammo<=0),y.textContent=l>0?`\u7981\u6B66${l}s`:ee.self.ammo<=0?"\u5187\u5F48":ee.self.weaponDrawn?"\u958B\u69CD!":"\u62D4\u69CD");let p=document.getElementById("act-holster");p&&(p.hidden=!ee.self.weaponDrawn);let x=document.getElementById("act-sprint"),v=document.getElementById("sprint-lbl");x&&v&&Qt&&(x.classList.toggle("active",Qt.sprintToggle&&l<=0),x.classList.toggle("cooling",l>0),v.textContent=l>0?"\u6E1B\u901F":Qt.sprintToggle?"\u8DD1\u7DCA":"\u5954\u8DD1")}let o=document.getElementById("hud-vignette");if(o){let l=Math.max(0,Math.ceil((ee.nextElimAt-ee.now)/1e3)),h=ee.phase==="play"&&l<=10,u=!ee.host&&!!ee.self?.alive&&ee.self.penaltyIn>0,d=!ee.host&&!!ee.self?.alive&&ee.phase==="play"&&ee.self.whistleIn<=6e3,f=performance.now(),m=_c==="bad"&&f<yc,y=_c==="good"&&f<yc;o.classList.toggle("urgent",h&&!u&&!m),o.classList.toggle("penalty",u||m),o.classList.toggle("whistle",d&&!u&&!m),o.classList.toggle("good",y&&!u)}let c=document.getElementById("hud-banner");if(c){let l=performance.now()<ku&&xc;c.textContent=l?xc:"",c.className=`banner-box ${l?"on":""} kind-${Bu}`}qn.render({snap:ee,isTV:ee.host,showTVNames:_r,showTVDanger:Es,autoDirector:yr,thirdPerson:vr,sprinting:n,localPose:ee.host?void 0:Ye,nearLootId:i,aimTargetSlot:r,stabTargetSlot:a,now:ee.now},t,e)}function Fg(s){let e=document.getElementById("hud-countdown");if(e)if(s.phase==="countdown"){let m=Math.max(1,Math.ceil((s.countdownEnd-s.now)/1e3));e.innerHTML=`<div class="cd-num">${m}</div><div class="cd-sub">${s.host?"\u{1F4FA} \u81EA\u52D5\u5C0E\u64AD\u5C31\u7DD2 \xB7 \u982D\u9802\u5F69\u8272\u540D\u724C\u5DF2\u958B\u555F":"\u{1F3AD} \u626E\u597D\u8CD3\u5BA2 \xB7 \u6436\u{1F525}\u7126\u9EDE\u5927\u734E \xB7 \u5514\u597D\u6BBA\u932F\u7121\u8F9C NPC\uFF01"}</div>`,e.classList.add("on")}else e.classList.remove("on");let t=Math.max(0,Math.ceil((s.nextElimAt-s.now)/1e3)),n=document.getElementById("clock-num"),i=document.getElementById("hud-clock"),r=s.phase==="play"&&t<=12;if(qe.setBgmUrgent(r),n&&i&&(n.textContent=s.phase==="countdown"?"60s":`${t}s`,i.classList.toggle("urgent",s.phase==="play"&&t<=10),s.phase==="play"&&t!==gc&&t<=5&&t>0&&(gc=t,qe.tick(!0))),s.host){let m=document.getElementById("hud-alive");m&&(m.textContent=`\u5B58\u6D3B ${s.aliveCount} / ${s.players.length}`);let y=new Set(s.dangerIds??[]),p=Es&&s.phase==="play"&&t<=25,x=document.getElementById("tv-roster");x&&(x.innerHTML=s.players.map(w=>{let g=w.alive&&p&&y.has(w.id);return`<span class="tv-chip ${w.alive?"":"dead"} ${g?"danger":""}" style="border-color:${w.color}"><i style="background:${w.color}"></i>${bn(w.name)}${g?" \u26A0\uFE0F":""}</span>`}).join(""));let v=document.getElementById("tv-feed");if(v&&s.events){let w=s.events.slice(-5).reverse().map(g=>{let T=g.type==="steal"?`${g.hot?"\u{1F525}":"\u{1F48E}"} ${g.actorName} \u5077\u5497 ${g.itemLabel} (+${g.points})`:g.type==="kill"?`${g.weapon==="stab"?"\u{1F52A}":"\u{1F480}"} ${g.actorName} \u6DD8\u6C70\u5497 ${g.targetName}\uFF01`:g.type==="npc_kill"?`\u274C ${g.actorName} \u6BBA\u932F\u7121\u8F9C NPC${g.points?` (-${g.points}\u5206)`:""}`:g.type==="whistle"?`\u{1F3B5} ${g.actorName} \u592A\u8010\u5514\u5077\u5FCD\u5514\u4F4F\u5439\u53E3\u54E8`:g.type==="elim"?`\u23F0 60\u79D2\u6DD8\u6C70\uFF1A${g.targetName} \u6700\u4F4E\u5206\u51FA\u5C40\uFF01`:g.type==="tie"?"\u2696\uFE0F \u76E4\u9EDE\u540C\u5206\uFF0C\u5168\u54E1\u9A5A\u96AA\u7559\u4F4E\uFF01":`\u{1F52B} ${g.actorName} \u958B\u5497\u4E00\u69CD`;return`<div class="feed-row type-${g.type}">${bn(T)}</div>`}).join("");v.innerHTML=w||'<div class="feed-row muted">\u{1F440} \u7559\u610F\u908A\u500B\u884C\u8DEF\u6700\u53EF\u7591\u3001\u908A\u500B\u53BB\u6436\u{1F525}\u7126\u9EDE\u5927\u734E\u2026</div>'}return}let a=s.self;if(!a)return;let o=document.getElementById("hud-score");o&&(o.textContent=`\u{1F4B0} ${a.score} \u5206`);let c=document.getElementById("hud-ammo");if(c){let m=Me.AMMO_REFILL_SCORE-a.score%Me.AMMO_REFILL_SCORE,y=`${"\u25CF".repeat(a.ammo)}${"\u25CB".repeat(Math.max(0,a.maxAmmo-a.ammo))}`;c.textContent=a.ammo<a.maxAmmo?`\u{1F52B} ${y} (+${m}\u5206\u88DC\u5F48)`:`\u{1F52B} ${y}`}let l=document.getElementById("hud-alive-p");l&&(l.textContent=`\u{1F464} ${s.aliveCount}`);let h=document.getElementById("stamina-fill");h&&(h.style.width=`${a.stamina}%`);let u=document.getElementById("hud-whistle");if(u){let m=Math.ceil(a.whistleIn/1e3),y=Math.ceil(a.penaltyIn/1e3);s.phase==="play"&&a.alive&&y>0?(u.textContent=`\u{1F6A8} \u8AA4\u6BBA NPC \u66DD\u5149\u4E2D\uFF01\u7981\u6B66\u6E1B\u901F ${y} \u79D2`,u.className="whistle-warn on bad"):s.phase==="play"&&a.alive&&m<=6?(u.textContent=`\u{1F3B5} ${m} \u79D2\u5F8C\u5439\u53E3\u54E8\u9732\u9921\uFF01\u5FEB\u53BB\u5077\u5622`,u.className="whistle-warn on"):(u.textContent="",u.className="whistle-warn")}let d=document.getElementById("phone-controls"),f=document.getElementById("spectate-bar");d&&f&&(d.hidden=!a.alive,f.hidden=a.alive,a.alive||(f.textContent=`\u{1F47B} \u4F60\u5DF2\u51FA\u5C40\uFF08${a.reason}${a.killedBy?" \xB7 "+a.killedBy:""}\uFF09\u2014 \u4E0A\u5E1D\u8996\u89D2\u89C0\u6230\u4E2D`))}function Og(s){wi="result";let e=[...s.players].sort((i,r)=>Number(r.alive)-Number(i.alive)||(r.score||0)-(i.score||0));jt.innerHTML=`
    <div class="shell center">
      <div class="card result-card">
        <div class="winner-banner">
          <div class="crown">\u{1F3C6}</div>
          <h1>${bn(s.winner?.name||e[0]?.name||"\u5E73\u5C40")} \u52DD\u51FA\uFF01</h1>
          <div class="win-title">${bn(s.winner?.title||"\u6700\u5F8C\u751F\u9084\u8005")} \xB7 \u5077\u53D6 ${s.winner?.score??0} \u5206 \xB7 \u64CA\u6BBA ${s.winner?.kills??0} \u4EBA</div>
        </div>

        <table class="score-table">
          <thead>
            <tr><th>\u73A9\u5BB6</th><th>\u5077\u53D6\u5206</th><th>\u64CA\u6BBA</th><th>\u8AA4\u6BBANPC</th><th>\u72C0\u614B</th></tr>
          </thead>
          <tbody>
            ${e.map(i=>`
              <tr class="${i.id===s.me?"is-me":""}">
                <td><span class="p-dot" style="background:${i.color}"></span><b>${bn(i.name)}</b></td>
                <td><b>${i.score??0}</b></td>
                <td>${i.kills??0}</td>
                <td>${i.npcKills??0}</td>
                <td><span class="tag-pill ${i.alive?"win":"out"}">${i.alive?"\u751F\u9084\u52DD\u51FA":bn(i.reason||"\u51FA\u5C40")}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>

        <div class="result-actions">
          ${s.host||Ei?`<button class="btn primary big" id="btn-again">\u{1F525} \u518D\u73A9\u4E00\u5C40</button>
                 <button class="btn ghost" id="btn-back-lobby">${Ei?"\u8FD4\u56DE\u4E3B\u9801":"\u8FD4\u56DE\u5927\u5802\u63DB\u5730\u5716"}</button>`:'<p class="wait-hint">\u7B49\u4E3B\u6301\u958B\u4E0B\u4E00\u5C40\u2026</p>'}
        </div>
      </div>
    </div>
  `;let t=document.getElementById("btn-again");t&&(t.onclick=()=>{qe.unlock(),_t?.send({type:"start"})});let n=document.getElementById("btn-back-lobby");n&&(n.onclick=()=>{Ei?Ar():_t?.send({type:"lobby"})})}var Bg=new URLSearchParams(location.search),Vi=Bg.get("room")?.trim().toUpperCase();if(Vi&&/^[A-Z0-9]{4,5}$/.test(Vi)){let s=sessionStorage.getItem(`an_host_${Vi}`),e=localStorage.getItem(`an_tok_${Vi}`);s?Uo(Vi,{role:"host",token:s}):e&&Wi?Uo(Vi,{role:"player",token:e,name:Wi,color:Si}):Gu(Vi)}else Oo();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
