{
/* Codice comune alle due lingue: i testi arrivano da data.<lingua>.js (T, ROOMS, EV, GROUPS, R, S, …). */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wide=()=>matchMedia('(min-width:1000px)').matches;
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';

/* ---------- icone a tratto (24×24) ---------- */
const IC={
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
pan:'<circle cx="10" cy="13" r="6"/><path d="M16 13h5"/><path d="M8 4c0 1 1 1.5 1 2.5M11 3c0 1 1 1.5 1 2.5"/>',
spray:'<path d="M9 9h6v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V9Z"/><path d="M10 9V6h4v3M14 6h2.5M19 4.5v.01M19 7.5v.01M21 6v.01"/>',
window:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M4 12h16"/>',
oven:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/><rect x="7" y="12" width="10" height="5" rx="1"/>',
hob:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="12" r="2.5"/><circle cx="15.5" cy="12" r="3"/>',
micro:'<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6" y="8" width="9" height="8" rx="1"/><path d="M18 9v.01M18 12v.01"/>',
fridge:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 10h14M8.5 6v2M8.5 13v3"/>',
dish:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M8 5.5h.01M8 12.5h8M8 16h8"/>',
washer:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.5" r="4.5"/><path d="M7 6.5h.01M10 6.5h.01"/>',
floor:'<path d="M3 15 12 9l9 6-9 6-9-6Z"/><path d="m7.5 12 9 6M16.5 12l-9 6"/>',
wood:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.3h18M3 14.6h18M10 4v5.3M15 9.3v5.3M8 14.6V20"/>',
brick:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 9.7h18M3 14.3h18M8 5v4.7M16 5v4.7M12 9.7v4.6M8 14.3V19M16 14.3V19"/>',
stone:'<path d="M4 17 6.5 8 12 4.5l6.5 4L20 17l-5 3H8l-4-3Z"/><path d="m9 10 3 2 3-1"/>',
shield:'<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="M12 9v6M9 12h6"/>',
bottle:'<path d="M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3V3Z"/><path d="M8 14h8"/>',
shirt:'<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/>',
soap:'<rect x="4" y="10" width="16" height="10" rx="3"/><circle cx="9" cy="6" r="1.8"/><circle cx="14.5" cy="4.5" r="1.2"/><path d="M8 15h8"/>',
bucket:'<path d="M5 9h14l-1.5 11h-11L5 9Z"/><path d="M5 9a7 4 0 0 1 14 0"/>',
spots:'<circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="7.5" r="2"/><circle cx="14.5" cy="16" r="3.5"/><circle cx="6" cy="17.5" r="1.5"/>',
grid:'<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 12h16M12 4v16"/>',
drain:'<circle cx="12" cy="12" r="8"/><path d="M8 10h8M7.5 14h9"/>',
fork:'<path d="M7 3v6a2 2 0 0 0 4 0V3M9 11v10M16 3c-1.7 0-3 2-3 5s1.3 4 3 4v9"/>',
ring:'<circle cx="12" cy="15" r="6"/><path d="m9 5 3-2 3 2-3 3.5L9 5Z"/>',
glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 13l1.5-6M21 13l-1.5-6"/>',
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
board:'<rect x="3" y="6" width="15" height="13" rx="2"/><path d="M18 10.5h1.5a1.5 1.5 0 0 1 0 3H18"/>',
sponge:'<rect x="3" y="8" width="18" height="10" rx="2.5"/><path d="M3 12h18M7 15h.01M11 15.5h.01M15 15h.01M18 15.5h.01"/>',
pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6Z"/><path d="M2 10h2M20 10h2M9 6.5c0-1 1-1 1-2.5M14 6.5c0-1 1-1 1-2.5"/>',
hood:'<path d="M9 3h6v6l6 5H3l6-5V3Z"/><path d="M7 18v.01M12 18v.01M17 18v.01"/>',
flask:'<path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 14h9"/>'
};
const CI={anticalcare:'drop',sgrassatore:'pan',multiuso:'spray',vetri:'window',bicarbonato:'oven',induzione:'hob',microonde:'micro',frigorifero:'fridge','lavastoviglie-filtro':'dish',gres:'floor',parquet:'wood',cotto:'brick',marmo:'stone','quando-disinfettare':'shield',alcol70:'bottle',perossido:'bottle',candeggina:'bottle',percarbonato:'shirt',marsiglia:'soap',soda:'bucket',guarnizione:'washer',muffa:'spots',fughe:'grid',scarichi:'drain',argento:'fork',gioielli:'ring',occhiali:'glasses',schermi:'phone',taglieri:'board',spugne:'sponge',pentole:'pot',cappa:'hood',profumo:'flask'};
const GI={calcare:'drop',pulizia:'spray',cucina:'pan',pavimenti:'floor',disinfezione:'shield',bucato:'shirt',problemi:'spots',oggetti:'ring'};

/* ---------- mattoni ---------- */
const ico=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const chev='<span class="chev" aria-hidden="true">'+ico('<path d="m6 9 6 6 6-6"/>')+'</span>';
const list=a=>a&&a.length?'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
const src=keys=>'<ol class="src">'+keys.map(k=>{const s=S[k];return s?'<li><a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+s.t+'</a></li>':''}).join('')+'</ol>';
const table=(head,rows,cls='')=>'<div class="tbl"><table class="'+cls+'"><thead><tr>'+head.map(h=>'<th'+(h.startsWith('#')?' class="num"':'')+'>'+h.replace(/^#/,'')+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(head[i].startsWith('#')?' class="num"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const more=(title,body)=>'<details class="more"><summary>'+title+chev+'</summary><div>'+body+'</div></details>';
const tag=ev=>'<span class="tag ev '+ev+'">'+EV[ev]+'</span>';
const facts=q=>q?'<dl class="facts">'+[[T.dose,q[0]],[T.posa,q[1]],[T.keeps,q[2]],[T.cost,q[3]]].filter(([k,v])=>v&&v!=='—').map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>':'';
const fmt=(x,d=0)=>x.toLocaleString(LOCALE,{maximumFractionDigits:d});

/* ---------- scheda ---------- */
function card(r){
 const q=Q[r.id];
 return '<details class="card" name="ricetta" id="'+r.id+'" data-rooms="'+r.rooms.join(' ')+'" data-ev="'+r.ev+'">'+
 '<summary><span class="cico" aria-hidden="true">'+ico(IC[CI[r.id]]||IC.spray)+'</span><span class="ttl">'+r.t+'</span>'+chev+
 '<span class="sub">'+(q?q[0]:r.s)+'</span><span class="meta">'+tag(r.ev)+'<span class="rm">'+r.rooms.map(k=>ROOMS[k]).join(', ')+'</span></span></summary>'+
 '<div class="body">'+
 '<p class="verdict">'+r.v+'</p>'+
 '<p class="evl">'+tag(r.ev)+'<span>'+EVD[r.ev]+' <a href="#prove">'+T.levels+'</a></span></p>'+
 facts(q)+
 more(T.why,'<p>'+r.why+'</p>')+
 (r.extra||'')+
 (r.ing?'<h3>'+T.ingredients+'</h3>'+table([T.ingredient,'500 ml',T.litre],r.ing,'ing'):'')+
 (r.steps?'<h3>'+T.prep+'</h3><ol class="steps">'+r.steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'')+
 '<h3>'+T.howto+'</h3><p>'+r.use+'</p>'+
 '<div class="cols"><div class="yes"><h4>'+ico('<path d="m5 12 5 5 9-10"/>')+T.useOn+'</h4>'+list(r.yes)+'</div><div class="no"><h4>'+ico('<path d="M6 6l12 12M18 6 6 18"/>')+T.notOn+'</h4>'+list(r.no)+'</div></div>'+
 '<div class="warn"><h4>'+T.safety+'</h4>'+list(r.safe)+'</div>'+
 (r.keep&&r.keep!=='—'?'<h3>'+T.storage+'</h3><p>'+r.keep+'</p>':'')+
 (r.cost?'<h3>'+T.cost+'</h3>'+table([T.item,'#'+T.diy,'#'+T.commercial],r.cost,'stack')+(r.costNote?'<p class="muted">'+r.costNote+'</p>':''):'')+
 more(T.sources+' ('+r.src.length+')',src(r.src))+
 '<div class="rooms"><span class="muted">'+T.moreFor+'</span>'+r.rooms.map(k=>'<button type="button" class="chip sm" data-goroom="'+k+'">'+ROOMS[k]+'</button>').join('')+'</div>'+
 '<button type="button" class="btn close">'+T.close+'</button>'+
 '</div></details>';
}
const byId=Object.fromEntries(R.map(r=>[r.id,r]));
$('#list').innerHTML=GROUPS.map(([g,label,ids])=>{const ok=ids.filter(id=>byId[id]);return ok.length?'<div class="grp" id="g-'+g+'" data-g="'+g+'"><h3 class="gh">'+ico(IC[GI[g]])+label+'</h3><div class="cards">'+ok.map(id=>card(byId[id])).join('')+'</div></div>':''}).join('');

/* ---------- anticalcare: usi della soluzione madre, a spunte ---------- */
let usi=['superfici'];try{const u=JSON.parse(localStorage.getItem('pfd-usi')||'null');if(Array.isArray(u))usi=u.filter(k=>CU.some(x=>x.k===k));}catch(e){}
function renderUses(){
 const box=document.querySelector('[data-uses]');if(!box)return;
 const sel=CU.filter(u=>usi.includes(u.k));
 const tot=sel.reduce((s,u)=>s+u.stock,0);
 box.innerHTML='<div class="uses"><p class="uses-q">'+T.usesQ+'</p><div class="chips wrapc">'+CU.map(u=>'<button type="button" class="chip" data-use="'+u.k+'" aria-pressed="'+usi.includes(u.k)+'">'+u.s+'</button>').join('')+'</div>'+
 (sel.length?'<p class="uses-tot">'+T.total(fmt(tot),fmt(tot*.2))+'</p><div class="use-list">'+sel.map(u=>'<div class="use" id="use-'+u.k+'"><div class="use-h"><b>'+u.n+'</b>'+tag(u.ev)+'</div>'+
  '<p class="use-dose"><span class="pct">'+fmt(u.c)+'%</span><span>'+(u.water?T.stockMix(fmt(u.stock),fmt(u.water)):fmt(u.stock)+' ml, '+T.stockPure)+'<br><span class="muted">'+T.powder(fmt(u.c*(u.stock+u.water)/100))+'</span></span></p>'+
  '<p>'+u.how+'</p><p class="muted"><b>'+T.freq+':</b> '+u.freq+'. '+T.sources+': '+u.src.map(k=>{const t=S[k].t.split(/[:(]/)[0].trim();return L(k,t.length>48?t.slice(0,46).trim()+'…':t)}).join('; ')+'</p></div>').join('')+'</div>':'<p class="muted">'+T.noneUse+'</p>')+'</div>';
}
renderUses();
document.addEventListener('click',e=>{const b=e.target.closest('[data-use]');if(!b)return;const k=b.dataset.use;usi=usi.includes(k)?usi.filter(x=>x!==k):[...usi,k];try{localStorage.setItem('pfd-usi',JSON.stringify(usi))}catch(x){}renderUses();});

/* ---------- tabelle fisse e legenda ---------- */
for(const [id,head,rows,cls] of TABLES){const el=$('#'+id);if(el)el.innerHTML=table(head,rows,cls);}
{const t=TABLES.find(x=>x[0]==='t-prove');if(t)$('#t-prove').innerHTML='<ul class="mlist legend">'+t[2].map(r=>'<li class="mr">'+r[0]+'<span>'+r[1]+'</span></li>').join('')+'</ul>';}

/* ---------- filtri e ricerca ---------- */
const state={room:'all',ev:'all',q:''};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const cards=[...document.querySelectorAll('details.card')];
const text=new Map(cards.map(c=>[c,norm(c.textContent)]));
const match=(c,room,ev,words)=>(room==='all'||c.dataset.rooms.split(' ').includes(room))&&(ev==='all'||c.dataset.ev===ev)&&words.every(w=>text.get(c).includes(w));
function apply(){
 const words=norm(state.q).split(/\s+/).filter(Boolean);
 let n=0;
 for(const c of cards){const ok=match(c,state.room,state.ev,words);c.hidden=!ok;if(ok)n++;}
 for(const g of document.querySelectorAll('.grp'))g.hidden=!g.querySelector('details.card:not([hidden])');
 for(const b of document.querySelectorAll('.chip[data-room]'))b.querySelector('.n').textContent=cards.filter(c=>match(c,b.dataset.room,state.ev,words)).length;
 $('#count').textContent=n===cards.length?n+' '+T.recipes:n+' '+T.of+' '+cards.length;
 $('#empty').style.display=n?'none':'block';
 $('.search').classList.toggle('has',!!state.q);
 try{localStorage.setItem('pfd-filtri',JSON.stringify({room:state.room,ev:state.ev}))}catch(e){}
}
function press(group,val){for(const b of document.querySelectorAll('.chip[data-'+group+']'))b.setAttribute('aria-pressed',String(b.dataset[group]===val))}
function resetAll(){state.room='all';state.ev='all';state.q='';$('#q').value='';press('room','all');press('ev','all');apply();}
document.addEventListener('click',e=>{
 const b=e.target.closest('.chip[data-room],.chip[data-ev]');if(!b)return;
 if(b.dataset.room){state.room=b.dataset.room;press('room',state.room)}
 if(b.dataset.ev){state.ev=state.ev===b.dataset.ev?'all':b.dataset.ev;press('ev',state.ev)}
 apply();
 if(wide())scrollTo({top:$('#ricette').getBoundingClientRect().top+scrollY-16,behavior:smooth()});
});
$('#q').addEventListener('input',e=>{state.q=e.target.value;apply();});
$('#clear').addEventListener('click',()=>{$('#q').value='';state.q='';apply();$('#q').focus();});
$('#reset').addEventListener('click',resetAll);
try{const f=JSON.parse(localStorage.getItem('pfd-filtri')||'{}');if(f.room&&(f.room==='all'||ROOMS[f.room]))state.room=f.room;if(f.ev&&(f.ev==='all'||EV[f.ev]))state.ev=f.ev;}catch(e){}
press('room',state.room);press('ev',state.ev);apply();

/* ---------- apertura delle schede ---------- */
const topOff=()=>wide()?16:$('.side').offsetHeight+8;
function reveal(el){const y=el.getBoundingClientRect().top;if(y<topOff()||y>innerHeight*.6)scrollTo({top:scrollY+y-topOff(),behavior:smooth()});}
for(const c of cards)c.addEventListener('toggle',()=>{if(c.open)requestAnimationFrame(()=>reveal(c));});
document.addEventListener('click',e=>{const b=e.target.closest('.close');if(!b)return;const c=b.closest('details.card');c.open=false;reveal(c);});
function openId(id){
 let use=null;if(ALIAS[id]){use=ALIAS[id][1];id=ALIAS[id][0];}
 const el=id&&document.getElementById(id);
 if(el&&el.tagName==='SECTION'){const d=el.querySelector(':scope>details.sect');if(!d)return false;d.open=true;requestAnimationFrame(()=>scrollTo({top:el.getBoundingClientRect().top+scrollY-topOff(),behavior:smooth()}));return true;}
 if(!el||el.tagName!=='DETAILS')return false;
 if(el.hidden)resetAll();
 if(use&&!usi.includes(use)){usi=[...usi,use];renderUses();}
 el.open=true;
 requestAnimationFrame(()=>{const t=use&&document.getElementById('use-'+use);reveal(t||el);});
 return true;
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(openId(a.getAttribute('href').slice(1)))e.preventDefault();});
addEventListener('hashchange',()=>openId(location.hash.slice(1)));openId(location.hash.slice(1));

/* stanze dentro la scheda: applicano il filtro */
document.addEventListener('click',e=>{const b=e.target.closest('[data-goroom]');if(!b)return;state.room=b.dataset.goroom;state.ev='all';state.q='';$('#q').value='';press('room',state.room);press('ev','all');apply();const c=b.closest('details.card');if(c)c.open=false;scrollTo({top:$('#ricette').getBoundingClientRect().top+scrollY-topOff(),behavior:smooth()});});

/* torna su */
const up=$('#up');addEventListener('scroll',()=>up.classList.toggle('show',scrollY>900),{passive:true});
up.addEventListener('click',()=>scrollTo({top:0,behavior:smooth()}));

/* indice laterale: evidenzia la sezione in vista */
{const links=[...document.querySelectorAll('.toc a')];const secs=links.map(a=>document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){for(const a of links)a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id);}},{rootMargin:'-20% 0px -70% 0px'});
 secs.forEach(s=>io.observe(s));}

/* ---------- calcolatore di diluizioni ---------- */
const num=v=>parseFloat(String(v).replace(',','.'));
let mode='liq';
$('#presets').innerHTML=PRE.map((p,i)=>'<button type="button" class="chip" data-pre="'+i+'" aria-pressed="false">'+p[0]+'</button>').join('');
function setMode(m){mode=m;for(const b of document.querySelectorAll('.segb[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===m));$('#f-from').hidden=m==='pol';calc();}
function calc(){
 const from=num($('#c-from').value),to=num($('#c-to').value),vol=num($('#c-vol').value);
 const out=$('#c-out'),note=$('#c-note');note.textContent='';
 if(!(to>0)||!(vol>0)||(mode==='liq'&&!(from>0))){out.innerHTML='<span class="muted">'+T.enterVals+'</span>';return;}
 if(mode==='liq'){
  if(to>=from){out.innerHTML='<b>'+T.targetLower+'</b>';return;}
  const p=vol*to/from;
  out.innerHTML=T.liqOut(fmt(p,p<10?1:0),fmt(vol),fmt(vol-p));note.textContent=T.formulaLiq;
 }else{
  const g=vol*to/100;
  out.innerHTML=T.polOut(fmt(g,g<10?1:0),fmt(vol));note.textContent=T.formulaPol;
 }
}
document.addEventListener('click',e=>{
 const s=e.target.closest('.segb[data-mode]');if(s){setMode(s.dataset.mode);return;}
 const b=e.target.closest('[data-pre]');if(!b)return;
 const p=PRE[b.dataset.pre];for(const x of document.querySelectorAll('[data-pre]'))x.setAttribute('aria-pressed',String(x===b));
 if(p[1]==='liq')$('#c-from').value=p[2];$('#c-to').value=p[3];$('#c-vol').value=p[4];setMode(p[1]);
});
for(const id of ['c-from','c-to','c-vol'])$('#'+id).addEventListener('input',()=>{for(const x of document.querySelectorAll('[data-pre]'))x.setAttribute('aria-pressed','false');calc();});
setMode('liq');

/* ---------- guida per materiale ---------- */
const MK=Object.keys(MAT);
let matSel=MK[0];
try{const m=localStorage.getItem('pfd-mat');if(MAT[m])matSel=m;}catch(e){}
$('#mat-sel').innerHTML=MK.map(k=>'<option value="'+k+'">'+MAT[k].n+'</option>').join('');
function showMat(k){
 matSel=k;try{localStorage.setItem('pfd-mat',k)}catch(e){}
 $('#mat-sel').value=k;
 const m=MAT[k];
 const rows=m.r.map(([prod,v,why])=>'<li class="mr '+v+'"><span class="mv">'+VERD[v]+'</span><span><b>'+prod+'</b><br><span class="muted">'+why+'</span></span></li>').join('');
 $('#mat-out').innerHTML='<p class="mat-tip">'+m.tip+'</p><ul class="mlist two">'+rows+'</ul>'+(m.src?'<p class="muted">'+T.sources+': '+m.src.map(s=>L(s,S[s].t.split(',')[0])).join(', ')+'</p>':'');
}
$('#mat-sel').addEventListener('change',e=>showMat(e.target.value));
showMat(matSel);

/* ---------- manutenzione ---------- */
let done={};try{done=JSON.parse(localStorage.getItem('pfd-fatto')||'{}')}catch(e){}
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d;};
const dstr=d=>d.toLocaleDateString(LOCALE,{day:'numeric',month:'short',year:'numeric'});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parseIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
function renderMnt(){
 const h=$('#durezza').value;$('#durezza-nota').textContent=DUR[h];
 $('#mnt').innerHTML='<div class="mgrid">'+MNT.map(t=>{
  const every=t.calc?t.d[h]:t.d;
  const last=done[t.id]?parseIso(done[t.id]):null;
  let st='<span class="st new">'+T.never+'</span>',next='';
  if(last){const nx=new Date(last);nx.setDate(nx.getDate()+every);const left=Math.round((nx-today())/864e5);
   st=left<0?'<span class="st late">'+T.overdue(-left)+'</span>':left<=7?'<span class="st soon">'+(left===0?T.dueToday:T.inDays(left))+'</span>':'<span class="st ok">'+T.inDays(left)+'</span>';
   next=T.lastNext(dstr(last),dstr(nx));}
  return '<div class="mrow"><div class="mi"><b>'+t.t+'</b><span class="muted">'+T.every(every)+(t.calc?T.withWater(h):'')+(t.link?', <a href="#'+t.link+'">'+T.howDo+'</a>':'')+'</span>'+(next?'<span class="muted">'+next+'</span>':'')+'</div><div class="ma">'+st+'<button type="button" class="btn sm" data-done="'+t.id+'">'+T.done+'</button>'+(last?'<button type="button" class="btn sm ghost" data-undo="'+t.id+'" aria-label="'+T.undoFor+esc(t.t)+'">'+T.undo+'</button>':'')+'</div></div>';
 }).join('')+'</div><p class="muted">'+T.freqs+MNTSRC+'</p>';
}
try{const h=localStorage.getItem('pfd-durezza');if(h)$('#durezza').value=h;}catch(e){}
$('#durezza').addEventListener('change',()=>{try{localStorage.setItem('pfd-durezza',$('#durezza').value)}catch(e){}renderMnt();});
document.addEventListener('click',e=>{
 const d=e.target.closest('[data-done]'),u=e.target.closest('[data-undo]');if(!d&&!u)return;
 if(d)done[d.dataset.done]=iso(today());else delete done[u.dataset.undo];
 try{localStorage.setItem('pfd-fatto',JSON.stringify(done))}catch(e){}renderMnt();
});
renderMnt();

/* ---------- costi con prezzi modificabili ---------- */
let price={};try{price=JSON.parse(localStorage.getItem('pfd-prezzi')||'{}')}catch(e){}
const pv=k=>price[k]!=null&&!isNaN(price[k])?price[k]:ING[k][2];
$('#prezzi').innerHTML=Object.entries(ING).map(([k,[n,u]])=>'<label class="field row"><span>'+n+'</span><span class="inp"><input id="p-'+k+'" data-nohot data-price="'+k+'" type="number" inputmode="decimal" min="0" step="0.01" value="'+pv(k)+'"><i>€/'+u+'</i></span></label>').join('');
function renderCost(){
 const rows=COST.map(([id,label,unit,mix,comm,note])=>{const c=Object.entries(mix).reduce((s,[k,q])=>s+q*pv(k),0);return ['<a href="#'+id+'">'+label+'</a>',T.money(c,unit),comm,note];});
 $('#t-costi').innerHTML=table([T.recipe,'#'+T.diy,'#'+T.commercial,T.note],rows,'stack');
}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.price;if(!k)return;price[k]=num(e.target.value);try{localStorage.setItem('pfd-prezzi',JSON.stringify(price))}catch(x){}renderCost();});
$('#prezzi-reset').addEventListener('click',()=>{price={};try{localStorage.removeItem('pfd-prezzi')}catch(x){}for(const [k,v] of Object.entries(ING))$('#p-'+k).value=v[2];renderCost();});
renderCost();

/* ---------- etichette ---------- */
$('#labels').innerHTML=R.filter(r=>Q[r.id]&&r.ing&&LAB[r.id]).map(r=>'<label class="lab"><input type="checkbox" class="lab-ck" id="l-'+r.id+'" checked data-nohot><span class="lab-c"><b>'+LAB[r.id][0]+'</b><span>'+Q[r.id][0]+'</span><span class="lab-hz">'+LAB[r.id][1]+'</span><span class="lab-d">'+T.madeOn+'</span></span></label>').join('');
const framed=(()=>{try{return window.self!==window.top}catch(e){return true}})();
if(framed){$('#lab-print').hidden=true;$('#lab-hint').textContent=T.printHint;}
$('#lab-print').addEventListener('click',()=>{$('#etichette details.sect').open=true;document.body.classList.add('print-labels');try{window.print()}catch(e){}setTimeout(()=>document.body.classList.remove('print-labels'),500);});

/* ---------- tema: auto, chiaro, scuro ---------- */
function setTheme(t){const r=document.documentElement;if(t==='auto')delete r.dataset.theme;else r.dataset.theme=t;for(const b of document.querySelectorAll('[data-theme-set]'))b.setAttribute('aria-pressed',String(b.dataset.themeSet===t));try{t==='auto'?localStorage.removeItem('pfd-tema'):localStorage.setItem('pfd-tema',t)}catch(e){}}
setTheme(document.documentElement.dataset.theme||'auto');
document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-set]');if(b)setTheme(b.dataset.themeSet);});

/* ---------- lista della spesa con spunte ---------- */
let got={};try{got=JSON.parse(localStorage.getItem('pfd-spesa')||'{}')}catch(e){}
for(const i of document.querySelectorAll('.shop input[type=checkbox]')){i.checked=!!got[i.id];i.closest('tr').classList.toggle('got',i.checked);
 i.addEventListener('change',()=>{got[i.id]=i.checked;i.closest('tr').classList.toggle('got',i.checked);try{localStorage.setItem('pfd-spesa',JSON.stringify(got))}catch(e){}});}

/* ---------- rotella del mouse sulle righe che scorrono di lato ---------- */
for(const el of document.querySelectorAll('.scroll'))el.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&el.scrollWidth>el.clientWidth){el.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
}
