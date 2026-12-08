/* 管路 · 閥件 · 保溫：工程分頁 */
HV.eng('piping',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>管材與接頭選用</h3>
<p>管材選擇取決於流體潔淨度、腐蝕性、工作壓力、溫度及施工工期。資料中心 FWS（冰水/冷卻水）與 TCS（二次側液冷）對管材要求截然不同。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>管材</th><th>常見接頭</th><th>適用系統</th><th>注意與限制</th></tr></thead>
<tbody>
<tr><td><b>碳鋼管（黑鐵）</b>Sch 40 / 80</td><td>焊接、溝槽式（Grooved）、法蘭</td><td>冰水幹支管、冷卻水、高壓消防</td><td>開式冷卻水或高溶氧系統易鏽蝕；溝槽接頭橡膠墊片需確認溫度與乙二醇相容性</td></tr>
<tr><td><b>不鏽鋼管</b> SUS304 / 316L</td><td>氬焊（TIG）、壓接、法蘭</td><td>二次側液冷（TCS）、無塵室 PCW、DI 純水、高潔淨度管路</td><td>316L 耐氯離子腐蝕較佳；<b>禁止與碳鋼直接接觸</b>造成電偶腐蝕（需設絕緣法蘭）</td></tr>
<tr><td><b>熱浸鍍鋅鋼管</b></td><td>牙接、溝槽、法蘭</td><td>小型冷卻水支管、排水</td><td>不可用於高溫熱水（&gt; 60 °C 鋅層極性反轉加速腐蝕）；<b>液冷 TCS 嚴禁使用</b>（鋅脫落與藥劑反應）</td></tr>
<tr><td><b>HDPE / PPR</b></td><td>熱熔對接 / 電熔</td><td>部分地埋冷卻水、PCW 支管</td><td>線膨脹係數極大，架空管需密集支撐；注意防火防煙等級（Plenum 空間禁用）</td></tr>
</tbody></table></div>
</section>

<section><h3>管徑配置、水力計算與同程式／異程式</h3>
<dl class="spec">
<dt>壓降公式</dt><dd>預設採用 <b>Darcy-Weisbach</b>（配合 Colebrook 或 Swamee-Jain 摩擦係數）。Hazen-Williams 僅適用常溫純水，乙二醇溶液（如 PG25）<b>嚴禁使用</b></dd>
<dt>比摩阻目標</dt><dd>一般控制 <b>100–400 Pa/m</b>（ASHRAE Handbook—Fundamentals 建議範圍）</dd>
<dt>流速上限</dt><dd>閉式冰水管：幹管常見 1.5–3.0 m/s（大管徑可略高）、支管 1.0–2.0 m/s；開式冷卻水與有泥沙風險管路應避免過低（&lt; 0.6 m/s 易沉積）<span class="tag">經驗值</span></dd>
<dt>同程式 vs 異程式</dt><dd><b>同程式（Reverse Return）</b>各分支管路總長相近、先天較平衡，適合等壓降末端（如機櫃列、多台並聯機組），但多一支回水幹管佔空間；<b>異程式（Direct Return）</b>管材省但近端壓差大、遠端壓差小，必須搭配平衡閥／PICV 防止近端搶水</dd>
<dt>雙重隔離（DBB）</dt><dd>資料中心不停機擴充介面、關鍵機櫃旁通或分期接頭，應採用 <b>Double Block and Bleed</b>（雙隔斷閥＋中間洩水/測壓閥），單閥關閉滲漏時仍可安全開管施工</dd>
</dl>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg viewBox="0 0 740 230" style="width:100%;min-width:540px;height:auto" role="img" aria-label="異程式與同程式管路配置比較">
  <defs><marker id="pp-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker></defs>
  <rect x="8" y="10" width="352" height="210" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="14" font-weight="700" fill="var(--ink)">異程式（Direct Return）— 近端易搶水</text>
  <line x1="30" y1="68" x2="310" y2="68" stroke="var(--cold)" stroke-width="3.5" marker-end="url(#pp-ar)"/>
  <text x="30" y="58" font-size="11.5" fill="var(--cold)">供水總管（高壓）</text>
  <line x1="310" y1="176" x2="30" y2="176" stroke="var(--hot)" stroke-width="3.5"/>
  <text x="30" y="196" font-size="11.5" fill="var(--hot)">回水總管（近端壓損最小）</text>
  <g stroke="var(--ink)" stroke-width="2">
    <line x1="95" y1="68" x2="95" y2="176"/><line x1="195" y1="68" x2="195" y2="176"/><line x1="295" y1="68" x2="295" y2="176"/>
  </g>
  <rect x="75" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/><text x="95" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端1</text>
  <rect x="175" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/><text x="195" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端2</text>
  <rect x="275" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/><text x="295" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端3</text>
  <text x="95" y="156" text-anchor="middle" font-size="10.5" fill="var(--hot)">ΔP 大（短迴路）</text>
  <text x="295" y="156" text-anchor="middle" font-size="10.5" fill="var(--warn)">ΔP 小（易欠流）</text>

  <rect x="380" y="10" width="352" height="210" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="14" font-weight="700" fill="var(--ink)">同程式（Reverse Return）— 各支路長度等長</text>
  <line x1="402" y1="68" x2="670" y2="68" stroke="var(--cold)" stroke-width="3.5"/>
  <text x="402" y="58" font-size="11.5" fill="var(--cold)">供水總管</text>
  <path d="M465 176 L705 176 L705 202 L402 202" fill="none" stroke="var(--hot)" stroke-width="3.5"/>
  <text x="402" y="196" font-size="11.5" fill="var(--hot)">回水總管（末端1先出先回，總長與末端3相等）</text>
  <g stroke="var(--ink)" stroke-width="2">
    <line x1="465" y1="68" x2="465" y2="176"/><line x1="565" y1="68" x2="565" y2="176"/><line x1="665" y1="68" x2="665" y2="176"/>
  </g>
  <rect x="445" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/><text x="465" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端1</text>
  <rect x="545" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/><text x="565" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端2</text>
  <rect x="645" y="102" width="40" height="34" rx="6" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/><text x="665" y="123" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">末端3</text>
  <text x="565" y="156" text-anchor="middle" font-size="11" fill="var(--ok)">各支路供＋回水總管長相近，水力先天平衡</text>
</svg></div><p class="hint">異程式近端壓差遠高於遠端，須靠 PICV 或平衡閥節流；同程式先天水力平衡，適合並聯等壓降設備。</p></div>
</section>

<section><h3>Common Pipe（一次／二次側解耦共管）設計準則</h3>
<p>一次定流量＋二次變流量（Primary-Secondary）系統透過 <b>Common Pipe（解耦管／旁通共管）</b> 把一次側冷源泵浦與二次側區域泵浦水力解耦，使兩側各自獨立運轉而不互相干擾壓差。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>設計項目</th><th>工程規範與設計準則</th><th>實務意義 / 常見錯誤</th></tr></thead>
<tbody>
<tr><td><b>壓損與管徑</b></td><td>與主幹管同徑（或依最大不平衡流量設計），兩端接點間壓降須極低（通常要求 <b>&lt; 1.5–3.0 kPa</b> 或流速 ≤ 1.0 m/s）<span class="tag">經驗值</span></td><td>壓損過大時，一次泵與二次泵仍會串聯互搶壓差，失去水力解耦功能</td></tr>
<tr><td><b>長度要求</b></td><td>兩三通接點中心距至少 <b>3–5 倍管徑（3D–5D）</b>以上（部分設計取 5–10D <span class="tag">經驗值</span>），避免兩側動壓射流直接貫穿</td><td>距離太短會發生動壓互推、水溫混合不均與控制震盪</td></tr>
<tr><td><b>嚴禁裝設閥門</b></td><td>Common Pipe 本體上<b>絕不可裝設任何關斷閥、調節閥、平衡閥或止回閥</b></td><td>裝止回閥會阻斷一次側剩餘流量回流，導致冰水機低流量跳機；誤關閥門則直接變成串聯雙泵撞壓</td></tr>
<tr><td><b>流向與低 ΔT 判讀</b></td><td>正常運轉為<b>一次流量 &gt; 二次流量</b>（部分低溫供水直接走 Common Pipe 回一次側）；若<b>二次流量 &gt; 一次流量</b>，二次側高溫回水會逆流混入二次供水</td><td>二次側回水逆流會拉高末端冰水供水溫度，並誘發「低 ΔT 症候群」讓多台冰機被迫低載空轉</td></tr>
<tr><td><b>監測點配置</b></td><td>須於 Common Pipe 上設置<b>水流開關／雙向流量計</b>及兩端溫度計（或壓差感測），作為 BMS 冰機加卸載依據</td><td>看到二次供水溫度高於一次冰水機出水時，即可立即判定發生 Common Pipe 逆流，應加開一台冰機與一次泵</td></tr>
</tbody></table></div>
<div class="chartbox" style="margin-bottom:14px"><div class="scroll"><svg viewBox="0 0 740 265" style="width:100%;min-width:540px;height:auto" role="img" aria-label="Common Pipe 一次側與二次側解耦共管流向圖">
  <rect x="10" y="12" width="720" height="242" rx="10" fill="none" stroke="var(--line)"/>
  <text x="26" y="36" font-size="14" font-weight="700" fill="var(--ink)">一次定流量 ＋ 二次變流量：Common Pipe（解耦共管）水力架構與逆流判讀</text>
  <!-- 一次側冰機＋泵 -->
  <rect x="30" y="64" width="120" height="122" rx="8" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/>
  <text x="90" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">一次側冷源</text>
  <text x="90" y="134" text-anchor="middle" font-size="11.5" fill="var(--mute)">冰水機 ＋ 一次泵</text>
  <text x="90" y="152" text-anchor="middle" font-size="11.5" fill="var(--cold)">Q₁ 定流量</text>
  <!-- 供水與回水主幹 -->
  <line x1="150" y1="84" x2="555" y2="84" stroke="var(--cold)" stroke-width="4"/>
  <line x1="555" y1="168" x2="150" y2="168" stroke="var(--hot)" stroke-width="4"/>
  <text x="245" y="74" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--cold)">一次供水 T₁（例 7°C）→</text>
  <text x="245" y="186" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--hot)">← 一次回水</text>
  <!-- Common Pipe 本體 -->
  <line x1="345" y1="84" x2="345" y2="168" stroke="var(--brand)" stroke-width="6"/>
  <rect x="275" y="106" width="140" height="40" rx="6" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="345" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">Common Pipe</text>
  <text x="345" y="139" text-anchor="middle" font-size="10.5" fill="var(--bad)">長 ≥ 3–5D · 嚴禁裝閥！</text>
  <!-- 雙向流向標示 -->
  <text x="435" y="116" font-size="11" font-weight="600" fill="var(--ok)">↓ 正常（Q₁ &gt; Q₂）：餘冰水旁通回一次側</text>
  <text x="435" y="136" font-size="11" font-weight="600" fill="var(--bad)">↑ 逆流（Q₂ &gt; Q₁）：高溫回水混入二次供水！</text>
  <!-- 二次側泵與負載 -->
  <circle cx="485" cy="84" r="14" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.5"/><text x="485" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">二次泵</text>
  <text x="485" y="60" text-anchor="middle" font-size="11" fill="var(--cold)">Q₂ 變流量</text>
  <rect x="555" y="64" width="150" height="122" rx="8" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="630" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">二次側末端負載</text>
  <text x="630" y="134" text-anchor="middle" font-size="11.5" fill="var(--mute)">FWU / CRAH / CDU</text>
  <text x="630" y="152" text-anchor="middle" font-size="11.5" fill="var(--hot)">二通閥 / PICV 調節</text>
  <!-- 監測提示 -->
  <rect x="30" y="202" width="675" height="36" rx="6" fill="var(--hover)"/>
  <text x="44" y="224" font-size="11.5" fill="var(--ink)">業主查核重點：二次供水溫度 T₂ 若高於一次出水溫度 T₁（T₂ &gt; T₁），代表 Common Pipe 發生逆流，必須加開冰水機與一次泵。</text>
</svg></div></div>
<div class="call warn"><b>VPF（一次變流量）系統沒有 Common Pipe，改用「最小流量旁通閥」</b>VPF 架構省去二次泵與 Common Pipe，但必須在最遠端或冰機旁設兩通比例控制旁通閥（Minimum Flow Bypass Valve），依流量計控制維持運轉中冰機不低於最低允許流量，且旁通閥本身須依全壓差與冰機最小流量精算 Cv。</div>
</section>

<section><h3>平衡閥全譜系與控制閥搭配原則</h3>
<p>錯誤串接不同功能的平衡閥會造成「互相搶水」或浪費泵浦揚程。設計時必須依迴路特性（定流量 vs 變流量）選用對應閥件：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>閥件型式</th><th>工作原理</th><th>適用迴路</th><th>絕對禁忌 / 注意事項</th></tr></thead>
<tbody>
<tr><td><b>手動靜態平衡閥</b><br>（Manual Balancing）</td><td>固定孔口文氏管/節流閥瓣，靠調定開度並搭配壓差計讀數做比例法平衡</td><td>定流量支路、傳統三通閥迴路、各分支管基準設定</td><td>若系統全面為二通變流量且未設動態平衡，僅靠滿載時調一次，部分負載下各支路仍會因壓差改變而搶水</td></tr>
<tr><td><b>動態定流量閥</b><br>（Dynamic）</td><td>內部不鏽鋼彈簧/膜片隨壓差自動改變過流面積，在一定壓差範圍（如 15–300 kPa）維持固定流量</td><td>不裝電動調節閥的<b>固定流量</b>末端（如部分定流量水冷設備、定風量小盤管）</td><td><b>嚴禁串接在「電動二通比例控制閥」支路上</b>：末端關小想降流量時，定流量閥會全開死撐流量，兩閥打架導致控制失靈</td></tr>
<tr><td><b>壓差控制閥（DPCV）</b></td><td>自動維持某段支管／立管或二通控制閥前後「壓差恆定」，吸收主幹管壓力波動</td><td>大型多樓層或長距離變流量支管（穩定末端二通閥或風機盤管群壓差）</td><td>需接毛細取壓管至供水管（若裝於回水管）；注意最低啟動壓差要求（通常 15–30 kPa <span class="tag">依型錄</span>）</td></tr>
<tr><td><b>壓差無關型控制閥（PICV）</b></td><td>將「壓差控制器＋等百分比二通調節閥」整合於同一閥體，開度僅對應目標流量，不受系統壓差波動影響</td><td><b>變流量末端（FWU、CRAH、AHU、CDU）首選</b></td><td>免再加裝手動平衡閥；但閥體自身需有一定最低啟動壓差（常見 15–35 kPa <span class="tag">依型錄</span>），須計入最不利迴路水泵揚程</td></tr>
</tbody></table></div>
</section>

<section><h3>能量閥與低 ΔT 症候群防護</h3>
<p>在現代高密度資料中心與大型空調箱（MAU / FWU）中，常採用整合感測與演算法的<b>能量閥</b>，直接解決傳統二通閥與 PICV 看不到水側熱交換效率的盲點：</p>
<ul>
<li><b>硬體整合架構</b>：由<b>壓差無關電動調節閥（或高精度調節球閥）＋ 超音波流量計 ＋ 供／回水雙高精度溫度計 ＋ 內建微處理器</b>組成，透過 BACnet/Modbus 直接回傳即時流量、供回水溫、ΔT 與即時熱功率（<code>P = 1.163 × V × ΔT</code>）。</li>
<li><b>低 ΔT 管理功能（強制防低溫差）</b>：盤管或熱交換器在低負載或結垢時，若持續放行過大冰水量，會出現水流量大但 ΔT 只剩 1–2 K 的「流量溢流（Overflow）」，把冰水主機效率拖垮。能量閥可設定<b>最低允許 ΔT 下限</b>（例如設計 ΔT 6 K 時設下限 4 K），一旦實測 ΔT 低於下限且閥門過度開大，控制器自動限制最大流量，逼迫水在盤管內充分換熱，立竿見影消除低 ΔT 症候群。</li>
<li><b>功率直控與氣泡／結垢診斷</b>：可直接以「目標熱負荷 kW」做線性控制（克服盤管低載非線性特性）；同時透過長期流量 vs 閥位與 ΔT 趨勢，及早偵測盤管結垢或氣泡夾帶。</li>
<li><b>適用限制</b>：造價高且須留意超音波流量計對流體的最低雷諾數與前後直管段（依原廠一體化閥組規範），不建議用於含大量氣泡或懸浮固體的開式冷卻水迴路。</li>
</ul>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg viewBox="0 0 740 235" style="width:100%;min-width:540px;height:auto" role="img" aria-label="平衡閥禁忌對比與能量閥裝設架構圖">
  <rect x="8" y="10" width="352" height="214" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--bad)">❌ 錯誤禁忌：二通調節閥 ＋ 動態定流量閥</text>
  <rect x="26" y="64" width="84" height="50" rx="7" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/><text x="68" y="93" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">空調盤管</text>
  <line x1="110" y1="89" x2="340" y2="89" stroke="var(--hot)" stroke-width="3.5"/>
  <rect x="136" y="71" width="70" height="36" rx="6" fill="var(--bg)" stroke="var(--brand)" stroke-width="2"/><text x="171" y="93" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">二通調節閥</text>
  <rect x="234" y="71" width="82" height="36" rx="6" fill="var(--bg)" stroke="var(--bad)" stroke-width="2"/><text x="275" y="93" text-anchor="middle" font-size="11" font-weight="600" fill="var(--bad)">定流量閥</text>
  <text x="171" y="132" text-anchor="middle" font-size="11" fill="var(--mute)">低載關小想降流量</text>
  <text x="275" y="132" text-anchor="middle" font-size="11" fill="var(--bad)">強行全開撐住流量</text>
  <text x="184" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">兩閥互搶壓差打架 → 控溫完全失靈！</text>
  <text x="184" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">變流量支路應改用「單顆 PICV」或「能量閥」</text>

  <rect x="380" y="10" width="352" height="214" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="13.5" font-weight="700" fill="var(--ok)">✓ 能量閥裝設與控制架構</text>
  <line x1="400" y1="74" x2="500" y2="74" stroke="var(--cold)" stroke-width="3"/>
  <circle cx="445" cy="74" r="7" fill="var(--cold)"/><text x="445" y="59" text-anchor="middle" font-size="10.5" fill="var(--cold)">供水感溫棒 Ts</text>
  <rect x="500" y="58" width="90" height="72" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="545" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">盤管 / CDU</text>
  <line x1="500" y1="116" x2="400" y2="116" stroke="var(--hot)" stroke-width="3"/>
  <line x1="590" y1="94" x2="716" y2="94" stroke="var(--hot)" stroke-width="3"/>
  <!-- 能量閥本體 -->
  <rect x="606" y="72" width="92" height="44" rx="7" fill="var(--bg)" stroke="var(--ok)" stroke-width="2.2"/>
  <text x="652" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">能量閥本體</text>
  <text x="652" y="107" text-anchor="middle" font-size="10" fill="var(--mute)">超音波流量＋Tr＋電動閥</text>
  <text x="652" y="134" text-anchor="middle" font-size="10.5" fill="var(--mute)">需預留直管段 · 避開氣袋</text>
  <rect x="398" y="152" width="318" height="56" rx="7" fill="var(--hover)"/>
  <text x="410" y="172" font-size="11.5" font-weight="600" fill="var(--ink)">低 ΔT 管理（強制防低溫差）：</text>
  <text x="410" y="190" font-size="11" fill="var(--mute)">當 (Tr − Ts) 低於設定下限 → 自動限制最大流量，逼迫充分換熱</text>
</svg></div><p class="hint">左圖為設計常見禁忌（電動二通閥不可串接定流量閥）；右圖為能量閥整合流量、雙溫與 ΔT 管理，回水管避免裝於管頂積氣處。</p></div>
</section>

<section><h3>調節閥權度與 Cv 計算算例</h3>
<p>調節閥若直接依管徑「等徑選型」，全開時壓降過小（閥權度 N &lt; 0.1），開度 15% 就已通過 80% 流量，造成水溫劇烈震盪。標準設計步驟如下：</p>
<ol class="flow">
<li><b>確定設計流量與目標壓降</b>：假設某 FWU 盤管設計冰水量 V = 36 m³/h（約 158.5 gpm），盤管＋支管壓力損失 ΔP<sub>branch</sub> = 45 kPa。為維持閥權度 N ≥ 0.40，設定調節閥全開壓降 <code>ΔP<sub>v</sub> = 35 kPa</code>（約 5.08 psi，<code>N = 35 / (35 + 45) = 0.44</code> 達標）。</li>
<li><b>計算所需流量係數 Cv / Kv</b>：純水 SG = 1.0，<code>Cv = Q<sub>gpm</sub> / √(ΔP<sub>psi</sub> / SG) = 158.5 / √5.08 ≈ 70.3</code>（換算 <code>Kv = 70.3 / 1.156 ≈ 60.8</code>）。</li>
<li><b>對照型錄選閥徑（縮小 1–2 號）</b>：36 m³/h 的支管常配 DN80，但 DN80 全通徑閥門 Cv 可能高達 150 以上；對照型錄應選 <b>Cv ≈ 63–80 的 DN50 或 DN65 調節閥</b>（並加上異徑管漸縮）。</li>
<li><b>PICV / 能量閥選型差異</b>：PICV 與能量閥內部已有壓差補償，可直接依型錄「最大設定流量 V<sub>max</sub> ≥ 36 m³/h」選型，但仍須核對型錄該流量對應的最低啟動壓差（例如 25 kPa）已計入系統總揚程。</li>
</ol>
</section>

<section><h3>保溫材選用與防結露計算</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>保溫材</th><th>常見導熱係數 k</th><th>防潮性</th><th>適用與注意</th></tr></thead>
<tbody>
<tr><td><b>閉孔橡塑發泡</b>（Elastomeric）</td><td>約 0.034–0.038 W/(m·K) <span class="tag">依型錄</span></td><td>極佳（本身具閉孔防潮）</td><td>冰水與低溫管首選，接縫須以專用膠水密合防潮；戶外須加抗 UV 保護層</td></tr>
<tr><td><b>玻璃棉 / 岩棉</b></td><td>約 0.035–0.042 W/(m·K) <span class="tag">依型錄</span></td><td>差（吸水後保溫失效）</td><td>用於冰水管時<b>外層鋁箔防潮層（Vapor Barrier）必須絕對密封</b>，通常用於熱水或大型機房直管</td></tr>
<tr><td><b>發泡玻璃</b>（Cellular Glass）</td><td>約 0.038–0.045 W/(m·K) <span class="tag">依型錄</span></td><td>極佳、不燃、高抗壓</td><td>常用於管架支撐處的「保溫木／高密度管托」取代傳統木塊，不吸水且抗壓不塌陷</td></tr>
</tbody></table></div>
<p>防結露厚度檢核不可只看室內空調設計條件，非空調管廊、管道間（Shaft）或地下室機房在梅雨季相對濕度常達 85–90%，計算最小厚度時必須取<b>最嚴苛環境露點</b>。</p>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>Common Pipe 上誤加止回閥或隔斷閥，或管長不足 3D</td><td>一次側剩餘水量無法旁通造成冰機低流量跳機，或動壓射流造成控制震盪</td><td>嚴禁設閥、中心距 ≥ 3–5D、壓損 &lt; 3 kPa，並加裝流向與溫度監測點</td></tr>
<tr><td>變流量二通控制閥支路串接動態定流量閥</td><td>控制閥關小時定流量閥強行拉開保持流量，兩閥互搶導致完全失控</td><td>變流量支路改用 PICV / 能量閥，或「電動二通閥＋DPCV 壓差控制閥」搭配</td></tr>
<tr><td>乙二醇管路用 Hazen-Williams 公式算壓降</td><td>低估黏度影響，實測壓降遠高於設計值導致流量不足</td><td>全面改用 Darcy-Weisbach 並代入該溫度濃度之黏度與密度</td></tr>
<tr><td>調節閥依管徑直接選同口徑（未算 Cv 與權度）</td><td>閥門過大，開度 10–20% 即達全流量，水溫震盪不止</td><td>依設計流量與 30–50 kPa 合理壓降計算 Cv 選型（常比管徑小 1–2 號）</td></tr>
<tr><td>冰水管穿牆或管架處未做斷冷橋處理</td><td>管架金屬直接導熱結露，水沿吊桿滴落或腐蝕管壁</td><td>冷水管架必設高密度隔熱管托（如發泡玻璃或聚氨酯高密度塊）</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Pipe Sizing」、「Insulation for Mechanical Systems」；ASHRAE Handbook—HVAC Systems and Equipment「Hydronic Heating and Cooling System Design」、「Pipes, Tubes, and Fittings」；ASHRAE 90.1。數值與經驗值依專案規範與型錄。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<ul class="chk">
<li>管材與管件（彎頭、三通、法蘭）型錄、材質證明（Mill Certificate：ASTM/JIS/CNS 等級與壁厚 Sch）</li>
<li>閥件完整清冊：隔離閥、止回閥、手動/動態平衡閥、DPCV、PICV、能量閥之規格書、Cv 表、耐壓等級與閥座洩漏等級（FCI 70-2）</li>
<li>調節閥／PICV／能量閥選型計算書（含設計流量、Kv/Cv、閥權度、最低啟動壓差、故障安全位置 Fail-safe）</li>
<li>能量閥通訊點表與控制說明（BACnet/Modbus 點表：即時流量、雙溫、熱功率、低 ΔT 管理 下限鎖定邏輯）<small>弱電通訊點表請相關專業協審</small></li>
<li>管路水力計算書（含 Darcy-Weisbach 壓降明細、最不利迴路、乙二醇修正）及系統圖（含 Common Pipe 與旁通管配置）</li>
<li>保溫材型錄與防結露計算書（含 k 值、防火耐燃 ASTM E84 25/50 等級、各管徑最小厚度表）</li>
<li>避震軟管、熱膨脹接頭型錄與管架／耐震支撐（Seismic Bracing）計算書<small>結構耐震計算請結構／相關專業協審</small></li>
<li>管路施工與試壓沖洗計畫書（含焊接程序 WPS、無損檢測 NDT 比例）</li>
</ul>
</section>

<section><h3>Common Pipe、平衡閥與能量閥審查重點</h3>
<ul class="chk">
<li>圖面檢核 Common Pipe 本體上<b>無任何關斷閥、平衡閥或止回閥</b>，且兩三通接點中心距 ≥ 3–5D、管徑與壓損符合解耦要求</li>
<li>確認 Common Pipe 上已設置水流開關／雙向流量計與雙端感溫點，且已納入 BMS 冰機加卸載控制邏輯</li>
<li>核對平衡閥配置邏輯：<b>變流量二通控制閥支路未誤串「動態定流量閥」</b>；使用 PICV 或能量閥之支路無冗餘串接手動平衡閥</li>
<li>核對 PICV 與能量閥選型的「最低啟動壓差（Start-up ΔP）」已計入最不利迴路水泵總揚程計算，不可漏計</li>
<li>能量閥之最高運作水溫、乙二醇（PG25）流體濃度補償設定及前後直管段需求已於型錄與施工圖標註</li>
</ul>
</section>

<section><h3>管材、應力與保溫防結露審查</h3>
<ul class="chk">
<li>異種金屬（碳鋼接不鏽鋼或銅閥）介面處已標示設置<b>絕緣法蘭組（Dielectric Flange Kit）</b>；TCS 系統無任何鍍鋅管材</li>
<li>立管底部、轉彎處與高溫管路已檢核熱膨脹位移，並標示固定點（Anchor）與導向架（Guide）</li>
<li>防結露計算書採用案場最嚴苛非空調環境條件（如 32 °C / 85% RH），且保溫厚度與 ASHRAE 90.1 節能規定<b>取大值</b></li>
<li>Y 型過濾器、能量閥、PICV、法蘭與測壓孔均已規劃「可拆式保溫罩（Removable Insulation Jacket）」</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>調節閥與管徑等徑，未附 Cv 與權度計算</td><td>請補充各空調箱／CDU 調節閥之設計流量、閥前壓差、Cv 值及閥權度計算表；所選 DN80 閥門疑似過大，請檢核開度與控制線性度。</td></tr>
<tr><td>變流量二通閥支路誤串定流量閥</td><td>圖示 FWU 回水支路同時串接二通調節閥與動態定流量平衡閥，兩者控制特性衝突，請修正為 PICV 或確認設計架構。</td></tr>
<tr><td>Common Pipe 裝設止回閥或距離過短</td><td>一次／二次側 Common Pipe 圖面誤設止回閥且兩接點距離不足 3D，將阻礙旁通解耦並導致冰機低流量風險，請依設計準則修正。</td></tr>
<tr><td>能量閥未列 ΔT 管理設定與點表</td><td>請補充能量閥 BACnet 點表及 低 ΔT 管理 最低溫差鎖定預設值說明，並確認乙二醇補償參數與直管段需求。</td></tr>
<tr><td>保溫計算環境條件過於樂觀</td><td>貴公司保溫計算書採用機房 24 °C / 60% RH 檢核，惟非空調管道間梅雨季濕度較高，請改以案場設計極端溫濕度重新核算最小保溫厚度。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Standard 90.1；ASTM E84；FCI 70-2；ASHRAE Hydronic System 設計原則；業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>放樣與管架安裝</b>依核可施工圖放樣，先安裝主吊架、固定點與耐震支撐</li>
<li><b>管材進場與清潔</b>核對材質壁厚與管內防鏽保護；不鏽鋼管獨立堆放，嚴禁與碳鋼混放或共用砂輪片</li>
<li><b>配管組對</b>焊接、溝槽滾槽或壓接；控制閥、能量閥感測器與精密儀表待粗洗完成後或加保護套再裝</li>
<li><b>無損檢測（NDT）</b>依規範對焊接接頭執行射線（RT）或超音波（UT）/液滲（PT）檢驗</li>
<li><b>系統試壓（Hold Point）</b>分區或全系統充水排氣進行靜水壓試驗，保壓檢查所有接頭</li>
<li><b>管路沖洗與鈍化</b>隔離精密設備（主機、CDU、板熱、能量閥本體），高速沖洗至水質達標</li>
<li><b>防鏽塗裝與保溫</b>試壓合格後進行防鏽底面漆，再施作保溫、可拆保溫罩與防潮密封</li>
</ol>
</section>

<section><h3>Common Pipe、能量閥與特殊閥件安裝要點</h3>
<ul>
<li><b>Common Pipe 現場查驗</b>：配管完成後逐一確認解耦管上無任何盲法蘭、止回閥或施工臨時關斷閥未拆；兩三通間距與設計圖一致。</li>
<li><b>能量閥與超音波流量計安裝</b>：
  <ul>
  <li>不可安裝於管路最高點或倒 U 型管頂部（容易積聚氣泡使超音波讀數飄移或失真）。</li>
  <li>必須滿足原廠規定之上／下游直管段長度（常見上游 5D、下游 3D 以上 <span class="tag">依型錄</span>），且電源／通訊接線盒預留維修開蓋空間，不可被保溫層直接包死。</li>
  <li>雙感溫棒（供水與回水溫度計）插入深度須達管徑中心區域，且應裝在垂直或水平側面，不可朝上裝在氣袋位置。</li>
  </ul>
</li>
<li><b>PICV 與平衡閥預留操作面</b>：壓差設定刻度盤、測壓孔（P/T Port）與排氣嘴須朝向走道或維修側，並確保保溫完成後測壓孔仍可無障礙接錶量測。</li>
</ul>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 205" style="width:100%;min-width:520px;height:auto" role="img" aria-label="Y型過濾器安裝方向與流向對比圖">
  <rect x="8" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ink)">水平管：Y 型過濾器網口朝向</text>
  <!-- 正確朝下 -->
  <line x1="28" y1="78" x2="170" y2="78" stroke="var(--cold)" stroke-width="4"/>
  <path d="M90 78 L112 114 L126 105 L106 78" fill="color-mix(in srgb,var(--ok) 20%,transparent)" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="99" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">✓ 網口朝下 / 側下</text>
  <text x="99" y="148" text-anchor="middle" font-size="10" fill="var(--mute)">拆網清渣不掉回管內</text>
  <!-- 錯誤朝上 -->
  <line x1="196" y1="106" x2="340" y2="106" stroke="var(--cold)" stroke-width="4"/>
  <path d="M258 106 L280 70 L294 79 L274 106" fill="color-mix(in srgb,var(--bad) 20%,transparent)" stroke="var(--bad)" stroke-width="2.5"/>
  <text x="268" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bad)">✕ 網口朝正上方</text>
  <text x="268" y="132" text-anchor="middle" font-size="10" fill="var(--bad)">積氣又難清渣，拆網全掉回管</text>

  <rect x="380" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--ink)">垂直管：只可裝在「由上往下」流向</text>
  <!-- 正確向下流 -->
  <line x1="460" y1="54" x2="460" y2="160" stroke="var(--cold)" stroke-width="4"/>
  <text x="442" y="76" font-size="13" font-weight="700" fill="var(--ok)">↓</text>
  <path d="M460 100 L492 122 L482 135 L460 118" fill="color-mix(in srgb,var(--ok) 20%,transparent)" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="466" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">✓ 向下流（渣留網袋）</text>
  <!-- 錯誤向上流 -->
  <line x1="628" y1="160" x2="628" y2="54" stroke="var(--hot)" stroke-width="4"/>
  <text x="610" y="140" font-size="13" font-weight="700" fill="var(--bad)">↑</text>
  <path d="M628 110 L660 88 L650 75 L628 92" fill="color-mix(in srgb,var(--bad) 20%,transparent)" stroke="var(--bad)" stroke-width="2.5"/>
  <text x="634" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bad)">✕ 向上流（雜質掉回管底）</text>
</svg></div><p class="hint">過濾器若方向裝錯或裝於垂直向上流管段，停泵時焊渣砂石會掉回上游管底、永遠清不乾淨；且下方/側下方須預留抽網淨空。</p></div>
</section>

<section><h3>管路焊接、溝槽與清潔度控制</h3>
<ul>
<li><b>不鏽鋼（TCS / PCW）</b>：焊接必須採用<b>背面充氬氣保護（Back Purging）</b>，防止管內壁產生氧化黑渣（Sugaring），造成日後粒子污染與點蝕；所有清潔工具（鋼絲刷、砂輪）須為不鏽鋼專用，嚴禁沾染碳鋼鐵屑。</li>
<li><b>碳鋼滾槽</b>：溝槽深度與寬度須用卡尺抽檢；安裝墊圈時須塗抹原廠指定潤滑劑，避免夾傷墊圈導致滲漏。</li>
<li><b>法蘭鎖固</b>：必須對角交叉分次鎖緊，不可單邊鎖死造成法蘭偏斜或墊片壓潰。</li>
<li><b>開口封蓋</b>：每日收工時所有未接管口必須以塑膠蓋封閉，防止施工粉塵、焊渣或鼠蟲進入。</li>
</ul>
</section>

<section><h3>試壓與保溫前檢查（Hold Point）</h3>
<div class="call hold"><b>保溫前必檢（Hold Point）</b>嚴禁在管路靜水壓試驗合格簽認前搶先施作保溫！一旦保溫包覆後發現法蘭或焊道微漏，不僅需全面拆除保溫，水氣滲入保溫層還會造成長期隱蔽腐蝕。</div>
<ul class="chk">
<li>試壓壓力為工作壓力 1.5 倍（或依案場規範，常見不低於 10–12 bar <span class="tag">依案場</span>），持壓時間內壓降在允許範圍且無滲漏</li>
<li>試壓時已將低耐壓元件（膨脹水箱、安全閥、低耐壓波紋管、壓力傳感器）隔離</li>
<li>Common Pipe 確認無閥門、能量閥供／回水感溫棒方向正確且有足夠直管段</li>
<li>碳鋼管試壓合格後已完成除鏽與兩道防鏽底漆塗裝；冷水管架皆已安裝高密度隔熱管托不斷冷橋</li>
<li>保溫接縫確實塗膠密合，閥件、法蘭與 Y 型過濾器採用可拆式保溫套</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>能量閥／超音波流量計裝在管頂或緊貼彎頭出口</td><td>氣泡干擾與流場偏斜，流量與熱功率讀數誤差超過 ±15%</td></tr>
<tr><td>不鏽鋼管焊接未充氬背面保護</td><td>管內長出氧化焊瘤，試車時剝落堵塞冷板微流道或引發點蝕</td></tr>
<tr><td>試壓未合格即先包覆保溫</td><td>隱蔽微漏導致保溫層內積水滴漏、碳鋼管嚴重鏽蝕</td></tr>
<tr><td>冷水管架直接鐵抱鐵吊掛（無隔熱管托）</td><td>吊桿與管架處大量結露滴水至下方機櫃或天花板</td></tr>
<tr><td>橡膠防震軟管被拉偏或扭曲安裝</td><td>運轉壓力脈動下短期內爆裂漏水</td></tr>
</tbody></table></div>
<p class="src">出處：ASME B31.9 概念；SMACNA / ASHRAE 管路與保溫施工規範；能量閥與平衡閥原廠安裝手冊。</p>
</section>`,

/* ============================== 試壓與測試 ============================== */
test:`
<section><h3>測試階段總覽（L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>管材水壓與材質檢驗（MTC）、預製模組水壓試驗、能量閥原廠流量標定證書</td><td>製造廠（附檢驗報告）</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>管材壁厚、規格、閥件銘牌、保溫材阻燃報告核對、能量閥感溫棒配對序號核對</td><td>承包商、監造</td></tr>
<tr><td><b>L3 分區試壓與沖洗</b></td><td>靜水壓試壓、焊道 NDT、分區高速沖洗（隔離精密閥件）、電動閥行程測試</td><td>承包商，監造 / CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>TAB 水量平衡、PICV 變壓差穩定度、能量閥 ΔT 限制與熱功率核對、Common Pipe 流向驗證、熱像儀掃描</td><td>TAB 機構 + 承包商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>全負載運轉與故障切換下，驗證 Common Pipe 零逆流、主機啟停流率衝擊與防結露長期穩定</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>試壓與查漏（靜水壓測試）</h3>
<ul class="chk">
<li>使用經校正之雙壓力錶（分別設於低點與高點，量程約為試壓壓力的 1.5–2 倍）</li>
<li>緩慢注水並徹底排除高點空氣（若殘留空氣，試壓時壓力下降難判斷是漏水還是氣體溶解/壓縮）</li>
<li>升壓至試驗壓力後隔離水源，靜置穩壓後開始計時（依規範通常 2–24 小時，注意環境日夜溫差對水壓的影響）</li>
<li>逐一巡檢所有焊道、法蘭、溝槽接頭、螺紋接頭與閥桿填料函，確認無滲漏與永久變形</li>
</ul>
</section>

<section><h3>管路沖洗與水質清潔度驗收</h3>
<ol class="flow">
<li><b>隔離精密設備</b>關閉冰水主機、CDU、板式熱交換器進出口閥並接跨接旁通；尚未沖洗完畢前，<b>能量閥（超音波測管）與 PICV 精密閥芯應先跨接隔離</b>或拆除濾網保護</li>
<li><b>分段高速沖洗</b>流速至少達設計流速或 <b>1.5–2.0 m/s 以上</b> <span class="tag">經驗值</span>，確保能帶出底部沉積焊渣與泥砂</li>
<li><b>過濾器清網與水質取樣</b>換裝細目濾網循環沖洗，持續清網直到濾網無雜質且排水濁度/鐵離子/電導率達案場水質標準</li>
<li><b>化學清洗與鈍化</b>（依規格）完成後立即投入緩蝕劑保護並裝回能量閥與感測元件</li>
</ol>
</section>

<section><h3>平衡閥、能量閥與 Common Pipe 功能實測</h3>
<ul class="chk">
<li><b>手動與 PICV 驗證</b>：TAB 完成後以可調變壓差試驗（如關閉一半末端後，驗證已平衡之 PICV 支路流量仍維持在設計值 ±5% 內）</li>
<li><b>能量閥雙重核對</b>：比對能量閥回傳流量與外部校正過之超音波流量計讀值；檢查供回水零負荷狀態下兩感溫棒溫差應 ≤ 0.1–0.2 K（配對精度）</li>
<li><b>低 ΔT 管理 動作測試</b>：人為模擬低 ΔT 工況（低於鎖定下限），確認能量閥自動限縮開度、限制過量流量，警報與回復正常</li>
<li><b>Common Pipe 流向與溫度測試</b>：於二次側部分負載與滿載情境下，確認二次供水溫度等於一次供水溫度，無回水逆流升溫現象；模擬停一台一次泵時，BMS 能依流向警報正確加載</li>
<li><b>關閉無內漏與水錘測試</b>：全壓差下關閉電動閥，確認流量歸零且無猛烈水錘撞擊聲</li>
</ul>
</section>

<section><h3>保溫表面溫度與結露檢查</h3>
<ul>
<li>於全系統冰水降溫至設計最低水溫（如 7 °C）且環境高濕度時，使用<b>紅外線熱像儀</b>掃描全區管路、閥件、法蘭與管架。</li>
<li>檢查有無冷橋（局部低溫亮點）、接縫開裂或實際結露滴水現象，發現異常立即修補並覆檢。</li>
</ul>
<p class="src">出處：ASHRAE Guideline 0 / 1.1；NEBB / AABC TAB 標準程序；ASME B31.9 壓力測試通則；能量閥原廠試車指引。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常巡檢重點</h3>
<ul>
<li><b>能量閥與系統 ΔT 趨勢</b>：透過 BMS 追蹤各大型末端能量閥的流量、供回水溫差（ΔT）與熱功率；若某末端「流量長期滿載但 ΔT 持續下降」，通常代表盤管積垢、濾網髒堵或感溫棒飄移。</li>
<li><b>Common Pipe 溫度比對</b>：日常比對「一次側冰水機總供水溫度」與「二次側供水總管溫度」。只要二次側供水溫度比一次側高超過 0.5 K，代表 Common Pipe 發生逆流（一次水量不足），需立即檢視冰機加載設定或一次泵跳脫狀況。</li>
<li><b>過濾器與保溫外觀</b>：定期記錄 Y 型／籃式過濾器壓差，巡檢保溫護套與可拆式閥件保溫罩是否完整復原無進水。</li>
</ul>
</section>

<section><h3>定期保養週期表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養項目</th></tr></thead>
<tbody>
<tr><td>每月</td><td>巡檢管路保溫完整性、閥桿滲漏、管架變形、可撓接頭外觀，並比對 Common Pipe 兩側水溫差</td></tr>
<tr><td>每季</td><td>檢查 Y 型過濾器壓差並拆洗（清洗後務必鎖回可拆式保溫罩）；活動長期未動作的手動隔離閥（防鏽死）</td></tr>
<tr><td>每半年</td><td>抽檢能量閥與 PICV 在 BMS 的指令開度 vs 實測流量曲線；測試止回閥與關鍵電動閥動作順暢度</td></tr>
<tr><td>每年</td><td>紅外線掃描保溫冷橋；檢查異種金屬絕緣接頭周邊有無腐蝕；檢查能量閥感溫棒零點飄移與高風險碳鋼管測厚</td></tr>
</tbody></table></div>
</section>

<section><h3>腐蝕、沖蝕與水錘排查</h3>
<ul>
<li><b>管壁減薄（沖蝕 Erosion-Corrosion）</b>：多發生於彎頭外側、三通匯流處或局部流速長期超過 3 m/s 且水質含氣泡/顆粒的區域。</li>
<li><b>水錘（Water Hammer）</b>：當系統停泵或電動閥快關時管路發出巨響與劇烈震動，應檢查止回閥彈簧是否卡滯失效、電動閥關閉時間是否過短（建議調慢至 30–60 秒以上 <span class="tag">經驗值</span>）或系統是否殘留大氣囊。</li>
</ul>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>二次側冰水供水溫度無故升高（高於冰水機出水）</b></td><td>Common Pipe 發生逆流（二次側流量 &gt; 一次側流量）</td><td>立即確認運轉中的一次泵總流量與二次泵流量、檢查冰機加機門檻是否過高或一次側閥門未全開</td></tr>
<tr><td><b>能量閥流量讀數劇烈跳動或歸零</b></td><td>管內積聚大量微氣泡、超音波換能器表面結垢、系統流速低於量測下限</td><td>檢查自動排氣閥與脫氣機、檢視能量閥診斷碼（氣泡/訊號強度警報）</td></tr>
<tr><td><b>動態平衡閥 / PICV 無法調降或固定流量偏低</b></td><td>焊渣或異物卡住內部彈簧膜片、系統壓差低於閥門最低啟動壓差</td><td>拆檢或沖洗閥芯（或檢查上游過濾器）、量測閥前後壓差是否達到型錄要求下限</td></tr>
<tr><td><b>管路保溫表面結露滴水</b></td><td>保溫層接縫未封導致水氣滲入、管架處斷冷橋失效、可拆保溫罩未裝回</td><td>確認機房露點溫度、用熱像儀找出冷點、檢查管托與閥件保溫罩是否密合</td></tr>
<tr><td><b>電動閥關閉時管路巨響</b></td><td>止回閥關閉太慢、電動閥行程時間過短（快關水錘）</td><td>檢查止回閥型式與彈簧狀態、延長電動閥驅動時間</td></tr>
</tbody></table></div>
</section>

<section><h3>系統擴充與帶壓作業注意事項</h3>
<ul>
<li>運轉中資料中心若需局部新增支管而無法全區停機洩水，應優先利用設計預留的<b>雙重隔離閥（Double Block and Bleed）</b>安全接管；無預留閥門時才評估使用<b>管路冷凍封堵（Pipe Freezing）</b>或<b>帶壓開孔（Hot Tapping）</b>技術（須評估管壁強度與乙二醇冰點）。</li>
<li>任何局部維修洩水後重新注水，必須針對該區段徹底排氣並補充相應比例的水處理藥劑／乙二醇。</li>
</ul>
<p class="src">出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications；能量閥與解耦系統維運手冊。保養週期與閥門開閉時間為經驗值。</p>
</section>`
});
