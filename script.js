window.__ok=true;
// Paste your Cloudflare Worker URL between the quotes (keep the quotes):
const AI_DEBUG=true; // shows a red debug line in the chat when the AI fails. Set to false when everything works.
const AI_URL="https://davner-ai.declanwambeek123.workers.dev";
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
$$('.lg img').forEach(i=>{if(i.complete&&i.naturalWidth)i.parentNode.classList.add('has')});
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.rv').forEach(el=>io.observe(el));
// nav
const nav=$('.nav'),hero=$('.hero');
const t=()=>nav.classList.toggle('s',scrollY>40);
if(hero){t();addEventListener('scroll',t,{passive:true})}else nav.classList.add('l');
const bg=$('#burger');
if(bg){bg.addEventListener('click',()=>nav.classList.toggle('open'));$$('#menu a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
// gallery lightbox
const lb=$('#lb');
if(lb){
  const im=lb.querySelector('img'),cap=lb.querySelector('p');let list=[],i=0;
  const show=k=>{i=(k+list.length)%list.length;im.classList.add('sw');setTimeout(()=>{const f=list[i];im.src=f.querySelector('img').src;cap.textContent=f.querySelector('figcaption').textContent;im.classList.remove('sw')},180)};
  const open=f=>{list=[...$$('.gal figure:not(.ph)')];i=list.indexOf(f);im.src=f.querySelector('img').src;cap.textContent=f.querySelector('figcaption').textContent;lb.classList.add('on')};
  const close=()=>lb.classList.remove('on');
  $$('.gal figure').forEach(f=>f.addEventListener('click',()=>{if(!f.classList.contains('ph'))open(f)}));
  lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>show(i-1);lb.querySelector('.nx').onclick=()=>show(i+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
}
// Davner AI chat
// Add or edit dolphin facts here:
const DOLPHIN_FACTS=[
 "Dolphins sleep with half of their brain at a time, so one eye stays open while the other half rests.",
 "Every bottlenose dolphin has its own signature whistle that works a bit like a name. Dolphins use it to call each other.",
 "Dolphins use echolocation: they send out clicks and listen to the echoes to build a picture of what is around them, even fish buried in sand.",
 "A group of dolphins is called a pod, and some pods work together to herd fish into tight balls.",
 "Baby dolphins are usually born tail first, and the mother and other dolphins help it to the surface for its first breath.",
 "In Shark Bay, Australia, some dolphins wear sea sponges on their snouts to protect them while they search the seabed for food.",
 "Bottlenose dolphins can swim at roughly 30 km/h in short bursts and can leap several metres out of the water.",
 "Dolphins are mammals, so they breathe air through a blowhole on top of their heads instead of through gills.",
 "Dolphins have around 80 to 100 teeth, but they use them to grab fish and swallow it whole instead of chewing."
];
try{
  const KEY='dh-chat';
  const live=typeof AI_URL==='string'&&AI_URL.indexOf('https://')===0;
  let st={m:[],o:false};
  try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.m))st=x}catch(e){}
  const save=()=>{try{st.m=st.m.slice(-60);localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
  let last=-1;
  const fact=()=>{let k;do{k=Math.floor(Math.random()*DOLPHIN_FACTS.length)}while(k===last);last=k;return DOLPHIN_FACTS[k]};
  const reply=t=>{const s=t.toLowerCase();
    if(/dolphin|fact|porpoise|flipper/.test(s))return 'Dolphin fun fact: '+fact();
    if(/roblox/.test(s))return 'Roblox sessions cannot be requested. Please pick a different game on the Davner Gaming page.';
    if(/warframe/.test(s))return 'Warframe? Bold choice, larper. You can request it on the Davner Gaming page.';
    if(/game|gaming|session|minecraft|call of duty|halo|gta|forza|crew|garry|play/.test(s))return 'You can request a gaming session with Davner on the Davner Gaming page. Pick a game, choose 1 to 5+ hours and send a request. He will probably not pull up.';
    if(/fun/.test(s))return 'Dolphin fun fact: '+fact();
    if(/^(hi|hello|hey|yo)\b/.test(s))return 'Hello! Ask me for a dolphin fun fact.';
    if(/davner/.test(s))return 'Davner is currently sleeping. Please do not wake him.';
    if(/book|room|stay|sofa/.test(s))return 'You can send a booking request on the Book now page. The host will confirm eventually.';
    if(/thank/.test(s))return 'You are welcome. Want another dolphin fun fact?';
    return 'I am still learning. For now my specialty is dolphins, so try asking me for a dolphin fun fact.'};
  const c=document.createElement('div');c.className='chat'+(st.o?' open':'');
  c.innerHTML='<div class="cp" role="dialog" aria-label="Davner AI chat"><div class="ch"><div class="av"><img src="images/davner-ai.png" alt="">D</div><div><div class="nm"><b>Davner AI</b><span class="bt">· Beta</span></div><small class="gs'+(live?'':' off')+'">Gemini '+(live?'on':'off')+'</small></div><button class="cclr" aria-label="Clear chat">Clear</button><button class="cx" aria-label="Close chat">&times;</button></div><div class="cb" aria-live="polite"></div><div class="cf"><input placeholder="Type a message..." aria-label="Message" maxlength="200" autocomplete="off"><button disabled aria-label="Send">&rarr;</button></div></div><button class="cfab" aria-label="Chat with Davner AI"><svg class="i1" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg><svg class="i2" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.appendChild(c);
  const avEl=c.querySelector('.av'),avImg=avEl.querySelector('img');
  avImg.onload=()=>avEl.classList.add('has');avImg.onerror=()=>avImg.remove();
  if(avImg.complete&&avImg.naturalWidth)avEl.classList.add('has');
  const gs=c.querySelector('.gs');
  const setG=on=>{gs.classList.toggle('off',!on);gs.textContent='Gemini '+(on?'on':'off')};
  const body=c.querySelector('.cb'),inp=c.querySelector('.cf input'),send=c.querySelector('.cf button');
  const down=()=>{body.scrollTop=body.scrollHeight};
  const add=(txt,me,instant)=>{const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=txt;if(instant)d.style.animation='none';body.appendChild(d);down();return d};
  const bot=txt=>{st.m.push({t:txt});save();const d=document.createElement('div');d.className='msg';d.innerHTML='<span class="typing"><span></span><span></span><span></span></span>';body.appendChild(d);down();setTimeout(()=>{d.textContent=txt;down()},800+Math.random()*600)};
  let lastErr='';
  const ask=async txt=>{
    lastErr='';
    if(!live){setG(false);lastErr='No Worker URL found in script.js (AI_URL still says PASTE or does not start with https://).';return reply(txt)}
    try{
      const hist=st.m.filter(x=>x.t).slice(-8).map(x=>({role:x.me?'user':'model',text:x.t}));
      while(hist.length&&hist[0].role!=='user')hist.shift();
      const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),25000);
      const r=await fetch(AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist,page:(location.pathname.split('/').pop().replace('.html','')||'home').replace('index','home')}),signal:ctl.signal});
      clearTimeout(to);
      if(!r.ok){let d='';try{d=JSON.stringify(await r.json())}catch(e){}throw new Error('Worker said '+r.status+' '+d.slice(0,300))}
      const j=await r.json();if(!j.reply)throw new Error('Worker sent an empty reply');setG(true);return j.reply;
    }catch(e){
      setG(false);
      lastErr=e.name==='AbortError'?'Timed out waiting for the Worker.':e.name==='TypeError'?'Could not reach the Worker. Check the URL in AI_URL and ALLOWED_ORIGIN (browser blocked it).':(e.message||'Unknown error');
      return reply(txt)}
  };
  const botP=p=>{const d=document.createElement('div');d.className='msg';d.innerHTML='<span class="typing"><span></span><span></span><span></span></span>';body.appendChild(d);down();
    Promise.all([p,new Promise(r=>setTimeout(r,700))]).then(([txt])=>{st.m.push({t:txt});save();d.textContent=txt;down();
      if(AI_DEBUG&&lastErr){const e=document.createElement('div');e.className='msg dbg';e.textContent='Debug: '+lastErr;body.appendChild(e);down();lastErr=''}})};
  const submit=txt=>{txt=(txt||inp.value).trim();if(!txt)return;add(txt,true);st.m.push({t:txt,me:1});inp.value='';send.disabled=true;botP(ask(txt))};
  const start=()=>{bot('Hi, I am Davner AI. Ask me anything, or ask for a dolphin fun fact.')};
  st.m.forEach(x=>add(x.t,!!x.me,true));
  if(!st.m.length&&st.o)start();
  const toggle=()=>{const o=c.classList.toggle('open');st.o=o;save();if(o){if(!st.m.length)start();setTimeout(()=>{inp.focus({preventScroll:true});down()},350)}};
  inp.addEventListener('input',()=>{send.disabled=!inp.value.trim()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit()}});
  send.onclick=()=>submit();
  c.querySelector('.cclr').onclick=()=>{st.m=[];save();body.innerHTML='';start()};
  c.querySelector('.cfab').onclick=toggle;c.querySelector('.cx').onclick=toggle;
  addEventListener('keydown',e=>{if(e.key==='Escape'&&c.classList.contains('open'))toggle()});
}catch(e){}
