/* 模組：板式熱交換器 · 自然冷卻 */
HV.concept({id:'hex_lmtd',name:'LMTD 對數平均溫差',home:'hex',desc:'逆流與並流換熱的等效溫度驅動力；ΔT₁≠ΔT₂ 時不可用算術平均'});
HV.concept({id:'hex_wse',name:'Water-side Economizer',home:'hex',desc:'利用冷卻水塔低溫冷卻水透過板熱製冷，減少冰機運轉時數'});

HV.mod({id:'hex',links:['chiller','tower','cdu','drycooler','pcw'],concepts:['approach','range','wb','hex_lmtd','hex_wse'],sys:'source',dom:['dc','cr'],order:60,name:'板式熱交換器 · 自然冷卻',short:'板熱 · 自然冷卻',desc:'LMTD、板熱 NTU/熱負荷、Water-side economizer 切換點與節能時數試算',
html:`<div class="band">
<div class="intro">
<div><h2>板式熱交換器：1–2 K 的極小趨近溫度與自然冷卻核心</h2>
<p>板式熱交換器（PHE）透過波紋板片製造高度紊流與純逆流配置，能在僅 1–2 K 的趨近溫度（Approach）下完成大量熱交換，是資料中心 Water-side Economizer（WSE）、CDU 液冷與無塵室 PCW 系統的核心介面。</p></div>
<div class="key">Q [kW] = U · A · LMTD = 1.163 · V [m³/h] · ΔT [K]</div>
</div>

<div class="sec">
<h3>互動一：板熱 LMTD、NTU 與熱負荷計算器</h3>
<div class="keys" style="margin-top:18px">
  <div><b>板熱只能傳熱，不能把水變得更冷</b>板熱沒有壓縮機，熱側出水最低也只能接近冷側進水溫度，不可能比它低。</div>
  <div><b>Approach 越小，板熱越大</b>Approach 是熱側出水比冷側進水高幾度。從 2 K 降到 1 K，板片面積大約要加倍，要用全年節能來判斷值不值得。</div>
  <div><b>自然冷卻看外氣濕球</b>外氣夠冷時，冷卻水塔的水經過板熱就能直接冷卻冰水，冰機可以停機或減載。冰水溫度設得越高，能自然冷卻的時間越長。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="hex-svg" class="chart" viewBox="0 0 640 360" role="img" aria-label="板熱逆流溫度分佈圖"></svg></div>
<p class="hint">逆流配置下，熱側出水 T<sub>h,out</sub> 可低於冷側出水 T<sub>c,out</sub>，但必須高於冷側進水 T<sub>c,in</sub>（Approach &gt; 0）。積垢會增加熱阻，使所需 UA 上升或實際 Approach 惡化。</p>
</div>
<div class="card">
<div class="grp"><h4>操作條件</h4>
<label class="sl"><span class="r"><span>熱側進水 T<sub>h,in</sub></span><output id="hex-o1"></output></span><input type="range" id="hex-thin" min="15" max="55" step="0.5" value="24"></label>
<label class="sl"><span class="r"><span>熱側出水 T<sub>h,out</sub></span><output id="hex-o2"></output></span><input type="range" id="hex-thout" min="10" max="45" step="0.5" value="18"></label>
<label class="sl"><span class="r"><span>冷側進水 T<sub>c,in</sub></span><output id="hex-o3"></output></span><input type="range" id="hex-tcin" min="5" max="35" step="0.5" value="16"></label>
<label class="sl"><span class="r"><span>冷側出水 T<sub>c,out</sub></span><output id="hex-o4"></output></span><input type="range" id="hex-tcout" min="8" max="45" step="0.5" value="22"></label>
<label class="sl"><span class="r"><span>熱側水流量 V<sub>h</sub></span><output id="hex-o5"></output></span><input type="range" id="hex-vh" min="20" max="600" step="10" value="200"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-hx="24,18,16,22,200">WSE 自然冷卻</button>
<button class="chip" data-hx="45,35,30,38,150">CDU 液冷高溫水</button>
<button class="chip" data-hx="25,20,12,17,120">PCW 製程冷卻</button>
<button class="chip" data-hx="24,15,16,22,200">溫度異常（違背熱力學）</button>
</div></div>
<div class="grp"><h4>熱力計算結果</h4><div id="hex-ro"></div></div>
</div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>Approach</h4><div class="dir">熱側出水比冷側進水高幾度</div><p>T<sub>h,out</sub> − T<sub>c,in</sub>。板熱可以做到 1–2 K，是它最大的優點。一定要大於 0。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>LMTD</h4><div class="dir">兩側平均溫差</div><p>板熱傳熱的推動力。兩端溫差不一樣時要用對數平均，不能直接相加除以二。設計選型時用 UA ＝ Q ÷ LMTD 算需要多少傳熱能力。</p></div>
<div class="lc" style="--c:var(--h)"><h4>ε-NTU</h4><div class="dir">已有板熱，條件變了怎麼算</div><p>板熱買好了，UA 就固定。流量或進水溫度改變時，用 ε-NTU 可以直接算出兩側出水溫度，不用反覆試誤。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>溫度交叉</h4><div class="dir">熱側出水比冷側出水還冷</div><p>純逆流的板熱可以做到，並流或一般管殼式做不到。這也是板熱 Approach 能這麼小的原因。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>WSE</h4><div class="dir">水側自然冷卻</div><p>Water-side Economizer。用冷卻水塔的低溫冷卻水，透過板熱冷卻冰水，減少冰機運轉時數。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>三種運轉模式</h4><div class="dir">依外氣濕球切換</div><p><b>全自然</b>：冰機停機。<b>部分自然</b>：回水先經板熱預冷，再進冰機。<b>全機械</b>：板熱旁通，只用冰機。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>熱側出水最低只到冷側進水；冷卻水塔 Approach 加板熱 Approach，決定外氣濕球要多低才能自然冷卻。</div>
</div>
<div class="sec">
<h3>算一次給你看：板熱換熱和 WSE 切換點</h3>
<p class="lead">用上方兩個計算機的預設值。</p>
<div class="doc">
<p><b>板熱換熱（WSE 自然冷卻）</b></p>
<ol class="flow">
<li><b>溫度條件</b>熱側（冰水）24 °C 進、18 °C 出；冷側（冷卻水）16 °C 進、22 °C 出；熱側流量 200 m³/h。</li>
<li><b>熱量</b>1.163 × 200 × 6 ≈ <b>1,396 kW</b>。</li>
<li><b>Approach</b>18 − 16 ＝ <b>2 K</b>；兩端溫差都是 2 K，所以 LMTD ＝ 2 K。</li>
<li><b>需要的傳熱能力</b>UA ＝ 1,396 ÷ 2 ≈ <b>698 kW/K</b>，效能 ε 75%。熱側出水 18 °C 比冷側出水 22 °C 還冷，就是溫度交叉，只有純逆流做得到。</li>
</ol>
<div class="call tip"><b>按「PCW 製程冷卻」比較</b>Approach 放寬到 8 K，UA 只要約 87 kW/K，板熱小很多。Approach 是成本最敏感的參數。</div>
<p><b>WSE 什麼時候能用</b></p>
<ol class="flow">
<li><b>總 Approach</b>冷卻水塔 4 K ＋ 板熱 2 K ＝ 6 K。</li>
<li><b>全自然冷卻</b>外氣濕球 ≤ 冰水供水 18 °C − 6 K ＝ <b>12 °C</b>，冰機可以停。</li>
<li><b>部分自然冷卻</b>濕球 ≤ 冰水回水 24 °C − 6 K ＝ <b>18 °C</b>，板熱可以先預冷。</li>
<li><b>預設濕球 14 °C</b>冷卻水 18 °C，板熱把回水從 24 °C 預冷到 20 °C，承擔 <b>67%</b>（約 2,667 kW），冰機只要再降到 18 °C。</li>
</ol>
<div class="call warn"><b>按「傳統 7 °C 冰水」看看</b>冰水 7 / 12 °C 時，全自然要濕球 ≤ 1 °C、部分自然要 ≤ 6 °C，台灣幾乎用不到。這就是 AIDC 把冰水提高到 18 °C 以上的原因。</div>
</div>
</div>

<div class="sec">
<h3>互動二：Water-side Economizer (WSE) 切換點與節能時數試算</h3>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="hex-wse-svg" class="chart" viewBox="0 0 640 340" role="img" aria-label="WSE 運轉模式與切換點"></svg></div>
<p class="hint">切換點由目標冰水溫度、冷卻水塔 Approach 與板熱 Approach 共同決定。提高資料中心冰水溫度（如 18–24°C）能大幅擴大「全自然冷卻」的濕球溫度上限。</p>
</div>
<div class="card">
<div class="grp"><h4>WSE 系統參數</h4>
<label class="sl"><span class="r"><span>目前外氣濕球溫度 T<sub>wb</sub></span><output id="hxw-o1"></output></span><input type="range" id="hxw-wb" min="5" max="30" step="0.5" value="14"></label>
<label class="sl"><span class="r"><span>冰水供水設定 T<sub>chws</sub></span><output id="hxw-o2"></output></span><input type="range" id="hxw-chws" min="7" max="24" step="0.5" value="18"></label>
<label class="sl"><span class="r"><span>冰水回水溫度 T<sub>chwr</sub></span><output id="hxw-o3"></output></span><input type="range" id="hxw-chwr" min="12" max="32" step="0.5" value="24"></label>
<label class="sl"><span class="r"><span>冷卻水塔 Approach</span><output id="hxw-o4"></output></span><input type="range" id="hxw-tapp" min="2.5" max="6" step="0.5" value="4"></label>
<label class="sl"><span class="r"><span>板熱 Approach</span><output id="hxw-o5"></output></span><input type="range" id="hxw-happ" min="1" max="4" step="0.5" value="2"></label>
<label class="sl"><span class="r"><span>系統冷負載 Q</span><output id="hxw-o6"></output></span><input type="range" id="hxw-q" min="500" max="10000" step="250" value="4000"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-hw="11,18,24,4,2,4000">AIDC 冬季全自然</button>
<button class="chip" data-hw="15,18,24,4,2,4000">AIDC 春秋部分自然</button>
<button class="chip" data-hw="27,18,24,4,2,4000">台灣夏季全機械</button>
<button class="chip" data-hw="14,7,12,4,2,2000">傳統 7°C 冰水</button>
</div></div>
<div class="grp"><h4>模式判斷與預冷佔比</h4><div id="hxw-ro"></div></div>
</div>
</div>
</div>

</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>LMTD 與 ε-NTU：何時用哪一個？</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>對數平均溫差 LMTD</h4><div class="eq">LMTD = (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂)<br>ΔT₁ = T<sub>h,in</sub> − T<sub>c,out</sub>，ΔT₂ = T<sub>h,out</sub> − T<sub>c,in</sub></div><p style="margin-top:8px"><b>適用：設計選型。</b>已知四個進出水溫度與熱負荷時，直接算出 LMTD 與所需傳熱能力 <code>UA = Q / LMTD</code>。當 ΔT₁ = ΔT₂ 時，LMTD = ΔT₁。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>效能-傳熱單元數 ε-NTU</h4><div class="eq">C<sub>min</sub> = min(ṁc<sub>p</sub>)<sub>h,c</sub>，C<sub>r</sub> = C<sub>min</sub> / C<sub>max</sub><br>NTU = UA / C<sub>min</sub>，ε = Q / Q<sub>max</sub></div><p style="margin-top:8px"><b>適用：變工況校核。</b>已知既有板熱面積（UA 固定），當流量或進水溫度改變時，不需反覆試誤即可直接求得兩側出水溫度。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>溫度交叉 Temperature Cross</h4><div class="eq">T<sub>h,out</sub> &lt; T<sub>c,out</sub>（僅逆流可行）</div><p style="margin-top:8px">板熱為純逆流，允許熱側出水比冷側出水更冷（溫度交叉）；但並流（Parallel flow）或單殼程管殼式無法做到。且無論何種流向，T<sub>h,out</sub> 必大於 T<sub>c,in</sub>。</p></div>
</div>
</div>

<div class="sec">
<h3>Water-side Economizer 三種運轉模式</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>模式</th><th>觸發條件（冷卻水能力）</th><th>冰機狀態</th><th>板熱任務與優缺點</th></tr></thead>
<tbody>
<tr><td><b>全自然冷卻</b><br>Full Free Cooling</td><td>T<sub>wb</sub> ≤ T<sub>chws</sub> − App<sub>tower</sub> − App<sub>hex</sub></td><td>全部停機（Standby）</td><td>板熱承擔 100% 負載，最省電；需注意冰機停機期間最低負載切換與冷卻水塔防凍。</td></tr>
<tr><td><b>部分自然冷卻</b><br>Partial / Pre-cooling</td><td>T<sub>chws</sub> − ΣApp &lt; T<sub>wb</sub> ≤ T<sub>chwr</sub> − ΣApp</td><td>運轉（降揚程減載）</td><td>常見為<b>串聯預冷</b>：回水先經板熱降溫，再進冰機蒸發器降到設定值。注意切換閥平滑過渡，避免水溫突變引發冰機喘振或跳機。</td></tr>
<tr><td><b>全機械製冷</b><br>Mechanical Cooling</td><td>T<sub>wb</sub> &gt; T<sub>chwr</sub> − App<sub>tower</sub> − App<sub>hex</sub></td><td>100% 承擔負載</td><td>板熱旁通（隔離或維持最小待機流量防死水），冷卻水全數進冰機冷凝器。</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>常見板式熱交換器型式比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>型式</th><th>結構與耐壓</th><th>可拆洗性</th><th>常見應用</th></tr></thead>
<tbody>
<tr><td><b>可拆墊片式 Gasketed</b></td><td>不鏽鋼或鈦板片 + 橡膠墊片鎖緊；一般耐壓約 10–25 bar <span class="tag">依型錄</span></td><td>可拆開逐片清洗、可增減板片擴充容量</td><td>WSE 自然冷卻、CDU 一次側、PCW 系統、大型中央空調（最主流）</td></tr>
<tr><td><b>釬焊式 Brazed</b></td><td>不鏽鋼板片以純銅或純鎳真空釬焊；耐壓高（可達 30–45 bar）<span class="tag">依型錄</span></td><td>不可拆洗，僅能化學清洗；堵塞即需更換</td><td>小型 CDU、冰水機蒸發器/冷凝器、空間受限且水質極潔淨的迴路</td></tr>
<tr><td><b>半焊式 Semi-welded</b></td><td>兩片雷射焊成一對流道，對與對之間用墊片；耐高壓與腐蝕性流體</td><td>一側可拆洗（水側），另一側密封焊接</td><td>氨製冷、腐蝕性製程液體或高壓側介面</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>冷側進水是熱側出水的下限；Approach 依全年節能決定；積垢係數和面積裕度只加一處；接成純逆流</td><td><a href="#hex/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>核對 AHRI 400 認證、清潔和結垢的 U 值、壓降和耐壓；進口過濾網目要配合板間距；留拆板空間</td><td><a href="#hex/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>吊裝只用框架吊耳；進場量夾緊尺寸 A；活動板側留可拆短管；沖洗時板熱要旁通</td><td><a href="#hex/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>先靜態查漏再建流排氣；四端溫度和流量算熱平衡 ±5%；模擬濕球測試 WSE 切換</td><td><a href="#hex/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>Approach 和壓降一起看，分辨結垢或堵塞；重組依原 A 值對角鎖緊；停用時防死水和防凍</td><td><a href="#hex/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冷卻水進水 16 °C，板熱能把冰水降到 15 °C 嗎？</p><div>不能。熱側出水最低只能接近冷側進水溫度，板熱沒有壓縮機。</div></div>
<div class="recall"><p>Approach 慢慢變大但壓降正常，是什麼問題？</p><div>板片表面結垢，換熱變差。可以安排 CIP 化學清洗。壓降暴增才是流道被堵。</div></div>
<div class="recall"><p>為什麼冰水溫度提高，自然冷卻時數會大幅增加？</p><div>全自然冷卻的濕球上限 ＝ 冰水供水溫度 − 總 Approach。冰水溫度提高幾度，能用自然冷卻的濕球上限就跟著提高幾度。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>板熱的熱側出水最低只能接近冷側進水溫度。</li>
<li>Approach 從 2 K 降到 1 K，板片面積大約加倍。</li>
<li>積垢係數和面積裕度只加一處，流速太低反而容易結垢。</li>
<li>WSE 的切換點 ＝ 冰水溫度 − 冷卻水塔 Approach − 板熱 Approach。</li>
<li>Approach 和壓降一起看，分辨結垢和堵塞。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
function runHex(){
  const thin=+$('hex-thin').value,thout=+$('hex-thout').value,tcin=+$('hex-tcin').value,tcout=+$('hex-tcout').value,vh=+$('hex-vh').value;
  out('hex-o1',f(thin)+' °C');out('hex-o2',f(thout)+' °C');out('hex-o3',f(tcin)+' °C');out('hex-o4',f(tcout)+' °C');out('hex-o5',f(vh,0)+' m³/h');
  const dTh=thin-thout,dTc=tcout-tcin,dt1=thin-tcout,dt2=thout-tcin;
  const valid=dTh>0&&dTc>0&&dt1>0&&dt2>0;
  const q=1.163*vh*Math.max(dTh,0);
  const vc=dTc>0?q/(1.163*dTc):0;
  let lmtd=0;
  if(valid){lmtd=Math.abs(dt1-dt2)<1e-4?dt1:(dt1-dt2)/Math.log(dt1/dt2);}
  const ua=lmtd>0?q/lmtd:0;
  const ch=1.163*vh,cc=1.163*vc;
  const cmin=Math.min(ch,cc),cmax=Math.max(ch,cc);
  const eps=cmin>0&&thin>tcin?q/(cmin*(thin-tcin)):0;
  const ntu=cmin>0?ua/cmin:0;
  const cross=thout<tcout;

  let alert='';
  if(!valid){
    alert=`<div class="alert bad"><b>違反熱力學第二定律：</b>必須滿足 T<sub>h,in</sub> &gt; T<sub>h,out</sub>、T<sub>c,out</sub> &gt; T<sub>c,in</sub>，且熱側兩端溫度均需高於冷側對應端（ΔT₁ &gt; 0, ΔT₂ &gt; 0）。</div>`;
  }else if(dt2<1.0){
    alert=`<div class="alert mid"><b>極小 Approach (${f(dt2)} K)：</b>所需傳熱面積 UA = ${f(ua,1)} kW/K 急劇放大，板片數與壓降將大幅增加。</div>`;
  }else{
    alert=`<div class="alert ok"><b>工況有效：</b>${cross?'出現「溫度交叉」（T<sub>h,out</sub> &lt; T<sub>c,out</sub>），僅純逆流板熱可達成。':'無溫度交叉，換熱溫差配置合理。'}</div>`;
  }

  $('hex-ro').innerHTML=ro([
    ['LMTD',valid?f(lmtd,2):'—','K'],
    ['熱負荷 Q',dTh>0?f(q,0):'—',dTh>0?`kW（${f(q/3.517,0)} RT）`:'']
  ])+kv([
    ['熱側溫差 ΔT<sub>h</sub> / 冷側 ΔT<sub>c</sub>',`${f(dTh)} K / ${f(dTc)} K`,''],
    ['冷側所需流量 V<sub>c</sub>',vc>0?f(vc,0):'—','m³/h'],
    ['板熱 Approach (T<sub>h,out</sub>−T<sub>c,in</sub>)',f(dt2),'K'],
    ['熱端溫差 ΔT₁ (T<sub>h,in</sub>−T<sub>c,out</sub>)',f(dt1),'K'],
    ['所需傳熱能力 UA',ua>0?f(ua,1):'—','kW/K'],
    ['熱交換效能 ε / NTU',valid?`${f(eps*100,1)}% / ${f(ntu,2)}`:'—','']
  ])+alert;

  // Draw counterflow profile SVG
  const allT=[thin,thout,tcin,tcout];
  const tMin=Math.min(...allT)-3,tMax=Math.max(...allT)+3;
  const y=t=>300-(t-tMin)/Math.max(tMax-tMin,1)*240;
  const x0=90,x1=540;
  let s=`<rect x="${x0}" y="40" width="${x1-x0}" height="270" fill="none" stroke="var(--grid)" rx="4"/>`;
  for(let i=0;i<=4;i++){
    const tv=tMin+(tMax-tMin)*i/4;
    s+=`<line x1="${x0}" x2="${x1}" y1="${y(tv)}" y2="${y(tv)}" stroke="var(--grid2)"/><text x="${x0-8}" y="${y(tv)+4}" text-anchor="end" font-size="11" fill="var(--mute)">${f(tv,0)}°C</text>`;
  }
  s+=`<line x1="${x0}" y1="${y(thin)}" x2="${x1}" y2="${y(thout)}" stroke="var(--hot)" stroke-width="3.5"/>`;
  s+=`<line x1="${x0}" y1="${y(tcout)}" x2="${x1}" y2="${y(tcin)}" stroke="var(--cold)" stroke-width="3.5"/>`;
  s+=`<circle cx="${x0}" cy="${y(thin)}" r="5" fill="var(--hot)"/><circle cx="${x1}" cy="${y(thout)}" r="5" fill="var(--hot)"/>`;
  s+=`<circle cx="${x0}" cy="${y(tcout)}" r="5" fill="var(--cold)"/><circle cx="${x1}" cy="${y(tcin)}" r="5" fill="var(--cold)"/>`;
  s+=`<text x="${x0+8}" y="${y(thin)-8}" font-size="12" font-weight="700" fill="var(--hot)">T_h,in ${f(thin)}°C →</text>`;
  s+=`<text x="${x1-8}" y="${y(thout)-8}" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">T_h,out ${f(thout)}°C</text>`;
  s+=`<text x="${x0+8}" y="${y(tcout)+16}" font-size="12" font-weight="700" fill="var(--cold)">← T_c,out ${f(tcout)}°C</text>`;
  s+=`<text x="${x1-8}" y="${y(tcin)+16}" text-anchor="end" font-size="12" font-weight="700" fill="var(--cold)">T_c,in ${f(tcin)}°C</text>`;
  // ΔT1 and ΔT2 arrows
  s+=`<line x1="${x0+18}" y1="${y(thin)}" x2="${x0+18}" y2="${y(tcout)}" stroke="var(--ink)" stroke-dasharray="4 3"/>`;
  s+=`<text x="${x0+24}" y="${(y(thin)+y(tcout))/2+4}" font-size="11.5" fill="var(--ink)">ΔT₁=${f(dt1)}K</text>`;
  s+=`<line x1="${x1-18}" y1="${y(thout)}" x2="${x1-18}" y2="${y(tcin)}" stroke="var(--ink)" stroke-dasharray="4 3"/>`;
  s+=`<text x="${x1-24}" y="${(y(thout)+y(tcin))/2+4}" text-anchor="end" font-size="11.5" fill="var(--ink)">App=${f(dt2)}K</text>`;
  s+=`<text x="${(x0+x1)/2}" y="335" text-anchor="middle" font-size="12" fill="var(--mute)">板片流道位置（純逆流 Counterflow）</text>`;
  $('hex-svg').innerHTML=s;
}

function runWse(){
  const wb=+$('hxw-wb').value,chws=+$('hxw-chws').value,chwr=+$('hxw-chwr').value,tapp=+$('hxw-tapp').value,happ=+$('hxw-happ').value,q=+$('hxw-q').value;
  out('hxw-o1',f(wb)+' °C');out('hxw-o2',f(chws)+' °C');out('hxw-o3',f(chwr)+' °C');out('hxw-o4',f(tapp)+' K');out('hxw-o5',f(happ)+' K');out('hxw-o6',f(q,0)+' kW');
  const sumApp=tapp+happ;
  const wbFull=chws-sumApp,wbPart=chwr-sumApp;
  const cws=wb+tapp,hxOut=cws+happ;
  const dtSys=Math.max(chwr-chws,1);
  let mode='mech',ratio=0,qHex=0,qCh=q;
  if(wb<=wbFull){mode='full';ratio=1;qHex=q;qCh=0;}
  else if(wb<wbPart){mode='part';ratio=(chwr-hxOut)/dtSys;ratio=Math.max(0,Math.min(1,ratio));qHex=q*ratio;qCh=q-qHex;}

  const modeMap={
    full:['全自然冷卻（Full Free Cooling）','ok','冰機完全停機，板熱獨自承擔 100% 熱負載。'],
    part:['部分自然冷卻（Pre-cooling）','mid',`板熱先將回水預冷至 ${f(hxOut)}°C，再由冰機接手降至 ${f(chws)}°C。`],
    mech:['全機械製冷（Mechanical Cooling）','bad','外氣濕球過高，板熱旁通，由冰機承擔 100% 負載。']
  };
  const [mTitle,mCls,mDesc]=modeMap[mode];
  $('hxw-ro').innerHTML=ro([
    ['板熱預冷佔比',f(ratio*100,0),'%'],
    ['板熱承擔 / 冰機負擔',`${f(qHex,0)} / ${f(qCh,0)}`,'kW']
  ])+kv([
    ['全自然切換上限 T<sub>wb,full</sub>',f(wbFull)+' °C',`T<sub>chws</sub> − ${f(sumApp)} K`],
    ['部分自然上限 T<sub>wb,part</sub>',f(wbPart)+' °C',`T<sub>chwr</sub> − ${f(sumApp)} K`],
    ['冷卻水供水溫度 T<sub>cws</sub>',f(cws)+' °C',`T<sub>wb</sub> + ${f(tapp)} K`],
    ['板熱理論最低出水',f(hxOut)+' °C',`T<sub>cws</sub> + ${f(happ)} K`]
  ])+`<div class="alert ${mCls}"><b>${mTitle}：</b>${mDesc}</div>`;

  // Draw WSE regime bar chart SVG
  const wbMin=0,wbMax=32,x=w=>55+(w-wbMin)/(wbMax-wbMin)*530;
  const xF=Math.max(55,Math.min(585,x(wbFull))),xP=Math.max(xF,Math.min(585,x(wbPart)));
  let s=`<text x="320" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">外氣濕球溫度 T_wb 與 WSE 運轉區間</text>`;
  s+=`<rect x="55" y="75" width="${xF-55}" height="70" fill="var(--ok)" fill-opacity=".22" stroke="var(--ok)"/>`;
  s+=`<rect x="${xF}" y="75" width="${xP-xF}" height="70" fill="var(--warn)" fill-opacity=".22" stroke="var(--warn)"/>`;
  s+=`<rect x="${xP}" y="75" width="${585-xP}" height="70" fill="var(--hot)" fill-opacity=".18" stroke="var(--hot)"/>`;
  if(xF-55>60)s+=`<text x="${(55+xF)/2}" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">全自然</text>`;
  if(xP-xF>60)s+=`<text x="${(xF+xP)/2}" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">部分預冷</text>`;
  if(585-xP>60)s+=`<text x="${(xP+585)/2}" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">全機械</text>`;
  for(let w=0;w<=30;w+=5){
    s+=`<line x1="${x(w)}" y1="145" x2="${x(w)}" y2="152" stroke="var(--ink)"/><text x="${x(w)}" y="168" text-anchor="middle" font-size="11" fill="var(--mute)">${w}°C</text>`;
  }
  const xCur=x(wb);
  s+=`<line x1="${xCur}" y1="56" x2="${xCur}" y2="155" stroke="var(--ink)" stroke-width="2.5"/><circle cx="${xCur}" cy="110" r="6" fill="var(--ink)"/>`;
  s+=`<text x="${xCur}" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">目前 ${f(wb)}°C</text>`;
  // Load split bar
  s+=`<text x="55" y="218" font-size="12.5" font-weight="700" fill="var(--ink)">冷負載分配（總負載 ${f(q,0)} kW）</text>`;
  const wHex=530*ratio,wCh=530*(1-ratio);
  s+=`<rect x="55" y="232" width="${wHex}" height="36" fill="var(--ok)" fill-opacity=".75"/>`;
  s+=`<rect x="${55+wHex}" y="232" width="${wCh}" height="36" fill="var(--cold)" fill-opacity=".75"/>`;
  if(wHex>70)s+=`<text x="${55+wHex/2}" y="255" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">板熱 ${f(ratio*100,0)}%</text>`;
  if(wCh>70)s+=`<text x="${55+wHex+wCh/2}" y="255" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">冰機 ${f((1-ratio)*100,0)}%</text>`;
  s+=`<text x="55" y="295" font-size="11.5" fill="var(--mute)">註：切換點未含控制遲滯（通常設 ±0.5~1 K 避免頻繁切換）與冷卻水最低防凍限制。</text>`;
  $('hex-wse-svg').innerHTML=s;
}

['hex-thin','hex-thout','hex-tcin','hex-tcout','hex-vh'].forEach(id=>$(id).addEventListener('input',runHex));
document.querySelectorAll('[data-hx]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.hx.split(',');
  ['hex-thin','hex-thout','hex-tcin','hex-tcout','hex-vh'].forEach((id,i)=>$(id).value=v[i]);
  runHex();
}));
['hxw-wb','hxw-chws','hxw-chwr','hxw-tapp','hxw-happ','hxw-q'].forEach(id=>$(id).addEventListener('input',runWse));
document.querySelectorAll('[data-hw]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.hw.split(',');
  ['hxw-wb','hxw-chws','hxw-chwr','hxw-tapp','hxw-happ','hxw-q'].forEach((id,i)=>$(id).value=v[i]);
  runWse();
}));
rsz.observe($('hex-svg'));rsz.observe($('hex-wse-svg'));
runHex();runWse();
}});
