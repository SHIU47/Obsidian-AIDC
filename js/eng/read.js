/* 讀懂空氣線圖：工程分頁
   本章是空調基礎，不是單一設備。五個分頁轉成對應的工程實務：
   設計條件怎麼定、計算書的設計條件與狀態點怎麼審、溫濕度感測器怎麼裝、怎麼量測與校正、感測器漂移與量測錯誤。
   處理過程（混合、盤管、加濕除濕）的計算與審查見 js/eng/process.js。 */
HV.eng('read',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件分三組：室外、室內、海拔</h3>
<p>空氣線圖上的每一條過程線都從「設計條件」出發。設計條件一旦定錯，後面的負荷、盤管、加濕器、冰水溫度全部跟著錯，而且很少有人回頭檢查。設計階段要把下面三組條件寫成一張表，並標明出處。</p>
<dl class="spec">
<dt>室外設計條件</dt><dd>氣象站、資料版本、採用的累積頻率（0.4% / 1% / 2%、99.6% / 99%）或極端值，並寫明是哪一組「同時發生值」</dd>
<dt>室內設計條件</dt><dd>資料中心：IT 設備進風溫度與濕度（ASHRAE TC 9.9 等級）；無塵室：製程要求（URS）的溫度、濕度與容許變動；一般區：舒適空調條件</dd>
<dt>海拔 / 大氣壓</dt><dd>計算用的大氣壓 P（kPa）。所有 W、h、v 都要用同一個 P 計算</dd>
<dt>控制量</dt><dd>濕度用露點（DP）或絕對濕度（W）控制，還是用相對濕度（RH）控制；量測點在哪裡</dd>
</dl>
<div class="call tip"><b>先寫下「用途」再選條件</b>同一個氣象站有很多組設計值，沒有一組能同時代表最熱、最濕、焓最高。冷卻負荷、冷卻水塔、除濕、加熱加濕各自要用不同的那一組（見下一節）。</div>
</section>

<section><h3>室外設計條件：ASHRAE 氣候資料怎麼選</h3>
<p>ASHRAE Handbook—Fundamentals「Climatic Design Information」章提供各氣象站的設計值。累積頻率是「一年中超過此值的時數比例」：0.4% ≈ 35 h/年、1% ≈ 88 h/年、2% ≈ 175 h/年；冬季 99.6% / 99% 是「低於此值」的比例。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>用途</th><th>採用的設計值</th><th>說明</th></tr></thead>
<tbody>
<tr><td><b>冷卻負荷（顯熱為主）</b></td><td>冷卻 DB 與同時發生濕球 MCWB（0.4% / 1%）</td><td>一般空調、資料中心顯熱負荷。最高乾球出現時濕度通常不是最高</td></tr>
<tr><td><b>冷卻水塔、蒸發冷卻</b></td><td>蒸發 WB 與同時發生乾球 MCDB（0.4% / 1%）</td><td>冷卻水塔與絕熱冷卻的能力由濕球決定，見 <a href="#tower">冷卻水塔</a></td></tr>
<tr><td><b>除濕（外氣潛熱）</b></td><td>除濕 DP 與對應濕度比 HR、同時發生乾球 MCDB（0.4% / 1%）</td><td>MAU、外氣空調箱的除濕能力與最低出風露點要用這一組；它的 W 比冷卻 DB 那組高</td></tr>
<tr><td><b>外氣全熱</b></td><td>焓值（enthalpy）與同時發生乾球</td><td>外氣全熱負荷、焓值式外氣節能切換點</td></tr>
<tr><td><b>加熱、加濕</b></td><td>加熱 DB（99.6% / 99%）；加濕 DP 與 HR（99.6% / 99%）</td><td>冬季預熱盤管、加濕器容量</td></tr>
<tr><td><b>關鍵設施</b></td><td>極端年值（Extreme annual）與 n 年回歸值（n = 5 / 10 / 20 / 50 年）</td><td>資料中心散熱設備常以 n = 20 年極值或 0.4% 再加註說明 <span class="tag">依案場</span>；採用哪一個要寫明</td></tr>
</tbody></table></div>
<div class="call warn"><b>不要把 0.4% DB 與 0.4% WB 拼成一個點</b>兩者幾乎不會同時發生。把它們組成一個狀態點，得到的空氣焓值高於任何一組實際設計值，會讓外氣負荷與冷卻水塔一起被放大。這屬於「隱藏的裕度」，要和設備選型裕度一起算，不可以重複疊加。</div>
</section>

<section><h3>資料中心：ASHRAE TC 9.9 進風環境</h3>
<p>ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.（2021）規定的是 <b>IT 設備進風口</b>的空氣狀態，不是回風、不是機房平均。送風溫度、冷通道封閉與盤管設計都要回推到這個點，見 <a href="#containment">冷熱通道封閉</a>。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>範圍</th><th>乾球溫度</th><th>濕度</th><th>說明</th></tr></thead>
<tbody>
<tr><td><b>建議範圍（Recommended）</b></td><td>18–27 °C</td><td>露點 −9 °C 至 15 °C，且 RH ≤ 70%（5th ed.）</td><td>長期運轉的目標範圍。污染（腐蝕性氣體）較高的環境建議壓低濕度上限，依原文</td></tr>
<tr><td><b>A1 允許範圍</b></td><td>15–32 °C</td><td>依原表（同時以露點與 RH 限制）</td><td>企業級伺服器、儲存設備</td></tr>
<tr><td><b>A2 / A3 / A4 允許範圍</b></td><td>10–35 / 5–40 / 5–45 °C</td><td>依原表</td><td>依 IT 設備廠商宣告的等級</td></tr>
<tr><td><b>H1（高密度）</b></td><td>建議範圍較窄（18–22 °C）</td><td>依原表</td><td>5th ed. 新增，給高功率密度氣冷設備</td></tr>
</tbody></table></div>
<p>建議範圍的濕度上限是「露點 15 °C」與「RH 70%」兩條線取較嚴者：27 °C 時露點 15 °C 對應 RH 約 47.8%，露點先到；18 °C 時 RH 70% 對應露點約 12.5 °C，RH 先到。所以高溫進風的資料中心，濕度實際上由露點限制。</p>
<div class="call std"><b>引用要對版本</b>TC 9.9 各版的濕度範圍有改過（例如建議範圍 RH 上限由 60% 放寬到 70%）。送審與規格要寫清楚採用第幾版；高海拔另有允許上限的降額規定，依原文。液冷的水溫等級（W17–W45、W+）見 <a href="#cdu">CDU</a>。</div>
</section>

<section><h3>無塵室：溫濕度由製程決定</h3>
<ul>
<li><b>ISO 14644-1 只分粒子潔淨度等級</b>，不規定溫濕度。溫度、濕度與容許變動要從製程需求（URS）或業主規範取得。</li>
<li>半導體與面板廠常見 22–23 °C、40–45% RH，容許變動 ±0.5–1 K、±3–5% RH <span class="tag">經驗值</span>；黃光區常要求更嚴的溫度穩定度 <span class="tag">依案場</span>。</li>
<li>鋰電池乾燥房等低露點空間要求露點 −40 °C 以下，必須用轉輪除濕，見 <a href="#process">處理過程</a>。</li>
<li>常見分工：<b>MAU 控露點（濕度）與正壓，乾盤管 DCC 控溫度</b>，DCC 冰水溫度高於室內露點，所以不會結露（例：22 °C / 45% 露點約 9.5 °C）。見 <a href="#mau">MAU</a>、<a href="#dcc">DCC</a>。</li>
<li>溫濕度容許變動要同時寫出「量測位置」與「量測時間尺度」（瞬時值、5 分鐘平均、24 小時內），否則驗收時無法判定。</li>
</ul>
</section>

<section><h3>海拔修正：同樣 DB 與 RH，W 與 v 都變了</h3>
<p>大氣壓：<code>P [kPa] = 101.325 × (1 − 2.25577×10⁻⁵ × Z)^5.2559</code>（Z 為海拔，m；ASHRAE Handbook—Fundamentals 標準大氣）。下表以 26 °C、50% RH 計算（本站 psychro.js 實算）：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>海拔</th><th>P</th><th>W</th><th>h</th><th>v</th><th>10,000 CMH 的質量流率</th></tr></thead>
<tbody>
<tr><td>0 m</td><td>101.3 kPa</td><td>10.50 g/kg'</td><td>52.9 kJ/kg'</td><td>0.862 m³/kg'</td><td>3.22 kg/s</td></tr>
<tr><td>500 m</td><td>95.5 kPa</td><td>11.15 g/kg'</td><td>54.6 kJ/kg'</td><td>0.916 m³/kg'</td><td>3.03 kg/s</td></tr>
<tr><td>1,000 m</td><td>89.9 kPa</td><td>11.86 g/kg'</td><td>56.4 kJ/kg'</td><td>0.974 m³/kg'</td><td>2.85 kg/s</td></tr>
<tr><td>2,000 m</td><td>79.5 kPa</td><td>13.44 g/kg'</td><td>60.4 kJ/kg'</td><td>1.104 m³/kg'</td><td>2.52 kg/s</td></tr>
</tbody></table></div>
<p>1,000 m 時同 CMH 的質量流率少約 11%，風側顯熱能力也同比例下降。台灣多數廠址在低海拔，影響小；海外高原案場、或計算書直接套用海平面線圖時要特別注意。</p>
</section>

<section><h3>控制量：露點優先，RH 只做顯示</h3>
<p>RH 會隨溫度變動：22 °C / 45% 的空氣，溫度量測偏差 ±0.5 K，RH 就跟著變 ±1.4%；含水量其實沒變。濕度控制因此建議用<b>露點或絕對濕度</b>：</p>
<ul>
<li>MAU、外氣空調箱以<b>出風露點</b>控制除濕盤管與加濕器；室內再以實測露點修正出風露點設定值（串級控制）。</li>
<li>資料中心以進風露點與 RH 同時檢核 TC 9.9 範圍；多台機房空調不要各自用 RH 控濕（見 <a href="#process/ops">處理過程 · 維運</a>）。</li>
<li>防結露判斷只看「表面溫度 &lt; 空氣露點」：冰水管保溫、乾盤管冰水溫度、液冷管路與冷板都要以最嚴的室內露點設計，並留餘裕 <span class="tag">依案場</span>。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>除濕設備用冷卻 DB 那組室外條件選型</td><td>夏季高濕時段出風露點壓不下來，室內濕度超標</td><td>除濕能力用除濕 DP / HR 那組；顯熱用 DB / MCWB 那組，兩組都要檢核</td></tr>
<tr><td>0.4% DB 與 0.4% WB 拼成一個點</td><td>外氣負荷、冷卻水塔被放大，形成隱藏裕度</td><td>使用 ASHRAE 表中成對的同時發生值</td></tr>
<tr><td>氣象站或資料版本未寫明</td><td>無法覆核，不同版本數值不同</td><td>計算書寫出氣象站名稱、資料版本、累積頻率</td></tr>
<tr><td>資料中心用回風溫度當設計條件</td><td>IT 進風實際溫度未知，熱點無法發現</td><td>以 IT 進風溫度為設計與驗收基準</td></tr>
<tr><td>高海拔案場用海平面線圖</td><td>W、v 錯，風量與盤管能力不足</td><td>以案場大氣壓計算所有狀態點</td></tr>
<tr><td>濕度用 RH 控制</td><td>溫度一變濕度控制就跟著擺盪</td><td>以露點或 W 控制，RH 只做顯示</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Psychrometrics」（濕空氣性質、標準大氣壓公式）、「Climatic Design Information」（設計條件定義與累積頻率）；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.（2021）；ISO 14644-1（潔淨度等級）。無塵室溫濕度範圍為經驗值，依製程需求與業主規範。海拔表格以本站 js/core/psychro.js 實算。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>空氣線圖本身不是送審項目，但所有負荷計算書、空調箱選型、MAU 計算書都建立在它上面。審查時先確認「設計條件」與「狀態點」這兩層資料齊全。</p>
<ul class="chk">
<li>室外設計條件表：氣象站、資料版本、累積頻率或極端值、各用途採用哪一組<small>冷卻、除濕、冷卻水塔、加熱加濕分開列</small></li>
<li>室內設計條件表：各區溫度、濕度（RH 或露點）、容許變動、量測位置</li>
<li>海拔與計算用大氣壓</li>
<li>各空調箱 / MAU 的狀態點表（每點至少 DB、W 或 DP、h；附線圖）<small>過程計算的審查見 <a href="#process/review">處理過程 · 送審</a></small></li>
<li>計算軟體名稱與版本，以及軟體輸入條件列印</li>
<li>溫濕度感測器規格：型式、量測範圍、精度、輸出訊號、校正證明、安裝位置圖</li>
</ul>
</section>

<section><h3>設計條件核對</h3>
<ul class="chk">
<li>氣象站為案場最近或氣候最接近的站，資料版本寫明</li>
<li>累積頻率與規格一致（例如規格要求 0.4%，計算書不可用 1%）</li>
<li>使用的是 ASHRAE 表中成對的同時發生值，沒有把 0.4% DB 與 0.4% WB 拼成一點</li>
<li>除濕設備以除濕 DP / HR 條件檢核，冷卻水塔以 WB 條件檢核</li>
<li>資料中心進風條件引用 TC 9.9 的版本與等級（建議範圍 / A1–A4），量測點為 IT 進風</li>
<li>無塵室溫濕度與 URS 或業主規範一致，容許變動有寫量測位置與時間尺度</li>
<li>極端值或 n 年回歸值的採用依據寫明（資料中心散熱設備常見）</li>
</ul>
</section>

<section><h3>狀態點自洽檢查：任兩個性質就能驗算其他性質</h3>
<p>計算書上的狀態點常有「列了五個性質，但互相對不起來」的情形。用任兩個獨立性質（DB + RH、DB + DP、DB + W）算出其他值，與計算書比對：</p>
<ul class="chk">
<li>DB、RH、W、h 互相一致（同一大氣壓下）<small>例：海平面 26 °C / 50% 的 W 應為 10.5 g/kg'，若寫 12 g/kg' 就有問題</small></li>
<li>h ≈ 1.006·DB + W·(2501 + 1.86·DB)（W 以 kg/kg' 計），差異 &gt; 1 kJ/kg' 要查</li>
<li>沒有 RH &gt; 100% 的點（除非是霧區混合，應另外說明）</li>
<li>顯熱過程前後 W 不變、DP 不變</li>
<li>海拔不為 0 時，計算書的 W 與 v 確實用案場大氣壓計算</li>
<li>單位一致：g/kg' 與 gr/lb、kJ/kg' 與 Btu/lb、CMH 與 kg/s 不可混用</li>
</ul>
<div class="call tip"><b>覆核工具</b>可用本章「原理」分頁的互動線圖輸入 DB 與另一個性質，直接讀出其他性質；海拔滑桿可修正大氣壓。</div>
</section>

<section><h3>溫濕度儀表規格審查</h3>
<ul class="chk">
<li>溫度感測元件型式（RTD Pt100 / Pt1000、熱敏電阻）與精度等級<small>RTD 精度等級依 IEC 60751（Class A / B）</small></li>
<li>RH 感測器精度（全範圍與 0–90% 範圍分開列）、長期穩定度（每年漂移量）<span class="tag">依型錄</span></li>
<li>低露點空間（乾燥房）使用露點計，不可用一般 RH 感測器換算</li>
<li>關鍵控制迴路（MAU 出風露點、資料中心進風溫度、無塵室溫濕度）有備援感測器</li>
<li>外氣感測器有通風式防輻射罩</li>
<li>盤管出風、混合段溫度用平均式（averaging）感測器</li>
<li>出廠校正證明可追溯（ISO/IEC 17025 認可實驗室）</li>
<li>輸出訊號、量程設定與 BMS 點表一致<small>通訊與配線請弱電專業另行審查</small></li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>室外設計條件未寫來源</td><td>未見室外設計條件之氣象站、資料版本及累積頻率，請貴公司補充並說明各用途採用之設計值。</td></tr>
<tr><td>除濕能力用冷卻 DB 條件</td><td>外氣空調箱除濕能力係以冷卻乾球條件計算，請依除濕露點條件重新檢核出風露點。</td></tr>
<tr><td>狀態點性質互相不一致</td><td>狀態點 3 之 DB、RH 與 W 不相符（依 DB 與 RH 計算 W 應約 xx g/kg'），請查明並修正後續計算。</td></tr>
<tr><td>資料中心以回風溫度設計</td><td>請依 ASHRAE TC 9.9 以 IT 設備進風條件為設計基準，並說明採用之版本與等級。</td></tr>
<tr><td>未做海拔修正</td><td>案場海拔約 xx m，請以案場大氣壓重新計算風量與盤管能力。</td></tr>
<tr><td>RH 感測器用於低露點空間</td><td>本區露點要求低於一般 RH 感測器之有效範圍，請改提露點計規格。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Psychrometrics」「Climatic Design Information」；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.；IEC 60751（工業用白金電阻溫度計）；ISO/IEC 17025（校正實驗室能力）。業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序：感測器最後裝、最先校</h3>
<ol class="flow">
<li><b>送審核可</b>感測器規格、安裝位置圖、點表核可</li>
<li><b>進場檢查</b>型號、量程、序號與校正證明一致，校正日期在有效期內</li>
<li><b>預埋與管線</b>套管、配線管、風管開孔位置先做；感測器本體暫不裝</li>
<li><b>裝修與清潔完成後安裝</b>油漆、粉塵、溶劑作業結束後才裝 RH 感測器</li>
<li><b>配線與點位測試</b>點對點測試（point-to-point），確認量程與單位</li>
<li><b>現場比對</b>以可追溯的參考儀器比對（見「測試試車」分頁）</li>
</ol>
<div class="call hold"><b>安裝 RH 感測器前</b>室內裝修、油漆與清潔作業完成，或感測器已加防護罩。電容式 RH 感測元件受粉塵、溶劑蒸氣污染後會永久漂移。</div>
</section>

<section><h3>感測器類型與適用範圍</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>類型</th><th>量測</th><th>特性</th><th>適用</th></tr></thead>
<tbody>
<tr><td><b>白金電阻 RTD（Pt100 / Pt1000）</b></td><td>溫度</td><td>穩定、線性好；精度依 IEC 60751 等級</td><td>風管、室內、水溫；關鍵控制迴路</td></tr>
<tr><td><b>熱敏電阻（NTC）</b></td><td>溫度</td><td>靈敏、便宜，非線性，範圍窄</td><td>一般室內、末端設備</td></tr>
<tr><td><b>電容式高分子 RH</b></td><td>RH（多與溫度一體）</td><td>最常見；高濕與污染環境會漂移，接近飽和時易失準</td><td>室內、風管、外氣</td></tr>
<tr><td><b>冷鏡式露點計（chilled mirror）</b></td><td>露點</td><td>直接量露點，精度高、價格高、需保養鏡面</td><td>參考儀器、MAU 關鍵出風露點</td></tr>
<tr><td><b>氧化鋁 / 陶瓷露點感測器</b></td><td>低露點</td><td>適合很低露點</td><td>乾燥房、轉輪除濕出風</td></tr>
</tbody></table></div>
<p>RH 感測器精度一般在 ±2–3% RH 等級 <span class="tag">依型錄</span>。由 RH 換算露點會放大誤差：22 °C / 45% 時 ±2% RH 約等於露點 ±0.7 K。控制要求露點 ±0.5 K 以內時，一般 RH 感測器不夠用。</p>
</section>

<section><h3>室內、機房與無塵室的安裝位置</h3>
<ul>
<li><b>避開</b>：送風口氣流直吹、日照、照明與設備散熱面、外牆內側、門口、靜滯角落。</li>
<li><b>一般室內</b>：代表性工作區高度 <span class="tag">依規格</span>，不要裝在柱子背後或櫃子之間。</li>
<li><b>資料中心</b>：感測點在 IT 進風面（冷通道），常見在機櫃前門上、中、下設點 <span class="tag">經驗值</span>；熱通道另設回風點供控制參考。見 <a href="#containment">冷熱通道封閉</a>。</li>
<li><b>無塵室</b>：依驗證計畫設在製程區代表位置；DCC 出風口、FFU 正下方的局部氣流會偏離平均值，位置要事先在圖上核可。</li>
<li>每個控制區至少一支控制用感測器；關鍵區另設備援，並在 BMS 比對兩支差值。</li>
</ul>
</section>

<section><h3>風管內感測器：插入深度與平均式</h3>
<ul>
<li><b>插入式</b>：探頭位於風管斷面中央區域，避開管壁邊界層；開孔要密封，避免吸入外部空氣。</li>
<li><b>平均式（averaging）</b>：盤管出風、混合段的溫度常有分層，用毛細管或多點平均元件橫跨整個斷面布置，不可只用單點。</li>
<li><b>盤管出風濕度</b>：盤管後方接近飽和且可能帶水滴，RH 感測器容易卡在 100%；需要量露點時建議用露點計，或量混合均勻後的送風點。</li>
<li><b>加濕器下游</b>：感測器要在加濕吸收距離之後（依加濕器型錄），太近會量到未吸收的水氣而誤判；加濕高限（high-limit）感測器依原廠位置。</li>
<li><b>風機下游送風點</b>：在風機與彎頭之後氣流混合處，才能代表送風狀態（含風機溫升）。</li>
</ul>
</section>

<section><h3>外氣感測器：防輻射與避開熱源</h3>
<ul>
<li>使用<b>通風式防輻射罩</b>，避免日照讓溫度偏高、RH 偏低。</li>
<li>避開排氣口、冷卻水塔與乾式冷卻器的排熱氣流、冷凝機組出風、屋頂受日照的地面與牆面。</li>
<li>資料中心以外氣溫濕度決定自然冷卻切換與冷卻水塔控制，常設多支外氣感測器取中位數或比對，任一支異常時發出警報 <span class="tag">經驗值</span>。</li>
<li>位置要方便日後校正與清潔（防輻射罩積塵、蜘蛛網會影響通風）。</li>
</ul>
</section>

<section><h3>配線、BMS 點位與校正前置作業</h3>
<ul>
<li>類比訊號用屏蔽雙絞線、單端接地，與動力電纜分開配管；長距離優先用 4–20 mA 或數位通訊。配線與接地細節請弱電專業另行審查。</li>
<li>感測器量程與 BMS 換算（scaling）一致，例如 0–100% RH 對應 4–20 mA；露點若在 BMS 計算，確認使用的大氣壓與公式。</li>
<li>每支感測器建立履歷：位置編號、型號、序號、校正日期、校正值，作為試車與維運的基準。</li>
<li>感測器安裝後到試車前若仍有粉塵作業，保留防護罩並在試車前移除。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>RH 感測器在油漆、粉塵作業時已安裝</td><td>元件污染，長期漂移，需更換</td></tr>
<tr><td>外氣感測器無防輻射罩或裝在南向牆面</td><td>白天溫度偏高、RH 偏低，自然冷卻切換錯誤</td></tr>
<tr><td>盤管出風用單點溫度</td><td>分層造成控制偏差、局部結凍</td></tr>
<tr><td>感測器裝在送風口正前方</td><td>室內讀值偏低，系統以為已達設定而減少冷量</td></tr>
<tr><td>加濕器下游感測器太近</td><td>讀值偏高、加濕量不足；或高限誤動作</td></tr>
<tr><td>BMS 量程設定與感測器不一致</td><td>讀值整體偏移，試車時才發現</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Measurement and Instruments」；IEC 60751；感測器原廠安裝手冊通則。安裝高度、外氣感測器數量為經驗值，依規格與業主規範。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（溫濕度量測與感測器）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠</b></td><td>感測器出廠校正證明（可追溯）</td><td>製造商 / 校正實驗室</td></tr>
<tr><td><b>L2 到場</b></td><td>型號、量程、序號、校正有效期核對</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單點測試</b></td><td>點對點測試、量程與單位、現場與參考儀器比對</td><td>控制廠商，CxA 抽驗</td></tr>
<tr><td><b>L4 功能測試</b></td><td>以感測器為輸入的控制迴路（露點控制、外氣切換、加濕高限）</td><td>控制廠商 + 承包商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>滿載或季節條件下的溫濕度驗收、長時間趨勢</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>完整流程見 <a href="#flowcx">Commissioning L1–L5</a>、<a href="#flowtab">TAB</a>（規劃中章節）。</p>
</section>

<section><h3>量測儀器與精度</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>儀器</th><th>量測</th><th>使用要點</th></tr></thead>
<tbody>
<tr><td><b>通風式乾濕球計（aspirated psychrometer）</b></td><td>DB、WB</td><td>濕球紗布乾淨並用蒸餾水；通過濕球的風速要足夠（約 3–5 m/s <span class="tag">經驗值</span>）；不適合低於 0 °C 或很乾的空氣</td></tr>
<tr><td><b>冷鏡式露點計</b></td><td>DP</td><td>最適合當參考儀器；鏡面污染會偏差，量測前檢查</td></tr>
<tr><td><b>手持電容式溫濕度計</b></td><td>DB、RH</td><td>方便但反應慢，換位置後要等讀值穩定；近飽和區精度下降</td></tr>
<tr><td><b>RTD / 熱電偶溫度探棒</b></td><td>DB</td><td>風管斷面多點量測（traverse）；注意輻射與探棒自熱</td></tr>
</tbody></table></div>
<p>量測方法依 ASHRAE Standard 41.1（溫度量測）與 41.6（濕度量測）；儀器精度依型錄與校正證明。參考儀器的精度應明顯優於被測感測器，常見要求約 4 倍 <span class="tag">經驗值</span>。</p>
</section>

<section><h3>校正與追溯</h3>
<ul class="chk">
<li>參考儀器有有效的校正證明，由 ISO/IEC 17025 認可實驗室出具（台灣常見為 TAF 認可）</li>
<li>校正證明列出校正點、量測不確定度、校正日期；校正點涵蓋實際使用範圍</li>
<li>校正有效期在試車期間內（常見 1 年 <span class="tag">經驗值</span>）</li>
<li>被測感測器的出廠校正證明與序號對應</li>
<li>現場比對紀錄：位置、時間、參考值、感測器值、差值、是否調整</li>
</ul>
</section>

<section><h3>現場比對步驟</h3>
<ol class="flow">
<li><b>穩定條件</b>系統運轉且溫濕度穩定（例如 15 分鐘內變化很小），避開加濕器或盤管剛動作的時段</li>
<li><b>參考儀器就位</b>探頭放在感測器旁邊同一氣流中，等參考儀器讀值穩定</li>
<li><b>同時讀值</b>同時記錄 BMS 讀值與參考值，至少讀三次取平均</li>
<li><b>判定</b>差值與規格容許誤差比較 <span class="tag">依規格</span>；露點由 RH 換算時要一併算出換算誤差</li>
<li><b>調整與複測</b>超差時在感測器或 BMS 端做偏移修正，修正後複測並記錄修正量</li>
</ol>
<div class="call warn"><b>近飽和點不要用 RH 比對</b>盤管出風接近 100% RH 時，RH 感測器與手持儀器都不準；此處改用露點計或在下游混合後的位置比對。</div>
</section>

<section><h3>TAB 中的空氣狀態量測</h3>
<ul>
<li>每個狀態點量兩個獨立性質（DB + DP 最可靠，DB + RH 次之），其他性質用線圖計算。</li>
<li>盤管前後、混合段溫度有分層時，以斷面多點量測取平均，不要只量一點。</li>
<li>盤管正下游有水滴時探頭會被打濕，讀值接近 100%，要往下游移或改用露點計。</li>
<li>量測同時記錄風量（風管 traverse）與大氣壓，才能換算質量流率與焓差。</li>
<li>空氣側焓差推算冷量、與水側比對的方法見 <a href="#process/test">處理過程 · 試車</a>。</li>
</ul>
</section>

<section><h3>驗收量測點</h3>
<ul class="chk">
<li>資料中心：IT 進風溫度與露點在 TC 9.9 採用的範圍內，量測點涵蓋機櫃上、中、下與通道端部</li>
<li>無塵室：溫濕度量測點、點數與時間依驗證計畫與 ISO 14644-3 的溫濕度測試方法，結果在 URS 容許變動內</li>
<li>MAU / 外氣空調箱出風露點在設定值容許範圍內，並記錄當時室外條件</li>
<li>外氣感測器讀值與附近氣象站或參考儀器同時段比對合理</li>
<li>BMS 顯示單位、小數位數、警報上下限與規格一致</li>
<li>長時間趨勢（至少涵蓋日夜變化）顯示控制穩定、無擺盪</li>
</ul>
<p class="src">出處：ASHRAE Standard 41.1（Standard Method for Temperature Measurement）、41.6（Standard Method for Humidity Measurement）；ASHRAE Handbook—Fundamentals「Measurement and Instruments」；ASHRAE Guideline 0（The Commissioning Process）；ISO 14644-3（潔淨室測試方法）；ISO/IEC 17025。風速、精度比與校正週期為經驗值，依規格。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常紀錄：把 BMS 資料畫回線圖</h3>
<p>溫濕度讀值單看數字很難發現問題。把同一時刻的外氣、混合、盤管出風、送風、室內各點畫在空氣線圖上，過程線的形狀不對就代表感測器或設備有問題：</p>
<ul>
<li>顯熱過程（加熱、乾盤管）前後 W 應相同；若讀值顯示 W 變了，至少有一支濕度感測器不準。</li>
<li>室內露點應接近送風露點加上室內潛熱造成的增量；室內露點低於送風露點，代表感測器有誤。</li>
<li>盤管出風點不可能在飽和線外；落在霧區代表量測錯誤。</li>
<li>備援感測器兩支的差值做成趨勢，差值逐月擴大就是漂移的訊號。</li>
</ul>
</section>

<section><h3>感測器漂移與定期校正</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>建議週期</th><th>說明</th></tr></thead>
<tbody>
<tr><td>BMS 讀值合理性檢查</td><td>每日 / 每週</td><td>備援差值、線圖自洽、外氣與氣象站比對</td></tr>
<tr><td>關鍵 RH / 露點感測器比對</td><td>每季至每半年</td><td>MAU 出風露點、無塵室、資料中心進風</td></tr>
<tr><td>一般 RH 感測器校正或更換</td><td>每年</td><td>電容式 RH 每年有漂移量 <span class="tag">依型錄</span>；高濕、污染環境漂移更快</td></tr>
<tr><td>溫度感測器比對</td><td>每年</td><td>RTD 很穩定，主要查接線、量程與安裝位置</td></tr>
<tr><td>參考儀器送校</td><td>每年</td><td>送 ISO/IEC 17025 認可實驗室</td></tr>
<tr><td>外氣防輻射罩清潔</td><td>每季</td><td>積塵、蛛網、鳥巢會降低通風</td></tr>
</tbody></table></div>
<p>以上週期為 <span class="tag">經驗值</span>，以原廠手冊、業主規範與實際漂移紀錄調整。漂移明顯的位置要檢討是否環境不適合（例如長期接近飽和）。</p>
</section>

<section><h3>常見量測錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td>盤管出風 RH 長期顯示 100%</td><td>電容式感測器在飽和區結露、元件被水滴打濕</td><td>改量露點或移到下游；感測器乾燥後是否恢復</td></tr>
<tr><td>外氣溫度白天比氣象站高很多</td><td>日照輻射、防輻射罩失效、附近排熱</td><td>防輻射罩、周邊排氣與冷卻水塔排氣方向</td></tr>
<tr><td>室內溫度讀值比實際低</td><td>感測器在送風氣流中</td><td>感測器位置與送風口距離</td></tr>
<tr><td>濕度讀值逐月偏移</td><td>RH 元件老化或污染</td><td>與參考儀器比對、備援差值趨勢</td></tr>
<tr><td>BMS 計算的露點與實測不同</td><td>BMS 公式或大氣壓設定錯、溫度與 RH 取自不同位置</td><td>露點計算方式、兩支感測器是否同點</td></tr>
<tr><td>讀值固定不變或跳到量程上下限</td><td>斷線、量程設定錯、輸入模組故障</td><td>配線、BMS 量程、4–20 mA 電流值</td></tr>
</tbody></table></div>
<div class="call warn"><b>先懷疑感測器，再懷疑設備</b>控制系統依感測器動作。感測器偏 1–2 K 或幾個 % RH，就足以讓冰水閥、加濕器長期多做或少做。調整設備前先用參考儀器確認讀值。</div>
</section>

<section><h3>結露風險管理</h3>
<ul>
<li>判斷依據只有一個：<b>表面溫度是否低於周圍空氣露點</b>。冰水管、閥件、乾盤管、液冷管路、冷板都適用。</li>
<li>例：26 °C / 60% 的空氣露點約 17.6 °C，12 °C 的未保溫冰水管必定結露；保溫外表面溫度要高於露點。</li>
<li>資料中心高溫冰水（乾盤管）若室內露點上升（例如外氣滲入、加濕失控），盤管會開始結露，滴水盤與漏水偵測要能處理。</li>
<li>冬季或除濕不足時段，以露點趨勢預警，不要等到滴水才處理。</li>
</ul>
</section>

<section><h3>季節與特殊狀況</h3>
<ul>
<li><b>夏季高濕</b>：外氣露點接近或超過設計值時，確認 MAU 出風露點是否守得住；守不住時先查冰水溫度與流量（見 <a href="#process/ops">處理過程 · 維運</a>）。</li>
<li><b>冬季乾燥</b>：資料中心濕度過低時注意靜電；TC 9.9 建議範圍下限為露點 −9 °C。</li>
<li><b>颱風、豪雨</b>：外氣感測器淋濕或被遮蔽，讀值異常時暫停以外氣為依據的自動切換。</li>
<li><b>長期停機後</b>：RH 感測器先比對再恢復自動控制。</li>
</ul>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Psychrometrics」「Measurement and Instruments」；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.；ASHRAE/ACCA Standard 180（商用建築 HVAC 檢查與保養）。校正週期為經驗值，依原廠手冊與業主規範。</p>
</section>`
});
