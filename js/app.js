/* 外殼：側欄檔案樹、章節分頁（學習 / 測驗 / 關聯）、路由、題庫載入
   路由：#home、#<章節 id>、#<id>-quiz、#<id>-links */
{
const GROUPS={air:'空氣側',plant:'冷熱源與水側'};
const mods=HV.mods.slice().sort((a,b)=>a.order-b.order);
const chapters=mods.filter(m=>m.group!=='home');
const ids=mods.map(m=>m.id);
const GD=HV.graphData();
const app=document.getElementById('views'),tree=document.getElementById('tree'),side=document.getElementById('side');
const PANES=[['learn','學習'],['quiz','測驗'],['links','關聯']];

/* ---------- 側欄 ---------- */
const ico={graph:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="5" cy="6" r="2.2"/><circle cx="15" cy="5" r="2.2"/><circle cx="10" cy="15" r="2.6"/><path d="M6.8 7.2l2.3 5.6M13.4 6.6l-2.4 6.3M7.2 5.8l5.6-.6"/></svg>'};
function badge(id){const b=HV.quizBank[id],s=HV.score(id);if(!b)return '';return s?`<span class="sc${s.best===b.qs.length?' done':''}">${s.best}/${b.qs.length}</span>`:`<span class="sc">${b.qs.length} 題</span>`}
function drawTree(q=''){
  if(q){const Q=q.toLowerCase(),hit=GD.nodes.filter(n=>(n.name+n.full+(n.desc||'')).toLowerCase().includes(Q));
    tree.innerHTML=`<h6>搜尋結果</h6>`+(hit.length?hit.map(n=>{const t=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;const k={chapter:'章節',concept:'觀念',plan:'規劃中'}[n.kind];
      return t?`<a href="#${t}" class="hit"><i class="d g-${n.group||'c'}"></i><span>${n.name}</span><small>${k}</small></a>`:`<span class="plan">${n.name}<small>規劃中</small></span>`}).join(''):'<p class="none">找不到符合的節點</p>');return}
  let s=`<a href="#home" data-id="home" class="top">${ico.graph}<span>關係圖</span></a>`;
  for(const [g,n] of Object.entries(GROUPS)){
    s+=`<h6>${n}</h6>`+chapters.filter(m=>m.group===g).map(m=>`<a href="#${m.id}" data-id="${m.id}"><i class="d g-${g}"></i><span>${m.short}</span>${badge(m.id)}</a>`).join('');
    const pl=HV.planned.filter(p=>p.group===g);
    if(pl.length)s+=`<details class="pl"><summary>規劃中 · ${pl.length}</summary>${pl.map(p=>`<span class="plan">${p.name}</span>`).join('')}</details>`}
  tree.innerHTML=s;mark()}
function prog(){let n=0,d=0;chapters.forEach(m=>{const b=HV.quizBank[m.id];if(b){n++;if(HV.score(m.id))d++}});
  document.getElementById('prog').innerHTML=`<div class="pr"><span>測驗進度</span><b>${d} / ${n||chapters.length}</b></div><i class="bar"><i style="width:${n?d/n*100:0}%"></i></i>`}
document.getElementById('find').addEventListener('input',e=>drawTree(e.target.value.trim()));

/* ---------- 章節 ---------- */
app.innerHTML=mods.map(m=>`<section class="view" id="v-${m.id}"></section>`).join('');
for(const m of mods){
  const sec=document.getElementById('v-'+m.id);
  if(m.group==='home'){sec.innerHTML=m.html;continue}
  const sub=HV.subgraph(GD,m.id),nbs=sub.nodes.filter(n=>n.id!==m.id);
  const chips=(k,t)=>{const a=nbs.filter(n=>n.kind===k);return a.length?`<h5>${t}</h5><div class="gchips">${a.map(n=>{const h=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;return h&&h!==m.id?`<a href="#${h}" class="k-${n.kind} g-${n.group||''}" title="${n.desc||''}">${n.name}</a>`:`<span class="k-${n.kind} g-${n.group||''}" title="${n.desc||''}">${n.name}</span>`}).join('')}</div>`:''};
  sec.innerHTML=`<div class="cbar"><div class="in"><div class="ct"><div class="crumb"><a href="#home">關係圖</a><span>/</span>${GROUPS[m.group]}</div><b>${m.name}</b></div>
  <nav class="tabs" aria-label="章節分頁">${PANES.map(([p,l])=>`<a href="#${m.id}${p==='learn'?'':'-'+p}" data-p="${p}">${l}<em id="tc-${m.id}-${p}"></em></a>`).join('')}</nav></div></div>
  <div class="pane" data-pane="learn">${m.html}</div>
  <div class="pane" data-pane="quiz"><div class="band"><div class="qz" id="qz-${m.id}"><div class="note">題庫載入中…</div></div></div></div>
  <div class="pane" data-pane="links"><div class="band rel"><div class="intro"><div><h2>${m.short}的關聯</h2><p>這一章連到的設備與觀念；點圖中節點可直接跳過去。<a href="#home">回到完整關係圖 →</a></p></div></div>
  <div class="relwrap"><div class="gr gr-sm" id="lg-${m.id}"><svg></svg></div><div class="gpanel static">${chips('chapter','相關設備')}${chips('plan','規劃中的相關章節')}${chips('concept','本章觀念')}</div></div></div></div>`;
  const lc=document.getElementById(`tc-${m.id}-links`);lc.textContent=nbs.length;
  sec.querySelector('.pane[data-pane=learn] .intro')?.classList.add('first');
}
for(const m of mods){try{m.init&&m.init()}catch(e){console.error('模組初始化失敗：'+m.id,e);document.getElementById('v-'+m.id).insertAdjacentHTML('afterbegin',`<div class="band"><div class="alert bad">此章節載入失敗：${m.id}</div></div>`)}}

/* ---------- 題庫 ---------- */
const quizRun={};
Promise.all(chapters.map(m=>fetch(`quiz/${m.id}.md`).then(r=>r.ok?r.text():Promise.reject(r.status)).then(t=>{HV.quizBank[m.id]=HV.parseQuiz(t);const e=document.getElementById(`tc-${m.id}-quiz`);if(e)e.textContent=HV.quizBank[m.id].qs.length}).catch(()=>{const q=document.getElementById('qz-'+m.id);if(q)q.innerHTML='<div class="alert mid">找不到 quiz/'+m.id+'.md，或此瀏覽器無法以 file:// 讀取檔案（請用本機伺服器開啟，見 README）。</div>'})))
.then(()=>{drawTree(document.getElementById('find').value.trim());prog();dispatchEvent(new Event('hv-quiz-loaded'));route()});
addEventListener('hv-score',()=>{drawTree(document.getElementById('find').value.trim());prog()});

/* ---------- 路由 ---------- */
const localG={};
function parse(){const h=location.hash.slice(1);const m=h.match(/^(.*?)(?:-(quiz|links))?$/);const id=ids.includes(m[1])?m[1]:'home';return[id,ids.includes(m[1])?(m[2]||'learn'):'learn']}
function mark(){const [v]=parse();tree.querySelectorAll('a[data-id]').forEach(a=>a.classList.toggle('on',a.dataset.id===v))}
let last='';
function route(){
  const [v,p]=parse();
  ids.forEach(x=>document.getElementById('v-'+x).classList.toggle('on',x===v));
  const sec=document.getElementById('v-'+v);
  sec.querySelectorAll('.pane').forEach(x=>x.classList.toggle('on',x.dataset.pane===p));
  sec.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));
  if(p==='quiz'&&!quizRun[v]&&HV.quizBank[v]){quizRun[v]=1;HV.quiz(document.getElementById('qz-'+v),v)}
  if(p==='links'&&!localG[v]){localG[v]=HV.graph(document.getElementById('lg-'+v),HV.subgraph(GD,v),{focus:v,local:true,onOpen:n=>{const t=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;if(t&&t!==v)location.hash=t}})}
  mark();side.classList.remove('open');document.body.classList.remove('nav-open');
  const key=v+'/'+p;if(key!==last){window.scrollTo(0,0);last=key}
}
addEventListener('hashchange',route);
document.getElementById('menu').addEventListener('click',()=>{side.classList.toggle('open');document.body.classList.toggle('nav-open')});
document.getElementById('scrim').addEventListener('click',()=>{side.classList.remove('open');document.body.classList.remove('nav-open')});
drawTree();prog();route();
}
