/* 雲端同步學習紀錄：只在 claude.ai 網頁版（有 db 能力）時動作；本機雙擊 file:// 完全不影響。
   存放位置：資料庫 data/users/<使用者 id>/progress（每人私有，擁有者也讀不到別人的）。
   同步項目：測驗分數 hv-quiz:*、已讀分頁 hv-visited、學習路線勾選 hv-path-done／hv-path-sel。
   規則：
   - 開頁時讀雲端。這台電腦從沒同步過，或有尚未上傳的變更 → 合併（分數取最高、已讀取聯集、勾選取聯集）；
     否則以雲端為準（其他電腦的最新紀錄）。
   - 之後任何紀錄變更，約 2 秒後整份上傳（一次只寫一筆，內容沒變就不寫）。 */
if(typeof Storage!=='undefined')(()=>{
let LS;try{LS=window.localStorage}catch(e){}
if(!LS)return;
const SYNC=k=>/^hv-(quiz:|visited$|path-done$|path-sel$|exam$)/.test(k);
const DIRTY='hvsync-dirty',SEEN='hvsync-seen';
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
const orig=Storage.prototype.setItem;
const put=(k,v)=>{try{orig.call(LS,k,v)}catch(e){}};
const snap=()=>{const o={};const ks=[];for(let i=0;i<LS.length;i++){const k=LS.key(i);if(SYNC(k))ks.push(k)}ks.sort().forEach(k=>o[k]=LS.getItem(k));return o};

/* 兩份紀錄合併（a = 本機、b = 雲端，都是字串） */
function mergeVal(k,a,b){
  if(a==null)return b;if(b==null||a===b)return a;
  if(k.startsWith('hv-quiz:')){const x=J(a),y=J(b);if(!x)return b;if(!y)return a;
    const n=(x.t||0)>=(y.t||0)?x:y;return JSON.stringify({...n,best:Math.max(x.best||0,y.best||0)})}
  if(k==='hv-visited'){const x=J(a)||{},y=J(b)||{},o={...y};
    for(const c in x)o[c]=[...new Set([...(y[c]||[]),...(x[c]||[])])];return JSON.stringify(o)}
  if(k==='hv-path-done')return JSON.stringify({...(J(b)||{}),...(J(a)||{})});
  return a}
HV.syncMerge=mergeVal;   // 給測試用

let ref=null,busy=false,again=false,timer=0,last=null,applying=false;
/* 攔截 localStorage 寫入：同步項目有變就標記「未上傳」並排程上傳 */
Storage.prototype.setItem=function(k,v){orig.call(this,k,v);
  if(this===LS&&!applying&&SYNC(k)){put(DIRTY,'1');if(ref)queue()}};
function queue(){clearTimeout(timer);timer=setTimeout(push,2000)}
async function push(){
  if(!ref)return;if(busy){again=true;return}busy=true;
  try{const kv=snap(),s=JSON.stringify(kv);
    if(s!==last){await ref.set({v:1,t:Date.now(),kv});last=s}
    if(JSON.stringify(snap())===s)LS.removeItem(DIRTY)}
  catch(e){const c=e&&e.code;if(c==='unavailable'){again=true}else ref=null}   // 寫不進去就停用同步，本機照常記錄
  finally{busy=false;if(again&&ref){again=false;queue()}}}
addEventListener('pagehide',()=>{if(ref&&LS.getItem(DIRTY)){clearTimeout(timer);push()}});

const within=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),ms))]);
async function start(){
  if(!(window.claude&&typeof window.claude.use==='function'))return;
  const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
  if(!db||!user)return;
  const id=await user.id();if(!id)return;
  const r=db.doc('data/users/'+id+'/progress');
  let doc;try{doc=await within(r.get(),10000)}catch(e){return}
  const body=doc.exists?doc.data():null;
  const cloud=body&&body.kv&&typeof body.kv==='object'?body.kv:{};
  const local=snap(),merge=!LS.getItem(SEEN)||!!LS.getItem(DIRTY);
  const keys=new Set([...Object.keys(local),...Object.keys(cloud)].filter(SYNC));
  let changed=false;applying=true;
  for(const k of keys){const c=typeof cloud[k]==='string'?cloud[k]:null,l=local[k]??null;
    const v=merge?mergeVal(k,l,c):(c??l);
    if(v!=null&&v!==l){put(k,v);changed=true}}
  applying=false;put(SEEN,'1');
  last=body?JSON.stringify(cloud):null;ref=r;
  if(changed){
    const vis=J(LS.getItem('hv-visited'))||{};
    Object.keys(HV.visited).forEach(k=>delete HV.visited[k]);Object.assign(HV.visited,vis);
    dispatchEvent(new Event('hv-sync'));dispatchEvent(new Event('hv-score'));
    dispatchEvent(new HashChangeEvent('hashchange'))}
  if(JSON.stringify(snap())!==last)push();else LS.removeItem(DIRTY)}
start().catch(()=>{});
})();
