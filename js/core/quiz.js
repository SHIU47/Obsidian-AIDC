/* 測驗引擎：讀取 quiz/*.md（可直接在 Obsidian 編輯），單選題與計算題，成績存在本機瀏覽器 */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/\n/g,'<br>');
HV.parseQuiz=function(md){
  md=md.replace(/\r/g,'');let title='';
  md=md.replace(/^---\n([\s\S]*?)\n---\n?/,(m,b)=>{const t=b.match(/title:\s*(.+)/);if(t)title=t[1].trim();return ''});
  const qs=[];
  for(const block of md.split(/\n(?=## )/)){
    const b=block.trim();if(!b.startsWith('## '))continue;
    const L=b.split('\n'),q={text:L[0].replace(/^##\s*/,'').trim(),opts:[],exp:[],type:'choice'};let body=false;
    for(const l of L.slice(1)){let m;
      if(m=l.match(/^\s*- \[( |x|X)\]\s*(.+)/)){q.opts.push({t:m[2].trim(),ok:m[1]!==' '});body=true}
      else if(m=l.match(/^answer:\s*(-?[\d.,]+)\s*(?:±\s*([\d.]+))?\s*(.*)$/)){q.type='calc';q.ans=+m[1].replace(/,/g,'');q.tol=m[2]?+m[2]:Math.abs(q.ans)*.02;q.unit=m[3].trim();body=true}
      else if(m=l.match(/^>\s?(.*)/)){q.exp.push(m[1]);body=true}
      else if(l.trim()&&!body)q.text+='\n'+l.trim()}
    q.exp=q.exp.join('\n');
    if(q.type==='calc'||q.opts.some(o=>o.ok))qs.push(q)}
  return{title,qs};
};
const KEY='hv-quiz:';
HV.score=id=>{try{return JSON.parse(localStorage.getItem(KEY+id)||'null')}catch(e){return null}};
const save=(id,v)=>{try{localStorage.setItem(KEY+id,JSON.stringify(v))}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
HV.quiz=function(el,id){
  const bank=HV.quizBank[id];
  if(!bank){el.innerHTML='<div class="alert mid">這一章還沒有題庫，新增 quiz/'+id+'.md 即可。</div>';return}
  let set,ans,cur;
  function start(list){set=list.map(q=>({...q,opts:q.type==='choice'?shuffle(q.opts):q.opts}));ans=set.map(()=>null);cur=0;draw()}
  const dots=()=>`<div class="qdots" role="list">${set.map((q,i)=>`<button role="listitem" data-go="${i}" class="${i===cur?'cur ':''}${ans[i]==null?'':ans[i].ok?'ok':'bad'}" aria-label="第 ${i+1} 題"></button>`).join('')}</div>`;
  function draw(){
    if(cur>=set.length)return result();
    const q=set[cur],a=ans[cur],done=a!=null;
    let body='';
    if(q.type==='choice')body=`<div class="qopts">${q.opts.map((o,i)=>{let c='';if(done){if(o.ok)c='right';else if(a.pick===i)c='wrong'}
      return `<button class="qopt ${c}" data-pick="${i}" ${done?'disabled':''}><span class="k">${'ABCDEFG'[i]}</span><span>${inl(o.t)}</span></button>`}).join('')}</div>`;
    else body=`<form class="qcalc"><input type="number" step="any" inputmode="decimal" id="qin" ${done?`value="${a.val}" disabled`:''} placeholder="輸入數值" aria-label="答案"><span class="u">${esc(q.unit)}</span>${done?'':'<button class="btn pri">送出</button>'}</form>`;
    const fb=done?`<div class="qexp ${a.ok?'ok':'bad'}"><p class="v">${a.ok?'答對了':'答錯了'}${q.type==='calc'?`　正確答案 ${q.ans} ${esc(q.unit)}（容許 ±${q.tol}）`:''}</p>${inl(q.exp)}</div>`:'';
    el.innerHTML=`<div class="qhead"><div><span class="qk">${esc(bank.title)}</span><h3>第 ${cur+1} 題 <small>/ ${set.length}</small></h3></div>${dots()}</div>
    <div class="qcard"><div class="qmeta"><span class="qtag ${q.type}">${q.type==='calc'?'計算題':'單選題'}</span></div><p class="qtext">${inl(q.text)}</p>${body}${fb}
    <div class="qnav"><button class="btn" data-go="${cur-1}" ${cur===0?'disabled':''}>上一題</button>${done?`<button class="btn pri" data-go="${cur+1}">${cur===set.length-1?'看成績':'下一題'}</button>`:''}</div></div>`;
    if(!done&&q.type==='calc'){const i=el.querySelector('#qin');i&&i.focus({preventScroll:true})}
  }
  function result(){
    const n=set.length,ok=ans.filter(a=>a&&a.ok).length,pct=Math.round(ok/n*100);
    if(set.length===bank.qs.length){const old=HV.score(id)||{};save(id,{best:Math.max(old.best||0,ok),last:ok,n,t:Date.now()});dispatchEvent(new CustomEvent('hv-score',{detail:id}))}
    const wrong=set.map((q,i)=>[q,i]).filter(([,i])=>!ans[i]||!ans[i].ok);
    const msg=pct===100?'全部答對，這一章已經掌握了。':pct>=75?'觀念大致掌握，把錯題再看一次。':pct>=50?'建議回到「學習」分頁，搭配互動圖再讀一次。':'先從章節內容讀起，再回來挑戰。';
    el.innerHTML=`<div class="qcard qres"><div class="ring" style="--p:${pct}"><b>${ok}<small>/${n}</small></b></div><h3>${pct}%</h3><p>${msg}</p>
    <div class="qnav c"><button class="btn" data-act="all">重新作答</button>${wrong.length?'<button class="btn pri" data-act="wrong">只練錯題</button>':''}</div>
    ${wrong.length?`<div class="qwrong"><h4>錯題回顧</h4>${wrong.map(([q,i])=>`<button data-go="${i}"><span>第 ${i+1} 題</span>${inl(q.text.split('\n')[0])}</button>`).join('')}</div>`:''}</div>`;
    el._wrong=wrong.map(([q])=>bank.qs.find(x=>x.text===q.text));
  }
  el.onclick=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.dataset.pick!=null){const q=set[cur],i=+t.dataset.pick;ans[cur]={pick:i,ok:!!q.opts[i].ok};draw();return}
    if(t.dataset.go!=null){cur=Math.max(0,+t.dataset.go);draw();el.scrollIntoView({block:'start',behavior:'smooth'});return}
    if(t.dataset.act==='all')start(bank.qs);if(t.dataset.act==='wrong')start(el._wrong)};
  el.onsubmit=e=>{e.preventDefault();const v=parseFloat(el.querySelector('#qin').value);if(!Number.isFinite(v))return;const q=set[cur];ans[cur]={val:v,ok:Math.abs(v-q.ans)<=q.tol+1e-9};draw()};
  start(bank.qs);
};
}
