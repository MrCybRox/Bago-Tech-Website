(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page;

/* icons */
const P={bag:'M5 8h14l-1 13H6zM9 8a3 3 0 016 0',share:'M6 15a3 3 0 100-6 3 3 0 000 6zm12-7a3 3 0 100-6 3 3 0 000 6zm0 14a3 3 0 100-6 3 3 0 000 6zM8.6 10.6l6.8-4.2m-6.8 7l6.8 4.2',
video:'M3 5h18v14H3zM10 9l5 3-5 3z',thumb:'M7 11v10H3V11zm0 0l4-8c2 0 3 1 3 3l-1 4h6a2 2 0 012 2l-2 7a2 2 0 01-2 2H7',search:'M11 18a7 7 0 100-14 7 7 0 000 14zm5-2l5 5',
camera:'M3 7h4l2-3h6l2 3h4v13H3zm9 10a4 4 0 100-8 4 4 0 000 8z',pen:'M4 20l4-1L20 7l-3-3L5 16zm10-13l3 3',
rocket:'M14 4c3-2 6-2 6-2s0 3-2 6l-5 7-4-4zM9 11H5l-2 4 5 1m5-1v4l-4 2-1-5M15 9h.01M5 18l-2 3 3-2',
gem:'M6 3h12l4 6-10 12L2 9zM2 9h20M9 3l-2 6 5 12 5-12-2-6',head:'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H5a1 1 0 01-1-1zm16 0h-3v6h2a1 1 0 001-1z',
chart:'M4 20v-6m6 6V9m6 11v-8m4 8H2M3 10l6-6 5 3 7-5m-4 0h4v4',smile:'M12 22a10 10 0 100-20 10 10 0 000 20zM8 14c2 3 6 3 8 0M9 9h.01M15 9h.01',
folder:'M3 6h6l2 3h10v11H3z',trophy:'M7 4h10v5a5 5 0 01-10 0zM7 6H3c0 4 2 5 4 5m10-5h4c0 4-2 5-4 5m-5 3v4m-4 3h8l-1-3H9z',
star:'M12 2l3 6.5 7 .8-5 4.8 1.3 7L12 17.6 5.7 21l1.3-7-5-4.8 7-.8z',code:'M8 6l-6 6 6 6m8-12l6 6-6 6M14 4l-4 16',
card:'M3 5h18v14H3zM3 5l9 8 9-8',laser:'M12 2v10m0 0l-3-3m3 3l3-3M3 17h18M7 21h10M8 17l-2-2m10 2l2-2',
mail:'M3 5h18v14H3zM3 6l9 7 9-7',phone:'M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z',pin:'M12 22s7-7 7-13a7 7 0 00-14 0c0 6 7 13 7 13zm0-10a3 3 0 100-6 3 3 0 000 6z'};
const icon=n=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const LOGO=`<img src="${LOGO_MARK}" alt="">`;

/* artwork (अपनी फ़ोटो हो तो data.js में image भरें) */
const R=(x,y,w,h,f,r=10,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const T=(x,y,t,s=16,f='#fff',e='')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" fill="${f}" ${e}>${t}</text>`;
const BG=(a,b,id)=>`<defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${R(0,0,400,300,`url(#${id})`,0)}<circle cx="345" cy="35" r="90" fill="#fff" opacity=".1"/><circle cx="35" cy="280" r="110" fill="#fff" opacity=".07"/>`;
const G='rgba(255,255,255,.14)', E='stroke="rgba(255,255,255,.35)"';
const ART={
calendar:BG('#3a1c8f','#b0249c','g1')+R(60,45,280,215,G,18,E)+T(80,80,'Content calendar',18)+[...Array(20)].map((_,i)=>R(80+(i%5)*50,98+(i/5|0)*37,40,29,[1,4,7,12,18].includes(i)?['#22d3ee','#ff4fa3','#ffc24b'][i%3]:'rgba(255,255,255,.18)',7)).join(''),
tiktok:BG('#0d0b24','#5b21b6','g2')+R(135,22,130,256,'#08071a',24,E)+R(145,38,110,224,'#7c2cff',14)+'<circle cx="200" cy="125" r="34" fill="#fff" opacity=".92"/><path d="M190 107l30 18-30 18z" fill="#7c2cff"/>'+R(154,205,74,9,'#fff',4)+R(154,220,52,9,'#22d3ee',4)+R(154,236,92,18,'#ff4fa3',9)+[120,155,190].map(y=>`<circle cx="241" cy="${y+10}" r="8" fill="#fff" opacity=".7"/>`).join(''),
fbads:BG('#123a9c','#6d28d9','g3')+[0,1].map(i=>R(55+i*155,55+i*22,135,190,'#fff',14)+R(68+i*155,93+i*22,109,88,i?'#ff4fa3':'#22d3ee',8)+`<circle cx="${80+i*155}" cy="${74+i*22}" r="9" fill="#4c1fd6"/>`+R(96+i*155,70+i*22,60,7,'#c9c5e8',3)+R(68+i*155,191+i*22,90,8,'#c9c5e8',4)+R(68+i*155,207+i*22,109,24,'#4c1fd6',7)+T(96+i*155,224+i*22,'Shop now',12)).join(''),
gads:BG('#0b3b5c','#4c1fd6','g4')+R(45,50,310,40,'#fff',20)+'<circle cx="70" cy="69" r="7" fill="none" stroke="#4c1fd6" stroke-width="3"/><path d="M75 74l6 6" stroke="#4c1fd6" stroke-width="3"/>'+T(90,75,'best cafe near me',15,'#342b66')+R(45,108,310,145,G,16,E)+T(64,136,'Sponsored',12,'#ffc24b')+R(64,150,200,13,'#fff',5)+R(64,172,260,8,'rgba(255,255,255,.5)',4)+R(64,188,220,8,'rgba(255,255,255,.5)',4)+R(64,212,90,24,'#22d3ee',12)+T(93,229,'Call',13,'#07203a'),
reel:BG('#8a1c6b','#3b1fd6','g5')+R(75,95,185,120,'#0d0b24',20,E)+R(100,77,60,24,'#0d0b24',8)+'<circle cx="168" cy="155" r="46" fill="#1d1a44" stroke="#fff" stroke-width="5"/><circle cx="168" cy="155" r="25" fill="#22d3ee"/><circle cx="160" cy="147" r="8" fill="#fff" opacity=".8"/><circle cx="237" cy="116" r="7" fill="#ff4f6a"/>'+R(270,60,75,130,G,14,E)+'<path d="M298 108l26 16-26 16z" fill="#fff"/>',
writing:BG('#14505c','#5b21b6','g6')+'<g transform="rotate(-5 200 150)">'+R(100,35,200,235,'#fff',12)+R(122,62,130,15,'#4c1fd6',5)+[95,113,131,149,185,203,221].map((y,i)=>R(122,y,[155,140,160,95,150,162,110][i],7,'#c9c5e8',3)).join('')+R(122,163,70,9,'#ff4fa3',3)+'</g><path d="M290 225l60-90 20 13-60 90-24 12z" fill="#ffc24b"/>',
brand:BG('#2b145e','#c026d3','g7')+'<g transform="rotate(-12 150 150)">'+R(60,80,200,115,'#fff')+'<path d="M118 108l24 14v28l-24 14-24-14v-28z" fill="#7c2cff"/>'+R(94,176,120,8,'#2b145e',4)+'</g><g transform="rotate(10 260 190)">'+R(170,140,190,110,'#0b0924')+'<circle cx="265" cy="195" r="30" fill="none" stroke="#22d3ee" stroke-width="10"/></g>',
web:BG('#0b2a6b','#6d28d9','g9')+R(45,40,310,220,'#0b0924',16,E)+'<circle cx="68" cy="62" r="5" fill="#ff6b81"/><circle cx="85" cy="62" r="5" fill="#ffc24b"/><circle cx="102" cy="62" r="5" fill="#46d39a"/>'+R(62,80,276,2,'rgba(255,255,255,.15)',1)+R(72,98,120,12,'#22d3ee',5)+R(72,120,170,9,'#a855f7',4)+R(72,138,140,9,'rgba(255,255,255,.35)',4)+R(72,156,160,9,'rgba(255,255,255,.35)',4)+R(72,184,80,26,'#ec4899',13)+R(250,98,78,100,G,12,E)+'<path d="M276 136l-14 14 14 14m26-28l14 14-14 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'+R(72,222,256,14,'rgba(255,255,255,.12)',6),
shopify:BG('#0f5a45','#5b21b6','g0')+R(95,105,150,135,'#fff',18)+'<path d="M135 125v-22a35 35 0 0170 0v22" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M158 166l14 14 28-32" fill="none" stroke="#0f5a45" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'+R(262,60,95,86,'#fff',12)+R(270,68,79,44,'#22d3ee',8)+R(270,120,50,8,'#c9c5e8',4)+R(270,132,34,8,'#7c2cff',4)+R(262,160,95,86,'#fff',12)+R(270,168,79,44,'#ec4899',8)+R(270,220,50,8,'#c9c5e8',4)+R(270,232,34,8,'#7c2cff',4),
report:BG('#101042','#0e7490','g8')+R(50,45,300,215,G,18,E)+T(72,80,'Monthly report',18)+[50,75,65,100,90,130].map((h,i)=>R(78+i*43,235-h,26,h,i%2?'#a855f7':'#22d3ee',6)).join('')+'<path d="M91 170L134 148L177 155L220 122L263 128L306 92" fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linecap="round"/>'};
let uid=0;
const art=p=>p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)}">`:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.title)}">${(ART[p.art]||ART.report).replace(/(id="|url\(#)(g\d)/g,'$1$2-'+(++uid))}</svg>`;

/* header + footer */
const PAGES=[['index','Home'],['about','About'],['services','Services'],['portfolio','Portfolio'],['blog','Blog'],['contact','Contact']];
const links=()=>PAGES.map(([f,n])=>`<li><a href="${f}.html"${f===page?' aria-current="page"':''}>${n}</a></li>`).join('');
const brand=`<a class="brand" href="index.html" aria-label="${esc(SITE.name)} home"><img src="${LOGO_FULL}" alt="${esc(SITE.name)}"></a>`;
document.body.insertAdjacentHTML('afterbegin',`<div class="aurora"><i></i><i></i><i></i></div><canvas id="stars"></canvas><div id="bar"></div>
<header><nav class="wrap nav glass">${brand}<ul class="links">${links()}</ul><a class="btn primary" href="contact.html">Contact us</a><button class="burger" aria-label="Menu" aria-expanded="false">☰</button></nav></header>`);
const wp=(y,h)=>{let d=`M0 ${y}`;for(let x=0;x<2400;x+=600)d+=`C${x+150} ${y-h} ${x+450} ${y+h} ${x+600} ${y}`;return d};
const layer=(c,y,h)=>`<svg class="${c}" viewBox="0 0 2400 160" preserveAspectRatio="none"><path class="fill" d="${wp(y,h)}V160H0z"/><path class="line" d="${wp(y,h)}"/></svg>`;
const wave=`<div class="waves" aria-hidden="true"><svg width="0" height="0"><defs><linearGradient id="wg" x2="1"><stop stop-color="#7c3aed"/><stop offset=".25" stop-color="#ec4899"/><stop offset=".5" stop-color="#7c3aed"/><stop offset=".75" stop-color="#22d3ee"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs></svg>${layer('w1',70,55)}${layer('w2',95,48)}${layer('w3',120,34)}</div>`;
document.body.insertAdjacentHTML('beforeend',`<footer>${wave}<div class="wrap"><div class="cols">
<div>${brand}<p>${esc(SITE.tagline)}</p></div><div><h4>Quick links</h4><ul>${links()}</ul></div>
<div><h4>Follow us</h4><div class="social">${Object.entries(SITE.socials).map(([n,u])=>`<a href="${esc(u)}" aria-label="${n}" title="${n}">${{Facebook:'f',YouTube:'▶',Instagram:'ig',TikTok:'tt',LinkedIn:'in',X:'X'}[n]||n[0]}</a>`).join('')}</div></div>
<div><h4>Subscribe</h4><p>Get updates and offers.</p><form class="sub" id="sub"><input type="email" required placeholder="Enter your email" aria-label="Your email"><button class="btn primary" aria-label="Subscribe">➤</button></form></div>
</div><div class="copy">© ${new Date().getFullYear()} ${esc(SITE.name)}. All rights reserved.</div></div></footer>`);
const burger=$('.burger');burger.onclick=()=>burger.setAttribute('aria-expanded',$('.links').classList.toggle('open'));
$('#sub').onsubmit=e=>{e.preventDefault();location.href=`mailto:${SITE.email}?subject=Subscribe&body=${encodeURIComponent('Please add me: '+$('#sub input').value)}`};
$$('[data-logo]').forEach(e=>e.innerHTML=LOGO);$$('[data-name]').forEach(e=>e.textContent=SITE.name);$$('[data-tag]').forEach(e=>e.textContent=SITE.tagline);
$$('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)));

/* WhatsApp side button */
document.body.insertAdjacentHTML('beforeend',`<div class="wa"><div class="wa-box glass" id="wa-box" hidden><b>Chat on WhatsApp</b><p>Hi! How can we help you?</p><textarea id="wa-msg" rows="3" aria-label="Your message">Hello ${esc(SITE.name)}, I would like to know about your services.</textarea><button class="btn wa-send">Open WhatsApp</button><small id="wa-note" role="status"></small></div><button class="wa-btn" aria-label="Chat on WhatsApp" aria-expanded="false" aria-controls="wa-box"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" d="M16 4a12 12 0 00-10.3 18.100L4 28l6.100-1.600A12 12 0 1016 4z"/><path fill="#fff" d="M12 10.500c.6-.4 1.300-.3 1.600.3l1.200 2.700-1.100 1.500c1.100 2.200 2.700 3.700 4.900 4.700l1.300-1.400 2.700 1.300c0 1.700-1.400 2.900-3 2.900-4.600-.4-9.200-5-9.400-9.200 0-1.200.8-2.300 1.800-2.800z"/></svg></button></div>`);
const waBox=$('#wa-box'),waBtn=$('.wa-btn');
waBtn.onclick=()=>{waBox.hidden=!waBox.hidden;waBtn.setAttribute('aria-expanded',!waBox.hidden)};
$('.wa-send').onclick=()=>{if(!SITE.whatsapp){$('#wa-note').textContent='WhatsApp number is not set yet. Add it in assets/data.js.';return}open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent($('#wa-msg').value)}`,'_blank','noopener')};

/* home service cards */
const hs=$('#home-services');
if(hs)hs.innerHTML=SITE.services.map((s,i)=>`<a class="card glass spot tilt svc" href="services.html?s=${i}">${icon(s.icon)}<h3>${esc(s.name)}</h3><p>${esc(s.short)}</p></a>`).join('')+`<a class="card glass spot tilt svc ask" href="contact.html">${icon('rocket')}<h3>Need a mix?</h3><p>Tell us your goal and we will plan it.</p></a>`;

/* portfolio cards + popup */
const workCard=(p,i)=>`<button class="work glass" data-i="${i}"><div class="pic">${art(p)}</div><div class="cap"><b>${esc(p.title)}</b><small>${esc(p.cat)}</small></div></button>`;
document.body.insertAdjacentHTML('beforeend','<dialog id="pop"><button class="round close" aria-label="Close">✕</button><div></div></dialog>');
const pop=$('#pop'),show=h=>{pop.lastElementChild.innerHTML=h;pop.showModal()};
$('.close',pop).onclick=()=>pop.close();pop.onclick=e=>{if(e.target===pop)pop.close()};
const openWork=i=>{const p=SITE.projects[i];show(`<div class="pic">${art(p)}</div><div class="in"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><a class="btn primary" href="contact.html">Order something like this</a></div>`)};
document.addEventListener('click',e=>{const w=e.target.closest('[data-i]');if(w)openWork(w.dataset.i)});
const strip=$('#home-work');if(strip)strip.innerHTML=SITE.projects.slice(0,4).map(workCard).join('');
const all=$('#all-work');
if(all){const cats=['All',...new Set(SITE.projects.map(p=>p.cat))];
 $('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${esc(c)}</button>`).join('');
 const draw=c=>all.innerHTML=SITE.projects.map((p,i)=>c==='All'||p.cat===c?workCard(p,i):'').join('');
 $$('#filters button').forEach(b=>b.onclick=()=>{$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));draw(b.textContent)});draw('All')}

/* stats */
const st=$('#stats');
if(st){st.innerHTML=SITE.stats.map(([n,s,l,i])=>`<div class="stat">${icon(i)}<div><b data-n="${n}" data-s="${s}">${n}${s}</b><small>${esc(l)}</small></div></div>`).join('');
 new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting||calm)return;o.disconnect();const t0=performance.now();
  const run=t=>{const k=Math.min((t-t0)/1600,1),q=1-(1-k)**3;$$('b',st).forEach(b=>{const n=+b.dataset.n;b.textContent=(n*q).toFixed(n%1?1:0)+b.dataset.s});if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)},{threshold:.4}).observe(st)}

/* team */
const team=$('#team');
if(team)team.innerHTML=SITE.team.map(m=>`<article class="member card glass spot tilt"><div class="photo">${m.image?`<img src="${esc(m.image)}" alt="${esc(m.name)}">`:'<svg viewBox="0 0 200 216" role="img" aria-label="Photo placeholder"><circle cx="100" cy="80" r="38" fill="rgba(255,255,255,.24)"/><path d="M28 216c4-54 36-82 72-82s68 28 72 82z" fill="rgba(255,255,255,.2)"/></svg>'}</div><h3>${esc(m.name)}</h3><span class="role">${esc(m.role)}</span></article>`).join('');

/* services */
const tabs=$('#tabs');
if(tabs){const S=SITE.services,panel=$('#panel');
 tabs.innerHTML=S.map((s,i)=>`<button role="tab" class="glass" data-s="${i}">${icon(s.icon)}${esc(s.name)}</button>`).join('');
 const pick=i=>{const s=S[i];$$('button',tabs).forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  panel.innerHTML=`<h2>${esc(s.name)}</h2><p>${esc(s.text)}</p><ul>${s.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>Typical time: <b>${esc(s.time)}</b></p><br><a class="btn primary" href="contact.html?service=${i}">Ask for a quote</a>${icon(s.icon)}`;
  panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap')};
 $$('button',tabs).forEach((b,i)=>b.onclick=()=>pick(i));const w=+new URLSearchParams(location.search).get('s')||0;pick(S[w]?w:0)}

/* blog */
const list=$('#posts');
if(list){const B=SITE.posts;
 const read=i=>{const p=B[i];show(`<div class="pic">${art(p)}</div><div class="in"><h3>${esc(p.title)}</h3>${p.body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`)};
 const f=$('#featured');f.innerHTML=`<div class="pic">${art(B[0])}</div><div class="in"><h2>${esc(B[0].title)}</h2><p>${esc(B[0].body[0])}</p><small>${esc(B[0].cat)}, ${B[0].mins} min read</small></div>`;f.onclick=()=>read(0);
 const draw=q=>{const h=B.map((p,i)=>i&&(p.title+p.cat).toLowerCase().includes(q)?`<button class="work glass" data-p="${i}"><div class="pic">${art(p)}</div><div class="cap"><b>${esc(p.title)}</b><small>${esc(p.cat)}, ${p.mins} min read</small></div></button>`:'').join('');
  list.innerHTML=h||'<p>No article matches. Try another word.</p>'};
 list.onclick=e=>{const c=e.target.closest('[data-p]');if(c)read(c.dataset.p)};
 $('#search').oninput=e=>draw(e.target.value.toLowerCase().trim());draw('')}

/* contact */
const cf=$('#contact-form');
if(cf){const want=+new URLSearchParams(location.search).get('service')||0;
 $('#svc').innerHTML=SITE.services.map((s,i)=>`<label><input type="radio" name="service" value="${esc(s.name)}" ${i===want?'checked':''}><span>${esc(s.name)}</span></label>`).join('');
 $('#c-mail').textContent=SITE.email;$('#c-phone').textContent=SITE.phone;$('#c-addr').textContent=SITE.address;
 cf.onsubmit=e=>{e.preventDefault();const d=new FormData(cf),via=e.submitter.value;
  const msg=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\n\n${d.get('message')}`,note=$('#note');
  if(via==='wa'){if(!SITE.whatsapp){note.textContent='WhatsApp number is not set yet. Add it in assets/data.js, or send by email.';return}open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`,'_blank','noopener')}
  else location.href=`mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(msg)}`;
  note.textContent='Your message is ready. Press send in the app that opens.'}}

/* cursor glow + 3D tilt */
document.addEventListener('pointermove',e=>{const c=e.target.closest('.spot');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
 if(c.classList.contains('tilt')&&!calm)c.style.transform=`perspective(700px) rotateX(${(.5-y/r.height)*9}deg) rotateY(${(x/r.width-.5)*9}deg)`});
$$('.tilt').forEach(c=>c.onpointerleave=()=>c.style.transform='');

/* scroll bar + reveal */
addEventListener('scroll',()=>$('#bar').style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%',{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(e=>io.observe(e));

/* particles */
const cv=$('#stars'),cx=cv.getContext('2d');let W,H,D=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;D=[...Array(Math.min(70,W/18|0))].map(()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.7+.4,s:Math.random()*.25+.05}));paint()};
function paint(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(190,160,255,.55)';D.forEach(d=>{cx.beginPath();cx.arc(d.x,d.y,d.r,0,7);cx.fill()})}
addEventListener('resize',size);size();
if(!calm)(function f(){D.forEach(d=>{d.y-=d.s;if(d.y<0)d.y=H});paint();requestAnimationFrame(f)})();
})();
