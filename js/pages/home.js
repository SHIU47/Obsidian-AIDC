/* 首頁：總覽（統計、系統地圖、分層關係圖） */
HV.mod({id:'home',sys:'home',order:0,name:'總覽',short:'總覽',desc:'',
html:`<div class="band hero">
<p class="eyebrow">資料中心 · 無塵室 · 空調與液冷</p>
<h1>設備工程知識庫</h1>
<p class="lead">每一種設備從<b>原理</b>開始，一路到<b>設計選型、送審審查、施工安裝、測試試車、維運故障</b>，同一套分頁順序。左側用「領域」切換資料中心或無塵室；按 <kbd>/</kbd> 全文搜尋。</p>
<div class="lifecycle" aria-label="章節分頁順序">${HV.PANES.slice(0,6).map(([p,l],i)=>`<span><i>${i+1}</i>${l}</span>`).join('')}</div>
<div id="home-stats" class="hstats"></div>
</div>
<div class="band" style="padding-top:0">
<div class="sech" style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap"><div><h2>學習路線</h2><p>不知道從哪裡開始？依職務與目前學習進度挑一條路線，直奔該讀的關鍵分頁。</p></div><a href="#paths" style="font-size:14px;font-weight:600;color:var(--brand);text-decoration:none">開啟完整學習追蹤 →</a></div>
<div id="home-paths" class="hpaths" style="margin-bottom:40px"></div>
<div class="sech"><h2>系統地圖</h2><p>依熱量流向排列：IT / 製程的熱 → 末端 → 水系統 → 冷源 → 散熱設備排到大氣。實線卡片是已有內容的章節，點點是六個分頁的完成度。</p></div>
<div id="home-map" class="smap"></div>
<div class="sech" style="margin-top:44px"><h2>關係圖</h2><p>預設只顯示系統；<b>點系統展開</b>它的設備，點設備看說明、雙擊進入章節。可拖曳、滾輪縮放。</p></div>
<div class="gr gr-main" id="g-main">
<svg></svg>
<div class="gtool">
<input type="search" id="g-q" placeholder="搜尋節點，例如 CDU、濕球" aria-label="搜尋節點">
<div class="gtg"><button data-f="all">全部展開</button><button data-f="none">全部收合</button><button aria-pressed="false" data-f="concept">觀念</button></div>
</div>
<aside class="gpanel" id="g-panel" hidden></aside>
</div>
</div>`,
init(){
const kindName={chapter:'設備章節',concept:'觀念',plan:'規劃中',sys:'系統'};
const flow=['clean','air','liquid','water','source','reject','basic','mep','flow'];
let g=null,D=null;
function stats(){
  const ch=HV.chapters.filter(HV.inDom),pl=HV.planned.filter(HV.inDom);
  const tabs=ch.reduce((a,m)=>a+HV.chDone(m),0),tot=(ch.length+pl.length)*6;
  const qn=ch.reduce((a,m)=>a+(HV.quizBank[m.id]?.qs.length||0),0);
  $('home-stats').innerHTML=[['章節',ch.length,'/ '+(ch.length+pl.length)],['分頁完成',tabs,'/ '+tot],['題庫',qn,'題'],['觀念',HV.concepts.length,'個']]
    .map(([l,v,u])=>`<div><span>${l}</span><b>${v}<small>${u}</small></b></div>`).join('')}
function map(){
  const dm=(()=>{try{return JSON.parse(localStorage.getItem('hv-path-done')||'{}')}catch(e){return{}}})();
  const hp=$('home-paths');
  if(hp&&HV.paths){
    hp.innerHTML=HV.paths.map(p=>{
      let d=0;p.steps.forEach(s=>{const sc=HV.score(s.id);if(dm[p.id+':'+s.id]||(sc&&sc.n&&sc.best/sc.n>=.7))d++});
      const pct=Math.round(d/p.steps.length*100);
      return `<a href="#paths" class="hp-c" data-pid="${p.id}" style="--c:${p.color}"><div class="hp-t"><span>${p.level}</span><b>${d}/${p.steps.length}</b></div><h4>${p.name}</h4><p>${p.role}</p><i class="bar"><i style="width:${pct}%;background:${p.color}"></i></i></a>`;
    }).join('');
    hp.onclick=e=>{const a=e.target.closest('[data-pid]');if(a)try{localStorage.setItem('hv-path-sel',JSON.stringify(a.dataset.pid))}catch(x){}};
  }
  $('home-map').innerHTML=flow.map(id=>HV.systems.find(s=>s.id===id)).filter(Boolean).map(sy=>{
    const ms=HV.chapters.filter(m=>m.sys===sy.id&&HV.inDom(m)),ps=HV.planned.filter(p=>p.sys===sy.id&&HV.inDom(p));
    if(!ms.length&&!ps.length)return '';
    return `<div class="sc" style="--c:${sy.color}"><div class="sch"><b>${sy.name}</b><small>${ms.length} / ${ms.length+ps.length}</small></div><p>${sy.desc}</p><div class="scl">`+
      ms.map(m=>`<a href="#${m.id}"><span>${m.short}</span><span class="pips">${['learn',...HV.ENG_PANES].map(p=>`<i class="${HV.paneDone(m,p)?'on':''}"></i>`).join('')}</span></a>`).join('')+
      ps.map(p=>`<a class="pl" href="#${p.id}" title="${p.desc}"><span>${p.name}</span></a>`).join('')+`</div></div>`}).join('')}
function show(n){const panel=$('g-panel');
  if(!n){panel.hidden=true;return}
  const nb=D.edges.filter(e=>e.s===n.id||e.t===n.id).map(e=>D.N.get(e.s===n.id?e.t:e.s));
  const sec=(k,t)=>{const a=nb.filter(x=>x.kind===k);return a.length?`<h5>${t}</h5><div class="gchips">${a.map(x=>`<button data-id="${x.id}" class="k-${x.kind}" style="--c:${x.color||''}">${x.name}</button>`).join('')}</div>`:''};
  const target=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null,tn=target&&D.N.get(target);
  panel.innerHTML=`<button class="gx" aria-label="關閉">×</button><span class="gk">${kindName[n.kind]}${n.dom?' · '+HV.domTag(n).replace(/<[^>]+>/g,' ').trim():''}</span><h4>${n.full}</h4><p>${n.desc||''}</p>`+
    (target?`<a class="gopen" href="#${target}">${n.kind==='chapter'?'開啟章節':'到「'+tn.name+'」看說明'} →</a>`:n.kind==='plan'?`<span class="gk">尚未建立章節</span>`:'')+
    sec('sys','所屬系統')+sec('chapter',n.kind==='sys'?'設備章節':'相關設備')+sec('plan','規劃中')+sec('concept','相關觀念')+sec('sys',n.kind==='sys'?'相連系統':'');
  panel.hidden=false}
function boot(){
  D=HV.GD;
  g=HV.graph($('g-main'),D,{onSelect:show,onOpen:n=>{const t=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null;if(t)location.hash=t}});
  $('g-panel').addEventListener('click',e=>{if(e.target.closest('.gx')){g.select(null);return}const b=e.target.closest('[data-id]');if(b)g.select(b.dataset.id,true)});
  $('g-q').addEventListener('input',e=>g.search(e.target.value.trim()));
  document.querySelector('#g-main .gtg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.f==='all'){g.all(true);return}if(b.dataset.f==='none'){g.all(false);return}
    const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);g.show(b.dataset.f,on)});
  g.domain(HV.dom);stats();map()}
addEventListener('hv-ready',boot);
addEventListener('hv-dom',()=>{if(g)g.domain(HV.dom);stats();map()});
addEventListener('hv-score',()=>{stats();map()});
addEventListener('hv-visit',()=>{stats();map()});
}});
