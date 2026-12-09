/* 檢查：node tools/check.js [章節id…]
   語法、章節欄位、links / concepts 是否存在、工程分頁 HTML 標籤是否成對、題庫格式、完成度矩陣。
   有 ❌ 時結束碼為 1。agent 交件前必跑。 */
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const root=path.resolve(__dirname,'..');
const only=process.argv.slice(2);
let bad=0,warn=0;
const E=m=>{bad++;console.log('❌ '+m)},W=m=>{warn++;console.log('⚠ '+m)};

// 1. 語法
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):e.name.endsWith('.js')?[path.join(d,e.name)]:[]);
for(const f of walk(path.join(root,'js'))){try{cp.execFileSync(process.execPath,['--check',f],{stdio:'pipe'})}catch(e){E('語法錯誤 '+path.relative(root,f)+'\n'+String(e.stderr))}}
if(bad){process.exit(1)}

// 2. 在沙盒載入 index.html 列出的所有 script（不執行 init）
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const srcs=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(s=>!/app\.js$|graph\.js$/.test(s));
const noop=()=>{},el=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':el,apply:()=>el,construct:()=>el});
const ctx={console,Math,JSON,Date,Number,String,Array,Object,Set,Map,Promise,RegExp,Error,isFinite,parseFloat,parseInt,
  document:el,window:{},localStorage:{getItem:()=>null,setItem:noop},matchMedia:()=>({matches:false,addEventListener:noop}),
  ResizeObserver:class{observe(){}},MutationObserver:class{observe(){}},addEventListener:noop,dispatchEvent:noop,
  requestAnimationFrame:noop,getComputedStyle:()=>({getPropertyValue:()=>''}),CustomEvent:class{},Event:class{},location:{hash:''}};
ctx.window=ctx;vm.createContext(ctx);
for(const s of srcs){const p=path.join(root,s);if(!fs.existsSync(p)){E('index.html 引用不存在的檔案 '+s);continue}
  try{vm.runInContext(fs.readFileSync(p,'utf8')+'\n;globalThis.HV=HV;',ctx,{filename:s})}catch(e){E('載入失敗 '+s+'：'+e.message)}}
// 未列入 index.html 的檔案
for(const d of ['js/chapters','js/eng','js/pages'])if(fs.existsSync(path.join(root,d)))
  for(const f of fs.readdirSync(path.join(root,d)))if(f.endsWith('.js')&&!srcs.includes(d+'/'+f))E(`${d}/${f} 沒有列在 index.html（請執行 node tools/build.js）`);
const HV=ctx.HV;if(!HV){console.log('❌ HV 未載入');process.exit(1)}

// 3. 章節欄位與交叉參照
const sysIds=new Set(HV.systems.map(s=>s.id));
const chapters=HV.mods.filter(m=>m.sys!=='home');
const modIds=new Set(chapters.map(m=>m.id)),planIds=new Set(HV.planned.map(p=>p.id)),cIds=new Set(HV.concepts.map(c=>c.id));
const nodeIds=new Set([...modIds,...planIds]);
for(const m of chapters){
  const t='章節 '+m.id+'：';
  if(!/^[a-z][a-z0-9]*$/.test(m.id))E(t+'id 只能用英文小寫與數字');
  if(!sysIds.has(m.sys))E(t+'sys 不存在：'+m.sys);
  if(!Array.isArray(m.dom)||!m.dom.length||m.dom.some(d=>!['dc','cr'].includes(d)))E(t+"dom 必須是 ['dc'] / ['cr'] / ['dc','cr']");
  for(const k of ['name','short','desc','html'])if(!m[k])E(t+'缺少 '+k);
  if(typeof m.order!=='number')E(t+'缺少 order');
  (m.links||[]).forEach(x=>{if(!nodeIds.has(x))E(t+'links 裡的 '+x+' 不是章節也不是規劃中章節')});
  (m.concepts||[]).forEach(x=>{if(!cIds.has(x))E(t+'concepts 裡的 '+x+' 不存在（請用 HV.concept 新增）')});
}
for(const c of HV.concepts)if(!modIds.has(c.home)&&!planIds.has(c.home))E('觀念 '+c.id+' 的 home 章節不存在：'+c.home);
for(const id of Object.keys(HV.engTabs)){
  if(!modIds.has(id))E('js/eng/'+id+'.js 沒有對應的章節 js/chapters/'+id+'.js');
  for(const k of Object.keys(HV.engTabs[id]))if(!HV.ENG_PANES.includes(k))E('js/eng/'+id+'.js 的分頁 key 錯誤：'+k+'（只能用 '+HV.ENG_PANES.join(' / ')+'）');
}

// 4. HTML 標籤成對檢查
const VOID=new Set(['br','hr','img','input','meta','link','col','wbr','source','circle','rect','line','path','polyline','polygon','ellipse','use','stop']);
function tags(s,where){
  s=s.replace(/<!--[\s\S]*?-->/g,'').replace(/\$\{[^}]*\}/g,'');
  const st=[];for(const m of s.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g)){
    const [,cl,n0,self]=m,n=n0.toLowerCase();if(self||VOID.has(n))continue;
    if(!cl){st.push(n);continue}
    if(st[st.length-1]===n){st.pop();continue}
    const i=st.lastIndexOf(n);if(i<0){E(where+'：多出的 </'+n+'>');return}
    E(where+'：<'+st.slice(i+1).join('>, <')+'> 沒有關閉（在 </'+n+'> 之前）');st.length=i}
  if(st.length)E(where+'：未關閉的標籤 <'+st.join('>, <')+'>')}
for(const m of chapters){if(only.length&&!only.includes(m.id))continue;
  if(m.html)tags(m.html,m.id+' 原理');
  const T=HV.engTabs[m.id]||{};for(const k of Object.keys(T))tags(T[k],m.id+' '+k);
  const engAll=Object.values(T).join('\n'),isV4=/class\s*=\s*["'][^"']*\bgist\b/.test(engAll);
  let v4Svg=0,v4Num=0,v4Trap=0,v4Memo=0;
  for(const k of Object.keys(T)){const h=T[k];
    if(!/<h3[\s>]/.test(h))W(m.id+' '+k+'：沒有 <h3> 小節標題，搜尋與目錄無法定位');
    if((k==='test'||k==='review')&&!/class="chk"/.test(h))W(m.id+' '+k+'：沒有 <ul class="chk"> 檢查清單，彙整頁抓不到');
    if(!/class="src"/.test(h))W(m.id+' '+k+'：沒有 <p class="src"> 出處');
    // V4 結構與 SVG 檢查
    for(const sm of h.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)){
      v4Svg++;const sv=sm[0];
      if(!/\bviewBox\s*=/i.test(sv))E(m.id+' '+k+'：SVG 缺少 viewBox');
      if(!/\baria-label\s*=/i.test(sv))E(m.id+' '+k+'：SVG 缺少 aria-label');
      if(/<svg\b[^>]*\b(width|height)\s*=\s*["']?\d+/i.test(sv))E(m.id+' '+k+'：SVG 不可設固定像素 width/height');
      if(/<script\b|<image\b|<foreignObject\b|\bon[a-z]+\s*=|xlink:href\s*=|\bhref\s*=\s*["']https?:/i.test(sv))E(m.id+' '+k+'：SVG 含禁止標籤或外部連結');
    }
    for(const dm of h.matchAll(/<details\b[^>]*class="more"[^>]*>[\s\S]*?<\/details>/gi)){
      if(/class\s*=\s*["'][^"']*\bchk\b/i.test(dm[0]))E(m.id+' '+k+'：details.more 裡不可包入 ul.chk');
    }
    function divBlocks(src,cls){
      const out=[],re=new RegExp(`<div\\b[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>`,'gi');
      for(const m of src.matchAll(re)){
        let d=1,i=m.index+m[0].length,t=src.slice(i);
        const tagRe=/<\/?div\b[^>]*>/gi;let tm;
        while((tm=tagRe.exec(t))){
          d+=tm[0][1]==='/'?-1:1;
          if(d===0){out.push(t.slice(0,tm.index));break}
        }
      }
      return out;
    }
    for(const body of divBlocks(h,'recall')){
      if(!/<p[\s>][\s\S]*?<\/p>/i.test(body)||!/<div[\s>][\s\S]*?<\/div>/i.test(body))E(m.id+' '+k+'：recall 翻卡缺少問題或答案區塊');
    }
    for(const body of divBlocks(h,'trap')){
      const divs=(body.match(/<div[\s>]/gi)||[]).length;
      if(divs<3)E(m.id+' '+k+'：trap 踩雷卡缺少三段（錯誤／後果／正確）');
    }
    if(isV4){
      v4Num+=(h.match(/class\s*=\s*["'][^"']*\bnum\b/g)||[]).length;
      v4Trap+=(h.match(/class\s*=\s*["'][^"']*\btrap\b/g)||[]).length;
      v4Memo+=(h.match(/class\s*=\s*["'][^"']*\bcall\s+memo\b/g)||[]).length;
      for(const nm of h.matchAll(/<div\b[^>]*class="[^"]*\bnum\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi)){
        const sm=nm[1].match(/<small\b[^>]*>([\s\S]*?)<\/small>/i);
        const st=sm?sm[1].replace(/<[^>]+>/g,'').trim():'';
        const bv=(nm[1].match(/<b\b[^>]*>([\s\S]*?)<\/b>/i)||[])[1]||'';
        if(!/[0-9]|[月季年週日]|[∝≤≥<>]|Pa\b/.test(bv.replace(/<[^>]+>/g,'')))W(m.id+' '+k+'：數字卡的數值「'+bv+'」不是工程數值（只放溫度、流量、壓力、比例、時間、頻率等）');
        if(/^\s*\d+\s*(大|步驟|週期|項|階段|類|道|種)\s*$/.test(bv))W(m.id+' '+k+'：數字卡「'+bv+'」是數量不是工程數值，請改成重點卡');
        if(!/(經驗值|依型錄|依案場|AHRI|ASHRAE|CTI|ISO|AMCA|NFPA|HI|常見規格|常見值|換算|試車|規範|手冊|IOM)/i.test(st)){
          W(m.id+' '+k+'：數字卡 <small> 缺少來源標註（經驗值／依型錄／依案場／規範名）');
        }
      }
      if(!/class\s*=\s*["'][^"']*\brecap\b/.test(h))W(m.id+' '+k+'：缺少 <section class="recap"> 本頁要記住');
      for(const sec of h.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/gi)){
        if(/class\s*=\s*["'][^"']*\brecap\b/.test(sec[1]))continue;
        if(/<h3[\s>]/.test(sec[2])&&!/class\s*=\s*["'][^"']*\bgist\b/.test(sec[2]))W(m.id+' '+k+'：有 <h3> 缺少 <p class="gist"> 一句結論');
      }
      const noDet=h.replace(/<details\b[^>]*>[\s\S]*?<\/details>/gi,'');
      for(const pm of noDet.matchAll(/<p(?:\s+[^>]*)?>([\s\S]*?)<\/p>/gi)){
        const pt=pm[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
        if(pt.length>120)W(m.id+' '+k+'：單段 <p> 超過 120 字（目前 '+pt.length+' 字）');
      }
      /* 首屏字數比只算「一般敘述」：檢查清單 ul.chk（不可收合）與記憶元件（gist、重點卡、數字卡、踩雷卡、翻卡、口訣、本頁要記住、出處）不計入，
         避免為了壓比例把記憶元件藏進 details */
      for(const d of h.matchAll(/<details\b[^>]*>[\s\S]*?<\/details>/gi))if(/class="(trap|recall)"/.test(d[0]))W(m.id+' '+k+'：踩雷卡／自我檢查翻卡不可放進 details（記憶元件要留在首屏）');
      const strip=s=>{s=s.replace(/<svg\b[\s\S]*?<\/svg>/gi,'').replace(/<ul\b[^>]*class\s*=\s*["'][^"']*\bchk\b[^>]*>[\s\S]*?<\/ul>/gi,'')
        .replace(/<section\b[^>]*class="recap"[^>]*>[\s\S]*?<\/section>/gi,'').replace(/<p\b[^>]*class="(gist|src)"[^>]*>[\s\S]*?<\/p>/gi,'');
        for(const c of ['keys','nums','num','trap','recall','call memo']){const re=new RegExp('<div class="'+c+'">','g');let x;
          while(x=re.exec(s)){const r=/<\/?div\b[^>]*>/g;r.lastIndex=x.index;let dd=0,y,e=-1;while(y=r.exec(s)){dd+=y[0][1]==='/'?-1:1;if(!dd){e=r.lastIndex;break}}if(e<0)break;s=s.slice(0,x.index)+s.slice(e);re.lastIndex=x.index}}
        return s};
      const txt=s=>strip(s).replace(/<[^>]+>/g,'').replace(/\s+/g,'').length;
      const allTxt=txt(h),visTxt=txt(noDet);
      const ratio=allTxt?Math.round(visTxt/allTxt*100):0;
      if(ratio>40)W(m.id+' '+k+'：首屏可見字數比 '+ratio+'% > 40%（建議將長細節移入 details.more）');
    }
  }
  if(isV4){
    if(v4Svg<10)W(m.id+'：V4 工程分頁 SVG 僅 '+v4Svg+' 張（建議 ≥ 10 張）');
    if(v4Num<6)W(m.id+'：V4 關鍵數字卡僅 '+v4Num+' 張（建議 ≥ 6 張）');
    if(v4Trap<4)W(m.id+'：V4 踩雷卡僅 '+v4Trap+' 張（建議 ≥ 4 張）');
    if(v4Memo<2)W(m.id+'：V4 口訣／類比卡（call memo）僅 '+v4Memo+' 張（建議 ≥ 2 張）');
  }
}

// 5. 題庫（支援 V3 改版章節與舊版向下相容）
const raw=HV.quizRaw||{};
const CATS=new Set(['原理','設計','送審','施工','試車','維運']);
function checkSvg(svg,where){
  if(!svg)return;
  if(!/<svg\b[^>]*viewBox\s*=/i.test(svg))E(where+'：SVG 缺少 viewBox');
  if(!/<svg\b[^>]*role\s*=\s*["']img["']/i.test(svg)||!/<svg\b[^>]*aria-label\s*=/i.test(svg))E(where+'：SVG 缺少 role="img" 或 aria-label');
  if(/<svg\b[^>]*\b(width|height)\s*=\s*["']?\d+/i.test(svg))E(where+'：SVG 不可設固定像素 width/height');
  if(/<script\b|<image\b|<foreignObject\b|\bon[a-z]+\s*=|xlink:href\s*=|\bhref\s*=\s*["']https?:/i.test(svg))E(where+'：SVG 含禁止標籤或外部屬性');
}
for(const m of chapters){if(only.length&&!only.includes(m.id))continue;
  if(!raw[m.id]){E('章節 '+m.id+' 沒有題庫 quiz/'+m.id+'.md（或未執行 build）');continue}
  const md=raw[m.id].replace(/\r/g,'');
  // 網站沒有數學排版：不可用 LaTeX（$…$、\Delta、\text{}）；轉換工具 tools/delatex.js
  {const noSvg=md.replace(/```svg[\s\S]*?```/g,'');const lx=noSvg.match(/\$[^$\n]+\$|\\(Delta|text|frac|times|eta|rho|approx|cdot|sqrt)\b/);if(lx)E(m.id+' 題庫含 LaTeX 寫法「'+lx[0].slice(0,30)+'」，請改用一般符號（Δ × ² ₀ √），可跑 node tools/delatex.js');}
  // 檢查題組配對
  const gOpen=(md.match(/^#\s*題組：/gm)||[]).length,gClose=(md.match(/^#\s*\/題組\s*$/gm)||[]).length;
  if(gOpen!==gClose)E(m.id+' 題組標籤未成對（# 題組： 與 # /題組 數量不符）');
  const b=HV.parseQuiz(md);
  const isV3=b.qs.some(q=>q.cat!=='未分類');

  // 題組內題數檢查
  const grpCounts=new Map();
  b.qs.forEach(q=>{if(q.group)grpCounts.set(q.group.id,(grpCounts.get(q.group.id)||0)+1)});
  for(const [gid,cnt] of grpCounts)if(cnt<2)E(m.id+' 題組 '+gid+' 內少於 2 題');

  if(!isV3){
    if(b.qs.length<6)W(m.id+' 題庫只有 '+b.qs.length+' 題（建議 6–10 題，完整章節 10–15 題）');
    b.qs.forEach((q,i)=>{
      if(q.type==='choice'){const n=q.opts.filter(o=>o.ok).length;if(n!==1)E(m.id+' 第 '+(i+1)+' 題正確選項數 = '+n);if(q.opts.length<3)W(m.id+' 第 '+(i+1)+' 題選項少於 3 個')}
      if(!q.exp)W(m.id+' 第 '+(i+1)+' 題沒有解析');
    });
  }else{
    if(b.qs.length<18||b.qs.length>24)W(m.id+' V3 題庫為 '+b.qs.length+' 題（規範為 18–24 題，建議 20 題）');
    const catCnt={};CATS.forEach(c=>catCnt[c]=0);
    let calcC=0,svgC=0,multiC=0;
    b.qs.forEach((q,i)=>{
      const w=m.id+' 第 '+(i+1)+' 題';
      if(q.cat==='未分類')W(w+' 未寫 [類別]');
      else if(!CATS.has(q.cat))E(w+' 類別「'+q.cat+'」不在六類內');
      else catCnt[q.cat]++;
      if(q.type==='choice'){const n=q.opts.filter(o=>o.ok).length;if(n!==1)E(w+' 單選正確數 = '+n)}
      else if(q.type==='multi'){multiC++;const n=q.opts.filter(o=>o.ok).length;if(n<2||n>=q.opts.length)E(w+' 多選正確數 = '+n+'（須 ≥ 2 且 < 全部選項）')}
      else if(q.type==='calc')calcC++;
      if(q.svg){svgC++;checkSvg(q.svg,w)}
      if(q.group&&q.group.svg){if(b.qs.findIndex(x=>x.group&&x.group.id===q.group.id)===i)svgC++;checkSvg(q.group.svg,w+' 題組')}
      if(!q.exp)W(w+' 沒有解析');
      else if(q.exp.length<60)W(w+' 解析少於 60 字（目前 '+q.exp.length+' 字）');
    });
    for(const c of CATS)if(catCnt[c]<2)W(m.id+' 類別「'+c+'」只有 '+catCnt[c]+' 題（建議 ≥ 2）');
    if(calcC<4)W(m.id+' 計算題只有 '+calcC+' 題（建議 ≥ 4）');
    if(svgC<3)W(m.id+' 看圖題只有 '+svgC+' 題（建議 ≥ 3）');
    if(multiC<2)W(m.id+' 多選題只有 '+multiC+' 題（建議 ≥ 2）');
    if(grpCounts.size<1)W(m.id+' 沒有情境題組（建議 ≥ 1 組）');
  }
}
for(const id of Object.keys(raw))if(!modIds.has(id))W('quiz/'+id+'.md 沒有對應章節');

// 6. 完成度矩陣
const P=['learn',...HV.ENG_PANES];
console.log('\n完成度（● 已寫 · ○ 未寫）  '+P.map(p=>HV.PANES.find(x=>x[0]===p)[1]).join(' / ')+' / 題數');
for(const s of HV.systems){const ms=chapters.filter(m=>m.sys===s.id).sort((a,b)=>a.order-b.order);const ps=HV.planned.filter(p=>p.sys===s.id&&!modIds.has(p.id));
  if(!ms.length&&!ps.length)continue;console.log('['+s.name+']');
  for(const m of ms){const T=HV.engTabs[m.id]||{};const q=raw[m.id]?HV.parseQuiz(raw[m.id]).qs.length:0;
    console.log('  '+P.map(p=>p==='learn'||T[p]?'●':'○').join('')+'  '+String(q).padStart(2)+'  '+m.id+' '+m.short)}
  for(const p of ps)console.log('  ······  --  '+p.id+' '+p.name+'（規劃中）')}
console.log(`\n${bad?'❌ '+bad+' 個錯誤':'✅ 無錯誤'}，⚠ ${warn} 個提醒`);
process.exit(bad?1:0);
