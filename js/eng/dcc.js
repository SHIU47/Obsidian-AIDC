/* DCC 乾盤管：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('dcc',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>DCC 只降溫，濕度交給 MAU</b>DCC 只帶走顯熱；濕度和潛熱由 <a href="#mau">MAU</a> 控制，兩邊分工。</div>
  <div><b>冰水要比露點高 2–3 K</b>冰水進水溫度要比室內可能出現的最高露點高 2–3 K 以上，盤管才不會結露。</div>
  <div><b>風速放低、水和空氣逆向流</b>面風速放在 1.5–2.2 m/s 可以降低 FFU 耗電；水側接成逆流，熱交換效果最好。</div>
</div>

<div class="nums">
  <div class="num"><b>13–15 °C</b><span>DCC 常見中溫冰水</span><small>高於室內露點至少 2–3 K（經驗值）</small></div>
  <div class="num"><b>1.5–2.2 m/s</b><span>DCC 常見面風速</span><small>壓低空氣壓損 ≤ 30–80 Pa（經驗值）</small></div>
  <div class="num"><b>2–4 排 / 8–12 FPI</b><span>常見盤管構造</span><small>兼顧換熱與低壓損（依型錄）</small></div>
</div>

<section><h3>設計條件：顯潛熱分離與防結露邊界</h3>
<p class="gist">先定室內溫度、濕度的目標和允許波動，算出最高可能的露點，才能決定 DCC 冰水最低可以用幾度。</p>
${HV.fig.compare(
  {ok:null, title:'室內條件與露點基準', lines:['常見 22 ± 1 °C / 45 ± 5% RH（露點 ~9.5 °C）','上限波動 23 °C / 50% RH 時露點 ~12.0 °C','顯熱含機台、照明、人員、FFU 實耗電與圍護得熱']},
  {ok:null, title:'DCC 中溫冰水與壓損邊界', lines:['常見中溫冰水 13/18、14/19 或 15/20 °C','進水須高於最高允許露點 ≥ 2–3 K','空氣側壓損通常 ≤ 30–80 Pa，影響 FFU 耗電']},
  {label:'DCC 顯潛熱分離設計邊界對照'}
)}
<div class="call memo"><b>裕度不可層層疊乘</b>製程機台散熱係數、同時使用率與 FFU 功耗若已保守估計，不可在負載、設備、水溫三層各自再乘裕度。</div>
<details class="more"><summary>展開：設計條件明細與防重複裕度說明</summary>
<dl class="spec">
<dt>常見室內條件</dt><dd>半導體 / 光電無塵室常見 22 ± 1 °C、45 ± 5% RH（露點約 9.5 °C，含上限波動 23°C/50% RH 時露點約 12.0 °C）<span class="tag">依案場</span></dd>
<dt>冰水供 / 回水</dt><dd>常見中溫冰水 13 / 18 °C、14 / 19 °C 或 15 / 20 °C；進水必須高於室內最高允許露點至少 <b>2–3 K</b> 以上 <span class="tag">經驗值</span></dd>
<dt>顯熱負荷組成</dt><dd>製程機台散熱（扣除機台冷卻水與局部排氣帶走之熱量）＋ 照明 ＋ 人員顯熱 ＋ <b>FFU 全數實耗電功率</b> ＋ 圍護結構得熱</dd>
<dt>空氣側壓損</dt><dd>通常要求 ≤ 30–80 Pa <span class="tag">依案場</span>，直接影響 FFU 總靜壓與耗電</dd>
</dl>
<div class="call warn"><b>不可重複疊加安全裕度</b>製程機台散熱係數（Heat-to-air ratio）、同時使用率與 FFU 功耗若已含保守估計，不可在負載、設備、水溫三層各自乘上裕度，否則盤管過大且中溫冰水長期低溫差運轉。</div>
<p>DCC（Dry Cooling Coil）只負責移除無塵室的<b>顯熱</b>；濕度與潛熱完全交由 <a href="#mau">MAU 外氣空調箱</a>控制。</p>
</details>
</section>

<section><h3>選型計算：風量、溫降與水流量</h3>
<p class="gist">用顯熱負荷算出空氣要降幾度和需要多少冰水，再檢查出風溫度是不是高於冰水進水溫度，不是就要加大風量。</p>
${HV.fig.flow([
  {t:'確認顯熱 Qs', sub:'含 FFU 與機台散熱'},
  {t:'算空氣溫降', sub:'ΔT_air ≈ Qs / (0.000335×CMH)'},
  {t:'檢核出風溫', sub:'必須 > 冰水供水溫度'},
  {t:'算水側流量', sub:'V_w = Qs / (1.163 × ΔT_w)'},
  {t:'核對露點餘裕', sub:'供水 > 最高露點 + 2 K', hold:true}
],{label:'DCC 選型五步計算與檢核流程'})}
<details class="more"><summary>展開：選型公式與 300 kW 顯熱算例</summary>
<p>在標準空氣近似（ρ ≈ 1.2 kg/m³、cp ≈ 1.006 kJ/kg·K）下，顯熱與水側熱量公式如下（精確計算需計入比容 v 與濕空氣比熱）：</p>
<dl class="spec">
<dt>空氣側溫降</dt><dd><code>ΔT_air [K] ≈ Qs [kW] / (0.000335 × CMH)</code>（對應 <code>Q [kW] = 1.21 × V [m³/s] × ΔT</code>）</dd>
<dt>水側流量</dt><dd><code>V_w [m³/h] = Qs [kW] / (1.163 × ΔT_w [K])</code></dd>
<dt>面風速</dt><dd><code>v_face [m/s] = (CMH / 3600) / A_face [m²]</code>，DCC 常用 1.5–2.2 m/s <span class="tag">經驗值</span> 以壓低空氣側壓損</dd>
</dl>
<p><b>算例</b>：單區顯熱負荷 <code>Qs = 300 kW</code>，循環風量 <code>130,000 CMH</code>（22 °C / 45% RH，比容 0.846 m³/kg），質量流量 130,000 / 3,600 / 0.846 ≈ 42.7 kg/s，空氣側溫降 <code>300 / (42.7 × 1.02) ≈ 6.9 K</code>（進風 22 °C → 出風約 15.1 °C）。若採 12 / 17 °C 冰水（ΔTw = 5 K），供水低於出風約 3 K、仍高於進風露點約 9.5 °C（餘裕 <code>12 − 9.5 = 2.5 K</code>），所需冰水流量 <code>300 / (1.163 × 5) ≈ 51.6 m³/h</code>（約 860 LPM）。檢核：出風溫度一定要高於冰水供水溫度，否則算例不成立。</p>
</details>
</section>

<section><h3>從循環風量推 DCC 冷量：熱從哪來、空氣線圖怎麼走</h3>
<p class="gist">室內所有顯熱都進了循環風；DCC 要拿掉的 = 總顯熱 − MAU 帶走的顯熱。在空氣線圖上 DCC 是一條「往左的水平線」：只降溫、含濕量不變。</p>
${HV.fig.flow([
  {t:'加總顯熱', sub:'機台、FFU、照明、人員'},
  {t:'扣 MAU 顯熱', sub:'MAU 外氣帶走的熱'},
  {t:'得 DCC 冷量', sub:'總熱 − MAU 熱'},
  {t:'算溫降', sub:'ΔT = Q ÷ (1.21 × V)'},
  {t:'核對露點', sub:'冰水 > 露點 + 2 K', hold:true}
],{label:'DCC 冷量推算流程'})}
<p><b>圖 1：空氣走一圈，溫度怎麼變</b>（500 m² 算例，數字見下方展開）</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 300" style="width:100%;min-width:500px;height:auto" role="img" aria-label="無塵室循環空氣一圈的溫度：FFU 出風 22.0、室內吸熱到回風 24.4、DCC 冷卻到 21.76、混入 MAU 外氣到 21.62、FFU 馬達加熱回到 22.0 °C">
${(()=>{const Y=t=>232-(t-20)*42;
const P=[[70,22.0],[190,24.4],[330,21.76],[420,21.62],[530,22.0]];
let s='<path d="M50 20V232H580" fill="none" stroke="var(--ink)" stroke-width="1.2"/>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="end">'+[20,21,22,23,24,25].map(t=>'<text x="44" y="'+(Y(t)+4)+'">'+t+(t===25?' °C':'')+'</text>').join('')+'</g>';
s+='<path d="M50 '+Y(22)+'H580" stroke="var(--line)" stroke-dasharray="3 4"/>';
const seg=(i,c)=>'<path d="M'+P[i][0]+' '+Y(P[i][1])+'L'+P[i+1][0]+' '+Y(P[i+1][1])+'" stroke="'+c+'" stroke-width="3.2"/>';
s+=seg(0,'var(--hot)')+seg(1,'var(--cold)')+seg(2,'var(--v)')+seg(3,'var(--warn)');
s+=P.map(([x,t])=>'<circle cx="'+x+'" cy="'+Y(t)+'" r="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>').join('');
s+='<text x="70" y="'+(Y(22)+22)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">S 22.0</text>';
s+='<text x="190" y="'+(Y(24.4)-10)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">R 回風 24.4</text>';
s+='<text x="330" y="'+(Y(21.76)+22)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">D 21.76</text>';
s+='<text x="420" y="'+(Y(21.62)+22)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">M 21.62</text>';
s+='<text x="530" y="'+(Y(22)+22)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">S 22.0</text>';
s+='<text x="140" y="'+Y(22.7)+'" font-size="11.5" font-weight="700" fill="var(--hot)">室內 +2.4 K</text><text x="140" y="'+(Y(22.7)+14)+'" font-size="10.5" fill="var(--mute)">吸收 158.3 kW</text>';
s+='<text x="268" y="'+Y(23.6)+'" font-size="11.5" font-weight="700" fill="var(--cold)">DCC −2.64 K</text><text x="268" y="'+(Y(23.6)+14)+'" font-size="10.5" fill="var(--mute)">拿掉 161 kW</text>';
s+='<text x="375" y="'+(Y(21.62)+44)+'" font-size="11.5" font-weight="700" fill="var(--v)" text-anchor="middle">混入 MAU −0.14 K</text><text x="375" y="'+(Y(21.62)+58)+'" font-size="10.5" fill="var(--mute)" text-anchor="middle">20 °C 外氣 4.17 m³/s</text>';
s+='<text x="475" y="'+(Y(22)-28)+'" font-size="11.5" font-weight="700" fill="var(--warn)" text-anchor="middle">FFU 馬達 +0.38 K</text><text x="475" y="'+(Y(22)-14)+'" font-size="10.5" fill="var(--mute)" text-anchor="middle">24.8 kW</text>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="middle"><text x="130" y="252">無塵室</text><text x="260" y="252">回風夾道 DCC</text><text x="375" y="252">混合</text><text x="475" y="252">FFU</text></g>';
s+='<g stroke="var(--line)"><path d="M190 236V244M330 236V244M420 236V244"/></g>';
s+='<text x="50" y="282" font-size="11" fill="var(--ink)">一圈回到原點：DCC 拿掉的 161 kW ＝ 室內 158.3 ＋ FFU 24.8 − MAU 外氣帶走 22.2</text>';
return s})()}
</svg></div></div>
<p><b>圖 2：為什麼在空氣線圖上是「水平線」</b>（只畫出關鍵的幾條線）</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 270" style="width:100%;min-width:500px;height:auto" role="img" aria-label="空氣線圖：冰水 13 °C 高於露點 10.5 °C，DCC 過程是 W 不變的水平線；若用 7 °C 冰水會往左下除濕">
${(()=>{const X=t=>60+(t-8)*27,Y=w=>220-(w-6.5)*60,ws=t=>{const p=0.61094*Math.exp(17.625*t/(t+243.04));return 622*p/(101.325-p)};
let sat='';for(let t=8;t<=16;t+=0.25){const w=ws(t);if(w>9.6)break;sat+=(sat?'L':'M')+X(t).toFixed(1)+' '+Y(w).toFixed(1)}
let s='<defs><marker id="dcc-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker></defs>';
s+='<path d="M60 20V220H546" fill="none" stroke="var(--ink)" stroke-width="1.2"/>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="middle">'+[8,12,16,20,24].map(t=>'<text x="'+X(t)+'" y="236">'+t+'</text>').join('')+'<text x="546" y="236">26 °C</text></g>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="end">'+[7,8,9].map(w=>'<text x="54" y="'+(Y(w)+4)+'">'+w+'</text>').join('')+'</g>';
s+='<text x="64" y="14" font-size="11" fill="var(--mute)">含濕量 W (g/kg)</text>';
s+='<path d="'+sat+'" fill="none" stroke="var(--cold)" stroke-width="2.2"/><text x="'+X(8.3)+'" y="'+Y(9.2)+'" font-size="10.5" fill="var(--cold)">飽和線（會結露）</text>';
s+='<path d="M'+X(10.5)+' '+Y(7.9)+'H'+X(24.4)+'" stroke="var(--line)" stroke-dasharray="4 4"/>';
s+='<circle cx="'+X(10.5)+'" cy="'+Y(7.9)+'" r="4.5" fill="var(--cold)"/><text x="'+(X(10.5)+8)+'" y="'+(Y(7.9)+18)+'" font-size="11" fill="var(--cold)">露點 10.5 °C</text>';
s+='<path d="M'+X(13)+' 30V220" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="'+(X(13)+6)+'" y="44" font-size="11" fill="var(--ok)">冰水 13 °C</text><text x="'+(X(13)+6)+'" y="58" font-size="10.5" fill="var(--ok)">比露點高 2.5 K → 盤管表面不結露</text>';
s+='<path d="M'+X(24.4)+' '+Y(7.9)+'L'+X(15.5)+' '+Y(7.15)+'" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="5 4" color="var(--mute)" marker-end="url(#dcc-ar)"/>';
s+='<text x="'+X(15.8)+'" y="'+(Y(7.15)+20)+'" font-size="10.5" fill="var(--mute)">對照：7 °C 冰水會往左下（除濕、滴水），那就不是 DCC</text>';
s+='<path d="M'+X(24.4)+' '+Y(7.9)+'H'+(X(21.76)+8)+'" stroke="var(--cold)" stroke-width="3" color="var(--cold)" marker-end="url(#dcc-ar)"/>';
s+='<circle cx="'+X(24.4)+'" cy="'+Y(7.9)+'" r="5" fill="var(--hot)"/><text x="'+X(24.4)+'" y="'+(Y(7.9)-10)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">R 24.4</text>';
s+='<circle cx="'+X(21.76)+'" cy="'+Y(7.9)+'" r="5" fill="var(--cold)"/><text x="'+X(21.76)+'" y="'+(Y(7.9)-10)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">D 21.76</text>';
s+='<text x="'+X(23.1)+'" y="'+(Y(7.9)-30)+'" font-size="11.5" font-weight="700" fill="var(--cold)" text-anchor="middle">DCC：只降溫，W 不變</text>';
s+='<text x="60" y="258" font-size="11" fill="var(--ink)">室內加熱（D → R 方向）也在同一條水平線上；含濕量 W 只由 MAU 的露點決定。</text>';
return s})()}
</svg></div></div>
<div class="call memo"><b>口訣：左平線、右平線，濕度交給 MAU</b>DCC 往左水平降溫、室內發熱往右水平升溫，兩條線都在同一個含濕量上；含濕量（露點）只由 MAU 決定。</div>
<details class="more"><summary>展開：500 m² ISO 6 無塵室完整算例（循環風量 → DCC 冷量 → 溫降 → 冰水量）</summary>
<p><b>已知條件</b>（示意算例，數值為教學假設）：</p>
<ul>
<li>面積 500 m²、淨高 3 m；FFU 105 台、總循環風量 <code>V_FFU = 54.6 m³/s</code>（約 196,600 CMH，算法見 <a href="#ffu/design">FFU 章</a>）。</li>
<li>室內顯熱：機台 150 kW、照明 7.5 kW（15 W/m² <span class="tag">假設</span>）、人員 10 人 × 80 W = 0.8 kW <span class="tag">ASHRAE Fundamentals 人體散熱表，輕度工作</span> → 合計 <b>158.3 kW</b>。</li>
<li>FFU 馬達：105 台 × 236 W ≈ <b>24.8 kW</b>（電功率幾乎 100% 變成空氣顯熱）。</li>
<li>MAU：<code>V_MAU = 4.17 m³/s</code>（15,000 CMH），送風 20 °C，含濕量已處理到室內設計點（23 °C / 45% RH，W ≈ 7.9 g/kg，露點約 10.5 °C）。</li>
<li>FFU 出風（送入室內）S = 22.0 °C；空氣顯熱係數 <code>1.21 kW/(m³/s·K)</code>。</li>
</ul>
<p><b>步驟 1：室內升溫</b>　<code>ΔT_室 = 158.3 / (1.21 × 54.6) = 2.40 K</code> → 回風 R = 22.0 + 2.4 = <b>24.4 °C</b>。</p>
<p><b>步驟 2：FFU 馬達升溫</b>　<code>ΔT_FFU = 24.8 / (1.21 × 54.6) = 0.38 K</code> → 進 FFU 前的混合點 M = 22.0 − 0.38 = <b>21.62 °C</b>。</p>
<p><b>步驟 3：通過 DCC 的風量</b>　MAU 打進來多少，就有多少從排氣與門縫離開，所以回到 DCC 的只有 <code>V_DCC = 54.6 − 4.17 = 50.4 m³/s</code>。</p>
<p><b>步驟 4：DCC 出風溫度</b>（混合能量平衡）　<code>50.4 × T_D + 4.17 × 20 = 54.6 × 21.62</code> → T_D = <b>21.76 °C</b>。</p>
<p><b>步驟 5：DCC 冷卻多少</b>　<code>ΔT_DCC = 24.40 − 21.76 = 2.64 K</code>；<code>Q_DCC = 1.21 × 50.4 × 2.64 ≈ 161 kW</code>。</p>
<p><b>交叉檢核（總能量平衡）</b>：總顯熱 158.3 + 24.8 = 183.1 kW；MAU 帶走 <code>1.21 × 4.17 × (24.4 − 20) = 22.2 kW</code>；183.1 − 22.2 = <b>160.9 kW</b> ≈ 步驟 5 ✓。所以快速公式是 <code>Q_DCC = Σ室內顯熱 + FFU 馬達 − 1.21 × V_MAU × (T_回風 − T_MAU)</code>。</p>
<p><b>步驟 6：冰水量與露點</b>　冰水 13 / 18 °C：<code>V_w = 161 / (1.163 × 5) ≈ 27.7 m³/h</code>；冰水 13 °C 高於室內露點 10.5 °C 約 2.5 K，盤管表面不結露，空氣線圖上維持水平線。若改用 7 °C 冰水，盤管表面低於露點，過程線會往左下偏（開始除濕、滴水），就不是 DCC 了。</p>
<p><b>為什麼 DCC 溫降只有 2–3 K？</b>因為循環風量是為了潔淨度定的（本例 131 ACH），遠大於帶走熱量所需；同樣的熱量除以很大的風量，溫差自然小。這也是 DCC 盤管面積大、面風速低（1.5–2.2 m/s）、排數少的原因。</p>
</details>
<div class="recall"><p>無塵室循環空氣通過 DCC，在空氣線圖上是什麼樣的線？為什麼？</p><div>往左的水平線：冰水溫度高於露點，盤管只降溫不除濕，含濕量不變；濕度由 MAU 控制。</div></div>
<div class="recall"><p>DCC 冷量的快速算法？</p><div>Q_DCC = 室內顯熱（機台＋照明＋人員）＋ FFU 馬達電功率 − 1.21 × V_MAU × (T_回風 − T_MAU)。</div></div>
</section>

<section><h3>中溫冰水冷源架構比較</h3>
<p class="gist">最好用獨立的高溫冰水機供 DCC，蒸發溫度高、COP 好；用三通混水的做法，一旦故障就會把低溫水灌進盤管。</p>
${HV.fig.tree({
  q:'是否有獨立中溫冰水系統空間？',
  yes:{t:'獨立高溫冰水機 (13–15 °C)', sub:'COP 佳 · 可搭自然冷卻'},
  no:{q:'可設板式熱交換器 (PHE) 隔離？', yes:{t:'7 °C 主冰水 + PHE', sub:'水溫壓隔離 · 無 COP 紅利'}, no:{t:'7 °C + 三通混水 (高風險)', sub:'閥故障易致全區結露'}}
},{label:'DCC 中溫冰水冷源架構決策樹'})}
<details class="more"><summary>展開：三種中溫冰水冷源架構優缺點比較表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>架構方案</th><th>原理</th><th>優點</th><th>缺點與注意</th></tr></thead>
<tbody>
<tr><td><b>獨立高溫冰水機</b></td><td>專用冰水機直接產出 13–15 °C 冰水給 DCC</td><td>蒸發溫度高、COP 大幅優於 7 °C 機組；可搭配水側自然冷卻</td><td>機房需兩套冰水系統與備援，初設管路較複雜</td></tr>
<tr><td><b>7 °C 主冰水 ＋ 板式熱交換器（PHE）</b></td><td>一次側 7 °C 透過 PHE 換熱產出 14 °C 二次側</td><td>系統水壓與水溫完全隔離，一次側無須變動</td><td>主機仍跑低蒸發溫度沒賺到 COP 紅利；PHE 佔空間且有壓損</td></tr>
<tr><td><b>7 °C 主冰水 ＋ 三通混水旁通</b></td><td>用回水與 7 °C 供水混合成 14 °C 送入 DCC</td><td>設備最少、初設成本最低</td><td><b>高風險</b>：混水泵或控制閥故障時 7 °C 水直接灌入 DCC 導致全區結露</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>盤管構造與材質選擇</h3>
<p class="gist">盤管用 2–4 排、鰭片疏一點（8–12 FPI）、逆流接管，再配不鏽鋼滴水盤，兼顧低壓損和防漏。</p>
<details class="more"><summary>展開：排數、塗層、逆流接管與滴水盤配置要點</summary>
<ul>
<li><b>排數與鰭片間距（FPI）</b>：因進水溫與進風溫差較小（約 7–10 K），且要求極低空氣壓損，常見 2–4 排、較疏的鰭片間距（約 8–12 FPI <span class="tag">依型錄</span>），並加大迎風面積。</li>
<li><b>抗蝕與無塵室要求</b>：銅管鋁鰭片最常見；若有酸鹼微污染環境或需頻繁清潔，可選用親水/抗蝕塗層鰭片（需確認無矽/無釋氣要求）。</li>
<li><b>逆流接管（Counter-flow）</b>：空氣與冰水務必採逆流配置，否則對數平均溫差（LMTD）大幅下降、換熱能力不足。</li>
<li><b>滴水盤設計</b>：雖為乾盤管，多數案場仍在盤管下方設不鏽鋼乾式滴水盤與漏水偵測，且預留未來清潔或檢修空間。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">最常見的五個設計錯誤：直接接低溫冰水、面風速太高、氣流分布不均，以及定流量造成水溫差太小。</p>
<div class="trap">
  <div><b>錯誤</b>直接接入 7 °C 冰水且無混水或露點保護連鎖。</div>
  <div><b>後果</b>盤管表面結露滴水、滋生微生物，無塵室濕度失控。</div>
  <div><b>正確</b>採用 13–15 °C 中溫冰水，並設露點連鎖警報與 ≥ 2 K 餘裕。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>將 DCC 當作傳統盤管留 5–7 m/s 高面風速。</div>
  <div><b>後果</b>空氣側壓損高達百帕以上，FFU 功耗暴增且風量不足。</div>
  <div><b>正確</b>壓低面風速至 1.5–2.2 m/s，放大回風豎井盤管斷面。</div>
</div>
<details class="more"><summary>展開：完整四項常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>直接接入 7 °C 冰水且無混水或保護</td><td>盤管表面結露滴水、滋生微生物、室內濕度失控</td><td>採用 13–15 °C 中溫冰水，並設露點連鎖警報與最小餘裕 ≥ 2 K</td></tr>
<tr><td>將 DCC 當作傳統盤管留 5–7 m/s 高面風速</td><td>空氣側壓損高達百帕以上，FFU 功耗暴增且可能達不到設計風量</td><td>壓低面風速（1.5–2.2 m/s），放大回風豎井盤管安裝斷面</td></tr>
<tr><td>未計入回風豎井氣流分佈均勻度</td><td>盤管局部高速衝擊、局部死區，整體換熱效能低於選型值</td><td>於盤管前預留整流均流空間或導流板，避免緊貼彎頭安裝</td></tr>
<tr><td>二通控制閥無壓差平衡或系統定流量</td><td>低負載時水側壓差過高產生噪音，或冰水機出現低 ΔT 症候群</td><td>搭配壓力無關型控制閥（PICV）或變頻水泵定壓差控制</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 DCC 冰水進水溫度不能低於無塵室最高允許露點？</p><div>DCC 是純顯熱乾盤管，若冰水進水低於室內露點，盤管表面會結露除濕，造成滴水、微生物滋生與室內濕度失控，通常須保留 ≥ 2–3 K 餘裕。</div></div>
<div class="recall"><p>中溫冰水冷源為何建議優先採用獨立高溫冰水機，而非 7 °C 冰水三通混水？</p><div>獨立高溫冰水機蒸發溫度高、COP 大幅提升且可搭自然冷卻；三通混水一旦控制閥或混水泵故障，7 °C 冰水會直接灌入 DCC 導致全區結露。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>DCC 只移除無塵室顯熱，潛熱與濕度控制完全由 MAU 負責。</li>
<li>中溫冰水進水（常見 13–15 °C）須高於室內最高允許露點至少 2–3 K。</li>
<li>面風速應壓低至 1.5–2.2 m/s、採 2–4 排疏片距以降低 FFU 壓損耗電。</li>
<li>顯熱負荷若已含保守係數，不可在負載、設備、水溫三層重複疊加裕度。</li>
<li>務必採逆流接管，並於回風豎井預留氣流均流空間與乾式滴水盤偵測。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook（Air-Cooling Coils、Clean Spaces）；ISO 14644-4。露點餘裕、面風速與壓損為經驗值，依案場 BOD。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>選型報告的潛熱要是 0</b>選型報告上的潛熱冷量和除濕量必須是 0，才代表盤管是在乾的狀態下運轉。</div>
  <div><b>盤管壓損要回報給 FFU</b>設計風量下的空氣側壓損不能超過規格上限，而且要把這個數字回饋給 FFU 檢查靜壓夠不夠。</div>
  <div><b>閥門要關得緊</b>二通閥要核對最大關斷壓差和洩漏等級。閥門關不緊，冷水一直流進盤管，就會在不該冷的時候結露。</div>
</div>

<div class="nums">
  <div class="num"><b>0 kW</b><span>潛熱與冷凝水量</span><small>選型報告須確認純顯熱乾工況（依案場）</small></div>
  <div class="num"><b>0.8–2.5 m/s</b><span>管內流速合理範圍</span><small>避免低載層流或高載沖蝕（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">送審文件要有選型報告、接管圖、材質、控制閥特性、防結露控制邏輯和耐震計算。</p>
<ul class="chk">
<li>盤管選型軟體輸出報告（須以案場實際標高、乾濕球溫度、設計風量與水溫計算）</li>
<li>設備尺寸圖、接管詳圖（標示進出水方向、逆流配置、排氣/洩水口位置與重量）</li>
<li>材質證明（銅管壁厚、鋁鰭片厚度與塗層規格、框架材質為鍍鋅鋼板或不鏽鋼）</li>
<li>控制閥與儀表選型資料（二通比例閥或 PICV 流量特性、Cv 值、最大關斷壓差、洩漏等級）</li>
<li>防結露控制邏輯說明書與點表（露點計算來源、低水溫警報、連鎖關閥動作）</li>
<li>耐震與吊掛計算書（尤其安裝於天花板回風夾道或高處回風豎井之大型盤管組）</li>
<li>出廠耐壓試驗程序與保固條款</li>
</ul>
<details class="more"><summary>展開：送審文件核對細項與退件準則</summary>
<dl class="spec">
<dt>選型軟體條件</dt><dd>核對輸入海拔、進風乾濕球、風量、水溫、乙二醇濃度（如有）與結垢係數是否與規格書完全一致，不得以預設 0 結垢或低風量美化數據。</dd>
<dt>外型與接管詳圖</dt><dd>核對進出水口徑與方向、逆流配置、高點排氣與低點洩水口位置、操作重量及吊點配置，確認不與現場風道或結構衝突。</dd>
<dt>材質與無塵室規範</dt><dd>核對銅管壁厚、鋁鰭片厚度、親水或抗蝕塗層規格與框架材質（鍍鋅或不鏽鋼），並依業主規範確認塗層與密封材無逸氣、不含矽。</dd>
<dt>閥件與控制邏輯</dt><dd>確認 PICV 或二通比例閥之 Cv 值、閥權度、最大關斷壓差（Close-off ΔP）及洩漏等級，並附露點警報、低水溫警報與連鎖關閥點表。</dd>
<dt>耐震與出廠試驗</dt><dd>吊掛於天花板夾道或回風豎井之盤管須附結構錨栓與斜撐耐震計算書，並檢附出廠耐壓檢漏程序與保固條款。</dd>
</dl>
</details>
</section>

<section><h3>選型計算書逐項核對</h3>
<p class="gist">照順序核對：潛熱是不是 0、露點餘裕夠不夠、空氣壓損有沒有回饋 FFU、管內流速和水側耐壓。</p>
${HV.fig.flow([
  {t:'潛熱為 0', sub:'確認純顯熱乾工況'},
  {t:'露點餘裕 ≥ 2K', sub:'進水 > 最高設計露點'},
  {t:'空氣側壓損', sub:'回饋 FFU 靜壓檢核'},
  {t:'管內流速', sub:'0.8–2.5 m/s 無層流'},
  {t:'耐壓等級', sub:'≥ 靜壓 + 關斷揚程', hold:true}
],{label:'DCC 選型計算書五步核對流程'})}
<ul class="chk">
<li>選型報告之「潛熱冷量（Latent Capacity）」與「除濕量 / 冷凝水量」必須為 <b>0</b>（確認全顯熱乾工況）</li>
<li>冰水進水溫度高於無塵室最高設計露點且保留契約規定之安全餘裕（常見 ≥ 2 K）</li>
<li>設計風量下之空氣側壓損（Dry Coil Pressure Drop）≤ 規格上限，並回饋給 <a href="#ffu">FFU</a> 靜壓檢核</li>
<li>水側壓降 ≤ 規格上限，管內流速在合理範圍（常見 0.8–2.5 m/s <span class="tag">經驗值</span>，避免層流換熱差或沖蝕）</li>
<li>水側設計耐壓等級（如 PN16 / 10 bar）大於系統靜壓＋泵浦關斷揚程</li>
<li>盤管面風速符合低壓損設計要求，無過高導致結構振動或壓損超標</li>
</ul>
<details class="more"><summary>展開：選型軟體常見美化手法與審查注意</summary>
<div class="call tip"><b>審查重點：選型軟體條件</b>常見廠商把「結垢係數（Fouling factor）」設為 0 或用較低空氣側風量跑出漂亮壓損；審查時必須核對風量、水溫、乙二醇濃度（如有）與結垢係數是否與規格一致。</div>
<dl class="spec">
<dt>熱平衡驗算</dt><dd>利用報告中之顯熱冷量 <code>Qs</code> 與進出水溫差，反算水流量 <code>V = Qs / (1.163 × ΔTw)</code> 確認與報告一致，同時確認空氣側溫降與出風溫度高於進水溫度。</dd>
<dt>水側壓降與耐壓</dt><dd>水側壓降須回饋冰水泵揚程計算，設計耐壓（如 PN16 / 10 bar）須大於系統靜壓加上水泵關斷揚程。</dd>
<dt>管內流速與層流</dt><dd>確認設計水量下管內流速落於 0.8–2.5 m/s 合理區間，避免低載進入層流導致換熱效率驟降。</dd>
</dl>
</details>
</section>

<section><h3>界面與防結露控制審查</h3>
<p class="gist">確認逆流接管的方向不會擋住檢修面、控制閥關得緊，以及回風夾道的氣流分布均勻、有留維修通道。</p>
<ul class="chk">
<li>逆流接管方向標示清楚，且配管不擋住抽管或鰭片清潔面</li>
<li>控制閥型式與全關洩漏率（Shut-off leakage class）符合要求，避免停機時低溫水內漏結露</li>
<li>若設計含滴水盤與漏水偵測，圖面須標示排水管路徑（或無排水僅作乾式集水接漏水警報）</li>
<li>回風夾道內盤管安裝位置保留足夠均流距離與人員維修通道</li>
</ul>
<details class="more"><summary>展開：控制閥內漏風險、均流距離與乾式集水設計要點</summary>
<dl class="spec">
<dt>停機防內漏</dt><dd>當無塵室局部降載或 MAU 停機時，若 DCC 控制閥洩漏率過高，低溫水持續滲入盤管將使管壁溫度降至露點以下而結露，須要求提供關斷壓差與洩漏等級證明。</dd>
<dt>乾式滴水盤介面</dt><dd>多數無塵室不希望回風夾道有積水排水管，故常採無排水口之乾式集水盤搭配漏水感測線（Leak detection cable），一旦有水氣凝結即刻警報。</dd>
<dt>均流與維修通道</dt><dd>核對回風豎井或夾道平面圖，確認盤管前後保留足夠均流距離與人員清潔檢修通道，配管與閥組不得遮擋鰭片正面。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與業主審查意見範例</h3>
<p class="gist">審查意見要直接指出問題：潛熱不是 0、壓損超標、缺閥件，或沒有標出逆流方向。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['選型表出現潛熱冷量或冷凝水','乾式壓損超標未回饋 FFU 靜壓','缺控制閥最大關斷壓差與洩漏等級','製造圖未標示空氣與冰水逆流方向']},
  {ok:true, title:'業主端審查意見重點', lines:['要求依設計進水溫度重選並確認無除濕','要求調整迎風面積或排數以符合壓損上限','要求補充關斷壓差、洩漏等級與防滲漏機制','要求製造圖明確標註逆流方向避免接反']},
  {label:'DCC 送審常見缺漏與業主意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>只核對總冷量達標，未注意選型表上出現微幅潛熱冷量。</div>
  <div><b>後果</b>表示盤管表面溫度低於露點，現場運轉必將結露除濕。</div>
  <div><b>正確</b>要求潛熱與冷凝水量必為 0，並重算進水溫度餘裕。</div>
</div>
<details class="more"><summary>展開：四大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>選型報告出現潛熱冷量或冷凝水</td><td>送審選型表顯示潛熱能力 xx kW，與本案 DCC 純顯熱乾盤管設計不符，請依設計進水溫度重新選型並確認無除濕發生。</td></tr>
<tr><td>空氣側壓損超過規格</td><td>本盤管於設計風量下乾式壓損 xx Pa 高於規格上限 yy Pa，將增加 FFU 耗電，請調整盤管迎風面積或排數後重送。</td></tr>
<tr><td>未附控制閥關斷壓差與洩漏等級</td><td>請補充二通控制閥之最大關斷壓差及洩漏等級資料，並說明系統關閥時防止冷水滲漏結露之機制。</td></tr>
<tr><td>盤管無標示逆流方向</td><td>請於施工製造圖明確標註空氣流向與冰水進出水口之逆流關係，避免現場接反影響換熱效能。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查 DCC 盤管選型報告時，潛熱冷量與除濕量應為何值？</p><div>必須為 0，以確認全顯熱乾工況；若出現潛熱冷量代表盤管表面溫度低於進風露點，會發生結露除濕。</div></div>

<div class="recall"><p>為什麼 DCC 的控制閥除了 Cv 值外，還必須審查「洩漏等級（Leakage Class）」？</p><div>若全關洩漏率過高，系統關閥停機或除濕異常時，冷水仍會內漏進入盤管導致結露滴水。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>選型報告的潛熱冷量與冷凝水量必須為 0，進水須保留 ≥ 2 K 露點餘裕。</li>
<li>設計風量下空氣側壓損 ≤ 規格上限，回饋 FFU 靜壓檢核。</li>
<li>水側流速 0.8–2.5 m/s，耐壓須大於靜壓＋關斷揚程。</li>
<li>二通閥審查最大關斷壓差與洩漏等級，防停機內漏結露。</li>
<li>製造圖標示逆流接管方向，配管不得擋住鰭片清潔面。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—HVAC Systems and Equipment；AHRI 410；業主方無塵室送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>外框縫隙一定要封</b>盤管和牆或風道之間的縫隙沒封盲板，熱的回風會從旁邊繞過去，室溫就降不下來。</div>
  <div><b>沖洗水不能走盤管</b>DCC 的細銅管很容易被焊渣堵死。幹管沖洗時要關閥，讓水走臨時旁通管。</div>
  <div><b>中溫管也要保溫</b>管道間如果沒有除濕，露點可能比 14 °C 還高，所以中溫冰水管和閥件一樣要做完整的防潮保溫。</div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">施工順序：到場先查保壓、框架密封就位、逆流配管、旁通沖洗，最後做防潮保溫。</p>
${HV.fig.flow([
  {t:'進場保壓查驗', sub:'規格·鰭片·氮氣壓'},
  {t:'構台密封就位', sub:'承重架·四周封盲板'},
  {t:'逆流配管閥件', sub:'獨立支撐·過濾儀表'},
  {t:'試壓旁通沖洗', sub:'隔離盤管·清網確認', hold:true},
  {t:'保溫漏水偵測', sub:'防潮層·乾式滴水盤'}
],{label:'DCC 施工安裝五階段流程'})}
<details class="more"><summary>展開：五階段詳細施工步驟說明</summary>
<ol class="flow">
<li><b>進場檢查與保壓確認</b>核對盤管尺寸、排數、接管方向與出廠氮氣保壓壓力，檢查鰭片有無倒伏</li>
<li><b>構台與吊掛就位</b>於回風豎井或夾道安裝承重架與防震固定，確保四周氣密封閉不旁通</li>
<li><b>配管與閥件安裝</b>依逆流方向配管，設獨立管架支撐，安裝 Y 型過濾器、控制閥與溫度/壓力錶</li>
<li><b>管路試壓與旁通沖洗</b>隔離 DCC 盤管進行主幹管試壓與沖洗，清網後才開啟盤管閥件</li>
<li><b>保溫與漏水偵測</b>冰水管路、閥件與集水箱（Header）完整保溫防結露；裝設乾式滴水盤與漏水感測線</li>
</ol>
</details>
</section>

<section><h3>進場檢查與安裝要點</h3>
<p class="gist">搬運時不能用繩子勒住鰭片；就位時一定要把外框旁邊的縫隙封好，並確認接管是下進上出的逆流方向。</p>
${HV.fig.compare(
  {ok:true, title:'正確：氣密密封 + 下進上出逆流', lines:['外框與牆體間以盲板＋閉孔發泡條嚴密密封','冰水依逆風向「下進上出」接管','水流由下往上自然趕出管內空氣']},
  {ok:false, title:'錯誤：未封旁通或接成順流', lines:['熱回風從框邊縫隙直接繞過盤管','順流配置使對數平均溫差大幅下降','高點未排氣形成氣囊導致冷量不足']},
  {label:'DCC 安裝氣密與接管方向對照'}
)}
<details class="more"><summary>展開：鰭片保護、旁通氣密與逆流接管細節</summary>
<ul>
<li><b>鰭片保護</b>：搬運吊裝不可用繩索直接勒壓鰭片或集水箱銅管；進場若有輕微倒伏須以專用鰭片梳整平。</li>
<li><b>旁通氣密</b>：DCC 安裝於回風豎井或 Plenum 斷面時，盤管外框與建築牆體/風道之間的縫隙必須以盲板與閉孔發泡條嚴密密封，否則未降溫的熱回風會直接旁通，大幅降低冷卻能力。</li>
<li><b>逆流接管確認</b>：核對風向箭頭與冰水「下進上出（或逆風向進水）」標示，下進上出同時有助於管內空氣自動向上排出。</li>
</ul>
<dl class="spec">
<dt>到場保壓查驗</dt><dd>盤管進場時須檢查出廠氮氣保壓壓力並拍照記錄，若壓力歸零應要求原廠檢漏確認後始可安裝。</dd>
<dt>盲板密封施工</dt><dd>盲板與建築牆體接縫須配合無塵室規範選用低逸氣、不含矽之密封材與閉孔發泡條，避免污染潔淨區空氣。</dd>
</dl>
</details>
</section>

<section><h3>配管、試壓沖洗與保溫</h3>
<p class="gist">管子的重量要由獨立支架承受，不能吊在盤管上；幹管沖洗走旁通，試壓、清濾網簽認後才做保溫。</p>
<div class="call memo"><b>為何中溫冰水管仍要保溫？</b>試車初期或鄰近外氣之管道間露點常高於 13–15 °C，若省略保溫與防潮層，管壁與閥體照樣會結露滴水。</div>
<details class="more"><summary>展開：獨立支撐、旁通沖洗、保溫與 Hold Point 規定</summary>
<ul>
<li><b>獨立支撐與可拆性</b>：所有進出水管重由獨立吊架承擔，法蘭或活接（Union）處保留足夠拆卸空間；高點設自動排氣閥、低點設洩水閥。</li>
<li><b>沖洗旁通</b>：DCC 銅管管徑細且分支多，極易被焊渣堵塞。主幹管沖洗時務必關閉盤管進出口閥並接臨時旁通管。</li>
<li><b>保溫不可馬虎</b>：雖然 DCC 冰水（13–15 °C）高於無塵室露點，但回風夾道或外部管道間之環境露點若偏高（尤其試車初期尚未除濕或管道間鄰近外氣），管壁與閥件仍會結露，因此<b>所有中溫冰水管與閥組仍須依規範施作完整保溫與防潮層</b>。</li>
</ul>
<div class="call hold"><b>保溫前 Hold Point</b>管路試壓（不可超過盤管設計耐壓）與旁通沖洗合格、Y 型過濾器清理完成並簽認後，始可進行管路與集水箱保溫包覆。</div>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">現場最常出錯的是：沒封盲板、沖洗水直接過盤管、漏裝排氣閥，以及閥件沒保溫。</p>
<div class="trap">
  <div><b>錯誤</b>盤管未隔離即直接參與主幹管沖洗。</div>
  <div><b>後果</b>焊渣與雜質堵塞細銅管，局部流量歸零且無法修復。</div>
  <div><b>正確</b>關閉盤管進出口閥並設臨時旁通，清網後才開啟盤管閥。</div>
</div>

<div class="trap">
  <div><b>錯誤</b>認為 13–15 °C 中溫冰水不會結露而省略閥件保溫。</div>
  <div><b>後果</b>管道間濕度高時閥體與法蘭滴水，弄濕天花板與設備。</div>
  <div><b>正確</b>所有中溫冰水管路、集水箱與閥組皆施作完整防潮保溫。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>盤管與風道牆體間未封盲板</td><td>大量熱回風旁通繞過盤管，出風溫度降不下來</td></tr>
<tr><td>進出口水方向接反（變成順流）</td><td>換熱效率下降，無法達到設計冷量</td></tr>
<tr><td>未旁通即參與幹管沖洗</td><td>焊渣與雜質堵塞細銅管，局部流量歸零、無法修復</td></tr>
<tr><td>未設高點排氣閥</td><td>盤管頂部積氣（Air lock），水流只走下半部導致能力不足</td></tr>
<tr><td>認為中溫冰水不會結露而省略閥件保溫</td><td>管道間濕度高時閥體滴水，弄濕天花板與設備</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 DCC 盤管外框與建築牆體或風道之間的縫隙必須加裝盲板密封？</p><div>若不密封，未降溫的熱回風會從縫隙直接旁通繞過盤管，造成整體換熱能力與出風溫度大幅惡化。</div></div>

<div class="recall"><p>DCC 冰水接管為何建議採「下進上出」且與氣流逆流？</p><div>逆流可獲得最大對數平均溫差（LMTD），而下進上出有助於水流自然將管內空氣向上推往高點排氣閥排出，避免頂部積氣。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>盤管外框與回風豎井牆體間必須以盲板與閉孔發泡條嚴密密封，防止熱風旁通。</li>
<li>水側務必依逆流方向「下進上出」接管，高點設排氣閥、管重由獨立支撐承擔。</li>
<li>主幹管試壓與沖洗時 DCC 須關閉隔離並走臨時旁通，避免焊渣堵死細銅管。</li>
<li>即使為中溫冰水，所有管路、集水箱與閥組仍須施作完整保溫與防潮層。</li>
<li>管路試壓、旁通沖洗與清網簽認（Hold Point）完成後才可包覆保溫並裝設漏水偵測。</li>
</ol>
</section>
<p class="src">出處：原廠盤管安裝與維護手冊通則；ASHRAE Handbook—HVAC Systems and Equipment；無塵室機電施工標準實務。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>先讓 MAU 把露點拉下來</b>通冰水之前，室內露點要先被 MAU 降到比進水溫度低 2 K 以上。</div>
  <div><b>閥門全關測內漏</b>給閥 0% 指令後，盤管出水溫度應該慢慢接近室溫；一直偏冷就是閥門內漏。</div>
  <div><b>用水側核對冷量</b>負載穩定時量流量和水溫差，用 1.163 × 流量 × 溫差 算出實際冷量，對照設計值。</div>
</div>

<div class="nums">
  <div class="num"><b>±10 %</b><span>TAB 水量平衡容許差</span><small>各區 DCC 設計流量調整範圍（經驗值）</small></div>
  <div class="num"><b>±0.5–1.0 °C</b><span>區溫控制精度</span><small>穩定負載下無塵室工作區（依案場）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從 L1 出廠檢漏、L3 水力平衡，到 L4 / L5 防結露連鎖和滿載整合測試，一層一層把關。</p>
${HV.fig.timeline([
  {t:'L1', d:'氣密耐壓檢漏'},
  {t:'L2', d:'保壓排數核對'},
  {t:'L3', d:'TAB 平衡與關斷'},
  {t:'L4', d:'PID 與防結露'},
  {t:'L5', d:'MAU/FFU 整合'}
],{label:'DCC 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與權責分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>盤管氣密與耐壓試驗（常見水中浸沒氣壓檢漏或氦氣檢漏）；風道/性能抽測（依合約）</td><td>盤管製造廠</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>外觀、保壓、排數與尺寸核對、材質文件確認</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機與水力平衡</b></td><td>系統充水排氣、TAB 水量平衡調整、控制閥行程與關斷測試</td><td>TAB 廠商 + 控制廠商，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>PID 溫控穩定測試、高露點防結露連鎖保護、漏水偵測警報測試</td><td>控制廠商 + 承包商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>搭配 MAU、FFU 與假負載（或實際製程負載）進行滿載溫濕度穩定性與備援切換測試</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>出廠測試（FAT）與耐壓檢漏</h3>
<p class="gist">出廠要做水中氣壓或氦氣檢漏，確認沒有針孔漏；也要核對實物的排數和鰭片密度跟選型一樣。</p>
<ul class="chk">
<li>每組盤管出廠須通過氣壓或水壓耐壓試驗，無任何針孔洩漏，並附出廠檢驗報告與保壓證明</li>
<li>選型確認資料與實物排數、管徑、鰭片間距（FPI）一致</li>
</ul>
<details class="more"><summary>展開：出廠檢漏方法與到場核對重點</summary>
<dl class="spec">
<dt>耐壓檢漏</dt><dd>多數盤管廠採充乾燥氮氣浸水檢漏或氦氣質譜儀檢漏，確保無任何針孔洩漏，並於出貨前充氮保壓封口。</dd>
<dt>到場比對</dt><dd>核對銘牌型號、盤管排數、管徑、鰭片間距（FPI）及進出水集管方向是否與核可送審圖說完全一致。</dd>
</dl>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">通水之前要完成沖洗和水力平衡、校正感測器，而且 MAU 已經先把露點壓到冰水溫度以下。</p>
<ul class="chk">
<li>冰水幹管已完成沖洗、清網、充水排氣與化學清洗/加藥</li>
<li>TAB 水量平衡初步完成，各組 DCC 設計流量已可建立</li>
<li>溫度感測器（進/出風、進/出水）及無塵室露點感測器已完成兩點或三點校正</li>
<li><b>MAU 已先行運轉除濕</b>，確認無塵室內部露點已降至 DCC 冰水進水溫度以下至少 2 K 以上</li>
</ul>
<details class="more"><summary>展開：通水前防結露 Hold Point 規定與感測器校正</summary>
<div class="call hold"><b>通水前防結露確認</b>嚴禁在無塵室尚未抽濕（室內露點高於進水溫度）時直接開啟低於露點之冰水進入 DCC！開機順序必須是：MAU 先除濕降露點 → 確認 <code>Tw_in &gt; T_dp + 2 K</code> → 再開啟 DCC 冰水閥。</div>
<dl class="spec">
<dt>系統充水與排氣</dt><dd>確認冰水幹管已完成沖洗、清網與化學加藥，各組 DCC 高點排氣閥已排盡空氣且建立穩定水流。</dd>
<dt>感測器校正</dt><dd>進/出風溫度、進/出水溫度與無塵室露點感測器須附兩點或三點校正報告，避免讀值誤差導致防結露誤判。</dd>
</dl>
</details>
</section>

<section><h3>功能測試與防結露連鎖</h3>
<p class="gist">逐項實測：控制閥行程和內漏、PID 能不能穩定、高露點時的保護連鎖、漏水感測，以及水側冷量。</p>
${HV.fig.flow([
  {t:'閥行程與流向', sub:'0/50/100% 核對'},
  {t:'PID 穩態測試', sub:'確認無劇烈震盪'},
  {t:'防結露連鎖', sub:'模擬餘裕 < 2 K 警報'},
  {t:'漏水偵測測試', sub:'滴純水測定位警報'},
  {t:'熱交換驗證', sub:'1.163 × V × ΔTw'}
],{label:'DCC 功能測試五步驟流程'})}
<ul class="chk">
<li>各區水流量調整至設計值允許誤差內（常見 ±10% <span class="tag">經驗值</span>）</li>
<li>閥門全關（0%）後觀察出水溫度應逐漸趨近室溫，確認無嚴重內漏</li>
</ul>
<details class="more"><summary>展開：五項功能測試詳細執行步驟</summary>
<ol class="flow">
<li><b>控制閥行程與流向確認</b>BMS 下達 0% / 50% / 100% 開度指令，現場比對閥桿實際位置並確認進出口水溫變化趨勢正確</li>
<li><b>溫度 PID 穩定度測試</b>於穩定熱負載下觀察區溫控制精度與閥門開度波動（不可出現劇烈震盪 hunting）</li>
<li><b>防結露保護連鎖測試</b>模擬（或調低警報門檻）室內露點升高至接近進水溫度（如餘裕 &lt; 2 K），確認 BMS 觸發預警；若低於設定極限，依控制邏輯執行提高冰水設定或連鎖保護動作</li>
<li><b>漏水偵測測試</b>於乾式滴水盤漏水感測線滴入純水（或模擬訊號），確認 BMS 即時警報並定位區域</li>
<li><b>熱交換性能驗證</b>在足夠負載下量測空氣側進出風溫與水側進出水溫/流量，核對水側熱量 <code>1.163 × V × ΔTw</code></li>
</ol>
</details>
</section>

<section><h3>驗收標準</h3>
<p class="gist">驗收要看四件事：工作區溫度控制在精度內、盤管全程沒有冷凝水、TAB 平衡完成、文件交付完整。</p>
<details class="more"><summary>展開：四項驗收標準明細</summary>
<dl class="spec">
<dt>區溫控制精度</dt><dd>穩定負載下無塵室工作區溫度維持在設計設定值容許範圍內（常見 ±0.5–1.0 °C <span class="tag">依案場</span>）</dd>
<dt>防結露要求</dt><dd>正常運轉期間盤管表面與滴水盤完全乾燥無冷凝水</dd>
<dt>水力平衡</dt><dd>各支管 DCC 水流量與總壓降符合 TAB 平衡報告要求</dd>
<dt>交付文件</dt><dd>感測器校正報告、TAB 水量平衡報告、BMS 防結露連鎖測試紀錄</dd>
</dl>
</details>
</section>

<div class="recall"><p>試車前為什麼必須要求 MAU 先行運轉除濕，才能開啟 DCC 冰水閥？</p><div>若室內尚未除濕、露點高於 DCC 冰水進水溫度時就通水，DCC 會立刻成為大型除濕凝結器並嚴重滴水；須確認 <code>Tw_in &gt; T_dp + 2 K</code> 後才能通水。</div></div>

<div class="recall"><p>功能測試時如何現場驗證 DCC 二通控制閥沒有嚴重內漏？</p><div>對控制閥下達 0% 全關指令並維持一段時間，觀察盤管出水溫度應逐漸趨近室溫，若持續維持低溫代表閥門內漏。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>L1 出廠完成耐壓檢漏並核對排數與 FPI，進場確認保壓。</li>
<li>通水前 Hold Point：MAU 先行除濕至 <code>Tw_in &gt; T_dp + 2 K</code> 才准開 DCC 水閥。</li>
<li>TAB 各區流量調至設計值 ±10% 內，並測閥 0% 全關無內漏。</li>
<li>L4 實測 PID 穩定度、高露點連鎖保護與漏水偵測定位。</li>
<li>驗收：盤管與滴水盤全程乾燥、區溫達標，交付校正與 TAB 報告。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0、Guideline 1.1；NEBB Procedural Standards for Testing, Adjusting, Balancing；AHRI Standard 410。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>一直盯露點餘裕</b>FMCS 要一直監控「冰水供水溫度 − 室內露點」，低於 2 K 就馬上預警。</div>
  <div><b>每年校正感測器</b>RH 感測器如果飄移、讀數偏低，系統會以為很安全，實際上盤管已經在結露。</div>
  <div><b>停機後先開 MAU</b>長時間停機後重新啟動，一定要先讓 MAU 把露點拉回來，才讓 DCC 通水。</div>
</div>

<div class="nums">
  <div class="num"><b>&lt; 2 K</b><span>露點餘裕預警門檻</span><small>供水溫 − 室內露點低於此值即檢修（經驗值）</small></div>
</div>

<section><h3>日常監控與防結露指標</h3>
<p class="gist">DCC 沒有會轉的零件，日常要看的是露點餘裕、閥位、水溫差的變化，以及 FFU 的轉速。</p>
${HV.fig.compare(
  {ok:null, title:'水側異常徵兆', lines:['現象：控制閥開到 100% 但 ΔTw 變小且區溫上升','可能：盤管頂部積氣、Y 型過濾器阻塞、水溫偏高','排查：查過濾器壓差、執行高點排氣']},
  {ok:null, title:'空氣側異常徵兆', lines:['現象：同區域 FFU 轉速或電流集體上升','可能：DCC 盤管迎風面鰭片積塵或纖維堵塞','排查：目視檢查鰭片並安排無塵吸塵清潔']},
  {label:'DCC 運轉異常兩大監控徵兆對照'}
)}
<details class="more"><summary>展開：三大日常監控與防結露指標明細與趨勢判讀</summary>
<dl class="spec">
<dt>即時露點餘裕</dt><dd>在 FMCS 趨勢圖同時監看「DCC 冰水供水溫度 − 該區室內露點溫度」，任何時候低於 2 K 即應預警檢修</dd>
<dt>水溫差 ΔTw 與閥位</dt><dd>若閥門已開到 100% 但 ΔTw 變小且區溫上升，常代表盤管積氣、過濾器阻塞或水溫過高</dd>
<dt>空氣側壓損</dt><dd>若同區域 FFU 轉速集體上升，應檢查 DCC 盤管表面是否積塵或纖維堵塞</dd>
<dt>漏水偵測趨勢</dt><dd>乾式滴水盤內漏水感測線須保持乾燥無雜物誤觸，任何微濕警報應立即派員確認是否為結露或接頭微漏。</dd>
</dl>
</details>
</section>

<section><h3>定期保養週期</h3>
<p class="gist">每天看露點餘裕和漏水狀態，每季清濾網，每年校正溫濕度計並測試閥門關不關得緊。</p>
${HV.fig.timeline([
  {t:'每日', d:'露點餘裕與漏水'},
  {t:'每季/半年', d:'濾網壓差與滴水盤'},
  {t:'每年', d:'感測器校正與清潔'},
  {t:'依需要', d:'高點排氣與清管'}
],{label:'DCC 定期保養四級週期'})}
<details class="more"><summary>展開：定期保養週期明細表與感測器校正重要性</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>FMCS 檢視各區溫度、露點餘裕、冰水進水溫度、控制閥開度與漏水偵測狀態</td></tr>
<tr><td>每季 / 每半年</td><td>檢查 Y 型過濾器壓差（視需要清理）、巡檢滴水盤乾燥度與漏水感測線</td></tr>
<tr><td>每年</td><td>校驗室內溫濕度／露點感測器與冰水溫度計、檢查盤管鰭片積塵並以無塵吸塵器清潔、測試控制閥全關止水能力</td></tr>
<tr><td>依需要</td><td>盤管高點排氣檢查；若水質惡化導致換熱下降，評估管內化學清洗</td></tr>
</tbody></table></div>
<p>溫濕度感測器一旦飄移（例如室內實際 RH 已 55% 但讀值仍顯示 45%），會讓防結露系統誤判安全而造成實際結露，因此<b>年度校正</b>極為重要。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">出現結露警報時，先用手持溫濕度計比對，排除感測器飄移，再檢查冰水供水溫度是不是太低。</p>
<div class="trap">
  <div><b>錯誤</b>盤管表面結露卻只看 BMS 露點顯示正常，未拿手持表計實測比對。</div>
  <div><b>後果</b>感測器低報飄移讓防結露系統誤判安全，持續結露造成設備受潮。</div>
  <div><b>正確</b>結露警報時立即以校正過的手持溫濕度計現場比對並查水溫。</div>
</div>
<details class="more"><summary>展開：四大常見故障現象、可能原因與排查表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>盤管結露 / 滴水警報</b></td><td>MAU 除濕失效使室內露點升高、中溫冰水進水溫度過低、混水系統故障、感測器飄移</td><td>立即比對現場手持溫濕度計與 BMS 露點讀值、檢查冰水供水溫度</td></tr>
<tr><td><b>區溫偏高降不下來</b></td><td>製程熱負載增加、DCC 積氣、Y 型過濾器阻塞、控制閥未開或卡死、旁通盲板脫落</td><td>閥門實際開度、進出水溫差 ΔTw、過濾器前後壓差、高點排氣</td></tr>
<tr><td><b>控制閥開度頻繁震盪</b></td><td>閥門 Cv 選太大（權威度不足）、PID 參數過敏、系統水壓不穩</td><td>觀察閥位與區溫趨勢圖、檢核系統壓差變化</td></tr>
<tr><td><b>FFU 風量下降 / 電流上升</b></td><td>DCC 鰭片表面積塵堵塞導致空氣側壓損暴增</td><td>目視檢查 DCC 迎風面鰭片並安排無塵吸塵清潔</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>停機與復歸操作</h3>
<p class="gist">MAU 異常、濕度上升時，要先調高 DCC 水溫或直接關閥；恢復時一樣先把露點降下來再通水。</p>
<details class="more"><summary>展開：局部停機、MAU 異常處置與復歸鐵則</summary>
<ul>
<li><b>局部停機檢修</b>：若某區 DCC 需停水檢修，應關閉進出水隔離閥並確認對應區域製程設備已降載或由相鄰區域備援。</li>
<li><b>MAU 異常或全廠停機</b>：當 MAU 停止除濕導致無塵室濕度上升時，必須同步將 DCC 冰水供水溫度調高至新露點以上，或關閉 DCC 隔離閥（若允許室溫短暫上升），防止盤管成為大型除濕凝結器。</li>
</ul>
<div class="call warn"><b>復歸開機鐵則</b>無塵室經歷長時間停機後重新啟動時，務必先由 MAU 將室內濕度與露點拉回設計範圍，確認 <code>Tw_in &gt; T_dp + 2 K</code> 後才可恢復 DCC 通水運轉。</div>
</details>
</section>

<div class="recall"><p>當無塵室發生 MAU 故障停止除濕、室內濕度上升時，DCC 應如何處置？</p><div>必須同步將 DCC 冰水供水溫度調高至新露點以上，或關閉 DCC 隔離閥，防止盤管變成大型除濕凝結器而滴水。</div></div>

<div class="recall"><p>為什麼 DCC 維運特別強調溫濕度感測器的年度校正？</p><div>因為感測器若發生低報飄移（實際 RH 55% 卻顯示 45%），會讓防結露系統誤判仍有餘裕而無法及時預警，導致實際結露。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每日監控「冰水供水 − 室內露點」，低於 2 K 即預警。</li>
<li>閥全開但 ΔTw 變小多為積氣或阻塞；FFU 轉速集體上升多為積塵。</li>
<li>每年校正溫濕度／露點感測器與冰水溫度計，並測閥全關止水。</li>
<li>MAU 異常停機導致濕度上升時，必須同步調高 DCC 供水溫度或關閉隔離閥。</li>
<li>長停機復歸時嚴守「先由 MAU 降露點至 <code>Tw_in &gt; T_dp + 2 K</code>，再恢復 DCC 通水」。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180；ISO 14644-5；無塵室設備維運實務。校正與保養週期為經驗值，依案場規範與原廠手冊。</p>`
});
