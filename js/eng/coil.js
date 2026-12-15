/* 盤管：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   範圍：AHU / MAU / FWU / CRAH 內的冰水冷卻盤管、熱水加熱盤管、乾盤管。 */
HV.eng('coil',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>進風一定用混合點</b>盤管進風是外氣和回風的混合點 M（或 100% 外氣），用室內點選型會嚴重低估除濕。</div>
  <div><b>面風速和帶水上限</b>冷卻除濕盤管超過約 2.5 m/s 容易帶水，要壓低面風速或加擋水板。</div>
  <div><b>低載要查管內流速</b>變流量系統要檢查最低負載時的管內流速，避免變成層流、ΔT 掉下來。</div>
</div>

<div class="nums">
  <div class="num"><b>2.0–2.5 m/s</b><span>除濕盤管常見面風速</span><small>超過約 2.5 m/s 凝水易被吹過擋水板（經驗值）</small></div>
  <div class="num"><b>0.6–1.8 m/s</b><span>盤管管內流速範圍</span><small>過低層流換熱差、過高沖蝕（經驗值）</small></div>
  <div class="num"><b>187 Pa</b><span>乾盤管串聯壓降上限</span><small>0.75 in. WC @ 500 fpm 確保可清洗（ASHRAE 62.1）</small></div>
</div>

<section><h3>設計條件：盤管選型要先給齊的輸入</h3>
<p class="gist">盤管是空氣側、水側和尺寸限制三者的平衡；缺任何一個條件，選型軟體就會帶預設值，結果失真。</p>
${HV.fig.flow([
  {t:'空氣側條件', sub:'風量·M點·出風溫濕·海拔'},
  {t:'水側條件', sub:'水溫·ΔT/流量·乙二醇·積垢'},
  {t:'幾何限制', sub:'箱體寬高·排數·分片方向'},
  {t:'壓降與流速上限', sub:'面風速·APD/WPD·最低流速'},
  {t:'單層裕度', sub:'負載或盤管擇一不疊加', hold:true}
],{label:'盤管設計輸入五步檢核流程'})}
<div class="call memo"><b>裕度只加一層原則</b>負載計算若已加安全裕度，盤管選型不可再自行加「排數裕度」，否則變成重複疊加。</div>
<details class="more"><summary>展開：空氣側、水側、幾何限制與混合點提示</summary>
<dl class="spec">
<dt>空氣側</dt><dd>風量（標明是標準風量還是實際風量）、進風乾球 / 濕球（混合點 M，不是室內點）、要求出風乾球與濕球（或出風露點）、海拔</dd>
<dt>水側</dt><dd>冰水供水溫度、ΔT 或流量（兩者擇一由設計方定）、流體種類與濃度（乙二醇不可用水物性）、積垢係數（如規格要求）</dd>
<dt>幾何限制</dt><dd>箱體內寬高（決定最大面積與面風速）、最大排數 / 盤管深度、左右接管方向、是否需分片（便於搬運與抽換）</dd>
<dt>上限值</dt><dd>最大面風速、最大空氣側壓降、最大水側壓降、管內最低流速（避免層流）</dd>
<dt>裕度</dt><dd>冷量裕度只在一層加（負載計算或盤管選型擇一），設備表寫明；盤管再自行加「排數裕度」會變成重複疊加</dd>
</dl>
<div class="call warn"><b>進風條件用混合點</b>盤管的進風是外氣與回風混合後（或 MAU 的 100% 外氣），不是室內設計點。拿室內點去選，除濕量會嚴重低估。進風點怎麼求見 <a href="#coil">原理分頁</a> 的 M 點。</div>
</details>
</section>

<section><h3>面風速、排數與鰭片間距</h3>
<p class="gist">面風速、排數和片距一起決定接觸因數（CF ＝ 1 − BF）和壓降，還要兼顧 ASHRAE 62.1 的可清洗性。</p>
${HV.fig.compare(
  {ok:null, title:'冷卻除濕盤管', lines:['面風速 2.0–2.5 m/s（防帶水）','排數 4–8 排（小 approach 10–12 排）','鰭片間距約 8–14 FPI，兼顧排水與清洗']},
  {ok:null, title:'乾盤管 / 加熱盤管', lines:['面風速可較高，常見 2.5–3.5 m/s','無凝水故不受帶水限制','加熱盤管常見 1–2 排']},
  {label:'除濕盤管與乾/加熱盤管面風速及排數對照'}
)}
<details class="more"><summary>展開：面風速、排數、片距參數表與 36,000 CMH 面積算例</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>參數</th><th>常見範圍</th><th>加大的好處</th><th>加大的代價</th></tr></thead>
<tbody>
<tr><td><b>面風速</b>（冷卻除濕盤管）</td><td>2.0–2.5 m/s <span class="tag">經驗值</span></td><td>盤管面積小、箱體小</td><td>BF 變大、壓降約與風速 1.5–2 次方成正比、超過約 2.5 m/s（500 fpm）凝結水易被吹過擋水板</td></tr>
<tr><td><b>面風速</b>（乾盤管、加熱盤管）</td><td>可較高，常見 2.5–3.5 m/s <span class="tag">經驗值</span></td><td>同上</td><td>壓降與噪音；無凝水，故不受帶水限制</td></tr>
<tr><td><b>排數</b></td><td>冷卻 4–8 排；除濕 / 小 approach 可到 10–12 排；加熱 1–2 排 <span class="tag">經驗值</span></td><td>BF 變小、出風可更接近水溫</td><td>壓降、重量、清洗困難（排數深時中間排洗不到）</td></tr>
<tr><td><b>鰭片間距</b></td><td>約 8–14 FPI（每吋片數，約 1.8–3.2 mm）<span class="tag">經驗值</span></td><td>換熱面積大</td><td>壓降大、易積塵難清洗、除濕盤管排水變差</td></tr>
</tbody></table></div>
<p>ASHRAE 62.1 對串聯盤管的<b>乾盤管壓降</b>有上限（以 500 fpm 面風速計 0.75 in. WC，約 187 Pa；中間未留足夠檢修空間的串聯盤管要合併計算），目的是確保盤管可清洗。選很深、很密的盤管前要先確認這一點。</p>
<p>面積算例：36,000 CMH、面風速 2.5 m/s → 盤管面積 = 36,000 / 3,600 / 2.5 = <b>4.0 m²</b>。若箱體內淨高 2.0 m，盤管有效長度約 2.0 m。</p>
</details>
</section>

<section><h3>水側：流速、迴路數與 ΔT</h3>
<p class="gist">用迴路數平衡管內流速和壓降，採逆流配置；乙二醇系統要輸入實際濃度和溫度。</p>
<details class="more"><summary>展開：水量公式、迴路數調整、變流量低載與乙二醇要點</summary>
<ul>
<li><b>水量</b>：<code>V [m³/h] = Q [kW] / (1.163 × ΔT)</code>。例：200 kW、ΔT 6 K → 28.7 m³/h。</li>
<li><b>迴路數（circuiting）</b>：同樣水量，迴路少 → 每支管流速高、換熱好、水側壓降高；迴路多 → 壓降低但流速可能掉到層流。選型軟體用「full / half / quarter / double serpentine」等方式調整。</li>
<li><b>管內流速</b>：常見約 0.6–1.8 m/s <span class="tag">經驗值</span>；太低進入層流或過渡流，換熱係數大降（軟體報告的 Reynolds 數或「laminar flow」警示要看），太高沖蝕與壓降大。</li>
<li><b>變流量</b>：二通閥控制時，部分負載流量下降，<b>最低負載時的管內流速</b>也要檢查，否則低載時換熱突然變差、ΔT 掉落（低 ΔT 症候群的原因之一）。</li>
<li><b>流向</b>：冰水由出風側進、進風側出（逆流），可用最小水量做到最小 approach。接反約等於少好幾排。</li>
<li><b>乙二醇</b>：比熱低、黏度高，同冷量需要更多流量、壓降更大、更容易層流；選型必須輸入實際濃度與溫度。</li>
</ul>
</details>
</section>

<section><h3>材質、鰭片型式與防蝕塗層</h3>
<p class="gist">外氣段和長期潮濕的盤管，適合用不鏽鋼框和成形後整體塗裝，並依業主規範確認無矽、無逸氣。</p>
<details class="more"><summary>展開：材質組合比較表、鰭片型式與塗層施作細節</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>組合</th><th>特性</th><th>適用</th></tr></thead>
<tbody>
<tr><td><b>銅管 + 鋁鰭片</b></td><td>標準配置，成本低</td><td>一般室內空調箱</td></tr>
<tr><td><b>銅管 + 銅鰭片</b></td><td>耐蝕佳、重、貴</td><td>沿海、工業腐蝕環境</td></tr>
<tr><td><b>銅管 + 鋁鰭片 + 塗層</b></td><td>環氧、酚醛等浸塗或電泳塗層；換熱略降、壓降略升 <span class="tag">依型錄</span></td><td>MAU 外氣段、沿海、含酸氣環境</td></tr>
<tr><td><b>不鏽鋼管 / 框</b></td><td>耐蝕、可用於特殊流體</td><td>製程或特殊水質</td></tr>
</tbody></table></div>
<ul>
<li><b>鰭片型式</b>：平板片壓降最低、最好清洗；波紋片、百葉窗片（louvered）換熱較好但易積塵。MAU 外氣段與高粉塵環境宜選好清洗的型式。</li>
<li><b>框架與蓋板</b>：外氣段與除濕盤管（長期潮濕）建議不鏽鋼框架，鍍鋅框常是最先鏽蝕的部位。</li>
<li><b>無塵室</b>：材料要考慮逸氣與化學污染（例如塗層、密封材是否含矽），依業主規範。</li>
<li>塗層要寫清楚是<b>出廠成形後整體塗裝</b>還是<b>預塗鰭片</b>（pre-coated fin）：預塗片在衝孔與脹管處的切口沒有保護。</li>
</ul>
</details>
</section>

<section><h3>凝水盤、排水與擋水板</h3>
<p class="gist">凝水盤要有 1% 以上坡度、用不鏽鋼；吸入段的每個凝水盤都要有自己的、夠深的存水彎。</p>
<details class="more"><summary>展開：ASHRAE 62.1 坡度、疊排盤管、擋水板與存水彎規定</summary>
<ul>
<li><b>凝水盤</b>：ASHRAE 62.1 要求凝水盤朝排水口有坡度（至少 1/8 in./ft，約 1%），或其他設計使風機運轉與停止時都能完全排乾；材質建議不鏽鋼。凝水盤長度要涵蓋盤管下游水滴可能落下的範圍。</li>
<li><b>疊排盤管</b>：上下疊裝時，上層要有中間凝水盤與導水管，不可讓上層凝結水灌過下層盤管面（會造成帶水）。</li>
<li><b>擋水板（eliminator）</b>：面風速高或塗層盤管（表面水膜特性不同）時設置；擋水板也是空氣側壓降的一部分。</li>
<li><b>存水彎（P-trap）</b>：每個凝水盤獨立設存水彎再間接排水（有空氣間隙）。盤管在風機上游（吸入段，負壓）時，存水彎水封要大於該段負壓，否則風機一開就把水封吸乾、空氣倒灌、凝水排不出而溢流。存水彎高度計算見 <a href="#coil/build">施工安裝</a>。</li>
<li><b>凝水量</b>：<code>m_cond = m_air × (W_in − W_out)</code>；原理分頁的計算器會算 kg/h，可用來檢查排水管徑。</li>
</ul>
</details>
</section>

<section><h3>資料中心乾盤管 vs 無塵室除濕盤管</h3>
<p class="gist">資料中心乾盤管重視小 Approach、大 ΔT 和低壓降；無塵室除濕盤管重視出風露點和帶水控制。</p>
<details class="more"><summary>展開：兩類盤管設計差異對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>資料中心 FWU / CRAH 盤管</th><th>無塵室 MAU 除濕盤管</th></tr></thead>
<tbody>
<tr><td>負荷性質</td><td>幾乎全顯熱，SHF ≈ 1（乾盤管）</td><td>外氣潛熱為主，SHF 低</td></tr>
<tr><td>冰水溫度</td><td>高溫冰水（依案場 BOD），供水高於室內露點以保持乾工況 <span class="tag">依案場</span></td><td>低溫冰水，出風露點由盤管出口溫度決定</td></tr>
<tr><td>選型重點</td><td>小 approach（出風溫度 − 冰水供水）、大 ΔT、低壓降（風機全年運轉）</td><td>出風露點、BF 小、帶水控制、凝水排放</td></tr>
<tr><td>排數 / 片距</td><td>排數多、面積大、低面風速以降風機耗電</td><td>排數多、片距不宜過密（排水與清洗）</td></tr>
<tr><td>凝水盤</td><td>仍須設置（啟動、除濕異常時可能結露）</td><td>必要，且水量大</td></tr>
</tbody></table></div>
<p>乾盤管的設計核心是「盤管外表面溫度高於進風露點」；只要冰水供水溫度低於進風露點，盤管前幾排就會結露，SHF 下降、出現凝水。相關設備見 <a href="#fwu">FWU 風牆</a>、<a href="#crah">CRAH</a>、<a href="#dcc">乾盤管 DCC</a>。</p>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">常見設計錯誤：進風狀態點用錯、面風速太高帶水、忽略低載層流、存水彎太淺。</p>
<div class="trap">
  <div><b>錯誤</b>盤管進風條件直接採用室內設計點，而非混合點 M 或外氣設計點。</div>
  <div><b>後果</b>潛熱與除濕量嚴重低估，運轉時室內濕度失控。</div>
  <div><b>正確</b>以混合點 M（或 MAU 100% 外氣設計點）作為選型進風輸入。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>變流量系統只看滿載流量，未檢核最低負載時的管內流速。</div>
  <div><b>後果</b>低載時管內進入層流導致換熱驟降、ΔT 掉落引發冰水機低 ΔT 症候群。</div>
  <div><b>正確</b>要求選型報告附上部分負載流量點之管內流速與 Reynolds 數檢核。</div>
</div>
<details class="more"><summary>展開：六大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>進風條件用室內點而非混合點 / 外氣點</td><td>除濕量不足，室內濕度失控</td><td>以 M 點（或 MAU 外氣設計點）選型</td></tr>
<tr><td>面風速超過約 2.5 m/s 又沒有擋水板</td><td>帶水，下游濾網、風管受潮長菌</td><td>降面風速，或設擋水板並計入壓降</td></tr>
<tr><td>只看滿載流量，沒檢查低載管內流速</td><td>低載層流、ΔT 掉落、冰水機低 ΔT</td><td>選型報告要附部分負載流量點的流速 / Re</td></tr>
<tr><td>盤管排數太深、片距太密</td><td>壓降高、風機耗電、清洗不到中間排</td><td>符合 62.1 乾盤管壓降限制；深盤管分成兩片中間留檢修空間</td></tr>
<tr><td>乙二醇系統用水物性選型</td><td>冷量不足、水側壓降低估</td><td>輸入實際濃度與溫度</td></tr>
<tr><td>吸入段凝水存水彎深度不足</td><td>水封被吸乾、凝水盤溢流</td><td>依該段最大負壓（含濾網終阻力）設計水封</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼變流量盤管在選型時，不能只檢查滿載時的管內流速？</p><div>因為二通閥關小時水量下降，若最低負載時管內流速過低進入層流或過渡流，換熱係數會大幅下降並造成出回水 ΔT 掉落（低 ΔT 症候群）。</div></div>
<div class="recall"><p>為什麼外氣段防蝕塗層必須區分「成形後整體塗裝」與「預塗鰭片」？</p><div>預塗鰭片（pre-coated fin）在後續衝孔與脹管加工時，切口處的鋁材會裸露而沒有塗層保護，耐蝕性不如成形後整體浸塗或電泳塗裝。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>選型輸入必須用混合點 M（或外氣設計點），不可拿室內點代替，且裕度只加一層。</li>
<li>冷卻除濕盤管面風速建議控制在 2.0–2.5 m/s，超過須設擋水板，並符合 ASHRAE 62.1 壓降上限。</li>
<li>水側採逆流配置，管內流速控制在 0.6–1.8 m/s，變流量須檢核低載流速、乙二醇須輸實際濃度。</li>
<li>外氣與潮濕段宜採不鏽鋼框架與成形後整體塗裝；無塵室須確認塗層與密封材不逸氣、不含矽。</li>
<li>每個凝水盤設 ≥ 1% 坡度與獨立存水彎，吸入段水封須大於濾網終阻力下的最大負壓。</li>
</ol>
</section>
<p class="src">出處：AHRI Standard 410（Forced-Circulation Air-Cooling and Air-Heating Coils）；ASHRAE Standard 33（盤管測試方法）</p>
<p class="src">ASHRAE Standard 62.1（凝水盤坡度、盤管壓降與可清洗性）</p>
<p class="src">ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」「Air-Heating Coils」。</p>
<p class="src">面風速、排數、片距、管內流速為經驗值，以選型軟體與型錄為準。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>每具盤管獨立核對</b>雖然跟著空調箱送審，每具盤管還是要有自己的選型報告，不能只看總表。</div>
  <div><b>軟體有警示就退件</b>報告上出現 laminar flow 或 carryover 這類警示時，不應該核可。</div>
  <div><b>自己算熱平衡</b>用空氣側和水側的熱量公式反算比對，確認選型條件沒有錯。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 2.5 m/s</b><span>除濕面風速門檻</span><small>超過時須檢查擋水板配置（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">盤管多半跟著空調箱送審，但每具都要附完整選型報告、材質和塗層、外型接管和凝水盤圖。</p>
<ul class="chk">
<li>盤管選型報告（每一具盤管一份），以<b>案場設計條件</b>輸出<small>進出風乾濕球、風量、面風速、排數、片距、迴路、水溫、水量、管內流速、空氣側與水側壓降、冷量（顯熱 / 全熱）</small></li>
<li>AHRI 410 認證（如規格要求），選型軟體版本須在認證範圍內</li>
<li>材質表：管材、管壁厚、鰭片材質與厚度、框架材質、塗層種類與施作方式</li>
<li>外型圖：尺寸、接管位置與口徑、排氣 / 洩水口、分片方式、抽換方向</li>
<li>凝水盤材質、坡度、排水口位置與口徑；擋水板型式</li>
<li>出廠試壓與測漏方式、試驗壓力、保壓時間<small>依規格</small></li>
<li>設計壓力 / 溫度等級</li>
</ul>
<details class="more"><summary>展開：送審文件審查細節與特殊塗層認證注意</summary>
<dl class="spec">
<dt>認證範圍檢核</dt><dd>確認 AHRI 410 認證涵蓋該盤管型式與選型軟體版本；特殊塗層、特殊迴路或非標準流體條件可能不在認證範圍內，須要求廠商說明。</dd>
<dt>塗層與分片</dt><dd>標明為成形後整體塗裝或預塗鰭片並附膜厚與耐鹽霧報告；大型盤管須標註分片方式與現場抽換方向。</dd>
</dl>
</details>
</section>

<section><h3>選型報告逐項核對</h3>
<p class="gist">依序核對：進風 M 點、出風露點、面風速和壓降、低載管內流速，以及 62.1 的串聯壓降。</p>
${HV.fig.flow([
  {t:'進風 M 點', sub:'與計算書一致'},
  {t:'出風與冷量', sub:'全熱/顯熱皆達標'},
  {t:'面風速與 APD', sub:'≤ 2.5m/s · 回饋風機'},
  {t:'水側與低載流速', sub:'無層流 · 濃度/積垢'},
  {t:'62.1 與海拔', sub:'串聯壓降 ≤ 187 Pa', hold:true}
],{label:'盤管選型報告五步核對流程'})}
<ul class="chk">
<li>進風條件為混合點或外氣設計點，與空調計算書一致</li>
<li>出風乾濕球（或露點）達到設計要求；全熱與顯熱都 ≥ 設計值</li>
<li>面風速 ≤ 規格上限；冷卻除濕盤管超過約 2.5 m/s 時有擋水板<small>經驗值，依規格</small></li>
<li>空氣側壓降（濕工況）≤ 規格，並回饋到風機機外靜壓計算</li>
<li>水量與設計圖說一致；水側壓降 ≤ 規格，回饋到泵浦揚程</li>
<li>管內流速在合理範圍，報告未出現層流警示；變流量系統檢查最低負載點</li>
<li>流體與濃度正確（乙二醇系統必查）；積垢係數依規格</li>
<li>排數、片距與規格上限相符；串聯盤管合併壓降符合 ASHRAE 62.1 可清洗性要求</li>
<li>海拔修正（高海拔案場）</li>
</ul>
<details class="more"><summary>展開：AHRI 410 認證說明與選型軟體報告判讀要領</summary>
<div class="call std"><b>AHRI 410 是什麼</b>AHRI 410 規定冷卻 / 加熱盤管的性能額定方法，AHRI 認證計畫是由第三方抽測確認廠商選型軟體輸出的性能。測試方法依 ASHRAE Standard 33。送審時要確認：認證的是「選型軟體 + 盤管型式」，特殊塗層、特殊迴路或超出認證範圍的條件可能不在認證內。</div>
</details>
</section>

<section><h3>選型軟體報告怎麼讀</h3>
<p class="gist">抓出 Air side、Fluid side、Geometry 和 Warnings 四大區，並自己驗算氣水兩側的熱平衡。</p>
<details class="more"><summary>展開：選型軟體欄位判讀與熱平衡驗算公式</summary>
<ul>
<li><b>Air side</b>：EDB / EWB（進風乾濕球）、LDB / LWB（出風乾濕球）、face velocity、APD（空氣側壓降，看是 wet 還是 dry）。</li>
<li><b>Fluid side</b>：EWT / LWT、flow、tube velocity、WPD（水側壓降）、fluid type。</li>
<li><b>Geometry</b>：rows、FPI、fin type、circuiting、finned length / height、tube OD 與壁厚。</li>
<li><b>Warnings</b>：laminar flow、moisture carryover、velocity exceeded 等警示要逐條確認，有警示的報告不應核可。</li>
<li>核算：用報告數據自己驗算 <code>Q_air = m × (h_in − h_out)</code> 與 <code>Q_water = 1.163 × V × ΔT</code>，兩者應一致（報告內是同一個計算，不一致代表抄錯或條件不同）。</li>
</ul>
</details>
</section>

<section><h3>圖面與界面</h3>
<p class="gist">核對逆流接管、抽換空間、閥組和儀表、獨立存水彎高度、防凍連鎖和 BMS 點位。</p>
<ul class="chk">
<li>接管方向與現場配管圖一致，逆流配置（冰水由出風側進）</li>
<li>盤管抽換空間與方向（側抽 / 前抽）在機房平面已保留</li>
<li>控制閥（二通 / 三通、口徑、Cv）、平衡閥、過濾器、溫度計、壓力錶、排氣與洩水位置有表示</li>
<li>凝水排水：每個凝水盤獨立存水彎、存水彎高度、間接排水口、排水管坡度</li>
<li>盤管上下游有檢修空間或檢修門（清洗、目視）</li>
<li>防凍（預熱盤管、低溫開關）位置與連鎖說明</li>
<li>控制電氣與 BMS 點位（出風溫度、閥位回授、凍結警報）<small>電氣部分請相關專業另行審查</small></li>
</ul>
<details class="more"><summary>展開：抽換空間、檢修門與跨專業介面注意</summary>
<dl class="spec">
<dt>抽換與清洗空間</dt><dd>深排盤管或串聯盤管中間須預留檢修門或足夠空間，確認未來清洗與抽換不被風管或冰水管擋住。</dd>
<dt>電氣與控制邊界</dt><dd>電動閥電源與凍結開關接線、BMS 點位屬性齊全後，電氣部分標註請相關專業另行審查。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">常見退件點：進風用室內點、缺低載流速、面風速超標沒加擋水板、漏畫存水彎。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['進風條件誤用室內點而非混合點','變流量盤管只附滿載未附低載流速','面風速超標且未見擋水板設計','塗層施作方式與存水彎高度未標示']},
  {ok:true, title:'業主端審查意見重點', lines:['要求依計算書之混合點乾濕球重選','要求補充最低負載流速並確認無層流','要求說明帶水防制或調降面風速改選','要求補充塗層工法與負壓段水封設計']},
  {label:'盤管送審常見缺漏與業主意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查時只看冷量足夠就核可，忽略軟體報告底部的「laminar flow」警示。</div>
  <div><b>後果</b>低載時盤管換熱效率暴跌、出水溫度失控且造成冰水系統低 ΔT。</div>
  <div><b>正確</b>逐條檢視 Warnings 欄位，有任何層流或帶水警示一律退件重選。</div>
</div>
<details class="more"><summary>展開：五大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>進風條件為室內狀態</td><td>選型報告進風條件與空調計算書之混合點不符，請貴公司依設計之進風乾濕球重新選型。</td></tr>
<tr><td>只附滿載、未附部分負載流速</td><td>本系統為變流量設計，請補充最低負載流量下之管內流速，並確認無層流警示。</td></tr>
<tr><td>面風速超過規格</td><td>冷卻盤管面風速 x.x m/s 超出規格上限，未見擋水板設計，請說明帶水防制方式或改選。</td></tr>
<tr><td>塗層施作方式不明</td><td>請說明盤管防蝕塗層為成形後整體塗裝或預塗鰭片，並提供塗層型錄及膜厚。</td></tr>
<tr><td>凝水存水彎未表示</td><td>未見凝水盤存水彎高度及排水方式，請依該段最大負壓補充設計，並於施工圖表示。</td></tr>
</tbody></table></div>
</details>
</section>


<div class="recall"><p>審查選型軟體報告時，若報告出現「laminar flow」或「moisture carryover」警示應如何處置？</p><div>不得核可，應退回要求廠商調整迴路數（circuiting）或盤管斷面面積，直到所有警示消除且符合設計條件為止。</div></div>
<div class="recall"><p>如何用選型軟體輸出的數據自行交叉驗算報告是否有誤？</p><div>分別計算空氣側熱量 <code>Q_air = m × (h_in − h_out)</code> 與水側熱量 <code>Q_water = 1.163 × V × ΔT</code>，兩者應一致。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每具盤管皆須獨立檢附以案場條件輸出的選型報告，並核對 AHRI 410 認證範圍。</li>
<li>進風條件必須與計算書之混合點（或外氣點）一致，出風露點與全顯熱皆須達標。</li>
<li>面風速超過約 2.5 m/s 須設擋水板；變流量系統必查最低負載管內流速無層流警示。</li>
<li>圖面須核對逆流方向、側/前抽換空間、閥組儀表與依最大負壓設計的獨立存水彎。</li>
<li>報告內須自行驗算氣水熱平衡，且任何 Warnings（層流、帶水、超速）皆不可核可。</li>
</ol>
</section>
<p class="src">出處：AHRI Standard 410；ASHRAE Standard 33、Standard 62.1</p>
<p class="src">ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」；業主方送審審查實務。</p>
<p class="src">面風速上限為常見規格值，依案場規範。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>下進上出、逆流</b>冰水從出風側下方進、進風側上方出，可以自然排氣，換熱溫差也最大。</div>
  <div><b>負壓存水彎多加 25 mm</b>吸入段存水彎的水封，要大於最大負壓的水柱高度再加約 25 mm 餘裕。</div>
  <div><b>沖洗時盤管要隔離</b>管路沖洗時盤管一定要關閥、走臨時旁通，清完過濾器才開閥。</div>
</div>

<div class="nums">
  <div class="num"><b>+25 mm</b><span>負壓段存水彎餘裕</span><small>水封須大於濾網終阻力負壓水柱 + 25 mm（經驗值）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從進場檢查保壓和鰭片、逆流配管和獨立支撐、隔離旁通沖洗，到凝水試水和保溫。</p>
${HV.fig.flow([
  {t:'進場檢查', sub:'規格·鰭片·充壓封蓋'},
  {t:'就位與配管', sub:'下進上出·獨立支撐'},
  {t:'試壓與旁通沖洗', sub:'隔離盤管·不參與沖洗', hold:true},
  {t:'存水彎與保溫', sub:'水封灌水·防潮保溫'},
  {t:'試車前清潔', sub:'梳齊鰭片·清粉塵'}
],{label:'盤管施工安裝五階段與停留點'})}
<details class="more"><summary>展開：八步驟完整施工順序明細</summary>
<ol class="flow">
<li><b>進場檢查</b>型號、排數、接管方向、鰭片外觀、出廠充壓（如有）、管口封蓋</li>
<li><b>就位</b>隨空調箱安裝或現場插入盤管段；確認盤管水平、凝水盤坡度方向</li>
<li><b>配管</b>閥組、可撓接頭、獨立支撐；冰水由出風側進</li>
<li><b>試壓</b>盤管與閥組一起試壓，壓力不超過盤管設計壓力</li>
<li><b>沖洗</b>盤管隔離或旁通，不參與管路沖洗</li>
<li><b>凝水排水</b>存水彎、間接排水、灌水試驗</li>
<li><b>保溫</b>冰水管、閥組保溫防結露</li>
<li><b>試車前清潔</b>鰭片梳齊、清除施工粉塵</li>
</ol>
</details>
</section>

<section><h3>進場與搬運</h3>
<p class="gist">搬運時不能抓鰭片或集管；管口封蓋留到配管前才拆；大面積倒伏要求修整或更換。</p>
<details class="more"><summary>展開：搬運吊裝、鰭片修整與工地防塵保護</summary>
<ul>
<li>鰭片很軟，搬運時不可抓鰭片或集管；用原廠吊點或框架。</li>
<li>鰭片倒伏面積大時要求更換或原廠修整；少量倒伏用鰭片梳梳正（倒伏區等於堵住風道、加大壓降）。</li>
<li>出廠若充氮或乾燥空氣保壓，進場記錄壓力；管口封蓋保留到配管前。</li>
<li>工地存放要防塵、防雨；外氣段塗層盤管要防刮傷。</li>
</ul>
</details>
</section>

<section><h3>配管要點</h3>
<p class="gist">一定要照逆流「下進上出」配管，設獨立支撐避免拉裂銅集管，並注意異種金屬要絕緣。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 205" style="width:100%;min-width:520px;height:auto" role="img" aria-label="盤管下進上出逆流與上進下出積氣對比圖">
  <rect x="8" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：水側「下進上出」且與空氣「逆流」</text>
  <rect x="148" y="56" width="84" height="92" rx="6" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <text x="190" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">冰水盤管</text>
  <line x1="36" y1="102" x2="138" y2="102" stroke="var(--warn)" stroke-width="3"/><text x="84" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="var(--warn)">熱進風 →</text>
  <line x1="242" y1="102" x2="338" y2="102" stroke="var(--cold)" stroke-width="3"/><text x="292" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="var(--cold)">冷出風 →</text>
  <line x1="214" y1="170" x2="214" y2="148" stroke="var(--cold)" stroke-width="4"/><text x="266" y="168" font-size="10.5" font-weight="700" fill="var(--cold)">出風側下方進水</text>
  <line x1="166" y1="56" x2="166" y2="40" stroke="var(--hot)" stroke-width="4"/><text x="104" y="52" font-size="10.5" font-weight="700" fill="var(--hot)">進風側上方出水(含排氣)</text>
  <text x="184" y="186" text-anchor="middle" font-size="10.5" fill="var(--ok)">水流由下往上自然趕出氣泡，LMTD 最大</text>

  <rect x="380" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--bad)">✕ 錯誤：水側「上進下出」或與空氣「順流」</text>
  <rect x="520" y="56" width="84" height="92" rx="6" fill="color-mix(in srgb,var(--hot) 10%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="522" y="58" width="80" height="22" fill="var(--warn)" opacity=".55"/>
  <text x="562" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="var(--bad)">頂部積存氣囊!</text>
  <text x="562" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">冰水盤管</text>
  <line x1="538" y1="40" x2="538" y2="56" stroke="var(--cold)" stroke-width="4"/><text x="480" y="52" font-size="10.5" fill="var(--bad)">進風側上方進水</text>
  <line x1="586" y1="148" x2="586" y2="170" stroke="var(--hot)" stroke-width="4"/><text x="642" y="168" font-size="10.5" fill="var(--bad)">下方出水</text>
  <text x="556" y="186" text-anchor="middle" font-size="10.5" fill="var(--bad)">氣袋排不出損失 20% 面積，順流冷量亦大幅下降</text>
</svg></div></div>
<details class="more"><summary>展開：逆流、獨立支撐、閥組、排氣洩水與試壓 Hold Point</summary>
<ul>
<li><b>逆流</b>：冰水由出風側（下游）集管進、進風側出；熱水加熱盤管同樣逆流。接反時冷量明顯下降。</li>
<li><b>獨立支撐與可拆段</b>：集管接口不可承受管重與熱脹應力，銅集管很容易被拉裂。</li>
<li><b>閥組</b>：進出口關斷閥、過濾器、控制閥、平衡閥（或壓力無關型控制閥）、測壓孔、溫度計；盤管與閥組間留可拆段以便抽換。</li>
<li><b>排氣與洩水</b>：盤管高點設手動排氣閥、低點洩水閥；冬季可能結凍的盤管要能完全洩水（部分盤管需以壓縮空氣吹乾）。</li>
<li><b>異種金屬</b>：銅與鋼管連接處用絕緣接頭或依規格處理，避免電化學腐蝕。</li>
</ul>
<div class="call hold"><b>配管完成、保溫前</b>盤管連同閥組試壓合格並留紀錄；試壓壓力依規格，且不可超過盤管與閥件的設計壓力。</div>
</details>
</section>

<section><h3>凝水存水彎：負壓段水封高度</h3>
<p class="gist">每個凝水盤都有自己的存水彎，採間接排水；吸入段水封要大於濾網終阻時的最大負壓再加 25 mm。</p>
${HV.fig.compare(
  {ok:true, title:'正確：獨立存水彎 + 間接排水', lines:['水封 > 最大負壓水柱(濾網終阻力) + 25 mm','例：600 Pa (61 mmH₂O) → 水封 ≥ 86 mm','出口採空氣間隙排水漏斗，試車前先灌水']},
  {ok:false, title:'錯誤：水封過淺或跨段共用', lines:['水封被負壓吸乾導致凝水盤滿溢','不同壓力凝水盤共用存水彎造成氣流倒吸','直接硬接污水管引發臭氣與細菌倒灌']},
  {label:'凝水存水彎設計與排水對照'}
)}
<details class="more"><summary>展開：水封計算範例、正壓段與乾式季節補水注意</summary>
<dl class="spec">
<dt>水封深度</dt><dd>大於該段最大負壓換算的水柱高度，再加約 25 mm 餘裕；負壓要用<b>濾網終阻力</b>時的最大值</dd>
<dt>換算</dt><dd>1 mm H₂O ≈ 9.81 Pa；例：負壓 600 Pa ≈ 61 mm 水柱，水封深度約 86 mm 以上</dd>
<dt>正壓段</dt><dd>盤管在風機下游（壓出段）時，存水彎要防止空氣吹出，水封同樣要大於該段正壓</dd>
<dt>獨立</dt><dd>每個凝水盤各自一個存水彎，不同壓力的凝水盤不可共用存水彎後再合流</dd>
</dl>
<ul>
<li>存水彎出口要<b>間接排水</b>（排水漏斗、空氣間隙），不可直接硬接到污水管。</li>
<li>試車前存水彎先灌水（priming）；長期乾燥季節（冬季、乾工況的資料中心盤管）水封會蒸發，要有補水或定期灌水機制。</li>
</ul>
<div class="call warn"><b>典型故障</b>吸入段存水彎太淺：風機一開，水封被吸入箱內，凝水盤積水甚至滿溢到箱底、漏到樓板。現象常被誤判為「盤管漏水」。</div>
</details>
</section>

<section><h3>沖洗與清潔</h3>
<p class="gist">幹管沖洗時盤管關閉走旁通，洗完清過濾器才開閥；試車前梳齊鰭片，灌水測試排水。</p>
<ul class="chk">
<li>管路沖洗時盤管進出口閥關閉、走臨時旁通，盤管不參與沖洗</li>
<li>沖洗合格後清理盤管前過濾器，才開盤管閥</li>
<li>試車前鰭片表面清潔（施工粉塵、保溫材碎屑），鰭片梳齊</li>
<li>凝水盤清除雜物，灌水確認坡度與排水順暢</li>
</ul>
<details class="more"><summary>展開：試車前清潔與排水灌水確認要點</summary>
<dl class="spec">
<dt>排水灌水試驗</dt><dd>於凝水盤注水確認坡度流向排水口無積水，並同時注滿存水彎水封。</dd>
</dl>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">施工缺失集中在：進出水接反、沒有獨立支撐拉裂集管、存水彎太淺、直接硬接污水管。</p>
<div class="trap">
  <div><b>錯誤</b>吸入段凝水存水彎水封深度不足，或多個不同壓段共用存水彎。</div>
  <div><b>後果</b>風機啟動後水封被吸乾，凝水盤積水滿溢漏到樓板，常被誤判為盤管漏水。</div>
  <div><b>正確</b>依濾網終阻力最大負壓計算水封 + 25 mm，各段獨立設存水彎並間接排水。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>進出水管未設獨立支撐，直接由銅集管承受管重與熱脹應力。</div>
  <div><b>後果</b>銅集管焊口受力拉裂漏水，必須拆箱抽換維修。</div>
  <div><b>正確</b>進出水管設獨立吊架支撐，並於閥組間保留可拆短管以便日後抽換。</div>
</div>
<details class="more"><summary>展開：六大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>進出水接反（順流）</td><td>冷量不足、出風溫度做不到</td></tr>
<tr><td>集管無獨立支撐</td><td>集管焊口受力漏水</td></tr>
<tr><td>存水彎太淺或多個凝水盤共用</td><td>凝水盤溢流、箱體積水</td></tr>
<tr><td>凝水管直接接入污水管</td><td>臭氣與細菌倒灌進風系統</td></tr>
<tr><td>未設高點排氣</td><td>盤管上排積氣、冷量下降</td></tr>
<tr><td>鰭片大面積倒伏未修</td><td>壓降上升、風量不足</td></tr>
</tbody></table></div>
</details>
</section>


<div class="recall"><p>負壓吸入段之凝水盤存水彎水封深度應如何計算？</p><div>須大於該段最大負壓（含濾網終阻力時）換算之水柱高度（1 mm H₂O ≈ 9.81 Pa），再加約 25 mm 餘裕。</div></div>
<div class="recall"><p>為什麼吸入段存水彎太淺造成的箱體積水，現場常被誤判為「盤管漏水」？</p><div>因為風機一運轉就把水封吸乾、空氣倒灌擋住排水，凝水持續積在盤內並滿溢漏到箱底與樓板，外觀看起來就像盤管漏水。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>盤管水側務必「下進上出」且與氣流逆流，高點設排氣閥、集管設獨立支撐與可拆段。</li>
<li>吸入段存水彎水封須大於濾網終阻力最大負壓水柱 + 25 mm，各盤管獨立間接排水。</li>
<li>沖洗時關閉盤管閥走臨時旁通，清完過濾器才開閥。</li>
<li>搬運不抓鰭片或集管，倒伏以鰭片梳梳齊，試車前清粉塵並灌水測排。</li>
<li>凝水管嚴禁硬接污水管，乾工況盤管仍須補水機制防水封蒸發。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Standard 62.1（凝水盤與排水）</p>
<p class="src">ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」；原廠空調箱 IOM 通則。</p>
<p class="src">存水彎水封餘裕為常見做法，依原廠 IOM。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>穩定 30 分鐘再量</b>風量和水量固定、穩定運轉 30 分鐘以上，才做氣水兩側多點量測。</div>
  <div><b>熱平衡差 10% 內可接受</b>現場受濕球量測和溫度分層影響，氣水兩側熱量差在 10% 以內可以接受。</div>
  <div><b>滿載驗證排水和帶水</b>除濕運轉時要確認沒有帶水、凝水盤沒有積水，水封也沒有被吸乾。</div>
</div>

<div class="nums">
  <div class="num"><b>±10 %</b><span>現場熱平衡容許差</span><small>空氣側 vs 水側計算熱量（經驗值）</small></div>
  <div class="num"><b>±0.5 K</b><span>出風控溫 / 露點精度</span><small>穩定負載下常見控制精度（常見規格）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從 L1 測漏、L3 試壓排氣平衡，到 L4 控溫防凍和 L5 整合熱平衡，對應 Cx 標準流程。</p>
${HV.fig.timeline([
  {t:'L1', d:'測漏試壓證明'},
  {t:'L2', d:'排數塗層核對'},
  {t:'L3', d:'試壓排氣閥動'},
  {t:'L4', d:'控溫防凍與TAB'},
  {t:'L5', d:'整合熱平衡'}
],{label:'盤管測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 盤管相關測試內容與交叉參照</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>盤管相關內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>盤管測漏 / 試壓證明；隨空調箱 FAT 時可抽測性能</td><td>原廠，業主 / CxA 視規格見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>型號、排數、片距、材質、塗層、鰭片外觀</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>試壓、排氣、凝水排水、控制閥動作</td><td>承包商、控制廠商</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>出風溫度 / 露點控制、防凍連鎖、TAB 水量與風量</td><td>承包商、TAB、CxA</td></tr>
<tr><td><b>L5 整合測試</b></td><td>實際負載下的熱平衡、季節測試</td><td>CxA 主持，業主見證</td></tr>
</tbody></table></div>
<p>L1–L5 定義見 <a href="#flowcx">Commissioning L1–L5</a>；風量水量平衡見 <a href="#flowtab">TAB</a>。</p>
</details>
</section>

<section><h3>試車前條件</h3>
<p class="gist">要先完成高點排氣、TAB 風量水量初調、存水彎灌水，以及出風溫濕度感測器校正。</p>
<ul class="chk">
<li>盤管試壓合格、系統充水並完成高點排氣</li>
<li>冰水 / 熱水系統已運轉，可提供設計水溫</li>
<li>盤管水量已由 TAB 調整至設計值（容許差依規格）</li>
<li>空調箱風量已初步調整，濾網為乾淨狀態並記錄初阻力</li>
<li>凝水盤存水彎已灌水，排水路徑通暢</li>
<li>溫度、濕度感測器已校正（出風溫度 / 露點感測器尤其重要）</li>
<li>控制閥行程、失效位置確認</li>
</ul>
<details class="more"><summary>展開：試車前濾網與感測器核對重點</summary>
<dl class="spec">
<dt>濾網初阻力</dt><dd>試車前須為乾淨濾網並記錄初阻力，以免壓損過高導致風量低於選型條件而誤判盤管性能。</dd>
</dl>
</details>
</section>

<section><h3>性能量測步驟</h3>
<p class="gist">穩定運轉 30 分鐘後，多點量測空氣和水側參數，計算並比對兩側熱平衡。</p>
${HV.fig.flow([
  {t:'穩定運轉', sub:'定風量水量 30 min+'},
  {t:'空氣側多點測', sub:'避開擋水板水滴區'},
  {t:'風量量測', sub:'皮托管橫移算質量流'},
  {t:'水側量測', sub:'進出水溫·水量·壓降'},
  {t:'熱平衡比對', sub:'Q_air vs Q_water ≤ 10%'}
],{label:'盤管現場性能量測五步驟流程'})}
<details class="more"><summary>展開：六步驟量測程序、129 kW 熱平衡算例與容許差說明</summary>
<ol class="flow">
<li><b>穩定運轉</b>固定風量與水量，進風條件穩定 30 分鐘以上</li>
<li><b>空氣側量測</b>盤管上下游斷面多點量測乾球與濕球（或露點），取平均；出風側避開擋水板正後方的水滴區</li>
<li><b>風量</b>以皮托管橫移或風量站量測，換算質量流率 m = V / v（v 為比容）</li>
<li><b>水側量測</b>進出水溫度（插入式溫度計或校正過的感測器）、水量（超音波或平衡閥）、水側壓降</li>
<li><b>計算</b>空氣側 Q = m × (h_in − h_out)；水側 Q = 1.163 × V × ΔT；比較兩者並與選型報告比較</li>
<li><b>凝水確認</b>運轉中觀察凝水盤水位與排水，確認無積水、無帶水</li>
</ol>
<h4>熱平衡算例</h4>
<p>風量 20,000 CMH（進風側），進風 27 °C DB / 19.5 °C WB（h ≈ 55.5 kJ/kg，v ≈ 0.866 m³/kg），出風 13 °C / 12.5 °C WB（h ≈ 35.4 kJ/kg）。m = 20,000 / 3,600 / 0.866 ≈ 6.42 kg/s，空氣側 Q ≈ 6.42 × (55.5 − 35.4) ≈ <b>129 kW</b>。若同時量得冰水 18.5 m³/h、ΔT 6 K，水側 Q ≈ 129 kW，熱平衡良好。</p>
<div class="call tip"><b>現場熱平衡容許差</b>實驗室依 ASHRAE 33 的熱平衡要求很嚴，現場受溫度分層、濕球量測、流量計精度影響，空氣側與水側差 10% 以內通常就可接受 <span class="tag">經驗值</span>。差距更大時先懷疑量測（濕球、風量），再懷疑盤管。</div>
</details>
</section>

<section><h3>系統功能測試</h3>
<p class="gist">實測出風控溫的穩態誤差、閥全關時沒有內漏、防凍保護連鎖和凝水溢流警報。</p>
<ul class="chk">
<li>出風溫度（或露點）控制：設定值變更後控制閥反應、穩定時間與穩態誤差</li>
<li>控制閥全開 / 全關時流量與 BMS 回授一致；閥全關時無明顯內漏（出風溫度不再下降）</li>
<li>防凍：低溫開關動作時風機停機或外氣風門關閉、熱水閥全開、警報上傳</li>
<li>風機停機時冰水閥自動關閉</li>
<li>凝水溢流開關（如有）動作與警報</li>
<li>BMS 點位：進出風溫度、閥位、水溫、凍結警報逐點測試</li>
</ul>
<details class="more"><summary>展開：防凍連鎖與閥門內漏驗證注意</summary>
<dl class="spec">
<dt>閥門內漏測試</dt><dd>下達 0% 全關命令後，若出風溫度持續低於進風溫度，代表控制閥閥座密封不良或執行器行程未關緊。</dd>
</dl>
</details>
</section>

<section><h3>驗收標準</h3>
<p class="gist">驗收包括：實測壓降不高於選型值、穩態控溫 ±0.5 K、滿載沒有帶水，以及完整測試文件。</p>
<details class="more"><summary>展開：冷量、壓降、控制、排水與文件驗收明細</summary>
<dl class="spec">
<dt>冷量</dt><dd>在可取得的負載下，換算至設計條件不低於選型值；現場受負載與季節限制時，以熱平衡與趨勢確認為主</dd>
<dt>壓降</dt><dd>空氣側與水側實測壓降不高於選型報告（濕工況時空氣側壓降比乾工況高）</dd>
<dt>控制</dt><dd>出風溫度 / 露點維持在規格要求範圍（例如 ±0.5 K）<span class="tag">常見規格</span></dd>
<dt>排水</dt><dd>滿載除濕運轉下凝水盤無積水、無帶水、存水彎水封不被吸乾</dd>
<dt>文件</dt><dd>試壓紀錄、TAB 報告、性能量測紀錄、控制點位測試表</dd>
</dl>
</details>
</section>

<div class="recall"><p>現場進行盤管熱平衡量測時，若空氣側與水側熱量差距超過 10%，應優先檢查什麼？</p><div>先懷疑現場量測誤差（如濕球溫度量測、溫度分層或風量皮托管量測不準），再懷疑盤管本身換熱問題。</div></div>

<div class="recall"><p>為什麼驗收盤管空氣側壓降時，必須區分乾工況與濕工況？</p><div>因為盤管除濕運轉處於濕工況時，鰭片表面附著凝結水膜會縮減氣流通道，空氣側壓降會顯著高於乾工況。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>試車前確認排氣、TAB 初調、存水彎灌水及出風溫濕度感測器校正完成。</li>
<li>性能量測須穩定運轉 30 分鐘以上，出風側避開擋水板正後方水滴區。</li>
<li>現場空氣側與水側熱平衡容許差通常在 10% 內，差距過大先查濕球與風量量測。</li>
<li>功能測試須確認閥全關無內漏、防凍低溫連鎖動作正常且風機停時冰水閥關閉。</li>
<li>驗收標準為控溫 ±0.5 K、濕工況壓降達標、滿載排水順暢無帶水且水封不吸乾。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Standard 33（盤管測試方法與熱平衡）；AHRI Standard 410；ASHRAE Guideline 0（The Commissioning Process）</p>
<p class="src">ASHRAE Standard 111（TAB 量測方法）。現場熱平衡容許差與控制精度為經驗值 / 常見規格。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>盯 Approach 上升</b>同樣風量水量下，「出風乾球 − 供水溫度」逐月上升，代表髒污或結垢。</div>
  <div><b>逆著氣流低壓清洗</b>從出風側往進風側低壓清洗，不能用高壓水柱壓倒鰭片，或把髒東西推進深排。</div>
  <div><b>乾盤管要定期補水</b>資料中心的乾盤管長期沒有凝水，存水彎水封容易蒸發，要定期補水。</div>
</div>

<section><h3>日常紀錄與趨勢指標</h3>
<p class="gist">同時追蹤空氣側壓降、盤管 Approach、水側 ΔT 和閥位變化，提早發現髒污或閥件問題。</p>
${HV.fig.compare(
  {ok:null, title:'空氣側與換熱指標', lines:['空氣壓降上升 → 鰭片積塵或生物膜','盤管 Approach 上升 → 積塵、結垢或積氣','濾網破損時盤管會更快髒污']},
  {ok:null, title:'水側 ΔT 與閥位指標', lines:['水側 ΔT 偏低 → 盤管髒、閥過大或三通旁通','閥長期 100% → 冷量不足或水量不夠','閥長期 < 10% → 控制閥選太大且震盪']},
  {label:'盤管維運兩大趨勢診斷指標對照'}
)}
<details class="more"><summary>展開：五大日常紀錄與趨勢指標明細</summary>
<dl class="spec">
<dt>空氣側壓降</dt><dd>盤管前後壓差；上升代表鰭片積塵或生物膜。濾網壓差同時要看，濾網破損時盤管會更快髒</dd>
<dt>盤管 approach</dt><dd>出風乾球 − 冰水供水溫度；在相同風量與水量下逐月上升，代表換熱變差（積塵、結垢、積氣）</dd>
<dt>水側 ΔT</dt><dd>ΔT 偏低（低 ΔT 症候群）常見原因：盤管髒、控制閥過大、三通閥旁通、設定值過低</dd>
<dt>閥位</dt><dd>閥長期接近 100% 仍達不到出風溫度 → 冷量不足；長期在 10% 以下 → 控制閥選太大、控制不穩</dd>
<dt>凝水</dt><dd>除濕盤管的凝水量（或凝水盤水位）可反映除濕量</dd>
</dl>
</details>
</section>

<section><h3>定期保養</h3>
<p class="gist">依月、季、年和數年的週期巡檢凝水盤和存水彎、記錄壓降，並清洗盤管和水側。</p>
${HV.fig.timeline([
  {t:'每月', d:'凝水盤與水封'},
  {t:'每季', d:'壓降與排氣閥'},
  {t:'每年', d:'鰭片清洗與防凍'},
  {t:'數年', d:'水側化學清洗'}
],{label:'盤管定期保養四級週期'})}
<details class="more"><summary>展開：定期保養週期表與 ASHRAE 180 依據</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每月</td><td>凝水盤目視（積水、黏泥、生物膜）、存水彎水封、排水通暢；濾網壓差</td></tr>
<tr><td>每季</td><td>鰭片表面目視、空氣側壓降趨勢、控制閥動作、排氣閥</td></tr>
<tr><td>每年</td><td>鰭片清洗（依壓降趨勢可調整）、凝水盤清洗消毒、防凍裝置測試、保溫檢查</td></tr>
<tr><td>數年</td><td>水側化學清洗（依水質與 approach 趨勢）、塗層狀態檢查</td></tr>
</tbody></table></div>
<p>週期為一般建議 <span class="tag">經驗值</span>；ASHRAE/ACCA Standard 180 對盤管與凝水盤的檢查項目有表列，可作為保養合約依據。</p>
</details>
</section>

<section><h3>盤管清洗方法</h3>
<p class="gist">一定從出風側往進風側低壓沖洗，用中性或弱鹼的專用清潔劑，最後徹底沖乾淨。</p>
<div class="call memo"><b>洗盤管口訣</b>「出風往進風、低壓垂直噴、中性清潔劑、前後量壓降」，絕不把灰塵推往深排。</div>
<details class="more"><summary>展開：沖洗方向、水壓限制、清潔劑與深排清洗要點</summary>
<ul>
<li><b>方向</b>：從出風側往進風側沖洗（逆氣流方向），把灰塵推回進風面，不要推進深排。</li>
<li><b>壓力</b>：低壓水或低壓蒸汽，噴嘴垂直鰭片面；高壓水柱會壓倒鰭片 <span class="tag">依型錄</span>。</li>
<li><b>清潔劑</b>：用盤管專用中性或弱鹼清潔劑，避免強酸強鹼損傷鋁鰭與塗層；清洗後徹底沖淨。無塵室與資料中心要確認清潔劑不殘留揮發物。</li>
<li><b>深盤管</b>：8 排以上中間排很難洗乾淨，設計階段應分片並在中間留檢修空間。</li>
<li>清洗前後記錄空氣側壓降與 approach，作為效果驗證與下次排程依據。</li>
</ul>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">箱底積水先查存水彎是不是被吸乾或堵住；清洗時絕對不能用高壓水柱正面直沖。</p>
<div class="trap">
  <div><b>錯誤</b>保養人員拿高壓水槍從進風側斜向沖洗盤管。</div>
  <div><b>後果</b>鋁鰭片大面積倒伏堵死風道，且把灰塵深推進盤管中間排。</div>
  <div><b>正確</b>使用低壓水柱從出風側往進風側垂直鰭片面沖洗。</div>
</div>
<details class="more"><summary>展開：六大常見故障現象、可能原因與先檢查項目表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>出風溫度做不到</b></td><td>水量不足、冰水溫度高、盤管積氣、鰭片髒、進出水接反、控制閥故障</td><td>閥位與實際水量、冰水供水溫度、高點排氣、空氣側壓降</td></tr>
<tr><td><b>室內濕度偏高</b></td><td>出風露點偏高、BF 變大（風量增加）、冰水溫度上調</td><td>盤管出口溫度、風量、冰水設定</td></tr>
<tr><td><b>凝水盤溢流</b></td><td>存水彎水封被吸乾或太淺、排水管堵塞、坡度錯</td><td>水封高度與該段負壓、排水管</td></tr>
<tr><td><b>下游帶水</b></td><td>面風速過高、擋水板缺損、疊排盤管中間盤失效</td><td>實際風量、擋水板、中間凝水盤</td></tr>
<tr><td><b>盤管漏水</b></td><td>凍裂、集管應力、腐蝕（含異種金屬）、真的是凝水溢流</td><td>先排除凝水溢流，再做保壓測試</td></tr>
<tr><td><b>空氣側壓降快速上升</b></td><td>濾網破損旁通、鰭片積塵或生物膜</td><td>濾網框密封、鰭片目視</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>防凍與季節操作</h3>
<p class="gist">寒流時外氣段要維持防凍連鎖，或完全吹乾洩水；提高冰水溫度節能之前，先確認除濕需求。</p>
<details class="more"><summary>展開：低溫防凍措施、乾工況補水與冰水重設注意</summary>
<ul>
<li>會低於 0 °C 的地區：外氣段盤管最危險。防凍措施依序是預熱盤管、低溫開關（盤管下游）、熱水閥失效全開、循環泵維持盤管內流動、或使用乙二醇。</li>
<li>停用季節的冷卻盤管：不能保證防凍時要完全洩水並吹乾，或充乙二醇。</li>
<li>台灣一般不結凍，但高山或寒流時外氣直進的 MAU 仍要確認；資料中心乾工況盤管長期無凝水，存水彎要定期補水。</li>
<li>冰水溫度重設（提高冰水溫度節能）前，要確認各盤管的除濕需求仍滿足。</li>
</ul>
</details>
</section>


<div class="recall"><p>為什麼盤管清洗一定要「從出風側往進風側」低壓沖洗？</p><div>因為灰塵多積在進風側前幾排，逆氣流方向沖洗才能把灰塵推出盤管；若從進風側順氣流沖洗，會把灰塵推進深排卡死。</div></div>
<div class="recall"><p>資料中心乾工況盤管在長期沒有凝水的情況下，存水彎有什麼風險？</p><div>存水彎內的水封會因長期乾燥而蒸發見底，失去水封後空氣會倒灌進箱內，必須定期補水或設置補水機制。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>日常追蹤空氣側壓降與盤管 Approach 趨勢，兩者上升即代表積塵、結垢或積氣。</li>
<li>清洗盤管必須從出風側往進風側低壓垂直噴洗，使用中性/弱鹼清潔劑並於前後量測壓降。</li>
<li>發現凝水盤溢流或疑似漏水，優先檢查存水彎水封高度與排水管是否堵塞。</li>
<li>資料中心乾工況盤管長期無凝水，須定期為存水彎補水以防水封蒸發。</li>
<li>冰水溫度向上重設節能前，務必確認所有除濕盤管的出風露點仍可達標。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180（Inspection and Maintenance of Commercial Building HVAC Systems）</p>
<p class="src">ASHRAE Standard 62.1（凝水盤與可清洗性）；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。</p>
<p class="src">週期與清洗方法為經驗值，依原廠手冊。</p>`
});
