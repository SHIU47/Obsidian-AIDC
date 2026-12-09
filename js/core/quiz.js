/* 測驗引擎 V3：支援單選、多選、計算、看圖題（SVG）、情境題組；提供「練習模式」與「考試模式」 */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/\n/g,'<br>');
const CATS=['原理','設計','送審','施工','試車','維運'];
const CAT_PANE={原理:'learn',設計:'design',送審:'review',施工:'build',試車:'test',維運:'ops'};

/* 取出 ```svg ... ``` 區塊，其餘文字保持原樣 */
function extractSvg(lines){
  const text=[],svgs=[];let inSvg=false,buf=[];
  for(const l of lines){
    if(!inSvg&&/^```svg\s*$/i.test(l.trim())){inSvg=true;buf=[];continue}
    if(inSvg&&/^```\s*$/.test(l.trim())){inSvg=false;svgs.push(buf.join('\n'));continue}
    if(inSvg)buf.push(l);else text.push(l);
  }
  return{text:text.join('\n').trim(),svg:svgs.join('\n')};
}

/* 解析題庫（向下相容 V1/V2 舊格式） */
HV.parseQuiz=function(md){
  md=md.replace(/\r/g,'');let title='';
  md=md.replace(/^---\n([\s\S]*?)\n---\n?/,(m,b)=>{const t=b.match(/title:\s*(.+)/);if(t)title=t[1].trim();return ''});
  const qs=[];
  let gid=0;

  function parseBlock(rawBlock,groupObj){
    const b=rawBlock.trim();if(!b.startsWith('## '))return;
    const L=b.split('\n');
    let head=L[0].replace(/^##\s*/,'').trim(),cat='未分類';
    const cm=head.match(/^\[(原理|設計|送審|施工|試車|維運)\]\s*(.+)$/);
    if(cm){cat=cm[1];head=cm[2].trim()}
    else{
      const cm2=head.match(/^\[([^\]]+)\]\s*(.+)$/);
      if(cm2){cat=cm2[1].trim();head=cm2[2].trim()}
    }
    const q={text:head,cat,level:2,opts:[],exp:[],type:'choice',svg:'',group:groupObj||null};
    const stemLines=[];let body=false;
    for(const l of L.slice(1)){
      let m;
      if(!body&&(m=l.match(/^level:\s*([123])\s*$/))){q.level=+m[1];continue}
      if(m=l.match(/^\s*- \[( |x|X)\]\s*(.+)/)){q.opts.push({t:m[2].trim(),ok:m[1]!==' '});body=true}
      else if(m=l.match(/^answer:\s*(-?[\d.,]+)\s*(?:±\s*([\d.]+))?\s*(.*)$/)){
        q.type='calc';q.ans=+m[1].replace(/,/g,'');q.tol=m[2]?+m[2]:Math.abs(q.ans)*.02;q.unit=m[3].trim();body=true;
      }
      else if(m=l.match(/^>\s?(.*)/)){q.exp.push(m[1]);body=true}
      else if(!body)stemLines.push(l);
    }
    const ex=extractSvg(stemLines);
    if(ex.text)q.text+='\n'+ex.text;
    q.svg=ex.svg;
    q.exp=q.exp.join('\n').trim();
    const okCount=q.opts.filter(o=>o.ok).length;
    if(q.type!=='calc'&&okCount>1)q.type='multi';
    if(q.type==='calc'||okCount>0)qs.push(q);
  }

  // 先切分題組（# 題組：標題 ... # /題組）與一般段落
  const lines=md.split('\n');
  let i=0;
  while(i<lines.length){
    const gm=lines[i].match(/^#\s*題組：\s*(.+)$/);
    if(gm){
      const gTitle=gm[1].trim();gid++;
      const gLines=[];i++;
      while(i<lines.length&&!/^#\s*\/題組\s*$/.test(lines[i].trim())){gLines.push(lines[i]);i++}
      if(i<lines.length)i++; // 跳過 # /題組
      const gRaw=gLines.join('\n');
      const firstQ=gRaw.search(/^## /m);
      const stemRaw=firstQ>=0?gRaw.slice(0,firstQ):gRaw;
      const qRaw=firstQ>=0?gRaw.slice(firstQ):'';
      const stemEx=extractSvg(stemRaw.split('\n'));
      const gObj={id:'g'+gid,title:gTitle,stem:stemEx.text,svg:stemEx.svg};
      for(const blk of qRaw.split(/\n(?=## )/))parseBlock(blk,gObj);
    }else{
      const buf=[];
      while(i<lines.length&&!/^#\s*題組：/.test(lines[i])){buf.push(lines[i]);i++}
      for(const blk of buf.join('\n').split(/\n(?=## )/))parseBlock(blk,null);
    }
  }
  return{title,qs};
};

const KEY='hv-quiz:';
HV.score=id=>{try{return JSON.parse(localStorage.getItem(KEY+id)||'null')}catch(e){return null}};
const saveScore=(id,v)=>{try{localStorage.setItem(KEY+id,JSON.stringify(v))}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* 打亂題目順序，但題組整組一起移動且組內順序不變 */
function shuffleKeepingGroups(list){
  const units=[],seen=new Set();
  for(const q of list){
    if(q.group){
      if(!seen.has(q.group.id)){
        seen.add(q.group.id);
        units.push(list.filter(x=>x.group&&x.group.id===q.group.id));
      }
    }else units.push([q]);
  }
  return shuffle(units).flat();
}

/* 準備作答題組（保留原始索引 ref 供錯題重練，選項各自洗牌） */
function prepareSet(list,shuffleOrder){
  const ordered=shuffleOrder?shuffleKeepingGroups(list):list.slice();
  return ordered.map(q=>({
    ...q,
    _src:q._src||q,
    opts:(q.type==='choice'||q.type==='multi')?shuffle(q.opts):q.opts
  }));
}

/* 判斷單題是否答對 */
function gradeOne(q,a){
  if(!a)return false;
  if(q.type==='choice')return !!(q.opts[a.pick]&&q.opts[a.pick].ok);
  if(q.type==='multi'){
    const picks=new Set(a.picks||[]);
    return q.opts.every((o,i)=>o.ok===picks.has(i));
  }
  if(q.type==='calc')return Number.isFinite(a.val)&&Math.abs(a.val-q.ans)<=q.tol+1e-9;
  return false;
}

/* 共用 SVG 燈箱預覽 */
function openSvgZoom(svgHtml){
  let lb=document.getElementById('hv-svg-lb');
  if(!lb){
    lb=document.createElement('div');lb.id='hv-svg-lb';lb.className='qsvg-lb';
    lb.innerHTML='<div class="qsvg-lb-in"><button type="button" class="qsvg-lb-x" aria-label="關閉預覽">×</button><div class="qsvg-lb-body"></div></div>';
    document.body.append(lb);
    lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.qsvg-lb-x'))lb.classList.remove('on')});
    addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
  }
  lb.querySelector('.qsvg-lb-body').innerHTML=svgHtml;
  lb.classList.add('on');
}

/* 共用：題目卡片繪製輔助 */
const typeLabel=q=>q.type==='calc'?'計算題':q.type==='multi'?'多選題（複選）':'單選題';
const lvlDots=l=>'★'.repeat(l||2)+'☆'.repeat(3-(l||2));
function renderMeta(q){
  const catTag=q.cat&&q.cat!=='未分類'?`<span class="qtag cat">${esc(q.cat)}</span>`:'';
  const chTag=q._chTitle?`<span class="qtag ch">${esc(q._chTitle)}</span>`:'';
  return `<div class="qmeta">${chTag}${catTag}<span class="qtag ${q.type}">${typeLabel(q)}</span><span class="qlvl" title="難度 ${q.level}/3">${lvlDots(q.level)}</span></div>`;
}
function renderGroup(q){
  if(!q.group)return '';
  return `<div class="qgroup"><div class="qgroup-h">題組情境：${esc(q.group.title)}</div>${q.group.stem?`<p>${inl(q.group.stem)}</p>`:''}${q.group.svg?`<div class="qsvg" title="點擊放大檢視">${q.group.svg}</div>`:''}</div>`;
}
function renderSvg(q){
  return q.svg?`<div class="qsvg" title="點擊放大檢視">${q.svg}</div>`:'';
}
function calcTargetText(q){
  return `正確答案 ${q.ans}${q.unit?' '+esc(q.unit):''}（容許 ±${Number(q.tol.toFixed(4))}）`;
}
function userAnsText(q,a){
  if(!a)return '未作答';
  if(q.type==='choice')return a.pick!=null?`${'ABCDEFG'[a.pick]}. ${esc(q.opts[a.pick]?.t||'')}`:'未作答';
  if(q.type==='multi'){
    const p=(a.picks||[]).slice().sort((x,y)=>x-y);
    return p.length?p.map(i=>'ABCDEFG'[i]).join('、'):'未作答';
  }
  return Number.isFinite(a.val)?`${a.val} ${esc(q.unit)}`:'未作答';
}
function rightAnsText(q){
  if(q.type==='choice'){const i=q.opts.findIndex(o=>o.ok);return `${'ABCDEFG'[i]}. ${esc(q.opts[i]?.t||'')}`}
  if(q.type==='multi')return q.opts.map((o,i)=>o.ok?'ABCDEFG'[i]:null).filter(Boolean).join('、');
  return `${q.ans} ${esc(q.unit)}（±${Number(q.tol.toFixed(4))}）`;
}

/* =====================================================================
   共用考試引擎：HV.examRunner(el, cfg)
   cfg: { title, qs, chapterId(選填), passPct(70), defaultMinPerQ(1.5),
          allowModeSwitch(true), onFinish(res), onBack() }
   ===================================================================== */
HV.examRunner=function(el,cfg){
  const passPct=cfg.passPct||70,minPerQ=cfg.defaultMinPerQ||1.5;
  let mode=cfg.startMode||'practice'; // 'practice' | 'exam'
  let examPhase='setup'; // 'setup' | 'run' | 'review'
  let set=[],ans=[],flags=[],cur=0,timerOn=true,secLeft=0,secUsed=0,tickId=0;
  let multiDraft=new Set(); // 暫存多選題目前勾選
  let revFilter='all'; // 'all' | 'wrong'

  function stopTimer(){if(tickId){clearInterval(tickId);tickId=0}}
  function fmtTime(s){s=Math.max(0,s);const m=Math.floor(s/60),r=s%60;return String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')}

  function modeBar(){
    if(cfg.allowModeSwitch===false)return '';
    return `<div class="qmodes" role="tablist" aria-label="測驗模式">
      <button type="button" role="tab" aria-selected="${mode==='practice'}" data-mode="practice">練習模式<small>即時看解析</small></button>
      <button type="button" role="tab" aria-selected="${mode==='exam'}" data-mode="exam">考試模式<small>計時・交卷計分</small></button>
    </div>`;
  }

  /* ---------- 練習模式 ---------- */
  function startPractice(list){
    stopTimer();
    set=prepareSet(list,false);
    ans=set.map(()=>null);cur=0;multiDraft=new Set();
    drawPractice();
  }
  const pDots=()=>`<div class="qdots" role="list">${set.map((q,i)=>`<button role="listitem" data-go="${i}" class="${i===cur?'cur ':''}${ans[i]==null?'':ans[i].ok?'ok':'bad'}" aria-label="第 ${i+1} 題"></button>`).join('')}</div>`;
  function drawPractice(){
    if(cur>=set.length)return resultPractice();
    const q=set[cur],a=ans[cur],done=a!=null;
    let body='';
    if(q.type==='choice'){
      body=`<div class="qopts">${q.opts.map((o,i)=>{let c='';if(done){if(o.ok)c='right';else if(a.pick===i)c='wrong'}
        return `<button type="button" class="qopt ${c}" data-pick="${i}" ${done?'disabled':''}><span class="k">${'ABCDEFG'[i]}</span><span>${inl(o.t)}</span></button>`}).join('')}</div>`;
    }else if(q.type==='multi'){
      const picks=done?new Set(a.picks):multiDraft;
      body=`<div class="qopts multi">${q.opts.map((o,i)=>{
        let c=picks.has(i)?'sel':'';
        if(done){if(o.ok)c+=(picks.has(i)?' right':' miss');else if(picks.has(i))c+=' wrong'}
        return `<button type="button" class="qopt ${c}" data-mpick="${i}" ${done?'disabled':''}><span class="k chk">${picks.has(i)?'✓':''}</span><span class="k-ltr">${'ABCDEFG'[i]}</span><span>${inl(o.t)}</span></button>`;
      }).join('')}</div>${done?'':`<div class="qsub"><button type="button" class="btn pri" data-act="msub" ${multiDraft.size?'':'disabled'}>確定送出（已選 ${multiDraft.size} 項）</button></div>`}`;
    }else{
      body=`<form class="qcalc"><input type="number" step="any" inputmode="decimal" id="qin" ${done?`value="${a.val}" disabled`:''} placeholder="輸入數值" aria-label="答案"><span class="u">${esc(q.unit)}</span>${done?'':'<button class="btn pri">送出</button>'}</form>`;
    }
    const fb=done?`<div class="qexp ${a.ok?'ok':'bad'}"><p class="v">${a.ok?'答對了':'答錯了'}${q.type==='calc'?'　'+calcTargetText(q):q.type==='multi'&&!a.ok?'　正確選項：'+rightAnsText(q):''}</p>${inl(q.exp)}</div>`:'';
    el.innerHTML=`${modeBar()}<div class="qhead"><div><span class="qk">${esc(cfg.title)}</span><h3>第 ${cur+1} 題 <small>/ ${set.length}</small></h3></div>${pDots()}</div>
    <div class="qcard">${renderGroup(q)}${renderMeta(q)}<p class="qtext">${inl(q.text)}</p>${renderSvg(q)}${body}${fb}
    <div class="qnav"><button type="button" class="btn" data-go="${cur-1}" ${cur===0?'disabled':''}>上一題</button>${done?`<button type="button" class="btn pri" data-go="${cur+1}">${cur===set.length-1?'看成績':'下一題'}</button>`:''}</div></div>`;
    if(!done&&q.type==='calc'){const inp=el.querySelector('#qin');inp&&inp.focus({preventScroll:true})}
  }
  function resultPractice(){
    const n=set.length,ok=ans.filter(a=>a&&a.ok).length,pct=Math.round(ok/n*100);
    if(cfg.chapterId&&set.length===cfg.qs.length){
      const old=HV.score(cfg.chapterId)||{};
      saveScore(cfg.chapterId,{best:Math.max(old.best||0,ok),last:ok,n,t:Date.now()});
      dispatchEvent(new CustomEvent('hv-score',{detail:cfg.chapterId}));
    }
    const wrong=set.map((q,i)=>[q,i]).filter(([,i])=>!ans[i]||!ans[i].ok);
    const msg=pct===100?'全部答對，這一章已經掌握了。':pct>=passPct?'觀念大致掌握，把錯題再看一次。':pct>=50?'建議回到對應分頁再複習一次。':'先從章節內容讀起，再回來挑戰。';
    el.innerHTML=`${modeBar()}<div class="qcard qres"><div class="ring" style="--p:${pct}"><b>${ok}<small>/${n}</small></b></div><h3>${pct}%</h3><p>${msg}</p>
    <div class="qnav c"><button type="button" class="btn" data-act="all">重新練習</button>${wrong.length?'<button type="button" class="btn pri" data-act="wrong">只練錯題</button>':''}</div>
    ${wrong.length?`<div class="qwrong"><h4>錯題回顧</h4>${wrong.map(([q,i])=>`<button type="button" data-go="${i}"><span>第 ${i+1} 題</span>${inl(q.text.split('\n')[0])}</button>`).join('')}</div>`:''}</div>`;
    el._wrong=wrong.map(([q])=>q._src);
  }

  /* ---------- 考試模式 ---------- */
  function drawExamSetup(){
    stopTimer();examPhase='setup';
    const n=cfg.qs.length,mins=Math.round(n*minPerQ);
    const mc=cfg.qs.filter(q=>q.type==='choice').length,mm=cfg.qs.filter(q=>q.type==='multi').length,mk=cfg.qs.filter(q=>q.type==='calc').length;
    const svgc=cfg.qs.filter(q=>q.svg||(q.group&&q.group.svg)).length;
    el.innerHTML=`${modeBar()}<div class="qcard qsetup">
      <span class="qk">${esc(cfg.title)}</span>
      <h3>正式考試模式</h3>
      <p class="lead">作答期間不顯示對錯與解析，可自由跳題與標記檢查，交卷後統一計分並產出分類弱項診斷。</p>
      <div class="qsetup-grid">
        <div><span>總題數</span><b>${n} 題</b></div>
        <div><span>題型組成</span><b>單選 ${mc} · 多選 ${mm} · 計算 ${mk}${svgc?` · 看圖 ${svgc}`:''}</b></div>
        <div><span>考試時間</span><b>${mins} 分鐘</b></div>
        <div><span>及格門檻</span><b>${passPct} 分</b></div>
      </div>
      <label class="qtimer-chk"><input type="checkbox" id="q-ton" ${timerOn?'checked':''}> 啟用倒數計時（時間到自動交卷）</label>
      <div class="qnav c"><button type="button" class="btn pri" data-act="exam-start">開始考試</button></div>
    </div>`;
  }
  function startExam(list){
    stopTimer();examPhase='run';
    set=prepareSet(list,true);
    ans=set.map(()=>null);flags=set.map(()=>false);cur=0;secUsed=0;
    secLeft=Math.round(set.length*minPerQ*60);
    if(timerOn){
      tickId=setInterval(()=>{
        secLeft--;secUsed++;
        const tm=el.querySelector('#q-timer');
        if(tm){tm.textContent=fmtTime(secLeft);tm.classList.toggle('warn',secLeft<=300)}
        if(secLeft<=0){stopTimer();finishExam(true)}
      },1000);
    }else{
      tickId=setInterval(()=>{secUsed++},1000);
    }
    drawExamRun();
  }
  function examCardHtml(){
    return `<div class="qsheet">${set.map((q,i)=>{
      const a=ans[i],has=a!=null&&(q.type!=='multi'||(a.picks&&a.picks.length));
      return `<button type="button" data-ego="${i}" class="${i===cur?'cur ':''}${has?'ans ':''}${flags[i]?'flg':''}" title="第 ${i+1} 題">${i+1}${flags[i]?'<i></i>':''}</button>`;
    }).join('')}</div>`;
  }
  function syncMultiDraft(){
    const q=set[cur];
    multiDraft=new Set((q&&q.type==='multi'&&ans[cur]&&ans[cur].picks)||[]);
  }
  function drawExamRun(){
    const q=set[cur],a=ans[cur];
    syncMultiDraft();
    let body='';
    if(q.type==='choice'){
      body=`<div class="qopts">${q.opts.map((o,i)=>{
        const sel=a&&a.pick===i?'sel':'';
        return `<button type="button" class="qopt ${sel}" data-epick="${i}"><span class="k">${'ABCDEFG'[i]}</span><span>${inl(o.t)}</span></button>`;
      }).join('')}</div>`;
    }else if(q.type==='multi'){
      body=`<div class="qopts multi">${q.opts.map((o,i)=>{
        const sel=multiDraft.has(i)?'sel':'';
        return `<button type="button" class="qopt ${sel}" data-empick="${i}"><span class="k chk">${sel?'✓':''}</span><span class="k-ltr">${'ABCDEFG'[i]}</span><span>${inl(o.t)}</span></button>`;
      }).join('')}</div>`;
    }else{
      const val=a&&Number.isFinite(a.val)?a.val:'';
      body=`<div class="qcalc"><input type="number" step="any" inputmode="decimal" id="qein" value="${val}" placeholder="輸入數值" aria-label="答案"><span class="u">${esc(q.unit)}</span></div>`;
    }
    const answered=set.filter((x,i)=>ans[i]!=null&&(x.type!=='multi'||(ans[i].picks&&ans[i].picks.length))).length;
    el.innerHTML=`<div class="qexbar">
      <div class="qexbar-l"><b>${esc(cfg.title)}</b><span>已作答 ${answered}/${set.length} 題</span></div>
      <div class="qexbar-r">${timerOn?`<span class="qtimer ${secLeft<=300?'warn':''}" id="q-timer">⏱ ${fmtTime(secLeft)}</span>`:'<span class="qtimer">不計時</span>'}<button type="button" class="btn pri" data-act="submit-exam">交卷</button></div>
    </div>
    ${examCardHtml()}
    <div class="qcard">${renderGroup(q)}
      <div class="qtop-row">${renderMeta(q)}<button type="button" class="qflag ${flags[cur]?'on':''}" data-act="flag">${flags[cur]?'★ 已標記檢查':'☆ 標記稍後檢查'}</button></div>
      <p class="qtext"><span class="qnum">第 ${cur+1} 題</span>${inl(q.text)}</p>${renderSvg(q)}${body}
      <div class="qnav"><button type="button" class="btn" data-ego="${cur-1}" ${cur===0?'disabled':''}>上一題</button>${cur<set.length-1?`<button type="button" class="btn pri" data-ego="${cur+1}">下一題</button>`:`<button type="button" class="btn pri" data-act="submit-exam">完成交卷</button>`}</div>
    </div>`;
    if(q.type==='calc'){const inp=el.querySelector('#qein');if(inp)inp.oninput=()=>{const v=parseFloat(inp.value);ans[cur]=Number.isFinite(v)?{val:v}:null;const sh=el.querySelector('.qsheet');if(sh)sh.outerHTML=examCardHtml()}}
  }

  function finishExam(auto){
    const unans=set.filter((x,i)=>ans[i]==null||(x.type==='multi'&&(!ans[i].picks||!ans[i].picks.length))).length;
    if(!auto&&unans>0&&!confirm(`還有 ${unans} 題尚未作答，確定要現在交卷嗎？`))return;
    stopTimer();examPhase='review';revFilter='all';
    let ok=0;const catStat=new Map();
    set.forEach((q,i)=>{
      const isOk=gradeOne(q,ans[i]);
      if(ans[i])ans[i].ok=isOk;else ans[i]={ok:false};
      if(isOk)ok++;
      const c=q.cat||'未分類';
      if(!catStat.has(c))catStat.set(c,{ok:0,n:0});
      const cs=catStat.get(c);cs.n++;if(isOk)cs.ok++;
    });
    const n=set.length,pct=Math.round(ok/n*100),passed=pct>=passPct;
    if(cfg.chapterId&&set.length===cfg.qs.length){
      const old=HV.score(cfg.chapterId)||{};
      saveScore(cfg.chapterId,{best:Math.max(old.best||0,ok),last:ok,n,t:Date.now()});
      dispatchEvent(new CustomEvent('hv-score',{detail:cfg.chapterId}));
    }
    if(cfg.onFinish)cfg.onFinish({ok,n,pct,passed,sec:secUsed,set,ans});
    drawExamReview(ok,n,pct,passed,catStat);
  }

  function drawExamReview(ok,n,pct,passed,catStat){
    const catRows=CATS.filter(c=>catStat.has(c)).map(c=>{
      const {ok:co,n:cn}=catStat.get(c),cp=Math.round(co/cn*100),weak=cp<60;
      const paneLink=cfg.chapterId&&weak?`<a href="#${cfg.chapterId}/${CAT_PANE[c]}" class="qweak-lnk">複習「${c}」→</a>`:'';
      return `<div class="qcat-row"><span>${c}</span><div class="qcat-bar"><i style="width:${cp}%;background:${weak?'var(--hot)':cp>=passPct?'var(--ok)':'var(--brand)'}"></i></div><b>${co}/${cn} (${cp}%)</b>${paneLink}</div>`;
    }).join('');
    const chBreak=cfg.renderExtraBreakdown?cfg.renderExtraBreakdown(set,ans):'';
    const wrong=set.map((q,i)=>[q,i]).filter(([,i])=>!ans[i]||!ans[i].ok);
    el._wrong=wrong.map(([q])=>q._src);

    const listHtml=set.map((q,i)=>{
      const a=ans[i],isOk=a&&a.ok;
      if(revFilter==='wrong'&&isOk)return '';
      return `<div class="qrev-item ${isOk?'ok':'bad'}" id="qrev-${i}">
        <div class="qrev-h"><span>第 ${i+1} 題</span>${renderMeta(q)}<b class="qrev-st ${isOk?'ok':'bad'}">${isOk?'答對':'答錯'}</b></div>
        ${renderGroup(q)}
        <p class="qtext">${inl(q.text)}</p>${renderSvg(q)}
        <div class="qrev-ans"><span>你的作答：<b>${userAnsText(q,a)}</b></span><span>正確答案：<b>${rightAnsText(q)}</b></span></div>
        <div class="qexp ${isOk?'ok':'bad'}">${inl(q.exp)}</div>
      </div>`;
    }).join('');

    el.innerHTML=`${modeBar()}<div class="qcard qres">
      <div class="ring" style="--p:${pct};--rc:${passed?'var(--ok)':'var(--hot)'}"><b>${pct}<small>分</small></b></div>
      <h3 class="${passed?'ok':'bad'}">${passed?'通過考試':'未達及格'}（${ok} / ${n} 題 · 用時 ${fmtTime(secUsed)}）</h3>
      ${catRows?`<div class="qcats"><h4>六大階段掌握度</h4>${catRows}</div>`:''}
      ${chBreak}
      <div class="qsheet rev">${set.map((q,i)=>`<a href="#qrev-${i}" class="${ans[i].ok?'ok':'bad'}" data-revjump="${i}">${i+1}</a>`).join('')}</div>
      <div class="qnav c">
        ${cfg.onBack?'<button type="button" class="btn" data-act="exam-back">回設定頁</button>':'<button type="button" class="btn" data-act="exam-retry">重新考試</button>'}
        ${wrong.length?`<button type="button" class="btn pri" data-act="wrong-practice">只練錯題（${wrong.length} 題）</button>`:''}
      </div>
    </div>
    <div class="qrev-bar"><h4>逐題解析（${revFilter==='wrong'?`僅顯示錯題 ${wrong.length} 題`:`共 ${n} 題`}）</h4>
      <div class="gtg"><button type="button" data-rf="all" aria-pressed="${revFilter==='all'}">全部題目</button><button type="button" data-rf="wrong" aria-pressed="${revFilter==='wrong'}">只看錯題 (${wrong.length})</button></div>
    </div>
    <div class="qrev-list">${listHtml||'<div class="alert ok">全部答對，沒有錯題！</div>'}</div>`;
    el._lastRes={ok,n,pct,passed,catStat};
  }

  /* ---------- 事件綁定與鍵盤 ---------- */
  el.onclick=e=>{
    const svgBox=e.target.closest('.qsvg');
    if(svgBox){openSvgZoom(svgBox.innerHTML);return}
    const t=e.target.closest('button,a[data-revjump]');if(!t)return;
    if(t.dataset.revjump!=null){e.preventDefault();const tg=el.querySelector('#qrev-'+t.dataset.revjump);tg&&tg.scrollIntoView({behavior:'smooth',block:'start'});return}
    if(t.dataset.mode){mode=t.dataset.mode;if(mode==='practice')startPractice(cfg.qs);else drawExamSetup();return}
    if(t.dataset.rf){revFilter=t.dataset.rf;const r=el._lastRes;if(r)drawExamReview(r.ok,r.n,r.pct,r.passed,r.catStat);return}

    // 練習模式
    if(t.dataset.pick!=null){const q=set[cur],i=+t.dataset.pick;ans[cur]={pick:i,ok:!!q.opts[i].ok};drawPractice();return}
    if(t.dataset.mpick!=null){const i=+t.dataset.mpick;if(multiDraft.has(i))multiDraft.delete(i);else multiDraft.add(i);drawPractice();return}
    if(t.dataset.act==='msub'){const q=set[cur],picks=[...multiDraft];const a={picks};a.ok=gradeOne(q,a);ans[cur]=a;drawPractice();return}
    if(t.dataset.go!=null){cur=Math.max(0,+t.dataset.go);multiDraft=new Set();drawPractice();el.scrollIntoView({block:'start',behavior:'smooth'});return}
    if(t.dataset.act==='all'){startPractice(cfg.qs);return}
    if(t.dataset.act==='wrong'){startPractice(el._wrong);return}

    // 考試模式
    if(t.dataset.act==='exam-start'){const chk=el.querySelector('#q-ton');timerOn=chk?chk.checked:true;startExam(cfg.qs);return}
    if(t.dataset.act==='exam-retry'){drawExamSetup();return}
    if(t.dataset.act==='exam-back'){stopTimer();cfg.onBack();return}
    if(t.dataset.act==='wrong-practice'){mode='practice';startPractice(el._wrong);return}
    if(t.dataset.act==='flag'){flags[cur]=!flags[cur];drawExamRun();return}
    if(t.dataset.act==='submit-exam'){finishExam(false);return}
    if(t.dataset.ego!=null){cur=Math.max(0,Math.min(set.length-1,+t.dataset.ego));drawExamRun();el.scrollIntoView({block:'start',behavior:'smooth'});return}
    if(t.dataset.epick!=null){const i=+t.dataset.epick;ans[cur]={pick:i};drawExamRun();return}
    if(t.dataset.empick!=null){const i=+t.dataset.empick;if(multiDraft.has(i))multiDraft.delete(i);else multiDraft.add(i);ans[cur]={picks:[...multiDraft]};drawExamRun();return}
  };
  el.onsubmit=e=>{
    e.preventDefault();
    const inp=el.querySelector('#qin');if(!inp)return;
    const v=parseFloat(inp.value);if(!Number.isFinite(v))return;
    const q=set[cur];ans[cur]={val:v,ok:Math.abs(v-q.ans)<=q.tol+1e-9};drawPractice();
  };

  // 鍵盤操作（A–F 選項、Enter 送出、← → 換題）
  if(el._kd)document.removeEventListener('keydown',el._kd);
  el._kd=e=>{
    if(!el.isConnected||!el.offsetParent)return;
    const tag=(e.target&&e.target.tagName)||'';
    if(tag==='INPUT'||tag==='TEXTAREA')return;
    if(mode==='practice'&&cur<set.length){
      const q=set[cur],done=ans[cur]!=null;
      const idx='ABCDEFG'.indexOf(e.key.toUpperCase());
      if(!done&&idx>=0&&idx<q.opts.length){
        if(q.type==='choice'){ans[cur]={pick:idx,ok:!!q.opts[idx].ok};drawPractice()}
        else if(q.type==='multi'){if(multiDraft.has(idx))multiDraft.delete(idx);else multiDraft.add(idx);drawPractice()}
      }else if(e.key==='Enter'){
        if(!done&&q.type==='multi'&&multiDraft.size){const a={picks:[...multiDraft]};a.ok=gradeOne(q,a);ans[cur]=a;drawPractice()}
        else if(done){cur++;multiDraft=new Set();drawPractice()}
      }else if(e.key==='ArrowLeft'&&cur>0){cur--;multiDraft=new Set();drawPractice()}
      else if(e.key==='ArrowRight'&&done){cur++;multiDraft=new Set();drawPractice()}
    }else if(mode==='exam'&&examPhase==='run'){
      const q=set[cur],idx='ABCDEFG'.indexOf(e.key.toUpperCase());
      if(idx>=0&&idx<q.opts.length){
        if(q.type==='choice'){ans[cur]={pick:idx};drawExamRun()}
        else if(q.type==='multi'){syncMultiDraft();if(multiDraft.has(idx))multiDraft.delete(idx);else multiDraft.add(idx);ans[cur]={picks:[...multiDraft]};drawExamRun()}
      }else if(e.key==='ArrowLeft'&&cur>0){cur--;drawExamRun()}
      else if(e.key==='ArrowRight'&&cur<set.length-1){cur++;drawExamRun()}
    }
  };
  document.addEventListener('keydown',el._kd);

  if(mode==='exam'&&cfg.autoStartExam)startExam(cfg.qs);
  else if(mode==='exam')drawExamSetup();
  else startPractice(cfg.qs);
};

HV.quiz=function(el,id){
  const bank=HV.quizBank[id];
  if(!bank){el.innerHTML='<div class="alert mid">這一章還沒有題庫，新增 quiz/'+id+'.md 即可。</div>';return}
  HV.examRunner(el,{title:bank.title,qs:bank.qs,chapterId:id,passPct:70,defaultMinPerQ:1.5,allowModeSwitch:false});
};
}
