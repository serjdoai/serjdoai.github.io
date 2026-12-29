(function(){
const base=document.currentScript.dataset.base,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,lang=document.documentElement.lang,TT=window.TX||{},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
U=lang==='uk';T={...TXT[lang]};D={lang};eN=[];eU=[];const LONG=T.lines,SHORT=U?['Буду за 20 хвилин, вибач']:['20 minutes away, sorry'];
const vid=document.createElement('video');Object.assign(vid,{muted:true,loop:true,playsInline:true,preload:'auto',src:base+'video/orb.mp4'});vid.setAttribute('playsinline','');const still=new Image();still.src=base+'img/orb-480.webp';
orbSrc=()=>vid.readyState>=2&&!vid.paused?vid:still.complete&&still.naturalWidth?still:null;if(!calm){const go=()=>vid.play().catch(()=>{});go();addEventListener('pointerdown',go,{once:true})}
const get=(k,u)=>new Promise(r=>{const i=new Image();i.onload=()=>{A[k]=i;r()};i.onerror=r;i.src=base+'img/'+u});
const now=()=>performance.now()/1000,P={x:.4,y:.45};addEventListener('pointermove',e=>{P.x=e.clientX/innerWidth;P.y=e.clientY/innerHeight});
const lk=(k=.3)=>[(P.x-.5)*k,(P.y-.5)*k],wh=()=>{g.fillStyle=C.milk;g.fillRect(0,0,960,600)};
const oOn=(M,u,v,d,t,o)=>{const p=M(u,v);ball(p[0],p[1],d,t,{sh:0,...o})};
const cardOn=(M,u,v,k,main,hd,o,t)=>{const p=M(u,v),d=o.d||o.px*2.7;return card(p[0],p[1],k,main,hd,{...o,d})};
/* демо: екран намальованого ноутбука після кожної фрази */
const S={a:'',at:-9,prev:'',st:'',sa:0,short:false,play:0},O={x:0,y:0,d:0},say=a=>{const b=$(`[data-act="${a}"]`);return b?(b.dataset.t||b.textContent):''};let last=0;
const NOTE=['Querido vecino:','nada de trompeta','después de las diez.','Un abrazo,','el cuarto piso'];
const letter=(t,q)=>{g.fillStyle=C.rose;g.fillRect(0,0,960,600);db(110,34,740,600,14,'#fff',{w:9});NOTE.forEach((l,i)=>{const k=io2(seg(q,1.3+i*.5,1.75+i*.5)),y=130+i*92;if(k>0)dl([[150,y+10],[150+(tw(l,54,600)+12)*k,y+8]],26,{c:'#FFD3E2',s:i,j:4});tx(l,156,y+4,54,600,C.ink)});dl([[640,500],[700,470],[730,520],[660,530],[640,500]],7,{c:C.pink,s:2})};
const screens={'':(t,q)=>desk(t),off:(t,q)=>desk(t),
 mail:(t,q)=>{wh();SD.mail(t,Math.max(0,q-1.1))},music:(t,q)=>{wh();SD.music(t,Math.max(0,q-.8),{})},letter,
 chat:(t,q)=>{T.lines=S.short?SHORT:LONG;SD.chat(now(),S.short||S.sa?9:q-1.1,{yes:S.st==='yes'?S.sa:null});T.lines=LONG},
 sleep:(t,q)=>{const k=seg(q,1,1.8);desk(t);g.save();g.globalAlpha=k;g.fillStyle=C.dusk;g.fillRect(0,0,960,600);dl(EL(760,150,70),9,{f:C.rose,c:C.milk,s:3});dl(EL(728,128,66),2,{f:C.dusk,c:C.dusk,s:3,j:0});for(let i=0;i<7;i++)star(80+i*130,90+(i*37%5)*62,14,{c:C.lilac,w:5});g.restore()}};
const LM=(u,v)=>[140+u,46+v],loop=(t,L,a,b)=>{const q=t%L;return q>L-.5?1-io2(seg(q,L-.5,L-.05)):io2(seg(q,a,b))};
const art={
 d_cat(t){screenOn('d_cat',()=>desk(t));oOn(hom('d_cat'),540,300,190,t,{lv:.2,look:lk()})},
 d_kitchen(t){const k=loop(t,7,1.4,2.4);screenOn('d_kitchen',()=>{wh();SD.recipe(t,.35+.7*k)});oOn(hom('d_kitchen'),840,200+260*k,100,t,{})},
 d_plank(t){const q=(t+1)%6;screenOn('d_plank',()=>{wh();SD.tune(t,Math.max(0,q-1.5))});oOn(hom('d_plank'),780,190,110,t,{rot:-3*q})},
 d_horn(t){const q=t%6,i=Math.min(3,Math.floor(q/1.4)),k=io2(clamp(q/1.4-i));screenOn('d_horn',()=>{wh();for(let j=0;j<4;j++)dl([[130,110+j*120],[[820,700,790,430][j],112+j*120]],16,{c:j<i||j===i&&k>.5?C.iris:'#A9A2C6',s:j})});oOn(hom('d_horn'),mix(140,[820,700,790,430][i],k),110+i*120,110,t,{rot:k*8})},
 d_shoes(t){const q=t%6,k=q<1?0:q>5.4?1-seg(q,5.4,5.7):spring(q-1,.5,14);screenOn('d_shoes',()=>{wh();if(k>.02){g.save();g.translate(480,300);g.scale(k,k);db(-400,-110,800,220,70,C.iris,{w:12});tx(U?'Надіслати?':'Send it?',70,40,120,740,'#fff','center');g.restore()}});oOn(hom('d_shoes'),k>.3?190:480,300,k>.3?96:120,t,{lv:.3})},
 d_sink(t){screenOn('d_sink',()=>{wh();SD.music(t,3,{})});oOn(hom('d_sink'),800,170,84,t,{lv:.3})},
 d_bed(t){screenOn('d_bed',()=>SD.sleep(t,t%7<6?0:2.4+(t%7-6)));oOn(hom('d_bed'),720,420,78,t,{lid:.55})},
 d_muffs(t){screenOn('d_muffs',()=>{g.fillStyle=C.dusk;g.fillRect(0,0,960,600);for(let i=0;i<3;i++)dl(EL(480,300,200+i*62+8*Math.sin(t*3-i)),12,{c:[C.rose,C.lilac,C.iris][i],s:i})});oOn(hom('d_muffs'),480,300,180,t,{lv:.3+.1*Math.sin(t*3),look:lk(.16)})},
 d_fix(t){const q=t%6;screenOn('d_fix',()=>{wh();SD.fix(t,q)});const k=seg(q,1.5,2.7);oOn(hom('d_fix'),mix(90,870,io2(k)),300,120,t,{lid:q<1?.42*(1-seg(q,.6,.9)):0})},
 d_give(t){const q=t%7.5;screenOn('d_give',()=>SD.inst(t,q));oOn(hom('d_give'),170,430,110,t,{lv:.3})},
 lapd(t){const n=now(),q=n-S.at,a=S.a,M=LM,dt=Math.min(.1,n-last);last=n;const heard=S.at>0&&q<1.15;lapD(140,46,960,t,()=>heard&&a!=='sleep'?screens[S.prev](t,99):screens[a](t,q));
  let u=480,v=300,d=250,o={look:lk(.24),lv:.15},c=null;
  if(heard||q<1.4){const k=q<1.15?spring(q,.55,14):1-seg(q,1.15,1.4),ph=say(S.play||a!=='off'?a:'music'),px=ph.length>26?42:62;if(S.at>0&&ph)c=cardOn(M,480,470,Math.max(.001,k),ph,null,{px,d:px*2.6},t)}
  if(!c||q>1.15){if(a==='mail'){u=830;v=480;d=130}else if(a==='music'){u=790;v=230;d=150;if(S.play){const b=Math.abs(Math.sin(t*Math.PI*105.25/60));v-=26*b;o.sx=1+(.5-b)*.05;o.sy=1-(.5-b)*.05}}else if(a==='letter'){const p=NOTE.map((_,j)=>io2(seg(q,1.3+j*.5,1.75+j*.5)));let j=p.findIndex(x=>x<1);if(j<0){u=850;v=470;d=140}else{u=mix(120,860,p[j]);v=118+j*92;d=104}}else if(a==='chat'){u=850;v=540;d=110;const as=S.st===''&&(S.sa?n-S.sa:q-2.7);if(as!==false&&as>0){c=cardOn(M,540,270,spring(as,.55,14),T.send,T.to,{ask:1,px:70,d:190},t);o.lv=.3}else if(S.st==='yes'){u=820;v=500}else if(S.st==='no'){u=480;v=240;d=170;o.lid=.42}}else if(a==='sleep'){u=480;v=360;d=230;o.lid=io2(seg(q,1.15,1.7));o.lv=0}}
  let X,Y;if(c){X=c.x;Y=c.y;d=a==='chat'&&q>1.4?190:(say(a).length>26?42:62)*2.6}else [X,Y]=M(u,v);if(!O.d){O.x=X;O.y=Y;O.d=d}const e=calm?1:1-Math.exp(-dt*(a==='letter'&&q>1.8&&!c?30:11));O.x+=(X-O.x)*e;O.y+=(Y-O.y)*e;O.d+=(d-O.d)*e;ball(O.x,O.y,O.d,t,{sh:0,...o})}
};
/* малюється лише те, що видно */
const L=$$('canvas[data-sc]').map(el=>{const [x,y,w]=el.dataset.r.split(',').map(Number);return {el,n:el.dataset.sc,x,y,w,c:el.getContext('2d'),on:false}});
const io=new IntersectionObserver(es=>es.forEach(e=>{L.find(l=>l.el===e.target).on=e.isIntersecting}),{rootMargin:'60px'});L.forEach(l=>io.observe(l.el));
function one(l,t){const b=l.el.clientWidth;if(!b)return;const dp=Math.min(devicePixelRatio||1,2),w=Math.round(b*dp),h=Math.round(l.el.clientHeight*dp);if(l.el.width!==w||l.el.height!==h){l.el.width=w;l.el.height=h}g=l.c;W=w;H=h;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,w,h);const s=w/l.w;g.setTransform(s,0,0,s,-l.x*s,-l.y*s);g.save();boil(t);art[l.n](t);g.restore()}
let f=0;function frame(){f++;const t=calm?3.2:now();for(const l of L)if(l.on&&(calm||l.n==='lapd'||(f+L.indexOf(l))%2))try{one(l,t)}catch(e){console.error(l.n,e)}arm(calm)}
const run0=()=>{frame();requestAnimationFrame(run0)};
/* одна рука через усю сторінку: росте, поки гортаєш, і доходить до кнопки */
const svg=$('.arm'),NS='http://www.w3.org/2000/svg';let R=null;
function lay(){if(!svg)return;const main=$('#main'),mob=innerWidth<=860,W0=main.clientWidth,H0=main.offsetHeight,b0=main.getBoundingClientRect(),hf=$('.hero .f').getBoundingClientRect(),hh=$('.hero').getBoundingClientRect(),w=mob?26:Math.max(34,Math.min(58,W0*.032)),L0=hf.left-b0.left,T0=hf.top-b0.top,tx=L0+hf.width*(mob?1.10:1.09),ty=T0+hf.height*(mob?.24:.25),hB=hh.bottom-b0.top;
 const p=mob?[[W0+90,ty-70],[W0+20,ty-34],[tx+44,ty-4],[tx,ty],[tx-14,ty+50],[tx+18,ty+110],[W0*.965,(ty+hB)/2+60]]:[[W0+100,ty+30],[W0*.9,ty-8],[W0*.74,ty+16],[tx+110,ty-6],[tx,ty],[tx-56,ty+70],[tx-34,ty+165],[mix(tx,W0*.52,.62),mix(ty,hB,.76)],[W0*.518,hB+6]],tip=[tx,ty];
 $$('[data-w]',main).forEach(e=>{const r=e.getBoundingClientRect(),l=(mob?e.dataset.m:e.dataset.w).trim();if(l)l.split(' ').forEach(q=>{const [x,y]=q.split(',').map(Number);p.push([r.left-b0.left+x*r.width,r.top-b0.top+y*r.height])})});
 const bt=$('.inst .btn.big').getBoundingClientRect(),by=bt.top-b0.top+bt.height*.56,hs=w/96,bx=bt.right-b0.left+14+300*hs;{const sx=Math.max(bx+w*4,W0+w*.6),sy=by-w*1.5;for(const k of [0,.25,.5,.75,.9,1])p.push([mix(sx,bx,k),mix(sy,by,k)])}
 const q=resam(spline(p,18),9),n=q.length,up=[];let m=0;for(const a of q){m=Math.max(m,a[1]);up.push(m)}
 svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${W0} ${H0}`);const off=k=>q.map((a,i)=>{const b=q[Math.min(n-1,i+1)],z=q[Math.max(0,i-1)],d=Math.hypot(b[0]-z[0],b[1]-z[1])||1;return [a[0]-(b[1]-z[1])/d*k,a[1]+(b[0]-z[0])/d*k]}),o1=off(w*.35),o2=off(-w*.34),lw=Math.max(3,w*.1),seg0=[],N=34;
 const LY=[[q,'#1D1738',w+lw*2],[q,'#F57B91',w],[o1,'#D2577F',w*.24],[o2,'#FFC2CC',w*.09]].map(([pts,c,sw])=>{const G=document.createElementNS(NS,'g');G.setAttribute('stroke',c);G.setAttribute('stroke-width',sw);G.setAttribute('stroke-linejoin','round');svg.append(G);return {G,pts}});
 for(let i=0;i<n-1;i+=N)seg0.push({i0:Math.max(0,i-3),i1:Math.min(n-1,i+N),k:-1,ps:LY.map(l=>{const e=document.createElementNS(NS,'path');l.G.append(e);return {e,pts:l.pts}})});
 const h=document.createElementNS(NS,'g'),c=w*.44,sg=(d,at)=>{const e=document.createElementNS(NS,d);for(const k in at)e.setAttribute(k,at[k]);h.append(e);return e},im=sg('image',{href:base+'img/hand.webp',width:407,height:340});sg('rect',{x:-w*.10,y:-w*.60,width:c,height:w*1.2,rx:w*.13,fill:'#F57B91'});const sd=sg('rect',{x:-w*.10,y:w*.33,width:c,height:w*.25,rx:w*.1,fill:'#D2577F'});sg('rect',{x:-w*.10,y:-w*.60,width:c,height:w*1.2,rx:w*.13,fill:'none',stroke:'#1D1738','stroke-width':lw});
 let mi=0,md=1e9;q.forEach((v,i)=>{const d=Math.hypot(v[0]-tip[0],v[1]-tip[1]);if(d<md){md=d;mi=i}});for(let i=0;i<=mi;i++)up[i]=0;svg.append(h);R={q,n,up,mi,s:seg0,h,hs,w,im,sd,at:R?Math.min(Math.max(R.at,mi),n-1):mi,shown:-1}}
function arm(all){if(!R)return;const y=scrollY+innerHeight*.74-(svg.parentElement.offsetTop||0),end=scrollY+innerHeight>=document.documentElement.scrollHeight-innerHeight*.35;let lo=0,hi=R.n-1;if(!all&&!end){while(lo<hi){const m=(lo+hi+1)>>1;R.up[m]<=y?lo=m:hi=m-1}}else lo=hi;lo=Math.max(lo,R.mi);if(!all&&!end)lo=Math.round(mix(R.mi,lo,clamp((scrollY-20)/(innerHeight*.45))));const d=lo-R.at;R.at=all?lo:Math.abs(d)<.4?lo:R.at+Math.sign(d)*Math.min(Math.abs(d)*.09+.3,Math.abs(d));const a=Math.round(R.at);if(a===R.shown)return;R.shown=a;
 for(const s of R.s){const k=a<=s.i0?0:Math.min(a,s.i1);if(k===s.k)continue;s.k=k;for(const p of s.ps)p.e.setAttribute('d',!k?'':'M'+p.pts.slice(s.i0,k+1).map(v=>v[0].toFixed(1)+' '+v[1].toFixed(1)).join('L'))}
 const z=R.q[Math.max(0,a-4)],e=R.q[a],an=Math.atan2(e[1]-z[1],e[0]-z[0])*180/Math.PI,fl=Math.cos((an)*Math.PI/180)<0;const s1=R.hs;R.h.setAttribute('transform',`translate(${e[0]} ${e[1]}) rotate(${an})`);R.im.setAttribute('transform',`translate(${R.w*.317} 0) scale(${s1} ${fl?-s1:s1}) rotate(-25) translate(-89 -119)`);R.sd.setAttribute('y',R.w*(fl?-.58:.33))}
Promise.all([document.fonts.load('700 40px Fixel','Ввvd'),...L.filter(l=>SC[l.n]&&SC[l.n].q).map(l=>get(l.n+'_m',l.n+'_m.webp'))]).finally(()=>{lay();let tm;new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(lay,120)}).observe($('#main'));calm?setInterval(frame,250):run0()});
/* відео: мініатюри вмикають великий програвач */
const big=$('.main video');if(big)$$('.side [data-v]').forEach(b=>b.addEventListener('click',()=>{$$('.side [data-v]').forEach(x=>x.classList.toggle('on',x===b));big.poster=base+`img/v-${b.dataset.v}-${lang}.webp`;big.src=`${base}video/${b.dataset.v}-${lang}.mp4`;big.play().catch(()=>{});if(innerWidth<=860)big.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})}));
/* повідомлення для Claude */
$$('.cmd').forEach(c=>{const b=$('[data-copy]',c),s=$('.say',c);if(!b)return;b.addEventListener('click',async()=>{const v=b.dataset.copy;try{await navigator.clipboard.writeText(v)}catch{const x=document.createElement('textarea');x.value=v;document.body.append(x);x.select();document.execCommand('copy');x.remove()}s.textContent=TT.copied;clearTimeout(s.t);s.t=setTimeout(()=>s.textContent='',4000)})});
/* фрази */
const ans=$('.ans'),yn=$('.yn');if(ans){let tm,mus;const put=s=>{ans.textContent=s},btns=$$('[data-act]');
 const mb=$('[data-act=music]');mb.dataset.t=$('span',mb).textContent;
 const run=(a,b)=>{clearTimeout(tm);yn.hidden=true;S.prev=S.a==='sleep'?'':S.a;S.at=now();S.st='';S.sa=0;S.short=false;btns.forEach(x=>x.classList.toggle('on',x===b));put('\u00a0');
  if(a==='music'){if(!mus){mus=new Audio(base+'audio/song.mp3');mus.loop=true;mus.volume=.6}if(S.play){a='off';S.play=0;mb.dataset.t=TT.stopm;tm=setTimeout(()=>{mus.pause();put(TT.off);mb.dataset.t=mb.dataset.o;$('span',mb).textContent=mb.dataset.o;mb.classList.remove('on')},1150)}else{mb.dataset.o=mb.dataset.o||$('span',mb).textContent;mb.dataset.t=mb.dataset.o;tm=setTimeout(()=>{S.play=1;mus.play().catch(()=>{});put(TT.music);$('span',mb).textContent=TT.stopm},1150)}}
  else tm=setTimeout(()=>{if(a==='sleep'&&mus&&S.play){mus.pause();S.play=0;$('span',mb).textContent=mb.dataset.o}if(a==='chat'){tm=setTimeout(()=>{put(TT.chat);yn.hidden=false},1500)}else if(a==='letter')tm=setTimeout(()=>put(TT.letter),2600);else put(TT[a])},1200);S.a=a};
 btns.forEach(b=>b.addEventListener('click',()=>run(b.dataset.act,b)));
 yn.addEventListener('click',e=>{const v=e.target.dataset.v;if(!v)return;S.sa=now();if(v==='short'){S.short=!S.short;put(S.short?TT.short:TT.short2);return}S.st=v;put(TT[v]);yn.hidden=true});
 window.V={S}}
})();
