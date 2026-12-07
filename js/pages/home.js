/* 首頁：關係圖 + 章節卡片與學習進度 */
HV.mod({id:'home',group:'home',order:0,name:'關係圖',short:'關係圖',desc:'',
html:`<div class="band gband">
<div class="intro"><div><h2>設備與觀念的關係圖</h2>
<p>大圓是設備章節，小點是觀念，虛線圓是規劃中的章節。滑過節點看它連到誰，點一下看說明，再按「開啟章節」進入。可拖曳節點、滾輪縮放、拖曳空白處平移。</p></div>
<div class="key"><span><i style="background:#6ea8fe"></i>空氣側</span><span><i style="background:#f0a35a"></i>冷熱源與水側</span><span><i style="background:#8b949e"></i>觀念</span><span><i style="background:transparent;border:1px dashed #8b949e;height:8px"></i>規劃中</span></div></div>
<div class="gr gr-main" id="g-main">
<svg></svg>
<div class="gtool">
<input type="search" id="g-q" placeholder="搜尋節點，例如 濕球、Approach" aria-label="搜尋節點">
<div class="gtg"><button aria-pressed="true" data-f="concept">觀念</button><button aria-pressed="true" data-f="plan">規劃中</button><button data-f="re">重新排列</button></div>
</div>
<aside class="gpanel" id="g-panel" hidden></aside>
</div>
<div id="home-stats" class="hstats"></div>
<div id="home-cards"></div>
</div>`,
init(){
const D=HV.graphData(),panel=$('g-panel');
const kindName={chapter:'設備章節',concept:'觀念',plan:'規劃中'},grpName={air:'空氣側',plant:'冷熱源與水側'};
function show(n){
  if(!n){panel.hidden=true;return}
  const nb=D.edges.filter(e=>e.s===n.id||e.t===n.id).map(e=>D.N.get(e.s===n.id?e.t:e.s));
  const sec=(k,t)=>{const a=nb.filter(x=>x.kind===k);return a.length?`<h5>${t}</h5><div class="gchips">${a.map(x=>`<button data-id="${x.id}" class="k-${x.kind} g-${x.group||''}">${x.name}</button>`).join('')}</div>`:''};
  const target=n.kind==='chapter'?n.id:n.kind==='concept'?n.home:null,tn=target&&D.N.get(target);
  panel.innerHTML=`<button class="gx" aria-label="關閉">×</button><span class="gk">${kindName[n.kind]}${n.group?' · '+grpName[n.group]:''}</span><h4>${n.full}</h4><p>${n.desc||''}</p>`+
    (target?`<a class="gopen" href="#${target}">${n.kind==='chapter'?'開啟章節':'到「'+tn.name+'」看說明'} →</a>`:`<span class="gk">尚未建立章節</span>`)+
    sec('chapter','相關設備')+sec('plan','規劃中')+sec('concept','相關觀念');
  panel.hidden=false}
panel.addEventListener('click',e=>{if(e.target.closest('.gx')){g.select(null);return}const b=e.target.closest('[data-id]');if(b)g.select(b.dataset.id,true)});
const g=HV.graph($('g-main'),D,{onSelect:show,onOpen:n=>{const t=n.kind==='chapter'?n.id:n.home;if(t)location.hash=t}});
$('g-q').addEventListener('input',e=>g.search(e.target.value.trim()));
document.querySelector('#g-main .gtg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.f==='re'){g.reheat();return}const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);g.show(b.dataset.f,on)});
const G={air:'空氣側',plant:'冷熱源與水側'};
const mods=HV.mods.filter(m=>m.group!=='home').sort((a,b)=>a.order-b.order);
function cards(){
  let done=0,tot=0,got=0;
  mods.forEach(m=>{const b=HV.quizBank[m.id],s=HV.score(m.id);if(b){tot+=b.qs.length;if(s){done++;got+=s.best}}});
  $('home-stats').innerHTML=[['互動章節',mods.length],['規劃中',HV.planned.length],['觀念節點',HV.concepts.length],['測驗完成',done+' / '+mods.length],['累計答對',got+' / '+tot]].map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join('');
  $('home-cards').innerHTML=Object.entries(G).map(([g2,n])=>`<div class="sec"><h3>${n}</h3><div class="eqgrid">`+
  mods.filter(m=>m.group===g2).map(m=>{const b=HV.quizBank[m.id],s=HV.score(m.id),p=b&&s?Math.round(s.best/b.qs.length*100):0;
    const st=b?(s?'測驗最佳 '+s.best+' / '+b.qs.length:b.qs.length+' 題測驗'):'—';
    return `<a class="eq g-${m.group}" href="#${m.id}"><b>${m.name}</b><span>${m.desc}</span><div class="eqf"><em>${st}</em><i class="bar"><i style="width:${p}%"></i></i></div></a>`}).join('')+
  HV.planned.filter(p=>p.group===g2).map(p=>`<div class="eq plan"><b>${p.name}</b><span>${p.desc}</span><div class="eqf"><em>規劃中</em></div></div>`).join('')+`</div></div>`).join('');
}
cards();addEventListener('hv-score',cards);addEventListener('hv-quiz-loaded',cards);
}});
