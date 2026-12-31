// Dark mode: follows the visitor's device until they press the button, then remembers their choice.
{const b=document.getElementById('mode'),q=matchMedia('(prefers-color-scheme: dark)'),r=document.documentElement;
const dark=()=>r.dataset.mode?r.dataset.mode==='dark':q.matches;
const show=()=>{b.lastElementChild.textContent='Dark mode: '+(dark()?'on':'off');b.setAttribute('aria-checked',dark());b.setAttribute('aria-label','Dark mode')};
b.onclick=()=>{r.dataset.mode=dark()?'light':'dark';try{localStorage.setItem('mode',r.dataset.mode)}catch{}show()};
q.addEventListener('change',show);show();b.hidden=false}
if(typeof TRACKS==='undefined')document.getElementById('count').textContent='The track list did not load. Please reload the page.';
else{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const map=t=>`<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${t.path}"/></svg>`;
const zip=t=>DOWNLOADS+encodeURIComponent(t.id)+'.zip';
const size=t=>t.mb<10?t.mb.toFixed(1)+' MB':Math.round(t.mb)+' MB';
const dl=t=>`<a class="btn" href="${esc(zip(t))}" download aria-label="Download ${esc(t.name)}, ${size(t)}">Download <span>${size(t)}</span></a>`;
const got=t=>t.n==null?'':t.n.toLocaleString('en-US')+(t.n===1?' download':' downloads');
const num=t=>t.n==null?'Not known right now':t.n.toLocaleString('en-US');
const by=Object.fromEntries(TRACKS.map(t=>[t.id,t]));
const games={};TRACKS.forEach(t=>(games[t.game]??=[]).push(t));
const order=Object.keys(games).sort((a,b)=>games[b].length-games[a].length||a.localeCompare(b));

$('total').textContent=TRACKS.length;
$('wall').innerHTML=TRACKS.map(t=>`<a href="#${t.id}" title="${esc(t.name)}" aria-label="${esc(t.name)}">${map(t)}</a>`).join('');
$('game').innerHTML=`<option value="">All games (${TRACKS.length})</option>`+order.map(g=>`<option value="${esc(g)}">${esc(g)} (${games[g].length})</option>`).join('');
$('cred').innerHTML=order.map(g=>`<details><summary>${esc(g)} (${games[g].length})</summary><ul>${[...games[g]].sort((a,b)=>a.name.localeCompare(b.name)).map(t=>`<li><a href="#${t.id}">${esc(t.name)}</a><span>${esc(t.credit.join('. '))}</span></li>`).join('')}</ul></details>`).join('');

const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
TRACKS.forEach((t,i)=>{t.i=i;t.key=plain([t.name,t.id,t.game,...t.credit].join(' '))});
const sorts={new:(a,b)=>a.i-b.i,name:(a,b)=>a.name.localeCompare(b.name),short:(a,b)=>a.mi-b.mi,long:(a,b)=>b.mi-a.mi,size:(a,b)=>a.mb-b.mb,most:(a,b)=>(b.n||0)-(a.n||0)||a.i-b.i};
let sum=null;
function draw(){
  const w=plain($('q').value).split(/\s+/).filter(Boolean),g=$('game').value,y=$('type').value;
  const l=TRACKS.filter(t=>(!g||t.game===g)&&(!y||t.type===y)&&w.every(x=>t.key.includes(x))).sort(sorts[$('sort').value]);
  $('grid').innerHTML=l.map(t=>`<li><button class="shot" type="button" data-id="${t.id}" aria-label="Details of ${esc(t.name)}"><img src="img/${t.id}.webp" width="640" height="360" loading="lazy" alt=""></button><div class="top"><div><h3>${esc(t.name)}</h3><p>${esc(t.game)}</p><p>${t.mi.toFixed(2)} mi, ${t.turns} turns</p><p class="got" data-got="${t.id}">${got(t)}</p></div><div class="map">${map(t)}</div></div><div class="get">${dl(t)}<button class="more" type="button" data-id="${t.id}" aria-label="Details of ${esc(t.name)}">Details</button></div></li>`).join('');
  $('count').textContent=l.length===TRACKS.length?`${l.length} tracks`:`${l.length} of ${TRACKS.length} tracks`;
  if(sum!=null)$('count').textContent+=`, ${sum.toLocaleString('en-US')} ${sum===1?'download':'downloads'} in total`;
  $('none').hidden=!!l.length;
}
function open(t){
  const pic=n=>`img/${t.id}-${n}.webp`,N=[...Array(t.pics)].map((_,i)=>i+1);
  $('d').innerHTML=`<button class="x" type="button" aria-label="Close">×</button><img class="big" id="big" src="${pic(1)}" alt="${esc(t.name)} seen from the track">${N.length>1?`<div class="strip">${N.map(n=>`<button type="button" data-n="${n}" aria-pressed="${n===1}" aria-label="Picture ${n}"><img src="${pic(n)}" alt=""></button>`).join('')}</div>`:''}<div class="body"><div><h2 id="d-name">${esc(t.name)}</h2><dl><dt>From</dt><dd>${esc(t.game)}</dd><dt>Length</dt><dd>${t.mi.toFixed(2)} miles</dd><dt>Turns</dt><dd>${t.turns}</dd>${t.ft>0?`<dt>Elevation change</dt><dd>${t.ft} ft</dd>`:''}<dt>Largest field</dt><dd>${t.field} cars</dd><dt>Downloads</dt><dd data-num="${t.id}">${num(t)}</dd><dt>Credit</dt><dd>${t.credit.map(esc).join('<br>')}</dd><dt>Folder</dt><dd>${esc(t.id)}</dd></dl>${t.heavy?'<p class="warn"><b>Heavy track.</b> It has more scenery than the game comfortably holds and may crash. If it does, try one of the lighter tracks.</p>':''}${dl(t)}</div><div class="map">${map(t)}</div></div>`;
  if(!$('box').open)$('box').showModal();$('box').scrollTop=0;
}
const route=()=>{const t=by[decodeURIComponent(location.hash.slice(1))];if(t)open(t);else if($('box').open)$('box').close()};
const leave=()=>{if(by[location.hash.slice(1)])history.replaceState(null,'',location.pathname+location.search)};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-id]');if(b){history.replaceState(null,'','#'+b.dataset.id);open(by[b.dataset.id]);return}
  const n=e.target.closest('[data-n]');if(n){$('big').src=`img/${location.hash.slice(1)}-${n.dataset.n}.webp`;n.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===n));return}
  if(e.target.closest('.x')||e.target===$('box'))$('box').close();
});
$('box').addEventListener('close',leave);
addEventListener('hashchange',route);
$('tools').addEventListener('input',draw);$('tools').addEventListener('submit',e=>e.preventDefault());
$('clear').onclick=()=>{$('tools').reset();draw();$('q').focus()};
draw();route();
// Download counts come from GitHub's own counter. If it can't be reached, the last known numbers are used, or none are shown.
function counts(c){
  sum=0;TRACKS.forEach(t=>{if(c[t.id]!=null)sum+=t.n=c[t.id]});
  $('most').hidden=$('most').disabled=false;
  document.querySelectorAll('[data-num]').forEach(p=>p.textContent=num(by[p.dataset.num]));
  if($('sort').value==='most')draw();else{document.querySelectorAll('[data-got]').forEach(p=>p.textContent=got(by[p.dataset.got]));const l=$('count').textContent.split(', ')[0];$('count').textContent=`${l}, ${sum.toLocaleString('en-US')} ${sum===1?'download':'downloads'} in total`}
}
(async()=>{
  let old=null;try{old=JSON.parse(localStorage.getItem('counts'))}catch{}
  if(old?.c)counts(old.c);
  if(old&&Date.now()-old.at<6e5)return;
  try{
    const r=await fetch(COUNTS);if(!r.ok)return;
    const c={};for(const a of (await r.json()).assets)c[a.name.replace(/\.zip$/,'')]=Math.max(0,a.download_count-(a.created_at<CHECKED_BEFORE?CHECKS:0));
    counts(c);try{localStorage.setItem('counts',JSON.stringify({at:Date.now(),c}))}catch{}
  }catch{}
})();
}
