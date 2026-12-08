/* AI 問答面板：只在 claude.ai 雲端頁面（有 sample 能力）時出現；本機雙擊開啟時不顯示。
   做法：把「目前頁面內容」＋「知識庫搜尋工具」交給 Claude，回答需附引用小節（#章節/分頁/序號）。 */
{
const SYS=`你是資料中心與無塵室空調、液冷系統的工程顧問，回答使用者在本知識庫閱讀時的問題。
讀者是業主方機電工程師，基本觀念不用解釋，直接講工程重點。
規則：
1. 使用繁體中文（台灣用語），技術名詞可保留英文；數值附單位。
2. 先用 search_kb 找知識庫相關小節（必要時用 read_section 讀全文），以知識庫內容為主要依據。
3. 引用知識庫時，在句尾寫出小節代碼，例如 (#chiller/test/2)；只能寫工具回傳過的 ref。
4. 知識庫沒有的內容可用一般工程知識補充，但要標明「知識庫未收錄」；不確定的數值或規範條號不要編，標「⚠ 推測」並說明依據。
5. 規範只寫標準名稱，沒把握的條號不寫。電氣、消防、弱電問題請提醒「請相關專業另行確認」。
6. 回答精簡：先結論，再條列重點，最多約 300 字，除非使用者要求詳細。`;
const box=document.createElement('div');box.className='ask';box.hidden=true;
box.innerHTML=`<button class="askbtn" id="ask-open" type="button" aria-expanded="false" aria-controls="ask-panel"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4h12v9H9l-4 3v-3H4z"/></svg><span>問 AI</span></button>
<section class="askp" id="ask-panel" hidden aria-label="AI 問答">
 <header><b>問 AI</b><span id="ask-ctx"></span><button type="button" id="ask-clear">清除</button><button type="button" id="ask-close" aria-label="關閉">×</button></header>
 <div class="asklog" id="ask-log" aria-live="polite"><p class="askhint">針對目前頁面或整個知識庫提問，例如「這台冰水機的試車前條件有哪些？」「CDU 二次側流量不足先查什麼？」。回答會附上引用小節，點了可直接跳過去。</p></div>
 <form id="ask-form"><textarea id="ask-q" rows="2" placeholder="輸入問題，Enter 送出，Shift+Enter 換行" aria-label="問題"></textarea><button type="submit" id="ask-go">送出</button></form>
</section>`;
document.body.appendChild(box);
const $a=id=>document.getElementById(id),log=$a('ask-log'),panel=$a('ask-panel'),q=$a('ask-q'),go=$a('ask-go');
let sample=null,hist=[],busy=null,refs=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 安全轉成 HTML：先跳脫，再處理粗體、條列、引用連結（只接受知識庫真的存在的 ref） */
const lab=r=>{const e=HV.kbRead(r);return e?esc((e.chapter.split(/[ ·（]/)[0])+'·'+e.tab):esc(r.slice(1))};
function fmt(t){refs=refs||HV.kbRefs();
  const lines=esc(t).split('\n');let h='',ul=false;
  for(let l of lines){l=l.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\(?(#[a-z0-9]+(?:\/[a-z]+(?:\/\d+)?)?)\)?/g,(m,r)=>refs.has(r)?`<a class="askref" href="${r}" title="${r.slice(1)}">${lab(r)}</a>`:m);
    const li=l.match(/^\s*(?:[-*•]|\d+[.、)])\s+(.*)/);
    if(li){if(!ul){h+='<ul>';ul=true}h+='<li>'+li[1]+'</li>'}else{if(ul){h+='</ul>';ul=false}if(l.trim())h+='<p>'+l.replace(/^#{1,4}\s+/,'')+'</p>'}}
  return h+(ul?'</ul>':'')}
function ctx(){const h=HV.kbHere();$a('ask-ctx').textContent=h.chapter?`目前：${h.chapter} · ${h.tab}`:''}
function add(cls,html){const d=document.createElement('div');d.className='msg '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
const tools=[
 {name:'search_kb',description:'在本知識庫（全部章節的原理、設計、送審、施工、試車、維運與題庫）用關鍵字找小節。多個關鍵字用空白分開；中文詞要短（例如「試壓」「NPSH」「HEPA 洩漏」）。回傳 ref、章節、分頁、標題與摘錄。',
  inputSchema:{type:'object',properties:{query:{type:'string'}},required:['query']},execute:({query})=>HV.kbFind(query,8)},
 {name:'read_section',description:'用 search_kb 回傳的 ref 讀取該小節全文（最多約 4,000 字）。',
  inputSchema:{type:'object',properties:{ref:{type:'string'}},required:['ref']},execute:({ref})=>{const r=HV.kbRead(ref);if(!r)throw new Error('找不到這個 ref');return r}}
];
async function ask(text){
  if(busy)return;const here=HV.kbHere();
  add('me','<p>'+esc(text)+'</p>');
  const out=add('ai','<p class="askwait">思考中…</p>');
  const msgs=[...hist.slice(-6),{role:'user',content:(here.text?`【使用者目前所在頁面：${here.chapter}／${here.tab}】\n${here.text}\n\n`:'')+'【問題】'+text}];
  busy=new AbortController();go.textContent='停止';
  try{
    const r=await sample([{role:'user',content:SYS+'\n\n以下開始對話。'},{role:'assistant',content:'了解，我會依知識庫內容回答並附引用。'},...msgs],
      {tools,signal:busy.signal,cache:false,onText:({text:t})=>{out.innerHTML=fmt(t)}});
    out.innerHTML=fmt(r.text)+(r.truncated?'<p class="askwait">（回答過長已截斷）</p>':'');
    hist.push({role:'user',content:text},{role:'assistant',content:r.text});
  }catch(e){
    if(e&&e.code==='not_granted'){out.innerHTML='<p>未授權使用 AI 問答。</p>';}
    else if(e&&e.name==='AbortError'||busy&&busy.signal.aborted){out.insertAdjacentHTML('beforeend','<p class="askwait">（已停止）</p>')}
    else if(e&&e.code==='rate_limited'){out.innerHTML='<p>使用量已達上限，請稍後再試。</p>'}
    else out.innerHTML='<p>發生錯誤：'+esc(e&&e.message||e)+'</p>'+(e&&e.text?fmt(e.text):'');
  }finally{busy=null;go.textContent='送出';log.scrollTop=log.scrollHeight}
}
function open(v){panel.hidden=!v;$a('ask-open').setAttribute('aria-expanded',v);box.classList.toggle('on',v);if(v){ctx();q.focus()}}
$a('ask-open').addEventListener('click',()=>open(panel.hidden));
$a('ask-close').addEventListener('click',()=>open(false));
$a('ask-clear').addEventListener('click',()=>{hist=[];log.querySelectorAll('.msg').forEach(m=>m.remove())});
$a('ask-form').addEventListener('submit',e=>{e.preventDefault();if(busy){busy.abort();return}const t=q.value.trim();if(!t)return;q.value='';ask(t)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$a('ask-form').requestSubmit()}});
log.addEventListener('click',e=>{if(e.target.closest('a.askref')&&matchMedia('(max-width:700px)').matches)open(false)});
addEventListener('hashchange',ctx);
/* 只有雲端頁面有 window.claude.use；本機 file:// 沒有 → 面板保持隱藏 */
if(window.claude&&typeof window.claude.use==='function'){
  window.claude.use('sample').then(s=>{if(s){sample=s;box.hidden=false}}).catch(()=>{});
}
}
