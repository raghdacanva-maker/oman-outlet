/* معاينات القماش ٥٠ لـ ٦٠. كل جزء دالة لوحدها: S.mist(عنصر) وهكذا، وsatin-store.html بيجمعهم.
   للنقل لمتجر حقيقي: غيّر P (الصورة والاسم والسعر واللينك) بس. */
(()=>{
/* k: اسم الصورة، w/h: مقاسها، b: الماركة، g: القسم، url: لينك المنتج */
const P=window.CATALOG.map((d,i)=>({...d,p:199,id:'p'+(i+1),url:'product.html?id='+i}));
const G=P.filter(d=>d.g==='g').map(d=>({...d,t:d.desc}));
const C={w:['نسائي','orange',29,[['i31',-6,56,42],['i32',74,64,34],['i22',-10,34,30]],[4,2,1,11,13]],m:['رجالي','black',3,[['i13',-8,58,42],['i14',72,74,28],['i24',70,54,38]],[0,5,14,9,10]],u:['للجنسين','navy',20,[['i21',-10,56,44],['i32',74,64,32],['i14',-4,78,24]],[6,7,17,38,19]]};
const B=[...new Set(P.map(d=>d.b))].filter(b=>b!=='مجموعات ميني');
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,L=svg('M19 12H5M11 6l-6 6 6 6'),R=svg('M5 12h14M13 6l6 6-6 6'),X=svg('M6 6l12 12M18 6L6 18'),BAG=svg('M5 8h14l1 12H4zM9 8a3 3 0 016 0'),BURGER=svg('M4 7h16M4 12h16M4 17h16'),DOWN=svg('M6 9l6 6 6-6'),FIND=svg('M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5'),PLUS=svg('M12 5v14M5 12h14'),MINUS=svg('M5 12h14');
const q=(e,s)=>e.querySelector(s),qa=(e,s)=>[...e.querySelectorAll(s)],el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const go=(e,k,o)=>e.animate(k,{easing:'cubic-bezier(.3,.1,.3,1)',fill:'backwards',...(typeof o==='number'?{duration:o}:o)});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const run=(ms,fn)=>new Promise(r=>{const t0=performance.now(),f=t=>{const k=clamp((t-t0)/ms,0,1);fn(k);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
/* يشتغل مرة واحدة أول ما الجزء يبان */
const seen=(e,fn,t=.22)=>{const o=new IntersectionObserver(x=>{if(x.some(i=>i.isIntersecting)){o.disconnect();fn()}},{threshold:t});o.observe(e)};
const swipe=(e,fn)=>{let s;e.addEventListener('pointerdown',v=>{s=[v.clientX,v.clientY]});e.addEventListener('pointerup',v=>{if(!s)return;const x=v.clientX-s[0],y=v.clientY-s[1];s=0;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y))fn(x>0?1:-1)});e.addEventListener('pointercancel',()=>{s=0})};

/* قماش حقيقي وطرفه مموّج: t فوق، b تحت، l شمال (بالبكسل)، n عدد الموجات */
const wv=(x,n)=>.5+.35*Math.sin(6.283*x*n)+.15*Math.sin(6.283*x*n*1.63+1.1);
function hem({t=10,b=12,l=0,n=4.5}){const p=[],N=44;for(let i=0;i<=N;i++)p.push(`${(i/N*100).toFixed(1)}% ${(t*wv(i/N,n)).toFixed(1)}px`);for(let i=N;i>=0;i--)p.push(`${(i/N*100).toFixed(1)}% calc(100% - ${(b*wv(i/N+.13,n)).toFixed(1)}px)`);if(l)for(let i=N;i>=0;i--)p.push(`${(l*wv(i/N,n)).toFixed(1)}px ${(i/N*100).toFixed(1)}%`);return`polygon(${p.join(',')})`}
function cloth(host,c,o={}){const cp=hem(o),bg=`url(img/st-c-${c}.webp) ${o.pos||'50% 0'}/${o.size||'max(100%,1100px) auto'}`;host.classList.add('cloth');
  const f=el(`<i class="cl" style="inset:0;background:${bg};clip-path:${cp}"></i>`);if(!o.flat)host.prepend(el(`<i class="cl" style="inset:0;translate:0 8px;background:rgba(70,42,20,.26);clip-path:${cp}"></i>`));
  const last=qa(host,':scope>.cl').pop();last?last.after(f):host.prepend(f);return f}

const pr=(d,lazy=1)=>`<span class="pr real" style="aspect-ratio:${d.w}/${d.h}"><img class="p" src="img/${d.k}.webp" width="${d.w}" height="${d.h}" alt="${d.n}"${lazy?' loading="lazy"':''}></span>`;
let n=0;try{n=+localStorage.omanBag||0}catch(e){}
function add(d,from){n++;try{localStorage.omanBag=n}catch(e){}qa(document,'.bagn').forEach(b=>{b.textContent=num(n);b.hidden=false});const bag=q(document,'.bag'),a=from&&q(from,'.p');
  if(a&&bag){const r=a.getBoundingClientRect(),z=bag.getBoundingClientRect(),c=a.cloneNode();c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:60;pointer-events:none`;document.body.append(c);
    go(c,[{transform:'none'},{transform:`translate(${(z.left+22-r.left-r.width/2)*.5}px,${(z.top-r.top-r.height/2)*.8-40}px) scale(.5) rotate(-14deg)`,offset:.55},{transform:`translate(${z.left+22-r.left-r.width/2}px,${z.top+22-r.top-r.height/2}px) scale(.08)`}],620).onfinish=()=>{c.remove();go(bag,[{scale:1},{scale:1.25},{scale:1}],300)}}
  toast(`${d.n} صار في السلة`)}
const card=d=>{const e=el(`<article class="gc"><i class="gl"></i><a class="shot" href="${d.url}" aria-label="${d.n}">${pr(d)}</a><div class="inf"><h3>${d.n}</h3><p class="sz">${{m:"رجالي",w:"نسائي",u:"للجنسين",g:"مجموعات ميني"}[d.g]} · ${d.size?num(d.size)+" مل":num(d.count||0)+" عطور"}</p><p class="pc"><b>${num(d.p)}</b> ${CUR} <del>${num(599)} ${CUR}</del></p><button class="sb add">حط في السلة</button></div></article>`);q(e,'.sb').onclick=()=>add(d,e);return e};

/* صف كروت يتسحب: بالصباع أو الماوس أو الأسهم */
function row(list){const w=el(`<div><div class="rw" tabindex="0" role="group" aria-label="المنتجات، السحب يمين ويسار"></div><div class="ctl"><button class="fl r" aria-label="السابق">${R}</button><div class="mid"><span class="hd">اسحب يمين ويسار</span><span class="bar"><i></i></span></div><button class="fl l" aria-label="التالي">${L}</button></div></div>`),r=q(w,'.rw'),bar=q(w,'.bar i'),[pv,nx]=qa(w,'.fl');
  w.set=l=>{r.replaceChildren(...l.map(card));r.scrollLeft=0;upd()};
  const upd=()=>{const m=r.scrollWidth-r.clientWidth,k=m>4?clamp(Math.abs(r.scrollLeft)/m,0,1):0;bar.style.transform=`translateX(${-k*233}%)`;q(w,'.ctl').style.visibility=m>4?'':'hidden';pv.disabled=k<.02;nx.disabled=k>.98};
  const by=s=>r.scrollBy({left:s*(r.firstElementChild.offsetWidth+14),behavior:'smooth'});pv.onclick=()=>by(1);nx.onclick=()=>by(-1);
  r.addEventListener('scroll',upd,{passive:true});new ResizeObserver(upd).observe(r);
  let s;r.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('button'))s=[e.clientX,r.scrollLeft]});r.addEventListener('dragstart',e=>e.preventDefault());
  addEventListener('pointermove',e=>{if(!s)return;const d=e.clientX-s[0];if(Math.abs(d)>5)r.classList.add('dr');r.scrollLeft=s[1]-d});addEventListener('pointerup',()=>{if(s){s=0;setTimeout(()=>r.classList.remove('dr'),30)}});
  w.set(list);return w}
const rise=l=>l.forEach((c,i)=>go(c,[{opacity:0,transform:'translateY(46px)'},{opacity:1,transform:'none'}],{duration:560,delay:i*90}));

const S=window.S={P,G,C,B,cloth};
S.top=(e,solo)=>{e.className='s-top';e.innerHTML=`<div>${solo?`<a class="ib" href="index.html" aria-label="الرجوع للرئيسية">${R}</a><div><a class="logo" href="index.html"><img src="brand/logo-horizontal.webp" alt="عُمان أوت ليت للعطور" width="760" height="240"></a></div><span class="sp"></span>`:`<button class="ib mnb" aria-label="القايمة">${BURGER}</button><div><a class="logo" href="index.html"><img src="brand/logo-horizontal.webp" alt="عُمان أوت ليت للعطور" width="760" height="240"></a></div><span class="sp"></span>`}<button class="ib bag" aria-label="السلة">${BAG}<b class="bagn"${n?'':' hidden'}>${num(n)}</b></button></div>`;
  q(e,'div').style.clipPath=hem({t:0,b:13,n:5});q(e,'.bag').onclick=()=>toast(n?`في السلة ${num(n)} (معاينة)`:'السلة بعدها فاضية');const m=q(e,'.mnb');if(m)m.onclick=()=>S.open()};

/* ٥٠: رذاذ ملوّن بيلف ويتجمع لحد ما يبقى إزازة */
S.mist=host=>{const HP=[[14,.85,0.0353],[2,.95,0.1767],[48,.85,0.0336]].map(([i,z,t])=>{const d=P[i];return{d,w:z*d.w/d.h,h:z,top:.155*11/8-t*z}});
  const MC=[[[168,129,63],[205,170,105],[122,90,40]],[[222,190,130],[238,214,170],[178,150,100]],[[150,70,50],[190,110,85],[100,45,32]]];
  const T=[{n:HP[0].d.n,id:'',pp:[['i11',655,630,250],['i12',160,790,240],['i13',650,890,240],['i14',235,940,165]]},{n:HP[1].d.n,id:'',pp:[['i21',655,610,260],['i22',150,785,230],['i23',650,880,230],['i24',235,945,180]]},{n:HP[2].d.n,id:'',pp:[['i31',655,615,260],['i32',150,785,240],['i33',650,880,230],['i34',235,950,170]]}];
  host.className='ms';host.innerHTML=`<div class="ms-st"><div class="rig"></div><canvas class="ms-cv"></canvas></div><button class="pk l"><img alt="" width="120" height="400"></button><button class="pk r"><img alt="" width="120" height="400"></button><h2 class="big1"><b style="visibility:hidden">عطر</b><b style="visibility:hidden">من عُمان</b></h2><div class="ms-nav"><span><button class="fl r" aria-label="العطر السابق">${R}</button><i></i></span><span><button class="fl l" aria-label="العطر التالي">${L}</button><i></i></span></div><div class="cta"><button class="sb">اطلب الحين</button><button class="sb c">شوف المشهد مرة ثانية</button></div>`;
  const rig=q(host,'.rig'),st=q(host,'.ms-st'),cv=q(host,'canvas'),cx=cv.getContext('2d'),N=12000,rnd=()=>Math.random()-.5;
  const im=(s,c='',a='')=>`<img src="img/${s}.webp" alt="${a}" ${c}>`;
  const sets=T.map((t,i)=>{const e=el(`<div style="position:absolute;inset:0;visibility:hidden"><div class="a sh" style="left:${(50-HP[i].w*50-20)}%;top:${(HP[i].top-.02)*72.73}%;width:${HP[i].w*100+16}%">${im(HP[i].d.k+'-s')}</div><div class="sw"><div class="a st">${im('st-strap'+(i+1))}</div><div class="a bt" style="left:${50-HP[i].w*50}%;top:${HP[i].top*72.73}%;width:${HP[i].w*100}%">${im(HP[i].d.k,`width="${HP[i].d.w}" height="${HP[i].d.h}"`,t.n)}</div><div class="a bw">${im('st-bow'+(i+1))}</div></div>${t.pp.map(([s,x,y,w],j)=>`<div class="a pp${j>2?' f':''}" data-x="${400-x}" data-y="${600-y}" style="left:${x/8}%;top:${y/11}%;width:${w/8}%">${im('st-'+s)}</div>`).join('')}</div>`);rig.append(e);return e});
  /* النقط: مكانها في الضباب، ومكانها ولونها في الإزازة */
  const M=T.map((t,i)=>Uint8Array.from(atob(MIST[HP[i].d.k]),c=>c.charCodeAt(0))),mx=new Float32Array(N),my=mx.slice(),dl=mx.slice(),jx=mx.slice(),jy=mx.slice(),sz=mx.slice();
  for(let i=0;i<N;i++){const a=Math.random()*6.283,r=.12+.5*Math.sqrt(Math.random());mx[i]=Math.cos(a)*r;my[i]=Math.sin(a)*r;dl[i]=Math.random();jx[i]=rnd()*.012;jy[i]=rnd()*.006;sz[i]=Math.random()}
  let W,H,D,I,U,box;
  const puff=MC.map(c=>c.map(([r,g,b])=>{const p=document.createElement('canvas');p.width=p.height=96;const x=p.getContext('2d'),a=x.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,`rgba(${r},${g},${b},.5)`);a.addColorStop(.5,`rgba(${r},${g},${b},.18)`);a.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=a;x.fillRect(0,0,96,96);return p})),PF=[...Array(34)].map((_,i)=>[Math.random()*6.283,.15+.42*Math.random(),.24+.3*Math.random(),i%3,Math.random()]);
  const size=()=>{D=Math.min(devicePixelRatio||1,1.5);const r=cv.getBoundingClientRect(),g=rig.getBoundingClientRect();W=cv.width=Math.round(r.width*D);H=cv.height=Math.round(r.height*D);I=cx.createImageData(W,H);U=new Uint32Array(I.data.buffer);box=HP.map(b=>[(g.left-r.left+g.width*(.5-b.w/2))*D,(g.top-r.top+g.width*b.top)*D,g.width*b.w*D,g.width*b.h*D])};
  function draw(k,s,t=performance.now()){const m=M[s],bx=box[s],ox=bx[0]+bx[2]/2,oy=bx[1]+bx[3]/2,mc=MC[s];U.fill(0);
    for(let i=0;i<N;i++){const j=(i%6000)*4,u=clamp(k*1.7-dl[i]*.7,0,1),e=u*u*(3-2*u),f=1-e,an=f*f*2.1,c=Math.cos(an),z=Math.sin(an),wob=f*9*D,
      x=mx[i]*W*1.15*f+((m[j]/255+jx[i])*bx[2]-bx[2]/2)*e,y=my[i]*H*1.15*f+((m[j+1]/255+jy[i])*bx[3]-bx[3]/2)*e,
      px=(ox+x*c-y*z+Math.sin(t*.0016+i)*wob)|0,py=(oy+x*z+y*c+Math.cos(t*.0013+i*1.7)*wob)|0,v=(m[j+2]<<8)|m[j+3],q=Math.max(1,Math.round((1+sz[i]*(1+f*.9))*D)),al=Math.round(255*Math.min(1,.55+e*.45)*Math.min(1,k*5)),g=e*e,o=1-g,z3=mc[i%3],col=(al<<24|((v&31)*8*g+z3[2]*o)<<16|((v>>5&63)*4*g+z3[1]*o)<<8|((v>>11)*8*g+z3[0]*o))>>>0;
      for(let b=0;b<q;b++){const Y=py+b;if(Y<0||Y>=H)continue;for(let a=0;a<q;a++){const X=px+a;if(X>=0&&X<W)U[Y*W+X]=col}}}
    cx.putImageData(I,0,0);
    for(const [a,r,w,j,d] of PF){const u=clamp(k*1.7-d*.6,0,1),e=u*u*(3-2*u),an=a+(1-e)*(1-e)*2.1+t*.00012,R=r*(1-e*.86),z=w*W*(1.15-e*.6);cx.globalAlpha=Math.min(1,k*4)*(1-e)*.8;if(cx.globalAlpha>.01)cx.drawImage(puff[s][j],ox+Math.cos(an)*R*W-z/2,oy+Math.sin(an)*R*H-z/2,z,z)}cx.globalAlpha=1}
  const wipe=()=>cx.clearRect(0,0,W,H);
  let cur=0,busy=true,sway;const s0=(e,s)=>q(e,s);
  const label=()=>{const a=T[(cur+2)%3],b=T[(cur+1)%3],s=qa(host,'.ms-nav i');s[0].textContent=a.n;s[1].textContent=b.n;q(host,'.pk.r img').src=`img/${HP[(cur+2)%3].d.k}.webp`;q(host,'.pk.l img').src=`img/${HP[(cur+1)%3].d.k}.webp`;q(host,'.pk.r').ariaLabel='العطر السابق: '+a.n;q(host,'.pk.l').ariaLabel='العطر التالي: '+b.n};
  const pop=e=>{const g=rig.clientHeight/1100;go(s0(e,'.bw'),[{transform:'scale(0) rotate(-30deg)'},{transform:'scale(1.12) rotate(4deg)',offset:.7},{transform:'none'}],420);qa(e,'.pp').forEach((p,i)=>go(p,[{transform:`translate(${p.dataset.x*g}px,${p.dataset.y*g}px) scale(.1) rotate(-60deg)`,opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:640,delay:80+i*80,easing:'cubic-bezier(.22,1.35,.4,1)'}))};
  const hide=(e,v)=>['.bw','.pp'].forEach(s=>qa(e,s).forEach(x=>x.style.visibility=v?'hidden':''));
  const settle=async e=>{s0(e,'.bt').style.opacity=1;go(s0(e,'.bt'),[{opacity:0},{opacity:1}],260);go(cv,[{opacity:1},{opacity:0}],{duration:360,fill:'none'}).onfinish=wipe;await wait(170);hide(e,0);pop(e);sway=calm?0:s0(e,'.sw').animate([{transform:'rotate(-.6deg)'},{transform:'rotate(.6deg)'}],{duration:3400,iterations:Infinity,direction:'alternate',easing:'ease-in-out',delay:500})};
  async function intro(){busy=true;size();const e=sets[cur];if(sway)sway.cancel();sets.forEach((x,i)=>x.style.visibility=i===cur?'visible':'hidden');hide(e,1);s0(e,'.bt').style.opacity=0;s0(e,'.sh').style.opacity=.95;const words=qa(host,'.big1 b'),pk=qa(host,'.pk');words.forEach(w=>w.style.visibility='hidden');pk.forEach(w=>w.style.visibility='hidden');
    go(s0(e,'.sh'),[{opacity:0},{opacity:.95}],520);go(s0(e,'.st'),[{transform:'translateY(-105%)'},{transform:'translateY(1.5%)',offset:.8},{transform:'none'}],{duration:520,delay:200});await wait(420);
    await run(1700,k=>draw(k,cur));await settle(e);
    words.forEach((w,i)=>{w.style.visibility='';go(w,[{clipPath:'inset(-20% -10% -30% 100%)'},{clipPath:'inset(-20% -10% -30% -10%)'}],{duration:760,delay:i*200})});
    pk.forEach((p,i)=>{p.style.visibility='';go(p,[{transform:'translateY(-105%)'},{transform:'translateY(4%)',offset:.7},{transform:'none'}],{duration:620,delay:200+i*110})});await wait(500);busy=false}
  async function swap(d){if(busy)return;busy=true;size();const a=sets[cur],nx=(cur+d+3)%3,b=sets[nx];if(sway)sway.cancel();const g=rig.clientHeight/1100;
    qa(a,'.pp').forEach(p=>go(p,[{transform:'none',opacity:1},{transform:`translate(${p.dataset.x*g}px,${p.dataset.y*g}px) scale(.1)`,opacity:0}],{duration:240,fill:'none'}));go(s0(a,'.bw'),[{transform:'none'},{transform:'scale(0) rotate(30deg)'}],{duration:240,fill:'none'});await wait(225);hide(a,1);draw(1,cur);s0(a,'.bt').style.opacity=0;
    go(s0(a,'.sh'),[{opacity:.95},{opacity:0}],{duration:420,fill:'none'}).onfinish=()=>{s0(a,'.sh').style.opacity=0};go(s0(a,'.st'),[{transform:'none'},{transform:'translateY(-105%)'}],{duration:420,fill:'none',easing:'ease-in'}).onfinish=()=>{a.style.visibility='hidden'};
    const pk=qa(host,'.pk').map(p=>go(p,[{transform:'none'},{transform:'translateY(-105%)'}],{duration:420,fill:'forwards'}));
    await run(620,k=>draw(1-k*.86,cur));const o=cur;cur=nx;label();hide(b,1);s0(b,'.bt').style.opacity=0;s0(b,'.sh').style.opacity=.95;b.style.visibility='visible';go(s0(b,'.sh'),[{opacity:0},{opacity:.95}],420);go(s0(b,'.st'),[{transform:'translateY(-105%)'},{transform:'none'}],420);
    await run(150,k=>draw(.14*(1-k)+.0001,o));await run(1250,k=>draw(k,cur));await settle(b);pk.forEach(p=>{p.cancel()});qa(host,'.pk').forEach(p=>go(p,[{transform:'translateY(-105%)'},{transform:'none'}],420));busy=false}
  label();const [pv,nx]=qa(host,'.ms-nav button'),[o,re]=qa(host,'.cta button');pv.onclick=()=>swap(-1);nx.onclick=()=>swap(1);q(host,'.pk.r').onclick=()=>swap(-1);q(host,'.pk.l').onclick=()=>swap(1);swipe(st,swap);
  o.onclick=()=>location.href=HP[cur].d.url;re.onclick=()=>busy||intro();addEventListener('resize',()=>{if(!busy)size()});
  hide(sets[0],1);sets[0].style.visibility='visible';const go1=()=>Promise.all(qa(sets[0],'img').map(m=>m.decode().catch(()=>{}))).then(intro);document.hidden?addEventListener('visibilitychange',go1,{once:true}):go1()};

/* ٥١: شريط ساتان عليه الماركات بيمشي ويتسحب */
S.marquee=(host,c='black',dir=1)=>{host.className='mq'+(c==='ivory'?' lt':'');cloth(host,c,{t:9,b:11,n:4});
  const one=[...B,'كل المجموعات'].map(b=>`<li><button>${b}</button></li>`).join(''),u=el(`<ul>${one.repeat(2)}</ul>`);u.innerHTML=one.repeat(2)+one.repeat(4);host.append(u);
  qa(u,'li').forEach((l,i)=>{if(i>B.length){l.setAttribute('aria-hidden','true');q(l,'button').tabIndex=-1}});
  let x=0,last=0,s=null,hold=0,on=0,moved=0;const w=()=>u.scrollWidth/6,put=()=>{const m=w();x=((x%m)+m)%m;u.style.transform=`translateX(${x}px)`};
  const f=t=>{if(!on)return;const d=Math.min(40,t-last);last=t;if(!s&&!calm&&!hold){x+=d*.035*dir;put()}requestAnimationFrame(f)};
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=1;last=performance.now();requestAnimationFrame(f)}else if(!v)on=0}).observe(host);
  host.addEventListener('pointerdown',e=>{s=[e.clientX,x];moved=0});addEventListener('pointermove',e=>{if(s){const d=e.clientX-s[0];if(Math.abs(d)>6)moved=1;if(moved){x=s[1]+d;put()}}});['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>{s=null}));
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hold=1});host.addEventListener('pointerleave',()=>{hold=0});host.addEventListener('focusin',()=>{hold=1});host.addEventListener('focusout',()=>{hold=0});
  u.onclick=e=>{const b=e.target.closest('button');if(b&&!moved)B.includes(b.textContent)?S.pick(b.textContent):S.showAll('')}};

/* ٥٢: كروت زجاج والمنتج طالع منها بضل طويل */
S.cards=(host,t='واصل جديد')=>{host.className='sec';host.innerHTML=`<h2 class="h2">${t}</h2>`;const r=row([4,3,6,2,7,0,5,1].map(i=>P[i]));host.append(r,el('<p style="text-align:center;font-size:15px">عرض خاص: ١٩٩ بدل ٥٩٩ درهم</p>'));const c=qa(r,'.gc').slice(0,4);c.forEach(x=>x.style.opacity=0);seen(host,()=>{c.forEach(x=>x.style.opacity='');rise(c)})};

/* ٥٣: قسم على ستارة: الكلمة ورا، والإزازة في النص، والكروت الزجاج قدام */
S.curtain=host=>{host.className='cu';host.innerHTML=`<div class="pan"><h2></h2><div class="gr"></div></div><div class="crd dk"></div><div class="ft"><div class="seg2" role="group" aria-label="القسم">${Object.entries(C).map(([k,c])=>`<button data-k="${k}">${c[0]}</button>`).join('')}</div><button class="sb all"></button></div>`;
  const pan=q(host,'.pan'),h=q(host,'h2'),g=q(host,'.gr'),r=row([]);q(host,'.crd').append(r);let k0,fab;
  function show(k,first){if(k===k0)return;k0=k;const [t,c,m,mix,l]=C[k],old=fab;fab=cloth(pan,c,{t:12,b:26,n:3,size:'cover',flat:!first});
    go(fab,[{transform:'translateY(-104%)'},{transform:'translateY(1.6%)',offset:.78},{transform:'none'}],first?900:680).onfinish=()=>old&&old.remove();
    h.innerHTML=`<small>عطر</small>${t}`;g.innerHTML=`<a class="cmp" href="${P[m].url}">${pr(P[m],0)}${mix.map(([s,x,y,w])=>`<img src="img/st-${s}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%">`).join('')}</a>`;const d=first?420:300;
    go(h,[{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:480,delay:d});go(g,[{opacity:0,transform:'translateY(60px) scale(.86)'},{opacity:1,transform:'none'}],{duration:620,delay:d+90,easing:'cubic-bezier(.22,1.3,.4,1)'});
    r.set(l.map(i=>P[i]));qa(r,'.gc').forEach((x,i)=>go(x,[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:460,delay:d+240+i*80}));q(host,'.all').textContent=`كل عطور ${t}`;qa(host,'.seg2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
  qa(host,'.seg2 button').forEach(b=>b.onclick=()=>show(b.dataset.k));q(host,'.ft .all').onclick=()=>S.showAll(k0);S.cat=k=>show(k);show('w',1);qa(pan,'.cl').concat(h,g).forEach(x=>x.style.visibility='hidden');seen(host,()=>{qa(pan,'.cl').concat(h,g).forEach(x=>x.style.visibility='');const k=k0;k0=0;qa(pan,'.cl').forEach(x=>x.remove());fab=0;show(k,1)},.12)};

/* ٥٤: اسم الماركة ورا، والمنتجات قدامه، والاختيار من شريط ساتان */
S.brand=host=>{host.className='sec br';host.style.paddingBottom='0';host.innerHTML=`<h2 class="h2">حسب المجموعة</h2><div class="wd"><div class="nm" aria-hidden="true"><span></span></div></div><div class="stp"><div role="group" aria-label="المجموعات">${B.map(b=>`<button>${b}</button>`).join('')}</div></div>`;
  cloth(q(host,'.stp'),'black',{t:10,b:0,n:4});const wd=q(host,'.wd'),nm=q(host,'.nm span');let at;
  const fit=()=>{nm.style.fontSize='100px';const w=nm.offsetWidth;const big=innerWidth>899,z=big?Math.min(260,wd.clientHeight*.5,100*(wd.clientWidth-600)/w):Math.min(wd.clientHeight*.17,94*wd.clientWidth/w);nm.style.fontSize=z+'px';wd.style.gap=big?clamp(w*z/100,60,wd.clientWidth-560)+'px':''};new ResizeObserver(fit).observe(wd);document.fonts.ready.then(fit);
  const show=b=>{if(b===at)return;at=b;nm.textContent=b;fit();go(nm,[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],620);qa(wd,'.gc').forEach(x=>x.remove());const c=P.filter(p=>p.b===b).slice(0,2).map(card);wd.append(...c);c.forEach((x,i)=>go(x,[{opacity:0,transform:`translate(${i?-90:90}px,30px) rotate(${i?-6:6}deg)`},{opacity:1,transform:'none'}],{duration:620,delay:120+i*90,easing:'cubic-bezier(.22,1.2,.4,1)'}));qa(host,'.stp button').forEach(x=>x.setAttribute('aria-pressed',x.textContent===b))};
  qa(host,'.stp button').forEach(b=>b.onclick=()=>show(b.textContent));swipe(nm.parentNode,d=>show(B[(B.indexOf(at)+d+B.length)%B.length]));S.pick=b=>{show(b);host.scrollIntoView({behavior:'smooth',block:'center'})};show(B[0]);seen(host,()=>{at='';show(B[0])})};

/* ٥٥: شريطة وفيونكة بتربط هديتين */
S.gifts=host=>{host.className='gf';const side=(t,l)=>{const e=el(`<div class="sd"><h3>هدية <b>${t}</b></h3><div class="bx"></div><button class="fl r" aria-label="الهدية السابقة">${R}</button><button class="fl l" aria-label="الهدية التالية">${L}</button><div class="ln"><p></p><button class="sb add">حط في السلة</button></div></div>`);let i=0;
    const show=(d=0)=>{i=(i+d+l.length)%l.length;const g=l[i];q(e,'.bx').innerHTML=pr(g);q(e,'p').innerHTML=`${g.n} · ${num(g.p)} ${CUR}<span>${g.t}</span><span>${num(i+1)} من ${num(l.length)}</span>`;if(d)go(q(e,'.pr'),[{opacity:0,transform:`translateX(${d*-70}px) rotate(${d*-5}deg)`},{opacity:1,transform:'none'}],460)};
    q(e,'.fl.r').onclick=()=>show(-1);q(e,'.fl.l').onclick=()=>show(1);swipe(q(e,'.bx'),show);q(e,'.sb').onclick=()=>add(l[i],e);e.show=show;show();return e};
  const a=side('لها',[G[0],G[1]]),b=side('له',[G[2],G[0]]),r=el(`<div class="rb"><i></i><button aria-label="فك الفيونكة وتغيير الهديتين"><img src="img/st-bow1.webp" width="306" height="306" alt=""></button></div>`),bow=q(r,'button');host.append(a,r,b);
  bow.onclick=()=>{go(bow,[{transform:'none'},{transform:'scale(1.12,.8) rotate(-5deg)'},{transform:'scale(.92,1.1) rotate(4deg)'},{transform:'none'}],480);a.show(1);b.show(1)};
  const all=[a,r,b];all.forEach(x=>x.style.visibility='hidden');seen(host,()=>{all.forEach(x=>x.style.visibility='');const tall=innerWidth>899;go(q(r,'i'),[{transform:tall?'scaleY(0)':'scaleX(0)'},{transform:'none'}],{duration:760,easing:'cubic-bezier(.6,0,.2,1)'});go(bow,[{transform:'scale(0) rotate(-40deg)'},{transform:'scale(1.18) rotate(5deg)',offset:.7},{transform:'none'}],{duration:560,delay:640});[a,b].forEach((x,i)=>go(x,[{opacity:0,transform:tall?`translateX(${i?60:-60}px)`:`translateY(${i?-40:40}px)`},{opacity:1,transform:'none'}],{duration:620,delay:980+i*120}))},.3)};

/* ٥٦: ستاير بتتفرد واحدة ورا التانية */
S.drapes=host=>{host.className='sec dp';host.innerHTML='<h2 class="h2">الأقسام</h2><ul></ul>';const D=[['نسائي','عطور','orange',P[4],'w'],['رجالي','عطور','black',P[3],'m'],['للجنسين','عطور','navy',P[6],'u'],['هدايا','علب','ivory',G[1],'.gf'],['ميني','مجموعات','orange',G[0],'g']];
  const li=D.map(([t,s,c,d,k],i)=>{const box=d.g==='g',e=el(`<li><a href="#" class="${c==='ivory'?'lt':''}"><strong><small>${s}</small>${t}</strong><span class="im${box?' bxs':''}">${pr(d)}</span>${L}</a></li>`),a=q(e,'a');cloth(a,c,{t:9,b:13,n:3.4,size:innerWidth>899?'auto 118%':'max(100%,1100px) auto',pos:`${i*23}% ${i*17}%`});a.onclick=v=>{v.preventDefault();k==='g'?S.showAll(k):k==='.gf'?q(document,k).scrollIntoView({behavior:'smooth'}):(S.cat(k),q(document,'.cu').scrollIntoView({behavior:'smooth'}))};q(host,'ul').append(e);return e});
  li.forEach(x=>x.style.visibility='hidden');seen(host,()=>{const tall=innerWidth>899;li.forEach((x,i)=>{x.style.visibility='';go(x,tall?[{clipPath:'inset(-20px -20px 100% -20px)'},{clipPath:'inset(-20px -20px -40px -20px)'}]:[{clipPath:'inset(-40px 0 -40px 100%)'},{clipPath:'inset(-40px 0 -40px 0)'}],{duration:720,delay:i*150,easing:'cubic-bezier(.5,0,.15,1)'});[q(x,'strong'),q(x,'.pr')].forEach((y,j)=>go(y,[{opacity:0,transform:`translateX(${j?-40:30}px)`},{opacity:1,transform:'none'}],{duration:480,delay:i*150+460+j*90}))})},.15)};

S.all=host=>{host.className='sec all';host.id='all';host.innerHTML='<h2 class="h2">كل العطور</h2><div class="seg2" role="group" aria-label="القسم">'+[['','الكل'],['m','رجالي'],['w','نسائي'],['u','للجنسين'],['g','مجموعات ميني']].map(([k,t])=>`<button data-k="${k}" aria-pressed="${!k}">${t}</button>`).join('')+'</div><div class="agr"></div><button class="sb more">شوف بعد</button>';
  let k='',n=0;const g=q(host,'.agr'),m=q(host,'.more'),list=()=>P.filter(p=>!k||p.g===k),more=()=>{const l=list();g.append(...l.slice(n,n+12).map(card));n+=12;m.hidden=n>=l.length},show=v=>{k=v;n=0;g.replaceChildren();more();qa(host,'.seg2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))};
  qa(host,'.seg2 button').forEach(b=>b.onclick=()=>show(b.dataset.k));m.onclick=more;S.showAll=v=>{show(v);host.scrollIntoView({behavior:'smooth'})};more()};

/* ٥٧: مميزات المتجر أختام شمع بتتختم */
S.seals=host=>{host.className='sec sl';host.innerHTML=`<h2 class="h2">كل طلب مختوم</h2><ul>${[['تغليف مضمون','الطلب يتغلف ويتراجع قبل لا يطلع'],['توصيل لكل الإمارات','ويا كل طلب رقم متابعة'],['الدفع عند الاستلام','كاش للمندوب وقت الاستلام'],['اطلب بالواتساب','اسأل عن أي شي قبل لا تطلب']].map(([a,b],i)=>`<li><button><span class="w"><img src="img/st-seal${i+1}.webp" width="394" height="400" alt="" loading="lazy"></span><b>${a}</b><span class="t">${b}</span></button></li>`).join('')}</ul>`;
  const st=(b,d=0)=>{const r=[-9,6,-5,8][[...qa(host,'button')].indexOf(b)];go(q(b,'.w'),[{transform:`scale(2.1) rotate(${r-26}deg)`,opacity:0},{transform:`scale(.9) rotate(${r}deg)`,opacity:1,offset:.6},{transform:`scale(1.03) rotate(${r}deg)`,offset:.8},{transform:`rotate(${r}deg)`,opacity:1}],{duration:480,delay:d,fill:'both',easing:'cubic-bezier(.5,0,.7,1)'})};
  const b=qa(host,'button');b.forEach(x=>{x.onclick=()=>st(x);q(x,'.w').style.opacity=0});seen(host,()=>b.forEach((x,i)=>{q(x,'.w').style.opacity='';st(x,i*190);[...x.children].slice(1).forEach(y=>go(y,[{opacity:0},{opacity:1}],{duration:360,delay:i*190+300}))}),.3)};

/* ٥٨: قماشة متعلقة على المنتج: تتسحب لفوق بالصباع أو بالاختيار */
S.veil=host=>{host.className='vl';host.innerHTML=`<i class="lt0"></i><div class="sg"><div class="pd"></div><canvas></canvas></div><h2>العطر حال من؟</h2><div class="seg2" role="group" aria-label="العطر حال من">${[['w','لها'],['m','له'],['u','للجنسين']].map(([k,t])=>`<button data-k="${k}" aria-pressed="false">${t}</button>`).join('')}</div><div class="nfo" aria-live="polite"></div><div class="end">عُمان</div><p class="cp">عرض خاص: ١٩٩ بدل ٥٩٩ درهم</p>`;cloth(host,'black',{t:14,b:0,n:3.5,size:'cover'});q(host,'.lt0').before(...qa(host,'.cl'));
  const sg=q(host,'.sg'),pd=q(host,'.pd'),cv=q(host,'canvas'),cx=cv.getContext('2d'),nfo=q(host,'.nfo'),im=new Image(587,1300);im.src='img/st-veil.webp';let W=1,H=1,p=0,kick=0,busy=0,on=0,cur=P[7],k0='',ix={w:1,m:0,u:0};
  const all=P.map(x=>x.p),hint=`<p>اسحب القماش فوق، أو اختار العطر حال من</p><p style="font-size:15px">السعر ${num(all[0])} ${CUR}</p>`;
  const size=()=>{const D=Math.min(devicePixelRatio||1,2);W=sg.clientWidth;H=sg.clientHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)};
  /* القماشة شرايح أفقية بتتموج، وكل ما تتشد تضيق وتطول. p: صفر مغطية، ١ برّه */
  function draw(t){cx.clearRect(0,0,W,H);if(p>=1||!im.complete)return;const h=H*(.93+Math.max(0,-p)*.5+Math.max(0,p)*.35),w0=H*.68,y0=-Math.max(0,p)*H*1.34,c=W/2,n=90;
    for(let i=0;i<n;i++){const v=i/n,w=w0*(1-Math.max(0,p)*.42*(.4+v))*(1+.02*Math.sin(v*9+t*.002)),a=v*v*(6+kick*46),x=c+Math.sin(v*5.5-t*.0021)*a,y=y0+v*h;if(y>H||y+h/n<0)continue;cx.drawImage(im,0,v*1300,587,1300/n+1,x-w/2,y,w,h/n+1)}}
  const loop=t=>{if(!on)return;draw(calm&&!busy?0:t);kick*=.965;requestAnimationFrame(loop)};
  const put=d=>{pd.innerHTML=pr(d,0)};
  const info=()=>{nfo.innerHTML=`<p><b>${cur.n}</b> · ${num(cur.p)} ${CUR}</p><div class="row"><a class="sb" href="${cur.url||'product.html'}">شوف العطر</a><button class="lk">عطر ثاني</button></div>`;q(nfo,'.lk').onclick=()=>pick(k0||'u')};
  async function pull(){busy=1;sg.style.touchAction='auto';const s=p;await run(820*(1-s)+120,k=>{const e=k*k*(3-2*k);p=s+(1.02-s)*e;kick=Math.max(kick,Math.sin(k*3.14)*.5)});busy=0;go(pd,[{transform:'scale(.97)'},{transform:'scale(1.03)'},{transform:'none'}],380);info();qa(nfo,'p,.row').forEach((x,i)=>go(x,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,delay:i*90}))}
  async function pick(k){if(busy)return;busy=1;k0=k;qa(host,'.seg2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const l=P.filter(x=>x.g===k),nx=l[ix[k]++%l.length],s=p;nfo.innerHTML='<p>لحظة بس…</p>';await run(s>.5?620:300,e=>{p=s+(-.16-s)*(1-(1-e)**3);kick=Math.max(kick,.35*(1-e))});cur=nx;put(cur);await q(pd,'.p').decode().catch(()=>{});await wait(140);await pull()}
  qa(host,'.seg2 button').forEach(b=>b.onclick=()=>pick(b.dataset.k));
  /* السحب لفوق بيرفع القماشة، ولتحت بيحرك الصفحة عادي */
  let g;sg.addEventListener('pointerdown',e=>{if(busy||p>=1)return;g=[e.clientY,p,e.clientY];sg.setPointerCapture(e.pointerId)});sg.addEventListener('pointermove',e=>{if(!g)return;if(e.clientY>g[0]&&e.pointerType!=='mouse')scrollBy(0,g[2]-e.clientY);g[2]=e.clientY;p=clamp(g[1]+(g[0]-e.clientY)/H,0,.95)});['pointerup','pointercancel'].forEach(n=>sg.addEventListener(n,()=>{if(!g)return;g=0;if(p>.22)pull();else{const s=p;run(260,k=>{p=s*(1-k)});kick=.4}}));
  put(cur);nfo.innerHTML=hint;new ResizeObserver(size).observe(sg);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=1;kick=.8;requestAnimationFrame(loop)}else if(!v)on=0}).observe(sg)};

/* ٥٩: قايمة جانبية ستارة عاجي وشرايط ساتان مايلة */
S.menu=()=>{const d=el(`<dialog class="mn" aria-label="القايمة"><div class="in"><div class="hdr"><button class="ib cls" aria-label="قفل القايمة">${X}</button><label>${FIND}<input type="search" placeholder="ابحث باسم العطر أو المجموعة" aria-label="بحث"></label></div><div class="res"></div><div class="nav"></div></div></dialog>`);document.body.append(d);cloth(d,'ivory',{t:0,b:0,l:22,n:4,size:'cover'});
  const nav=q(d,'.nav'),res=q(d,'.res');nav.style.cssText='display:grid;gap:12px';
  const rib=(t,c,x,fn)=>{const b=el(`<button class="rbn ${c}"><i class="bgk"></i>${t}${x?`<span class="im">${pr(x)}</span>`:''}${fn.sub?DOWN:''}</button>`);b.onclick=()=>fn(b);nav.append(b);return b};
  const cat=k=>()=>{S.close();if(S.cat){S.cat(k);q(document,'.cu').scrollIntoView({behavior:'smooth'})}else toast(`عطور ${C[k][0]} (معاينة)`)};
  rib('نسائي','o',P[4],cat('w'));rib('رجالي','',P[3],cat('m'));rib('للجنسين','n',P[6],cat('u'));const br=b=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);sub.hidden=!o;if(o)qa(sub,'button').forEach((x,i)=>go(x,[{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*50}))};br.sub=1;rib('المجموعات','sm',0,br).setAttribute('aria-expanded',false);
  const sub=el(`<div class="sub" hidden>${B.map(b=>`<button>${b}</button>`).join('')}</div>`);nav.append(sub);qa(sub,'button').forEach(b=>b.onclick=()=>{S.close();S.pick?S.pick(b.textContent):toast(b.textContent+' (معاينة)')});rib('هدايا','sm o',0,()=>{S.close();const g=q(document,'.gf');g?g.scrollIntoView({behavior:'smooth'}):toast('هدايا (معاينة)')});
  q(d,'input').oninput=e=>{const v=e.target.value.trim();nav.hidden=!!v;nav.style.display=v?'none':'grid';res.replaceChildren();if(!v)return;const l=P.filter(p=>(p.n+p.b).includes(v.replace(/\d/g,x=>num(+x))));if(!l.length)res.append(el('<p>ما شي عطر بهذا الاسم</p>'));l.forEach(p=>{const b=el(`<button>${pr(p)}<span style="flex:1">${p.n}</span><b>${money(p.p)}</b></button>`);b.onclick=()=>{location.href=p.url||'product.html'};res.append(b)})};
  S.open=()=>{d.showModal();q(d,'.cls').focus();go(d,[{transform:'translateX(105%) skewY(3deg)'},{transform:'translateX(-1.5%) skewY(-.6deg)',offset:.72},{transform:'none'}],560);qa(nav,'.rbn').forEach((b,i)=>go(b,[{opacity:0,transform:'translateX(80px)'},{opacity:1,transform:'none'}],{duration:420,delay:200+i*70}))};
  S.close=()=>{if(!d.open)return;go(d,[{transform:'none'},{transform:'translateX(105%)'}],{duration:240,easing:'ease-in'}).onfinish=()=>d.close()};q(d,'.cls').onclick=S.close;d.addEventListener('cancel',e=>{e.preventDefault();S.close()});d.addEventListener('click',e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)S.close()})};

/* ٦٠: صفحة المنتج: النفحات على القماش، وشريط طلب ثابت */
S.product=host=>{const d=P[+new URLSearchParams(location.search).get('id')]||P[3];host.className='pd1';host.innerHTML=`<div class="gal"><div style="height:100%"></div><button class="fl r" aria-label="الصورة السابقة">${R}</button><button class="fl l" aria-label="الصورة التالية">${L}</button><p class="cnt"></p></div><div class="nf"><h1>${d.n}</h1><p class="pc"><b>${num(d.p)}</b> ${CUR} <del>٥٩٩ د.إ</del></p><p>${d.desc} ${d.contents?"<br>المحتوى: "+d.contents:""}</p><dl>${[['المقدمة',d.notes[0]],['القلب',d.notes[1]],['القاعدة',d.notes[2]],['النوع',d.kind],['تركيز الزيوت',d.oil],['التعتيق',d.age],['العطّار',d.perfumer]].filter(x=>x[1]).map(([a,b,c])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="sls">${['تغليف مضمون','توصيل لكل الإمارات','الدفع عند الاستلام'].map((t,i)=>`<div><img src="img/st-seal${i+1}.webp" width="70" height="70" alt="">${t}</div>`).join('')}</div></div><div class="sm"><h2 class="h2">عطور من نفس الجو</h2></div>`;
  cloth(q(host,'.nf'),'black',{t:16,b:20,n:3.2,size:'cover'});q(host,'.sm').append(row(P.filter(x=>x.g===d.g&&x!==d).slice(0,8)));
  document.title=d.n+' | عُمان أوت ليت للعطور';const im=[d],box=q(host,'.gal>div');let i=0;const show=(s=0)=>{i=(i+s+im.length)%im.length;box.innerHTML=pr(im[i],0);q(host,'.cnt').textContent=`${num(i+1)} من ${num(im.length)}`;go(q(box,'.pr'),[{opacity:0,transform:s?`translateX(${s*-90}px)`:'translateY(40px) scale(.9)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.22,1.2,.4,1)'})};
  q(host,'.gal .r').onclick=()=>show(-1);q(host,'.gal .l').onclick=()=>show(1);im.length>1?swipe(q(host,'.gal'),show):qa(host,'.gal .fl,.gal .cnt').forEach(x=>x.hidden=true);show();
  let c=1;const bar=el(`<div class="bar1"><p class="t"><span>${d.n}</span><span class="sum"></span></p><div class="g"><div class="q"><button aria-label="زوّد">${PLUS}</button><span aria-live="polite"></span><button aria-label="قلّل">${MINUS}</button></div><button class="sb k add">حط في السلة</button><button class="sb add">اطلب الحين</button></div></div>`);document.body.append(bar);const qn=()=>{q(bar,'.q span').textContent=num(c);q(bar,'.sum').textContent=money(d.p*c)};qn();const [a,m]=qa(bar,'.q button'),[ad,od]=qa(bar,'.sb');a.onclick=()=>{c=Math.min(9,c+1);qn()};m.onclick=()=>{c=Math.max(1,c-1);qn()};ad.onclick=()=>add(d,q(host,'.gal'));od.onclick=()=>order(`أرغب في ${num(c)} من ${d.n}`)};

document.addEventListener('dragstart',e=>{if(e.target.tagName==='IMG'||e.target.closest('.gc'))e.preventDefault()});
/* الصفحة: <body class="satin solo" data-t="العنوان" data-s="cards"> */
const b=document.body,main=q(document,'main'),list=b.dataset.s.split(' '),top=document.createElement('header');b.prepend(top);b.append(el('<div class="toast" id="toast" role="status"></div>'));S.top(top,b.dataset.t);top.id='top';
list.forEach(s=>{const [f,...a]=s.split(':');if(f==='menu')return S.menu();const e=document.createElement('section');main.append(e);S[f](e,...a.map(x=>x.replace(/_/g,' ')))});
})();
