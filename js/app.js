/* 外殼：側欄、章節八分頁、路由、全文搜尋、試車 / 送審彙整頁、主題
   路由：#home、#search/<關鍵字>、#cx 試車總表、#sub 送審總表、#<章節>/<分頁>/<小節序號>
   舊格式 #<章節>-quiz、#<章節>-links 仍可用 */
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SYS=new Map(HV.systems.map(s=>[s.id,s]));
const chapters=HV.mods.filter(m=>m.sys!=='home').sort((a,b)=>(HV.systems.findIndex(s=>s.id===a.sys)-HV.systems.findIndex(s=>s.id===b.sys))||a.order-b.order);
const chIds=new Set(chapters.map(m=>m.id));
HV.planned=HV.planned.filter(p=>!chIds.has(p.id));
for(const [id,t] of Object.entries(HV.quizRaw||{}))try{HV.quizBank[id]=HV.parseQuiz(t)}catch(e){console.error('題庫解析失敗：'+id,e)}
const PL=Object.fromEntries(HV.PANES),DOC=['learn',...HV.ENG_PANES];
HV.paneDone=(m,p)=>p==='learn'?!!m.html:p==='quiz'?!!HV.quizBank[m.id]:p==='links'?true:!!(HV.engTabs[m.id]||{})[p];
HV.chDone=m=>DOC.filter(p=>HV.paneDone(m,p)).length;
HV.chapters=chapters;
const GD=HV.graphData();HV.GD=GD;
/* 領域篩選與閱讀紀錄 */
const store={get:(k,d)=>{try{return localStorage.getItem('hv-'+k)??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('hv-'+k,v)}catch(e){}}};
HV.visited=(()=>{try{return JSON.parse(localStorage.getItem('hv-visited')||'{}')}catch(e){return{}}})();
function markVisit(id,p){if(!DOC.includes(p))return;const a=HV.visited[id]||(HV.visited[id]=[]);if(!a.includes(p)){a.push(p);try{localStorage.setItem('hv-visited',JSON.stringify(HV.visited))}catch(e){}dispatchEvent(new CustomEvent('hv-visit',{detail:{id,p}}))}}
HV.dom=store.get('dom','all');
HV.inDom=x=>HV.dom==='all'||!x.dom||x.dom.includes(HV.dom);
const domTag=x=>(x.dom||[]).length===2?'<span class="dt both">共通</span>':(x.dom||[]).map(d=>`<span class="dt ${d}">${HV.DOMAINS[d]}</span>`).join('');
HV.domTag=domTag;

const app=$('views'),tree=$('tree'),side=$('side');
const PH={design:'設計參數與選型計算、規格書重點、常見設計錯誤',review:'送審文件清單、型錄 / 計算書 / 圖面審查要點、常見缺漏',
  build:'施工順序、安裝要點與檢查點（hold point）、常見施工缺失',test:'出廠測試、單機試車、系統測試步驟、驗收標準與紀錄',ops:'保養週期、故障排查表、跳機與異常原因'};

/* ---------- 側欄 ---------- */
const pips=m=>`<span class="pips" title="完成 ${HV.chDone(m)} / 6 個分頁">${DOC.map(p=>`<i class="${HV.paneDone(m,p)?'on':''}"></i>`).join('')}</span>`;
function drawTree(){
  const closed=new Set((store.get('closed','')||'').split(',').filter(Boolean));
  let s='';
  for(const sy of HV.systems){
    const ms=chapters.filter(m=>m.sys===sy.id&&HV.inDom(m)),ps=HV.planned.filter(p=>p.sys===sy.id&&HV.inDom(p));
    if(!ms.length&&!ps.length)continue;
    s+=`<details class="sg" data-sys="${sy.id}" ${closed.has(sy.id)?'':'open'}><summary style="--c:${sy.color}"><i></i><span>${sy.name}</span><small>${ms.length}/${ms.length+ps.length}</small></summary>`+
      ms.map(m=>`<a href="#${m.id}" data-id="${m.id}"><span>${m.short}</span>${pips(m)}</a>`).join('')+
      ps.map(p=>`<a class="plan" href="#${p.id}" data-id="${p.id}" title="${esc(p.desc)}">${p.name}</a>`).join('')+`</details>`}
  tree.innerHTML=s;
  $$('.sg',tree).forEach(d=>d.addEventListener('toggle',()=>{const c=$$('.sg',tree).filter(x=>!x.open).map(x=>x.dataset.sys);store.set('closed',c.join(','))}));
  mark()}
function prog(){
  const vis=chapters.filter(HV.inDom),pl=HV.planned.filter(HV.inDom);
  const tabs=vis.reduce((a,m)=>a+HV.chDone(m),0),tot=(vis.length+pl.length)*6;
  const q=vis.filter(m=>HV.quizBank[m.id]),qd=q.filter(m=>HV.score(m.id)).length;
  $('prog').innerHTML=`<div class="pr"><span>內容完成度</span><b>${tabs} / ${tot} 分頁</b></div><i class="bar"><i style="width:${tot?tabs/tot*100:0}%"></i></i>
  <div class="pr" style="margin-top:10px"><span>測驗完成</span><b>${qd} / ${q.length} 章</b></div><i class="bar"><i style="width:${q.length?qd/q.length*100:0}%"></i></i>`}
function setDom(d){HV.dom=d;store.set('dom',d);$$('#domseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dom===d));
  drawTree();prog();dispatchEvent(new Event('hv-dom'));const [v]=parse();if(v==='cx'||v==='sub')summary(v);if(v==='search')search()}
$('domseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setDom(b.dataset.dom)});
$$('#domseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dom===HV.dom));
/* 主題 */
const TH=[['auto','跟隨系統'],['light','亮色'],['dark','暗色']];
function theme(t){t=t||store.get('theme','auto');if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
  store.set('theme',t);$('theme').textContent='主題：'+TH.find(x=>x[0]===t)[1]}
$('theme').addEventListener('click',()=>{const t=store.get('theme','auto'),i=TH.findIndex(x=>x[0]===t);theme(TH[(i+1)%3][0])});theme();

/* ---------- 章節 ---------- */
const specials={search:'全文搜尋',cx:'試車總表',sub:'送審總表',plan:'規劃中章節'};
app.innerHTML=HV.mods.filter(m=>m.sys==='home').map(m=>`<section class="view" id="v-${m.id}">${m.html}</section>`).join('')+
  Object.keys(specials).map(id=>`<section class="view" id="v-${id}"></section>`).join('')+
  chapters.map(m=>`<section class="view" id="v-${m.id}"></section>`).join('');
const readMin=h=>{const vis=h.replace(/<details\b[^>]*class="more"[^>]*>[\s\S]*?<\/details>/gi,'').replace(/<svg\b[\s\S]*?<\/svg>/gi,'').replace(/<[^>]+>/g,'').replace(/\s+/g,'').length;return Math.max(1,Math.round(vis/450))};
const docWrap=(m,p,h)=>`<div class="band doclay"><article class="doc"><span class="readtime">⏱ 約 ${readMin(h)} 分鐘（重點先行）</span>${h}</article><aside class="toc" aria-label="本頁目錄"></aside></div>`;
const pLabel=(m,p)=>(m&&m.paneLabels&&m.paneLabels[p])||PL[p];
const nextNav=(m,p)=>{const i=DOC.indexOf(p),pr=DOC[i-1],nx=DOC[i+1];
  return `<div class="band pnav">${pr?`<a href="#${m.id}/${pr}" class="prev"><small>上一步</small>${pLabel(m,pr)}</a>`:'<span></span>'}${nx?`<a href="#${m.id}/${nx}" class="next"><small>下一步</small>${pLabel(m,nx)}</a>`:`<a href="#${m.id}/quiz" class="next"><small>學完了</small>做測驗</a>`}</div>`};
for(const m of chapters){
  const sec=$('v-'+m.id),T=HV.engTabs[m.id]||{},sy=SYS.get(m.sys);
  const sub=HV.subgraph(GD,m.id),nbs=sub.nodes.filter(n=>n.id!==m.id&&n.kind!=='sys');
  const chips=(k,t)=>{const a=nbs.filter(n=>n.kind===k);return a.length?`<h5>${t}</h5><div class="gchips">${a.map(n=>{const h=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;return h&&h!==m.id?`<a href="#${h}" class="k-${n.kind}" style="--c:${n.color||''}" title="${esc(n.desc||'')}">${n.name}</a>`:`<span class="k-${n.kind}" style="--c:${n.color||''}" title="${esc(n.desc||'')}">${n.name}</span>`}).join('')}</div>`:''};
  const pane=p=>{
    if(p==='learn')return m.html+nextNav(m,'learn');
    if(HV.ENG_PANES.includes(p))return (T[p]?docWrap(m,p,T[p]):`<div class="band"><div class="todo"><b>${PL[p]}・尚未撰寫</b><p>這個分頁預計包含：${PH[p]}。</p></div></div>`)+nextNav(m,p);
    if(p==='quiz')return `<div class="band"><div class="qz" id="qz-${m.id}"></div></div>`;
    return `<div class="band rel"><div class="intro"><div><h2>${m.short}的關聯</h2><p>這一章連到的設備與觀念；點圖中節點可直接跳過去。<a href="#home">回到總覽關係圖 →</a></p></div></div>
    <div class="relwrap"><div class="gr gr-sm" id="lg-${m.id}"><svg></svg></div><div class="gpanel static">${chips('chapter','相關設備')}${chips('plan','規劃中的相關章節')}${chips('concept','本章觀念')}</div></div></div>`};
  sec.innerHTML=`<div class="cbar" style="--c:${sy.color}"><div class="in">
  <div class="ct"><div class="crumb"><a href="#home">總覽</a><span>/</span><span class="sy"><i></i>${sy.name}</span>${domTag(m)}</div><b>${m.name}</b></div>
  <nav class="tabs" aria-label="章節分頁">${HV.PANES.map(([p,l])=>`<a href="#${m.id}/${p}" data-p="${p}" class="${HV.paneDone(m,p)?'':'empty'}">${pLabel(m,p)}${p==='quiz'?`<em>${HV.quizBank[m.id]?.qs.length||''}</em>`:p==='links'?`<em>${nbs.length}</em>`:''}</a>`).join('')}</nav></div></div>
  ${HV.PANES.map(([p])=>`<div class="pane" data-pane="${p}">${pane(p)}</div>`).join('')}`;
  $$('.pane',sec).forEach(pn=>{const p=pn.dataset.pane;
    $$('h3',pn).forEach((h,k)=>h.id=`${m.id}~${p}~${k}`);
    const toc=pn.querySelector('.toc');if(toc){const hs=$$('.doc h3',pn);toc.innerHTML=hs.length>1?`<b>本頁目錄</b>${hs.map((h,k)=>`<a href="#${m.id}/${p}/${k}">${esc(h.textContent)}</a>`).join('')}`:''}});
  sec.querySelector('.pane[data-pane=learn] .intro')?.classList.add('first');
}
for(const m of HV.mods){try{m.init&&m.init()}catch(e){console.error('模組初始化失敗：'+m.id,e);$('v-'+m.id)?.insertAdjacentHTML('afterbegin',`<div class="band"><div class="alert bad">此章節載入失敗：${m.id}</div></div>`)}}

/* ---------- 全文搜尋 ---------- */
let IDX=null;
function buildIdx(){IDX=[];
  for(const m of chapters){
    IDX.push({m,p:'learn',href:'#'+m.id,title:m.name,text:m.desc,kind:'章節'});
    for(const p of DOC){const pn=document.querySelector(`#v-${m.id} .pane[data-pane=${p}]`);if(!pn||!HV.paneDone(m,p))continue;
      const hs=$$('h3',pn);
      hs.forEach((h,k)=>{const r=document.createRange();r.setStartAfter(h);const nx=hs[k+1];if(nx)r.setEndBefore(nx);else r.setEndAfter(pn.lastChild);
        const secEl=h.closest('section'),gist=secEl&&secEl.querySelector('.gist')?.textContent.trim();
        const bodyTxt=r.toString().replace(/\s+/g,' ');
        IDX.push({m,p,href:`#${m.id}/${p}/${k}`,title:h.textContent.trim(),text:(gist?gist+' — ':'')+bodyTxt.slice(0,4000),kind:PL[p]})})}
    (HV.quizBank[m.id]?.qs||[]).forEach(q=>IDX.push({m,p:'quiz',href:`#${m.id}/quiz`,title:q.text.split('\n')[0],text:q.exp+' '+(q.opts||[]).map(o=>o.t).join(' '),kind:'測驗'}));
  }
  HV.concepts.forEach(c=>{const m=chapters.find(x=>x.id===c.home);IDX.push({m,p:'learn',href:m?'#'+m.id:null,title:c.name,text:c.desc,kind:'觀念'})});
  HV.planned.forEach(p=>IDX.push({m:null,pl:p,p:'plan',href:null,title:p.name,text:p.desc,kind:'規劃中'}));
}
let sPane='all';
const SF=[['all','全部'],...DOC.map(p=>[p,PL[p]]),['quiz','測驗']];
function snip(t,toks){const L=t.toLowerCase();let i=-1;for(const k of toks){i=L.indexOf(k);if(i>=0)break}
  let s=i<0?t.slice(0,120):(i>50?'…':'')+t.slice(Math.max(0,i-50),i+110)+(t.length>i+110?'…':'');s=esc(s);
  for(const k of toks)s=s.replace(new RegExp(esc(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),x=>`<mark>${x}</mark>`);return s}
function search(){
  if(!IDX)buildIdx();
  const v=$('v-search'),q=$('find').value.trim(),toks=q.toLowerCase().split(/\s+/).filter(Boolean);
  if(!v.innerHTML)v.innerHTML=`<div class="band"><div class="intro"><div><h2>全文搜尋</h2><p>搜尋所有章節的原理、設計、送審、施工、試車、維運內容與題庫。多個關鍵字用空白分開（同時符合）。左側「領域」切換會一起篩選。</p></div></div>
  <div class="sbar"><input type="search" id="find2" placeholder="例如：試壓、NPSH、HEPA 洩漏、CDU 流量" aria-label="搜尋"><div class="seg" id="sf">${SF.map(([k,l])=>`<button data-k="${k}">${l}</button>`).join('')}</div></div><div id="sres"></div></div>`;
  const f2=$('find2');if(document.activeElement!==f2)f2.value=q;
  $$('#sf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===sPane));
  const res=$('sres');
  if(!toks.length){res.innerHTML='<p class="none">輸入關鍵字開始搜尋。</p>';return}
  const hits=IDX.filter(e=>(sPane==='all'||e.p===sPane)&&(e.m?HV.inDom(e.m):HV.inDom(e.pl||{}))).map(e=>{const T=e.title.toLowerCase(),X=e.text.toLowerCase();let s=0;
      for(const k of toks){const a=T.includes(k),b=X.includes(k);if(!a&&!b)return null;s+=a?3:1}return{e,s}}).filter(Boolean).sort((a,b)=>b.s-a.s);
  if(!hits.length){res.innerHTML=`<p class="none">找不到「${esc(q)}」。試試較短的關鍵字或切換「全部」。</p>`;return}
  const grp=new Map();hits.slice(0,300).forEach(({e})=>{const k=e.m?e.m.id:'plan';if(!grp.has(k))grp.set(k,[]);grp.get(k).push(e)});
  res.innerHTML=`<p class="cnt">${hits.length} 筆結果${hits.length>300?'（顯示前 300 筆）':''}</p>`+[...grp].map(([k,es])=>{const m=es[0].m,sy=m&&SYS.get(m.sys);
    return `<div class="sgrp" style="--c:${sy?sy.color:'var(--mute)'}"><h4>${m?`<a href="#${m.id}">${m.name}</a> ${domTag(m)}`:'規劃中章節'}</h4>${es.map(e=>`${e.href?`<a class="hit" href="${e.href}">`:'<div class="hit">'}<span class="pk p-${e.p}">${e.kind}</span><b>${snip(e.title,toks)}</b><span class="sn">${snip(e.text,toks)}</span>${e.href?'</a>':'</div>'}`).join('')}</div>`}).join('');
}
/* 給 AI 問答（js/ask.js）用：關鍵字找小節、讀小節、目前位置 */
HV.kbFind=(q,n=8)=>{if(!IDX)buildIdx();const toks=String(q).toLowerCase().split(/\s+/).filter(Boolean);if(!toks.length)return[];
  return IDX.filter(e=>e.m&&e.href).map(e=>{const T=e.title.toLowerCase(),X=e.text.toLowerCase();let s=0;for(const k of toks){const a=T.includes(k),b=X.includes(k);if(a)s+=3;else if(b)s+=1}return{e,s}})
   .filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,n).map(({e})=>({ref:e.href,chapter:e.m.name,tab:e.kind,title:e.title,excerpt:e.text.slice(0,600)}))};
HV.kbRead=ref=>{if(!IDX)buildIdx();const e=IDX.find(x=>x.href===ref);return e?{ref,chapter:e.m?e.m.name:'',tab:e.kind,title:e.title,text:e.text}:null};
HV.kbHere=()=>{const [v,p,k]=parse();if(!chIds.has(v))return{view:v};const m=chapters.find(x=>x.id===v),pn=document.querySelector(`#v-${v} .pane[data-pane=${p}]`);
  return{view:v,chapter:m.name,tab:PL[p],text:pn?pn.innerText.replace(/\s+/g,' ').slice(0,6000):''}};
HV.kbRefs=()=>{if(!IDX)buildIdx();return new Set(IDX.filter(e=>e.href).map(e=>e.href))};
let sT=0;
function onFind(val){$('find').value=val;clearTimeout(sT);sT=setTimeout(()=>{if(parse()[0]!=='search')location.hash='search';else{history.replaceState(null,'','#search/'+encodeURIComponent(val));search()}},120)}
$('find').addEventListener('input',e=>onFind(e.target.value));
$('find').addEventListener('keydown',e=>{if(e.key==='Enter'){location.hash='search/'+encodeURIComponent(e.target.value.trim())}});
app.addEventListener('input',e=>{if(e.target.id==='find2')onFind(e.target.value)});
app.addEventListener('click',e=>{const b=e.target.closest('#sf button');if(b){sPane=b.dataset.k;search()}});
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('find').focus();side.classList.add('open');document.body.classList.add('nav-open')}});

/* ---------- 試車總表 / 送審總表 ---------- */
function summary(v){
  const p=v==='cx'?'test':'review',el=$('v-'+v);
  const intro=v==='cx'?['試車總表','彙整各章「測試試車」分頁的檢查清單：出廠測試、單機試車、系統測試的檢查項目與驗收標準。可直接列印帶到現場。']
    :['送審總表','彙整各章「送審審查」分頁的檢查清單：型錄、計算書、施工圖、測試報告要看的項目。可直接列印當審查底稿。'];
  let body='',n=0;
  for(const sy of HV.systems){
    const ms=chapters.filter(m=>m.sys===sy.id&&HV.inDom(m));if(!ms.length)continue;
    let s='';
    for(const m of ms){const pn=document.querySelector(`#v-${m.id} .pane[data-pane=${p}]`);const lists=pn?$$('ul.chk',pn):[];
      if(!lists.length){s+=`<div class="sm-ch none"><h4><a href="#${m.id}/${p}">${m.name}</a></h4><p>尚未撰寫</p></div>`;continue}
      n++;s+=`<div class="sm-ch"><h4><a href="#${m.id}/${p}">${m.name}</a> ${domTag(m)}</h4>`+lists.map(ul=>{let h=ul.previousElementSibling;while(h&&h.tagName!=='H3'&&h.tagName!=='H4')h=h.previousElementSibling;
        const t=h?(h.tagName==='H3'?h:h).textContent:'',hh=ul.closest('section,.sec')?.querySelector('h3'),a=hh?hh.id.split('~')[2]:null;
        return `<div class="sm-l"><h5>${a!=null?`<a href="#${m.id}/${p}/${a}">${esc(t)}</a>`:esc(t)}</h5>${ul.outerHTML}</div>`}).join('')+`</div>`}
    body+=`<section class="sm-sys" style="--c:${sy.color}"><h3><i></i>${sy.name}</h3>${s}</section>`}
  el.innerHTML=`<div class="band"><div class="intro"><div><h2>${intro[0]}</h2><p>${intro[1]}</p></div><div class="key"><button class="btn" onclick="print()">列印 / 存 PDF</button></div></div>
  ${n?'':'<div class="alert mid">目前還沒有章節寫好這個分頁。</div>'}${body}</div>`}

/* ---------- 規劃中章節 ---------- */
function planView(id){const p=HV.planned.find(x=>x.id===id),sy=SYS.get(p.sys);
  const rel=(p.links||[]).map(x=>chapters.find(m=>m.id===x)||HV.planned.find(m=>m.id===x)).filter(Boolean);
  $('v-plan').innerHTML=`<div class="cbar" style="--c:${sy.color}"><div class="in"><div class="ct"><div class="crumb"><a href="#home">總覽</a><span>/</span><span class="sy"><i></i>${sy.name}</span>${domTag(p)}</div><b>${p.name}</b></div></div></div>
  <div class="band"><div class="todo"><b>${p.name}・規劃中</b><p>${esc(p.desc)}</p><p style="margin-top:10px">完成後會有原理、設計選型、送審審查、施工安裝、測試試車、維運故障六個分頁。</p></div>
  ${rel.length?`<h4 style="margin:24px 0 8px">相關章節</h4><div class="scl" style="--c:${sy.color};max-width:520px">${rel.map(r=>chIds.has(r.id)?`<a href="#${r.id}"><span>${r.name}</span></a>`:`<a href="#${r.id}" class="pl"><span>${r.name}</span></a>`).join('')}</div>`:''}</div>`}

/* ---------- 路由 ---------- */
const localG={},quizRun={};
function parse(){let h=decodeURIComponent(location.hash.slice(1));let [id,p,k]=h.split('/');
  const mm=(id||'').match(/^(.*)-(quiz|links)$/);if(mm){id=mm[1];p=mm[2]}
  if(id==='paths')return['paths'];
  if(id==='search')return['search',null,null,h.slice(7)];
  if(specials[id]&&id!=='plan')return[id];
  if(HV.planned.some(x=>x.id===id))return['plan',id];
  if(!chIds.has(id))return['home'];
  return[id,PL[p]?p:'learn',k]}
function mark(){const [v]=parse();const cur=v==='plan'?parse()[1]:v;$$('a[data-id]',side).forEach(a=>a.classList.toggle('on',a.dataset.id===cur));
  const o=tree.querySelector('a.on');if(o){const d=o.closest('details');if(d&&!d.open)d.open=true}}
let last='';
function route(){
  const [v,p,k,q]=parse();
  $$('.view',app).forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
  if(v==='search'){if(q!=null&&$('find').value.trim()!==q)$('find').value=q;search()}
  if(v==='cx'||v==='sub')summary(v);
  if(v==='plan')planView(p);
  const sec=$('v-'+v);
  if(chIds.has(v)){
    $$('.pane',sec).forEach(x=>x.classList.toggle('on',x.dataset.pane===p));
    $$('.tabs a',sec).forEach(a=>{a.classList.toggle('on',a.dataset.p===p);if(a.dataset.p===p)a.scrollIntoView({block:'nearest',inline:'nearest'})});
    if(p==='quiz'&&!quizRun[v]){quizRun[v]=1;const el=$('qz-'+v);HV.quizBank[v]?HV.quiz(el,v):el.innerHTML='<div class="alert mid">這一章還沒有題庫。</div>'}
    if(p==='links'&&!localG[v])localG[v]=HV.graph($('lg-'+v),HV.subgraph(GD,v),{focus:v,local:true,onOpen:n=>{const t=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;if(t&&t!==v)location.hash=t}});
    markVisit(v,p);
    dispatchEvent(new CustomEvent('hv-pane',{detail:{id:v,pane:p}}));
  }
  mark();side.classList.remove('open');document.body.classList.remove('nav-open');
  const key=v+'/'+p+'/'+(k??'');
  if(key!==last){last=key;const t=k!=null&&document.getElementById(`${v}~${p}~${k}`);
    if(t){requestAnimationFrame(()=>{t.scrollIntoView({block:'start'});t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')})}else if(v!=='search'||!q)window.scrollTo(0,0)}
  document.title=(v==='home'?'':(v==='paths'?'學習路線':chIds.has(v)?(()=>{const m=chapters.find(x=>x.id===v);return m.short+' · '+pLabel(m,p)})():v==='plan'?HV.planned.find(x=>x.id===p).name:specials[v])+' — ')+'空調液冷工程知識庫';
}
addEventListener('hashchange',route);
addEventListener('hv-score',()=>{drawTree();prog()});
$('menu').addEventListener('click',()=>{side.classList.toggle('open');document.body.classList.toggle('nav-open')});
$('scrim').addEventListener('click',()=>{side.classList.remove('open');document.body.classList.remove('nav-open')});
/* 目錄：捲動時標示目前小節並記錄已讀 */
const tocObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const [id,p,k]=e.target.id.split('~');const a=document.querySelector(`#v-${id} .pane[data-pane=${p}] .toc a[href="#${id}/${p}/${k}"]`);
  if(a){a.classList.add('seen');a.parentElement.querySelectorAll('a').forEach(x=>x.classList.toggle('on',x===a))}}},{rootMargin:'-120px 0px -70% 0px'});
$$('.doc h3').forEach(h=>tocObs.observe(h));
/* V4 翻卡自測 (.recall) 與圖框燈箱 (figure.fig) */
$$('.recall',app).forEach(r=>{r.setAttribute('tabindex','0');r.setAttribute('role','button');if(!r.hasAttribute('aria-expanded'))r.setAttribute('aria-expanded','false')});
const togRecall=r=>{const ex=r.getAttribute('aria-expanded')==='true';r.setAttribute('aria-expanded',ex?'false':'true')};
app.addEventListener('click',e=>{
  const rc=e.target.closest('.recall');if(rc){togRecall(rc);return}
  const fg=e.target.closest('figure.fig');if(fg&&fg.querySelector('svg')){
    let lb=$('hv-fig-lb');if(!lb){lb=document.createElement('div');lb.id='hv-fig-lb';lb.className='fig-lb';
      lb.innerHTML='<div class="fig-lb-in"><button type="button" class="fig-lb-x" aria-label="關閉">×</button><div class="fig-lb-body"></div></div>';
      document.body.append(lb);lb.onclick=ev=>{if(ev.target===lb||ev.target.closest('.fig-lb-x'))lb.classList.remove('on')};
      addEventListener('keydown',ev=>{if(ev.key==='Escape')lb.classList.remove('on')})}
    lb.querySelector('.fig-lb-body').innerHTML=fg.querySelector('svg').outerHTML;lb.classList.add('on');
  }
});
app.addEventListener('keydown',e=>{const rc=e.target.closest('.recall');if(rc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();togRecall(rc)}});
drawTree();prog();route();
dispatchEvent(new Event('hv-ready'));
}
