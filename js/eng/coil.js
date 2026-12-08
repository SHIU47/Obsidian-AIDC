/* 盤管：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   範圍：AHU / MAU / FWU / CRAH 內的冰水冷卻盤管、熱水加熱盤管、乾盤管。 */
HV.eng('coil',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：盤管選型要先給齊的輸入</h3>
<p>盤管是「空氣側條件 + 水側條件 + 幾何限制」三者的平衡。選型軟體只要缺一個輸入就會自動帶預設值，結果看起來合理但不是案場條件。設計方要先把下列條件寫進設備表。</p>
<dl class="spec">
<dt>空氣側</dt><dd>風量（標明是標準風量還是實際風量）、進風乾球 / 濕球（混合點 M，不是室內點）、要求出風乾球與濕球（或出風露點）、海拔</dd>
<dt>水側</dt><dd>冰水供水溫度、ΔT 或流量（兩者擇一由設計方定）、流體種類與濃度（乙二醇不可用水物性）、積垢係數（如規格要求）</dd>
<dt>幾何限制</dt><dd>箱體內寬高（決定最大面積與面風速）、最大排數 / 盤管深度、左右接管方向、是否需分片（便於搬運與抽換）</dd>
<dt>上限值</dt><dd>最大面風速、最大空氣側壓降、最大水側壓降、管內最低流速（避免層流）</dd>
<dt>裕度</dt><dd>冷量裕度只在一層加（負載計算或盤管選型擇一），設備表寫明；盤管再自行加「排數裕度」會變成重複疊加</dd>
</dl>
<div class="call warn"><b>進風條件用混合點</b>盤管的進風是外氣與回風混合後（或 MAU 的 100% 外氣），不是室內設計點。拿室內點去選，除濕量會嚴重低估。進風點怎麼求見 <a href="#coil">原理分頁</a> 的 M 點。</div>
</section>

<section><h3>面風速、排數與鰭片間距</h3>
<p>這三個參數共同決定接觸因數（CF = 1 − BF）與空氣側壓降，是盤管選型的主軸。</p>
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
</section>

<section><h3>水側：流速、迴路數與 ΔT</h3>
<ul>
<li><b>水量</b>：<code>V [m³/h] = Q [kW] / (1.163 × ΔT)</code>。例：200 kW、ΔT 6 K → 28.7 m³/h。</li>
<li><b>迴路數（circuiting）</b>：同樣水量，迴路少 → 每支管流速高、換熱好、水側壓降高；迴路多 → 壓降低但流速可能掉到層流。選型軟體用「full / half / quarter / double serpentine」等方式調整。</li>
<li><b>管內流速</b>：常見約 0.6–1.8 m/s <span class="tag">經驗值</span>；太低進入層流或過渡流，換熱係數大降（軟體報告的 Reynolds 數或「laminar flow」警示要看），太高沖蝕與壓降大。</li>
<li><b>變流量</b>：二通閥控制時，部分負載流量下降，<b>最低負載時的管內流速</b>也要檢查，否則低載時換熱突然變差、ΔT 掉落（低 ΔT 症候群的原因之一）。</li>
<li><b>流向</b>：冰水由出風側進、進風側出（逆流），可用最小水量做到最小 approach。接反約等於少好幾排。</li>
<li><b>乙二醇</b>：比熱低、黏度高，同冷量需要更多流量、壓降更大、更容易層流；選型必須輸入實際濃度與溫度。</li>
</ul>
</section>

<section><h3>材質、鰭片型式與防蝕塗層</h3>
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
</section>

<section><h3>凝水盤、排水與擋水板</h3>
<ul>
<li><b>凝水盤</b>：ASHRAE 62.1 要求凝水盤朝排水口有坡度（至少 1/8 in./ft，約 1%），或其他設計使風機運轉與停止時都能完全排乾；材質建議不鏽鋼。凝水盤長度要涵蓋盤管下游水滴可能落下的範圍。</li>
<li><b>疊排盤管</b>：上下疊裝時，上層要有中間凝水盤與導水管，不可讓上層凝結水灌過下層盤管面（會造成帶水）。</li>
<li><b>擋水板（eliminator）</b>：面風速高或塗層盤管（表面水膜特性不同）時設置；擋水板也是空氣側壓降的一部分。</li>
<li><b>存水彎（P-trap）</b>：每個凝水盤獨立設存水彎再間接排水（有空氣間隙）。盤管在風機上游（吸入段，負壓）時，存水彎水封要大於該段負壓，否則風機一開就把水封吸乾、空氣倒灌、凝水排不出而溢流。存水彎高度計算見 <a href="#coil/build">施工安裝</a>。</li>
<li><b>凝水量</b>：<code>m_cond = m_air × (W_in − W_out)</code>；原理分頁的計算器會算 kg/h，可用來檢查排水管徑。</li>
</ul>
</section>

<section><h3>資料中心乾盤管 vs 無塵室除濕盤管</h3>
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
</section>

<section><h3>常見設計錯誤</h3>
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
<p class="src">出處：AHRI Standard 410（Forced-Circulation Air-Cooling and Air-Heating Coils）；ASHRAE Standard 33（盤管測試方法）；ASHRAE Standard 62.1（凝水盤坡度、盤管壓降與可清洗性）；ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」「Air-Heating Coils」。面風速、排數、片距、管內流速為經驗值，以選型軟體與型錄為準。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>盤管多半隨空調箱（AHU / MAU / FWU / CRAH）一起送審，但盤管本身的選型報告要獨立核對，不可只看空調箱總表。</p>
<ul class="chk">
<li>盤管選型報告（每一具盤管一份），以<b>案場設計條件</b>輸出<small>進出風乾濕球、風量、面風速、排數、片距、迴路、水溫、水量、管內流速、空氣側與水側壓降、冷量（顯熱 / 全熱）</small></li>
<li>AHRI 410 認證（如規格要求），選型軟體版本須在認證範圍內</li>
<li>材質表：管材、管壁厚、鰭片材質與厚度、框架材質、塗層種類與施作方式</li>
<li>外型圖：尺寸、接管位置與口徑、排氣 / 洩水口、分片方式、抽換方向</li>
<li>凝水盤材質、坡度、排水口位置與口徑；擋水板型式</li>
<li>出廠試壓與測漏方式、試驗壓力、保壓時間<small>依規格</small></li>
<li>設計壓力 / 溫度等級</li>
</ul>
</section>

<section><h3>選型報告逐項核對</h3>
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
<div class="call std"><b>AHRI 410 是什麼</b>AHRI 410 規定冷卻 / 加熱盤管的性能額定方法，AHRI 認證計畫是由第三方抽測確認廠商選型軟體輸出的性能。測試方法依 ASHRAE Standard 33。送審時要確認：認證的是「選型軟體 + 盤管型式」，特殊塗層、特殊迴路或超出認證範圍的條件可能不在認證內。</div>
</section>

<section><h3>選型軟體報告怎麼讀</h3>
<ul>
<li><b>Air side</b>：EDB / EWB（進風乾濕球）、LDB / LWB（出風乾濕球）、face velocity、APD（空氣側壓降，看是 wet 還是 dry）。</li>
<li><b>Fluid side</b>：EWT / LWT、flow、tube velocity、WPD（水側壓降）、fluid type。</li>
<li><b>Geometry</b>：rows、FPI、fin type、circuiting、finned length / height、tube OD 與壁厚。</li>
<li><b>Warnings</b>：laminar flow、moisture carryover、velocity exceeded 等警示要逐條確認，有警示的報告不應核可。</li>
<li>核算：用報告數據自己驗算 <code>Q_air = m × (h_in − h_out)</code> 與 <code>Q_water = 1.163 × V × ΔT</code>，兩者應一致（報告內是同一個計算，不一致代表抄錯或條件不同）。</li>
</ul>
</section>

<section><h3>圖面與界面</h3>
<ul class="chk">
<li>接管方向與現場配管圖一致，逆流配置（冰水由出風側進）</li>
<li>盤管抽換空間與方向（側抽 / 前抽）在機房平面已保留</li>
<li>控制閥（二通 / 三通、口徑、Cv）、平衡閥、過濾器、溫度計、壓力錶、排氣與洩水位置有表示</li>
<li>凝水排水：每個凝水盤獨立存水彎、存水彎高度、間接排水口、排水管坡度</li>
<li>盤管上下游有檢修空間或檢修門（清洗、目視）</li>
<li>防凍（預熱盤管、低溫開關）位置與連鎖說明</li>
<li>控制電氣與 BMS 點位（出風溫度、閥位回授、凍結警報）<small>電氣部分請相關專業另行審查</small></li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>進風條件為室內狀態</td><td>選型報告進風條件與空調計算書之混合點不符，請貴公司依設計之進風乾濕球重新選型。</td></tr>
<tr><td>只附滿載、未附部分負載流速</td><td>本系統為變流量設計，請補充最低負載流量下之管內流速，並確認無層流警示。</td></tr>
<tr><td>面風速超過規格</td><td>冷卻盤管面風速 x.x m/s 超出規格上限，未見擋水板設計，請說明帶水防制方式或改選。</td></tr>
<tr><td>塗層施作方式不明</td><td>請說明盤管防蝕塗層為成形後整體塗裝或預塗鰭片，並提供塗層型錄及膜厚。</td></tr>
<tr><td>凝水存水彎未表示</td><td>未見凝水盤存水彎高度及排水方式，請依該段最大負壓補充設計，並於施工圖表示。</td></tr>
</tbody></table></div>
<p class="src">出處：AHRI Standard 410；ASHRAE Standard 33、Standard 62.1；ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」；業主方送審審查實務。面風速上限為常見規格值，依案場規範。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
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
</section>

<section><h3>進場與搬運</h3>
<ul>
<li>鰭片很軟，搬運時不可抓鰭片或集管；用原廠吊點或框架。</li>
<li>鰭片倒伏面積大時要求更換或原廠修整；少量倒伏用鰭片梳梳正（倒伏區等於堵住風道、加大壓降）。</li>
<li>出廠若充氮或乾燥空氣保壓，進場記錄壓力；管口封蓋保留到配管前。</li>
<li>工地存放要防塵、防雨；外氣段塗層盤管要防刮傷。</li>
</ul>
</section>

<section><h3>配管要點</h3>
<ul>
<li><b>逆流</b>：冰水由出風側（下游）集管進、進風側出；熱水加熱盤管同樣逆流。接反時冷量明顯下降。</li>
<li><b>獨立支撐</b>：集管接口不可承受管重與熱脹應力，銅集管很容易被拉裂。</li>
<li><b>閥組</b>：進出口關斷閥、過濾器、控制閥、平衡閥（或壓力無關型控制閥）、測壓孔、溫度計；盤管與閥組間留可拆段以便抽換。</li>
<li><b>排氣與洩水</b>：盤管高點設手動排氣閥、低點洩水閥；冬季可能結凍的盤管要能完全洩水（部分盤管需以壓縮空氣吹乾）。</li>
<li><b>異種金屬</b>：銅與鋼管連接處用絕緣接頭或依規格處理，避免電化學腐蝕。</li>
</ul>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 205" style="width:100%;min-width:520px;height:auto" role="img" aria-label="盤管下進上出逆流與上進下出積氣對比圖">
  <rect x="8" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：水側「下進上出」且與空氣「逆流」</text>
  <rect x="148" y="56" width="84" height="92" rx="6" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <text x="190" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">冰水盤管</text>
  <!-- 氣流左往右 -->
  <line x1="36" y1="102" x2="138" y2="102" stroke="var(--warn)" stroke-width="3"/><text x="84" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="var(--warn)">熱進風 →</text>
  <line x1="242" y1="102" x2="338" y2="102" stroke="var(--cold)" stroke-width="3"/><text x="292" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="var(--cold)">冷出風 →</text>
  <!-- 下進上出逆流 -->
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
<div class="call hold"><b>配管完成、保溫前</b>盤管連同閥組試壓合格並留紀錄；試壓壓力依規格，且不可超過盤管與閥件的設計壓力。</div>
</section>

<section><h3>凝水存水彎：負壓段水封高度</h3>
<p>盤管在風機上游（吸入段）時，凝水盤處為負壓。存水彎的設計常用以下原則 <span class="tag">經驗值</span>（各家 IOM 寫法略有不同，以原廠為準）：</p>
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
</section>

<section><h3>沖洗與清潔</h3>
<ul class="chk">
<li>管路沖洗時盤管進出口閥關閉、走臨時旁通，盤管不參與沖洗</li>
<li>沖洗合格後清理盤管前過濾器，才開盤管閥</li>
<li>試車前鰭片表面清潔（施工粉塵、保溫材碎屑），鰭片梳齊</li>
<li>凝水盤清除雜物，灌水確認坡度與排水順暢</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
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
<p class="src">出處：ASHRAE Standard 62.1（凝水盤與排水）；ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」；原廠空調箱 IOM 通則。存水彎水封餘裕為常見做法，依原廠 IOM。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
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
</section>

<section><h3>試車前條件</h3>
<ul class="chk">
<li>盤管試壓合格、系統充水並完成高點排氣</li>
<li>冰水 / 熱水系統已運轉，可提供設計水溫</li>
<li>盤管水量已由 TAB 調整至設計值（容許差依規格）</li>
<li>空調箱風量已初步調整，濾網為乾淨狀態並記錄初阻力</li>
<li>凝水盤存水彎已灌水，排水路徑通暢</li>
<li>溫度、濕度感測器已校正（出風溫度 / 露點感測器尤其重要）</li>
<li>控制閥行程、失效位置確認</li>
</ul>
</section>

<section><h3>性能量測步驟</h3>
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
</section>

<section><h3>系統功能測試</h3>
<ul class="chk">
<li>出風溫度（或露點）控制：設定值變更後控制閥反應、穩定時間與穩態誤差</li>
<li>控制閥全開 / 全關時流量與 BMS 回授一致；閥全關時無明顯內漏（出風溫度不再下降）</li>
<li>防凍：低溫開關動作時風機停機或外氣風門關閉、熱水閥全開、警報上傳</li>
<li>風機停機時冰水閥自動關閉</li>
<li>凝水溢流開關（如有）動作與警報</li>
<li>BMS 點位：進出風溫度、閥位、水溫、凍結警報逐點測試</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>冷量</dt><dd>在可取得的負載下，換算至設計條件不低於選型值；現場受負載與季節限制時，以熱平衡與趨勢確認為主</dd>
<dt>壓降</dt><dd>空氣側與水側實測壓降不高於選型報告（濕工況時空氣側壓降比乾工況高）</dd>
<dt>控制</dt><dd>出風溫度 / 露點維持在規格要求範圍（例如 ±0.5 K）<span class="tag">常見規格</span></dd>
<dt>排水</dt><dd>滿載除濕運轉下凝水盤無積水、無帶水、存水彎水封不被吸乾</dd>
<dt>文件</dt><dd>試壓紀錄、TAB 報告、性能量測紀錄、控制點位測試表</dd>
</dl>
<p class="src">出處：ASHRAE Standard 33（盤管測試方法與熱平衡）；AHRI Standard 410；ASHRAE Guideline 0（The Commissioning Process）；ASHRAE Standard 111（TAB 量測方法）。現場熱平衡容許差與控制精度為經驗值 / 常見規格。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常紀錄與趨勢指標</h3>
<dl class="spec">
<dt>空氣側壓降</dt><dd>盤管前後壓差；上升代表鰭片積塵或生物膜。濾網壓差同時要看，濾網破損時盤管會更快髒</dd>
<dt>盤管 approach</dt><dd>出風乾球 − 冰水供水溫度；在相同風量與水量下逐月上升，代表換熱變差（積塵、結垢、積氣）</dd>
<dt>水側 ΔT</dt><dd>ΔT 偏低（低 ΔT 症候群）常見原因：盤管髒、控制閥過大、三通閥旁通、設定值過低</dd>
<dt>閥位</dt><dd>閥長期接近 100% 仍達不到出風溫度 → 冷量不足；長期在 10% 以下 → 控制閥選太大、控制不穩</dd>
<dt>凝水</dt><dd>除濕盤管的凝水量（或凝水盤水位）可反映除濕量</dd>
</dl>
</section>

<section><h3>定期保養</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每月</td><td>凝水盤目視（積水、黏泥、生物膜）、存水彎水封、排水通暢；濾網壓差</td></tr>
<tr><td>每季</td><td>鰭片表面目視、空氣側壓降趨勢、控制閥動作、排氣閥</td></tr>
<tr><td>每年</td><td>鰭片清洗（依壓降趨勢可調整）、凝水盤清洗消毒、防凍裝置測試、保溫檢查</td></tr>
<tr><td>數年</td><td>水側化學清洗（依水質與 approach 趨勢）、塗層狀態檢查</td></tr>
</tbody></table></div>
<p>週期為一般建議 <span class="tag">經驗值</span>；ASHRAE/ACCA Standard 180 對盤管與凝水盤的檢查項目有表列，可作為保養合約依據。</p>
</section>

<section><h3>盤管清洗方法</h3>
<ul>
<li><b>方向</b>：從出風側往進風側沖洗（逆氣流方向），把灰塵推回進風面，不要推進深排。</li>
<li><b>壓力</b>：低壓水或低壓蒸汽，噴嘴垂直鰭片面；高壓水柱會壓倒鰭片 <span class="tag">依型錄</span>。</li>
<li><b>清潔劑</b>：用盤管專用中性或弱鹼清潔劑，避免強酸強鹼損傷鋁鰭與塗層；清洗後徹底沖淨。無塵室與資料中心要確認清潔劑不殘留揮發物。</li>
<li><b>深盤管</b>：8 排以上中間排很難洗乾淨，設計階段應分片並在中間留檢修空間。</li>
<li>清洗前後記錄空氣側壓降與 approach，作為效果驗證與下次排程依據。</li>
</ul>
</section>

<section><h3>故障排查表</h3>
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
</section>

<section><h3>防凍與季節操作</h3>
<ul>
<li>會低於 0 °C 的地區：外氣段盤管最危險。防凍措施依序是預熱盤管、低溫開關（盤管下游）、熱水閥失效全開、循環泵維持盤管內流動、或使用乙二醇。</li>
<li>停用季節的冷卻盤管：不能保證防凍時要完全洩水並吹乾，或充乙二醇。</li>
<li>台灣一般不結凍，但高山或寒流時外氣直進的 MAU 仍要確認；資料中心乾工況盤管長期無凝水，存水彎要定期補水。</li>
<li>冰水溫度重設（提高冰水溫度節能）前，要確認各盤管的除濕需求仍滿足。</li>
</ul>
<p class="src">出處：ASHRAE/ACCA Standard 180（Inspection and Maintenance of Commercial Building HVAC Systems）；ASHRAE Standard 62.1（凝水盤與可清洗性）；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。週期與清洗方法為經驗值，依原廠手冊。</p>
</section>`
});
