/* 管路 · 閥件 · 保溫：工程分頁（設計選型 / 送審審查 / 施工安裝 / 試壓與測試 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('piping',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>乙二醇不能用 Hazen-Williams</b>管路壓降一律用 Darcy-Weisbach，比摩阻目標 100–400 Pa/m。</div>
  <div><b>Common Pipe 不能裝閥</b>中心距 ≥ 3–5D、壓損 &lt; 3 kPa；T₂ &gt; T₁ 代表逆流，要加開冰機。</div>
  <div><b>調節閥不能直接選同口徑</b>要算 Cv 和閥權度 N ≥ 0.4（常縮 1–2 號）；變流量系統不能用定流量閥。</div>
</div>

<div class="nums">
  <div class="num"><b>100–400 Pa/m</b><span>管路比摩阻目標</span><small>約每 100 ft 損 1–4 ft（ASHRAE Fundamentals）</small></div>
  <div class="num"><b>3D–5D</b><span>Common Pipe 間距</span><small>兩三通接點中心距下限（經驗值）</small></div>
  <div class="num"><b>&lt; 1.5–3.0 kPa</b><span>Common Pipe 壓損</span><small>或流速 ≤ 1.0 m/s（經驗值）</small></div>
  <div class="num"><b>N ≥ 0.40</b><span>調節閥目標閥權度</span><small>避免低開度即全流震盪（經驗值）</small></div>
</div>

<section><h3>風壓與水壓基礎：靜壓、動壓、全壓；壓損與壓降差在哪</h3>
<p class="gist">全壓 = 靜壓 + 動壓；壓損是全壓被「吃掉」的部分，壓降只是兩個錶的讀數差——斷面與高程相同時兩者才相等。</p>
<div class="keys">
  <div><b>靜壓 SP</b>流體推擠管壁的壓力，壓力錶與風管靜壓孔量到的就是它；可正可負（負壓段）。</div>
  <div><b>動壓 VP</b>流速帶來的壓力，VP = ρv²/2；空氣（ρ ≈ 1.2 kg/m³）可記成 VP ≈ 0.6 v² [Pa]。</div>
  <div><b>全壓 TP</b>TP = SP + VP，代表流體實際帶著的能量；沿流動方向只會越來越小。</div>
</div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 560 270" style="width:100%;min-width:460px;height:auto" role="img" aria-label="風管三個斷面的靜壓、動壓、全壓堆疊比較">
  <line x1="40" y1="230" x2="540" y2="230" stroke="var(--ink)" stroke-width="1.5"/>
  <rect x="80" y="68" width="90" height="162" fill="var(--brand)" opacity=".55"/><rect x="80" y="50" width="90" height="18" fill="var(--hot)" opacity=".8"/>
  <rect x="235" y="79" width="90" height="151" fill="var(--brand)" opacity=".55"/><rect x="235" y="68" width="90" height="11" fill="var(--hot)" opacity=".8"/>
  <rect x="390" y="75" width="90" height="155" fill="var(--brand)" opacity=".55"/><rect x="390" y="70" width="90" height="5" fill="var(--hot)" opacity=".8"/>
  <polyline points="125,50 280,68 435,70" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="125" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">TP 600</text>
  <text x="280" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">TP 540</text>
  <text x="435" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">TP 532</text>
  <text x="125" y="150" text-anchor="middle" font-size="12" fill="var(--ink)">SP 540</text><text x="125" y="166" text-anchor="middle" font-size="11" fill="var(--ink)">VP 60</text>
  <text x="280" y="155" text-anchor="middle" font-size="12" fill="var(--ink)">SP 502</text><text x="280" y="171" text-anchor="middle" font-size="11" fill="var(--ink)">VP 38</text>
  <text x="435" y="153" text-anchor="middle" font-size="12" fill="var(--ink)">SP 517</text><text x="435" y="169" text-anchor="middle" font-size="11" fill="var(--ink)">VP 15</text>
  <text x="125" y="248" text-anchor="middle" font-size="11.5" fill="var(--ink)">風機出口 10 m/s</text>
  <text x="280" y="248" text-anchor="middle" font-size="11.5" fill="var(--ink)">主風管 8 m/s</text>
  <text x="435" y="248" text-anchor="middle" font-size="11.5" fill="var(--ink)">漸擴後 5 m/s</text>
  <text x="202" y="30" text-anchor="middle" font-size="11" fill="var(--hot)">直管＋彎頭 壓損 60</text>
  <text x="358" y="30" text-anchor="middle" font-size="11" fill="var(--hot)">漸擴 壓損 8／靜壓回升 +15</text>
  <text x="40" y="264" font-size="10.5" fill="var(--mute)">單位 Pa；藍＝靜壓、紅＝動壓（示意算例）</text>
</svg></div></div>
<div class="trap">
  <div><b>錯誤</b>風管漸擴後靜壓錶讀數變高，就認定這段「沒有壓損」或「壓損為負」。</div>
  <div><b>後果</b>系統壓損少算，風機選小，濾網積塵後風量不足。</div>
  <div><b>正確</b>那是動壓轉回靜壓（靜壓回升）；壓損一律用全壓差判斷，算例中全壓仍降 8 Pa。</div>
</div>
<details class="more"><summary>展開：公式、壓損與壓降的分辨、水側與風機選型算例</summary>
<dl class="spec">
<dt>動壓</dt><dd><code>VP = ρv²/2</code>；空氣 ρ = 1.2 kg/m³ → <code>VP ≈ 0.6 v²</code> [Pa]；反推風速 <code>v = √(2VP/ρ) ≈ 1.29√VP</code>（皮托管量 TP 與 SP，相減得 VP）<span class="tag">ASHRAE Fundamentals「Duct Design」</span></dd>
<dt>全壓</dt><dd><code>TP = SP + VP</code>（水側另有高程項 ρgh，即白努利式）</dd>
<dt>風機全壓／靜壓</dt><dd><code>FTP = TP出口 − TP入口</code>；<code>FSP = FTP − VP出口</code> <span class="tag">AMCA 210 定義</span></dd>
</dl>
<div class="scroll"><table class="stack"><thead><tr><th>名詞</th><th>意思</th><th>特性</th></tr></thead><tbody>
<tr><td><b>壓損</b>（pressure loss）</td><td>流體經過管段、彎頭、濾網、盤管時，因摩擦與渦流<b>消耗掉的能量</b>，以全壓差表示</td><td>永遠為正、不可回收；風機／泵浦要補的就是它</td></tr>
<tr><td><b>壓降</b>（pressure drop）</td><td>兩個量測點的<b>讀數差</b>（通常是靜壓錶）</td><td>含速度變化與高程差，可能比壓損大、小，甚至為負</td></tr>
</tbody></table></div>
<p><b>什麼時候兩者相等？</b>前後斷面相同（動壓相同）且同高程。型錄上的「盤管水側壓降」「濾網壓損」都是在同口徑進出口量的，所以實務上可互換；但<b>跨不同斷面或不同樓層</b>時不能直接把錶差當壓損。</p>
<p><b>水側算例</b>：管內流速 2 m/s，動壓 <code>0.5 × 998 × 2² ≈ 2.0 kPa</code>（約 0.2 m 水柱），只占一般管段比摩阻 100–400 Pa/m 累積壓損的一小部分；但兩個壓力錶若相差 30 m 高，靜壓差多了 <code>998 × 9.81 × 30 ≈ 294 kPa</code>，這是高程不是壓損。閉式系統的泵浦揚程只需克服壓損，<b>不用</b>加高程（虹吸平衡）。</p>
<p><b>風機選型算例</b>：濾網終阻 250 Pa ＋ 盤管 150 Pa ＋ 直管 80 m × 1 Pa/m ＋ 局部（彎頭、風門、出風口）70 Pa → 系統全壓損 <b>550 Pa</b>。若風機出口 10 m/s（VP 60 Pa），型錄若以靜壓標示則 <code>FSP = 550 − 60 = 490 Pa</code>。審查時先確認型錄寫的是全壓還是靜壓，兩者混用會差一個出口動壓。</p>
</details>
<div class="recall"><p>風管漸擴後靜壓錶讀數上升 15 Pa，可以說這段「壓損為負」嗎？</p><div>不行。動壓下降轉成靜壓（靜壓回升），但全壓仍下降；壓損要用全壓差判斷，這段壓損仍為正（算例 8 Pa）。</div></div>
<div class="recall"><p>空氣流速 10 m/s 的動壓大約多少？</p><div>VP ≈ 0.6 × 10² = 60 Pa（ρ = 1.2 kg/m³）。</div></div>
</section>

<section><h3>管材與接頭選用</h3>
<p class="gist">FWS 和 TCS 的管材要求完全不同：TCS 不能用鍍鋅管，不鏽鋼和碳鋼交界一定要用絕緣法蘭。</p>
<details class="more"><summary>展開：碳鋼、不鏽鋼、鍍鋅鋼管與 HDPE/PPR 選用對照表</summary>
<p>管材選擇取決於流體潔淨度、腐蝕性、工作壓力、溫度及施工工期。資料中心 FWS（冰水/冷卻水）與 TCS（二次側液冷）對管材要求截然不同。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>管材</th><th>常見接頭</th><th>適用系統</th><th>注意與限制</th></tr></thead>
<tbody>
<tr><td><b>碳鋼管（黑鐵）</b>Sch 40 / 80</td><td>焊接、溝槽式（Grooved）、法蘭</td><td>冰水幹支管、冷卻水、高壓消防</td><td>開式冷卻水或高溶氧系統易鏽蝕；溝槽接頭橡膠墊片需確認溫度與乙二醇相容性</td></tr>
<tr><td><b>不鏽鋼管</b> SUS304 / 316L</td><td>氬焊（TIG）、壓接、法蘭</td><td>二次側液冷（TCS）、無塵室 PCW、DI 純水、高潔淨度管路</td><td>316L 耐氯離子腐蝕較佳；<b>禁止與碳鋼直接接觸</b>造成電偶腐蝕（需設絕緣法蘭）</td></tr>
<tr><td><b>熱浸鍍鋅鋼管</b></td><td>牙接、溝槽、法蘭</td><td>小型冷卻水支管、排水</td><td>不可用於高溫熱水（&gt; 60 °C 鋅層極性反轉加速腐蝕）；<b>液冷 TCS 嚴禁使用</b>（鋅脫落與藥劑反應）</td></tr>
<tr><td><b>HDPE / PPR</b></td><td>熱熔對接 / 電熔</td><td>部分地埋冷卻水、PCW 支管</td><td>線膨脹係數極大，架空管需密集支撐；注意防火防煙等級（Plenum 空間禁用）</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>管徑配置、水力計算與同程式／異程式</h3>
<p class="gist">用 Darcy-Weisbach 算壓降；壓降相近的並聯末端適合同程式；預留擴充處用雙重隔離 DBB。</p>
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
<details class="more"><summary>展開：壓降公式、流速上限、同/異程式與 DBB 雙重隔離規範</summary>
<dl class="spec">
<dt>壓降公式</dt><dd>預設採用 <b>Darcy-Weisbach</b>（配合 Colebrook 或 Swamee-Jain 摩擦係數）。Hazen-Williams 僅適用常溫純水，乙二醇溶液（如 PG25）<b>嚴禁使用</b></dd>
<dt>比摩阻目標</dt><dd>一般控制 <b>100–400 Pa/m</b>（ASHRAE Handbook—Fundamentals 建議範圍）</dd>
<dt>流速上限</dt><dd>閉式冰水管：幹管常見 1.5–3.0 m/s（大管徑可略高）、支管 1.0–2.0 m/s；開式冷卻水與有泥沙風險管路應避免過低（&lt; 0.6 m/s 易沉積）<span class="tag">經驗值</span></dd>
<dt>同程式 vs 異程式</dt><dd><b>同程式（Reverse Return）</b>各分支管路總長相近、先天較平衡，適合等壓降末端（如機櫃列、多台並聯機組），但多一支回水幹管佔空間；<b>異程式（Direct Return）</b>管材省但近端壓差大、遠端壓差小，必須搭配平衡閥／PICV 防止近端搶水</dd>
<dt>雙重隔離（DBB）</dt><dd>資料中心不停機擴充介面、關鍵機櫃旁通或分期接頭，應採用 <b>Double Block and Bleed</b>（雙隔斷閥＋中間洩水/測壓閥），單閥關閉滲漏時仍可安全開管施工</dd>
</dl>
</details>
</section>

<section><h3>Common Pipe（一次／二次側解耦共管）設計準則</h3>
<p class="gist">解耦共管壓損 &lt; 3 kPa、間距 ≥ 3–5D、不能裝任何閥，並監測流向防止逆流。</p>
<div class="chartbox" style="margin-bottom:14px"><div class="scroll"><svg viewBox="0 0 740 265" style="width:100%;min-width:540px;height:auto" role="img" aria-label="Common Pipe 一次側與二次側解耦共管流向圖">
  <rect x="10" y="12" width="720" height="242" rx="10" fill="none" stroke="var(--line)"/>
  <text x="26" y="36" font-size="14" font-weight="700" fill="var(--ink)">一次定流量 ＋ 二次變流量：Common Pipe（解耦共管）水力架構與逆流判讀</text>
  <rect x="30" y="64" width="120" height="122" rx="8" fill="var(--bg)" stroke="var(--cold)" stroke-width="2"/>
  <text x="90" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">一次側冷源</text>
  <text x="90" y="134" text-anchor="middle" font-size="11.5" fill="var(--mute)">冰水機 ＋ 一次泵</text>
  <text x="90" y="152" text-anchor="middle" font-size="11.5" fill="var(--cold)">Q₁ 定流量</text>
  <line x1="150" y1="84" x2="555" y2="84" stroke="var(--cold)" stroke-width="4"/>
  <line x1="555" y1="168" x2="150" y2="168" stroke="var(--hot)" stroke-width="4"/>
  <text x="245" y="74" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--cold)">一次供水 T₁（例 7°C）→</text>
  <text x="245" y="186" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--hot)">← 一次回水</text>
  <line x1="345" y1="84" x2="345" y2="168" stroke="var(--brand)" stroke-width="6"/>
  <rect x="275" y="106" width="140" height="40" rx="6" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="345" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">Common Pipe</text>
  <text x="345" y="139" text-anchor="middle" font-size="10.5" fill="var(--bad)">長 ≥ 3–5D · 嚴禁裝閥！</text>
  <text x="435" y="116" font-size="11" font-weight="600" fill="var(--ok)">↓ 正常（Q₁ &gt; Q₂）：餘冰水旁通回一次側</text>
  <text x="435" y="136" font-size="11" font-weight="600" fill="var(--bad)">↑ 逆流（Q₂ &gt; Q₁）：高溫回水混入二次供水！</text>
  <circle cx="485" cy="84" r="14" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.5"/><text x="485" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">二次泵</text>
  <text x="485" y="60" text-anchor="middle" font-size="11" fill="var(--cold)">Q₂ 變流量</text>
  <rect x="555" y="64" width="150" height="122" rx="8" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="630" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">二次側末端負載</text>
  <text x="630" y="134" text-anchor="middle" font-size="11.5" fill="var(--mute)">FWU / CRAH / CDU</text>
  <text x="630" y="152" text-anchor="middle" font-size="11.5" fill="var(--hot)">二通閥 / PICV 調節</text>
  <rect x="30" y="202" width="675" height="36" rx="6" fill="var(--hover)"/>
  <text x="44" y="224" font-size="11.5" fill="var(--ink)">業主查核重點：二次供水溫度 T₂ 若高於一次出水溫度 T₁（T₂ &gt; T₁），代表 Common Pipe 發生逆流，必須加開冰水機與一次泵。</text>
</svg></div></div>
<div class="call memo"><b>Common Pipe 查核口訣</b>「無閥、短壓損（&lt; 3 kPa）、長 3–5D、看 T₂＞T₁ 抓逆流」；VPF 系統則改用最小流量旁通閥。</div>
<details class="more"><summary>展開：Common Pipe 設計準則表與 VPF 旁通差異</summary>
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
<div class="call warn"><b>VPF（一次變流量）系統沒有 Common Pipe，改用「最小流量旁通閥」</b>VPF 架構省去二次泵與 Common Pipe，但必須在最遠端或冰機旁設兩通比例控制旁通閥（Minimum Flow Bypass Valve），依流量計控制維持運轉中冰機不低於最低允許流量，且旁通閥本身須依全壓差與冰機最小流量精算 Cv。</div>
</details>
</section>

<section><h3>平衡閥全譜系與能量閥防低 ΔT</h3>
<p class="gist">變流量末端首選 PICV 或能量閥，不能把電動二通閥和動態定流量閥串在一起互相打架。</p>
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
  <rect x="606" y="72" width="92" height="44" rx="7" fill="var(--bg)" stroke="var(--ok)" stroke-width="2.2"/>
  <text x="652" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">能量閥本體</text>
  <text x="652" y="107" text-anchor="middle" font-size="10" fill="var(--mute)">超音波流量＋Tr＋電動閥</text>
  <text x="652" y="134" text-anchor="middle" font-size="10.5" fill="var(--mute)">需預留直管段 · 避開氣袋</text>
  <rect x="398" y="152" width="318" height="56" rx="7" fill="var(--hover)"/>
  <text x="410" y="172" font-size="11.5" font-weight="600" fill="var(--ink)">低 ΔT 管理（強制防低溫差）：</text>
  <text x="410" y="190" font-size="11" fill="var(--mute)">當 (Tr − Ts) 低於設定下限 → 自動限制最大流量，逼迫充分換熱</text>
</svg></div><p class="hint">左圖為設計常見禁忌（電動二通閥不可串接定流量閥）；右圖為能量閥整合流量、雙溫與 ΔT 管理，回水管避免裝於管頂積氣處。</p></div>
<details class="more"><summary>展開：四種平衡閥比較表與能量閥四大功能說明</summary>
<p>錯誤串接不同功能的平衡閥會造成「互相搶水」或浪費泵浦揚程。設計時必須依迴路特性（定流量 vs 變流量）選用對應閥件：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>閥件型式</th><th>工作原理</th><th>適用迴路</th><th>絕對禁忌 / 注意事項</th></tr></thead>
<tbody>
<tr><td><b>手動靜態平衡閥</b><br>（Manual Balancing）</td><td>固定孔口文氏管/節流閥瓣，靠調定開度並搭配壓差計讀數做比例法平衡</td><td>定流量支路、傳統三通閥迴路、各分支管基準設定</td><td>若系統全面為二通變流量且未設動態平衡，僅靠滿載時調一次，部分負載下各支路仍會因壓差改變而搶水</td></tr>
<tr><td><b>動態定流量閥</b><br>（Dynamic）</td><td>內部不鏽鋼彈簧/膜片隨壓差自動改變過流面積，在一定壓差範圍（如 15–300 kPa）維持固定流量</td><td>不裝電動調節閥的<b>固定流量</b>末端（如部分定流量水冷設備、定風量小盤管）</td><td><b>嚴禁串接在「電動二通比例控制閥」支路上</b>：末端關小想降流量時，定流量閥會全開死撐流量，兩閥打架導致控制失靈</td></tr>
<tr><td><b>壓差控制閥（DPCV）</b></td><td>自動維持某段支管／立管或二通控制閥前後「壓差恆定」，吸收主幹管壓力波動</td><td>大型多樓層或長距離變流量支管（穩定末端二通閥或風機盤管群壓差）</td><td>需接毛細取壓管至供水管（若裝於回水管）；注意最低啟動壓差要求（通常 15–30 kPa <span class="tag">依型錄</span>）</td></tr>
<tr><td><b>壓差無關型控制閥（PICV）</b></td><td>將「壓差控制器＋等百分比二通調節閥」整合於同一閥體，開度僅對應目標流量，不受系統壓差波動影響</td><td><b>變流量末端（FWU、CRAH、AHU、CDU）首選</b></td><td>免再加裝手動平衡閥；但閥體自身需有一定最低啟動壓差（常見 15–35 kPa <span class="tag">依型錄</span>），須計入最不利迴路水泵揚程</td></tr>
</tbody></table></div>
<ul>
<li><b>硬體整合架構</b>：由<b>壓差無關電動調節閥（或高精度調節球閥）＋ 超音波流量計 ＋ 供／回水雙高精度溫度計 ＋ 內建微處理器</b>組成，透過 BACnet/Modbus 直接回傳即時流量、供回水溫、ΔT 與即時熱功率（<code>P = 1.163 × V × ΔT</code>）。</li>
<li><b>低 ΔT 管理功能（強制防低溫差）</b>：盤管或熱交換器在低負載或結垢時，若持續放行過大冰水量，會出現水流量大但 ΔT 只剩 1–2 K 的「流量溢流（Overflow）」，把冰水主機效率拖垮。能量閥可設定<b>最低允許 ΔT 下限</b>（例如設計 ΔT 6 K 時設下限 4 K），一旦實測 ΔT 低於下限且閥門過度開大，控制器自動限制最大流量，逼迫水在盤管內充分換熱，立竿見影消除低 ΔT 症候群。</li>
<li><b>功率直控與氣泡／結垢診斷</b>：可直接以「目標熱負荷 kW」做線性控制（克服盤管低載非線性特性）；同時透過長期流量 vs 閥位與 ΔT 趨勢，及早偵測盤管結垢或氣泡夾帶。</li>
<li><b>適用限制</b>：造價高且須留意超音波流量計對流體的最低雷諾數與前後直管段（依原廠一體化閥組規範），不建議用於含大量氣泡或懸浮固體的開式冷卻水迴路。</li>
</ul>
</details>
</section>

<section><h3>調節閥權度與 Cv 計算及保溫選用</h3>
<p class="gist">用設計流量和 30–50 kPa 目標壓降算 Cv（常比管徑小 1–2 號）；保溫厚度依最嚴苛的露點決定。</p>
<details class="more"><summary>展開：調節閥 Cv 計算四步驟與三類保溫材比較表</summary>
<p>調節閥若直接依管徑「等徑選型」，全開時壓降過小（閥權度 N &lt; 0.1），開度 15% 就已通過 80% 流量，造成水溫劇烈震盪。標準設計步驟如下：</p>
<ol class="flow">
<li><b>確定設計流量與目標壓降</b>：假設某 FWU 盤管設計冰水量 V = 36 m³/h（約 158.5 gpm），盤管＋支管壓力損失 ΔP<sub>branch</sub> = 45 kPa。為維持閥權度 N ≥ 0.40，設定調節閥全開壓降 <code>ΔP<sub>v</sub> = 35 kPa</code>（約 5.08 psi，<code>N = 35 / (35 + 45) = 0.44</code> 達標）。</li>
<li><b>計算所需流量係數 Cv / Kv</b>：純水 SG = 1.0，<code>Cv = Q<sub>gpm</sub> / √(ΔP<sub>psi</sub> / SG) = 158.5 / √5.08 ≈ 70.3</code>（換算 <code>Kv = 70.3 / 1.156 ≈ 60.8</code>）。</li>
<li><b>對照型錄選閥徑（縮小 1–2 號）</b>：36 m³/h 的支管常配 DN80，但 DN80 全通徑閥門 Cv 可能高達 150 以上；對照型錄應選 <b>Cv ≈ 63–80 的 DN50 或 DN65 調節閥</b>（並加上異徑管漸縮）。</li>
<li><b>PICV / 能量閥選型差異</b>：PICV 與能量閥內部已有壓差補償，可直接依型錄「最大設定流量 V<sub>max</sub> ≥ 36 m³/h」選型，但仍須核對型錄該流量對應的最低啟動壓差（例如 25 kPa）已計入系統總揚程。</li>
</ol>
<div class="scroll"><table class="stack">
<thead><tr><th>保溫材</th><th>常見導熱係數 k</th><th>防潮性</th><th>適用與注意</th></tr></thead>
<tbody>
<tr><td><b>閉孔橡塑發泡</b>（Elastomeric）</td><td>約 0.034–0.038 W/(m·K) <span class="tag">依型錄</span></td><td>極佳（本身具閉孔防潮）</td><td>冰水與低溫管首選，接縫須以專用膠水密合防潮；戶外須加抗 UV 保護層</td></tr>
<tr><td><b>玻璃棉 / 岩棉</b></td><td>約 0.035–0.042 W/(m·K) <span class="tag">依型錄</span></td><td>差（吸水後保溫失效）</td><td>用於冰水管時<b>外層鋁箔防潮層（Vapor Barrier）必須絕對密封</b>，通常用於熱水或大型機房直管</td></tr>
<tr><td><b>發泡玻璃</b>（Cellular Glass）</td><td>約 0.038–0.045 W/(m·K) <span class="tag">依型錄</span></td><td>極佳、不燃、高抗壓</td><td>常用於管架支撐處的「保溫木／高密度管托」取代傳統木塊，不吸水且抗壓不塌陷</td></tr>
</tbody></table></div>
<p>防結露厚度檢核不可只看室內空調設計條件，非空調管廊、管道間（Shaft）或地下室機房在梅雨季相對濕度常達 85–90%，計算最小厚度時必須取<b>最嚴苛環境露點</b>。</p>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">五大設計錯誤：Common Pipe 裝閥、二通閥串定流量閥、乙二醇用錯公式、管架冷橋。</p>
<div class="trap">
  <div><b>錯誤</b>在 Common Pipe 上裝設止回閥或隔斷閥，或兩三通中心距不足 3D。</div>
  <div><b>後果</b>一次側餘水無法旁通造成冰機低流量跳機，或動壓射流引起控制震盪。</div>
  <div><b>正確</b>Common Pipe 嚴禁設任何閥門，中心距 ≥ 3–5D 且壓損 &lt; 3 kPa。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>乙二醇管路用 Hazen-Williams 公式算壓降，或變流量支路串接動態定流量閥。</div>
  <div><b>後果</b>低估黏度導致壓降不足，以及兩閥互搶壓差造成控溫完全失靈。</div>
  <div><b>正確</b>改用 Darcy-Weisbach 代入乙二醇物性；變流量支路改用 PICV 或能量閥。</div>
</div>
<details class="more"><summary>展開：完整五大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>Common Pipe 上誤加止回閥或隔斷閥，或管長不足 3D</td><td>一次側剩餘水量無法旁通造成冰機低流量跳機，或動壓射流造成控制震盪</td><td>嚴禁設閥、中心距 ≥ 3–5D、壓損 &lt; 3 kPa，並加裝流向與溫度監測點</td></tr>
<tr><td>變流量二通控制閥支路串接動態定流量閥</td><td>控制閥關小時定流量閥強行拉開保持流量，兩閥互搶導致完全失控</td><td>變流量支路改用 PICV / 能量閥，或「電動二通閥＋DPCV 壓差控制閥」搭配</td></tr>
<tr><td>乙二醇管路用 Hazen-Williams 公式算壓降</td><td>低估黏度影響，實測壓降遠高於設計值導致流量不足</td><td>全面改用 Darcy-Weisbach 並代入該溫度濃度之黏度與密度</td></tr>
<tr><td>調節閥依管徑直接選同口徑（未算 Cv 與權度）</td><td>閥門過大，開度 10–20% 即達全流量，水溫震盪不止</td><td>依設計流量與 30–50 kPa 合理壓降計算 Cv 選型（常比管徑小 1–2 號）</td></tr>
<tr><td>冰水管穿牆或管架處未做斷冷橋處理</td><td>管架金屬直接導熱結露，水沿吊桿滴落或腐蝕管壁</td><td>冷水管架必設高密度隔熱管托（如發泡玻璃或聚氨酯高密度塊）</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>一次／二次側系統運轉中，若發現二次側供水溫度 T₂ 高於一次側冰水機出水 T₁，代表發生什麼現象？</p><div>代表 Common Pipe 發生「逆流」（二次側總流量大於一次側總流量），高溫二次回水正混入二次供水，應立即加開一台冰水機與一次泵。</div></div>
<div class="recall"><p>為什麼變流量二通電動控制閥的支路上，絕對禁止串接「動態定流量平衡閥」？</p><div>因為二通閥低載關小時，定流量閥會強行拉大開度撐住流量，兩閥互搶壓差打架導致控溫失靈；變流量支路應改用單顆 PICV 或能量閥。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>管路壓降預設採 Darcy-Weisbach（100–400 Pa/m），乙二醇溶液嚴禁套用 Hazen-Williams。</li>
<li>TCS 液冷嚴禁使用鍍鋅鋼管；不鏽鋼與碳鋼介面必設絕緣法蘭防電偶腐蝕。</li>
<li>Common Pipe 中心距 ≥ 3–5D、壓損 &lt; 3 kPa、嚴禁設閥，並以雙端溫度監測逆流。</li>
<li>調節閥須依 Cv 與閥權度（≥ 0.4）選型（常縮 1–2 號），變流量末端首選 PICV 或能量閥。</li>
<li>防結露保溫厚度須取最嚴苛非空調空間露點，管架處必設高密度隔熱管托斷冷橋。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook（Pipe Sizing、Insulation、Hydronic System）；ASHRAE 90.1。數值依規範與型錄。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>核對計算和最不利壓降</b>水力計算要有乙二醇修正，也不能漏算 PICV 或能量閥的最低啟動壓差。</div>
  <div><b>查閥件衝突和 Common Pipe</b>確認變流量支路沒有定流量閥，解耦共管沒有閥、長度 ≥ 3–5D。</div>
  <div><b>保溫用最極端的露點</b>計算書要用非空調管道間最嚴苛的溫濕度，並和 90.1 節能厚度取大值。</div>
</div>

<div class="nums">
  <div class="num"><b>15–35 kPa</b><span>PICV 最低啟動壓差</span><small>須計入最不利迴路泵浦揚程（依型錄）</small></div>
  <div class="num"><b>32 °C / 85%</b><span>非空調間露點檢核</span><small>梅雨季管道間防結露條件參考（依案場）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">管材證明、閥件 Cv 和耐壓表、Darcy-Weisbach 水力計算、保溫防結露和 NDT 計畫，缺一不可。</p>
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
<details class="more"><summary>展開：閥座洩漏等級、材質證明與跨專業協審介面說明</summary>
<dl class="spec">
<dt>材質證明與壁厚核對</dt><dd>碳鋼管與不鏽鋼管須檢附原廠 Mill Certificate 核對材質等級（ASTM / JIS / CNS）與壁厚 Sch 40 / 80；TCS 液冷管路嚴禁混入任何鍍鋅管件。</dd>
<dt>閥座洩漏與故障安全位置</dt><dd>隔離閥與調節閥須依 FCI 70-2 標明閥座洩漏等級（如 Class IV / Class VI），關鍵電動閥須明確定義斷電 Fail-safe 位置（FO / FC / FL）。</dd>
<dt>跨專業協審介面</dt><dd>能量閥 BACnet / Modbus 通訊點表須請弱電相關專業協審；管架耐震支撐計算書須請結構相關專業協審，空調專業核對功能規格與位置。</dd>
<dt>試壓與 NDT 計畫審查</dt><dd>送審施工計畫須載明分段試壓壓力（工作壓力 1.5 倍）、持壓時間、焊道 RT / UT / PT 非破壞檢測比例及不鏽鋼管背面充氬（Back Purging）作業規範。</dd>
<dt>防結露與耐燃等級</dt><dd>保溫材送審須附第三方實驗室耐燃測試報告（ASTM E84 25/50 等級）及導熱係數 k 值證明，並確認戶外管段具抗 UV 保護外護層。</dd>
<dt>管路水力最不利迴路</dt><dd>水力計算書須明確列出最不利迴路各段管徑、比摩阻（100–400 Pa/m）、局部配件損失、設備壓降與調節閥/PICV 啟動壓差，總和須與水泵揚程選型一致。</dd>
<dt>施工介面與套管防火填塞</dt><dd>穿牆與穿樓板管路須標明套管尺寸、冷水管套管內不斷冷橋保溫做法，以及穿越防火區劃時之防火填塞系統認證（防火部分請相關專業另行審查）。</dd>
<dt>系統排氣與洩水閥配置</dt><dd>審查管路平面與昇位圖時，須確認所有立管頂端、倒 U 型過門過樑處均設自動排氣閥，最低點與各分段隔離區均設洩水閥，以利日後分區維修排水。</dd>
<dt>閥門試壓與操作力矩</dt><dd>大型蝶閥與閘閥（如 DN200 以上）須於清冊標註齒輪減速箱（Gear Operator）配置，避免高壓差下人工無法開啟或關斷；法蘭規格須與設備接口一致。</dd>
<dt>高樓層與地下室耐壓分區</dt><dd>超高層建築或深地下室機房須於系統圖標明各樓層管路與閥件之壓力等級（PN10 / PN16 / PN25 或 Class 150 / 300），確保低樓層閥件耐壓涵蓋靜壓與泵浦關斷揚程。</dd>
<dt>橡膠軟管與金屬波紋管限制</dt><dd>橡膠防震軟管須核對最高工作溫度、耐壓隨溫度折減曲線及乙二醇相容性；高壓或高溫 TCS 系統優先選用不鏽鋼波紋軟管。</dd>
<dt>保溫外護與高濕防潮</dt><dd>地下室機房、管道間及戶外管線應依環境條件選用鋁皮、不鏽鋼皮或抗 UV PVC 外護層，接縫處採鋁箔膠帶或防水密封膠密合，避免水氣長期滲入造成保溫失效。</dd>
<dt>儀表取壓口與感溫套管</dt><dd>溫度計與壓力錶測點須選用不鏽鋼套管（Thermowell），插入深度達管徑中心區域，且不可裝於管頂氣袋或管底積渣處；測壓孔（P/T Port）須延伸至保溫外層以利日後量測。</dd>
<dt>管路膨脹與固定點檢核</dt><dd>長距離直管與高溫冷卻水管路須於系統圖標示熱膨脹補償器（如波紋管或自然補償彎頭）、固定點（Anchor）與導向架（Guide）間距，確保推力不傳遞至設備法蘭。</dd>
<dt>支吊架載重與防振</dt><dd>管架設計須計入滿水重量、閥件與保溫重量，水泵房內幹管支吊架須配合防振吊架避免結構傳音。</dd>
<dt>系統沖洗與藥劑鈍化計畫</dt><dd>送審施工計畫須說明碳鋼管路鹼性除油與磷酸鹽鈍化步驟、不鏽鋼管路 DI 水沖洗標準，以及沖洗過程中隔離冰機、CDU 與能量閥的臨時旁通接管配置，並明列水質清澈與總鐵驗收標準。</dd>
<dt>管路標籤與顏色識別</dt><dd>送審規範須明訂各系統管路（CHWS/CHWR、CWS/CWR、TCS）之外護層顏色或色環標示、流向箭頭尺寸及閥號牌材質，確保日後機房維運辨識無誤。</dd>
<dt>焊接人員與焊材管理</dt><dd>送審計畫須附焊工合格證書效期及不鏽鋼與碳鋼焊材（焊條/焊絲）烘乾防潮儲存規定，避免受潮焊材造成焊道氣孔滲漏，並明訂每日收工管口封蓋防塵標準。</dd>
</dl>
</details>
</section>

<section><h3>Common Pipe、平衡閥與能量閥審查重點</h3>
<p class="gist">依序檢查解耦管沒有閥而且夠長、平衡閥不互相打架、啟動壓差有算進泵揚程、能量閥直管段足夠。</p>
${HV.fig.flow([
  {t:'解耦共管', sub:'無閥 · ≥ 3–5D · 測溫'},
  {t:'閥件配對', sub:'變流量禁串定流量閥'},
  {t:'啟動壓差', sub:'PICV ΔP 納入泵揚程'},
  {t:'能量閥設定', sub:'乙二醇補償 · 直管段'}
],{label:'管路閥件送審四步核心檢核'})}
<ul class="chk">
<li>圖面檢核 Common Pipe 本體上<b>無任何關斷閥、平衡閥或止回閥</b>，且兩三通接點中心距 ≥ 3–5D、管徑與壓損符合解耦要求</li>
<li>確認 Common Pipe 上已設置水流開關／雙向流量計與雙端感溫點，且已納入 BMS 冰機加卸載控制邏輯</li>
<li>核對平衡閥配置邏輯：<b>變流量二通控制閥支路未誤串「動態定流量閥」</b>；使用 PICV 或能量閥之支路無冗餘串接手動平衡閥</li>
<li>核對 PICV 與能量閥選型的「最低啟動壓差（Start-up ΔP）」已計入最不利迴路水泵總揚程計算，不可漏計</li>
<li>能量閥之最高運作水溫、乙二醇（PG25）流體濃度補償設定及前後直管段需求已於型錄與施工圖標註</li>
</ul>
<details class="more"><summary>展開：PICV 最低啟動壓差、閥權度與能量閥直管段審查明細</summary>
<dl class="spec">
<dt>傳統調節閥權度計算</dt><dd>傳統二通調節閥須檢核設計流量下全開壓降與閥權度 N ≥ 0.40，避免等徑選型造成閥門過大、低開度即全流量而震盪，選型常比支管管徑小 1–2 號。</dd>
<dt>PICV 與能量閥啟動壓差</dt><dd>PICV 與能量閥雖免再加手動平衡閥，但仍須確認其型錄最低啟動壓差（常見 15–35 kPa）已計入最不利迴路水泵總揚程，不可漏計。</dd>
<dt>乙二醇補償與直管段</dt><dd>若流體含 PG25 / EG35，能量閥內建熱功率演算法必須設定對應乙二醇濃度補償參數，且施工圖須標註超音波流量計上游 5D / 下游 3D 以上直管段。</dd>
<dt>低 ΔT 管理預設鎖定值</dt><dd>送審控制說明須明確列出能量閥 低 ΔT 管理 的最低溫差鎖定值（如設計 ΔT 6 K 時設 4 K）與極限流量限制邏輯，避免誤鎖造成末端冷量不足。</dd>
<dt>Common Pipe 與 VPF 旁通</dt><dd>一次定流量＋二次變流量系統核對 Common Pipe 無閥且間距 ≥ 3–5D；若為 VPF 一次變流量架構，則須核對最小流量旁通閥之全壓差 Cv 計算。</dd>
</dl>
</details>
</section>

<section><h3>管材、應力與保溫防結露審查</h3>
<p class="gist">核對異種金屬絕緣法蘭、熱膨脹的固定架和導向架、用最嚴苛露點算的保溫厚度，以及可拆式保溫罩。</p>
<ul class="chk">
<li>異種金屬（碳鋼接不鏽鋼或銅閥）介面處已標示設置<b>絕緣法蘭組（Dielectric Flange Kit）</b>；TCS 系統無任何鍍鋅管材</li>
<li>立管底部、轉彎處與高溫管路已檢核熱膨脹位移，並標示固定點（Anchor）與導向架（Guide）</li>
<li>防結露計算書採用案場最嚴苛非空調環境條件（如 32 °C / 85% RH），且保溫厚度與 ASHRAE 90.1 節能規定<b>取大值</b></li>
<li>Y 型過濾器、能量閥、PICV、法蘭與測壓孔均已規劃「可拆式保溫罩（Removable Insulation Jacket）」</li>
</ul>
<details class="more"><summary>展開：熱膨脹補償、絕緣法蘭與可拆式保溫罩設計審查細節</summary>
<dl class="spec">
<dt>熱膨脹固定與導向架</dt><dd>高溫 TCS、冷卻水及長直管路須於平面及立管圖標明固定點（Anchor）、導向架（Guide）與膨脹接頭位置，避免熱脹冷縮應力直接壓迫設備法蘭。</dd>
<dt>異種金屬電偶腐蝕防護</dt><dd>不鏽鋼管路連接碳鋼設備或銅合金閥件時，須於交界處設置絕緣法蘭組（Dielectric Flange Kit），阻斷電化學腐蝕迴路。</dd>
<dt>可拆式保溫罩範圍</dt><dd>所有須定期拆洗、校正或測壓的元件（Y 型過濾器、能量閥接線盒、PICV 測壓孔、法蘭）均須規劃可拆式保溫罩，不可用發泡膠封死。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">常見退件點：閥件選同口徑沒算 Cv、誤串定流量閥、解耦管裝閥、保溫環境條件抓得太樂觀。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['調節閥依管徑選同口徑，未算 Cv','二通閥支路誤串動態定流量閥','Common Pipe 裝止回閥或不足 3D','保溫計算採用空調機房 24°C/60%RH']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求補充設計流量、壓差與閥權度計算','指出兩閥控制衝突，要求改為 PICV','要求依解耦準則移除閥門並拉足 3–5D','要求改以非空調管道間極端露點重算']},
  {label:'管路閥件送審缺漏與審查意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查保溫厚度計算書時，同意廠商以空調機房 24 °C / 60% RH 作為全案計算條件。</div>
  <div><b>後果</b>非空調管道間與地下室在梅雨季 85–90% RH 下全面結露滴水。</div>
  <div><b>正確</b>要求以案場最嚴苛非空調環境露點重算，並與 ASHRAE 90.1 取大值。</div>
</div>
<details class="more"><summary>展開：五大常見缺漏、業主審查意見與回覆追蹤表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>調節閥與管徑等徑，未附 Cv 與權度計算</td><td>請補充各空調箱／CDU 調節閥之設計流量、閥前壓差、Cv 值及閥權度計算表；所選 DN80 閥門疑似過大，請檢核開度與控制線性度。</td></tr>
<tr><td>變流量二通閥支路誤串定流量閥</td><td>圖示 FWU 回水支路同時串接二通調節閥與動態定流量平衡閥，兩者控制特性衝突，請修正為 PICV 或確認設計架構。</td></tr>
<tr><td>Common Pipe 裝設止回閥或距離過短</td><td>一次／二次側 Common Pipe 圖面誤設止回閥且兩接點距離不足 3D，將阻礙旁通解耦並導致冰機低流量風險，請依設計準則修正。</td></tr>
<tr><td>能量閥未列 ΔT 管理設定與點表</td><td>請補充能量閥 BACnet 點表及 低 ΔT 管理 最低溫差鎖定預設值說明，並確認乙二醇補償參數與直管段需求。</td></tr>
<tr><td>保溫計算環境條件過於樂觀</td><td>貴公司保溫計算書採用機房 24 °C / 60% RH 檢核，惟非空調管道間梅雨季濕度較高，請改以案場設計極端溫濕度重新核算最小保溫厚度。</td></tr>
</tbody></table></div>
<dl class="spec">
<dt>審查回覆對照追蹤</dt><dd>退件重送時應要求廠商檢附審查意見回覆對照表，逐條載明修正後之閥徑、Cv、最不利迴路壓降及保溫厚度變更頁次。</dd>
<dt>不停機擴充介面檢核</dt><dd>資料中心分期建設預留支管接頭，應於施工圖核對是否已配置雙重隔離閥（DBB）與中間洩水測壓閥，確保二期接管安全。</dd>
<dt>閥件操作空間與維修平台</dt><dd>高處主管線之電動閥、能量閥、手動隔離閥與 Y 型過濾器，須於平面與剖面圖確認設有維修通道或檢修平台，且手輪及感測器接線盒不被其他管線遮擋。</dd>
<dt>Common Pipe 儀表與控制邏輯</dt><dd>Common Pipe 兩端供回水感溫點與水流方向計須標註於控制圖說，並寫明當二次供水溫度高於一次出水時之冰機加載與一次泵啟動條件。</dd>
</dl>
</details>
</section>

<div class="recall"><p>審查 PICV 與能量閥選型計算書時，除了確認最大設定流量外，還必須核對哪一個水力參數是否已納入泵浦計算？</p><div>必須核對閥體自身的「最低啟動壓差（Start-up ΔP，常見 15–35 kPa）」是否已計入最不利迴路水泵總揚程，不可漏計。</div></div>
<div class="recall"><p>防結露保溫厚度的計算，在標準與規範檢核上應遵守什麼原則？</p><div>必須採用案場最嚴苛非空調空間（如管道間梅雨季高濕）的露點條件計算，並與 ASHRAE 90.1 節能最小厚度兩者取大值。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>水力計算書必採 Darcy-Weisbach 並含乙二醇修正，且納入 PICV/能量閥最低啟動壓差。</li>
<li>傳統調節閥必附 Cv 與閥權度計算；變流量支路嚴禁串接動態定流量閥。</li>
<li>Common Pipe 嚴禁有任何閥門、中心距 ≥ 3–5D，並設雙端感溫與流向監測。</li>
<li>異種金屬介面必設絕緣法蘭，TCS 嚴禁鍍鋅管，關鍵擴充點宜採 DBB 雙重隔離。</li>
<li>保溫厚度依最嚴苛非空調空間露點計算且與 90.1 取大值，閥件與濾網採可拆保溫罩。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Standard 90.1；ASTM E84；FCI 70-2；ASHRAE Hydronic System 設計原則；業主方送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>不鏽鋼充氬、工具分開</b>TCS 管焊接一定要背面充氬（Back Purging），不能和碳鋼共用砂輪片。</div>
  <div><b>試壓合格前不包保溫</b>包保溫前一定要通過靜水壓 Hold Point，避免微漏滲水在保溫層裡腐蝕。</div>
  <div><b>過濾器和能量閥避開空氣</b>Y 型過濾器水平時網口朝下、垂直只能裝在向下流；能量閥避開管頂氣袋並留直管段。</div>
</div>

<div class="nums">
  <div class="num"><b>上 5D / 下 3D</b><span>能量閥直管段</span><small>避開彎頭與管頂氣袋（依型錄）</small></div>
  <div class="num"><b>1.5× 工作壓</b><span>靜水壓試驗壓力</span><small>常見不低於 10–12 bar（依案場）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從放樣支撐、潔淨組對、NDT、靜水壓試壓 Hold Point，到隔離精密閥件沖洗，最後才包保溫。</p>
${HV.fig.flow([
  {t:'放樣管架', sub:'主吊架·固定點·耐震'},
  {t:'組對 NDT', sub:'充氬·溝槽·RT/UT'},
  {t:'靜水試壓', sub:'1.5× 持壓檢查', hold:true},
  {t:'隔離沖洗', sub:'旁通洗管·清濾網'},
  {t:'塗裝保溫', sub:'斷冷橋·可拆保溫罩'}
],{label:'管路施工與試壓保溫五階段'})}
<details class="more"><summary>展開：七步驟完整施工順序明細</summary>
<ol class="flow">
<li><b>放樣與管架安裝</b>依核可施工圖放樣，先安裝主吊架、固定點與耐震支撐</li>
<li><b>管材進場與清潔</b>核對材質壁厚與管內防鏽保護；不鏽鋼管獨立堆放，嚴禁與碳鋼混放或共用砂輪片</li>
<li><b>配管組對</b>焊接、溝槽滾槽或壓接；控制閥、能量閥感測器與精密儀表待粗洗完成後或加保護套再裝</li>
<li><b>無損檢測（NDT）</b>依規範對焊接接頭執行射線（RT）或超音波（UT）/液滲（PT）檢驗</li>
<li><b>系統試壓（Hold Point）</b>分區或全系統充水排氣進行靜水壓試驗，保壓檢查所有接頭</li>
<li><b>管路沖洗與鈍化</b>隔離精密設備（主機、CDU、板熱、能量閥本體），高速沖洗至水質達標</li>
<li><b>防鏽塗裝與保溫</b>試壓合格後進行防鏽底面漆，再施作保溫、可拆保溫罩與防潮密封</li>
</ol>
</details>
</section>

<section><h3>Common Pipe、能量閥與過濾器安裝要點</h3>
<p class="gist">能量閥和感溫棒避開管頂氣袋並留足直管段；Y 型過濾器水平時朝下，垂直只裝在向下流的管段。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 205" style="width:100%;min-width:520px;height:auto" role="img" aria-label="Y型過濾器安裝方向與流向對比圖">
  <rect x="8" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ink)">水平管：Y 型過濾器網口朝向</text>
  <line x1="28" y1="78" x2="170" y2="78" stroke="var(--cold)" stroke-width="4"/>
  <path d="M90 78 L112 114 L126 105 L106 78" fill="color-mix(in srgb,var(--ok) 20%,transparent)" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="99" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">✓ 網口朝下 / 側下</text>
  <text x="99" y="148" text-anchor="middle" font-size="10" fill="var(--mute)">拆網清渣不掉回管內</text>
  <line x1="196" y1="106" x2="340" y2="106" stroke="var(--cold)" stroke-width="4"/>
  <path d="M258 106 L280 70 L294 79 L274 106" fill="color-mix(in srgb,var(--bad) 20%,transparent)" stroke="var(--bad)" stroke-width="2.5"/>
  <text x="268" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bad)">✕ 網口朝正上方</text>
  <text x="268" y="132" text-anchor="middle" font-size="10" fill="var(--bad)">積氣又難清渣，拆網全掉回管</text>

  <rect x="380" y="10" width="352" height="185" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--ink)">垂直管：只可裝在「由上往下」流向</text>
  <line x1="460" y1="54" x2="460" y2="160" stroke="var(--cold)" stroke-width="4"/>
  <text x="442" y="76" font-size="13" font-weight="700" fill="var(--ok)">↓</text>
  <path d="M460 100 L492 122 L482 135 L460 118" fill="color-mix(in srgb,var(--ok) 20%,transparent)" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="466" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">✓ 向下流（渣留網袋）</text>
  <line x1="628" y1="160" x2="628" y2="54" stroke="var(--hot)" stroke-width="4"/>
  <text x="610" y="140" font-size="13" font-weight="700" fill="var(--bad)">↑</text>
  <path d="M628 110 L660 88 L650 75 L628 92" fill="color-mix(in srgb,var(--bad) 20%,transparent)" stroke="var(--bad)" stroke-width="2.5"/>
  <text x="634" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--bad)">✕ 向上流（雜質掉回管底）</text>
</svg></div><p class="hint">過濾器若方向裝錯或裝於垂直向上流管段，停泵時焊渣砂石會掉回上游管底、永遠清不乾淨；且下方/側下方須預留抽網淨空。</p></div>
<details class="more"><summary>展開：Common Pipe、能量閥與 PICV 現場安裝細節</summary>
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
</details>
</section>

<section><h3>管路焊接、溝槽與清潔度控制</h3>
<p class="gist">TCS 不鏽鋼管一定要背面充氬，避免氧化黑渣；溝槽墊圈塗專用潤滑劑；收工時確實封住管口。</p>
<details class="more"><summary>展開：不鏽鋼充氬、碳鋼滾槽、法蘭鎖固與開口封蓋規範</summary>
<ul>
<li><b>不鏽鋼（TCS / PCW）</b>：焊接必須採用<b>背面充氬氣保護（Back Purging）</b>，防止管內壁產生氧化黑渣（Sugaring），造成日後粒子污染與點蝕；所有清潔工具（鋼絲刷、砂輪）須為不鏽鋼專用，嚴禁沾染碳鋼鐵屑。</li>
<li><b>碳鋼滾槽</b>：溝槽深度與寬度須用卡尺抽檢；安裝墊圈時須塗抹原廠指定潤滑劑，避免夾傷墊圈導致滲漏。</li>
<li><b>法蘭鎖固</b>：必須對角交叉分次鎖緊，不可單邊鎖死造成法蘭偏斜或墊片壓潰。</li>
<li><b>開口封蓋</b>：每日收工時所有未接管口必須以塑膠蓋封閉，防止施工粉塵、焊渣或鼠蟲進入。</li>
</ul>
</details>
</section>

<section><h3>試壓與保溫前檢查（Hold Point）</h3>
<p class="gist">靜水壓試驗時隔離低耐壓元件，簽認合格後才能塗防鏽漆、裝隔熱管托和包保溫。</p>
<ul class="chk">
<li>試壓壓力為工作壓力 1.5 倍（或依案場規範，常見不低於 10–12 bar <span class="tag">依案場</span>），持壓時間內壓降在允許範圍且無滲漏</li>
<li>試壓時已將低耐壓元件（膨脹水箱、安全閥、低耐壓波紋管、壓力傳感器）隔離</li>
<li>Common Pipe 確認無閥門、能量閥供／回水感溫棒方向正確且有足夠直管段</li>
<li>碳鋼管試壓合格後已完成除鏽與兩道防鏽底漆塗裝；冷水管架皆已安裝高密度隔熱管托不斷冷橋</li>
<li>保溫接縫確實塗膠密合，閥件、法蘭與 Y 型過濾器採用可拆式保溫套</li>
</ul>
<details class="more"><summary>展開：保溫前必檢 Hold Point 與試壓隔離說明</summary>
<div class="call hold"><b>保溫前必檢（Hold Point）</b>嚴禁在管路靜水壓試驗合格簽認前搶先施作保溫！一旦保溫包覆後發現法蘭或焊道微漏，不僅需全面拆除保溫，水氣滲入保溫層還會造成長期隱蔽腐蝕。</div>
<dl class="spec">
<dt>低耐壓元件隔離</dt><dd>系統執行 1.5 倍工作壓力靜水壓測試前，務必關閉並隔離膨脹水箱、安全閥、低耐壓波紋管及壓力傳感器，防止過壓損壞。</dd>
<dt>管架斷冷橋檢驗</dt><dd>冷水管架吊點於包覆保溫前須確認已安裝高密度隔熱管托（如發泡玻璃或聚氨酯高密度塊），接縫處須塗膠與保溫層完全密合。</dd>
</dl>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的施工缺失：能量閥裝在管頂積氣處、不鏽鋼沒充氬、冷水管架沒有隔熱管托。</p>
<div class="trap">
  <div><b>錯誤</b>能量閥或超音波流量計裝在倒 U 型管頂，或感溫棒朝上裝在氣袋位置。</div>
  <div><b>後果</b>氣泡干擾與流場偏斜，流量與熱功率讀數誤差超過 ±15%。</div>
  <div><b>正確</b>避開最高點氣袋，依型錄留足直管段（常上 5D 下 3D），感溫棒從側面插入。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>能量閥／超音波流量計裝在管頂或緊貼彎頭出口</td><td>氣泡干擾與流場偏斜，流量與熱功率讀數誤差超過 ±15%</td></tr>
<tr><td>不鏽鋼管焊接未充氬背面保護</td><td>管內長出氧化焊瘤，試車時剝落堵塞冷板微流道或引發點蝕</td></tr>
<tr><td>試壓未合格即先包覆保溫</td><td>隱蔽微漏導致保溫層內積水滴漏、碳鋼管嚴重鏽蝕</td></tr>
<tr><td>冷水管架直接鐵抱鐵吊掛（無隔熱管托）</td><td>吊桿與管架處大量結露滴水至下方機櫃或天花板</td></tr>
<tr><td>橡膠防震軟管被拉偏或扭曲安裝</td><td>運轉壓力脈動下短期內爆裂漏水</td></tr>
</tbody></table></div>
<dl class="spec">
<dt>絕緣法蘭與管架隔離</dt><dd>不鏽鋼管與碳鋼管架或設備法蘭之間除了絕緣法蘭組外，接觸碳鋼管架處亦須墊入非金屬絕緣墊片，防止外部接觸引起電偶腐蝕或點蝕。</dd>
<dt>閥門流向與垂直排氣</dt><dd>止回閥與 Y 型過濾器安裝前須核對閥體流向箭頭；所有倒 U 型過門過樑管段最高點必設自動排氣閥，最低點必設洩水閥。</dd>
<dt>防震軟管與同心安裝</dt><dd>水泵與設備進出口橡膠防震軟管或金屬波紋管，須在管路自然對正無偏心拉力下鎖固，嚴禁利用軟管硬拉補償管路對接誤差，並依型錄裝設防拉脫拉桿。</dd>
<dt>高處管線與標籤標示</dt><dd>保溫與外護完成後，所有管路須依規範貼附流體名稱（CHWS/CHWR/CWS/CWR/TCS）及流向箭頭標籤，並在各閥件掛設與系統圖一致的閥號牌。</dd>
<dt>穿牆套管與防潮密封</dt><dd>冰水管穿越機房隔間牆或樓板時，套管內不得中斷保溫層，且牆面兩側須以防潮膠與防火填塞材料確實封口，避免高濕空氣沿套管滲入保溫層內部結露；戶外管線外護鋁皮須採順水搭接防止雨水滲入，法蘭螺栓處預留拆裝淨空；地下室或高濕管廊施工接縫須二次塗膠檢查，並確認防潮層無針孔破損、所有可拆保溫罩魔鬼氈扣帶牢固且易於拆裝清網。</dd>
<dt>不鏽鋼焊道酸洗與鈍化</dt><dd>現場氬焊完成之不鏽鋼管路焊道外部若有熱變色氧化層，須以專用酸洗膏清除並清水沖淨鈍化，恢復表面耐蝕性。</dd>
</dl>
</details>
</section>

<div class="recall"><p>Y 型過濾器裝在垂直管路時，為什麼只能裝在「由上往下」流向，而不能裝在向上流管段？</p><div>若裝在垂直向上流管段，停泵時雜質與焊渣會直接掉回上游管底，永遠清不乾淨；由上往下流才能讓雜質留在濾網袋內。</div></div>
<div class="recall"><p>不鏽鋼管路（如 TCS 液冷）焊接時為什麼必須採用「背面充氬氣保護（Back Purging）」？</p><div>防止管內壁高溫氧化產生氧化黑渣（Sugaring），避免日後試車時剝落堵塞冷板微流道或引發點蝕。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>不鏽鋼管獨立堆放與專用工具，焊接必背面充氬保護，每日收工封蓋管口。</li>
<li>Y 型過濾器水平朝下且垂直僅裝向下流；能量閥避開管頂氣袋並留上 5D 下 3D 直管段。</li>
<li>試壓時隔離低耐壓元件（膨脹水箱、安全閥等），合格簽認前嚴禁搶先包覆保溫。</li>
<li>試壓合格後碳鋼管完成除鏽底漆，冷水管架必裝高密度隔熱管托不斷冷橋。</li>
<li>閥件、法蘭與過濾器採用可拆式保溫套，且測壓孔與刻度盤須朝向維修側。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9 概念；SMACNA / ASHRAE 管路與保溫施工規範；能量閥與平衡閥原廠安裝手冊。</p>`,

/* ============================== 試壓與測試 ============================== */
test:`
<div class="keys">
  <div><b>雙錶試壓、先排空氣</b>高低點各裝一個校正過的壓力錶，慢慢注水排氣後再持壓，避免空氣壓縮造成誤判。</div>
  <div><b>高速沖洗要隔離精密閥</b>用 1.5–2.0 m/s 以上的流速沖洗，能量閥和 PICV 的閥芯先跨接隔離。</div>
  <div><b>用熱像儀驗收冷橋</b>系統降到最低設計冰水溫度、而且濕度高的時候，用紅外線熱像儀掃全區管架。</div>
</div>

<div class="nums">
  <div class="num"><b>1.5–2.0 m/s</b><span>管路沖洗流速</span><small>帶出底部焊渣泥砂下限（經驗值）</small></div>
  <div class="num"><b>≤ 0.1–0.2 K</b><span>感溫棒配對誤差</span><small>能量閥零負荷下雙溫差（依型錄）</small></div>
</div>

<section><h3>測試階段總覽（L1–L5）</h3>
<p class="gist">從 L1 材質證明和標定證書、L3 試壓沖洗，一路驗證到 L4 TAB 和能量閥功能、L5 整合穩定。</p>
${HV.fig.timeline([
  {t:'L1', d:'MTC 與流量標定'},
  {t:'L2', d:'壁厚銘牌與阻燃'},
  {t:'L3', d:'試壓 NDT 與沖洗'},
  {t:'L4', d:'TAB · 能量閥 · 熱像'},
  {t:'L5', d:'全載與零逆流驗證'}
],{label:'管路與閥件測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>管材水壓與材質檢驗（MTC）、預製模組水壓試驗、能量閥原廠流量標定證書</td><td>製造廠（附檢驗報告）</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>管材壁厚、規格、閥件銘牌、保溫材阻燃報告核對、能量閥感溫棒配對序號核對</td><td>承包商、監造</td></tr>
<tr><td><b>L3 分區試壓與沖洗</b></td><td>靜水壓試壓、焊道 NDT、分區高速沖洗（隔離精密閥件）、電動閥行程測試</td><td>承包商，監造 / CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>TAB 水量平衡、PICV 變壓差穩定度、能量閥 ΔT 限制與熱功率核對、Common Pipe 流向驗證、熱像儀掃描</td><td>TAB 機構 + 承包商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>全負載運轉與故障切換下，驗證 Common Pipe 零逆流、主機啟停流率衝擊與防結露長期穩定</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試壓與查漏（靜水壓測試）</h3>
<p class="gist">高低點雙錶校正，排盡高點空氣後靜置穩壓 2–24 小時，巡檢所有接頭和填料函。</p>
<ul class="chk">
<li>使用經校正之雙壓力錶（分別設於低點與高點，量程約為試壓壓力的 1.5–2 倍）</li>
<li>緩慢注水並徹底排除高點空氣（若殘留空氣，試壓時壓力下降難判斷是漏水還是氣體溶解/壓縮）</li>
<li>升壓至試驗壓力後隔離水源，靜置穩壓後開始計時（依規範通常 2–24 小時，注意環境日夜溫差對水壓的影響）</li>
<li>逐一巡檢所有焊道、法蘭、溝槽接頭、螺紋接頭與閥桿填料函，確認無滲漏與永久變形</li>
</ul>
<details class="more"><summary>展開：日夜溫差對閉式試壓壓力的影響與雙錶配置提醒</summary>
<dl class="spec">
<dt>溫差對水壓之影響</dt><dd>閉式管路內水的熱膨脹係數遠大於鋼管；若日夜環境溫差達 10 K 以上，可能造成錶壓顯著升降，判讀持壓曲線時須同步記錄環境水溫。</dd>
<dt>雙錶量程與排氣位置</dt><dd>低點壓力錶承受最高靜壓＋試壓泵壓，高點壓力錶確認最高處亦達標且空氣已排盡；錶具量程選取試壓壓力的 1.5–2 倍，精度較高且不易超載。</dd>
<dt>分區試壓盲板紀錄</dt><dd>大型系統採分區試壓時，所有臨時盲法蘭（Blind Flange）與旁通管應編號造冊，試壓完成拆除時逐一銷號，防止盲板遺留管內造成試車無流量。</dd>
<dt>持壓合格基準</dt><dd>依規範持壓 2–24 小時期間，所有焊接接頭、法蘭、溝槽與閥桿填料函目視零滲漏，且扣除溫度變化影響後錶壓無持續下降趨勢方為合格。</dd>
<dt>安全釋壓與緩慢升壓</dt><dd>試壓升壓過程應採階段性緩慢加壓（例如每達目標壓力 30%、60%、100% 各停頓檢查一次），發現法蘭微漏應先洩壓後再鎖緊螺栓，嚴禁帶壓強鎖高壓螺栓。</dd>
<dt>沖洗水質量化驗收</dt><dd>管路沖洗不可僅憑目視清澈結案，應於排水末端取樣量測濁度（NTU）、總鐵離子及電導度，並保留沖洗前後 Y 型過濾器濾網清潔照片作為 Cx 佐證紀錄。</dd>
<dt>電動閥行程與故障復歸</dt><dd>所有電動調節閥、PICV 與隔離閥須於 L3/L4 實測 0–100% 開度對應之 BMS 回饋訊號線性度，並切斷控制電源實測斷電故障安全位置（Fail-safe）是否正確動作。</dd>
<dt>VPF 最小流量旁通驗證</dt><dd>一次變流量（VPF）系統於試車時須逐步關閉末端負載至最低流量，實測最小流量旁通閥能依冰機流量計準確開啟，確保運轉中冰機蒸發器流量不低於型錄下限。</dd>
<dt>雙重隔離閥 DBB 洩漏測試</dt><dd>所有預留未來擴充用之 DBB 雙重隔離閥組，試車前須逐一關閉兩道隔斷閥並開啟中間洩水閥確認無滲漏，並掛牌標示常閉保護盲板位置。</dd>
<dt>高點排氣與水泵氣蝕確認</dt><dd>高速沖洗與充水完成後，須逐一巡檢所有高點自動排氣閥及微氣泡脫氣機動作，確認管路內無殘留氣囊造成超音波流量計飄移或水泵氣蝕異音。</dd>
<dt>TAB 測試報告與閥位標記</dt><dd>水量平衡完成後，所有手動平衡閥記憶停止器須鎖定並貼上標籤，TAB 報告須載明各支路設計流量、實測流量、偏差百分比及最終壓差讀數，並附儀表校正證書，作為日後擴充或故障排查之基準紀錄；同時確認各分支管設計流速未超過沖蝕上限。</dd>
<dt>乙二醇系統濃度與比重核對</dt><dd>含乙二醇管路於沖洗充注完成後，須以折射儀實測並記錄 PG25 / EG35 濃度與冰點，並將實測比重輸入能量閥與流量計參數中，同時留存初期藥劑分析報告與試壓合格簽認表，確保日後水力與熱功率計算基準一致。</dd>
</dl>
</details>
</section>

<section><h3>管路沖洗與水質清潔度驗收</h3>
<p class="gist">先隔離冰機、CDU、板換和精密閥芯，再用 ≥ 1.5–2.0 m/s 分段高速沖洗，水質達標後才加藥。</p>
${HV.fig.flow([
  {t:'隔離設備', sub:'旁通主機與精密閥'},
  {t:'高速沖洗', sub:'≥ 1.5–2.0 m/s 帶渣'},
  {t:'清網取樣', sub:'濁度鐵離子達標'},
  {t:'清洗鈍化', sub:'投緩蝕劑裝回閥芯'}
],{label:'管路沖洗與清潔度驗收四步驟'})}
<details class="more"><summary>展開：管路沖洗四步驟詳細操作與水質標準</summary>
<ol class="flow">
<li><b>隔離精密設備</b>關閉冰水主機、CDU、板式熱交換器進出口閥並接跨接旁通；尚未沖洗完畢前，<b>能量閥（超音波測管）與 PICV 精密閥芯應先跨接隔離</b>或拆除濾網保護</li>
<li><b>分段高速沖洗</b>流速至少達設計流速或 <b>1.5–2.0 m/s 以上</b> <span class="tag">經驗值</span>，確保能帶出底部沉積焊渣與泥砂</li>
<li><b>過濾器清網與水質取樣</b>換裝細目濾網循環沖洗，持續清網直到濾網無雜質且排水濁度/鐵離子/電導率達案場水質標準</li>
<li><b>化學清洗與鈍化</b>（依規格）完成後立即投入緩蝕劑保護並裝回能量閥與感測元件</li>
</ol>
</details>
</section>

<section><h3>平衡閥、能量閥與 Common Pipe 功能實測</h3>
<p class="gist">改變壓差測 PICV 的 ±5% 穩定度，核對能量閥 ΔT 限制和配對精度，並實測 Common Pipe 沒有逆流。</p>
<ul class="chk">
<li><b>手動與 PICV 驗證</b>：TAB 完成後以可調變壓差試驗（如關閉一半末端後，驗證已平衡之 PICV 支路流量仍維持在設計值 ±5% 內）</li>
<li><b>能量閥雙重核對</b>：比對能量閥回傳流量與外部校正過之超音波流量計讀值；檢查供回水零負荷狀態下兩感溫棒溫差應 ≤ 0.1–0.2 K（配對精度）</li>
<li><b>低 ΔT 管理 動作測試</b>：人為模擬低 ΔT 工況（低於鎖定下限），確認能量閥自動限縮開度、限制過量流量，警報與回復正常</li>
<li><b>Common Pipe 流向與溫度測試</b>：於二次側部分負載與滿載情境下，確認二次供水溫度等於一次供水溫度，無回水逆流升溫現象；模擬停一台一次泵時，BMS 能依流向警報正確加載</li>
<li><b>關閉無內漏與水錘測試</b>：全壓差下關閉電動閥，確認流量歸零且無猛烈水錘撞擊聲</li>
</ul>
<details class="more"><summary>展開：保溫表面溫度與紅外線熱像儀結露檢查明細</summary>
<ul>
<li>於全系統冰水降溫至設計最低水溫（如 7 °C）且環境高濕度時，使用<b>紅外線熱像儀</b>掃描全區管路、閥件、法蘭與管架。</li>
<li>檢查有無冷橋（局部低溫亮點）、接縫開裂或實際結露滴水現象，發現異常立即修補並覆檢。</li>
</ul>
<dl class="spec">
<dt>高風險冷橋位置</dt><dd>實務上最常在熱像儀出現低溫亮點的部位為：冰水管穿牆套管縫隙、未設高密度管托之吊架螺桿、閥桿與法蘭可拆保溫罩接縫。</dd>
<dt>水錘與閥座內漏複檢</dt><dd>關閉電動閥測試時須在全壓差下確認流量計歸零（無內漏），並監聽管路有無猛烈水錘撞擊聲，必要時延長驅動行程至 30–60 秒以上。</dd>
<dt>TAB 比例法平衡紀錄</dt><dd>手動靜態平衡閥須以比例法（Proportional Balancing）逐一調校各支路至設計流量 ±5–10% 內，並鎖定記憶開度停止器且記錄最終壓差與流量。</dd>
<dt>能量閥點對點與功率核對</dt><dd>須在 BMS 逐一核對能量閥回傳的即時流量、供回水溫度、ΔT、熱功率 kW 與閥位開度，並與現場校正儀表交叉比對，確保無單位換算或乙二醇濃度設定錯誤。</dd>
</dl>
</details>
</section>

<div class="recall"><p>靜水壓試壓時，為什麼一定要先徹底排除高點空氣才開始持壓計時？</p><div>若管內殘留空氣囊，氣體持續溶解或受壓縮會導致錶壓緩慢下降，現場將無法判斷是管路微漏還是空氣壓縮造成的壓降。</div></div>
<div class="recall"><p>L4 測試中如何驗證 PICV（壓差無關控制閥）是否真正發揮「壓差無關」功能？</p><div>在 TAB 平衡後執行變壓差試驗，例如刻意關閉一半末端使系統壓差大幅波動，量測已平衡之 PICV 支路流量仍應維持在設計值 ±5% 以內。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>靜水壓試驗用高低點雙校正壓力錶，排盡空氣後才持壓，並留意日夜溫差影響。</li>
<li>高速沖洗（≥ 1.5–2.0 m/s）前必隔離主機、CDU、板熱與能量閥／PICV 精密閥芯。</li>
<li>L4 必做變壓差試驗驗證 PICV ±5% 穩定度，並核對能量閥零負荷雙溫差 ≤ 0.1–0.2 K。</li>
<li>實測 Common Pipe 二次供水溫度等於一次供水，且停一台一次泵時能觸發逆流加載。</li>
<li>全系統降至最低設計冰水溫時，以紅外線熱像儀掃描管架與閥件確認無冷橋結露。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0 / 1.1；NEBB / AABC TAB 標準程序；ASME B31.9 壓力測試通則；能量閥原廠試車指引。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>T₂ &gt; T₁ + 0.5 K 就是逆流</b>每天比對一次和二次供水溫度，二次偏高代表 Common Pipe 逆流。</div>
  <div><b>看能量閥的 ΔT 趨勢</b>流量滿載但 ΔT 一直往下掉，先查盤管積垢、濾網堵塞或感溫棒飄移。</div>
  <div><b>電動閥關慢一點防水錘</b>停泵或電動閥快關時有巨響，檢查止回閥彈簧，並把閥行程調慢到 30–60 秒以上。</div>
</div>

<div class="nums">
  <div class="num"><b>&gt; 0.5 K</b><span>Common Pipe 逆流警示</span><small>二次供水高於一次出水即須查核（經驗值）</small></div>
  <div class="num"><b>30–60 s+</b><span>電動閥關閉時間</span><small>防止快關水錘建議行程（經驗值）</small></div>
</div>

<section><h3>日常巡檢重點</h3>
<p class="gist">在 BMS 追蹤能量閥 ΔT 趨勢和 Common Pipe 兩端溫差，定期記錄過濾器壓差和保溫是否完整。</p>
${HV.fig.compare(
  {ok:true, title:'Common Pipe 正常（Q₁ > Q₂）', lines:['二次供水溫度 T₂ ≈ 一次出水 T₁','餘量冰水經解耦管回一次側','末端控溫穩定、無低 ΔT 惡化']},
  {ok:false, title:'Common Pipe 逆流（Q₂ > Q₁）', lines:['T₂ 比 T₁ 高超過 0.5 K 即須警覺','二次高溫回水直接混入二次供水','立即檢查冰機加載門檻或一次泵跳脫']},
  {label:'日常巡檢：Common Pipe 溫度診斷對照'}
)}
<div class="call memo"><b>巡檢抓逆流口訣</b>「二次供水比一次高 0.5 K ＝ Common Pipe 逆流」——立刻查一次泵跳脫或加機門檻。</div>
<details class="more"><summary>展開：能量閥 ΔT 趨勢、Common Pipe 與過濾器巡檢明細</summary>
<ul>
<li><b>能量閥與系統 ΔT 趨勢</b>：透過 BMS 追蹤各大型末端能量閥的流量、供回水溫差（ΔT）與熱功率；若某末端「流量長期滿載但 ΔT 持續下降」，通常代表盤管積垢、濾網髒堵或感溫棒飄移。</li>
<li><b>Common Pipe 溫度比對</b>：日常比對「一次側冰水機總供水溫度」與「二次側供水總管溫度」。只要二次側供水溫度比一次側高超過 0.5 K，代表 Common Pipe 發生逆流（一次水量不足），需立即檢視冰機加載設定或一次泵跳脫狀況。</li>
<li><b>過濾器與保溫外觀</b>：定期記錄 Y 型／籃式過濾器壓差，巡檢保溫護套與可拆式閥件保溫罩是否完整復原無進水。</li>
</ul>
</details>
</section>

<section><h3>定期保養週期表</h3>
<p class="gist">依月、季、半年、年：檢查保溫、清濾網、活動手動閥、核對能量閥曲線、量管壁厚度。</p>
${HV.fig.timeline([
  {t:'每月', d:'保溫·軟管·解耦溫差'},
  {t:'每季', d:'清濾網·活動手動閥'},
  {t:'每半年', d:'抽檢 PICV/能量閥曲線'},
  {t:'每年', d:'熱像掃描·絕緣·測厚'}
],{label:'管路閥件與保溫定期保養四級週期'})}
<details class="more"><summary>展開：定期保養週期明細表與腐蝕/水錘排查</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養項目</th></tr></thead>
<tbody>
<tr><td>每月</td><td>巡檢管路保溫完整性、閥桿滲漏、管架變形、可撓接頭外觀，並比對 Common Pipe 兩側水溫差</td></tr>
<tr><td>每季</td><td>檢查 Y 型過濾器壓差並拆洗（清洗後務必鎖回可拆式保溫罩）；活動長期未動作的手動隔離閥（防鏽死）</td></tr>
<tr><td>每半年</td><td>抽檢能量閥與 PICV 在 BMS 的指令開度 vs 實測流量曲線；測試止回閥與關鍵電動閥動作順暢度</td></tr>
<tr><td>每年</td><td>紅外線掃描保溫冷橋；檢查異種金屬絕緣接頭周邊有無腐蝕；檢查能量閥感溫棒零點飄移與高風險碳鋼管測厚</td></tr>
</tbody></table></div>
<ul>
<li><b>管壁減薄（沖蝕 Erosion-Corrosion）</b>：多發生於彎頭外側、三通匯流處或局部流速長期超過 3 m/s 且水質含氣泡/顆粒的區域。</li>
<li><b>水錘（Water Hammer）</b>：當系統停泵或電動閥快關時管路發出巨響與劇烈震動，應檢查止回閥彈簧是否卡滯失效、電動閥關閉時間是否過短（建議調慢至 30–60 秒以上 <span class="tag">經驗值</span>）或系統是否殘留大氣囊。</li>
</ul>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">快速找出根因：二次供水升溫、能量閥讀數跳動、PICV 卡住、結露和水錘。</p>
<div class="trap">
  <div><b>錯誤</b>清完 Y 型過濾器或檢修閥件後，未將可拆式保溫罩確實裝回密合。</div>
  <div><b>後果</b>閥體表面結露滴水，水氣滲入鄰近直管保溫層內部造成隱蔽腐蝕。</div>
  <div><b>正確</b>每次拆洗後立即復原可拆式保溫罩，並納入每季巡檢與年度熱像儀檢查。</div>
</div>
<details class="more"><summary>展開：五大常見管路與閥件故障排查表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>二次側冰水供水溫度無故升高（高於冰水機出水）</b></td><td>Common Pipe 發生逆流（二次側流量 &gt; 一次側流量）</td><td>立即確認運轉中的一次泵總流量與二次泵流量、檢查冰機加機門檻是否過高或一次側閥門未全開</td></tr>
<tr><td><b>能量閥流量讀數劇烈跳動或歸零</b></td><td>管內積聚大量微氣泡、超音波換能器表面結垢、系統流速低於量測下限</td><td>檢查自動排氣閥與脫氣機、檢視能量閥診斷碼（氣泡/訊號強度警報）</td></tr>
<tr><td><b>動態平衡閥 / PICV 無法調降或固定流量偏低</b></td><td>焊渣或異物卡住內部彈簧膜片、系統壓差低於閥門最低啟動壓差</td><td>拆檢或沖洗閥芯（或檢查上游過濾器）、量測閥前後壓差是否達到型錄要求下限</td></tr>
<tr><td><b>管路保溫表面結露滴水</b></td><td>保溫層接縫未封導致水氣滲入、管架處斷冷橋失效、可拆保溫罩未裝回</td><td>確認機房露點溫度、用熱像儀找出冷點、檢查管托與閥件保溫罩是否密合</td></tr>
<tr><td><b>電動閥關閉時管路巨響</b></td><td>止回閥關閉太慢、電動閥行程時間過短（快關水錘）</td><td>檢查止回閥型式與彈簧狀態、延長電動閥驅動時間</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>系統擴充與帶壓作業注意事項</h3>
<p class="gist">優先用預留的 DBB 雙重隔離閥不停機擴充；局部洩水後復水，一定要徹底排氣並補藥。</p>
<details class="more"><summary>展開：不停機擴充（DBB / 冷凍封堵 / 帶壓開孔）與復水要點</summary>
<ul>
<li>運轉中資料中心若需局部新增支管而無法全區停機洩水，應優先利用設計預留的<b>雙重隔離閥（Double Block and Bleed）</b>安全接管；無預留閥門時才評估使用<b>管路冷凍封堵（Pipe Freezing）</b>或<b>帶壓開孔（Hot Tapping）</b>技術（須評估管壁強度與乙二醇冰點）。</li>
<li>任何局部維修洩水後重新注水，必須針對該區段徹底排氣並補充相應比例的水處理藥劑／乙二醇。</li>
</ul>
<dl class="spec">
<dt>DBB 洩水試漏確認</dt><dd>使用雙重隔離閥作業前，須先關閉兩道主閥並開啟中間洩水閥確認無持續水流（驗證閥座無嚴重內漏），方可安全拆管接續。</dd>
<dt>乙二醇冷凍封堵風險</dt><dd>含乙二醇水溶液（如 PG25）冰點低於純水，且管內水若有微流動將無法凍結成冰塞，執行管路冷凍封堵前須確認管段完全靜止與液氮安全通風。</dd>
<dt>局部復水排氣與補藥</dt><dd>任何支管洩水改接完成後，重新充水前應先開啟高點排氣閥緩慢注水，待空氣排盡並循環穩定後，立即取樣確認緩蝕劑或乙二醇濃度未因補水稀釋，同時記錄當日膨脹水箱壓力變化及系統總補水表讀數，確保無隱蔽滲漏，並於次日巡檢確認保溫外護與閥件接頭乾燥無水氣，異常時立即修補密封並複檢，同步更新機房管路閥號圖面紀錄。</dd>
</dl>
</details>
</section>

<div class="recall"><p>如果 BMS 顯示能量閥的流量讀數劇烈跳動或突然歸零，現場應優先檢查哪兩件事？</p><div>應優先檢查管內是否積聚微氣泡（查自動排氣閥與脫氣機）以及檢視能量閥內建診斷碼（氣泡或訊號強度警報），同時確認流速是否低於量測下限。</div></div>
<div class="recall"><p>運轉中的資料中心需要局部新增支管但無法全區停機洩水，最安全且應優先採用的介面設計是什麼？</p><div>優先利用設計階段預留的雙重隔離閥（DBB，Double Block and Bleed）；若無預留才評估管路冷凍封堵或帶壓開孔（須核對管壁強度與乙二醇冰點）。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>日常比對 Common Pipe 兩側水溫：T₂ &gt; T₁ + 0.5 K 代表逆流，須立即檢核一次泵與冰機加載。</li>
<li>能量閥顯示滿載流量但 ΔT 持續下降，優先查盤管積垢、濾網髒堵或感溫棒飄移。</li>
<li>每季清濾網後必復原可拆式保溫罩，並活動長期未動的手動閥防鏽死。</li>
<li>電動閥關閉巨響多為快關水錘，應檢查止回閥彈簧並將閥門關閉時間調慢至 30–60 秒以上。</li>
<li>不停機擴充優先用 DBB 雙重隔離閥，局部復水後必徹底排氣並補加藥劑或乙二醇。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications；能量閥與解耦系統維運手冊。保養週期與閥門開閉時間為經驗值。</p>`
});
