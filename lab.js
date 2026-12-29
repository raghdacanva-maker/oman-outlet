/* مشترك بين المعاينات. عند النقل للمتجر: حط رقم الواتساب في WA أو لينك المنتج في url جوه DATA */
const WA='';
const $=id=>document.getElementById(id);
const num=n=>n.toLocaleString('ar-EG',{useGrouping:false});
const CUR='د.إ';
const money=n=>num(n)+' '+CUR;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let toastT;
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3400)}
function order(t,url){if(url)location.href=url;else if(WA)open('https://wa.me/'+WA+'?text='+encodeURIComponent(t));else toast(t+' (معاينة)')}
function tween(ms,fn,done){const t0=performance.now();let id;const s=t=>{const k=ms?clamp((t-t0)/ms,0,1):1;fn(1-Math.pow(1-k,3));if(k<1)id=requestAnimationFrame(s);else done&&done()};id=requestAnimationFrame(s);return()=>cancelAnimationFrame(id)}
function ready(imgs,fn){Promise.all(imgs.map(m=>m.decode().catch(()=>{}))).then(()=>{const w=$('wait');w&&w.remove();fn()})}
/* من ٢٥ وطالع */
const mk=(s,w,h,c='')=>{const m=new Image(w,h);m.src=`img/${s}.webp`;m.alt='';m.style.cssText=c;return m};
const press=(id,i)=>[...$(id).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
const fill=(id,list,html,fn)=>{$(id).replaceChildren();list.forEach((d,i)=>{const b=document.createElement('button');b.innerHTML=html(d,i);b.onclick=()=>fn(d,i,b);$(id).append(b)})};
const anim=(e,k,o)=>e.animate(k,typeof o==='number'?{duration:o,easing:'cubic-bezier(.3,.1,.3,1)'}:o);
const drop=(e,h=70)=>anim(e,[{transform:`translateY(-${h}cqh)`,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'none',offset:.6},{transform:'scale(1.05,.94)',offset:.7},{transform:'scale(.98,1.02)',offset:.84},{transform:'none'}],{duration:620});
const pic=(s,w,h)=>`<img src="img/${s}.webp" width="${w}" height="${h}" alt="">`;
/* مقبض السحب باللمس: من غيرها كروم بيبلع أول ضغطة بعد سحبة سريعة. للعناصر اللي بتتسحب بس، مش اللي بتتضغط */
const grip=e=>e.addEventListener('touchstart',x=>x.preventDefault(),{passive:false});
