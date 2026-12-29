(function(){
 const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.500z"/></svg>';
 const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg>';
 let th=null;try{th=localStorage.getItem('hv-theme')}catch(e){}
 if(!th)th=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
 const set=v=>{document.documentElement.setAttribute('data-theme',v);const b=document.getElementById('theme');if(b)b.innerHTML=v==='dark'?SUN:MOON;th=v};
 set(th);
 document.getElementById('theme').addEventListener('click',()=>{const v=th==='dark'?'light':'dark';set(v);try{localStorage.setItem('hv-theme',v)}catch(e){}});
})();
const SUPPORT_URL="https://rzp.io/rzp/q8Uzsr1b";
const {BR,ROAD,RS,QS,QSRC,TOP}=window.HV;
const TY={book:'Book',course:'Course',video:'Video',practice:'Practice',ref:'Reference'};
const TYP=[['book','Books (free)'],['course','Courses'],['video','Videos and playlists'],['practice','Practice'],['ref','Guides and references']];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
const A=document.getElementById('coffee');A.href=SUPPORT_URL;
let DONE={};try{DONE=JSON.parse(localStorage.getItem('hv-done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('hv-done',JSON.stringify(DONE))}catch(e){}};
const bname=id=>(BR.find(b=>b[0]===id)||[])[1];
const rid=r=>r[2];
const counts={};RS.forEach(r=>r[3].forEach(b=>counts[b]=(counts[b]||0)+1));
const dcount=b=>RS.filter(r=>r[3].includes(b)&&DONE[rid(r)]).length;
function row(r,showBranch,rank,why){
  const link=r[2].startsWith('#')?r[2]:r[2];
  const ext=r[2].startsWith('#')?'':' target="_blank" rel="noopener"';
  const d=[r[4],r[2].startsWith('#')?'':host(r[2])].filter(Boolean).join(' · ');
  return `<div class="row ${DONE[rid(r)]?'done':''}"><input class="ck" type="checkbox" data-id="${esc(rid(r))}" ${DONE[rid(r)]?'checked':''} aria-label="Mark done"><div><a class="t1" href="${esc(link)}"${ext}>${rank?`<span class="rk">${rank}</span>`:''}${esc(r[1])}</a>${why?`<span class="why">${esc(why)}</span>`:''}<span class="d">${esc(d)}${showBranch?' · '+esc(r[3].map(bname).join(', ')):''}</span></div><span class="ty">${TY[r[0]]}</span></div>`;
}
function bindChecks(root){root.querySelectorAll('.ck').forEach(c=>c.addEventListener('change',()=>{const id=c.dataset.id;if(c.checked)DONE[id]=1;else delete DONE[id];save();c.closest('.row').classList.toggle('done',c.checked);const p=document.getElementById('prog');if(p)updProg()}))}
const SV={"dsa": "<circle class=\"f\" cx=\"16\" cy=\"7.5\" r=\"3.4\"/><circle cx=\"8\" cy=\"22\" r=\"3.4\"/><circle cx=\"24\" cy=\"22\" r=\"3.4\"/><path d=\"M14 10.2 9.6 19M18 10.2l4.4 8.8\"/>", "cs": "<rect x=\"8\" y=\"8\" width=\"16\" height=\"16\" rx=\"3.5\"/><rect class=\"f\" x=\"12.5\" y=\"12.5\" width=\"7\" height=\"7\" rx=\"1.5\"/><path d=\"M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4\"/>", "sysdesign": "<rect class=\"f\" x=\"10.5\" y=\"4.5\" width=\"11\" height=\"7\" rx=\"2\"/><rect x=\"3.5\" y=\"20.5\" width=\"11\" height=\"7\" rx=\"2\"/><rect x=\"17.5\" y=\"20.5\" width=\"11\" height=\"7\" rx=\"2\"/><path d=\"M16 11.5V16M9 20.5V16h14v4.5\"/>", "career": "<rect class=\"f\" x=\"4.5\" y=\"10.5\" width=\"23\" height=\"16\" rx=\"3.5\"/><path d=\"M11.5 10.5V8a2.5 2.5 0 0 1 2.5-2.5h4A2.5 2.5 0 0 1 20.5 8v2.5M4.5 18h23\"/><path d=\"M14.5 18v2.5h3V18\"/>", "aieng": "<path class=\"f\" d=\"M5 8.5A3.5 3.5 0 0 1 8.500 5h15A3.500 3.500 0 0 1 27 8.500v9A3.500 3.500 0 0 1 23.500 21H15l-5.500 5v-5H8.500A3.500 3.500 0 0 1 5 17.500z\"/><path d=\"M16 9.500v7M12.500 13h7\"/>", "appliedai": "<path class=\"f\" d=\"M16 4.500 28 11l-12 6.500L4 11z\"/><path d=\"m4 16 12 6.500L28 16M4 21l12 6.500L28 21\"/>", "fde": "<path class=\"f\" d=\"M16 28s9-7.500 9-14.500A9 9 0 0 0 7 13.500C7 20.500 16 28 16 28z\"/><circle cx=\"16\" cy=\"13.500\" r=\"3.200\"/>", "ml": "<circle class=\"f\" cx=\"6.5\" cy=\"9\" r=\"3\"/><circle class=\"f\" cx=\"6.5\" cy=\"23\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3.4\"/><circle class=\"f\" cx=\"25.5\" cy=\"9\" r=\"3\"/><circle class=\"f\" cx=\"25.5\" cy=\"23\" r=\"3\"/><path d=\"M9.2 10.3l4 3.700M9.2 21.700l4-3.700M18.800 14l4-3.700M18.800 18l4 3.700\"/>", "ds": "<rect class=\"f\" x=\"5\" y=\"17\" width=\"5\" height=\"9\" rx=\"1.500\"/><rect class=\"f\" x=\"13.500\" y=\"11\" width=\"5\" height=\"15\" rx=\"1.500\"/><rect class=\"f\" x=\"22\" y=\"6\" width=\"5\" height=\"20\" rx=\"1.500\"/><path d=\"M4 28.500h24\"/>", "de": "<ellipse cx=\"16\" cy=\"8\" rx=\"9.500\" ry=\"3.500\"/><path d=\"M6.500 8v8c0 1.900 4.300 3.500 9.500 3.500s9.500-1.600 9.500-3.500V8\"/><path class=\"f\" d=\"M6.500 16v8c0 1.900 4.300 3.500 9.500 3.500s9.500-1.600 9.500-3.500v-8c0 1.900-4.300 3.500-9.500 3.500S6.500 17.900 6.500 16z\"/>", "backend": "<rect class=\"f\" x=\"4.500\" y=\"5.500\" width=\"23\" height=\"8\" rx=\"2.500\"/><rect x=\"4.500\" y=\"18.500\" width=\"23\" height=\"8\" rx=\"2.500\"/><path d=\"M9.500 9.500h.01M9.500 22.500h.01M15 9.500h7M15 22.500h7\"/>", "fullstack": "<rect x=\"4.500\" y=\"4.500\" width=\"16\" height=\"16\" rx=\"3.500\"/><rect class=\"f\" x=\"11.500\" y=\"11.500\" width=\"16\" height=\"16\" rx=\"3.500\"/>", "frontend": "<rect x=\"4\" y=\"5.500\" width=\"24\" height=\"21\" rx=\"3.500\"/><path d=\"M4 12h24\"/><rect class=\"f\" x=\"8.500\" y=\"16\" width=\"7\" height=\"6.500\" rx=\"1.500\"/><path d=\"M19.500 16.500h4M19.500 21h4\"/>", "mobile": "<rect class=\"f\" x=\"9\" y=\"3.500\" width=\"14\" height=\"25\" rx=\"3.500\"/><path d=\"M14 7h4M14 24.500h4\"/>", "qa": "<path d=\"M12.500 4.500h7M13.500 4.500v8.500L6.700 24.200a2.600 2.600 0 0 0 2.300 3.800h14a2.600 2.600 0 0 0 2.300-3.800L18.500 13V4.500\"/><path class=\"f\" d=\"M9.800 20.500h12.400l2.300 3.900a1.700 1.700 0 0 1-1.500 2.600H9a1.700 1.700 0 0 1-1.500-2.600z\"/>", "devops": "<path class=\"f\" d=\"M16 16c-2.500-3.500-4.500-5.500-7.500-5.500a5.500 5.500 0 0 0 0 11C11.500 21.500 13.500 19.500 16 16zm0 0c2.500 3.500 4.500 5.500 7.500 5.500a5.500 5.500 0 0 0 0-11C20.500 10.500 18.500 12.500 16 16z\" fill-opacity=\".55\"/><path d=\"M16 16c-2.500-3.500-4.500-5.500-7.500-5.500a5.500 5.500 0 0 0 0 11C11.500 21.500 13.500 19.500 16 16zm0 0c2.500 3.500 4.500 5.500 7.500 5.500a5.500 5.500 0 0 0 0-11C20.500 10.500 18.500 12.500 16 16z\"/>", "cloud": "<path class=\"f\" d=\"M9 25.500a6 6 0 0 1-.7-11.950 8 8 0 0 1 15.100 1.450A5.250 5.250 0 0 1 23 25.500z\"/>", "security": "<path class=\"f\" d=\"M16 3.800 26 7.500v7.300c0 6.100-4.200 10.700-10 13.200-5.800-2.500-10-7.100-10-13.200V7.500z\"/><path d=\"m11.500 15.800 3.200 3.200 6-6.200\"/>"};
const CL={"dsa": "#6366f1", "cs": "#475569", "sysdesign": "#f59e0b", "career": "#ef4444", "aieng": "#8b5cf6", "appliedai": "#d97706", "fde": "#0ea5e9", "ml": "#ec4899", "ds": "#22c55e", "de": "#14b8a6", "backend": "#64748b", "fullstack": "#f97316", "frontend": "#d946ef", "mobile": "#3b82f6", "qa": "#84cc16", "devops": "#4f46e5", "cloud": "#3b82f6", "security": "#ef4444"};
const BGC={"dsa": "#eef2ff", "cs": "#f1f5f9", "sysdesign": "#fff4e5", "career": "#fdecef", "aieng": "#f1ecff", "appliedai": "#fef3c7", "fde": "#e6f5fd", "ml": "#fce7f3", "ds": "#e3f8e9", "de": "#e0f7f4", "backend": "#eceff4", "fullstack": "#ffeedd", "frontend": "#fae8ff", "mobile": "#e3efff", "qa": "#f0fadc", "devops": "#e6e8ff", "cloud": "#e3efff", "security": "#fee8e8"};
const ico=(id,s)=>`<span class="ico ${s||''}" style="--bgc:${BGC[id]||'#f1f5f9'};--a:${CL[id]||'#64748b'}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${SV[id]||''}</svg></span>`;
function home(){
  const groups=[...new Set(BR.map(b=>b[3]))];
  $('#app').innerHTML=`<div class="herobg"><div class="wrap"><div class="hero"><h1>Learn what gets you hired in tech.</h1><div class="price glass"><s>$499</s><b>$0</b><span>Always free</span></div><p class="lead">One free place for the books, courses, playlists and practice behind every tech role. Pick a role, follow the roadmap, get the job. No sign-up. Nothing to buy.</p><form class="search glass" id="hs"><input id="hq" placeholder="Search books, courses, playlists, topics" autocomplete="off"></form><div class="quick"><span>Start with</span><a href="#/b/dsa">DSA</a><a href="#/b/sysdesign">System design</a><a href="#/b/aieng">AI engineer</a><a href="#/b/backend">Backend</a><a href="#/b/devops">DevOps</a><a href="#/b/ds">Data science</a></div></div></div></div>
  <div class="wrap"><div class="stats"><span><b>${BR.length}</b> branches</span><span><b>${RS.length}</b> free resources</span><span><b>${RS.filter(r=>r[0]==="book").length}</b> free books</span><span><b>${QS.length}</b> system design questions</span></div>
  <section class="blk" style="border-top:0;padding-top:30px"><h2 class="sec">Branches</h2><p class="sub">Every role has its own roadmap and reading list.</p>
  ${groups.map(g=>`<div class="group"><h3>${esc(g)}</h3><div class="grid">${BR.filter(b=>b[3]===g).map(b=>{const n=counts[b[0]]||0,d=dcount(b[0]);return `<a class="card" href="#/b/${b[0]}">${ico(b[0])}<h4>${esc(b[1])}</h4><p>${esc(b[2])}</p><div class="meta"><span>${n} resources</span><span>${d?d+' done':''}</span></div>${d?`<div class="bar"><i style="width:${Math.round(d/n*100)}%"></i></div>`:''}</a>`}).join('')}</div></div>`).join('')}</section>
  <section class="blk"><h2 class="sec">How it works</h2><p class="sub"></p><div class="steps"><div><span>1</span><b>Choose a branch</b><p>Start with the role you want, or with DSA and CS fundamentals.</p></div><div><span>2</span><b>Follow the roadmap</b><p>Each branch lists the stages in order, with books, courses and videos.</p></div><div><span>3</span><b>Practise and interview</b><p>Use the practice lists and the system design question bank.</p></div></div></section></div>`;
  $('#hs').addEventListener('submit',e=>{e.preventDefault();const q=$('#hq').value.trim();location.hash='#/library'+(q?'?q='+encodeURIComponent(q):'')});
}
function branch(id){
  const b=BR.find(x=>x[0]===id);if(!b){location.hash='#/';return}
  const rs=RS.filter(r=>r[3].includes(id));
  const nk=u=>u.replace(/\/$/,'').toLowerCase();
  const byU={};RS.forEach(r=>byU[nk(r[2])]=r);
  const top=(TOP[id]||[]).map(([u,w])=>[byU[nk(u)],w]).filter(x=>x[0]);
  const inTop=new Set(top.map(x=>x[0][2]));
  const secs=TYP.map(([t,l])=>[t,l,rs.filter(r=>r[0]===t&&!inTop.has(r[2]))]).filter(s=>s[2].length);
  $('#app').innerHTML=`<div class="wrap"><div class="crumb"><a href="#/">Branches</a> / ${esc(b[3])}</div><div class="bh">${ico(id,"lg")}<h1>${esc(b[1])}</h1><p>${esc(b[2])}</p></div>
  <div class="layout"><aside class="side">${top.length?`<a href="#s-top" data-s="s-top">Most recommended<span class="n">${top.length}</span></a>`:''}<a href="#r">Roadmap</a>${secs.map(s=>`<a href="#s-${s[0]}" data-s="s-${s[0]}">${s[1]}<span class="n">${s[2].length}</span></a>`).join('')}</aside>
  <div><div class="prog" id="prog"></div>${top.length?`<h3 class="t" id="s-top">Most recommended</h3><p class="note">Ranked from what learners and recommendation lists mention most often. Start here.</p><div class="list">${top.map((x,i)=>row(x[0],false,i+1,x[1])).join('')}</div>`:''}<h3 class="t" id="r">Roadmap</h3><ol class="road">${(ROAD[id]||[]).map(s=>`<li><div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div></li>`).join('')}</ol>
  ${secs.map(s=>`<h3 class="t" id="s-${s[0]}">${s[1]}</h3><div class="list">${s[2].map(r=>row(r,false)).join('')}</div>`).join('')}</div></div></div>`;
  window.__cur=id;window.__tot=rs.length;updProg();bindChecks($('#app'));
  document.querySelectorAll('aside.side a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=document.getElementById(a.dataset.s||'r');if(t)t.scrollIntoView({behavior:'smooth'})}));
}
function updProg(){const d=dcount(window.__cur);$('#prog').textContent=d+' of '+window.__tot+' resources marked done'}
function library(q0,t0){
  let ty=t0||'all',br='all',q=q0||'';
  const render=()=>{
    const s=q.toLowerCase();
    const l=RS.filter(r=>(ty==='all'||r[0]===ty)&&(br==='all'||r[3].includes(br))&&(!s||(r[1]+' '+r[4]+' '+r[3].map(bname).join(' ')+' '+host(r[2])).toLowerCase().includes(s)));
    $('#lc').textContent=l.length+' resources';
    $('#ll').innerHTML=l.length?l.map(r=>row(r,true)).join(''):'<div class="empty">Nothing matches. Try a different word or clear the filters.</div>';
    bindChecks($('#ll'));
  };
  $('#app').innerHTML=`<div class="wrap page"><h1>Library</h1><p class="sub">Every resource in one place.</p>
  <div class="bar2"><form class="search" onsubmit="return false"><input id="lq" placeholder="Search the library" value="${esc(q)}" autocomplete="off"></form><select class="sel" id="lb"><option value="all">All branches</option>${BR.map(b=>`<option value="${b[0]}">${esc(b[1])}</option>`).join('')}</select></div>
  <div class="filters" id="lt">${[['all','All'],...TYP.map(t=>[t[0],t[1]])].map(t=>`<button class="chip ${t[0]===ty?'on':''}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
  <div class="cnt" id="lc"></div><div class="list" id="ll"></div></div>`;
  $('#lq').addEventListener('input',e=>{q=e.target.value;render()});
  $('#lb').addEventListener('change',e=>{br=e.target.value;render()});
  $('#lt').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;ty=c.dataset.t;document.querySelectorAll('#lt .chip').forEach(x=>x.classList.toggle('on',x===c));render()});
  render();
}
function questions(){
  let q='',co='',ca='',lim=40;
  const cats=[...new Set(QS.map(x=>x.k))].sort();
  const freq={};QS.forEach(x=>x.c.forEach(c=>freq[c]=(freq[c]||0)+1));
  const comps=Object.keys(freq).sort();
  const render=()=>{
    const s=q.toLowerCase();
    const l=QS.filter(x=>(!co||x.c.includes(co))&&(!ca||x.k===ca)&&(!s||(x.t+' '+x.s+' '+x.c.join(' ')).toLowerCase().includes(s)));
    $('#qc').textContent=l.length+' questions';
    $('#ql').innerHTML=(l.length?l.slice(0,lim).map(x=>`<div class="q"><h4>${esc(x.t)}</h4><p>${esc(x.s)}</p><div class="tags"><span class="tg k" data-k="${esc(x.k)}">${esc(x.k)}</span>${x.c.map(c=>`<span class="tg" data-c="${esc(c)}">${esc(c)}</span>`).join('')}${x.u&&QSRC[x.u]?`<a class="src" href="${esc(QSRC[x.u][1])}" target="_blank" rel="noopener">Source</a>`:''}${x.p?x.p.map(p=>`<a class="src" href="${esc(p[1])}" target="_blank" rel="noopener">${esc(p[0])}</a>`).join(''):''}</div></div>`).join(''):'<div class="empty">No questions match.</div>')+(l.length>lim?'<button class="more" id="mo">Show more</button>':'');
    const m=$('#mo');if(m)m.onclick=()=>{lim+=60;render()};
  };
  $('#app').innerHTML=`<div class="wrap page"><h1>System design questions</h1><p class="sub">${QS.length} questions, organised by company and topic, with a short summary of each. Company tags are as reported by public interview reports and prep sites and are not guaranteed.</p>
  <div class="bar2"><form class="search" onsubmit="return false"><input id="qq" placeholder="Search, e.g. RAG, fraud, GPU" autocomplete="off"></form>
  <select class="sel" id="qo"><option value="">All companies</option>${comps.map(c=>`<option>${esc(c)}</option>`).join('')}</select>
  <select class="sel" id="qa"><option value="">All topics</option>${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
  <div class="cnt" id="qc"></div><div id="ql"></div></div>`;
  $('#qq').addEventListener('input',e=>{q=e.target.value;lim=40;render()});
  $('#qo').addEventListener('change',e=>{co=e.target.value;lim=40;render()});
  $('#qa').addEventListener('change',e=>{ca=e.target.value;lim=40;render()});
  $('#ql').addEventListener('click',e=>{const t=e.target.closest('.tg');if(!t)return;if(t.dataset.c){co=t.dataset.c;$('#qo').value=co}else{ca=t.dataset.k;$('#qa').value=ca}lim=40;render();window.scrollTo({top:0})});
  render();
}
function route(){
  const h=location.hash.replace(/^#/,'')||'/';
  const [p,qs]=h.split('?');
  document.querySelectorAll('nav.main a').forEach(a=>a.classList.remove('on'));
  let n='home';
  if(p==='/'||p==='')home();
  else if(p.startsWith('/b/'))branch(p.slice(3));
  else if(p==='/library'){const u=new URLSearchParams(qs||'');n=u.get('t')==='book'?'books':'library';library(u.get('q')||'',u.get('t')||'all')}
  else if(p==='/questions'){n='questions';questions()}
  else{home()}
  const a=document.querySelector('nav.main a[data-n="'+n+'"]');if(a)a.classList.add('on');
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);route();
