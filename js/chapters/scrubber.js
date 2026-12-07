/* 模組：洗滌塔與 VOC 處理 */
HV.concept({id:'lg_ratio',name:'液氣比 L/G',home:'scrubber',desc:'循環洗滌液流量與氣體流量之比（L/m³），決定氣液接觸潤濕與質傳吸收效率'});

HV.mod({id:'scrubber',links:['exhaust','watertreat'],concepts:['lg_ratio'],sys:'clean',dom:['cr'],order:50,name:'洗滌塔與 VOC 處理',short:'洗滌塔 / VOC',desc:'濕式洗滌塔 L/G 液氣比、空塔氣速、酸鹼中和與沸石轉輪＋RTO 濃縮處理',
html:`<div class="band">
<div class="intro">
<div><h2>洗滌塔與 VOC 處理：質傳吸收與濃縮氧化</h2>
<p>無機酸鹼排氣（AEX/BEX）採用<b>濕式填充洗滌塔（Packed Bed Wet Scrubber）</b>以氣液逆流接觸進行中和吸收；大風量低濃度的有機溶劑排氣（VEX）則多採用<b>沸石轉輪濃縮＋蓄熱式焚化爐（RTO）</b>，大幅縮小焚化設備尺寸並降低輔助燃料耗量。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="scr-seg"><button data-m="wet" aria-pressed="true">濕式洗滌塔</button><button data-m="voc" aria-pressed="false">沸石轉輪 + RTO</button></div></div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-scr" class="chart" viewBox="0 0 700 440" role="img" aria-label="洗滌塔與 VOC 處理特性曲線"></svg></div><p class="hint" id="scr-hint"></p></div>
<div class="card">
<div id="scr-wet">
<label class="sl"><span class="r"><span>處理風量 Qg</span><output id="scr-qgo"></output></span><input type="range" id="scr-qg" min="5000" max="60000" step="1000" value="30000"></label>
<label class="sl"><span class="r"><span>洗滌塔內徑 D</span><output id="scr-do"></output></span><input type="range" id="scr-d" min="1.2" max="4.0" step="0.1" value="2.2"></label>
<label class="sl"><span class="r"><span>循環洗滌液量 QL</span><output id="scr-qlo"></output></span><input type="range" id="scr-ql" min="20" max="240" step="2" value="90"></label>
<label class="sl"><span class="r"><span>填充層高度 H</span><output id="scr-ho"></output></span><input type="range" id="scr-h" min="1.5" max="4.0" step="0.1" value="2.4"></label>
</div>
<div id="scr-voc" hidden>
<label class="sl"><span class="r"><span>進氣風量 Qin</span><output id="scr-qio"></output></span><input type="range" id="scr-qi" min="10000" max="100000" step="2000" value="40000"></label>
<label class="sl"><span class="r"><span>進口 VOC 濃度 Cin</span><output id="scr-cio"></output></span><input type="range" id="scr-ci" min="20" max="300" step="5" value="120"></label>
<label class="sl"><span class="r"><span>轉輪濃縮倍數 CR</span><output id="scr-cro"></output></span><input type="range" id="scr-cr" min="5" max="20" step="1" value="10"></label>
<label class="sl"><span class="r"><span>轉輪吸附效率 η_rot</span><output id="scr-eo"></output></span><input type="range" id="scr-e" min="90" max="98" step="0.5" value="95"></label>
</div>
<div id="scr-res"></div>
</div>
</div>
<div class="sec">
<h3>核心計算式與化學控制要點</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>空塔氣速與液氣比</h4><p>空塔氣速 <code>vs = (Qg / 3600) / A</code>（A = πD²/4），常用 1.5–2.5 m/s（經驗值）；過高易液泛（Flooding）與帶水。液氣比 <code>L/G = QL [L/h] / Qg [m³/h]</code>，一般酸鹼洗滌常見 2.0–4.0 L/m³（依氣體溶解度與型錄）。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>pH、ORP 與濃縮排放</h4><p>酸塔以 NaOH 控制 pH 鹼性（中和 HCl/HF）；鹼塔以 H₂SO₄ 控制 pH 酸性（吸收 NH₃）。循環水鹽類隨反應累積，須依電導度執行 <b>Blowdown 排放與補水</b>，防止填充材結垢阻塞。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>轉輪濃縮與 LEL 安全</h4><p>脫附風量 <code>Q_des = Q_in / CR</code>，濃縮後濃度 <code>C_des = C_in · CR · η_rot</code>。進 RTO 前濃度一般須嚴格控管於 <b>&lt; 25% LEL</b>（爆炸下限）以確保運轉安全；高沸點物質（如矽氧烷）需高溫脫附或前處理。</p></div>
</div></div>
</div>`,
init(){
let mode='wet';
$('scr-seg').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  mode=b.dataset.m;
  $('scr-seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===mode?'true':'false'));
  $('scr-wet').hidden=mode!=='wet';
  $('scr-voc').hidden=mode!=='voc';
  run();
});

function run(){
  if(mode==='wet'){
    const Qg=+$('scr-qg').value,D=+$('scr-d').value,QL=+$('scr-ql').value,H=+$('scr-h').value;
    out('scr-qgo',Qg.toLocaleString()+' CMH');
    out('scr-do',f(D,1)+' m');
    out('scr-qlo',QL+' m³/h');
    out('scr-ho',f(H,1)+' m');
    const A=Math.PI*D*D/4;
    const vs=(Qg/3600)/A;
    const lg=(QL*1000)/Qg;
    const flux=QL/A;
    const tau=H/vs;
    // 示意壓降指數曲線 (僅供趨勢示意，實際依填充材型錄)
    const PX=v=>70+(v-0.5)/3.5*550,PY=y=>380-y/1000*320;
    let s='';
    for(let y=200;y<=1000;y+=200)s+=`<line class="g2" x1="70" x2="620" y1="${PY(y)}" y2="${PY(y)}"/>`;
    for(let v=1.0;v<=4.0;v+=0.5)s+=`<line class="g2" x1="${PX(v)}" x2="${PX(v)}" y1="60" y2="380"/>`;
    s+=`<rect x="${PX(1.5)}" y="60" width="${PX(2.5)-PX(1.5)}" height="320" fill="var(--ok)" fill-opacity=".08"/>`;
    s+=`<text class="o-sm" x="${PX(2.0)}" y="78" text-anchor="middle" fill="var(--ok)">建議空塔氣速 1.5–2.5 m/s</text>`;
    s+=`<path class="ax" d="M70 60V380H620V60"/>`;
    for(let v=0.5;v<=4.0;v+=0.5)s+=`<text class="tk" x="${PX(v)}" y="398" text-anchor="middle">${f(v,1)}</text>`;
    for(let y=0;y<=1000;y+=200)s+=`<text class="tk" x="62" y="${PY(y)+4}" text-anchor="end">${y}</text>`;
    s+=`<text class="at" x="345" y="426" text-anchor="middle">空塔氣速 vs (m/s)</text><text class="at" x="22" y="220" text-anchor="middle" transform="rotate(-90 22 220)">填充層趨勢壓降 (Pa/m 示意)</text>`;
    const pts=[];
    for(let v=0.5;v<=4.0;v+=0.1){
      const dp=80*Math.pow(v,1.8)*(1+0.08*lg)* (v>2.8?Math.exp((v-2.8)*1.5):1);
      if(dp<=1000)pts.push([PX(v),PY(dp)]);
    }
    s+=`<path d="${pth(pts)}" fill="none" stroke="var(--cold)" stroke-width="3"/>`;
    const cx=PX(Math.min(Math.max(vs,0.5),4.0));
    const dpNow=80*Math.pow(vs,1.8)*(1+0.08*lg)*(vs>2.8?Math.exp((vs-2.8)*1.5):1);
    const cy=PY(Math.min(dpNow,1000));
    s+=`<line class="o-ln k-ink" x1="${cx}" y1="60" x2="${cx}" y2="380"/><circle cx="${cx}" cy="${cy}" r="6.5" fill="var(--hot)" stroke="#fff" stroke-width="2"/>`;
    s+=`<text class="o-pl" x="${cx>450?cx-10:cx+10}" y="${cy-12}" text-anchor="${cx>450?'end':'start'}">vs ${f(vs,2)} m/s</text>`;
    $('c-scr').innerHTML=s;
    $('scr-hint').textContent='曲線為隨空塔氣速與 L/G 變化之填充層壓降趨勢示意（實際壓降與液泛點依填充材廠牌型錄）。';

    let al='';
    if(vs>2.6)al=`<div class="alert bad"><b>空塔氣速過高（${f(vs,2)} m/s）：</b>接近或超過常見液泛極限，極易發生除霧器帶水（Carryover）與壓降飆升，建議加大塔徑。</div>`;
    else if(vs<1.2)al=`<div class="alert mid"><b>空塔氣速偏低（${f(vs,2)} m/s）：</b>塔體偏大、設備投資成本高，且氣流分布均勻性可能變差。</div>`;
    else if(lg<1.5)al=`<div class="alert mid"><b>液氣比偏低（${f(lg,2)} L/m³）：</b>填充材潤濕面積可能不足，影響酸鹼吸收效率與增加局部結晶風險。</div>`;
    else al=`<div class="alert ok"><b>操作條件合理：</b>空塔氣速 ${f(vs,2)} m/s、L/G ${f(lg,2)} L/m³，兼顧吸收效率與抗液泛餘裕。</div>`;

    $('scr-res').innerHTML='<div class="grp"><h4>濕式洗滌塔計算結果</h4>'+ro([['空塔氣速 vs',f(vs,2),'m/s'],['液氣比 L/G',f(lg,2),'L/m³']])+kv([['塔截面積 A',f(A,2),'m²'],['噴淋密度',f(flux,1),'m³/m²·h'],['氣體停留時間',f(tau,2),'s']])+'</div>'+al;
  }else{
    const Qi=+$('scr-qi').value,Ci=+$('scr-ci').value,CR=+$('scr-cr').value,er=+$('scr-e').value/100;
    out('scr-qio',Qi.toLocaleString()+' CMH');
    out('scr-cio',Ci+' ppmv');
    out('scr-cro',CR+' ×');
    out('scr-eo',f(er*100,1)+' %');
    const Qdes=Qi/CR;
    const Cdes=Ci*CR*er;
    const LEL_ref=10000; // 僅作安全比例示意基準（10,000 ppmv = 1% vol）
    const pctLEL=Cdes/LEL_ref*100;

    const PX=c=>70+(c-5)/15*550,PY=q=>380-q/20000*320,PYc=c=>380-c/6000*320;
    let s='';
    for(let i=1;i<=5;i++)s+=`<line class="g2" x1="70" x2="620" y1="${380-i*64}" y2="${380-i*64}"/>`;
    for(let cr=5;cr<=20;cr+=3)s+=`<line class="g2" x1="${PX(cr)}" x2="${PX(cr)}" y1="60" y2="380"/>`;
    s+=`<path class="ax" d="M70 60V380H620V60"/>`;
    for(let cr=5;cr<=20;cr+=3)s+=`<text class="tk" x="${PX(cr)}" y="398" text-anchor="middle">${cr}×</text>`;
    for(let i=0;i<=5;i++)s+=`<text class="tk" x="62" y="${380-i*64+4}" text-anchor="end">${(i*4000).toLocaleString()}</text><text class="tk" x="626" y="${380-i*64+4}">${i*1200} ppm</text>`;
    s+=`<text class="at" x="345" y="426" text-anchor="middle">轉輪濃縮倍數 CR</text><text class="at" x="22" y="220" text-anchor="middle" transform="rotate(-90 22 220)">脫附風量 Qdes (CMH)</text>`;

    const qPts=[],cPts=[];
    for(let cr=5;cr<=20;cr+=0.5){
      const qd=Qi/cr,cd=Ci*cr*er;
      if(qd<=20000)qPts.push([PX(cr),PY(qd)]);
      if(cd<=6000)cPts.push([PX(cr),PYc(cd)]);
    }
    if(qPts.length>1)s+=`<path d="${pth(qPts)}" fill="none" stroke="var(--cold)" stroke-width="3"/>`;
    if(cPts.length>1)s+=`<path d="${pth(cPts)}" fill="none" stroke="var(--hot)" stroke-width="3"/>`;
    const cx=PX(CR),cyq=PY(Math.min(Qdes,20000)),cyc=PYc(Math.min(Cdes,6000));
    s+=`<line class="o-ln k-ink" x1="${cx}" y1="60" x2="${cx}" y2="380"/>`;
    s+=`<circle cx="${cx}" cy="${cyq}" r="6" fill="var(--cold)" stroke="#fff" stroke-width="2"/>`;
    s+=`<circle cx="${cx}" cy="${cyc}" r="6" fill="var(--hot)" stroke="#fff" stroke-width="2"/>`;
    s+=`<text class="o-sm" x="${cx>450?cx-10:cx+10}" y="${cyq-10}" text-anchor="${cx>450?'end':'start'}" fill="var(--cold)">Qdes ${f(Qdes,0)} CMH</text>`;
    s+=`<text class="o-sm" x="${cx>450?cx-10:cx+10}" y="${cyc+16}" text-anchor="${cx>450?'end':'start'}" fill="var(--hot)">Cdes ${f(Cdes,0)} ppm</text>`;
    $('c-scr').innerHTML=s;
    $('scr-hint').textContent='藍線為脫附風量（決定 RTO 尺寸）、紅線為進 RTO 濃縮濃度（影響熱值自持與 LEL 安全）。';

    const al=pctLEL>=25?`<div class="alert bad"><b>⚠ 濃縮濃度超過 25% LEL 示意上限（約 ${f(pctLEL,1)}% LEL）：</b>若以 LEL 10,000 ppmv 為基準，濃縮後進入 RTO 之氣體有爆炸風險，須調降濃縮倍數或混入稀釋空氣。</div>`:
      `<div class="alert ok"><b>LEL 安全檢核示意：</b>濃縮濃度 ${f(Cdes,0)} ppmv（以 10,000 ppmv 為 LEL 參考值約 ${f(pctLEL,1)}% LEL），低於 25% LEL 安全上限；實際依製程溶劑混合 LEL 計算。</div>`;
    $('scr-res').innerHTML='<div class="grp"><h4>沸石轉輪 + RTO 計算結果</h4>'+ro([['脫附風量 Qdes',f(Qdes,0),'CMH'],['進 RTO 濃度 Cdes',f(Cdes,0),'ppmv']])+kv([['轉輪出口洩漏濃度',f(Ci*(1-er),1),'ppmv'],['風量縮減比例',f(100/CR,1),'%']])+'</div>'+al;
  }
}
['scr-qg','scr-d','scr-ql','scr-h','scr-qi','scr-ci','scr-cr','scr-e'].forEach(id=>$(id).addEventListener('input',run));
rsz.observe($('c-scr'));run();
}});
