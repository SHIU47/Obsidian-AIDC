/* 讀懂空氣線圖：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('read',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>設計條件分三組</b>室外氣象（依用途選成對值）、室內基準（TC 9.9 或 URS）和海拔大氣壓，缺一不可。</div>
  <div><b>不能拼湊極端值</b>0.4% 乾球和 0.4% 濕球幾乎不會同時發生，硬湊會藏進裕度、放大負荷。</div>
  <div><b>用露點控制，RH 只顯示</b>RH 會隨溫度大幅變動，精密濕度控制要以露點（DP）或含濕量（W）為基準。</div>
</div>

<div class="nums">
  <div class="num"><b>0.4% ≈ 35 h/年</b><span>冷卻設計累積頻率</span><small>1% 約 88 h、2% 約 175 h（ASHRAE Fundamentals）</small></div>
  <div class="num"><b>18–27 °C</b><span>TC 9.9 建議進風乾球</span><small>露點 −9 至 15 °C、RH ≤ 70%（ASHRAE TC 9.9）</small></div>
  <div class="num"><b>101.3 → 89.9 kPa</b><span>0 m 到 1,000 m 大氣壓</span><small>質量流率減少約 11%（ASHRAE Fundamentals）</small></div>
  <div class="num"><b>±0.5 K → ±1.4%</b><span>溫度誤讀對 RH 影響</span><small>22 °C / 45% RH 基準（經驗值）</small></div>
</div>

<section><h3>設計條件分三組：室外、室內、海拔</h3>
<p class="gist">空氣線圖上每一條過程線，都從室外、室內和海拔大氣壓三組基準出發，缺一不可。</p>
${HV.fig.layers([
  {t:'室外設計條件', sub:'氣象站 · 版次 · 成對同時發生值', color:'var(--brand)'},
  {t:'室內設計條件', sub:'TC 9.9 進風 / 無塵室 URS', color:'var(--cold)'},
  {t:'海拔與大氣壓', sub:'統一 P 計算所有 W, h, v', color:'var(--ok)'}
],{label:'空氣線圖設計條件三層基準'})}
<details class="more"><summary>展開：三組設計條件明細與控制量定義</summary>
<dl class="spec">
<dt>室外設計條件</dt><dd>氣象站、資料版本、採用的累積頻率（0.4% / 1% / 2%、99.6% / 99%）或極端值，並寫明是哪一組「同時發生值」</dd>
<dt>室內設計條件</dt><dd>資料中心：IT 設備進風溫度與濕度（ASHRAE TC 9.9 等級）；無塵室：製程要求（URS）的溫度、濕度與容許變動；一般區：舒適空調條件</dd>
<dt>海拔 / 大氣壓</dt><dd>計算用的大氣壓 P（kPa）。所有 W、h、v 都要用同一個 P 計算</dd>
<dt>控制量</dt><dd>濕度用露點（DP）或絕對濕度（W）控制，還是用相對濕度（RH）控制；量測點在哪裡</dd>
</dl>
<div class="call tip"><b>先寫下「用途」再選條件</b>同一個氣象站有很多組設計值，沒有一組能同時代表最熱、最濕、焓最高。冷卻負荷、冷卻水塔、除濕、加熱加濕各自要用不同的那一組。</div>
</details>
</section>

<section><h3>室外設計條件：ASHRAE 氣候資料怎麼選</h3>
<p class="gist">顯熱冷卻看 DB/MCWB、水塔看 WB/MCDB、除濕看 DP/HR；不能把 0.4% 乾球和濕球拼成一點。</p>
${HV.fig.compare(
  {ok:false, title:'錯誤拼湊極端點', lines:['把 0.4% DB 與 0.4% WB 拼成一點','兩者幾乎不同時發生，焓值失真偏高','外氣負荷與冷卻水塔被重複放大','形成說不清楚的「隱藏裕度」']},
  {ok:true, title:'依用途選同時發生值', lines:['顯熱冷卻：冷卻 DB + MCWB','水塔／蒸發：蒸發 WB + MCDB','MAU 除濕：除濕 DP / HR + MCDB','關鍵設施明寫極值或 n 年回歸值']},
  {label:'ASHRAE 室外設計條件選取對照'}
)}
<details class="more"><summary>展開：六大用途之 ASHRAE 室外條件對照表</summary>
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
</details>
</section>

<section><h3>室內設計條件：資料中心 TC 9.9 與無塵室 URS</h3>
<p class="gist">資料中心以 IT 進風為基準（高溫區受露點 15 °C 限制）；無塵室溫濕度依製程 URS，並寫明位置和時間尺度。</p>
<details class="more"><summary>展開：TC 9.9 5th ed. 各等級範圍與無塵室溫濕度分工</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>範圍</th><th>乾球溫度</th><th>濕度</th><th>說明</th></tr></thead>
<tbody>
<tr><td><b>建議範圍（Recommended）</b></td><td>18–27 °C</td><td>露點 −9 °C 至 15 °C，且 RH ≤ 70%（5th ed.）</td><td>長期運轉的目標範圍。污染（腐蝕性氣體）較高的環境建議壓低濕度上限，依原文</td></tr>
<tr><td><b>A1 允許範圍</b></td><td>15–32 °C</td><td>依原表（同時以露點與 RH 限制）</td><td>企業級伺服器、儲存設備</td></tr>
<tr><td><b>A2 / A3 / A4 允許範圍</b></td><td>10–35 / 5–40 / 5–45 °C</td><td>依原表</td><td>依 IT 設備廠商宣告的等級</td></tr>
<tr><td><b>H1（高密度）</b></td><td>建議範圍較窄（18–22 °C）</td><td>依原表</td><td>5th ed. 新增，給高功率密度氣冷設備</td></tr>
</tbody></table></div>
<p>建議範圍的濕度上限是「露點 15 °C」與「RH 70%」兩條線取較嚴者：27 °C 時露點 15 °C 對應 RH 約 47.8%，露點先到；18 °C 時 RH 70% 對應露點約 12.5 °C，RH 先到。見 <a href="#containment">冷熱通道封閉</a> 與 <a href="#cdu">CDU</a>。</p>
<div class="call std"><b>引用要對版本</b>TC 9.9 各版的濕度範圍有改過（例如建議範圍 RH 上限由 60% 放寬到 70%）。送審與規格要寫清楚採用第幾版；高海拔另有允許上限的降額規定，依原文。</div>
<ul>
<li><b>ISO 14644-1 只分粒子潔淨度等級</b>，不規定溫濕度。溫度、濕度與容許變動要從製程需求（URS）或業主規範取得。</li>
<li>半導體與面板廠常見 22–23 °C、40–45% RH，容許變動 ±0.5–1 K、±3–5% RH <span class="tag">經驗值</span>；黃光區常要求更嚴的溫度穩定度 <span class="tag">依案場</span>。</li>
<li>鋰電池乾燥房等低露點空間要求露點 −40 °C 以下，必須用轉輪除濕，見 <a href="#process">處理過程</a>。</li>
<li>常見分工：<b>MAU 控露點（濕度）與正壓，乾盤管 DCC 控溫度</b>，DCC 冰水溫度高於室內露點，所以不會結露（例：22 °C / 45% 露點約 9.5 °C）。見 <a href="#mau">MAU</a>、<a href="#dcc">DCC</a>。</li>
<li>溫濕度容許變動要同時寫出「量測位置」與「量測時間尺度」（瞬時值、5 分鐘平均、24 小時內），否則驗收時無法判定。</li>
</ul>
</details>
</section>

<section><h3>海拔修正與控制量選擇（露點優先）</h3>
<p class="gist">海拔 1,000 m 時質量流率少約 11%，要用當地大氣壓計算；濕度控制用露點，不用容易受溫度影響的 RH。</p>
${HV.fig.bars([
  ['0 m (101.3 kPa)', 3.22, 'var(--brand)'],
  ['500 m (95.5 kPa)', 3.03, 'var(--cold)'],
  ['1,000 m (89.9 kPa)', 2.85, 'var(--warn)'],
  ['2,000 m (79.5 kPa)', 2.52, 'var(--hot)']
],{unit:'kg/s', label:'海拔對 10,000 CMH 質量流率之影響（26 °C / 50% RH）'})}
<div class="call memo"><b>露點控制口訣</b>「控露點、顯 RH」——溫度波動 ±0.5 K 就讓 RH 假跳 ±1.4%，含水量其實沒變；MAU 與防結露判斷一律以露點為準。</div>
<details class="more"><summary>展開：海拔修正性質表、大氣壓公式與露點串級控制</summary>
<p>大氣壓：<code>P [kPa] = 101.325 × (1 − 2.25577×10⁻⁵ × Z)^5.2559</code>（Z 為海拔，m；ASHRAE Handbook—Fundamentals 標準大氣）。下表以 26 °C、50% RH 計算（本站 psychro.js 實算）：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>海拔</th><th>P</th><th>W</th><th>h</th><th>v</th><th>10,000 CMH 的質量流率</th></tr></thead>
<tbody>
<tr><td>0 m</td><td>101.3 kPa</td><td>10.50 g/kg'</td><td>52.9 kJ/kg'</td><td>0.862 m³/kg'</td><td>3.22 kg/s</td></tr>
<tr><td>500 m</td><td>95.5 kPa</td><td>11.15 g/kg'</td><td>54.6 kJ/kg'</td><td>0.916 m³/kg'</td><td>3.03 kg/s</td></tr>
<tr><td>1,000 m</td><td>89.9 kPa</td><td>11.86 g/kg'</td><td>56.4 kJ/kg'</td><td>0.974 m³/kg'</td><td>2.85 kg/s</td></tr>
<tr><td>2,000 m</td><td>79.5 kPa</td><td>13.44 g/kg'</td><td>60.4 kJ/kg'</td><td>1.104 m³/kg'</td><td>2.52 kg/s</td></tr>
</tbody></table></div>
<ul>
<li>MAU、外氣空調箱以<b>出風露點</b>控制除濕盤管與加濕器；室內再以實測露點修正出風露點設定值（串級控制）。</li>
<li>資料中心以進風露點與 RH 同時檢核 TC 9.9 範圍；多台機房空調不要各自用 RH 控濕（見 <a href="#process/ops">處理過程 · 維運</a>）。</li>
<li>防結露判斷只看「表面溫度 &lt; 空氣露點」：冰水管保溫、乾盤管冰水溫度、液冷管路與冷板都要以最嚴的室內露點設計，並留餘裕 <span class="tag">依案場</span>。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">常見錯誤：用冷卻用的乾球條件選除濕設備、把回風當資料中心基準、用 RH 控制濕度。</p>
<div class="trap">
  <div><b>錯誤</b>用冷卻乾球（DB / MCWB）那一組室外條件來選型 MAU 除濕盤管。</div>
  <div><b>後果</b>夏季高濕時段外氣含水量高於設計點，出風露點壓不下來導致室內超濕。</div>
  <div><b>正確</b>除濕能力必須用除濕露點（DP / HR）條件檢核，顯熱才用 DB / MCWB。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>資料中心用回風溫度當設計條件，或直接以 RH 控制多台空調除濕加濕。</div>
  <div><b>後果</b>IT 進風熱點被掩蓋，且溫度一變 RH 就跟著擺盪造成空調互相打架。</div>
  <div><b>正確</b>以 IT 進風溫度（TC 9.9）為設計基準，濕度改以露點或 W 控制。</div>
</div>
<details class="more"><summary>展開：完整六項常見設計錯誤與正確做法對照表</summary>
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
</details>
</section>

<div class="recall"><p>為什麼不能把氣象站的 0.4% 乾球（DB）與 0.4% 濕球（WB）直接拼成同一個設計狀態點？</p><div>兩者幾乎不會同時發生，拼湊出的焓值會高於任何實際發生工況，導致外氣負荷與冷卻水塔選型被過度放大，形成隱藏的重複裕度。</div></div>
<div class="recall"><p>海拔 1,000 m 的廠房若直接套用海平面空氣線圖設計空調風量，會造成什麼誤差？</p><div>1,000 m 大氣壓降至 89.9 kPa，相同 CMH 風量的空氣質量流率少約 11%，風側顯熱能力也會同比例下降。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>室外條件依用途選成對同時發生值（顯熱看 DB、水塔看 WB、除濕看 DP），不可拼湊。</li>
<li>資料中心以 IT 設備進風口（TC 9.9）為準，高溫進風時濕度主要由露點 15 °C 限制。</li>
<li>無塵室 ISO 14644-1 不定溫濕度，須從 URS 取得並寫明量測位置與時間尺度。</li>
<li>海拔 1,000 m 質量流率少約 11%，高原案場所有狀態點須用當地大氣壓重算。</li>
<li>濕度控制優先採用露點（DP）或絕對濕度（W），RH 只作顯示與檢核用。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals；ASHRAE TC 9.9 5th ed.（2021）；ISO 14644-1。海拔表以本站 psychro.js 實算。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>條件和點位兩層都查</b>審負荷和空調箱前，先核氣象站版次、累積頻率和成對的同時發生值。</div>
  <div><b>兩點就能驗算全表</b>任取乾球加 RH（或露點、W）反算比焓和 W，差超過 1 kJ/kg′ 就退回重查。</div>
  <div><b>低露點不能用 RH 計</b>乾燥房這類低露點空間要用專用露點計，關鍵迴路要有備援，並附 17025 校正證明。</div>
</div>

<div class="nums">
  <div class="num"><b>&gt; 1 kJ/kg'</b><span>焓值驗算異常門檻</span><small>h ≈ 1.006·DB + W·(2501+1.86·DB)（換算常數）</small></div>
  <div class="num"><b>10.5 g/kg'</b><span>26 °C / 50% 海平面 W</span><small>用於快速抽查狀態點自洽（換算常數）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">送審計算書要附完整設計條件表、各設備狀態點線圖、軟體輸入列印和感測器規格。</p>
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
<p class="gist">依序確認氣象站版次、累積頻率是否一致、成對同時發生值，以及 IT 進風或 URS 基準。</p>
${HV.fig.flow([
  {t:'氣象站與版次', sub:'寫明站名與資料年份'},
  {t:'累積頻率一致', sub:'如 0.4% 不可降用 1%'},
  {t:'成對同時發生值', sub:'顯熱/除濕/水塔分開'},
  {t:'室內基準一致', sub:'TC 9.9 進風或 URS'}
],{label:'設計條件送審四步核對'})}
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
<p class="gist">同一大氣壓下，任兩個獨立性質就能鎖定其他值，可以快速抓出單位混用或人為湊數。</p>
<ul class="chk">
<li>DB、RH、W、h 互相一致（同一大氣壓下）<small>例：海平面 26 °C / 50% 的 W 應為 10.5 g/kg'，若寫 12 g/kg' 就有問題</small></li>
<li>h ≈ 1.006·DB + W·(2501 + 1.86·DB)（W 以 kg/kg' 計），差異 &gt; 1 kJ/kg' 要查</li>
<li>沒有 RH &gt; 100% 的點（除非是霧區混合，應另外說明）</li>
<li>顯熱過程前後 W 不變、DP 不變</li>
<li>海拔不為 0 時，計算書的 W 與 v 確實用案場大氣壓計算</li>
<li>單位一致：g/kg' 與 gr/lb、kJ/kg' 與 Btu/lb、CMH 與 kg/s 不可混用</li>
</ul>
<details class="more"><summary>展開：狀態點快速覆核工具提示</summary>
<div class="call tip"><b>覆核工具</b>可用本章「原理」分頁的互動線圖輸入 DB 與另一個性質，直接讀出其他性質；海拔滑桿可修正大氣壓。</div>
</details>
</section>

<section><h3>溫濕度儀表規格審查</h3>
<p class="gist">核對 RTD 精度等級、低露點專用計、防輻射罩、平均式探頭和 ISO/IEC 17025 校正追溯。</p>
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

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">審查意見要指明缺了哪個氣象基準、哪個狀態點矛盾或哪種儀表型式，請承商依規範補正。</p>
${HV.fig.compare(
  {ok:false, title:'常見計算書缺漏', lines:['未寫氣象站名稱與累積頻率','用冷卻 DB 算 MAU 除濕出風露點','DB/RH/W 互相矛盾、未修正海拔','低露點乾燥房送審一般 RH 計']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求補列氣象站、版次與各用途基準','要求依除濕露點條件重算盤管','點出實算 W 數值矛盾請查明修正','要求改提露點計與 17025 校正證明']},
  {label:'空氣線圖送審缺漏與審查意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>計算書內出現 RH &gt; 100% 的狀態點，或顯熱加熱／冷卻前後含水量 W 跳變。</div>
  <div><b>後果</b>線圖計算基礎錯誤，導致後續盤管冷熱量與加濕除濕容量全盤失真。</div>
  <div><b>正確</b>以 <code>h ≈ 1.006·DB + W·(2501 + 1.86·DB)</code> 抽驗，不一致即退回重算。</div>
</div>
<details class="more"><summary>展開：六大常見缺漏與業主口吻審查意見範例表</summary>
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
</details>
</section>

<div class="recall"><p>審查空調箱計算書時，如何只用 DB 與 W 快速驗算焓值 h 是否合理？</p><div>套用 <code>h ≈ 1.006·DB + W·(2501 + 1.86·DB)</code>（W 以 kg/kg' 計），若與計算書所列焓值差異超過 1 kJ/kg' 就必須退回查明。</div></div>
<div class="recall"><p>盤管出風與混合段溫度感測器在審查規格時，為什麼不可選用單點探頭？</p><div>盤管出風與混合段氣流存在明顯溫度分層，必須選用毛細管或多點平均式（averaging）感測器橫跨整個斷面。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>室外設計條件須寫明氣象站、資料版本、累積頻率，且不可將 0.4% DB 與 WB 拼成一點。</li>
<li>除濕設備須以除濕 DP / HR 條件檢核，資料中心須以 IT 進風（TC 9.9）為準。</li>
<li>抽檢狀態點 DB、RH、W、h 自洽性，高原案場須確認已用當地大氣壓計算。</li>
<li>關鍵迴路（MAU 露點、資料中心進風）須設雙支備援，外氣須設通風防輻射罩。</li>
<li>所有感測器須附可追溯至 ISO/IEC 17025 實驗室之校正證明，配線請弱電專業另行審查。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals；ASHRAE TC 9.9 5th ed.；IEC 60751；ISO/IEC 17025。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>粉塵作業後才裝 RH</b>油漆、粉塵和溶劑蒸氣會讓電容式 RH 元件永久漂移，一定要最後進場安裝。</div>
  <div><b>感測點要有代表性</b>避開送風直吹、日照和靜滯角落；盤管出風用平均式，加濕下游留足吸收距離。</div>
  <div><b>量程和 BMS 要對齊</b>4–20 mA 量程換算和露點的大氣壓公式，要在點對點測試前核對並建立履歷。</div>
</div>

<div class="nums">
  <div class="num"><b>±2–3% RH</b><span>一般電容式精度</span><small>22 °C / 45% 時約等於露點 ±0.7 K（依型錄）</small></div>
  <div class="num"><b>4–20 mA</b><span>長距離標準類比訊號</span><small>採屏蔽雙絞線單端接地（常見規格）</small></div>
</div>

<section><h3>施工順序：感測器最後裝、最先校</h3>
<p class="gist">先完成預埋套管和配線，油漆和清潔結束後再裝 RH 感測器，裝好馬上做點對點和比對。</p>
${HV.fig.flow([
  {t:'送審核可', sub:'規格位置點表確認'},
  {t:'進場檢查', sub:'序號與校正效期'},
  {t:'預埋與配線', sub:'套管先做不裝本體'},
  {t:'裝修後安裝', sub:'避開油漆粉塵', hold:true},
  {t:'點對點測試', sub:'核對 BMS 量程單位'},
  {t:'現場比對', sub:'可追溯參考儀器'}
],{label:'溫濕度感測器施工安裝六步驟'})}
<details class="more"><summary>展開：施工六步驟明細與 RH 防護罩停留點</summary>
<ol class="flow">
<li><b>送審核可</b>感測器規格、安裝位置圖、點表核可</li>
<li><b>進場檢查</b>型號、量程、序號與校正證明一致，校正日期在有效期內</li>
<li><b>預埋與管線</b>套管、配線管、風管開孔位置先做；感測器本體暫不裝</li>
<li><b>裝修與清潔完成後安裝</b>油漆、粉塵、溶劑作業結束後才裝 RH 感測器</li>
<li><b>配線與點位測試</b>點對點測試（point-to-point），確認量程與單位</li>
<li><b>現場比對</b>以可追溯的參考儀器比對（見「測試試車」分頁）</li>
</ol>
<div class="call hold"><b>安裝 RH 感測器前</b>室內裝修、油漆與清潔作業完成，或感測器已加防護罩。電容式 RH 感測元件受粉塵、溶劑蒸氣污染後會永久漂移。</div>
</details>
</section>

<section><h3>感測器類型與適用範圍</h3>
<p class="gist">露點精度要求在 ±0.5 K 以內時，一般 RH 感測器不夠用，要改選冷鏡式或氧化鋁露點計。</p>
${HV.fig.tree({
  q:'量測對象是溫度還是濕度／露點？',
  yes:{q:'屬關鍵控制迴路或風管主點？', yes:{t:'白金電阻 RTD',sub:'Pt100/1000 · IEC 60751'}, no:{t:'熱敏電阻 NTC',sub:'成本低 · 適用一般室內末端'}},
  no:{q:'是否為低露點或高精度露點控？', yes:{t:'冷鏡式 / 氧化鋁露點計',sub:'MAU 關鍵出風 / 乾燥房'}, no:{t:'電容式高分子 RH',sub:'±2–3% RH · 怕高濕污染'}}
},{label:'溫濕度感測器選型與安裝決策樹'})}
<details class="more"><summary>展開：五大感測器類型特性與適用範圍表</summary>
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
</details>
</section>

<section><h3>室內、風管與外氣安裝位置及配線要點</h3>
<p class="gist">安裝位置要能代表真實氣流狀態，避開送風直吹、日照輻射和盤管水滴。</p>
<div class="call memo"><b>安裝三大原則</b>室內避直吹與死角、風管混合後用平均式、外氣加通風防輻射罩並多支比對。</div>
<details class="more"><summary>展開：室內機房、風管內、外氣安裝位置與配線細節</summary>
<ul>
<li><b>避開</b>：送風口氣流直吹、日照、照明與設備散熱面、外牆內側、門口、靜滯角落。</li>
<li><b>一般室內</b>：代表性工作區高度 <span class="tag">依規格</span>，不要裝在柱子背後或櫃子之間。</li>
<li><b>資料中心</b>：感測點在 IT 進風面（冷通道），常見在機櫃前門上、中、下設點 <span class="tag">經驗值</span>；熱通道另設回風點供控制參考。見 <a href="#containment">冷熱通道封閉</a>。</li>
<li><b>無塵室</b>：依驗證計畫設在製程區代表位置；DCC 出風口、FFU 正下方的局部氣流會偏離平均值，位置要事先在圖上核可。</li>
<li>每個控制區至少一支控制用感測器；關鍵區另設備援，並在 BMS 比對兩支差值。</li>
<li><b>風管插入式</b>：探頭位於風管斷面中央區域，避開管壁邊界層；開孔要密封，避免吸入外部空氣。</li>
<li><b>平均式（averaging）</b>：盤管出風、混合段的溫度常有分層，用毛細管或多點平均元件橫跨整個斷面布置，不可只用單點。</li>
<li><b>盤管出風與加濕下游</b>：盤管後方接近飽和且可能帶水滴，RH 易卡在 100%，建議用露點計或量混合後送風點；加濕器下游須在吸收距離之後（依型錄）。</li>
<li><b>外氣感測器</b>：使用<b>通風式防輻射罩</b>，避開排氣、水塔與日照牆面；資料中心常設多支取中位數或比對 <span class="tag">經驗值</span>，並留便於清潔維護位置。</li>
<li><b>配線與履歷</b>：類比訊號用屏蔽雙絞線單端接地並與動力線分管（配線細節請弱電專業另行審查）；核對 4–20 mA 量程與 BMS 露點大氣壓設定，每支建立序號校正履歷。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的缺失：粉塵期就先裝 RH 元件、外氣沒有防輻射罩、盤管出風只裝單點探頭。</p>
<div class="trap">
  <div><b>錯誤</b>室內油漆、粉塵或溶劑作業尚未結束就提前拆封安裝電容式 RH 感測器。</div>
  <div><b>後果</b>高分子感測元件受污染後發生不可逆的永久漂移，試車前就必須整批更換。</div>
  <div><b>正確</b>嚴格將 RH 安裝列為裝修清潔完成後工序，若須先行固定則保留防護罩至試車前。</div>
</div>
<details class="more"><summary>展開：六大常見施工缺失與現場後果對照表</summary>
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
</details>
</section>

<div class="recall"><p>為什麼電容式高分子 RH 感測器必須等油漆、粉塵與清潔作業完成後才能安裝或拆罩？</p><div>因為電容式感測元件暴露於粉塵與溶劑蒸氣後會造成不可逆的永久性漂移，導致後續控制與驗收全部失準。</div></div>
<div class="recall"><p>盤管出風口後方為什麼不適合裝設一般電容式 RH 感測器？</p><div>盤管後方接近飽和且可能帶有水滴，RH 感測器極易卡在 100% 無法反映真實狀態；應改用露點計或移至下游混合均勻後的位置量測。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>電容式 RH 感測器須於油漆、粉塵與清潔完成後再安裝或拆除防護罩，防元件永久漂移。</li>
<li>盤管出風與混合段須用平均式溫度感測器，加濕器下游須設在吸收距離之後。</li>
<li>外氣感測器須配備通風式防輻射罩，避開水塔與排氣熱源，關鍵案場採多支比對。</li>
<li>資料中心冷通道機櫃前門常設上、中、下三點監測 IT 進風，不可裝在送風口正前方。</li>
<li>試車前須核對 BMS 量程換算、露點大氣壓公式，並建立每支感測器的校正履歷。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Measurement and Instruments」；IEC 60751；感測器原廠手冊通則。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>參考儀器要 17025 追溯</b>精度要明顯優於被測感測器（常見約 4 倍），校正點要涵蓋實際使用範圍。</div>
  <div><b>氣流穩定後同時讀三次</b>系統穩定 15 分鐘後，參考儀器緊貼感測器，至少讀三次取平均。</div>
  <div><b>近飽和不要用 RH 比對</b>盤管出風接近 100% RH 時儀器都不準，要改用冷鏡露點計，或移到混合後再比對。</div>
</div>

<div class="nums">
  <div class="num"><b>3–5 m/s</b><span>乾濕球紗布風速</span><small>通風式乾濕球計量測條件（經驗值）</small></div>
  <div class="num"><b>約 4 倍</b><span>參考儀器精度比</span><small>優於被測感測器常見要求（經驗值）</small></div>
  <div class="num"><b>1 年</b><span>參考儀器校正效期</span><small>ISO/IEC 17025 或 TAF 認可（經驗值）</small></div>
</div>

<section><h3>測試階段總覽（溫濕度量測與感測器）</h3>
<p class="gist">從 L1 出廠校正、L2 到場核對、L3 單點比對，到 L4 控制迴路和 L5 滿載趨勢驗收。</p>
${HV.fig.timeline([
  {t:'L1', d:'出廠可追溯校正'},
  {t:'L2', d:'到場序號效期'},
  {t:'L3', d:'點對點與比對'},
  {t:'L4', d:'露點外氣控制'},
  {t:'L5', d:'季節趨勢驗收'}
],{label:'溫濕度感測器 L1–L5 測試階段'})}
<details class="more"><summary>展開：L1–L5 各階段測試內容與權責分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠</b></td><td>感測器出廠校正證明（可追溯）</td><td>製造商 / 校正實驗室</td></tr>
<tr><td><b>L2 到場</b></td><td>型號、量程、序號、校正有效期核對</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單點測試</b></td><td>點對點測試、量程與單位、現場與參考儀器比對</td><td>控制廠商，CxA 抽驗</td></tr>
<tr><td><b>L4 功能測試</b></td><td>以感測器為輸入的控制迴路（露點控制、外氣切換、加濕高限）</td><td>控制廠商 + 承包商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>滿載或季節條件下的溫濕度驗收、長時間趨勢</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>完整流程見 <a href="#flowcx">Commissioning L1–L5</a>、<a href="#flowtab">TAB</a>。</p>
</details>
</section>

<section><h3>量測儀器與校正追溯</h3>
<p class="gist">依 ASHRAE 41.1 和 41.6 量測，參考儀器要有有效的 ISO/IEC 17025（例如 TAF）校正報告。</p>
<ul class="chk">
<li>參考儀器有有效的校正證明，由 ISO/IEC 17025 認可實驗室出具（台灣常見為 TAF 認可）</li>
<li>校正證明列出校正點、量測不確定度、校正日期；校正點涵蓋實際使用範圍</li>
<li>校正有效期在試車期間內（常見 1 年 <span class="tag">經驗值</span>）</li>
<li>被測感測器的出廠校正證明與序號對應</li>
<li>現場比對紀錄：位置、時間、參考值、感測器值、差值、是否調整</li>
</ul>
<details class="more"><summary>展開：四大現場溫濕度量測儀器特性與使用要點</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>儀器</th><th>量測</th><th>使用要點</th></tr></thead>
<tbody>
<tr><td><b>通風式乾濕球計（aspirated psychrometer）</b></td><td>DB、WB</td><td>濕球紗布乾淨並用蒸餾水；通過濕球的風速要足夠（約 3–5 m/s <span class="tag">經驗值</span>）；不適合低於 0 °C 或很乾的空氣</td></tr>
<tr><td><b>冷鏡式露點計</b></td><td>DP</td><td>最適合當參考儀器；鏡面污染會偏差，量測前檢查</td></tr>
<tr><td><b>手持電容式溫濕度計</b></td><td>DB、RH</td><td>方便但反應慢，換位置後要等讀值穩定；近飽和區精度下降</td></tr>
<tr><td><b>RTD / 熱電偶溫度探棒</b></td><td>DB</td><td>風管斷面多點量測（traverse）；注意輻射與探棒自熱</td></tr>
</tbody></table></div>
<p>量測方法依 ASHRAE Standard 41.1（溫度量測）與 41.6（濕度量測）；儀器精度依型錄與校正證明。參考儀器的精度應明顯優於被測感測器，常見要求約 4 倍 <span class="tag">經驗值</span>。</p>
</details>
</section>

<section><h3>現場比對步驟與 TAB 空氣狀態量測</h3>
<p class="gist">系統穩定後在同一氣流讀三次取平均；TAB 每個點量兩個獨立性質，並同時量風量和大氣壓。</p>
${HV.fig.flow([
  {t:'等待系統穩定', sub:'15 分鐘無大幅動作'},
  {t:'參考儀器就位', sub:'緊鄰同一氣流等穩定'},
  {t:'同時讀三次', sub:'BMS 與參考值取平均'},
  {t:'誤差判定', sub:'含 RH 轉露點誤差'},
  {t:'修正並複測', sub:'記錄偏移調整量'}
],{label:'現場感測器五步比對流程'})}
<div class="trap">
  <div><b>錯誤</b>在盤管出風接近 100% RH 的位置，拿手持電容式 RH 計直接現場比對。</div>
  <div><b>後果</b>近飽和區電容式元件精度大幅下降且易結露，導致誤判感測器超差亂調偏移量。</div>
  <div><b>正確</b>近飽和點改用冷鏡式露點計，或移至下游混合均勻後的位置執行比對。</div>
</div>
<details class="more"><summary>展開：五步比對細節與 TAB 空氣狀態量測注意</summary>
<ol class="flow">
<li><b>穩定條件</b>系統運轉且溫濕度穩定（例如 15 分鐘內變化很小），避開加濕器或盤管剛動作的時段</li>
<li><b>參考儀器就位</b>探頭放在感測器旁邊同一氣流中，等參考儀器讀值穩定</li>
<li><b>同時讀值</b>同時記錄 BMS 讀值與參考值，至少讀三次取平均</li>
<li><b>判定</b>差值與規格容許誤差比較 <span class="tag">依規格</span>；露點由 RH 換算時要一併算出換算誤差</li>
<li><b>調整與複測</b>超差時在感測器或 BMS 端做偏移修正，修正後複測並記錄修正量</li>
</ol>
<ul>
<li>每個狀態點量兩個獨立性質（DB + DP 最可靠，DB + RH 次之），其他性質用線圖計算。</li>
<li>盤管前後、混合段溫度有分層時，以斷面多點量測取平均，不要只量一點。</li>
<li>盤管正下游有水滴時探頭會被打濕，讀值接近 100%，要往下游移或改用露點計。</li>
<li>量測同時記錄風量（風管 traverse）與大氣壓，才能換算質量流率與焓差。</li>
<li>空氣側焓差推算冷量、與水側比對的方法見 <a href="#process/test">處理過程 · 試車</a>。</li>
</ul>
</details>
</section>

<section><h3>驗收量測點</h3>
<p class="gist">資料中心驗 IT 進風、無塵室依 ISO 14644-3、MAU 驗出風露點，並檢查日夜趨勢沒有擺盪。</p>
<ul class="chk">
<li>資料中心：IT 進風溫度與露點在 TC 9.9 採用的範圍內，量測點涵蓋機櫃上、中、下與通道端部</li>
<li>無塵室：溫濕度量測點、點數與時間依驗證計畫與 ISO 14644-3 的溫濕度測試方法，結果在 URS 容許變動內</li>
<li>MAU / 外氣空調箱出風露點在設定值容許範圍內，並記錄當時室外條件</li>
<li>外氣感測器讀值與附近氣象站或參考儀器同時段比對合理</li>
<li>BMS 顯示單位、小數位數、警報上下限與規格一致</li>
<li>長時間趨勢（至少涵蓋日夜變化）顯示控制穩定、無擺盪</li>
</ul>
</section>

<div class="recall"><p>使用通風式乾濕球計（aspirated psychrometer）量測濕球溫度時，有哪兩項操作要件？</p><div>濕球紗布必須保持乾淨並使用蒸餾水，且通過濕球的氣流風速須足夠（約 3–5 m/s）；另外不適合低於 0 °C 或極乾燥的空氣。</div></div>
<div class="recall"><p>TAB 進行空氣側冷量驗算時，除了在每個狀態點量測兩個獨立性質外，還須同步記錄哪兩個參數？</p><div>必須同步記錄風量（風管斷面多點 traverse）與大氣壓，才能正確換算質量流率與焓差。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>參考儀器須具備效 ISO/IEC 17025（如 TAF）校正證明，精度通常須優於被測計約 4 倍。</li>
<li>量測依 ASHRAE 41.1 / 41.6，近飽和點（盤管出風）禁用 RH 計比對，須改用露點計。</li>
<li>現場比對須等系統穩定 15 分鐘以上，參考儀器置於同一氣流並至少同時讀取三次取平均。</li>
<li>TAB 每個狀態點量 DB + DP（或 DB + RH），並同步測風量與大氣壓以利焓差驗算。</li>
<li>驗收須檢核日夜長時間趨勢無擺盪，且資料中心量測點須涵蓋冷通道上中下與端部。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Standard 41.1、41.6；ASHRAE Handbook—Fundamentals；ASHRAE Guideline 0；ISO 14644-3、17025。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>BMS 數據畫回線圖</b>把同一時刻的外氣、混合、盤管和送風畫回線圖，線型不對就能找出有問題的感測器。</div>
  <div><b>先懷疑感測器再調機</b>感測器偏 1–2 K 或幾 % RH，就足以讓水閥和加濕器亂動；調設備前先比對。</div>
  <div><b>表面低於露點一定結露</b>冰水和液冷防結露只看「表面溫度是否低於空氣露點」，要用露點趨勢提早預警。</div>
</div>

<div class="nums">
  <div class="num"><b>17.6 °C</b><span>26 °C / 60% 空氣露點</span><small>表面低於此溫即結露（換算常數）</small></div>
  <div class="num"><b>−9 °C DP</b><span>TC 9.9 建議露點下限</span><small>冬季乾燥防靜電基準（ASHRAE TC 9.9）</small></div>
</div>

<section><h3>日常紀錄：把 BMS 資料畫回線圖</h3>
<p class="gist">只看數字很難抓錯；把同一時刻各點畫回線圖，用顯熱段 W 不變和飽和線界限抓漂移。</p>
${HV.fig.tree({
  q:'將 BMS 同時刻各點畫上線圖後出現什麼異常？',
  yes:{q:'顯熱過程前後 W 改變，或點落入霧區？', yes:{t:'濕度感測器失準',sub:'飽和結露打濕或元件漂移'}, no:{t:'室內 DP 低於送風 DP',sub:'兩點至少一支感測器偏差'}},
  no:{q:'兩支備援感測器差值逐月擴大？', yes:{t:'感測元件老化漂移',sub:'安排參考儀器比對校正'}, no:{t:'線型合理一致',sub:'持續追蹤季節趨勢即可'}}
},{label:'BMS 空氣線圖自洽性診斷樹'})}
<details class="more"><summary>展開：四大空氣線圖日常自洽判讀法則</summary>
<ul>
<li>顯熱過程（加熱、乾盤管）前後 W 應相同；若讀值顯示 W 變了，至少有一支濕度感測器不準。</li>
<li>室內露點應接近送風露點加上室內潛熱造成的增量；室內露點低於送風露點，代表感測器有誤。</li>
<li>盤管出風點不可能在飽和線外；落在霧區代表量測錯誤。</li>
<li>備援感測器兩支的差值做成趨勢，差值逐月擴大就是漂移的訊號。</li>
</ul>
</details>
</section>

<section><h3>感測器漂移與定期校正</h3>
<p class="gist">每日每週做線圖和備援檢查，每季清防輻射罩，每半年比對關鍵露點，每年校正或換新。</p>
${HV.fig.timeline([
  {t:'日/週', d:'備援差值與自洽'},
  {t:'每季', d:'清潔防輻射罩'},
  {t:'半年', d:'關鍵露點比對'},
  {t:'每年', d:'校正與參考送校'}
],{label:'溫濕度感測器定期維運與校正週期'})}
<details class="more"><summary>展開：定期檢查與校正週期明細表</summary>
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
</details>
</section>

<section><h3>常見量測錯誤</h3>
<p class="gist">調設備設定前，先用參考儀器確認感測器，避免被漂移 1–2 K 或被水滴打濕的假讀值誤導。</p>
<div class="trap">
  <div><b>錯誤</b>發現室內偏濕或盤管異常時，直接修改冰水閥、加濕器或 MAU 露點設定值。</div>
  <div><b>後果</b>若是感測器漂移或被水滴打濕卡在 100%，改設定只會讓設備長期多做或少做白耗能。</div>
  <div><b>正確</b>先懷疑感測器，用參考儀器實測比對確認讀值正確後，再檢討設備。</div>
</div>
<details class="more"><summary>展開：六大常見量測錯誤、成因與優先檢查表</summary>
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
</details>
</section>

<section><h3>結露風險管理與季節狀況</h3>
<p class="gist">表面溫度低於周圍露點一定結露；夏季防過濕、冬季防靜電，颱風豪雨時暫停外氣自動切換。</p>
<details class="more"><summary>展開：結露判斷原則與四種季節／特殊狀況對策</summary>
<ul>
<li>判斷依據只有一個：<b>表面溫度是否低於周圍空氣露點</b>。冰水管、閥件、乾盤管、液冷管路、冷板都適用。</li>
<li>例：26 °C / 60% 的空氣露點約 17.6 °C，12 °C 的未保溫冰水管必定結露；保溫外表面溫度要高於露點。</li>
<li>資料中心高溫冰水（乾盤管）若室內露點上升（例如外氣滲入、加濕失控），盤管會開始結露，滴水盤與漏水偵測要能處理。</li>
<li>冬季或除濕不足時段，以露點趨勢預警，不要等到滴水才處理。</li>
<li><b>夏季高濕</b>：外氣露點接近或超過設計值時，確認 MAU 出風露點是否守得住；守不住時先查冰水溫度與流量（見 <a href="#process/ops">處理過程 · 維運</a>）。</li>
<li><b>冬季乾燥</b>：資料中心濕度過低時注意靜電；TC 9.9 建議範圍下限為露點 −9 °C。</li>
<li><b>颱風、豪雨</b>：外氣感測器淋濕或被遮蔽，讀值異常時暫停以外氣為依據的自動切換。</li>
<li><b>長期停機後</b>：RH 感測器先比對再恢復自動控制。</li>
</ul>
</details>
</section>

<div class="recall"><p>將 BMS 運轉數據畫回空氣線圖時，哪兩個現象可直接判斷濕度感測器有問題？</p><div>(1) 顯熱過程（加熱、乾盤管）前後含水量 W 發生變化；(2) 室內露點低於送風露點，或盤管出風點落在飽和線外霧區。</div></div>
<div class="recall"><p>為什麼高溫冰水乾盤管（如 26 °C 機房）平時不結露，但某天卻突然開始滴水？</p><div>因為室內空氣露點上升（如外氣滲入或加濕失控）超過盤管或管路表面溫度；例如 26 °C / 60% 露點達 17.6 °C，表面低於此溫就會結露。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>把同時刻 BMS 數據畫回空氣線圖，用顯熱 W 不變與備援差值趨勢提早抓出感測器漂移。</li>
<li>出現溫濕度異常時先用參考儀器比對感測器，切勿直接亂調水閥或加濕器設定。</li>
<li>每季清潔外氣防輻射罩、每年校正或更換一般電容式 RH 並送校參考儀器。</li>
<li>防結露只看「表面溫度 &lt; 空氣露點」，須以露點趨勢預警而非等滴水才處理。</li>
<li>颱風豪雨外氣感測器異常時須暫停外氣自動切換，冬季注意 TC 9.9 露點 −9 °C 下限防靜電。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals；ASHRAE TC 9.9 5th ed.；ASHRAE/ACCA Standard 180。</p>`
});
