/* 模組：化學濾網 AMC */
HV.concept({id:'ebct',name:'EBCT 空床滯留時間',home:'amc',desc:'空氣通過化學濾網介質床層的名義停留時間，決定去除率與壽命'});

HV.mod({id:'amc',links:['mau','ffu','exhaust'],concepts:['ebct'],sys:'clean',dom:['cr'],order:50,name:'化學濾網 AMC',short:'化學濾網',desc:'氣態分子污染物（MA/MB/MC/MD）分類、吸附機制、面風速與滯留時間（EBCT）、壓損與壽命估算',
html:`<div class="band">
<div class="intro">
<div><h2>粒狀濾網擋不住氣體，AMC 靠吸附與化學反應</h2>
<p>HEPA / ULPA 只能攔截微粒，對奈米級氣態分子污染物（Airborne Molecular Contaminants, AMC）幾乎無效。化學濾網利用活性碳微孔物理吸附或改質藥劑化學反應去除 AMC，效能取決於<b>面風速、空床滯留時間（EBCT）與介質種類</b>。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>EBCT 滯留時間</span><span><i style="background:var(--hot)"></i>初始壓損 ΔP</span></div>
</div>

<div class="work">
<div class="chartbox"><div class="scroll"><svg id="amc-chart" class="chart" viewBox="0 0 700 430" role="img" aria-label="化學濾網面風速與壓損、EBCT關係圖"></svg></div><p class="hint">曲線為示意模型（以 610×610 mm 單片模組、潔淨初始壓損 ΔP ∝ v<sup>1.6</sup> 估算；實際壓損與壽命依原廠等溫吸附曲線及測試報告）。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>迎風面風速 v</span><output id="amc-vo"></output></span><input type="range" id="amc-v" min="0.4" max="2.5" step="0.1" value="1.5"></label>
<label class="sl"><span class="r"><span>等效介質床厚 L<sub>eff</sub></span><output id="amc-lo"></output></span><input type="range" id="amc-l" min="20" max="150" step="5" value="50"></label>
<label class="sl"><span class="r"><span>進氣目標氣體濃度 C<sub>in</sub></span><output id="amc-co"></output></span><input type="range" id="amc-c" min="5" max="100" step="5" value="30"></label>
<div id="amc-res"></div>
</div>
</div>

<div class="sec">
<div class="card" style="background:var(--bg)">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">
<h3 style="font-size:20px;margin:0">MA / MB / MC / MD 四類污染物對照（ISO 14644-8 / SEMI F21 分類）</h3>
<div class="seg" id="amc-seg" role="group" aria-label="AMC分類切換">
<button type="button" data-k="ma" class="on">MA 酸性氣體</button>
<button type="button" data-k="mb">MB 鹼性氣體</button>
<button type="button" data-k="mc">MC 凝結性有機物</button>
<button type="button" data-k="md">MD 摻雜劑</button>
</div>
</div>
<div id="amc-cls"></div>
</div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">核心公式</h3>
<table><tbody>
<tr><td>迎風面積</td><td>A = W × H（標準模組 0.61 × 0.61 m ≈ 0.372 m²）</td></tr>
<tr><td>單片風量</td><td>Q [m³/h] = A [m²] × v [m/s] × 3,600</td></tr>
<tr><td>空床滯留時間</td><td>EBCT [s] = V<sub>media</sub> / Q = L<sub>eff</sub> [m] / v [m/s]</td></tr>
<tr><td>風機附加耗電</td><td>P [kW] = Q [m³/s] × ΔP [Pa] / (1,000 × η<sub>fan</sub>)</td></tr>
<tr><td>穿透壽命概念</td><td>t<sub>life</sub> ∝ 有效吸附容量 / (Q × C<sub>in</sub>)</td></tr>
</tbody></table>
</div>
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">工程判讀重點</h3>
<ul style="margin:0;padding-left:18px;font-size:14.5px;line-height:1.65">
<li><b>面風速雙面刃</b>：提高面風速雖減少濾網片數與初投資，但 EBCT 縮短且壓損呈約 1.5–1.8 次方上升，風機全年電費暴增，突破時間（breakthrough time）也大幅縮短。</li>
<li><b>MAU vs FFU 分工</b>：MAU 處理高濃度外氣突波，常採深床或 V-bank 改質濾網（v ≈ 1.5–2.5 m/s）；FFU 端處理室內微環境逸散，受限風機靜壓裕度，多採低壓損折疊複合濾網（v ≈ 0.35–0.5 m/s <span class="tag">經驗值</span>）。</li>
<li><b>物理吸附會脫附</b>：未改質活性碳遇高溫、高濕或進氣濃度驟降時，已吸附的有機物可能重新釋放（desorption）造成二次污染。</li>
</ul>
</div>
</div>
</div>
</div>`,
init(){
const DATA={
  ma:{title:'MA — 酸性氣體（Acids）',ex:'HF、HCl、HNO₃、SO₂、NOx、Cl₂',risk:'腐蝕晶圓金屬導線（Cu / Al）、光罩霧化（Haze）、光學鏡片表面蝕刻',media:'鹼性改質活性碳（如 KOH / NaOH / 碳酸鹽浸漬）或陰離子交換樹脂；靠酸鹼中和化學吸附固定，不易脫附',loc:'MAU 外氣段（阻絕工業區 SO₂/NOx）＋ 酸洗/蝕刻區鄰近 FFU 與機台 EFEM',note:'高濕度下酸性氣體易溶於水膜加速金屬腐蝕；化學改質濾材容量耗盡後無法再生。'},
  mb:{title:'MB — 鹼性氣體（Bases）',ex:'NH₃（氨）、胺類（Amines）、NMP、TMAH、HMDS',risk:'極微量（&lt; 1 ppbv）即會中和深紫外光阻（DUV / EUV）酸催化劑，造成 T-topping 顯影不良',media:'酸性改質活性碳（如磷酸 / 硫酸浸漬）或陽離子交換纖維 / 樹脂；微影區（Lithography）核心防護對象',loc:'MAU（防外氣 NH₃）＋ 微影區 FFU 滿佈或機台內置化學濾網',note:'微影機台對 NH₃ 與胺類極度敏感，常要求雙段串聯或「MAU + FFU」雙重防線。'},
  mc:{title:'MC — 凝結性有機物（Condensables / VOCs）',ex:'高沸點碳氫化合物、矽氧烷（Siloxanes）、鄰苯二甲酸酯（Phthalates）、PGMEA',risk:'沉積於晶圓與光學鏡片表面形成有機膜，降低附著力、破壞閘極氧化層品質',media:'高比表面積活性碳或疏水性沸石；低沸點 VOC 不易被一般活性碳長效保留',loc:'MAU + 潔淨室循環風道（防室內膠條、密封膠、機台潤滑油逸散）',note:'矽氧烷與高沸點 VOCs 來源常是無塵室建材與密封膠（Outgassing），需從源頭選材控管。'},
  md:{title:'MD — 摻雜劑（Dopants）',ex:'B（硼，如 BF₃ / B₂H₆）、P（磷，如 PH₃）、As（砷，如 AsH₃）等電性氣體',risk:'極低濃度即造成晶圓非預期摻雜，改變電晶體臨界電壓與良率',media:'針對特定化合物之專用化學改質吸附劑或金屬氧化物觸媒濾材',loc:'離子佈植 / 擴散區鄰近機台或專用微環境（Mini-environment）',note:'MD 來源多為製程機台洩漏或維修逸散，氣體多具毒性，需優先確保製程排氣負壓與偵測連鎖。'}
};
function renderCls(k){
  const d=DATA[k];
  $('amc-cls').innerHTML=`<div class="scroll"><table class="stack">
<thead><tr><th>分類</th><th>典型代表物</th><th>製程風險</th><th>對應濾材機制</th><th>建議設置位置</th></tr></thead>
<tbody><tr><td><b>${d.title}</b></td><td>${d.ex}</td><td>${d.risk}</td><td>${d.media}</td><td>${d.loc}</td></tr></tbody>
</table></div><p class="note" style="margin:8px 0 0">${d.note}</p>`;
}
$('amc-seg').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  $('amc-seg').querySelectorAll('button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');renderCls(b.dataset.k);
}));
renderCls('ma');

const VX=v=>70+(v-0.4)/2.1*550;
const PY_DP=dp=>370-dp/300*320;
const PY_EB=eb=>370-Math.min(eb,300)/300*320;
function run(){
  const v=+$('amc-v').value, L=+$('amc-l').value, Cin=+$('amc-c').value;
  out('amc-vo',f(v,1)+' m/s'); out('amc-lo',L+' mm'); out('amc-co',Cin+' ppbv');
  const A=0.61*0.61; // 0.3721 m2
  const Q=v*A*3600; // m3/h
  const ebct=L/v; // ms (L in mm, v in m/s => mm/(m/s) = ms)
  // 示意初始壓損模型: 基準 v=1.5 m/s, L=50mm 時約 120 Pa；隨 (v/1.5)^1.6 * (L/50)^0.7 變化
  const dp=120*Math.pow(v/1.5,1.6)*Math.pow(L/50,0.7);
  const fanP=(Q/3600)*dp/(1000*0.65); // kW (單片模組計，η=65%)
  // 示意更換週期模型: 假設單片在 L=50mm, v=1.5m/s, Cin=30ppbv 下基準壽命為 9 個月
  const life=9*(L/50)*(1.5/v)*(30/Cin);

  let s='';
  for(let i=0;i<=5;i++){const y=370-i*64;s+=`<line class="g2" x1="70" x2="620" y1="${y}" y2="${y}"/>`;}
  for(let vv=0.5;vv<=2.5;vv+=0.5){const x=VX(vv);s+=`<line class="g2" x1="${x}" x2="${x}" y1="50" y2="370"/>`;}
  s+=`<path class="ax" d="M70 50V370H620V50"/>`;
  for(let vv=0.5;vv<=2.5;vv+=0.5)s+=`<text class="tk" x="${VX(vv)}" y="390" text-anchor="middle">${f(vv,1)}</text>`;
  for(let i=0;i<=5;i++){
    const y=370-i*64;
    s+=`<text class="tk" x="62" y="${y+4}" text-anchor="end">${i*60}</text>`;
    s+=`<text class="tk" x="628" y="${y+4}">${i*60}</text>`;
  }
  s+=`<text class="at" x="345" y="418" text-anchor="middle">迎風面風速 v (m/s)</text>`;
  s+=`<text class="at" x="22" y="210" text-anchor="middle" transform="rotate(-90 22 210)">初始壓損 ΔP (Pa)</text>`;
  s+=`<text class="at" x="678" y="210" text-anchor="middle" transform="rotate(90 678 210)">EBCT (ms)</text>`;

  const pDp=[],pEb=[];
  for(let vv=0.4;vv<=2.501;vv+=0.05){
    const d=120*Math.pow(vv/1.5,1.6)*Math.pow(L/50,0.7);
    const e=L/vv;
    if(d<=300)pDp.push([VX(vv),PY_DP(d)]);
    if(e<=300)pEb.push([VX(vv),PY_EB(e)]);
  }
  if(pEb.length>1)s+=`<path d="${pth(pEb)}" fill="none" stroke="var(--cold)" stroke-width="3"/>`;
  if(pDp.length>1)s+=`<path d="${pth(pDp)}" fill="none" stroke="var(--hot)" stroke-width="3"/>`;

  const cx=VX(v), cyDp=PY_DP(Math.min(dp,300)), cyEb=PY_EB(Math.min(ebct,300));
  s+=`<line class="o-ln k-ink" x1="${cx}" y1="50" x2="${cx}" y2="370"/>`;
  if(dp<=300)s+=`<circle cx="${cx}" cy="${cyDp}" r="6" fill="var(--hot)" stroke="#fff" stroke-width="2"/><text class="o-sm" x="${cx>460?cx-10:cx+10}" y="${cyDp-8}" text-anchor="${cx>460?'end':'start'}" fill="var(--hot)">${f(dp,0)} Pa</text>`;
  if(ebct<=300)s+=`<circle cx="${cx}" cy="${cyEb}" r="6" fill="var(--cold)" stroke="#fff" stroke-width="2"/><text class="o-sm" x="${cx>460?cx-10:cx+10}" y="${cyEb+16}" text-anchor="${cx>460?'end':'start'}" fill="var(--cold)">${f(ebct,0)} ms</text>`;
  $('amc-chart').innerHTML=s;

  const cls=ebct<30?'bad':ebct<50?'mid':'ok';
  const msg=ebct<30?`<b>滯留時間偏短（${f(ebct,1)} ms）：</b>高風速下反應時間不足，高濃度突波時易提早穿透。建議降低面風速或增加等效床厚。`:
    ebct<50?`<b>適用一般標準段：</b>適合中低濃度環境或雙段串聯配置；若屬微影區核心防護，建議檢核原廠穿透曲線。`:
    `<b>滯留時間充裕（${f(ebct,1)} ms）：</b>接觸時間長、去除率較穩定，請同步確認風機靜壓是否足以克服壓損。`;
  $('amc-res').innerHTML='<div class="grp"><h4>單片模組（610×610 mm）估算結果</h4>'+
    ro([['EBCT 滯留時間',f(ebct,1),'ms'],['估算初始壓損',f(dp,0),'Pa']])+
    kv([['單片風量 Q',f(Q,0),'m³/h'],['單片附加風機功耗（η=65%）',f(fanP*1000,1),'W'],['示意更換週期 ⚠ 推測',f(life,1),'月']])+
    `</div><div class="alert ${cls}">${msg}</div>`;
}
['amc-v','amc-l','amc-c'].forEach(id=>$(id).addEventListener('input',run));
rsz.observe($('amc-chart'));
run();
}});
