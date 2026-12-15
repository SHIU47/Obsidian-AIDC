/* 潔淨室壓差與氣流控制：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('pressure',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>一級差 10–15 Pa</b>防倒灌需要門縫風速約 2.6–3.2 m/s，推門力又要求壓差不超過 30–35 Pa，所以一級常定 10–15 Pa。</div>
  <div><b>MAU 只補排氣和漏風</b>FFU、RCU 的內部循環不影響正壓。MAU 要依門縫面積算漏風，不要直接抓 1 ACH。</div>
  <div><b>參考壓力管網要穩</b>大型廠房要設中央穩壓參考管網；排氣變動大的區域，用風量追蹤再加壓差微調。</div>
</div>

<div class="nums">
  <div class="num"><b>10–15 Pa</b><span>實務級間壓差</span><small>ISO 14644-4 建議 5–20 Pa（經驗值）</small></div>
  <div class="num"><b>≤ 30–35 Pa</b><span>單門壓差上限</span><small>避免推門費力與哨音（經驗值）</small></div>
  <div class="num"><b>150–250 CMH</b><span>單開氣密門漏風</span><small>15 Pa 基準快速估算（經驗值）</small></div>
  <div class="num"><b>300–500 CMH</b><span>雙開氣密門漏風</span><small>15 Pa、縫寬 2.5–4 mm 含中縫（經驗值）</small></div>
</div>

<section><h3>壓差梯度與氣閘室（Airlock）原則：「幾 Pa」怎麼定出來？</h3>
<p class="gist">先用防倒灌的門縫風速和推門力上限定出每一級差幾 Pa，再由外往內一級一級疊加目標壓差。</p>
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
<details class="more"><summary>展開：級距物理推導、推門極限與正負壓氣閘規格</summary>
<p>壓差設定值是先由物理防逆流風速與人體推門極限定出合理級距，再由建築最外側往內逐室疊加（級聯 Cascade）得出目標壓力，最後才用孔口公式反推補風量（CMH）：</p>
<ol class="flow">
<li><b>為什麼至少要 10–15 Pa？</b>依孔口流速公式 <code>v = Cd × √(2·ΔP / ρ)</code>（Cd ≈ 0.65、ρ ≈ 1.2 kg/m³）：當 ΔP = 5 Pa 時門縫風速約 1.9 m/s；<b>ΔP = 10–15 Pa 時門縫外吹風速達 2.6–3.2 m/s</b>，足以抵抗人員走動尾流（約 0.5–1.5 m/s）、門縫熱對流及傳感器 ±1–2 Pa 誤差，確保微粒絕不倒灌。</li>
<li><b>為什麼單門不能超過 30–35 Pa？</b>標準門扇面積約 2.0 m²，若兩側壓差達 50 Pa，作用在門扇的推力高達 <code>50 Pa × 2.0 m² = 100 N</code>（約 10 kgf），人員推門極吃力、關門撞擊聲大且門縫會發出高頻哨音。</li>
<li><b>從外往內「級聯疊加」定出每間幾 Pa</b>：先以未受控室外／一般走道為 <b>0 Pa 基準</b>，沿「低潔淨 → 高潔淨」每過一道門加上 <b>+10～15 Pa</b>（同等級相鄰區可加 <b>+5 Pa</b>）。</li>
</ol>
<dl class="spec">
<dt>級間壓差基準</dt><dd>ISO 14644-4 建議相鄰不同潔淨等級之間維持 <b>5–20 Pa</b> 壓差；半導體與電子無塵室實務常見設定為 <b>10–15 Pa</b> <span class="tag">經驗值</span></dd>
<dt>同等級相鄰區</dt><dd>至少維持 5 Pa 壓差或透過明確氣流方向（Flow Direction）控制，避免交叉污染</dd>
<dt>最大壓差上限</dt><dd>單道門兩側壓差不宜過高（一般建議 ≤ 30–35 Pa <span class="tag">經驗值</span>），否則人員推門費力、關門撞擊聲大且易產生門縫哨音</dd>
<dt>互鎖氣閘室</dt><dd>潔淨室對外人員更衣室、物料通道、緊急逃生門外緩衝區均須設氣閘（Airlock）及門鎖互鎖（Interlock），防止內外門同時開啟導致主區瞬間失壓</dd>
</dl>
<div class="call tip"><b>負壓隔離 vs 正壓防塵</b>半導體／精密製造無塵室採<b>正壓</b>防止微粒進入；但若製程涉及有毒氣體、化學洩漏或生物安全（BSL）需求，特定小室會採<b>負壓包圍</b>或「正壓潔淨區 + 相對負壓排氣緩衝間（Sink/Bubble Airlock）」設計，以確保危害物質不外洩。</div>
</details>
</section>

<section><h3>空間風量平衡與門縫滲漏計算</h3>
<p class="gist">MAU 補風等於製程排氣加門縫滲漏再加餘裕；FFU 和 RCU 的循環風量不算進這個平衡。</p>
${HV.fig.flow([
  {t:'加總門縫面積 A', sub:'單開 / 雙開 / 傳遞窗'},
  {t:'孔口公式算漏風', sub:'3020 × A × √ΔP'},
  {t:'加計製程排氣', sub:'Q_exhaust 全額納入'},
  {t:'選型加一層裕度', sub:'約 10% 風量裕度'}
],{label:'空間風量平衡與門縫滲漏四步計算'})}
<details class="more"><summary>展開：總質量平衡公式、孔口滲漏實戰算例與開門瞬間對策</summary>
<ul>
<li><b>總質量平衡</b>：<code>Q_MAU = Q_exhaust + Q_leakage + Q_margin</code>。注意：<b>FFU、RCU 的內部循環風量不影響此平衡式</b>（除非風機箱體漏風至室外或抽入未處理外氣）。</li>
<li><b>門縫滲漏公式</b>：採用標準孔口公式 <code>Q_leak [CMH] = 3,600 × Cd × A × √(2·ΔP / ρ)</code>（簡化常溫空氣常數版為 <code>Q_leak [CMH] ≈ 3,020 × A [m²] × √ΔP [Pa]</code>，取 <code>Cd = 0.65</code>、<code>ρ = 1.2 kg/m³</code>）。</li>
<li><b>實戰算例（以單一潔淨室為例）</b>：假設某 ISO 6 製程室設定 <b>+30 Pa</b>，與相鄰氣閘室（+15 Pa，隔 2 扇單開氣密門）、一般區（+15 Pa，隔 1 扇雙開門）相連，室內另有製程排氣 <code>Q_exhaust = 8,000 CMH</code>：
  <ol style="margin:6px 0;padding-left:20px">
  <li><b>計算門縫面積 A</b>：單開門縫隙周長約 6.2 m × 縫寬 2.5 mm ≈ 0.0155 m²（2 扇共 0.031 m²）；雙開門含中縫周長約 10.4 m × 2.5 mm ≈ 0.026 m²；傳遞窗＋庫板接縫估計加計約 0.023 m² <span class="tag">經驗值</span> → <b>總等效滲漏面積 A = 0.080 m²</b>。</li>
  <li><b>算出維持 ΔP = 15 Pa 的漏風量</b>：<code>Q_leak = 3,020 × 0.080 × √15 ≈ 241.6 × 3.873 ≈ <b>936 CMH</b></code>（即「每差 15 Pa、這 3 扇門＋庫板一共會漏出 936 CMH 的風」）。拆開看：單開門每扇 3,020 × 0.0155 × 3.873 ≈ <b>181 CMH</b>、雙開門 3,020 × 0.026 × 3.873 ≈ <b>304 CMH</b>、傳遞窗＋庫板約 269 CMH。這就是下一節快速值的由來：縫寬 2.5 mm 落在下緣；縫寬 3 mm 時雙開門約 365 CMH，4 mm 約 487 CMH，所以雙開門快速值寫 300–500 CMH。</li>
  <li><b>算出 MAU 總補風量</b>：<code>Q_MAU = 8,000（排氣） + 936（維持 15 Pa 滲漏） ≈ 8,936 CMH</code>；若在 MAU 選型加計 10% 風量裕度（只加一層），取約 <b>9,800–10,000 CMH</b>。</li>
  <li><b>反過來問「多補幾 CMH 會多幾 Pa」</b>：<code>ΔP ＝（Q_net ÷（3,020 × A））²</code>，本例 A ＝ 0.080 m²，淨進風每多 100 CMH（936 → 1,036），壓差 15 → 18.4 Pa。推導和圖見 <a href="#pressure">原理分頁</a>「Pa 數是怎麼來的」。</li>
  </ol>
</li>
<li><b>那「門打開瞬間」怎麼辦？</b>門完全打開（<code>A ≈ 2.0 m²</code>）時壓差一定會掉到接近 0 Pa，此時改要求「門洞防倒灌斷面風速 ≥ 0.2–0.3 m/s」（約需 1,440–2,160 CMH），實務上是靠<b>氣閘室雙門互鎖</b>或「短時間開門補風（VAV 瞬間升頻追蹤）」撐住，而不是靠常態多補幾千 CMH 浪費空調。</li>
</ul>
</details>
</section>

<section><h3>為什麼 MAU 不能直接抓「1 次空間體積（1 ACH）」？</h3>
<p class="gist">房間體積和門縫漏風沒有比例關係，直接抓 1 ACH，大空間會浪費冷量，小氣閘室反而壓差不夠。</p>
${HV.fig.compare(
  {ok:false, title:'無腦抓 1 ACH 估算 MAU', lines:['有 15,000 CMH 排氣時直接變大負壓','8,000 m³ 大室少門白耗 140 kW 冷量','60 m³ 小氣閘僅 60 CMH 撐不起正壓','把循環 ACH 與外氣補風混為一談']},
  {ok:true, title:'雙迴路精算分工（數門扇法）', lines:['40–300+ ACH 潔淨度交給 FFU / RCU','MAU 只補排氣 + 門縫滲漏 + 人員新風','15 Pa 單開 150–250 / 雙開 300–500 CMH','外氣精準，大室省電且小氣閘不失壓']},
  {label:'MAU 1 ACH 粗估與雙迴路精算對照'}
)}
<div class="call memo"><b>數門扇 30 秒快速公式</b><code>Q_MAU = max(總製程排氣 + 門扇數 × 每扇漏風量 + 10–15% 裕度, 人員新風 ASHRAE 62.1)</code>。單開氣密門抓 150–250 CMH/扇、雙開氣密門抓 300–500 CMH/扇（15 Pa 基準，經驗值；縫寬 2.5 mm 約 300、4 mm 約 490，見上節算例）。</div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 280" style="width:100%;min-width:500px;height:auto" role="img" aria-label="15 Pa 下門縫寬度與每扇漏風量：雙開門 2.5 mm 約 304 CMH、4 mm 約 487 CMH；單開門 2.5 mm 約 181 CMH">
${(()=>{const X=w=>60+(w-1.5)/3*470,Y=q=>230-q/600*190,dbl=w=>3020*10.4*w/1000*Math.sqrt(15),sgl=w=>3020*6.2*w/1000*Math.sqrt(15);
let s='<path d="M60 30V230H540" fill="none" stroke="var(--ink)" stroke-width="1.2"/>';
s+='<rect x="60" y="'+Y(500)+'" width="470" height="'+(Y(300)-Y(500))+'" fill="var(--brand)" fill-opacity=".08"/><text x="66" y="'+(Y(500)+14)+'" font-size="10.5" fill="var(--brand)">雙開門快速值 300–500</text>';
s+='<rect x="60" y="'+Y(250)+'" width="470" height="'+(Y(150)-Y(250))+'" fill="var(--ok)" fill-opacity=".10"/><text x="66" y="'+(Y(150)-6)+'" font-size="10.5" fill="var(--ok)">單開門快速值 150–250</text>';
s+='<g font-size="10.5" fill="var(--mute)" text-anchor="end">'+[0,200,400,600].map(q=>'<text x="54" y="'+(Y(q)+4)+'">'+q+'</text>').join('')+'</g>';
s+='<g font-size="10.5" fill="var(--mute)" text-anchor="middle">'+[1.5,2.5,3.5,4.5].map(w=>'<text x="'+X(w)+'" y="246">'+w+'</text>').join('')+'</g>';
s+='<text x="64" y="22" font-size="11" fill="var(--mute)">每扇漏風量 (CMH, 15 Pa)</text><text x="530" y="266" font-size="11" fill="var(--mute)" text-anchor="end">平均縫寬 (mm)</text>';
s+='<path d="M'+X(1.5)+' '+Y(dbl(1.5))+'L'+X(4.5)+' '+Y(dbl(4.5))+'" stroke="var(--brand)" stroke-width="2.6"/>';
s+='<path d="M'+X(1.5)+' '+Y(sgl(1.5))+'L'+X(4.5)+' '+Y(sgl(4.5))+'" stroke="var(--ok)" stroke-width="2.6"/>';
s+='<text x="'+X(3)+'" y="'+(Y(dbl(3))+22)+'" font-size="11" font-weight="700" fill="var(--brand)">雙開門（周長 10.4 m）</text>';
s+='<text x="'+X(3)+'" y="'+(Y(sgl(3))+22)+'" font-size="11" font-weight="700" fill="var(--ok)">單開門（周長 6.2 m）</text>';
[[2.5,dbl,'304'],[4,dbl,'487'],[2.5,sgl,'181']].forEach(([w,f,t])=>{s+='<circle cx="'+X(w)+'" cy="'+Y(f(w))+'" r="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="'+(X(w)-8)+'" y="'+(Y(f(w))-10)+'" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="end">'+t+'</text>'});
return s})()}
</svg></div></div>
<details class="more"><summary>展開：三大 1 ACH 踩雷情境與雙迴路實務分工</summary>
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
</ul>
</details>
</section>

<section><h3>人員新風怎麼估，和「排氣＋滲漏」比誰大</h3>
<p class="gist">MAU 外氣量取「排氣＋門縫滲漏＋裕度」與「人員新風」兩者的大值；無塵室通常是前者遠大，人員新風只在無排氣的小空間才會主導。</p>
${HV.fig.compare(
  {title:'製程區（有排氣）', lines:['排氣 12,800 + 滲漏 800 CMH','× 1.10 裕度 → 約 15,000 CMH','人員新風僅 630 CMH','→ 排氣主導，MAU 取 15,000']},
  {title:'控制室／更衣（無排氣）', lines:['門縫滲漏約 400 CMH','30 人新風 486 CMH','→ 人員新風主導','MAU 取 486 CMH 以上']},
  {label:'MAU 外氣量由哪一項主導'}
)}
<div class="call memo"><b>口訣：兩個算完取大的，不要相加</b><code>Q_MAU = max(排氣 + 滲漏 + 裕度, 人員新風)</code>。排出去的外氣本來就是新鮮外氣補進來的，人員已經在呼吸它，不必再疊一次。</div>
<details class="more"><summary>展開：ASHRAE 62.1 人員新風公式、算例與 CO₂ 交叉檢核</summary>
<dl class="spec">
<dt>呼吸區外氣量</dt><dd><code>V_bz = R_p × P_z + R_a × A_z</code>（人員項 + 面積項）<span class="tag">ASHRAE 62.1 換氣率法</span></dd>
<dt>示範數值</dt><dd>辦公空間 <code>R_p = 2.5 L/s·人</code>、<code>R_a = 0.3 L/s·m²</code>（ASHRAE 62.1 Table 6-1 辦公類）。<b>⚠ 62.1 沒有「無塵室」類別</b>，此處僅示範算法，實際依業主規範或當地法規。</dd>
<dt>配送效率</dt><dd>天花板送冷風、天花板回風時 <code>E_z = 1.0</code>，<code>V_oz = V_bz / E_z</code>。</dd>
</dl>
<p><b>算例 1：製程區</b> 500 m²、10 人：<code>2.5 × 10 + 0.3 × 500 = 25 + 150 = 175 L/s ≈ 630 CMH</code>。同區製程排氣 12,800 CMH、4 扇單門滲漏約 4 × 200 = 800 CMH（本章單門快速值 150–250 CMH 取中值 <span class="tag">經驗值</span>），加 10% 裕度：<code>(12,800 + 800) × 1.10 ≈ 15,000 CMH</code>。<code>max(15,000, 630) = 15,000 CMH</code> → 排氣主導，人員新風只占約 4%。</p>
<p><b>算例 2：控制室</b> 200 m²、30 人、無排氣、2 扇單門滲漏約 2 × 200 = 400 CMH：人員新風 <code>2.5 × 30 + 0.3 × 200 = 135 L/s ≈ 486 CMH</code> → <b>人員新風主導</b>，MAU 至少 486 CMH；多出來的外氣會使該室正壓偏高，要用餘壓閥或回風調整。</p>
<p><b>CO₂ 交叉檢核</b>（穩態）：<code>每人外氣量 = 每人 CO₂ 產生率 ÷ (室內 − 室外濃度)</code>。以輕度活動約 0.005 L/s·人 <span class="tag">⚠ 推測值，依 ASHRAE 62.1 附錄核對</span>、室內上限 1,000 ppm（環境部室內空氣品質標準，8 小時平均）、室外約 420 ppm：<code>0.005 ÷ (580 × 10⁻⁶) ≈ 8.6 L/s ≈ 31 CMH/人</code>。人多的空間可用這個值快速檢查。</p>
</details>
<div class="recall"><p>製程區排氣 + 滲漏需要 15,000 CMH、人員新風 630 CMH，MAU 外氣量取多少？</p><div>15,000 CMH。取兩者大值，不相加；排氣補風本身就是新鮮外氣。</div></div>
<div class="recall"><p>ASHRAE 62.1 呼吸區外氣量公式？</p><div>V_bz = R_p × 人數 + R_a × 面積（辦公類 2.5 L/s·人、0.3 L/s·m²）。</div></div>
</section>

<section><h3>壓差控制架構與感測器配置</h3>
<p class="gist">依排氣變動的快慢，選擇壓差 PID、風量追蹤或文氏管閥，並用中央穩壓管網作為參考基準。</p>
${HV.fig.tree({
  q:'製程排氣是否頻繁啟停或劇烈變動？',
  yes:{q:'要求 <1 秒反應且靜壓波動大？', yes:{t:'文氏管閥（Venturi）',sub:'免直管段 · 抗靜壓波動'}, no:{t:'風量差追蹤（Tracking）',sub:'0.5–2 s 前饋 + 壓差微調'}},
  no:{q:'純靜態正壓且無製程排氣？', yes:{t:'直接 PID + 餘壓閥',sub:'防 MAU 過補頂爆庫板'}, no:{t:'直接壓差閉迴路 PID',sub:'需設開門延時濾波'}}
},{label:'壓差控制架構選型決策樹'})}
<details class="more"><summary>展開：四種控制方式比較表與感測器參考基準配置</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>控制方式</th><th>動作原理</th><th>響應速度與精度</th><th>適用場景</th></tr></thead>
<tbody>
<tr><td><b>直接壓差閉迴路（PID + 壓差傳送器）</b></td><td>量測室壓對參考壓差，直接調節 MAU 送風風門 / VFD 或回風排氣風門</td><td>中等；易受開門短暫擾動影響，需設延時濾波</td><td>排氣量固定或變動緩慢的標準潔淨室</td></tr>
<tr><td><b>風量差追蹤（Flow Tracking / Offset）</b></td><td>量測排氣總風量 + 固定正壓風量差（Offset），前饋控制 MAU 補風閥</td><td>極快（0.5–2 秒內補償 <span class="tag">依閥件</span>），不受開門瞬時擾動影響</td><td>製程排氣（Acid / VOC / Scrubber）頻繁啟停之晶圓廠與實驗室</td></tr>
<tr><td><b>文氏管閥（Venturi Valve）</b></td><td>機械彈簧壓力無關型定/變風量閥，抗管網靜壓波動</td><td>極快（&lt; 1 秒），免直管段要求、精度高</td><td>高階實驗室、高精度壓差控制或排氣劇烈變動支管</td></tr>
<tr><td><b>餘壓閥 / 洩壓風門（Barometric Damper）</b></td><td>機械配重式止回洩壓閥，壓差超過設定值即自動推開排風至走廊</td><td>純機械即時動作，無需電源或 DDC</td><td>無排氣的純正壓潔淨室，防止 MAU 補風過大把庫板推爆</td></tr>
</tbody></table></div>
<ul>
<li><b>參考壓力基準點（Reference Point）</b>：大型廠房不可直接以「室外大氣」作為每一間的參考點（受風速與煙囪效應影響極大），應於建築物中央無風處或主走廊設置<b>穩壓參考管網（Static Pressure Reference Header）</b>，再以各區對參考管網量測並換算級間壓差。</li>
<li><b>取壓口位置</b>：必須裝設於遠離送風口、回風口及門扇直吹氣流的天花板或牆面平滑處，避免動壓干擾靜壓讀值。</li>
<li><b>與 MAU / Exhaust 連鎖</b>：製程排氣機跳脫或風門關閉時，MAU 須同步降載或開啟洩壓旁通，避免潔淨室超壓損壞庫板天花；反之排氣啟動時 MAU 須先補風或連動升頻。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">最常見的錯誤：把循環風量算進正壓補風，以及排氣變動很大的區域只用反應慢的壓差 PID。</p>
<div class="trap">
  <div><b>錯誤</b>計算壓差補風時把 RCU / FFU 循環風量混入 MAU 補風計算。</div>
  <div><b>後果</b>誤判補風餘裕充足，實際開門或排氣啟動時主區立刻失壓。</div>
  <div><b>正確</b>明確區分「內部循環風量」與「淨外氣補風（MAU = 排氣 + 滲漏）」。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>製程排氣頻繁啟停的區域，純靠壓差 PID 閉迴路追趕。</div>
  <div><b>後果</b>排氣一開即大負壓，PID 反應不及且風門持續震盪（Hunting）。</div>
  <div><b>正確</b>改採「排氣流量前饋追蹤 + 壓差微調（Cascade）」控制。</div>
</div>
<details class="more"><summary>展開：完整四項常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>計算壓差補風時把 RCU / FFU 循環風量混入計算</td><td>誤判補風餘裕充足，實際開門或排氣時立刻失壓</td><td>明確區分「循環風量」與「淨外氣補風（MAU = 排氣 + 滲漏）」</td></tr>
<tr><td>未設氣閘室直接開門通往非潔淨走廊</td><td>每次開門即造成主區壓差歸零、室外微粒大量湧入</td><td>對外人流、物流出入口一律設置互鎖氣閘室或 Air Shower</td></tr>
<tr><td>純靠壓差 PID 控制高變動排氣區域</td><td>排氣一開即大負壓，PID 追趕不及且容易震盪（Hunting）</td><td>改採「排氣流量前饋追蹤 + 壓差微調（Cascade）」控制</td></tr>
<tr><td>沒有計算緊急全排或單室超壓保護</td><td>MAU 故障全開時庫板天花被頂起，或排氣全開時天花被吸塌</td><td>設計機械式洩壓閥或高/低壓差硬體連鎖停機保護</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼潔淨室壓差控制不能只用「1 ACH 空間體積」估算 MAU 補風量？</p><div>因為漏風量取決於門縫面積而非房間體積；大空間少門抓 1 ACH 會白耗大量除濕冷量，有製程排氣會變負壓，小氣閘抓 1 ACH 則會補風不足失壓。</div></div>
<div class="recall"><p>為什麼大型廠房不可直接以「室外大氣」作為各區壓差傳送器的參考點？</p><div>室外受風壓與煙囪效應影響極大，應在建築中央無風處或主走廊設置穩壓參考管網（Static Pressure Reference Header）作為統一基準。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>級間壓差實務取 10–15 Pa（防逆流 2.6–3.2 m/s），單門壓差上限 ≤ 30–35 Pa，靠氣閘分級疊加。</li>
<li>FFU / RCU 內部循環不影響正壓，MAU 補風只算「製程排氣 + 門縫滲漏 + 裕度」。</li>
<li>快速估算（15 Pa）：單開氣密門 150–250 CMH/扇、雙開門 300–500 CMH/扇，不可無腦抓 1 ACH。</li>
<li>排氣頻繁變動區須採「風量差前饋追蹤 + 壓差微調」，純正壓區須配機械餘壓閥防爆板。</li>
<li>大型廠房須設中央穩壓參考管網，取壓口避開送回風直吹與門扇氣流。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-4；ASHRAE Handbook—HVAC Applications「Clean Spaces」；ASHRAE Laboratory Design Guide。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>風量平衡表和滲漏一起審</b>沒有門縫滲漏計算書，或只寫 MAU 減排氣的差值，就無法確認正壓餘裕夠不夠。</div>
  <div><b>排氣最大、最小都要檢查</b>排氣會變動時，要同時檢查排氣最少、MAU 降到最低轉速時，會不會反而壓差過高。</div>
  <div><b>傳送器量程要配合壓差</b>10–15 Pa 的壓差應該選 0–50 Pa 或 ±50 Pa，不能用 0–500 Pa 這種粗量程。</div>
</div>

<div class="nums">
  <div class="num"><b>0–50 Pa</b><span>微壓差計合理量程</span><small>對應 10–15 Pa 級間壓差（依型錄）</small></div>
  <div class="num"><b>≥ 5 Pa</b><span>同等級相鄰區壓差</span><small>維持明確氣流方向（ISO 14644-4）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">壓差牽涉 MAU、排氣、氣密門和 BMS，缺分區圖、滲漏計算或因果矩陣（C&E）就退件。</p>
<ul class="chk">
<li>全廠分區壓差梯度圖（Pressure Zoning Plan），明確標示各區潔淨度等級、設定絕對壓差（Pa）與級間流向箭頭</li>
<li>各區空間風量平衡表（Air Balance Schedule），逐區列出 MAU 補給量、各項製程排氣量、估算門縫滲漏量與正壓餘裕</li>
<li>門縫滲漏計算書（列明各型門扇尺寸、門縫面積假設、傳遞窗與貫穿孔係數）</li>
<li>壓差傳送器（Differential Pressure Transmitter）規格書（量程、精度、反應時間、歸零功能、輸出訊號）</li>
<li>風門與控制閥選型資料（VAV 流量站、文氏管閥、電動調節風門之特性曲線、洩漏等級與執行器反應時間）</li>
<li>壓差控制邏輯與因果矩陣（Cause &amp; Effect Matrix），含正常運轉、開門延時、排氣跳機、火警連鎖</li>
<li>氣閘室互鎖控制與門扇氣密條／自動閉合器配合界面說明</li>
</ul>
<details class="more"><summary>展開：跨系統整合送審核對說明</summary>
<p>壓差與氣流控制往往橫跨 MAU、製程排氣、氣密門與 BMS 自控廠商，審查時須要求系統整合承包商彙整同一份平衡資料，避免各家各算各的造成邊界漏風或控制搶風。</p>
</details>
</section>

<section><h3>風量平衡與計算核對</h3>
<p class="gist">照順序核對：排氣最大和最小兩種工況、裕度沒有重複加、氣閘室恢復時間、傳送器量程。</p>
${HV.fig.flow([
  {t:'排氣最大/最小', sub:'雙工況檢核 MAU'},
  {t:'滲漏不疊加裕度', sub:'單層裕度防超壓'},
  {t:'氣閘恢復時間', sub:'開門緩衝與互鎖'},
  {t:'傳送器量程', sub:'0–50 Pa 級距'}
],{label:'風量平衡與儀表計算四步核對'})}
<ul class="chk">
<li>各區 <code>MAU 補給 ≥ 總製程排氣 + 總滲漏風量</code>，且同一區域不重複加計安全裕度</li>
<li>當製程排氣為變動值（如機台待機 vs 運轉）時，平衡表須同時檢核「最大排氣」與「最小排氣」兩種工況</li>
<li>確認 MAU 變頻器最低轉速 / 風門最小開度能滿足「最小排氣工況」而不致超壓</li>
<li>氣閘室開門瞬間（或互鎖失效時）之緩衝風量與恢復時間說明已納入評估</li>
<li>壓差傳送器量程合理（例：設計壓差 15 Pa，選用 0–50 Pa 或 -25~+50 Pa，不可選用 0–500 Pa 導致精度不足）</li>
</ul>
</section>

<section><h3>圖面與控制界面核對</h3>
<p class="gist">確認取壓點沒有被出風直吹、參考管網連續，以及 VAV 前後直管段夠長、警報有延時設定。</p>
<ul class="chk">
<li>平面圖清楚標示壓差取壓點位置（避開送回風口直吹、門扇擺動範圍）與參考壓力管網（Reference Header）路徑</li>
<li>壓差顯示面板（機械式指針微壓計或數位顯示器）安裝於氣閘室/潔淨室入口顯眼處，方便人員進門前確認正壓</li>
<li>VAV 風量站 / 文氏管閥前後直管段長度符合原廠型錄要求</li>
<li>BMS 控制畫面與警報延時（Time Delay）設定合理，避免人員正常開關門即觸發誤警報</li>
<li>與消防排煙、毒氣偵測緊急排氣之連鎖界面已標註（消防與電氣部分請相關專業另行審查）</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">常見退件原因：沒附滲漏計算、傳送器量程太大、缺排氣補償和警報延時。</p>
${HV.fig.compare(
  {ok:false, title:'常見送審缺漏', lines:['平衡表只列 MAU 減排氣，缺滲漏依據','15 Pa 壓差選用 0–250 Pa 粗量程錶','未附製程排氣啟停補償與反應時間','缺氣閘互鎖與開門警報延時秒數']},
  {ok:true, title:'業主端審查意見重點', lines:['要求補充門扇與傳遞窗滲漏計算書','退回並要求改選 ±50 Pa 或 0–50 Pa','要求補充追蹤邏輯與執行器反應時間','明確定義互鎖方式與延時秒數']},
  {label:'常見壓差送審缺漏與業主意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>壓差傳送器直接選用一般風管常見的 0–250 Pa 或 0–500 Pa 量程。</div>
  <div><b>後果</b>10–15 Pa 僅佔滿量程 3–6%，解析度與精度嚴重不足導致控制漂移。</div>
  <div><b>正確</b>選用 0–50 Pa 或 -25~+50 Pa 微壓差級距，並標明歸零功能。</div>
</div>
<details class="more"><summary>展開：四大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>風量平衡表未列出門縫滲漏估算</td><td>送審風量平衡表僅列 MAU 與製程排氣差值，未見各區門扇、傳遞窗之滲漏風量計算依據，請補充計算書以確認餘裕足夠。</td></tr>
<tr><td>壓差感測器選用量程過大</td><td>設計級間壓差為 10–15 Pa，惟送審壓差傳送器量程為 0–250 Pa，解析度與精度恐不足以穩定控制，請改選 ±50 Pa 或 0–50 Pa 級距。</td></tr>
<tr><td>未說明排氣突變時之補償邏輯</td><td>本區有多組製程排氣間歇運轉，未見 MAU 補風與排氣之追蹤補償邏輯及執行器反應時間，請補充控制說明。</td></tr>
<tr><td>缺氣閘門互鎖與壓差警報延時設定</td><td>請明確說明氣閘室雙門互鎖方式，以及開門期間壓差低警報之延時秒數（避免人員進出頻繁誤報）。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查「製程排氣為變動值」的潔淨室風量平衡表時，須同時檢核哪兩種工況？</p><div>必須同時檢核「最大排氣」與「最小排氣」工況，並確認 MAU 最低轉速與最小開度在最小排氣時不會造成室內超壓。</div></div>
<div class="recall"><p>若設計級間壓差為 15 Pa，送審壓差傳送器量程寫 0–250 Pa 為什麼要退件？</p><div>15 Pa 在 0–250 Pa 量程中比例過低，解析度與控制精度不足，應要求改選 ±50 Pa 或 0–50 Pa 級距。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>送審須備齊壓差梯度圖、含滲漏估算的風量平衡表、控制邏輯因果矩陣與氣閘互鎖說明。</li>
<li>製程排氣變動時，須同時檢核最大與最小排氣工況，確保不欠風也不超壓。</li>
<li>壓差傳送器量程須匹配 10–15 Pa 級距（如 0–50 Pa 或 ±50 Pa），不可選 0–250 Pa 以上。</li>
<li>平面圖須標示參考壓力管網與避開直吹的取壓點，氣閘入口須設顯眼壓差顯示。</li>
<li>消防排煙與緊急毒氣排氣連鎖界面須標註，並明寫請消防與電氣專業另行審查。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-4；ASHRAE Handbook—HVAC Applications「Clean Spaces」；業主方潔淨室空調送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>壓差上不去，八成是漏風</b>現場壓差建不起來，多半是庫板接縫、穿牆孔和門底封條在漏，不是風量算錯。</div>
  <div><b>引壓管不能折、不能接反</b>High（+）接高壓的潔淨區，Low（−）接低壓區或參考管網。接反了，PID 會往反方向失控。</div>
  <div><b>TAB 前先用手電筒找漏</b>在暗室用手電筒巡檢庫板和套管封堵，再用紙夾在門底測試，確認自動密封條有觸地。</div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">先完成庫板氣密和穿牆封堵，再裝風門、參考壓力管和氣密門互鎖，最後做局部檢漏再進 TAB。</p>
${HV.fig.flow([
  {t:'庫板打膠氣密', sub:'牆板天花門框收邊'},
  {t:'穿牆孔封堵', sub:'氣密套管與彈性泥'},
  {t:'風門與流量站', sub:'依流向與直管段'},
  {t:'參考壓管佈設', sub:'不折彎並標迴路'},
  {t:'氣密門與互鎖', sub:'調校底封條與閉門器'},
  {t:'照光檢漏試吹', sub:'確認無漏光進 TAB', hold:true}
],{label:'潔淨室壓差系統施工六步驟'})}
<details class="more"><summary>展開：六階段施工順序與界面交接明細</summary>
<ol class="flow">
<li><b>庫板與建築氣密施工</b>潔淨室牆板、天花板拼縫打膠（Silicone）、門框與傳遞窗氣密收邊</li>
<li><b>貫穿孔密封</b>所有風管、冰水管、電纜橋架與製程管線穿牆/穿天花處施作氣密套管與封堵</li>
<li><b>控制風門與流量站安裝</b>VAV / CAV 風門、文氏管閥依氣流方向與直管段要求安裝</li>
<li><b>參考壓管與取壓點佈設</b>安裝無塵級取壓面板、敷設氣密引壓管（不折彎、標示迴路編號）至壓差傳送器</li>
<li><b>氣密門與互鎖安裝</b>氣密門安裝、底部自動升降氣密條（Drop Seal）調校、門閉合器力道調整與互鎖接線</li>
<li><b>局部漏風檢查與試吹</b>確認壓差控制迴路暢通，準備進入 TAB 風量平衡與壓差調校</li>
</ol>
</details>
</section>

<section><h3>庫板氣密與穿牆密封（決定滲漏量的關鍵）</h3>
<p class="gist">穿牆套管沒封實、門底封條沒觸地，等效洩漏面積會暴增，壓差就完全建不起來。</p>
${HV.fig.compare(
  {ok:false, title:'氣密施工不良', lines:['穿牆開方孔未填實直接漏至走廊','天花 Blind Panel 打膠斷點有氣泡','門底自動升降膠條懸空漏風吹哨','MAU 全開仍無法建立目標正壓']},
  {ok:true, title:'氣密與門封條達標', lines:['穿牆設套管並以氣密泥完全填實','低揮發矽利康連續填縫無斷點','門底 Drop Seal 夾紙測試抽不出','TAB 前通過暗室手電筒照光檢漏']},
  {label:'庫板與穿牆氣密施工對照'}
)}
<details class="more"><summary>展開：庫板打膠、穿牆封堵與 TAB 前照光檢查點</summary>
<ul>
<li>庫板接縫、天花 Blind Panel 與燈具開孔周邊須使用無塵室專用低揮發矽利康連續填縫，不可有斷點或氣泡。</li>
<li>管線穿牆處不可直接開方孔任由管線穿過，必須加設套管並以防火氣密泥或彈性密封材填實。</li>
<li>氣密門關閉後，門扇四周膠條應均勻貼合門框，底部自動降落式門封條須確實觸地密封（以紙張夾持測試抽不出為準 <span class="tag">經驗值</span>）。</li>
</ul>
<div class="call hold"><b>建築氣密與門封條檢查點</b>在啟動 TAB 壓差平衡之前，承包商須會同監造進行「暗室手電筒照光檢漏」或目視巡檢，確認庫板接縫、穿牆孔與門縫無明顯漏光/漏風縫隙。</div>
</details>
</section>

<section><h3>取壓管與感測器安裝要點</h3>
<p class="gist">引壓管要防止被壓扁，高低壓接法要仔細核對；微壓計要水平安裝，在沒有風的狀態下歸零。</p>
<div class="call memo"><b>引壓管接法防呆口訣</b>「High 接乾淨（+），Low 接髒或參考（-）」；微壓計對重力敏感，務必垂直水平固定且無風歸零。</div>
<details class="more"><summary>展開：引壓管保護、高低壓端接法與水平校準規範</summary>
<ul>
<li><b>引壓管氣密與固定</b>：壓差取壓軟管（常見 PU 或銅管）沿線應固定保護，不可被天花蓋板壓扁或受現場施工踩踏折損。</li>
<li><b>高/低壓端接法</b>：務必核對感測器 High（+）接高壓潔淨區、Low（-）接低壓區或參考壓力管網，接反將導致 PID 反向失控。</li>
<li><b>水平校準</b>：微壓差傳送器（尤其機械式指針微壓計）內部膜片對重力敏感，安裝必須完全垂直/水平並於無風狀態下歸零。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的缺失：天花板上方的穿牆孔沒封、門底膠條懸空、引壓管接反、取壓口被出風直吹。</p>
<div class="trap">
  <div><b>錯誤</b>取壓面板裝在 HEPA 出風正下方或回風口旁，或引壓管高低壓接反。</div>
  <div><b>後果</b>量到動壓劇烈跳動或讀值為負，導致 MAU 風門全開或全關異常震盪。</div>
  <div><b>正確</b>取壓口設於避開送回風的平滑牆面/天花，並逐條核對 High（+）/ Low（-）接線。</div>
</div>
<details class="more"><summary>展開：四大常見施工缺失與現場後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>天花板上方大量管線穿牆孔未封堵</td><td>空氣直接從靜壓箱大量洩漏至非潔淨區，MAU 全開也建立不起正壓</td></tr>
<tr><td>門扇底部自動升降氣密條未調校或門縫過大</td><td>門底形成巨大漏風口，壓差偏低且門底出現明顯高速吹風哨音</td></tr>
<tr><td>壓差引壓管高低壓端接反或管路漏氣</td><td>控制系統讀數為負值或零，造成 MAU 風門全開或全關異常震盪</td></tr>
<tr><td>取壓面板裝在 HEPA 出風正下方或回風口旁</td><td>量測到氣流動壓而非真實室壓，數值劇烈跳動無法穩定控制</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>啟動 TAB 壓差平衡前，現場應如何快速檢查庫板、穿牆孔與門底氣密是否合格？</p><div>執行「暗室手電筒照光檢漏」檢查庫板接縫與穿牆套管是否漏光，並以紙張夾持門底自動升降封條，確認無法抽出。</div></div>
<div class="recall"><p>壓差傳送器的 High（+）與 Low（-）接反，現場會出現什麼異常現象？</p><div>BMS 壓差讀數變成負值或零，導致 PID 控制迴路反向動作，使 MAU 補風風門全開超壓或全關失壓震盪。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>現場壓差做不起來八成源自建築氣密不良，天花上方穿牆孔必須設套管並以氣密泥填實。</li>
<li>氣密門底部自動升降封條（Drop Seal）須調校至夾紙測試抽不出，避免門底漏風哨音。</li>
<li>啟動 TAB 壓差平衡前，須完成「暗室手電筒照光檢漏」確認無明顯漏光縫隙。</li>
<li>引壓管沿線須固定防壓扁，High（+）接高壓區、Low（-）接低壓或參考管網，絕不可接反。</li>
<li>微壓計與取壓面板須水平固定、避開 HEPA 出風與回風口直吹，並於無風狀態歸零。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-4；SMACNA 管路密封標準；無塵室庫板與自控施工實務。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>先平衡風量再調 PID</b>製程排氣和 MAU 總風量的 TAB 還沒做完前，不要急著調壓差 PID。</div>
  <div><b>靜態壓差要配煙霧測試</b>關門量級間壓差之外，還要用煙霧確認每個門縫都是往外吹，沒有倒灌。</div>
  <div><b>動態測開門和排氣變化</b>實測開門規定秒數後多久恢復，以及排氣啟動、停止時的補償和超調量。</div>
</div>

<div class="nums">
  <div class="num"><b>±1–2 Pa</b><span>現場錶與 BMS 誤差</span><small>經校正微壓計比對基準（經驗值）</small></div>
  <div class="num"><b>15–30 s</b><span>開門壓差恢復時間</span><small>關門後恢復穩定無震盪（依案場）</small></div>
  <div class="num"><b>≥ 5 Pa</b><span>ISO 14644-3 下限</span><small>相鄰不同潔淨等級壓差（ISO 14644-3）</small></div>
</div>

<section><h3>測試階段總覽（對應 ISO 14644-3 與 L1–L5）</h3>
<p class="gist">從 L1 / L2 單件校正、L3 總風量平衡、L4 靜態和動態壓差測試，到 L5 煙霧和斷電整合測試。</p>
${HV.fig.timeline([
  {t:'L1/L2', d:'校正與風門檢查'},
  {t:'L3', d:'TAB與零點歸零'},
  {t:'L4', d:'靜態與動態測試'},
  {t:'L5', d:'煙霧與連鎖整合'}
],{label:'壓差控制 L1–L5 測試階段時序'})}
<details class="more"><summary>展開：L1–L5 各階段測試重點與執行見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試重點</th><th>執行 / 見證</th></tr></thead>
<tbody>
<tr><td><b>L1 / L2 設備檢查</b></td><td>壓差傳送器出廠校正報告確認、VAV 風門／文氏管閥動作檢查</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機與分區平衡</b></td><td>MAU 與製程排氣 TAB 風量平衡、壓差傳送器通電歸零與迴路測試</td><td>TAB 單位、自控廠</td></tr>
<tr><td><b>L4 壓差靜態與動態測試</b></td><td>各區靜態壓差量測（ISO 14644-3）、門開關恢復時間、排氣啟停補償測試</td><td>TAB + 自控廠，CxA 主持</td></tr>
<tr><td><b>L5 整合與氣流視覺化</b></td><td>氣流方向煙霧測試（Smoke Test）、全廠斷電復電與防火連鎖測試</td><td>驗證單位、業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">封堵完成、各風機系統做完初步 TAB、壓差錶已歸零、氣閘室互鎖正常，才可以開始試車。</p>
<ul class="chk">
<li>全區庫板、天花、門扇氣密條與穿牆管線封堵已完成檢查，潔淨室門均處於正常閉合狀態</li>
<li><a href="#mau">MAU</a>、<a href="#rcu">RCU</a> / <a href="#ffu">FFU</a> 與 <a href="#exhaust">製程排氣系統</a> 已完成個別單機試車與初步總風量 TAB</li>
<li>所有壓差傳送器與現場微壓差錶已完成零點歸零（Zero Calibration，將 High/Low 端短接或同時通大氣歸零）</li>
<li>氣閘室門鎖互鎖（Interlock）功能已測試正常，人員進出不得同時開啟兩道門</li>
</ul>
<details class="more"><summary>展開：壓差平衡前置鎖定規定</summary>
<div class="call hold"><b>壓差平衡前置鎖定</b>所有製程排氣風量與 MAU 總補風量尚未依設計圖完成 TAB 之前，不可強行調整壓差 PID 參數，否則後續排氣一改全盤重調。</div>
</details>
</section>

<section><h3>壓差設定與動態驗證步驟</h3>
<p class="gist">照順序做：靜態量測、門縫煙霧測試、開門恢復、排氣啟停補償，以及超壓和低壓警報連鎖。</p>
${HV.fig.flow([
  {t:'靜態壓差量測', sub:'ISO 14644-3 核對 BMS'},
  {t:'門縫煙霧測試', sub:'上中下 100% 正向外吹'},
  {t:'開門恢復測試', sub:'開門 10–15 s 測恢復'},
  {t:'排氣補償測試', sub:'驗追蹤速度與超調量'},
  {t:'警報連鎖測試', sub:'低壓延時與洩壓保護'}
],{label:'壓差靜態與動態五步驗證流程'})}
<details class="more"><summary>展開：五步測試操作方法與量測細節</summary>
<ol class="flow">
<li><b>靜態壓差量測（ISO 14644-3）</b>全區關門、製程排氣達設計工況下，以經校正的精密數位微壓計於各門縫處實測級間壓差並與 BMS 讀值核對</li>
<li><b>氣流方向測試（Airflow Direction / Smoke Test）</b>於各級門縫上方、中段、底部及傳遞窗釋放無塵煙霧（如純水霧或乙二醇煙霧），確認氣流穩定由高潔淨區吹向低潔淨區，無逆流渦流</li>
<li><b>開門干擾與恢復測試</b>開啟氣閘門規定秒數（例：10–15 秒）後關閉，記錄壓差跌落幅度與恢復至設定值之時間（Recovery Time）</li>
<li><b>排氣啟停補償測試</b>模擬製程排氣分區啟停或切換，驗證 MAU 補風閥 / 變頻追蹤反應速度與壓差超調量（Overshoot / Undershoot）</li>
<li><b>警報與連鎖測試</b>人為製造低壓差（如開門超時）與超壓，確認 BMS 延時後正確發報及洩壓保護動作</li>
</ol>
</details>
</section>

<section><h3>驗收標準</h3>
<p class="gist">驗收標準：級間壓差在設計值 ±2–3 Pa（最低不低於 5 Pa）、煙霧 100% 往外吹、開門後 15–30 秒內恢復。</p>
<div class="trap">
  <div><b>錯誤</b>MAU 與製程排氣總風量尚未完成 TAB 平衡，就急著調整壓差 PID 參數。</div>
  <div><b>後果</b>後續排氣風量一調整，全廠壓差平衡連動跑掉，所有 PID 必須推翻重調。</div>
  <div><b>正確</b>先鎖定總風量 TAB 達標並完成壓差錶歸零，再進行壓差 PID 與動態驗證。</div>
</div>
<details class="more"><summary>展開：ISO 14644-3 壓差與氣流驗收標準明細</summary>
<dl class="spec">
<dt>級間壓差準確度</dt><dd>各相鄰區域實測壓差維持在設計值容許範圍內（常見設計值 ±2–3 Pa，或依 ISO 14644-3 規定不得低於下限 5 Pa <span class="tag">依規範</span>）</dd>
<dt>微壓計與 BMS 偏差</dt><dd>現場校正儀表與 BMS 顯示值誤差通常要求 ≤ ±1–2 Pa <span class="tag">經驗值</span></dd>
<dt>氣流方向</dt><dd>所有邊界門縫與開口煙霧測試必須 100% 呈正向外吹，不得有雙向擺盪或逆流</dd>
<dt>開門恢復時間</dt><dd>關門後壓差應於規範時間內（常見 15–30 秒內 <span class="tag">依案場</span>）恢復穩定，無持續震盪</dd>
</dl>
</details>
</section>

<div class="recall"><p>進行靜態壓差量測前，現場壓差傳送器與指針微壓計必須先完成什麼校正動作？</p><div>必須完成零點歸零（Zero Calibration），將 High 與 Low 兩端短接或同時通大氣確認讀數歸零。</div></div>
<div class="recall"><p>氣流方向煙霧測試（Smoke Test）時，門縫上、中、下三個位置的驗收標準是什麼？</p><div>所有邊界門縫與傳遞窗開口的煙霧必須 100% 穩定由高潔淨區吹向低潔淨區，不得出現雙向擺盪或逆流渦流。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>未完成 MAU 與製程排氣總風量 TAB 平衡前，不可強調壓差 PID 參數。</li>
<li>試車前所有微壓差傳送器與現場指針錶須完成 High/Low 短接或通大氣零點歸零。</li>
<li>靜態壓差依 ISO 14644-3 量測，維持設計值 ±2–3 Pa 且不低於 5 Pa，與 BMS 誤差 ≤ ±1–2 Pa。</li>
<li>門縫上中下與傳遞窗煙霧測試須 100% 正向外吹，開門 10–15 秒關閉後須於 15–30 秒內恢復。</li>
<li>必須實測製程排氣啟停補償與低壓延時／超壓洩壓連鎖動作。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-3（Test B4, B5）；NEBB Cleanroom Performance Testing；ASHRAE Guideline 0。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>壓差是最早的警報</b>壓差比微粒計數器更早反應門封磨損、打膠龜裂，或有人偷接局部排氣。</div>
  <div><b>異常先看現場錶和門</b>壓差異常時，先確認門有沒有關好、排氣總風量、引壓管是否歸零或漏氣。</div>
  <div><b>非生產時段也要正壓</b>夜間或歲修製程停機時，MAU 仍要維持至少 5–10 Pa 正壓，避免髒空氣倒灌。</div>
</div>

<div class="nums">
  <div class="num"><b>≥ 5–10 Pa</b><span>非生產時段正壓</span><small>夜間或歲修 MAU 不可全停（經驗值）</small></div>
  <div class="num"><b>1 年</b><span>微壓計校正週期</span><small>歸零、多點校正與煙霧再驗（經驗值）</small></div>
</div>

<section><h3>日常監控與壓差趨勢判讀</h3>
<p class="gist">壓差慢慢降，是漏風變多或濾網堵；突然升高，是排氣堵住；週期性上下震盪，是 PID 或風門連桿有問題。</p>
${HV.fig.tree({
  q:'壓差異常趨勢呈現哪一種特徵？',
  yes:{q:'緩慢逐月下降或突然偏低？', yes:{t:'門封磨損 / 排氣突增',sub:'查門禁、濾網壓差與偷接排氣'}, no:{t:'突然升高或負值',sub:'查排氣誤關 / 引壓管阻塞'}},
  no:{q:'呈現週期性震盪（Hunting）？', yes:{t:'PID 太敏 / 連桿間隙',sub:'切手動固定開度確認根因'}, no:{t:'現場錶與 BMS 差大',sub:'拔管確認零點與引壓管氣密'}}
},{label:'潔淨室壓差異常趨勢排查決策樹'})}
<details class="more"><summary>展開：三種壓差趨勢異常之物理成因解析</summary>
<dl class="spec">
<dt>壓差緩慢逐月下降</dt><dd>常見原因為門封條磨損、庫板打膠龜裂、MAU 濾網接近終阻未換，或現場偷偷新增未登記的局部排氣</dd>
<dt>壓差突然升高</dt><dd>製程排氣風門誤關、Scrubber 阻塞導致排氣量下降，或壓差傳送器零點飄移</dd>
<dt>壓差呈現週期性震盪（Hunting）</dt><dd>PID 積分時間過短、風門連桿間隙過大（Deadband），或與相鄰區域控制迴路互相搶風</dd>
</dl>
</details>
</section>

<section><h3>定期保養與校正週期表</h3>
<p class="gist">每天看 BMS 趨勢、每月查門封和現場錶、每季清引壓管和探針、每年歸零並做多點校正。</p>
${HV.fig.timeline([
  {t:'每日', d:'BMS趨勢檢查'},
  {t:'每月', d:'門封與指針核對'},
  {t:'每季', d:'引壓管與探針清理'},
  {t:'每年', d:'校正與煙霧再驗'}
],{label:'壓差系統定期保養與校正週期'})}
<details class="more"><summary>展開：各週期保養與點檢項目明細表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養與點檢項目</th></tr></thead>
<tbody>
<tr><td>每日（BMS 自動）</td><td>檢視全廠各區壓差趨勢圖、確認無長時間低壓差或門未關緊警報</td></tr>
<tr><td>每月</td><td>現場巡檢氣閘門閉合器力道、底部自動氣密條貼合度、核對現場指針錶與 BMS 讀數一致性</td></tr>
<tr><td>每季</td><td>檢查壓差引壓管有無積水或脫落、清理 VAV 流量站測壓探針（避免粉塵堵塞）</td></tr>
<tr><td>每年（搭配驗證）</td><td>微壓差傳送器與指針錶進行零點歸零與多點校正（Calibrate）；配合 ISO 14644 年度再驗證執行煙霧流向測試</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">壓差震盪時，先把風門切手動固定開度看看；讀值對不上時，先拔管確認零點和引壓管是否漏氣。</p>
<div class="trap">
  <div><b>錯誤</b>開門瞬間警報頻繁誤發，直接把 BMS 壓差警報關掉或將標準降到 0 Pa。</div>
  <div><b>後果</b>真正門未關緊或 MAU 跳機失壓時完全無預警，導致全室微粒污染。</div>
  <div><b>正確</b>量測正常開門恢復秒數，將警報延時調至略大於正常開門＋恢復時間。</div>
</div>
<details class="more"><summary>展開：四大壓差故障現象、可能原因與優先檢查表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>先檢查項目</th></tr></thead>
<tbody>
<tr><td><b>單區或全區壓差突然偏低</b></td><td>門扇未關緊或氣閘互鎖故障、製程排氣突增、MAU 風量下降（濾網塞/跳脫）</td><td>門禁與氣閘門狀態、製程排氣總風量、MAU 運轉頻率與濾網壓差</td></tr>
<tr><td><b>壓差劇烈震盪不穩</b></td><td>PID 參數過於靈敏、風門執行器卡滯或連桿鬆動、取壓口位置受風干擾</td><td>切換手動固定開度觀察壓差是否平穩、檢查風門連桿與取壓管有無破損</td></tr>
<tr><td><b>現場壓差錶與 BMS 顯示差很多</b></td><td>其中一方未歸零、引壓管漏氣或折扁、量測參考點不同</td><td>拔下引壓管做零點確認、檢查管路接頭氣密性</td></tr>
<tr><td><b>開門瞬間警報頻繁誤發</b></td><td>警報延時（Delay）設太短、人員進出過於頻繁</td><td>確認正常開門恢復秒數，將 BMS 警報延時調至略大於正常開門+恢復時間（依品保規定）</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>節能運轉與非生產時段（Setback）</h3>
<p class="gist">非生產時段可以跟著排氣減少一起降低 MAU 風量，但要維持至少 5–10 Pa 正壓，不能全停。</p>
<details class="more"><summary>展開：Setback 時段維持正壓與同步降載原則</summary>
<ul>
<li><b>非生產時段維持最低正壓</b>：潔淨室在夜間或歲修期間，即使製程機台停機、FFU/RCU 降頻運轉，<b>MAU 仍不可完全停機</b>，必須維持足夠的外氣補風量使潔淨室保持正壓（如維持 ≥ 5–10 Pa），防止未過濾空氣倒灌造成全室污染與後續漫長的清淨時間。</li>
<li><b>排氣與補風同步降載</b>：若製程排氣於待機時段減量，MAU 應透過風量追蹤同步調降風量與冷卻/加熱能耗，避免多餘補風推高電費。</li>
</ul>
</details>
</section>

<div class="recall"><p>現場壓差劇烈震盪不穩時，如何快速區分是 PID 參數／執行器問題，還是取壓口受風干擾？</p><div>先將風門切換為手動固定開度：若壓差仍劇烈跳動代表取壓口受風或環境干擾；若切手動後平穩，則屬 PID 參數過敏或執行器連桿鬆動。</div></div>
<div class="recall"><p>潔淨室在夜間或歲修停機期間，為什麼 MAU 絕對不可以完全停機？</p><div>一旦停機失去正壓（須維持 ≥ 5–10 Pa），室外未過濾空氣與微粒會倒灌進入潔淨室，復機時將耗費極長時間重新清淨。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>壓差趨勢比微粒計數器更早反應門封磨損、打膠龜裂或現場偷接局部排氣。</li>
<li>壓差震盪先切手動固定開度釐清原因；現場錶與 BMS 差大時先拔管做零點確認。</li>
<li>開門誤報應調整 BMS 警報延時（略大於開門＋恢復時間），不可直接關閉警報。</li>
<li>每年須執行微壓計歸零、多點校正與 ISO 14644 年度再驗證煙霧流向測試。</li>
<li>非生產時段排氣減量時 MAU 可同步降載節能，但須維持 ≥ 5–10 Pa 最低正壓。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-2；ASHRAE/ACCA Standard 180；無塵室廠務維運實務。</p>`
});
