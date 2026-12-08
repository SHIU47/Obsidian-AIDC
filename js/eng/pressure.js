/* 潔淨室壓差與氣流控制：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('pressure',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>壓差梯度與氣閘室（Airlock）原則：「幾 Pa」怎麼定出來？</h3>
<p>許多人會問：「<b>10 Pa、15 Pa 是怎麼算出來的？</b>」其實「壓差設定值」是先由<b>物理防逆流風速</b>與<b>人體推門極限</b>定出合理級距，再由建築最外側往內<b>逐室疊加（級聯 Cascade）</b>得出各室的目標壓力，最後才用孔口公式反推「需要多少補風量（CMH）」來撐住這個壓差：</p>
<ol class="flow">
<li><b>為什麼至少要 10–15 Pa？</b>依孔口流速公式 <code>v = Cd × √(2·ΔP / ρ)</code>（Cd ≈ 0.65、ρ ≈ 1.2 kg/m³）：當 ΔP = 5 Pa 時門縫風速約 1.9 m/s；<b>ΔP = 10–15 Pa 時門縫外吹風速達 2.6–3.2 m/s</b>，足以抵抗人員走動尾流（約 0.5–1.5 m/s）、門縫熱對流及傳感器 ±1–2 Pa 誤差，確保微粒絕不倒灌。</li>
<li><b>為什麼單門不能超過 30–35 Pa？</b>標準門扇面積約 2.0 m²，若兩側壓差達 50 Pa，作用在門扇的推力高達 <code>50 Pa × 2.0 m² = 100 N</code>（約 10 kgf），人員推門極吃力、關門撞擊聲大且門縫會發出高頻哨音。</li>
<li><b>從外往內「級聯疊加」定出每間幾 Pa</b>：先以未受控室外／一般走道為 <b>0 Pa 基準</b>，沿「低潔淨 → 高潔淨」每過一道門加上 <b>+10～15 Pa</b>（同等級相鄰區可加 <b>+5 Pa</b>）。</li>
</ol>
<div class="chartbox" style="margin:12px 0"><div class="scroll"><svg viewBox="0 0 740 200" style="width:100%;min-width:520px;height:auto" role="img" aria-label="潔淨室壓差級聯疊加與開門風速示意圖">
  <rect x="8" y="10" width="724" height="180" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">壓差級聯疊加法（0 Pa 基準往內逐道門 +15 Pa）與氣閘室防失壓</text>
  <rect x="24" y="58" width="118" height="84" rx="7" fill="var(--hover)" stroke="var(--line)" stroke-width="2"/>
  <text x="83" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">一般走道 / 室外</text>
  <text x="83" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--mute)">0 Pa (基準)</text>
  <text x="83" y="128" text-anchor="middle" font-size="10.5" fill="var(--mute)">非潔淨區</text>

  <path d="M174 100 L146 100" stroke="var(--ok)" stroke-width="3"/><text x="160" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">←15Pa</text>
  <rect x="176" y="58" width="128" height="84" rx="7" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/>
  <text x="240" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">更衣 / 氣閘室</text>
  <text x="240" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ok)">+15 Pa</text>
  <text x="240" y="128" text-anchor="middle" font-size="10.5" fill="var(--mute)">雙門互鎖 Interlock</text>

  <path d="M336 100 L308 100" stroke="var(--brand)" stroke-width="3"/><text x="322" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--brand)">←15Pa</text>
  <rect x="338" y="58" width="138" height="84" rx="7" fill="color-mix(in srgb,var(--brand) 10%,transparent)" stroke="var(--brand)" stroke-width="2"/>
  <text x="407" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">一般製程區 ISO 7</text>
  <text x="407" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="var(--brand)">+30 Pa</text>
  <text x="407" y="128" text-anchor="middle" font-size="10.5" fill="var(--mute)">門縫風速 ~3.2 m/s</text>

  <path d="M508 100 L480 100" stroke="var(--cold)" stroke-width="3"/><text x="494" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--cold)">←15Pa</text>
  <rect x="510" y="58" width="204" height="84" rx="7" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--cold)" stroke-width="2.2"/>
  <text x="612" y="86" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">核心潔淨區 ISO 5/6</text>
  <text x="612" y="108" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--cold)">+45 Pa</text>
  <text x="612" y="128" text-anchor="middle" font-size="10.5" fill="var(--mute)">嚴防微粒倒灌 · 單門 ΔP 仍僅 15 Pa</text>

  <text x="370" y="172" text-anchor="middle" font-size="11.5" fill="var(--ink)">重點：最核心區對室外雖達 +45 Pa，但因為有氣閘分級，每一道門承受的壓差都只有 15 Pa（好推門且不哨音）</text>
</svg></div></div>
<dl class="spec">
<dt>級間壓差基準</dt><dd>ISO 14644-4 建議相鄰不同潔淨等級之間維持 <b>5–20 Pa</b> 壓差；半導體與電子無塵室實務常見設定為 <b>10–15 Pa</b> <span class="tag">經驗值</span></dd>
<dt>同等級相鄰區</dt><dd>至少維持 5 Pa 壓差或透過明確氣流方向（Flow Direction）控制，避免交叉污染</dd>
<dt>最大壓差上限</dt><dd>單道門兩側壓差不宜過高（一般建議 ≤ 30–35 Pa <span class="tag">經驗值</span>），否則人員推門費力、關門撞擊聲大且易產生門縫哨音</dd>
<dt>互鎖氣閘室</dt><dd>潔淨室對外人員更衣室、物料通道、緊急逃生門外緩衝區均須設氣閘（Airlock）及門鎖互鎖（Interlock），防止內外門同時開啟導致主區瞬間失壓</dd>
</dl>
<div class="call tip"><b>負壓隔離 vs 正壓防塵</b>半導體／精密製造無塵室採<b>正壓</b>防止微粒進入；但若製程涉及有毒氣體、化學洩漏或生物安全（BSL）需求，特定小室會採<b>負壓包圍</b>或「正壓潔淨區 + 相對負壓排氣緩衝間（Sink/Bubble Airlock）」設計，以確保危害物質不外洩。</div>
</section>

<section><h3>空間風量平衡與門縫滲漏計算（完整算例）</h3>
<p>定好每個房間「幾 Pa」之後，工程師要算的就是：<b>「要補多少 CMH 外氣（MAU），才能剛好把門縫漏掉的風補回來、撐住這 15 Pa？」</b></p>
<ul>
<li><b>總質量平衡</b>：<code>Q_MAU = Q_exhaust + Q_leakage + Q_margin</code>。注意：<b>FFU、RCU 的內部循環風量不影響此平衡式</b>（除非風機箱體漏風至室外或抽入未處理外氣）。</li>
<li><b>門縫滲漏公式</b>：採用標準孔口公式 <code>Q_leak [CMH] = 3,600 × Cd × A × √(2·ΔP / ρ)</code>（簡化常溫空氣常數版為 <code>Q_leak [CMH] ≈ 3,020 × A [m²] × √ΔP [Pa]</code>，取 <code>Cd = 0.65</code>、<code>ρ = 1.2 kg/m³</code>）。</li>
<li><b>實戰算例（以單一潔淨室為例）</b>：假設某 ISO 6 製程室設定 <b>+30 Pa</b>，與相鄰氣閘室（+15 Pa，隔 2 扇單開氣密門）、一般區（+15 Pa，隔 1 扇雙開門）相連，室內另有製程排氣 <code>Q_exhaust = 8,000 CMH</code>：
  <ol style="margin:6px 0;padding-left:20px">
  <li><b>計算門縫面積 A</b>：單開門縫隙周長約 6.2 m × 縫寬 2.5 mm ≈ 0.0155 m²（2 扇共 0.031 m²）；雙開門含中縫周長約 10.4 m × 2.5 mm ≈ 0.026 m²；傳遞窗＋庫板接縫估計加計約 0.023 m² <span class="tag">經驗值</span> → <b>總等效滲漏面積 A = 0.080 m²</b>。</li>
  <li><b>算出維持 ΔP = 15 Pa 的漏風量</b>：<code>Q_leak = 3,020 × 0.080 × √15 ≈ 241.6 × 3.873 ≈ <b>936 CMH</b></code>（即「每差 15 Pa、這 3 扇門＋庫板一共會漏出 936 CMH 的風」）。</li>
  <li><b>算出 MAU 總補風量</b>：<code>Q_MAU = 8,000（排氣） + 936（維持 15 Pa 滲漏） ≈ 8,936 CMH</code>；若在 MAU 選型加計 10% 風量裕度（只加一層），取約 <b>9,800–10,000 CMH</b>。</li>
  </ol>
</li>
<li><b>那「門打開瞬間」怎麼辦？</b>門完全打開（<code>A ≈ 2.0 m²</code>）時壓差一定會掉到接近 0 Pa，此時改要求「門洞防倒灌斷面風速 ≥ 0.2–0.3 m/s」（約需 1,440–2,160 CMH），實務上是靠<b>氣閘室雙門互鎖</b>或「短時間開門補風（VAV 瞬間升頻追蹤）」撐住，而不是靠常態多補幾千 CMH 浪費空調。</li>
</ul>
</section>

<section><h3>為什麼 MAU 不能直接抓「1 次空間體積（1 ACH）」？實務分工與快速算法</h3>
<p>實務上常有疑問：「<b>既然門縫滲漏只有幾百 CMH，我直接抓 1 次空間體積換氣（1 ACH）給 MAU，不就不用算了嗎？</b>」答案是：<b>前期概估可以，正式設計與送審絕對不行</b>。因為房間「體積大小」和門縫「漏風量」不成正比，會踩到三個地雷：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>情境</th><th>無腦抓 1 ACH 會發生什麼事？</th><th>正確工程處理方式</th></tr></thead>
<tbody>
<tr><td><b>① 室內有製程排氣</b></td><td>例如 4,000 m³ 空間 1 ACH = 4,000 CMH，但製程機台排氣動輒 15,000 CMH → <b>直接變大負壓</b>、門被吸死、髒空氣倒灌。</td><td>MAU 必須先 100% 補齊總製程排氣量，再加上正壓滲漏風量。</td></tr>
<tr><td><b>② 空間很大、門很少</b></td><td>例如 8,000 m³ 空間 1 ACH = 8,000 CMH，但只有 4 扇氣密門僅漏 1,000 CMH → 台灣夏季多除濕 7,000 CMH 外氣白耗約 <b>140 kW 冷量</b>，且無處可漏會把天花板頂爆。</td><td>依實際門扇數精算滲漏量；若法規人員新風大於滲漏量，多的外氣須經<b>餘壓閥（Barometric Damper）</b>或回風排風口洩壓。</td></tr>
<tr><td><b>③ 小空間、大門多</b>（如氣閘 / 物流室）</td><td>例如 60 m³ 小氣閘室 1 ACH 只有 <b>60 CMH</b>，但兩端各一扇大雙開門在 15 Pa 下就要漏 600–800 CMH → <b>根本撐不起正壓</b>。</td><td>小氣閘室必須按門縫滲漏量設計補風（或設專責洩壓/調壓閥），不能用體積 1 ACH 估算。</td></tr>
</tbody></table></div>
<ul>
<li><b>雙迴路分工（不要跟潔淨度 ACH 搞混）</b>：維持潔淨度用的 40–300+ ACH 全部交給 <b>FFU / RCU 內部循環</b>（在氣密空間內一進一出，不影響正壓）；<b>MAU 只負責「排氣＋門縫滲漏＋人員新風」</b>（通常只佔總循環風量的 5%–15%），外氣越精準越省電。</li>
<li><b>小房間沒有 FFU（僅用單台 AHU）怎麼辦？</b>：AHU 總風量一樣抓空間換氣次數（如 20–30 ACH），但 70%–90% 走室內回風循環，只有等於「門縫滲漏＋排氣」的那一小部分從外氣風門補進來。</li>
<li><b>工程師 30 秒「數門扇」快速算法（15 Pa 基準）</b> <span class="tag">經驗值</span>：不用每次重推孔口公式，直接記住單開氣密門約 <b>150–250 CMH/扇</b>、雙開氣密門約 <b>350–500 CMH/扇</b>：
  <div class="call tip" style="margin-top:8px"><b>快速設計公式：</b><code>Q_MAU = max(總製程排氣 + 門扇數 × 每扇漏風量 + 10–15% 裕度, 人員新風 ASHRAE 62.1)</code>。數完門扇乘上去，大房間不浪費電、小氣閘也不失壓，送審又有清楚依據。</div>
</li>
</ul>
</section>

<section><h3>壓差控制架構與風門選型</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>控制方式</th><th>動作原理</th><th>響應速度與精度</th><th>適用場景</th></tr></thead>
<tbody>
<tr><td><b>直接壓差閉迴路（PID + 壓差傳送器）</b></td><td>量測室壓對參考壓差，直接調節 MAU 送風風門 / VFD 或回風排氣風門</td><td>中等；易受開門短暫擾動影響，需設延時濾波</td><td>排氣量固定或變動緩慢的標準潔淨室</td></tr>
<tr><td><b>風量差追蹤（Flow Tracking / Offset）</b></td><td>量測排氣總風量 + 固定正壓風量差（Offset），前饋控制 MAU 補風閥</td><td>極快（0.5–2 秒內補償 <span class="tag">依閥件</span>），不受開門瞬時擾動影響</td><td>製程排氣（Acid / VOC / Scrubber）頻繁啟停之晶圓廠與實驗室</td></tr>
<tr><td><b>文氏管閥（Venturi Valve）</b></td><td>機械彈簧壓力無關型定/變風量閥，抗管網靜壓波動</td><td>極快（&lt; 1 秒），免直管段要求、精度高</td><td>高階實驗室、高精度壓差控制或排氣劇烈變動支管</td></tr>
<tr><td><b>餘壓閥 / 洩壓風門（Barometric Damper）</b></td><td>機械配重式止回洩壓閥，壓差超過設定值即自動推開排風至走廊</td><td>純機械即時動作，無需電源或 DDC</td><td>無排氣的純正壓潔淨室，防止 MAU 補風過大把庫板推爆</td></tr>
</tbody></table></div>
</section>

<section><h3>感測器配置與控制界面</h3>
<ul>
<li><b>參考壓力基準點（Reference Point）</b>：大型廠房不可直接以「室外大氣」作為每一間的參考點（受風速與煙囪效應影響極大），應於建築物中央無風處或主走廊設置<b>穩壓參考管網（Static Pressure Reference Header）</b>，再以各區對參考管網量測並換算級間壓差。</li>
<li><b>取壓口位置</b>：必須裝設於遠離送風口、回風口及門扇直吹氣流的天花板或牆面平滑處，避免動壓干擾靜壓讀值。</li>
<li><b>與 MAU / Exhaust 連鎖</b>：製程排氣機跳脫或風門關閉時，MAU 須同步降載或開啟洩壓旁通，避免潔淨室超壓損壞庫板天花；反之排氣啟動時 MAU 須先補風或連動升頻。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>計算壓差補風時把 RCU / FFU 循環風量混入計算</td><td>誤判補風餘裕充足，實際開門或排氣時立刻失壓</td><td>明確區分「循環風量」與「淨外氣補風（MAU = 排氣 + 滲漏）」</td></tr>
<tr><td>未設氣閘室直接開門通往非潔淨走廊</td><td>每次開門即造成主區壓差歸零、室外微粒大量湧入</td><td>對外人流、物流出入口一律設置互鎖氣閘室或 Air Shower</td></tr>
<tr><td>純靠壓差 PID 控制高變動排氣區域</td><td>排氣一開即大負壓，PID 追趕不及且容易震盪（Hunting）</td><td>改採「排氣流量前饋追蹤 + 壓差微調（Cascade）」控制</td></tr>
<tr><td>沒有計算緊急全排或單室超壓保護</td><td>MAU 故障全開時庫板天花被頂起，或排氣全開時天花被吸塌</td><td>設計機械式洩壓閥或高/低壓差硬體連鎖停機保護</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-4（Design, construction and start-up）；ASHRAE Handbook—HVAC Applications「Clean Spaces」；ASHRAE Laboratory Design Guide（風量追蹤與壓差控制原則）。經驗值依各案場 BOD 調整。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>壓差與氣流控制往往橫跨 MAU、製程排氣、氣密門與 BMS 自控廠商，審查時須要求系統整合承包商提送完整平衡資料：</p>
<ul class="chk">
<li>全廠分區壓差梯度圖（Pressure Zoning Plan），明確標示各區潔淨度等級、設定絕對壓差（Pa）與級間流向箭頭</li>
<li>各區空間風量平衡表（Air Balance Schedule），逐區列出 MAU 補給量、各項製程排氣量、估算門縫滲漏量與正壓餘裕</li>
<li>門縫滲漏計算書（列明各型門扇尺寸、門縫面積假設、傳遞窗與貫穿孔係數）</li>
<li>壓差傳送器（Differential Pressure Transmitter）規格書（量程、精度、反應時間、歸零功能、輸出訊號）</li>
<li>風門與控制閥選型資料（VAV 流量站、文氏管閥、電動調節風門之特性曲線、洩漏等級與執行器反應時間）</li>
<li>壓差控制邏輯與因果矩陣（Cause &amp; Effect Matrix），含正常運轉、開門延時、排氣跳機、火警連鎖</li>
<li>氣閘室互鎖控制與門扇氣密條／自動閉合器配合界面說明</li>
</ul>
</section>

<section><h3>風量平衡與計算核對</h3>
<ul class="chk">
<li>各區 <code>MAU 補給 ≥ 總製程排氣 + 總滲漏風量</code>，且同一區域不重複加計安全裕度</li>
<li>當製程排氣為變動值（如機台待機 vs 運轉）時，平衡表須同時檢核「最大排氣」與「最小排氣」兩種工況</li>
<li>確認 MAU 變頻器最低轉速 / 風門最小開度能滿足「最小排氣工況」而不致超壓</li>
<li>氣閘室開門瞬間（或互鎖失效時）之緩衝風量與恢復時間說明已納入評估</li>
<li>壓差傳送器量程合理（例：設計壓差 15 Pa，選用 0–50 Pa 或 -25~+50 Pa，不可選用 0–500 Pa 導致精度不足）</li>
</ul>
</section>

<section><h3>圖面與控制界面核對</h3>
<ul class="chk">
<li>平面圖清楚標示壓差取壓點位置（避開送回風口直吹、門扇擺動範圍）與參考壓力管網（Reference Header）路徑</li>
<li>壓差顯示面板（機械式指針微壓計或數位顯示器）安裝於氣閘室/潔淨室入口顯眼處，方便人員進門前確認正壓</li>
<li>VAV 風量站 / 文氏管閥前後直管段長度符合原廠型錄要求</li>
<li>BMS 控制畫面與警報延時（Time Delay）設定合理，避免人員正常開關門即觸發誤警報</li>
<li>與消防排煙、毒氣偵測緊急排氣之連鎖界面已標註（消防與電氣部分請相關專業另行審查）</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例（業主方口吻）</th></tr></thead>
<tbody>
<tr><td>風量平衡表未列出門縫滲漏估算</td><td>送審風量平衡表僅列 MAU 與製程排氣差值，未見各區門扇、傳遞窗之滲漏風量計算依據，請補充計算書以確認餘裕足夠。</td></tr>
<tr><td>壓差感測器選用量程過大</td><td>設計級間壓差為 10–15 Pa，惟送審壓差傳送器量程為 0–250 Pa，解析度與精度恐不足以穩定控制，請改選 ±50 Pa 或 0–50 Pa 級距。</td></tr>
<tr><td>未說明排氣突變時之補償邏輯</td><td>本區有多組製程排氣間歇運轉，未見 MAU 補風與排氣之追蹤補償邏輯及執行器反應時間，請補充控制說明。</td></tr>
<tr><td>缺氣閘門互鎖與壓差警報延時設定</td><td>請明確說明氣閘室雙門互鎖方式，以及開門期間壓差低警報之延時秒數（避免人員進出頻繁誤報）。</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-4；ASHRAE Handbook—HVAC Applications「Clean Spaces」；業主方潔淨室空調送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>庫板與建築氣密施工</b>潔淨室牆板、天花板拼縫打膠（Silicone）、門框與傳遞窗氣密收邊</li>
<li><b>貫穿孔密封</b>所有風管、冰水管、電纜橋架與製程管線穿牆/穿天花處施作氣密套管與封堵</li>
<li><b>控制風門與流量站安裝</b>VAV / CAV 風門、文氏管閥依氣流方向與直管段要求安裝</li>
<li><b>參考壓管與取壓點佈設</b>安裝無塵級取壓面板、敷設氣密引壓管（不折彎、標示迴路編號）至壓差傳送器</li>
<li><b>氣密門與互鎖安裝</b>氣密門安裝、底部自動升降氣密條（Drop Seal）調校、門閉合器力道調整與互鎖接線</li>
<li><b>局部漏風檢查與試吹</b>確認壓差控制迴路暢通，準備進入 TAB 風量平衡與壓差調校</li>
</ol>
</section>

<section><h3>庫板氣密與穿牆密封（決定滲漏量的關鍵）</h3>
<p>現場壓差做不起來，80% 的原因不是空調設計錯，而是「建築氣密施工不良」造成等效洩漏面積 A 遠大於設計值：</p>
<ul>
<li>庫板接縫、天花 Blind Panel 與燈具開孔周邊須使用無塵室專用低揮發矽利康連續填縫，不可有斷點或氣泡。</li>
<li>管線穿牆處不可直接開方孔任由管線穿過，必須加設套管並以防火氣密泥或彈性密封材填實。</li>
<li>氣密門關閉後，門扇四周膠條應均勻貼合門框，底部自動降落式門封條須確實觸地密封（以紙張夾持測試抽不出為準 <span class="tag">經驗值</span>）。</li>
</ul>
<div class="call hold"><b>建築氣密與門封條檢查點</b>在啟動 TAB 壓差平衡之前，承包商須會同監造進行「暗室手電筒照光檢漏」或目視巡檢，確認庫板接縫、穿牆孔與門縫無明顯漏光/漏風縫隙。</div>
</section>

<section><h3>取壓管與感測器安裝要點</h3>
<ul>
<li><b>引壓管氣密與固定</b>：壓差取壓軟管（常見 PU 或銅管）沿線應固定保護，不可被天花蓋板壓扁或受現場施工踩踏折損。</li>
<li><b>高/低壓端接法</b>：務必核對感測器 High（+）接高壓潔淨區、Low（-）接低壓區或參考壓力管網，接反將導致 PID 反向失控。</li>
<li><b>水平校準</b>：微壓差傳送器（尤其機械式指針微壓計）內部膜片對重力敏感，安裝必須完全垂直/水平並於無風狀態下歸零。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>天花板上方大量管線穿牆孔未封堵</td><td>空氣直接從靜壓箱大量洩漏至非潔淨區，MAU 全開也建立不起正壓</td></tr>
<tr><td>門扇底部自動升降氣密條未調校或門縫過大</td><td>門底形成巨大漏風口，壓差偏低且門底出現明顯高速吹風哨音</td></tr>
<tr><td>壓差引壓管高低壓端接反或管路漏氣</td><td>控制系統讀數為負值或零，造成 MAU 風門全開或全關異常震盪</td></tr>
<tr><td>取壓面板裝在 HEPA 出風正下方或回風口旁</td><td>量測到氣流動壓而非真實室壓，數值劇烈跳動無法穩定控制</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-4（潔淨室施工與氣密要點）；SMACNA 管路密封標準；無塵室庫板與自控施工實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 ISO 14644-3 與 L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試重點</th><th>執行 / 見證</th></tr></thead>
<tbody>
<tr><td><b>L1 / L2 設備檢查</b></td><td>壓差傳送器出廠校正報告確認、VAV 風門／文氏管閥動作檢查</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機與分區平衡</b></td><td>MAU 與製程排氣 TAB 風量平衡、壓差傳送器通電歸零與迴路測試</td><td>TAB 單位、自控廠</td></tr>
<tr><td><b>L4 壓差靜態與動態測試</b></td><td>各區靜態壓差量測（ISO 14644-3）、門開關恢復時間、排氣啟停補償測試</td><td>TAB + 自控廠，CxA 主持</td></tr>
<tr><td><b>L5 整合與氣流視覺化</b></td><td>氣流方向煙霧測試（Smoke Test）、全廠斷電復電與防火連鎖測試</td><td>驗證單位、業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>全區庫板、天花、門扇氣密條與穿牆管線封堵已完成檢查，潔淨室門均處於正常閉合狀態</li>
<li><a href="#mau">MAU</a>、<a href="#rcu">RCU</a> / <a href="#ffu">FFU</a> 與 <a href="#exhaust">製程排氣系統</a> 已完成個別單機試車與初步總風量 TAB</li>
<li>所有壓差傳送器與現場微壓差錶已完成零點歸零（Zero Calibration，將 High/Low 端短接或同時通大氣歸零）</li>
<li>氣閘室門鎖互鎖（Interlock）功能已測試正常，人員進出不得同時開啟兩道門</li>
</ul>
<div class="call hold"><b>壓差平衡前置鎖定</b>所有製程排氣風量與 MAU 總補風量尚未依設計圖完成 TAB 之前，不可強行調整壓差 PID 參數，否則後續排氣一改全盤重調。</div>
</section>

<section><h3>壓差設定與動態驗證步驟</h3>
<ol class="flow">
<li><b>靜態壓差量測（ISO 14644-3）</b>全區關門、製程排氣達設計工況下，以經校正的精密數位微壓計於各門縫處實測級間壓差並與 BMS 讀值核對</li>
<li><b>氣流方向測試（Airflow Direction / Smoke Test）</b>於各級門縫上方、中段、底部及傳遞窗釋放無塵煙霧（如純水霧或乙二醇煙霧），確認氣流穩定由高潔淨區吹向低潔淨區，無逆流渦流</li>
<li><b>開門干擾與恢復測試</b>開啟氣閘門規定秒數（例：10–15 秒）後關閉，記錄壓差跌落幅度與恢復至設定值之時間（Recovery Time）</li>
<li><b>排氣啟停補償測試</b>模擬製程排氣分區啟停或切換，驗證 MAU 補風閥 / 變頻追蹤反應速度與壓差超調量（Overshoot / Undershoot）</li>
<li><b>警報與連鎖測試</b>人為製造低壓差（如開門超時）與超壓，確認 BMS 延時後正確發報及洩壓保護動作</li>
</ol>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>級間壓差準確度</dt><dd>各相鄰區域實測壓差維持在設計值容許範圍內（常見設計值 ±2–3 Pa，或依 ISO 14644-3 規定不得低於下限 5 Pa <span class="tag">依規範</span>）</dd>
<dt>微壓計與 BMS 偏差</dt><dd>現場校正儀表與 BMS 顯示值誤差通常要求 ≤ ±1–2 Pa <span class="tag">經驗值</span></dd>
<dt>氣流方向</dt><dd>所有邊界門縫與開口煙霧測試必須 100% 呈正向外吹，不得有雙向擺盪或逆流</dd>
<dt>開門恢復時間</dt><dd>關門後壓差應於規範時間內（常見 15–30 秒內 <span class="tag">依案場</span>）恢復穩定，無持續震盪</dd>
</dl>
<p class="src">出處：ISO 14644-3（Test B5: Pressure difference test、B4: Airflow direction test）；NEBB Cleanroom Performance Testing；ASHRAE Guideline 0。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監控與壓差趨勢判讀</h3>
<p>潔淨室壓差是最敏感的系統健康指標，比潔淨度微粒計數器更能提早反應風量失衡或氣密劣化：</p>
<dl class="spec">
<dt>壓差緩慢逐月下降</dt><dd>常見原因為門封條磨損、庫板打膠龜裂、MAU 濾網接近終阻未換，或現場偷偷新增未登記的局部排氣</dd>
<dt>壓差突然升高</dt><dd>製程排氣風門誤關、Scrubber 阻塞導致排氣量下降，或壓差傳送器零點飄移</dd>
<dt>壓差呈現週期性震盪（Hunting）</dt><dd>PID 積分時間過短、風門連桿間隙過大（Deadband），或與相鄰區域控制迴路互相搶風</dd>
</dl>
</section>

<section><h3>定期保養與校正週期表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養與點檢項目</th></tr></thead>
<tbody>
<tr><td>每日（BMS 自動）</td><td>檢視全廠各區壓差趨勢圖、確認無長時間低壓差或門未關緊警報</td></tr>
<tr><td>每月</td><td>現場巡檢氣閘門閉合器力道、底部自動氣密條貼合度、核對現場指針錶與 BMS 讀數一致性</td></tr>
<tr><td>每季</td><td>檢查壓差引壓管有無積水或脫落、清理 VAV 流量站測壓探針（避免粉塵堵塞）</td></tr>
<tr><td>每年（搭配驗證）</td><td>微壓差傳送器與指針錶進行零點歸零與多點校正（Calibrate）；配合 ISO 14644 年度再驗證執行煙霧流向測試</td></tr>
</tbody></table></div>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>先檢查項目</th></tr></thead>
<tbody>
<tr><td><b>單區或全區壓差突然偏低</b></td><td>門扇未關緊或氣閘互鎖故障、製程排氣突增、MAU 風量下降（濾網塞/跳脫）</td><td>門禁與氣閘門狀態、製程排氣總風量、MAU 運轉頻率與濾網壓差</td></tr>
<tr><td><b>壓差劇烈震盪不穩</b></td><td>PID 參數過於靈敏、風門執行器卡滯或連桿鬆動、取壓口位置受風干擾</td><td>切換手動固定開度觀察壓差是否平穩、檢查風門連桿與取壓管有無破損</td></tr>
<tr><td><b>現場壓差錶與 BMS 顯示差很多</b></td><td>其中一方未歸零、引壓管漏氣或折扁、量測參考點不同</td><td>拔下引壓管做零點確認、檢查管路接頭氣密性</td></tr>
<tr><td><b>開門瞬間警報頻繁誤發</b></td><td>警報延時（Delay）設太短、人員進出過於頻繁</td><td>確認正常開門恢復秒數，將 BMS 警報延時調至略大於正常開門+恢復時間（依品保規定）</td></tr>
</tbody></table></div>
</section>

<section><h3>節能運轉與非生產時段（Setback）</h3>
<ul>
<li><b>非生產時段維持最低正壓</b>：潔淨室在夜間或歲修期間，即使製程機台停機、FFU/RCU 降頻運轉，<b>MAU 仍不可完全停機</b>，必須維持足夠的外氣補風量使潔淨室保持正壓（如維持 ≥ 5–10 Pa），防止未過濾空氣倒灌造成全室污染與後續漫長的清淨時間。</li>
<li><b>排氣與補風同步降載</b>：若製程排氣於待機時段減量，MAU 應透過風量追蹤同步調降風量與冷卻/加熱能耗，避免多餘補風推高電費。</li>
</ul>
<p class="src">出處：ISO 14644-2（Monitoring to provide evidence of cleanroom performance）；ASHRAE/ACCA Standard 180；無塵室廠務維運實務。</p>
</section>`
});
