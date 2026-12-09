/* 學習路線頁面：結合已讀分頁追蹤、測驗掌握度與個人化下一步建議 */
HV.mod({id:'paths',sys:'home',order:1,name:'學習路線',short:'學習路線',desc:'',
html:`<div class="band">
  <div class="sech" style="margin-bottom:16px">
    <p class="eyebrow" style="margin-bottom:6px">依角色與學習狀況動態導引</p>
    <h1 style="font-size:clamp(26px,3.2vw,36px);margin:0 0 8px;letter-spacing:-.02em">課程學習路線</h1>
    <p class="lead" style="margin:0;color:var(--mute);max-width:66ch">依照你的職務目標選擇路線，不用一次啃完 37 章全部六個分頁。系統會自動記錄你<b>讀過的分頁</b>與<b>測驗成績</b>，推薦最適合的下一站。</p>
  </div>
  <div id="lp-status"></div>
  <div id="lp-cards" class="lp-grid"></div>
  <div id="lp-detail" class="lp-detail"></div>
</div>`,
init(){
  const KEY_DONE='hv-path-done',KEY_SEL='hv-path-sel';
  const PL=Object.fromEntries(HV.PANES);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}};
  const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

  let doneMap=load(KEY_DONE,{});
  let activeId=load(KEY_SEL,'foundation');
  let hideDone=false;

  const chMap=()=>new Map((HV.chapters||[]).map(m=>[m.id,m]));
  const isVisited=(id,p)=>!!((HV.visited&&HV.visited[id])||[]).includes(p);
  const stepKey=(pid,cid)=>pid+':'+cid;

  function stepState(pid,st){
    const sc=HV.score(st.id),bank=HV.quizBank[st.id];
    const pct=sc&&sc.n?Math.round(sc.best/sc.n*100):null;
    const manual=!!doneMap[stepKey(pid,st.id)];
    const panesRead=st.panes.filter(p=>isVisited(st.id,p)).length;
    const allFocusRead=panesRead===st.panes.length;
    const passed=pct!==null&&pct>=70;
    const done=manual||passed;
    return{manual,passed,done,pct,sc,bank,panesRead,allFocusRead};
  }

  function pathStats(p){
    let doneCount=0,totalMin=0,remMin=0,nextStep=null;
    p.steps.forEach((st,i)=>{
      const s=stepState(p.id,st);
      totalMin+=st.est;
      if(s.done)doneCount++;
      else{remMin+=st.est;if(!nextStep)nextStep={st,idx:i,state:s}}
    });
    return{doneCount,total:p.steps.length,totalMin,remMin,nextStep};
  }

  function pickRecommendation(paths){
    // 1. 優先找測驗低於 70% 的弱項章節提醒複習
    const weak=[];
    for(const m of (HV.chapters||[])){
      const sc=HV.score(m.id);
      if(sc&&sc.n&&(sc.best/sc.n)<0.7){weak.push({m,pct:Math.round(sc.best/sc.n*100)})}
    }
    // 2. 找「已經開始但尚未完成」且符合目前領域的路線
    const visPaths=paths.filter(p=>HV.dom==='all'||p.dom==='all'||p.dom===HV.dom);
    let inProg=null,firstOpen=null;
    for(const p of visPaths){
      const ps=pathStats(p);
      if(ps.doneCount>0&&ps.doneCount<ps.total){
        if(!inProg||ps.doneCount/ps.total>inProg.ratio)inProg={p,ps,ratio:ps.doneCount/ps.total};
      }
      if(!firstOpen&&ps.doneCount<ps.total)firstOpen={p,ps};
    }
    return{weak,target:inProg||firstOpen};
  }

  function render(){
    const paths=HV.paths||[];
    if(!paths.length)return;
    if(!paths.some(p=>p.id===activeId))activeId=paths[0].id;
    const cm=chMap();

    // 全站個人學習狀況總覽
    const visCh=(HV.chapters||[]).filter(HV.inDom);
    let readCount=0,quizDone=0,quizSum=0;
    visCh.forEach(m=>{
      const v=(HV.visited&&HV.visited[m.id])||[];
      readCount+=v.length;
      const sc=HV.score(m.id);
      if(sc&&sc.n){quizDone++;quizSum+=sc.best/sc.n*100}
    });
    const avgPct=quizDone?Math.round(quizSum/quizDone):null;
    const rec=pickRecommendation(paths);

    let recHtml='';
    if(rec.weak.length){
      const w=rec.weak[0];
      recHtml=`<div class="lp-rec warn"><div><b>建議先補強弱項</b><span>「${esc(w.m.short)}」目前測驗為 ${w.pct}%（低於 70%），建議重溫關鍵工程分頁後再挑戰測驗。</span></div><a class="lp-btn" href="#${w.m.id}/design">前往複習 →</a></div>`;
    }else if(rec.target){
      const {p,ps}=rec.target;
      const ns=ps.nextStep;
      const nm=ns&&cm.get(ns.st.id);
      if(ns&&nm){
        const firstPane=ns.st.panes[0]||'learn';
        recHtml=`<div class="lp-rec"><div><b>${ps.doneCount?'繼續學習：':'推薦起點：'}${esc(p.name)}（${ps.doneCount}/${ps.total} 站）</b><span>下一站第 ${ns.idx+1} 站「${esc(nm.short)}」— ${esc(ns.st.why)}（約 ${ns.st.est} 分鐘）</span></div><a class="lp-btn" href="#${nm.id}/${firstPane}">開始第 ${ns.idx+1} 站 →</a></div>`;
      }
    }

    $('lp-status').innerHTML=`
      <div class="lp-stats">
        <div><span>已閱讀分頁</span><b>${readCount}<small> / ${visCh.length*6} 頁</small></b></div>
        <div><span>已測驗章節</span><b>${quizDone}<small> / ${visCh.length} 章</small></b></div>
        <div><span>測驗平均掌握度</span><b>${avgPct!==null?avgPct+'%':'—'}</b></div>
        <div><span>目前領域篩選</span><b>${HV.dom==='all'?'全部（DC+無塵室）':HV.DOMAINS[HV.dom]}</b></div>
      </div>
      ${recHtml}`;

    // 路線卡片清單
    $('lp-cards').innerHTML=paths.map(p=>{
      const ps=pathStats(p),pct=Math.round(ps.doneCount/ps.total*100);
      const isAct=p.id===activeId;
      const domBadge=p.dom==='all'?'共通 / 實戰':HV.DOMAINS[p.dom];
      return `<button type="button" class="lp-card${isAct?' on':''}" data-pid="${p.id}" style="--c:${p.color}">
        <div class="lp-ch"><span class="lp-lv">${esc(p.level)}</span><span class="lp-dm">${esc(domBadge)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.role)}</p>
        <div class="lp-prog"><span>${ps.doneCount} / ${ps.total} 站完成 · 剩餘約 ${ps.remMin} 分</span><b>${pct}%</b></div>
        <i class="bar"><i style="width:${pct}%;background:${p.color}"></i></i>
      </button>`;
    }).join('');

    // 選中路線明細軌道
    const cur=paths.find(p=>p.id===activeId),ps=pathStats(cur);
    const stepsHtml=cur.steps.map((st,i)=>{
      const m=cm.get(st.id);if(!m)return '';
      const s=stepState(cur.id,st);
      if(hideDone&&s.done)return '';
      const isNext=ps.nextStep&&ps.nextStep.st.id===st.id;
      const paneLinks=st.panes.map(pn=>{
        const vis=isVisited(st.id,pn),lbl=(m.paneLabels&&m.paneLabels[pn])||PL[pn]||pn;
        return `<a href="#${m.id}/${pn}" class="lp-ptag${vis?' read':''}" title="${vis?'已閱讀過':'點擊前往閱讀'}">${vis?'✓ ':''}${lbl}</a>`;
      }).join('');
      const qBadge=s.pct!==null
        ?`<a href="#${m.id}/quiz" class="lp-qbadge ${s.pct>=70?'ok':'low'}">測驗 ${s.sc.best}/${s.sc.n}（${s.pct}%）</a>`
        :`<a href="#${m.id}/quiz" class="lp-qbadge">未測驗 · 去挑戰</a>`;
      const autoHint=s.passed&&!s.manual?'<span class="lp-auto">測驗達標自動完成</span>':s.allFocusRead&&!s.done?'<span class="lp-auto hint">已讀完焦點分頁，可標記完成</span>':'';

      return `<div class="lp-step${s.done?' done':isNext?' next':''}" style="--c:${cur.color}">
        <div class="lp-dot">${s.done?'✓':i+1}</div>
        <div class="lp-body">
          <div class="lp-top">
            <div>
              <span class="lp-idx">第 ${i+1} 站 · 約 ${st.est} 分鐘</span>
              <h4><a href="#${m.id}/${st.panes[0]||'learn'}">${esc(m.name)}</a></h4>
            </div>
            <div class="lp-act">
              ${qBadge}
              <button type="button" class="lp-chk${s.manual?' on':''}" data-tog="${st.id}" aria-pressed="${s.manual}">${s.manual?'已完成 ✓':s.passed?'已達標 ✓':'標記完成'}</button>
            </div>
          </div>
          <p class="lp-why">${esc(st.why)}</p>
          <div class="lp-meta">
            <span class="lp-focus-lbl">焦點分頁：</span>${paneLinks}${autoHint}
          </div>
        </div>
      </div>`;
    }).join('');

    $('lp-detail').innerHTML=`
      <div class="lp-dhead" style="--c:${cur.color}">
        <div>
          <span class="lp-lv">${esc(cur.level)} · ${esc(cur.role)}</span>
          <h2>${esc(cur.name)}</h2>
          <p>${esc(cur.desc)}</p>
          <p class="lp-goal"><b>學習目標：</b>${esc(cur.goal)}</p>
        </div>
        <div class="lp-dctl">
          ${ps.nextStep?`<a class="lp-btn" href="#${ps.nextStep.st.id}/${ps.nextStep.st.panes[0]||'learn'}">繼續第 ${ps.nextStep.idx+1} 站 →</a>`:'<span class="lp-done-all">🎉 本路線已全部完成</span>'}
          <label class="lp-hide"><input type="checkbox" id="lp-hidedone" ${hideDone?'checked':''}> 只顯示未完成站點</label>
          <button type="button" class="lp-rst" id="lp-reset">重設本路線紀錄</button>
        </div>
      </div>
      <div class="lp-track">${stepsHtml||'<div class="alert ok">目前篩選下所有站點皆已完成！</div>'}</div>`;
  }

  $('lp-cards').addEventListener('click',e=>{
    const b=e.target.closest('[data-pid]');if(!b)return;
    activeId=b.dataset.pid;save(KEY_SEL,activeId);render();
  });
  $('lp-detail').addEventListener('click',e=>{
    const b=e.target.closest('[data-tog]');
    if(b){
      const k=stepKey(activeId,b.dataset.tog);
      if(doneMap[k])delete doneMap[k];else doneMap[k]=1;
      save(KEY_DONE,doneMap);render();return;
    }
    if(e.target.id==='lp-reset'){
      const p=(HV.paths||[]).find(x=>x.id===activeId);
      if(p){p.steps.forEach(s=>delete doneMap[stepKey(p.id,s.id)]);save(KEY_DONE,doneMap);render();}
    }
  });
  $('lp-detail').addEventListener('change',e=>{
    if(e.target.id==='lp-hidedone'){hideDone=e.target.checked;render();}
  });

  addEventListener('hv-sync',()=>{doneMap=load(KEY_DONE,{});activeId=load(KEY_SEL,activeId);render()});
  addEventListener('hv-ready',render);
  addEventListener('hv-dom',render);
  addEventListener('hv-score',render);
  addEventListener('hv-visit',render);
}});
