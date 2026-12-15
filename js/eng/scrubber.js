/* 洗滌塔與 VOC 處理：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('scrubber',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>依氣體特性選設備</b>AEX / BEX 用逆流填充洗滌塔；VEX 低濃度大風量用沸石轉輪濃縮 5–20 倍，再進 RTO 燒掉。</div>
  <div><b>防堵、防蝕、防外洩</b>用電導度自動排鹽防結晶；HF 塔不能用玻璃纖維內襯；風機放在塔的下游，讓塔內保持負壓。</div>
  <div><b>RTO 守住 25% LEL</b>濃縮段要裝多組表決的 LEL 偵測（≤ 25% LEL）、稀釋閥、阻火器和高溫緊急旁通。</div>
</div>

<div class="nums">
  <div class="num"><b>1.5–2.5 m/s</b><span>洗滌塔空塔氣速</span><small>須低於液泛速度 60–75%（經驗值）</small></div>
  <div class="num"><b>2.0–4.0 L/m³</b><span>洗滌塔液氣比 L/G</span><small>依目標去除率與溶解度（經驗值）</small></div>
  <div class="num"><b>750–850 °C+</b><span>RTO 氧化分解溫度</span><small>陶瓷蓄熱熱回收 90–95%+（經驗值）</small></div>
  <div class="num"><b>≤ 25 % LEL</b><span>RTO 入口安全上限</span><small>超標自動稀釋或緊急旁通（NFPA 86）</small></div>
</div>

<section><h3>處理技術選型：濕式洗滌塔 vs 沸石轉輪＋RTO</h3>
<p class="gist">依前端 <a href="#exhaust">製程排氣</a> 的分流結果，看氣體的溶解度、反應性、風量和濃度，選擇對應的尾氣處理設備。</p>
${HV.fig.tree({
  q:'處理對象為無機酸鹼氣體 (AEX/BEX) 還是 VOC (VEX)？',
  yes:{q:'酸氣 (AEX) 還是鹼氣 (BEX)？', yes:{t:'NaOH 鹼洗填充塔 (pH 8–10)',sub:'HF 須採有機合成纖維表面紗'}, no:{t:'H₂SO₄ 酸洗填充塔 (pH 3–5)',sub:'控 pH 防 NH₃ 逸散 · 含氨廢水'}},
  no:{q:'大風量低濃度 VOC？', yes:{t:'沸石轉輪濃縮＋RTO (750–850 °C+)',sub:'進氣 <40 °C · F9 前過濾 · ≤25% LEL'}, no:{t:'活性碳吸附塔（備援/小風量）',sub:'防高濕降效與熱累積自燃'}}
},{label:'尾氣處理設備技術選型決策樹'})}
<details class="more"><summary>展開：AEX/BEX/VEX 處理設備原理與關鍵設計限制表</summary>
<p>無塵室尾氣處理設備必須對應前端 <a href="#exhaust">製程排氣</a> 分流結果，依氣體溶解度、反應性與濃度選擇技術。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>處理對象</th><th>主流設備</th><th>原理</th><th>關鍵設計限制</th></tr></thead>
<tbody>
<tr><td><b>AEX 酸性排氣</b></td><td>立式逆流填充洗滌塔（立式/臥式）</td><td>以 NaOH 鹼液逆流吸收中和（HCl、HF、HNO₃ 等）</td><td>不可混入鹼氣；含高濃 NOₓ 時單靠鹼洗效率有限，需視需求評估多段還原或氧化藥劑</td></tr>
<tr><td><b>BEX 鹼性排氣</b></td><td>立式逆流填充洗滌塔</td><td>以 H₂SO₄ 酸液逆流吸收中和（NH₃、胺類）</td><td>控好 pH 防止 NH₃ 逸散；排液須進含氨廢水系統</td></tr>
<tr><td><b>VEX 低濃度大風量 VOC</b></td><td>沸石轉輪濃縮 + RTO 蓄熱焚化</td><td>疏水性沸石吸附濃縮 5–20 倍後，以 750–850 °C 以上高溫氧化分解 <span class="tag">經驗值</span></td><td>進氣溫度需降溫（常見 &lt; 40 °C）；須防高沸點樹脂/矽氧烷阻塞沸石微孔</td></tr>
<tr><td><b>VEX 備援 / 小風量</b></td><td>活性碳吸附塔（Carbon Bed）</td><td>物理吸附有機溶劑</td><td>高濕度下吸附量劇降；更換廢碳成本與熱累積自燃風險</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>濕式洗滌塔設計參數與循環水質平衡</h3>
<p class="gist">控制空塔氣速、液氣比和除霧器避免帶水，並用電導度自動排鹽，避免鹽類結晶堵塞。</p>
<div class="call memo"><b>洗滌塔防堵口訣</b>「氣速不液泛、電導度常排鹽、HF 用合成紗、風機站下游抽負壓」。</div>
<details class="more"><summary>展開：空塔氣速、L/G、壓降、HF 耐蝕材質與加藥平衡明細</summary>
<dl class="spec">
<dt>空塔氣速 vs</dt><dd>立式逆流填充塔常見 1.5–2.5 m/s <span class="tag">經驗值</span>，必須低於填充材液泛速度（Flooding Velocity）的 60–75%</dd>
<dt>液氣比 L/G</dt><dd>一般酸鹼洗滌常見 2.0–4.0 L/m³ <span class="tag">經驗值</span>，依目標去除率與氣體溶解度調整</dd>
<dt>填充層壓降</dt><dd>乾淨狀態常見 200–600 Pa/m 填充高度 <span class="tag">依型錄</span>；風機設計須採用結垢後終期壓損</dd>
<dt>除霧器（Demister）</dt><dd>設於噴淋層上方，通常為折流板式（Chevron）或絲網式，確保出口無液滴帶出（Carryover）造成風機葉輪結垢或煙囪酸雨</dd>
<dt>塔體與管路材質</dt><dd>FRP（耐蝕阻燃樹脂）、PP 或 PVC；HF 氣體禁用含玻璃纖維直接暴露於氣液面的無防護材料（FRP 內襯須採有機合成纖維面氈如 表面紗（surfacing veil），不可用一般玻璃纖維面氈）</dd>
</dl>
<ul>
<li><b>自動加藥控制</b>：AEX 塔以 pH 控制器自動計量添加 NaOH（維持鹼性，常見 pH 8–10 <span class="tag">經驗值</span>）；BEX 塔添加 H₂SO₄（維持酸性，常見 pH 3–5 <span class="tag">經驗值</span>）。若有異味或生物膜滋生問題，可另設 ORP 控制添加 NaOCl。</li>
<li><b>濃縮排放（Blowdown）</b>：中和反應會不斷產生鹽類（如 NaCl、Na₂SO₄、(NH₄)₂SO₄），若只補水不排放，鹽分飽和後會在填充材與噴嘴結晶堵塞。一般以<b>電導度（Conductivity）</b>或累計補水量控制自動排放（見 <a href="#watertreat">水質處理</a>）。</li>
<li><b>水泵與雙槽/備援</b>：循環噴淋泵通常採 1 用 1 備（1+1）配置，進口設耐蝕濾網，防止填充材碎屑或結晶塊卡死噴嘴。</li>
</ul>
</details>
</section>

<section><h3>洗滌塔怎麼算：塔徑、填充高度、循環水量、加藥與排放</h3>
<p class="gist">先用風量和氣速定塔徑，用去除率定填充高度，再用液氣比定循環水量；加藥量和排放水量都從「吸進來多少酸」推出來。</p>
${HV.fig.flow([
  {t:'塔徑 D', sub:'D = √(4Q / πv)'},
  {t:'填充高度 Z', sub:'NTU × HTU'},
  {t:'循環水量 L', sub:'L/G × Q'},
  {t:'加藥量', sub:'吸收的酸 × 化學計量'},
  {t:'排放與補水', sub:'鹽生成量 ÷ 允許濃度'}
],{label:'洗滌塔五步計算順序'})}
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 332" style="width:100%;min-width:500px;height:auto" role="img" aria-label="AEX 洗滌塔算例示意：塔徑、填充高度、循環水量、加藥、補水與排放">
  <defs><marker id="scr-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker>
  <pattern id="scr-pk" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0M-2 2L2 -2M8 12L12 8" stroke="var(--brand)" stroke-width="1" opacity=".55"/></pattern></defs>
  <rect x="220" y="40" width="120" height="240" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <path d="M280 40V28H480" fill="none" stroke="var(--hot)" stroke-width="2.4" color="var(--hot)" marker-end="url(#scr-ar)"/>
  <text x="300" y="20" font-size="11" fill="var(--ink)">出口 HCl 0.5 ppmv → 下游風機（塔內負壓）</text>
  <text x="352" y="46" font-size="10.5" fill="var(--mute)">含蒸發水 0.22 m³/h（出塔接近飽和）</text>
  <rect x="226" y="58" width="108" height="12" fill="var(--mute)" fill-opacity=".25"/>
  <text x="352" y="68" font-size="11" fill="var(--ink)">除霧器 ≈ 150 Pa</text>
  <path d="M232 86H328" stroke="var(--cold)" stroke-width="3"/>
  <g stroke="var(--cold)" stroke-width="1.6">${[244,262,280,298,316].map(x=>`<path d="M${x} 89v6"/>`).join('')}</g>
  <text x="352" y="90" font-size="11" fill="var(--ink)">噴淋 L = 180 m³/h</text>
  <rect x="226" y="100" width="108" height="100" fill="url(#scr-pk)" stroke="var(--brand)" stroke-width="1.2"/>
  <path d="M346 100H354M350 100V200M346 200H354" fill="none" stroke="var(--brand)" stroke-width="1.4"/>
  <text x="360" y="146" font-size="11" fill="var(--ink)">填充層 Z = 1.8 m</text>
  <text x="360" y="162" font-size="10.5" fill="var(--mute)">NTU 3.0 × HTU 0.5 m ＋ 餘裕</text>
  <path d="M20 222H218" stroke="var(--hot)" stroke-width="2.4" color="var(--hot)" marker-end="url(#scr-ar)"/>
  <text x="20" y="240" font-size="11" fill="var(--ink)">排氣 60,000 CMH</text>
  <text x="20" y="255" font-size="11" fill="var(--ink)">HCl 10 ppmv</text>
  <rect x="222" y="240" width="116" height="38" fill="var(--cold)" fill-opacity=".28"/>
  <text x="280" y="264" font-size="11" fill="var(--ink)" text-anchor="middle">循環水槽</text>
  <path d="M220 268H150V86H230" fill="none" stroke="var(--cold)" stroke-width="2" color="var(--cold)" marker-end="url(#scr-ar)"/>
  <circle cx="150" cy="170" r="9" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="136" y="174" font-size="10.5" fill="var(--mute)" text-anchor="end">循環泵 1+1</text>
  <path d="M352 250H340" stroke="var(--ok)" stroke-width="2" color="var(--ok)" marker-end="url(#scr-ar)"/>
  <text x="356" y="254" font-size="11" fill="var(--ink)">補水 0.49 m³/h</text>
  <text x="356" y="268" font-size="10.5" fill="var(--mute)">＋ NaOH 25% ≈ 3.7 kg/h</text>
  <path d="M340 278H352" stroke="var(--hot)" stroke-width="2" color="var(--hot)" marker-end="url(#scr-ar)"/>
  <text x="356" y="290" font-size="11" fill="var(--ink)">排放 0.27 m³/h（電導度控制）</text>
  <path d="M220 304H340M220 298V310M340 298V310" fill="none" stroke="var(--ink)" stroke-width="1.2"/>
  <text x="280" y="326" font-size="11" fill="var(--ink)" text-anchor="middle">D = 3.3 m（v = 1.95 m/s）</text>
</svg></div></div>
<div class="call memo"><b>排放量不能抄冷卻水塔公式</b>冷卻水塔的鹽來自補水，所以用 <code>B = E / (COC − 1)</code>；洗滌塔的鹽主要是酸鹼中和「生出來的」，要用 <code>B = 鹽生成量 ÷ 槽內允許濃度</code>。</div>
<details class="more"><summary>展開：AEX 洗滌塔六步算例（60,000 CMH、HCl 10 ppmv、去除率 95%）</summary>
<p>條件：AEX 排氣 <b>Q = 60,000 CMH = 16.67 m³/s</b>，入口 HCl <b>10 ppmv</b>、目標去除率 <b>95%</b>，NaOH 鹼洗。</p>
<p>濃度與去除率為示範值 <span class="tag est">⚠ 示範值</span>，實際依製程排放清單與環保法規。</p>
<ol>
<li><b>塔徑</b>：取空塔氣速 v = 2.0 m/s（本章 1.5–2.5 m/s 中間值）→ <code>A = 16.67 / 2.0 = 8.33 m²</code>，<code>D = √(4 × 8.33 / π) = 3.26 m</code>，取 <b>3.3 m</b>。回算實際截面 8.55 m²、氣速 <b>1.95 m/s</b>。還要向填充材廠商確認：這個氣速在 60–75% 液泛速度以下。</li>
<li><b>填充高度</b>：<code>Z = NTU × HTU</code>。NaOH 過量時 HCl 幾乎沒有平衡背壓，傳質單元數簡化為 <code>NTU = ln(y_in / y_out) = ln(1 / 0.05) = 3.0</code>。HTU 示範取 0.5 m <span class="tag est">⚠ 依型錄</span>（隨填充材、液氣負荷而變）→ <code>Z = 1.5 m</code>，設計加 20% 餘裕 <span class="tag">經驗值</span> 取 <b>1.8 m</b>。去除率要 99% 時 NTU = ln 100 = 4.6，高度約增加 1.5 倍：去除率越高，每多一個「9」要付出的高度越貴。</li>
<li><b>循環水量</b>：取 L/G = 3.0 L/m³ → <code>L = 3.0 × 60,000 = 180,000 L/h = 180 m³/h</code>；噴淋密度 180 / 8.55 ≈ <b>21 m³/(m²·h)</b>，要落在填充材的最小潤濕量以上，否則填料局部乾燥、效率掉。</li>
<li><b>塔體壓損</b>：填充層 1.8 m × 400 Pa/m（本章 200–600 Pa/m 中間值）= 720 Pa，加除霧器約 150 Pa、進出口與分配段約 100 Pa <span class="tag est">⚠ 依型錄</span> → 乾淨約 <b>970 Pa</b>。風機要用廠商提供的結垢後終期壓損，下面製程排氣章的算例示範取 1,300 Pa。</li>
<li><b>加藥量</b>：HCl 濃度換算 <code>10 × 36.46 / 24.45 = 14.9 mg/m³</code>（25 °C、1 atm）→ 進塔 <code>14.9 × 60,000 = 0.895 kg/h</code>，吸收 95% 為 0.850 kg/h = 0.0233 kmol/h。<code>HCl + NaOH → NaCl + H₂O</code> 為 1:1 → 純 NaOH <code>0.0233 × 40.0 = 0.93 kg/h</code>，換算 25% 液鹼約 <b>3.7 kg/h（約 90 kg/日）</b>。這是化學計量下限；實際耗鹼量會更高，原因之一是 pH 越高，空氣中的 CO₂ 也被鹼液吸收 <span class="tag est">⚠ 推測：增加幅度依 pH 設定與現場實測</span>，這也是 pH 不要設太高的理由。</li>
<li><b>排放與補水</b>：
  <ul>
  <li>鹽生成量：NaCl <code>0.0233 × 58.44 = 1.36 kg/h</code>。</li>
  <li>槽內 NaCl 允許濃度示範取 5,000 mg/L <span class="tag est">⚠ 示範值：實際由廠商依結晶與腐蝕限制訂電導度設定點</span> → 排放 <code>B = 1.36 kg/h ÷ 5 kg/m³ = 0.27 m³/h</code>。補水若用自來水（TDS 約 200 mg/L），排放量略增到約 0.29 m³/h。</li>
  <li>蒸發量：進塔空氣 22 °C、45% RH（W ≈ 7.4 g/kg）在塔內絕熱加濕到接近飽和（濕球約 14.6 °C，W ≈ 10.4 g/kg），ΔW ≈ 3.0 g/kg；空氣質量流量 16.67 × 1.2 = 20 kg/s → <code>E = 20 × 0.003 = 0.06 kg/s ≈ 0.22 m³/h</code>。</li>
  <li>補水 <code>M = E + B ≈ 0.22 + 0.27 = 0.49 m³/h（約 12 m³/日）</code>；除霧器正常時液滴帶出量很小，這裡不計。</li>
  </ul></li>
</ol>
<p>出塔空氣接近飽和、溫度約 14–15 °C。下游風管或煙囪若外壁更冷，內部會結露，所以 AEX 風管要有坡度和排液點（見 <a href="#exhaust/build">製程排氣 › 施工安裝</a>）。</p>
</details>
</section>

<div class="recall"><p>洗滌塔去除率從 95% 提高到 99%，填充層大約要變高多少？為什麼？</p><div>酸鹼中和、幾乎沒有平衡背壓時 NTU = ln(進口濃度 ÷ 出口濃度)：95% 為 ln 20 = 3.0，99% 為 ln 100 = 4.6。HTU 不變時高度約為 1.5 倍。</div></div>
<div class="recall"><p>洗滌塔的排放量為什麼不能用冷卻水塔的 B = E / (COC − 1)？</p><div>冷卻水塔的鹽來自補水被蒸發濃縮；洗滌塔的鹽主要是酸鹼中和生成的（例如 HCl + NaOH → NaCl），所以排放量 = 鹽生成量 ÷ 槽內允許濃度，和蒸發量關係不大。</div></div>

<section><h3>沸石轉輪 + RTO 設計要點</h3>
<p class="gist">轉輪前要裝 F8 / F9 過濾和降溫；濃縮後進 RTO 的氣體要嚴格控制在 25% LEL 以下，並裝阻火器和高溫旁通。</p>
${HV.fig.flow([
  {t:'前處理濾冷', sub:'G4+F8/F9 · <40 °C'},
  {t:'沸石吸附', sub:'濃縮 5–20 倍'},
  {t:'脫附濃縮', sub:'熱風脫附集中'},
  {t:'LEL 偵測', sub:'≤25% LEL 稀釋閥', hold:true},
  {t:'RTO 氧化', sub:'750–850 °C+ · 阻火器'}
],{label:'沸石轉輪濃縮＋RTO 處理五步流程'})}
<details class="more"><summary>展開：前處理過濾、LEL 多重表決、蓄熱自持與防逆火設計</summary>
<ul>
<li><b>前處理過濾與降溫</b>：轉輪前須設多段初/中/高效過濾器（如 G4 + F8/F9）去除漆霧、粉塵與高沸點液滴，保護沸石微孔不被堵塞。</li>
<li><b>LEL 安全監控</b>：脫附濃縮後進入 RTO 前的管段，必須裝設快速反應 LEL（爆炸下限）偵測器（常見採雙重或三重表決），濃度一般不得超過 <b>25% LEL</b>；超標時須自動打開新鮮空氣稀釋閥或緊急切斷/旁通。</li>
<li><b>RTO 蓄熱與自持運轉</b>：RTO 陶瓷蓄熱體熱回收效率一般可達 90–95% 以上 <span class="tag">依型錄</span>；當濃縮後 VOC 濃度夠高時可達「自持燃燒（Self-sustaining）」，大幅減少天然氣輔助燃料費用。</li>
<li><b>防逆火與高溫保護</b>：RTO 入口須設阻火器（Flame Arrester）或安全設計，並設緊急旁通（Bypass）避免爐膛超溫燒毀蓄熱材與閥件。</li>
</ul>
</details>
</section>

<section><h3>轉輪＋RTO 怎麼算：濃縮倍數、25% LEL、能不能自持燃燒</h3>
<p class="gist">轉輪把大風量低濃度變成小風量高濃度；濃縮倍數越高，RTO 越省燃料，但越接近爆炸下限，所以倍數是「省燃料」和「LEL 安全」之間取平衡。</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 300" style="width:100%;min-width:500px;height:auto" role="img" aria-label="沸石轉輪濃縮與 RTO 質量平衡：60,000 CMH、50 ppmv 進入，濃縮 10 倍成 6,000 CMH、475 ppmv 進 RTO">
  <defs><marker id="rto-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker></defs>
  <circle cx="220" cy="120" r="70" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <path d="M220 120L220 50A70 70 0 1 1 159.4 155Z" fill="var(--brand)" fill-opacity=".14"/>
  <path d="M220 120L159.4 155A70 70 0 0 1 151 110Z" fill="var(--hot)" fill-opacity=".3"/>
  <path d="M220 120L151 110A70 70 0 0 1 220 50Z" fill="var(--cold)" fill-opacity=".25"/>
  <text x="255" y="140" font-size="11" fill="var(--ink)" text-anchor="middle">吸附區</text>
  <text x="172" y="140" font-size="10.5" fill="var(--hot)" text-anchor="middle">脫附</text>
  <text x="185" y="88" font-size="10.5" fill="var(--cold)" text-anchor="middle">冷卻</text>
  <path d="M20 120H148" stroke="var(--hot)" stroke-width="2.4" color="var(--hot)" marker-end="url(#rto-ar)"/>
  <text x="20" y="104" font-size="11" fill="var(--ink)">VEX 60,000 CMH</text>
  <text x="20" y="140" font-size="11" fill="var(--ink)">IPA 50 ppmv</text>
  <path d="M292 120H440" stroke="var(--ok)" stroke-width="2.4" color="var(--ok)" marker-end="url(#rto-ar)"/>
  <text x="300" y="110" font-size="11" fill="var(--ink)">淨化 60,000 CMH → 煙囪</text>
  <text x="300" y="138" font-size="10.5" fill="var(--mute)">去除 95%，出口約 2.5 ppmv</text>
  <path d="M100 240H160V160" fill="none" stroke="var(--hot)" stroke-width="2" color="var(--hot)" marker-end="url(#rto-ar)"/>
  <text x="20" y="232" font-size="10.5" fill="var(--mute)">脫附熱風 180 °C</text>
  <text x="20" y="258" font-size="10.5" fill="var(--mute)">6,000 CMH</text>
  <path d="M195 185V250H330" fill="none" stroke="var(--warn)" stroke-width="2.6" color="var(--warn)" marker-end="url(#rto-ar)"/>
  <text x="205" y="286" font-size="11" fill="var(--ink)">濃縮 6,000 CMH · 475 ppmv</text>
  <rect x="334" y="232" width="56" height="36" rx="5" fill="var(--panel)" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="362" y="248" font-size="10.5" fill="var(--hot)" text-anchor="middle">LEL</text><text x="362" y="262" font-size="10.5" fill="var(--hot)" text-anchor="middle">2.4%</text>
  <path d="M390 250H430" stroke="var(--warn)" stroke-width="2.6" color="var(--warn)" marker-end="url(#rto-ar)"/>
  <rect x="434" y="215" width="140" height="70" rx="6" fill="var(--hot)" fill-opacity=".12" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="504" y="240" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">RTO 800 °C</text>
  <text x="504" y="257" font-size="10.5" fill="var(--mute)" text-anchor="middle">蓄熱效率 95%</text>
  <text x="504" y="273" font-size="10.5" fill="var(--mute)" text-anchor="middle">補燃料約 21 kW</text>
  <text x="440" y="200" font-size="10.5" fill="var(--mute)">60,000 ÷ 6,000 = 濃縮 10 倍</text>
</svg></div></div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 120" style="width:100%;min-width:500px;height:auto" role="img" aria-label="濃縮後濃度佔 LEL 百分比：正常 2.4%、自持約 3.3%、進氣突波 10 倍 23.8%、上限 25%">
  <rect x="40" y="40" width="520" height="22" rx="4" fill="var(--line)"/>
  <rect x="40" y="40" width="${2.4/30*520}" height="22" rx="4" fill="var(--ok)"/>
  <path d="M${40+25/30*520} 30V72" stroke="var(--hot)" stroke-width="2.4"/>
  <text x="${40+25/30*520}" y="24" font-size="11" font-weight="700" fill="var(--hot)" text-anchor="middle">上限 25% LEL</text>
  <path d="M${40+3.3/30*520} 34V68" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${40+3.3/30*520}" y="86" font-size="10.5" fill="var(--brand)">自持燃燒約 3.3%</text>
  <circle cx="${40+23.8/30*520}" cy="51" r="6" fill="var(--warn)"/>
  <text x="${40+23.8/30*520}" y="86" font-size="10.5" fill="var(--warn)" text-anchor="end">進氣突波 10 倍 → 23.8%</text>
  <text x="40" y="24" font-size="11" fill="var(--ink)">正常 2.4%</text>
  <g font-size="10" fill="var(--mute)" text-anchor="middle"><text x="40" y="108">0</text><text x="${40+10/30*520}" y="108">10</text><text x="${40+20/30*520}" y="108">20</text><text x="560" y="108">30 % LEL</text></g>
</svg></div></div>
<div class="call memo"><b>濃縮倍數上限一行算</b><code>最大倍數 = 25% LEL 濃度 ÷ (進氣濃度 × 吸附效率)</code>。IPA 的 LEL 2.0% = 20,000 ppmv，25% 為 5,000 ppmv；進氣 50 ppmv、效率 95% → 最多約 105 倍。但要用<b>突波濃度</b>檢核，不是平均濃度。</div>
<details class="more"><summary>展開：VEX 60,000 CMH 轉輪＋RTO 五步算例（濃縮、LEL、自持燃燒、補燃料、脫附熱）</summary>
<p>條件：VEX 60,000 CMH，以 IPA 代表 VOC，進氣 50 ppmv，轉輪吸附效率 95%，濃縮 10 倍。濃度、效率、溫度為示範值 <span class="tag est">⚠ 示範值：實際依製程排放清單與原廠設計</span>。</p>
<ol>
<li><b>濃縮</b>：脫附風量 <code>60,000 ÷ 10 = 6,000 CMH</code>；濃縮後 <code>50 × 0.95 × 10 = 475 ppmv</code>，換算 <code>475 × 60.1 ÷ 24.45 ≈ 1,168 mg/m³</code>（IPA 分子量 60.1）。</li>
<li><b>LEL 檢核</b>：IPA LEL 2.0%（20,000 ppmv）→ <code>475 ÷ 20,000 = 2.4% LEL</code>，正常時很安全。但若某機台異常讓進氣瞬間變 10 倍（500 ppmv）→ 濃縮後 4,750 ppmv = <b>23.8% LEL</b>，已貼近 25% 上限。這就是濃縮段一定要有快速 LEL 偵測、稀釋風門與緊急旁通的原因。混合溶劑要用各成分的 LEL 加權（Le Chatelier 法則）。</li>
<li><b>能不能自持燃燒</b>：VOC 燒掉放出的熱，讓空氣溫度升高 <code>ΔT_ad = C × LHV ÷ (ρ × cp) = 1.168 g/m³ × 30 kJ/g ÷ 1.26 kJ/(m³·K) ≈ 28 K</code>（IPA 低位發熱量約 30 kJ/g <span class="tag est">⚠ 依物性表</span>）。RTO 蓄熱效率 95%、爐溫 800 °C、進氣 40 °C 時，排出去帶走的熱相當於 <code>(1 − 0.95) × (800 − 40) = 38 K</code>。28 K &lt; 38 K → <b>還不能自持</b>。</li>
<li><b>補燃料</b>：差 10 K，脫附風量質量流量 <code>6,000 × 1.2 ÷ 3,600 = 2.0 kg/s</code> → <code>2.0 × 1.05 × 10 ≈ 21 kW</code>，另加爐殼散熱 <span class="tag est">⚠ 簡化：未計爐殼散熱</span>。濃度要到約 <code>1,168 × 38 ÷ 28 ≈ 1,600 mg/m³</code>（約 650 ppmv、3.3% LEL）才能自持；把濃縮倍數拉到約 14 倍就做得到，但突波時也更接近 LEL。</li>
<li><b>脫附熱</b>：6,000 CMH 從 25 °C 加熱到 180 °C <span class="tag est">⚠ 依型錄</span>：<code>2.0 × 1.02 × 155 ≈ 316 kW</code>。通常從 RTO 排氣回收熱量供應，設計時要把這個熱交換器算進去，不然脫附加熱器會變成最大的耗能。</li>
</ol>
</details>
</section>

<div class="recall"><p>轉輪濃縮倍數拉高，對 RTO 有什麼好處和風險？</p><div>好處：濃度變高，VOC 燃燒放熱多，可減少甚至不用補燃料（本例約 3.3% LEL 可自持）。風險：進氣突波時濃縮後更接近 25% LEL（本例 10 倍濃縮遇 10 倍突波已達 23.8%），所以要用突波濃度檢核並設 LEL 偵測、稀釋與旁通。</div></div>
<div class="recall"><p>RTO 能自持燃燒的條件怎麼判斷？</p><div>VOC 燃燒造成的絕熱溫升 C × LHV ÷ (ρ × cp)，要大於排氣帶走的熱 (1 − 蓄熱效率) × (爐溫 − 進氣溫度)；本例 28 K &lt; 38 K，不足的部分用補燃料。</div></div>

<section><h3>常見設計錯誤</h3>
<p class="gist">五大設計錯誤：HF 用到玻璃纖維、沒做電導度排鹽、轉輪前沒裝 F9 和冷卻、RTO 沒有旁通、塔內正壓造成外洩。</p>
<div class="trap">
  <div><b>錯誤</b>HF 洗滌塔採用一般玻璃纖維（E-glass）內襯，或將排氣風機裝在洗滌塔上游。</div>
  <div><b>後果</b>HF 腐蝕玻纖導致樹脂剝離滲漏；正壓塔使酸鹼氣體從人孔與法蘭外洩。</div>
  <div><b>正確</b>HF 塔內襯改用合成纖維面氈或全 PP，且風機一般設於洗滌塔下游（負壓抽吸）。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>洗滌塔循環水未設電導度自動排放（Blowdown），或沸石轉輪前未設 F9 過濾與冷卻。</div>
  <div><b>後果</b>鹽類結晶把填充材與噴嘴堵死；粉塵與矽氧烷毒化沸石使去除率半年內暴跌。</div>
  <div><b>正確</b>設計電導度計連動自動排水閥，且轉輪前配置多段過濾（達 F9 以上）與降溫盤管。</div>
</div>
<details class="more"><summary>展開：完整五大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>HF 洗滌塔採用一般玻璃纖維（E-glass）內襯</td><td>HF 腐蝕玻璃纖維導致樹脂層剝離與塔體滲漏</td><td>規格明確要求耐氟化氫合成纖維內襯（如 Polyester/PP 面氈）或全 PP 塔體</td></tr>
<tr><td>循環水未設電導度自動排放（Blowdown）</td><td>鹽類結晶把填充材與噴嘴完全堵死、壓降飆高</td><td>設計電導度計連動自動排水閥，並定期補充新鮮水</td></tr>
<tr><td>沸石轉輪前缺高效率濾網或冷卻</td><td>粉塵/矽氧烷毒化沸石，去除率半年內大幅衰退</td><td>配置多段過濾器（達 F9 以上）與進氣冷卻盤管（必要時）</td></tr>
<tr><td>RTO 未考慮高濃度異常峰值</td><td>VOC 濃度驟升導致 RTO 爐膛超溫跳機或 LEL 警報</td><td>設濃縮管線 LEL 偵測、高溫緊急旁通與稀釋空氣風門</td></tr>
<tr><td>風機放洗滌塔上游（正壓塔）</td><td>洗滌塔微正壓使酸鹼氣體從檢修門與法蘭外洩</td><td>一般應將風機設於洗滌塔下游（負壓抽吸式），確保氣體不外洩</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼含氟化氫（HF）的酸性洗滌塔，其 FRP 塔體內襯絕對不能使用一般玻璃纖維（E-glass）？</p><div>HF 會直接腐蝕玻璃纖維中的二氧化矽成分，導致樹脂層剝離與塔體滲漏；內襯必須採用有機合成纖維表面紗（如 Polyester/PP 面氈）或全 PP 塔體。</div></div>
<div class="recall"><p>洗滌塔為什麼不能只補水而不做濃縮排放（Blowdown）？一般如何控制排放？</p><div>酸鹼中和會不斷生成鹽類（如 NaCl、Na₂SO₄），鹽分飽和後會在填充材與噴嘴結晶堵死塔體；一般以電導度計或累計補水量連動自動排放。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>AEX 採 NaOH 鹼洗（pH 8–10）、BEX 採 H₂SO₄ 酸洗（pH 3–5），空塔氣速 1.5–2.5 m/s 且低於液泛 60–75%。</li>
<li>HF 系統 FRP 內襯禁用一般玻璃纖維面氈，須改採有機合成纖維表面紗或全 PP 材質。</li>
<li>循環水須設電導度自動 Blowdown 防結晶堵塞，並將排氣風機設於洗滌塔下游維持負壓。</li>
<li>VEX 沸石轉輪前須設 F8/F9 過濾與降溫（&lt; 40 °C），濃縮段嚴守 ≤ 25% LEL 並設稀釋與高溫旁通。</li>
<li>RTO 陶瓷蓄熱體熱回收達 90–95% 以上，高濃下可達自持燃燒，入口須設阻火器。</li>
</ol>
</section>
<p class="src">出處：USEPA Wet Scrubbers、Cost Manual（Gas Absorbers）；ACGIH《Industrial Ventilation》；NFPA 86。氣速、L/G 與 pH 為經驗值，依型錄。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>算清液泛和滿水重</b>核對空塔氣速低於液泛點、泵浦 NPSHa、終期壓損回饋，並附地震時滿水重量的錨栓計算。</div>
  <div><b>先對好用水和廢水</b>送審要寫清楚每天補多少水、排多少廢水，給廠務的純水和廢水系統核對。</div>
  <div><b>電極和採樣孔要好維修</b>pH / ORP 電極放在泵出口的旁通管方便校正；煙囪採樣孔的直管段和平台要符合環保法規。</div>
</div>

<div class="nums">
  <div class="num"><b>&lt; 60–75 %</b><span>空塔氣速佔液泛比</span><small>須保留足夠餘裕防液泛帶水（經驗值）</small></div>
  <div class="num"><b>1 + 1</b><span>循環噴淋泵配置</span><small>須檢核靜揚程與噴嘴壓及 NPSHa（常見規格）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">送審要有質傳、水力和熱平衡計算書、耐蝕材質證明、加藥 P&amp;ID、LEL 連鎖，以及滿水重的基礎計算。</p>
<ul class="chk">
<li>洗滌塔 / 轉輪＋RTO 設備規格書與性能保證書（載明設計風量、進口濃度、保證去除率及壓降）</li>
<li>質傳與水力計算書（洗滌塔空塔氣速、液泛百分比、L/G、填充材比表面積、循環泵揚程與 NPSHa 檢核）</li>
<li>RTO 熱平衡與濃縮計算書（轉輪濃縮倍數、脫附風量、輔助燃料耗量、熱回收效率、LEL 安全餘裕檢核）</li>
<li>耐化學腐蝕與耐溫材質證明（塔體、填充材、噴嘴、除霧器、轉輪沸石種類、RTO 蓄熱陶瓷）</li>
<li>加藥系統 P&amp;ID 與設備清單（藥槽容量、雙層防溢堤/防漏槽、定量泵、pH/ORP/電導度儀表）</li>
<li>安全與防爆文件：LEL 偵測器反應時間、阻火器認證、緊急排放/旁通邏輯<small>電氣防爆與燃燒安全請相關專業另行審查</small></li>
<li>設備外型圖、重量（空重/操作滿水重）、基礎錨栓計算及吊裝/維修空間圖（含填充材與沸石抽換空間）</li>
</ul>
</section>

<section><h3>洗滌塔與水力計算核對</h3>
<p class="gist">逐項核對：空塔氣速離液泛有多少餘裕、泵浦 NPSHa、終期壓損回饋、用水和廢水量，以及 HF 沒用玻璃纖維內襯。</p>
${HV.fig.flow([
  {t:'氣速與液泛', sub:'1.5–2.5 m/s · <75%'},
  {t:'水力 NPSHa', sub:'1+1 泵揚程與噴壓'},
  {t:'壓損回饋', sub:'終期壓損送排氣算'},
  {t:'水耗與廢液', sub:'補水與 Blowdown 量'},
  {t:'HF 內襯材', sub:'合成纖維無玻纖', hold:true}
],{label:'洗滌塔與水力計算五步審查流程'})}
<ul class="chk">
<li>設計風量下的空塔氣速是否處於合理範圍（一般 1.5–2.5 m/s），且距離液泛速度（Flooding）有足夠餘裕</li>
<li>循環水泵（1+1）揚程是否涵蓋靜揚程、噴嘴工作壓力（Spray Pressure）與管路損失，並檢核 <a href="#pump">NPSHa</a></li>
<li>填充層與除霧器總壓損（含終期積垢裕度）已回饋至前端排氣風機計算書</li>
<li>明確標示藥劑消耗量估算、每日最大補給水量與 Blowdown 廢水排放量（以利廠務純水/廢水系統容量核對）</li>
<li>HF 系統之 FRP 內襯面氈材質是否明確標註不含玻璃纖維</li>
</ul>
</section>

<section><h3>圖面與公用系統界面檢查</h3>
<p class="gist">檢查：視窗、人孔和檢修平台；pH 電極的旁通校正位置；防溢堤和洗眼器；燃氣、氮氣接點；煙囪採樣孔。</p>
<ul class="chk">
<li>各塔體設置完整視窗（Sight Glass）、人孔檢修門（Manhole）與填充材卸料口，且人孔旁留有安全檢修平台與護欄</li>
<li>pH / ORP 感測電極安裝於循環泵出口旁通管或易於抽出校正清洗的位置，避免直接埋入塔底無法維護</li>
<li>加藥槽與計量泵下方設置獨立防溢堤（Dike / Containment），酸鹼藥槽分區隔離並標示緊急沖淋洗眼器位置</li>
<li>RTO 燃燒器天然氣管線、儀表空氣（壓縮空氣）與氮氣（如有）接點壓力/流量需求清楚標示</li>
<li>煙囪採樣孔與採樣平台符合環保法規檢測要求（直管段位置、電源插座、安全爬梯）</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">缺滿水操作重量、HF 內襯沒寫合成纖維、缺排鹽廢水量、缺 LEL 連鎖或採樣直管段不足，都退件。</p>
${HV.fig.compare(
  {ok:false, title:'送審高頻退件缺漏', lines:['只列設備空重，缺滿水重與地震錨栓','未承諾 HF 塔採用合成纖維面氈','缺 Blowdown 電導度與每日廢水量','煙囪採樣孔前後直管段不足法規']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求補滿水運轉重與地震錨栓計算','要求書面承諾 HF 內襯無玻璃纖維','要求補每日廢水量供廠務界面核對','要求依環保規範修正採樣孔與平台']},
  {label:'洗滌塔與 RTO 送審常見缺漏對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查洗滌塔基礎與錨栓計算時，僅依「設備空重」核對結構承重。</div>
  <div><b>後果</b>洗滌塔運轉時槽內充滿循環水，滿水重遠大於空重，地震力下錨栓恐剪斷傾倒。</div>
  <div><b>正確</b>必須要求提供「滿水操作重量」及地震力作用下之基礎錨栓結構計算書。</div>
</div>
<details class="more"><summary>展開：五大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>未提供滿水操作重量</td><td>請貴公司補充洗滌塔滿水運轉重量及地震力作用下之基礎錨栓結構計算書。</td></tr>
<tr><td>未說明 HF 系統內襯材質</td><td>本案 AEX 含氟化氫氣體，請確認 FRP 塔體內襯採用合成纖維面氈而非一般玻璃纖維，並附耐腐蝕承諾書。</td></tr>
<tr><td>缺水耗與廢液排放估算</td><td>未見洗滌塔濃縮排放（Blowdown）設計電導度基準與每日廢水量估算，請補充以利廢水系統界面確認。</td></tr>
<tr><td>RTO 缺 LEL 連鎖說明</td><td>請補充轉輪濃縮出口至 RTO 入口段之 LEL 偵測器配置、反應時間及超標時之稀釋/旁通連鎖邏輯；防爆電氣請相關專業另行審查。</td></tr>
<tr><td>煙囪採樣平台位置不符法規</td><td>圖面顯示排放煙囪採樣孔前後直管段不足，請依環保排放檢測規範修正採樣孔位置並增設檢測平台。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼圖面審查時必須確認 pH / ORP 感測電極是裝在「循環泵出口旁通管」，而不是直接埋在塔底？</p><div>pH/ORP 電極容易結垢鈍化，必須定期抽出清洗與標準液校正；裝在含隔離閥的旁通管才能在不停塔的情況下輕鬆抽出維護。</div></div>
<div class="recall"><p>審查 RTO 送審文件時，除了熱平衡計算，哪兩項安全與環保界面文件最常缺漏？</p><div>濃縮出口至 RTO 入口之 LEL 偵測器反應時間與超標稀釋/旁通連鎖邏輯（防爆電氣另審），以及符合法規直管段與平台的煙囪採樣設施圖。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>核對洗滌塔空塔氣速（1.5–2.5 m/s）與液泛餘裕，並確認終期壓損已回饋排氣風機計算書。</li>
<li>核對 1+1 循環泵揚程與 NPSHa，並要求標示每日補水量與 Blowdown 廢水量供廠務對接。</li>
<li>HF 系統須明確承諾 FRP 內襯採合成纖維面氈，且基礎錨栓計算須採「滿水操作重」。</li>
<li>pH/ORP 電極須設於易抽校的旁通管，酸鹼加藥槽設獨立防溢堤與緊急沖淋洗眼器。</li>
<li>RTO 須附 LEL 連鎖邏輯（防爆燃氣標註另審），煙囪採樣孔前後直管段與平台須合環保法規。</li>
</ol>
</section>
<p class="src">出處：USEPA Cost Manual；固定污染源採樣設施規範；業主方送審實務。安全餘裕依各案法規為準。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>吊裝不能壓扁塔體</b>FRP / PP 塔體要用展開梁、軟吊帶和原廠吊耳吊裝，不能用鋼索直接勒住塔身。</div>
  <div><b>管路沖乾淨才裝噴嘴</b>循環管路徹底沖洗後才裝噴嘴；封人孔前要停檢拍照，確認除霧器沒有縫隙。</div>
  <div><b>滿水靜置 24 小時</b>水槽注水到溢流位靜置 24 小時試漏；RTO 蓄熱磚要排緊密，轉輪的密封條要貼合。</div>
</div>

<div class="nums">
  <div class="num"><b>24 小時</b><span>儲水槽滿水試漏時間</span><small>注水至溢流位檢查無滲漏（經驗值）</small></div>
  <div class="num"><b>0 縫隙</b><span>除霧器與蓄熱磚要求</span><small>防止液滴旁通或熱氣流短路（依型錄）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">施工順序：基礎錨栓驗收、用展開梁吊裝、組裝填料、噴嘴和除霧器、配管試水，最後疊裝 RTO 蓄熱磚。</p>
${HV.fig.flow([
  {t:'基礎驗收', sub:'核對水平與錨栓'},
  {t:'塔體吊裝', sub:'展開梁＋軟質吊帶'},
  {t:'內部構件', sub:'填料噴嘴除霧器', hold:true},
  {t:'循環加藥', sub:'對心防溢堤電極'},
  {t:'試水疊磚', sub:'24 h 試漏與蓄熱磚'}
],{label:'洗滌塔與 RTO 五步施工安裝流程'})}
<details class="more"><summary>展開：六步驟施工安裝詳細順序</summary>
<ol class="flow">
<li><b>基礎驗收</b>確認鋼筋混凝土基礎尺寸、水平度及預埋錨栓位置（考量滿水重量與抗風/耐震）</li>
<li><b>塔體與轉輪/RTO 吊裝</b>使用展開梁與軟質吊帶吊裝 FRP/PP 塔體或大型轉輪箱體，防止殼體受壓變形</li>
<li><b>內部構件安裝</b>安裝填充材支撐格柵、裝填填充材、安裝噴嘴組與除霧器</li>
<li><b>循環管路與加藥系統配管</b>安裝循環水泵、耐蝕管路（PVC/CPVC/PVDF/SUS）、計量泵與 pH/ORP/液位計</li>
<li><b>煙囪與風管連接</b>連接進出口風管、耐蝕軟接頭、排放煙囪與採樣平台</li>
<li><b>水壓試漏與 RTO 蓄熱材裝填</b>塔槽儲水槽滿水試漏（Hydrotest）及 RTO 蓄熱陶瓷磚依序疊裝</li>
</ol>
</details>
</section>

<section><h3>塔體吊裝、填充材與噴嘴安裝</h3>
<p class="gist">裝填料時要鋪木板，不能直接踩；噴嘴裝之前先把管渣沖乾淨；封人孔前一定要停檢拍照確認。</p>
<div class="call hold"><b>封閉人孔前檢查點（Hold Point）</b>確認填充層平整高度、噴淋管水平與噴嘴全數裝妥無堵、除霧器（Demister）緊密無旁通縫隙，拍照記錄後方可鎖閉人孔。</div>
<details class="more"><summary>展開：塔體吊裝、填料裝填、噴嘴與加藥儀表安裝明細</summary>
<ul>
<li>FRP 或 PP 塔體吊裝嚴禁直接以鋼索勒緊塔身，須使用原廠指定吊耳（Lifting Lug）與撐桿。</li>
<li>裝填填充材（如 球形多孔填料、鮑爾環、拉西環）時，應先在塔底鋪設緩衝物或加水減震（針對易碎材質），禁止人員直接踩踏填充材上層，應鋪設木板均勻分布重量。</li>
<li>噴嘴（Spray Nozzle）安裝前須徹底沖洗循環管路，防止焊渣或塑膠屑卡死噴嘴；並確認噴嘴方向、角度與覆蓋重疊率符合原廠設計。</li>
</ul>
<h4>循環管路、加藥與儀表安裝</h4>
<ul>
<li>循環水泵與馬達須完成對心校正（Alignment），吸入管路設過濾器與防氣蝕止回設計。</li>
<li>加藥管路（濃酸/濃鹼）高風險接頭應加裝防噴濺保護罩（Flange Shield），且藥槽防溢堤內須做耐酸鹼塗裝（如 Epoxy/FRP）。</li>
<li>pH/ORP 電極探頭不可乾燥曝露過久（電極玻璃球泡須保持濕潤），安裝時應確認電極浸泡在流動循環液中且無氣泡滯留。</li>
</ul>
</details>
</section>

<section><h3>試水與 RTO 蓄熱材安裝</h3>
<p class="gist">確認滿水 24 小時沒有滲漏、噴淋水幕均勻沒有死角、蓄熱陶瓷磚沒有破損，以及轉輪密封條貼合。</p>
<ul class="chk">
<li>洗滌塔儲水槽注水至溢流位靜置 24 小時（或依規範時間），檢查塔底焊道、法蘭、液位視窗與人孔墊片無任何滲漏</li>
<li>測試噴淋覆蓋均勻性：開泵測試時從人孔或視窗（安全條件下）觀察填充層上方水幕應均勻覆蓋全截面積，無明顯乾燥死角（Channeling）</li>
<li>RTO 陶瓷蓄熱磚（Honeycomb / Saddle）裝填時須確認支撐格柵平整、磚體無破損並依層疊方向緊密排放，避免熱氣流短路（Bypass）</li>
<li>沸石轉輪安裝須確認轉輪本體水平度與周邊密封條（Seal）貼合緊密，防止未處理廢氣繞過轉輪直接漏入乾淨端</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的缺失：除霧器邊緣留縫造成帶水、沒沖管就裝噴嘴而堵住、蓄熱磚破損、轉輪密封不良、加藥管沒裝止回閥。</p>
${HV.fig.compare(
  {ok:false, title:'常見施工錯誤做法', lines:['除霧器邊緣未塞實留有旁通縫隙','循環管路未沖洗就直接裝上噴嘴','RTO 破損蓄熱磚未剔除直接疊裝','加藥管路未設止回閥與防噴濺罩']},
  {ok:true, title:'正確施工控管做法', lines:['封人孔前 Hold Point 確認除霧器密合','徹底沖淨焊渣塑膠屑後再裝噴嘴頭','逐塊檢查蓄熱磚無破損並緊密排放','加藥裝止回閥、法蘭防護罩與防溢堤']},
  {label:'洗滌塔與 RTO 現場施工缺失對照'}
)}
<div class="trap">
  <div><b>錯誤</b>循環管路配管完成後未經沖洗就直接裝上噴嘴，或除霧器邊緣未塞實就封閉人孔。</div>
  <div><b>後果</b>塑膠屑焊渣堵死噴嘴造成偏流；氣流從除霧器縫隙旁通導致煙囪噴出酸鹼霧雨。</div>
  <div><b>正確</b>裝噴嘴前徹底沖管，並於封閉人孔前執行 Hold Point 檢查除霧器密合且拍照存證。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>除霧器邊緣未塞實留有縫隙</td><td>氣流從縫隙高速旁通，大量酸鹼液滴被帶出煙囪</td></tr>
<tr><td>循環管路未沖洗即裝上噴嘴</td><td>管內塑膠屑與雜物堵死噴嘴，造成嚴重偏流與去除率大降</td></tr>
<tr><td>RTO 蓄熱磚破損未剔除或排列有縫</td><td>熱回收效率大幅下降、排氣溫度偏高與燃料費暴增</td></tr>
<tr><td>轉輪密封條壓迫過緊或過鬆</td><td>過緊磨損卡死馬達過載；過鬆則未處理氣體滲漏導致排放超標</td></tr>
<tr><td>加藥管路接反或未設止回閥</td><td>酸鹼藥劑誤混槽中劇烈放熱噴濺，或停泵時水倒灌入藥桶</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼洗滌塔在封閉人孔前，一定要設 Hold Point 確認除霧器（Demister）與填充層高度？</p><div>塔體封閉且進入試車後極難目視內部，若除霧器邊緣留有旁通縫隙，高速氣流會直接帶出酸鹼液滴腐蝕下游風機並造成煙囪酸雨。</div></div>
<div class="recall"><p>濃酸鹼加藥管路安裝時，哪兩項細節直接關係到人員安全與藥槽防事故？</p><div>高風險法蘭接頭須加裝防噴濺保護罩（Flange Shield），且加藥管出口須設止回閥並嚴格核對酸鹼管路不可接反，防停泵倒灌或混槽劇烈放熱。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>FRP/PP 塔體吊裝須用展開梁、軟吊帶與原廠吊耳；填料裝填須緩衝並鋪木板不可直接踩踏。</li>
<li>裝噴嘴前須徹底沖洗管路，封閉人孔前必做 Hold Point 拍照確認除霧器無旁通縫隙。</li>
<li>儲水槽滿水至溢流位靜置 24 小時試漏，並開泵目視檢查水幕覆蓋均勻無死角。</li>
<li>RTO 蓄熱磚須剔除破損件並緊密疊裝防熱氣流短路；轉輪密封條須貼合均勻不過緊或漏風。</li>
<li>pH/ORP 電極須保持濕潤無氣泡，濃酸鹼法蘭設防噴濺罩、防溢堤耐蝕塗裝且加藥設止回閥。</li>
</ol>
</section>
<p class="src">出處：FRP/塑膠設備安裝規範；洗滌塔與 RTO 原廠 IOM；SMACNA 相關規範。試水時間依案場規範。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>先記乾淨時的壓降</b>單機試車先開泵確認水幕均勻，再開風機記錄乾淨狀態的壓降，當作日後判斷堵塞的基準。</div>
  <div><b>RTO 要照曲線烘爐</b>新的耐火棉和蓄熱磚要照原廠升溫曲線慢慢烘乾，到 750–850 °C 以上才通廢氣。</div>
  <div><b>用標準氣體測 LEL 連鎖</b>L4 用標準氣體模擬 25% LEL，確認稀釋和旁通會動作；L5 在煙囪進出口同步採樣。</div>
</div>

<div class="nums">
  <div class="num"><b>±0.5 pH</b><span>pH 自動控制穩定精度</span><small>投入模擬藥劑測試 PID 穩定度（經驗值）</small></div>
  <div class="num"><b>25 % LEL</b><span>安全連鎖模擬測試點</span><small>以標準氣體驗證稀釋與旁通（NFPA 86）</small></div>
</div>

<section><h3>測試階段總覽（L1–L5）</h3>
<p class="gist">從 L1 的硬度和氣密、L2 材質核對、L3 噴淋校正和烘爐、L4 連鎖，到 L5 煙囪採樣驗證。</p>
${HV.fig.timeline([
  {t:'L1', d:'巴氏硬度氣密'},
  {t:'L2', d:'填料噴嘴核對'},
  {t:'L3', d:'噴淋校正烘爐'},
  {t:'L4', d:'PID與LEL連鎖'},
  {t:'L5', d:'煙囪採樣驗證'}
],{label:'洗滌塔與 RTO Commissioning L1–L5 階段軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>塔體耐壓/滲漏測試、FRP 巴氏硬度測試、轉輪氣密與 RTO 閥門動作測試</td><td>設備廠，業主 / CxA 審查報告</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>核對設備材質、填充材種類數量、噴嘴規格、沸石轉輪密封件完整性</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>循環水泵/加藥泵/轉輪驅動馬達點動與電流、噴淋水幕測試、pH/ORP 電極校正、RTO 烘爐升溫</td><td>原廠技師 + 承包商，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>pH 自動加藥 PID 穩定測試、電導度自動排放、RTO 蓄熱換向閥動作、LEL 模擬警報連鎖</td><td>控制廠商 + 原廠，CxA 主持</td></tr>
<tr><td><b>L5 整合性能測試</b></td><td>搭配排氣系統滿載風量測試、煙囪排放濃度採樣驗證（依環保檢測方法）</td><td>第三方檢測機構 + 全系統，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">確認：試漏、清洗和注水完成；泵轉向和軸封水正常；儀表用標準氣體和緩衝液校正；藥劑、沖淋洗眼器可用。</p>
<ul class="chk">
<li>洗滌塔滿水試漏合格，循環水槽已完成清洗並注入乾淨清水</li>
<li>循環泵、加藥泵轉向與機械軸封冷卻水（如有）確認完成</li>
<li>pH、ORP、電導度計及 LEL 偵測器已完成兩點/標準氣體校正並附校正報告</li>
<li>化學藥槽已備妥規定濃度藥劑，且現場緊急沖淋洗眼器水壓正常可用</li>
<li>RTO 天然氣管線已完成吹掃與氣密測試，安全遮斷閥測試正常（燃氣及電氣安全請相關專業另行審查）</li>
</ul>
</section>

<section><h3>濕式洗滌塔與 RTO 單機試車步驟</h3>
<p class="gist">先單獨開泵確認噴淋，再開風機記錄基準壓降、測 pH 連鎖；RTO 要經過緩慢烘爐到溫度後才導入 VOC。</p>
${HV.fig.flow([
  {t:'水力噴淋', sub:'單開泵驗除霧無穿透'},
  {t:'基準壓降', sub:'記乾淨填充層 ΔP'},
  {t:'化學連鎖', sub:'pH PID 與低液位'},
  {t:'RTO 烘爐', sub:'緩慢 Dry-out 防龜裂', hold:true},
  {t:'導入 VOC', sub:'750–850 °C+ 穩態切換'}
],{label:'洗滌塔與 RTO 單機試車五步流程'})}
<div class="trap">
  <div><b>錯誤</b>新安裝的 RTO 未依原廠升溫曲線緩慢烘爐（Dry-out），就直接快速升溫或導入 VOC。</div>
  <div><b>後果</b>耐火棉與陶瓷蓄熱體內殘留水氣急劇汽化，造成耐火材龜裂崩解。</div>
  <div><b>正確</b>嚴格依原廠烘爐曲線緩慢升溫除濕，待達 750–850 °C+ 且換向閥平穩才導入 VOC。</div>
</div>
<details class="more"><summary>展開：單機試車五步驟詳細說明</summary>
<ol class="flow">
<li><b>水力與噴淋測試</b>先單開循環泵不開排氣風機，確認循環流量、噴嘴壓力符合設計，檢查除霧器上方無噴水穿透</li>
<li><b>通風壓降基準紀錄</b>開啟排氣風機逐步達到設計風量，記錄乾淨狀態下之填充層壓降 ΔP 與除霧器壓降作為日後基準</li>
<li><b>化學控制測試</b>投入少量酸/鹼模擬藥劑，測試 pH 控制器自動啟停加藥泵及低液位連鎖停泵保護</li>
<li><b>RTO 烘爐（Dry-out）</b>新安裝耐火棉與陶瓷蓄熱體須嚴格依原廠升溫曲線緩慢烘爐，排除水氣避免耐火材龜裂</li>
<li><b>RTO 切換與模擬</b>待爐膛達設定工作溫度（常見 750–850 °C 以上 <span class="tag">經驗值</span>）且蓄熱換向閥動作平穩後，才可導入 VOC 廢氣</li>
</ol>
</details>
</section>

<section><h3>系統功能與安全連鎖測試（L4 / L5）</h3>
<p class="gist">實測一用一備泵的故障切換、25% LEL 標準氣體連鎖、RTO 超溫和熄火遮斷，以及煙囪進出口採樣。</p>
<ul class="chk">
<li><b>循環泵 1+1 故障切換</b>：切斷運轉泵電源或模擬低流量訊號，驗證備援泵自動啟動及低低液位保護不誤動作</li>
<li><b>LEL 超標安全連鎖</b>：以標準氣體模擬 25% LEL 警報，驗證轉輪脫附降溫、稀釋風門開啟與 RTO 緊急旁通閥確實切換</li>
<li><b>RTO 超溫與熄火保護</b>：模擬爐膛超溫與燃燒器熄火，確認天然氣雙電磁安全閥立即遮斷並啟動吹掃程序</li>
<li><b>排放性能驗證</b>：於設計工況下委託合格檢測機構進行煙囪進口與出口同步採樣（酸鹼氣體或 NMHC/THC），確認去除率與排放濃度符合法規及合約保證值</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<p class="gist">去除率和排放值取法規和合約中比較嚴的；出口不能有看得到的水滴；pH 穩在 ±0.5，並交付完整的試車文件。</p>
<details class="more"><summary>展開：排放、除霧、pH 精度與交付文件驗收明細</summary>
<dl class="spec">
<dt>污染物去除率 / 排放值</dt><dd>達環保法規排放標準及設備合約性能保證值（二者取嚴格者）</dd>
<dt>除霧器帶水</dt><dd>設計風量下出口風管觀測窗及煙囪無可見水滴噴出</dd>
<dt>pH / 溫度控制精度</dt><dd>pH 控制穩定於設定區間（常見 ±0.5 pH 以內 <span class="tag">經驗值</span>）；RTO 爐膛溫度穩定維持設定值</dd>
<dt>交付文件</dt><dd>水壓試漏紀錄、乾淨基準壓降紀錄、儀表校正報告、RTO 烘爐曲線紀錄、第三方排放檢測報告</dd>
</dl>
</details>
</section>

<div class="recall"><p>為什麼單機試車時，必須在填充材還是乾淨狀態下就記錄一次洗滌塔壓降 ΔP？</p><div>這份乾淨基準壓降是日後維運判斷填充材與除霧器是否結垢、結晶堵塞或發生液泛的最關鍵比對基準。</div></div>
<div class="recall"><p>L4 系統功能測試中，如何實際驗證 RTO 的 LEL 安全連鎖是否可靠？</p><div>不可只用軟體強制點位，須以標準氣體實際注入 LEL 偵測器模擬達到 25% LEL，驗證轉輪脫附降溫、稀釋風門開啟與 RTO 緊急旁通閥均確實動作。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>Pre-start 須完成滿水試漏、pH/ORP 兩點校正、LEL 標準氣體校正與天然氣吹掃（燃氣另審）。</li>
<li>先單開循環泵驗噴淋與除霧不穿透，再開排氣風機記錄「乾淨基準壓降 ΔP」。</li>
<li>新裝 RTO 必依原廠升溫曲線緩慢烘爐（Dry-out），達 750–850 °C+ 且換向穩態才進 VOC。</li>
<li>L4 必測 1+1 泵切換、25% LEL 標準氣體連鎖及超溫熄火雙電磁安全閥遮斷與吹掃。</li>
<li>L5 須由合格機構進行煙囪進出口同步採樣，且除霧器無可見水滴、pH 穩於 ±0.5 pH 內。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0；固定污染源採樣檢測方法；NFPA 86；原廠試車程序。精度依手冊規範。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>盯緊壓降和電導度</b>填料層壓降高於乾淨基準代表結垢；電導度飆高代表排鹽閥異常，快要結晶了。</div>
  <div><b>酸洗不能亂混藥劑</b>不能把濃酸直接倒進還有次氯酸鈉或硫化物的水槽，會產生劇毒的氯氣或硫化氫。</div>
  <div><b>先預熱再切備援</b>N+1 切換前先開備援泵、把 RTO 預熱到工作溫度再切風門；停機時要把鹽水排空，避免結成硬塊。</div>
</div>

<div class="nums">
  <div class="num"><b>每週 / 每月</b><span>電極校正與濾網清洗</span><small>pH/ORP 電極易受污垢漂移（經驗值）</small></div>
  <div class="num"><b>半年 / 每年</b><span>塔體 CIP 酸洗與燒除</span><small>清理鹽泥與 RTO 陶瓷高溫燒除（經驗值）</small></div>
</div>

<section><h3>日常運轉監控與趨勢指標</h3>
<p class="gist">跟乾淨時的壓降比較，監看 pH、ORP、電導度，追蹤 RTO 爐溫和蓄熱層壓降，就能提早看出結垢和毒化。</p>
<div class="call memo"><b>維運監控口訣</b>「壓降升查結垢與液泛、電導升查排鹽閥、pH 飄移先洗校電極、RTO 耗氣查蓄熱與換向閥」。</div>
<details class="more"><summary>展開：填充層 ΔP、水質儀表與 RTO 爐溫趨勢監控明細</summary>
<ul>
<li><b>填充層壓降（ΔP）趨勢</b>：相較試車時的乾淨基準值，若壓降持續上升，代表填充材結垢、生物膜滋生或結晶堵塞，應安排清洗（CIP）或更換填充材。</li>
<li><b>pH、ORP 與電導度</b>：pH 失準會直接導致酸鹼穿透排放超標；電導度持續飆高代表自動排放閥異常，鹽類即將析出結晶。</li>
<li><b>RTO 爐膛溫度與蓄熱壓降</b>：若進氣濃度不高但爐溫異常飆升，可能是高沸點聚合物在蓄熱體內燃燒或 VOC 濃度突波；蓄熱壓降上升則需進行高溫燒除（Bake-out）清洗陶瓷磚。</li>
</ul>
</details>
</section>

<section><h3>定期保養週期表</h3>
<p class="gist">每天記錄水質和爐溫，每週到每月清濾網、校正電極，每季查除霧器和 LEL，每半年到一年做酸洗和燒除。</p>
${HV.fig.layers([
  {t:'每日', sub:'壓降、pH 電導與爐溫'},
  {t:'每週 / 每月', sub:'清濾網與校 pH/ORP'},
  {t:'每季', sub:'除霧器、轉輪密封與 LEL'},
  {t:'半年 / 每年', sub:'CIP 酸洗與 RTO 燒除', color:'var(--warn)'}
],{label:'洗滌塔與 RTO 分層保養週期'})}
<details class="more"><summary>展開：定期保養週期表與高負荷調整說明</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>記錄洗滌塔壓降、循環水流量/壓力、pH/ORP/電導度、藥槽液位、RTO 爐溫與進出口溫差</td></tr>
<tr><td>每週 / 每月</td><td>清潔循環泵進口過濾網、校正 pH/ORP 電極（電極易受污垢漂移）、檢查噴嘴壓力異常波動</td></tr>
<tr><td>每季</td><td>檢查除霧器與填充材潔淨度、檢查沸石轉輪密封條磨耗與驅動皮帶張力、測試 LEL 偵測器零點與跨距</td></tr>
<tr><td>半年 / 每年</td><td>洗滌塔停機酸洗除垢（CIP）或更換老化填充材、清理槽底沉積鹽泥、RTO 蓄熱磚高溫燒除或清潔、切換閥密封件檢查</td></tr>
</tbody></table></div>
<p>以上為一般經驗週期 <span class="tag">經驗值</span>，高負荷或易結晶製程應縮短電極校正與清垢週期。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">依五種異常快速找原因：壓降突然升高、煙囪帶水、pH 失控、轉輪效率下降、RTO 燃料用量大增。</p>
${HV.fig.tree({
  q:'洗滌塔壓降飆升或煙囪出口帶水？',
  yes:{q:'電導度或循環水量過高？', yes:{t:'查自動排鹽閥與 L/G 比',sub:'開視窗確認有無液泛或結晶結垢'}, no:{t:'查除霧器堵塞移位或超風量',sub:'停機檢視除霧器密封與旁通'}},
  no:{q:'pH 失控還是轉輪 / RTO 異常？', yes:{t:'pH 查電極鈍化、氣鎖與藥桶',sub:'標準緩衝液比對電極並查底閥'}, no:{t:'轉輪查脫附溫與密封；RTO 查換向閥',sub:'比對蓄熱進出溫差是否下降'}}
},{label:'洗滌塔與 RTO 故障排查決策樹'})}
<details class="more"><summary>展開：五大故障現象、可能原因與先檢查項目表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>洗滌塔壓降飆升</b></td><td>填充材或除霧器結晶結垢、循環水量過大引發液泛</td><td>電導度是否過高未排放、循環流量與 L/G、開視窗確認有無液泛</td></tr>
<tr><td><b>出口風管或煙囪帶水（霧雨）</b></td><td>空塔氣速過高、除霧器堵塞造成局部高速穿流、除霧器移位破損</td><td>總排氣風量是否超設計、除霧器壓降、停機檢視除霧器密封</td></tr>
<tr><td><b>pH 無法維持設定值</b></td><td>計量泵氣鎖（Air-lock）或阻塞、藥槽空槽、pH 電極污染鈍化、進氣濃度突增</td><td>用標準緩衝液比對電極、檢查加藥泵脈衝與底閥、確認藥桶液位</td></tr>
<tr><td><b>轉輪 VOC 去除率下降</b></td><td>脫附溫度不足、轉輪密封條漏風、沸石受高沸點矽氧烷/樹脂毒化</td><td>脫附加熱器出口溫度、轉輪壓差與密封條、必要時送檢再生處理</td></tr>
<tr><td><b>RTO 輔助燃料消耗大增</b></td><td>蓄熱陶瓷磚堵塞偏流、換向閥內漏、進氣濃縮濃度過低</td><td>比較進出口溫差（判斷熱回收率是否下降）、檢查換向閥氣缸與密封面</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>藥劑安全、酸洗（CIP）與停機維護</h3>
<p class="gist">酸洗前一定先排空舊液、用清水置換，避免產生氯氣；切備援前先預熱；長期停機要排空鹽水並保護電極。</p>
<div class="call warn"><b>酸洗（CIP）與加藥更換安全</b>嚴禁將濃酸直接倒入含大量殘餘次氯酸鈉（NaOCl）或硫化物的洗滌槽中，以免產生劇毒氯氣（Cl₂）或硫化氫（H₂S）。藥劑混合與酸洗前必須先將舊液徹底排空並以清水置換。</div>
<div class="trap">
  <div><b>錯誤</b>進行洗滌塔酸洗（CIP）時，直接將濃酸倒入未排空且含殘餘 NaOCl 的水槽中。</div>
  <div><b>後果</b>瞬間劇烈反應產生大量劇毒氯氣（Cl₂）逸散，危及人員生命安全。</div>
  <div><b>正確</b>酸洗前徹底排空舊液並以清水置換，人員穿戴耐酸鹼防護具且旁有可用洗眼器。</div>
</div>
<details class="more"><summary>展開：CIP 防護、廢液清運、備援切換與長期停機程序</summary>
<ul>
<li>執行電極校正與噴嘴疏通時，作業人員須穿戴耐酸鹼手套、護目鏡與防護衣，並確認旁邊沖淋洗眼器功能正常。</li>
<li>洗滌塔定期排放與槽底清淤之廢液及污泥，須依廠區環保規定接入對應之酸鹼廢水系統或委外合法清運處理。</li>
</ul>
<h4>備援切換與停機維護程序</h4>
<ul>
<li>採 N+1 備援洗滌塔或備援 RTO 架構時，切入備援塔前應提前開啟循環水泵與預熱 RTO 爐膛至工作溫度，確認無誤後再透過氣密隔離風門平順切換風路。</li>
<li>長期停機時，洗滌塔應排空含鹽循環水並以清水沖洗填充材，避免乾燥後鹽類在填充材表面硬結；pH/ORP 電極應拆下浸泡於專屬保護液中保存。</li>
</ul>
</details>
</section>

<div class="recall"><p>為什麼洗滌塔進行酸洗除垢（CIP）前，絕對不能直接把濃酸倒進原本的循環槽水裡？</p><div>槽內可能含有殘餘次氯酸鈉（NaOCl）或硫化物，直接加濃酸會瞬間產生劇毒氯氣（Cl₂）或硫化氫（H₂S）；必須先排空舊液並以清水置換後才能酸洗。</div></div>
<div class="recall"><p>洗滌塔長期停機時，循環水槽、填充材與 pH/ORP 電極分別該如何處置？</p><div>應排空含鹽循環水並以清水沖洗填充材防止鹽類乾燥硬結；pH/ORP 電極則須拆下浸泡於專屬保護液中保存避免乾涸失效。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>ΔP 高於乾淨基準代表結垢或液泛，電導度飆高代表排鹽閥異常；RTO 燃料大增查蓄熱與換向閥。</li>
<li>每週月清潔泵進口濾網並以標準液校正 pH/ORP 電極；每季檢查除霧器、轉輪密封與 LEL。</li>
<li>酸洗 CIP 前必先排空舊液並以清水置換，嚴禁濃酸直接倒入含 NaOCl 或硫化物水槽。</li>
<li>切換 N+1 備援前須提前開啟循環泵與預熱 RTO 至工作溫度，再平順切換隔離風門。</li>
<li>長期停機須排空含鹽水並清水沖洗填充材防硬結，pH/ORP 電極拆下浸泡保護液保存。</li>
</ol>
</section>
<p class="src">出處：USEPA Wet Scrubbers；ASHRAE Handbook（O&M）；原廠操作手冊通則。週期與精度為經驗值。</p>`
});
