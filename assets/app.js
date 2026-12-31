{
const AR=document.documentElement.lang==='ar',T=(en,ar)=>AR?ar:en;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const top_=$('.top');const stick=()=>top_.classList.toggle('stuck',scrollY>20);addEventListener('scroll',stick,{passive:true});stick();
$('.burger').onclick=e=>{const o=top_.classList.toggle('navopen');e.currentTarget.setAttribute('aria-expanded',o)};
$$('.menu>li>button').forEach(b=>b.onclick=()=>{const o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o);$$('.menu>li').forEach(l=>{if(l!==b.parentNode){l.classList.remove('open');$('button',l)?.setAttribute('aria-expanded',false)}})});
const shut=()=>{top_.classList.remove('navopen');$$('.menu>li').forEach(l=>{l.classList.remove('open');$('button',l)?.setAttribute('aria-expanded',false)})};
document.addEventListener('click',e=>{if(!e.target.closest('.top')||e.target.closest('.menu a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
// segment tabs and assistant prompts
$$('[role=tablist]').forEach(t=>{const bs=$$('[role=tab]',t);const pick=b=>bs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
 bs.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=bs[(i+d+bs.length)%bs.length];pick(n);n.focus()}}})});
// episode rail
$$('.rail').forEach(r=>{const go=d=>r.scrollBy({left:(AR?-d:d)*($('.vid',r).offsetWidth+20),behavior:'smooth'});$$('[data-rail]').forEach(b=>b.onclick=()=>go(+b.dataset.rail));r.onkeydown=e=>{if(e.key==='ArrowRight')go(AR?-1:1);if(e.key==='ArrowLeft')go(AR?1:-1)}});
// topic filter
$$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.vids .vid').forEach(v=>v.hidden=b.dataset.t!=='All'&&v.dataset.t!==b.dataset.t)});
// thumbnails: fall back to the drawn cover when one is missing
$$('.cover img').forEach(i=>{const bad=()=>i.remove();i.addEventListener('error',bad);if(i.complete&&!i.naturalWidth)bad()});
// player: the official YouTube embed, loaded only when asked for
const dlg=$('#player');
$$('a.cover,a.watch').forEach(a=>a.addEventListener('click',e=>{if(!location.protocol.startsWith('http')||e.ctrlKey||e.metaKey||!dlg?.showModal)return;e.preventDefault();
 const f=document.createElement('iframe');f.referrerPolicy='strict-origin-when-cross-origin';f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0'+(AR?'&hl=ar&cc_load_policy=1':'');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=a.dataset.title;
 $('.frame',dlg).replaceChildren(f);$('.src',dlg).textContent=T('Published by '+a.dataset.by+' on YouTube','نشرته قناة '+a.dataset.by+' على يوتيوب');$('.yt',dlg).href=a.href;dlg.showModal()}));
if(dlg){dlg.addEventListener('close',()=>$('.frame',dlg).replaceChildren());$('.x',dlg).onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
// visitors who came from a Google ad say so in their WhatsApp message
let ad=/[?&](gclid|gbraid|wbraid)=/.test(location.search);try{if(ad)sessionStorage.cposAd='1';ad=ad||sessionStorage.cposAd==='1'}catch{}
const via=T('I found you through your Google ad.','وصلت إليكم من إعلان جوجل.');
if(ad)$$('a.wa').forEach(a=>a.href+=encodeURIComponent('\n'+via));
// demo request goes out as a WhatsApp message the visitor sends
const form=$('#demo');
if(form){const wa=$('#wa');const link=()=>{const d=new FormData(form);const t=[T('Hello CPOS, I would like a demo.','مرحباً سيبوس، أود حجز عرض.'),T('Name: ','الاسم: ')+d.get('name'),T('Business: ','النشاط: ')+d.get('biz'),T('Branches: ','الفروع: ')+d.get('branches'),T('Interested in: ','مهتم بـ: ')+d.get('need'),d.get('msg')&&T('Message: ','الرسالة: ')+d.get('msg'),ad&&via].filter(Boolean).join('\n');wa.href='https://wa.me/971552466153?text='+encodeURIComponent(t)};
 form.addEventListener('input',link);link();wa.addEventListener('click',e=>{link();if(!form.reportValidity())e.preventDefault()});form.addEventListener('submit',e=>{e.preventDefault();if(form.reportValidity())wa.click()})}
// voice examples in the hero
const vo=$('#voice');
if(vo){const says=$$('.said p',vo),res=$$('.res',vo),dots=$$('.dots button:not(.pause)',vo),pb=$('#vpause');let n=0,t;
 const show=k=>{n=(k+says.length)%says.length;[says,res].forEach(l=>l.forEach((x,i)=>x.hidden=i!==n));dots.forEach((d,i)=>d.setAttribute('aria-current',i===n))};
 const stop=()=>{clearInterval(t);t=0;vo.classList.add('still');pb.textContent=T('Play','تشغيل');pb.setAttribute('aria-pressed',true)};
 const play=()=>{clearInterval(t);t=setInterval(()=>show(n+1),5200);vo.classList.remove('still');pb.textContent=T('Pause','إيقاف مؤقت');pb.setAttribute('aria-pressed',false)};
 pb.onclick=()=>t?stop():play();dots.forEach((d,i)=>d.onclick=()=>{stop();show(i)});$('#mic').onclick=()=>{show(n+1);if(t)play()};
 matchMedia('(prefers-reduced-motion:reduce)').matches?stop():play()}
// demo sign-in details
$$('.copy').forEach(b=>b.onclick=()=>{const done=m=>{b.textContent=m;setTimeout(()=>b.textContent=T('Copy','نسخ'),1600)};navigator.clipboard?.writeText(b.dataset.c).then(()=>done(T('Copied','تم النسخ')),()=>done(T('Select it','حدّده')))??done(T('Select it','حدّده'))});
// tell Google Ads when a visitor opens WhatsApp or taps to call
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.defaultPrevented||typeof gtag!=='function')return;
 const l=a.href.startsWith('https://wa.me/971552466153')?'iI0CCOaemNkdEKrxxpUp':a.href.startsWith('tel:')?'WQYQCOmemNkdEKrxxpUp':'';
 if(l)gtag('event','conversion',{send_to:'AW-11051055274/'+l,value:1,currency:'AED'})});
}
