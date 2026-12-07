/* 截圖：node tools/shot.js <輸出資料夾> <hash>[@寬度] …
   例：node tools/shot.js C:/tmp/shots home chiller/test tower@390
   以 file:// 直接開 index.html（驗證雙擊可用）；@390 會用 iframe 模擬手機寬度。
   使用 Edge headless，一律用暫存 user-data-dir，不讀正式設定檔。 */
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os');
const root=path.resolve(__dirname,'..');
const [out,...hs]=process.argv.slice(2);
if(!out||!hs.length){console.log('用法：node tools/shot.js <輸出資料夾> <hash>[@寬度] …');process.exit(1)}
fs.mkdirSync(out,{recursive:true});
const edge=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const ud=fs.mkdtempSync(path.join(os.tmpdir(),'hv-edge-'));
const url='file:///'+path.join(root,'index.html').replace(/\\/g,'/');
for(const h of hs){
  const [hash,w]=h.split('@'),name=(hash.replace(/[\/#]/g,'_')||'home')+(w?'_'+w:'')+'.png',file=path.join(out,name);
  let target=url+'#'+hash,size='1440,1000';
  if(w){const wrap=path.join(ud,'wrap.html');fs.writeFileSync(wrap,`<!doctype html><body style="margin:0;background:#888"><iframe src="${target}" style="border:0;width:${w}px;height:1600px;background:#fff"></iframe>`);target='file:///'+wrap.replace(/\\/g,'/');size=`${Math.max(+w,500)},1600`}
  cp.spawnSync(edge,['--headless=new','--disable-gpu','--allow-file-access-from-files','--user-data-dir='+ud,'--window-size='+size,'--virtual-time-budget=5000','--screenshot='+file,target],{stdio:'ignore'});
  console.log(fs.existsSync(file)?'✓ '+file:'✗ '+h);
}
