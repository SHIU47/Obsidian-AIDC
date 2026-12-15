/* FFU 與 HEPA / ULPA：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('ffu',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>等級先決定覆蓋率和風速</b>先依 ISO 14644-1 等級和氣流型態，定出覆蓋率、面風速（或 ACH），再反推需要幾台 FFU、耗多少電。</div>
  <div><b>靜壓要算到濾網變髒</b>總靜壓要包含濾網約 2 倍的終壓損，再加上回風道、DCC、AMC 的壓損。只算新網，後期風量一定掉。</div>
  <div><b>FFU 的電全部變成熱</b>FFU 吃進去的電幾乎 100% 變成顯熱，必須算進 <a href="#dcc">DCC 乾盤管</a> 的負荷。</div>
</div>

<div class="nums">
  <div class="num"><b>0.30–0.45 m/s</b><span>ISO 5 斷面平均風速</span><small>單向流覆蓋率 65–95%（經驗值）</small></div>
  <div class="num"><b>80–130 Pa</b><span>新濾網初壓損</span><small>終壓損常抓 2 倍初壓損（經驗值）</small></div>
  <div class="num"><b>50–65 %</b><span>EC 機組總效率 η</span><small>含濾網與風機馬達（依型錄）</small></div>
  <div class="num"><b>≤ 50–55 dBA</b><span>單台 1 m 聲壓級</span><small>群組疊加後須符合規範（依案場）</small></div>
</div>

<section><h3>設計條件：依 ISO 潔淨度決定覆蓋率與風速</h3>
<p class="gist">FFU 設計的起點是潔淨等級：ISO 14644-1 等級和氣流型態決定覆蓋率、面風速或 ACH，再往回推需要幾台、用哪一級濾網。</p>
${HV.fig.bars([
  ['ISO 5（Class 100）', 80, 'var(--hot)'],
  ['ISO 6（Class 1,000）', 38, 'var(--warn)'],
  ['ISO 7（Class 10,000）', 20, 'var(--brand)'],
  ['ISO 8（Class 100,000）', 10, 'var(--ok)']
],{unit:'% 典型覆蓋率中值', label:'各 ISO 潔淨度等級典型 FFU 覆蓋率比較'})}
<details class="more"><summary>展開：ISO 14644-1 潔淨度、氣流型態、風速與濾網對照表</summary>
<p>FFU 設計的核心在於先由製程要求的 <b>ISO 14644-1 潔淨度等級</b>與氣流型態（單向流或非單向流），定出覆蓋率、斷面風速或換氣次數 ACH，再反推台數與壓損。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>ISO 等級（常見對應）</th><th>氣流型態</th><th>典型覆蓋率</th><th>設計指標（風速 / ACH）</th><th>常見濾網等級</th></tr></thead>
<tbody>
<tr><td><b>ISO Class 5</b>（Class 100）</td><td>單向流（層流）</td><td>65–95% <span class="tag">經驗值</span></td><td>斷面平均風速 0.30–0.45 m/s</td><td>H14 / U15</td></tr>
<tr><td><b>ISO Class 6</b>（Class 1,000）</td><td>非單向流（混流）</td><td>25–50% <span class="tag">經驗值</span></td><td>約 60–150 ACH</td><td>H13 / H14</td></tr>
<tr><td><b>ISO Class 7</b>（Class 10,000）</td><td>非單向流（混流）</td><td>15–25% <span class="tag">經驗值</span></td><td>約 30–60 ACH</td><td>H13 / H14</td></tr>
<tr><td><b>ISO Class 8</b>（Class 100,000）</td><td>非單向流（混流）</td><td>5–15% <span class="tag">經驗值</span></td><td>約 15–30 ACH</td><td>H13</td></tr>
</tbody></table></div>
<p>單向流區的氣流方向、設備排熱干擾與高架地板開孔率會直接影響實際工作區均勻度；關鍵黃光或微影區常需搭配局部微環境（Mini-environment）達到 ISO 1–3。</p>
</details>
</section>

<section><h3>潔淨等級、覆蓋率、換氣次數怎麼互推</h3>
<p class="gist">ISO 等級定「允許多少粒子」，覆蓋率 × 面風速定「多少乾淨風」，ACH 只是把風量除以房間體積的結果。</p>
<div class="keys">
  <div><b>ISO 等級公式</b>C<sub>n</sub> = 10<sup>N</sup> × (0.1 / D)<sup>2.08</sup> [個/m³]，D 為粒徑 µm（ISO 14644-1:2015）。等級每升 1 級，允許粒子數 ×10。</div>
  <div><b>覆蓋率</b>FFU 外框總面積 ÷ 天花板面積。決定「天花板有多少比例在出乾淨風」。</div>
  <div><b>換氣次數</b>ACH = 總循環風量 [m³/h] ÷ 房間體積 [m³]。</div>
</div>
<div class="call memo"><b>一條式串起三者</b>ACH ≈ 覆蓋率 × 面風速 × (有效面積/外框面積) × 3600 ÷ 淨高。覆蓋率 30%、0.40 m/s、淨高 3 m → 約 130 ACH。</div>
<details class="more"><summary>展開：ISO 等級表、500 m² ISO 6 完整算例、ISO 5 單向流的差別、恢復時間估算</summary>
<div class="scroll"><table class="stack"><thead><tr><th>ISO 等級</th><th>≥ 0.1 µm</th><th>≥ 0.5 µm</th><th>≥ 5 µm</th><th>舊 FS 209E</th></tr></thead><tbody>
<tr><td>ISO 5</td><td>100,000</td><td>3,520</td><td>—（不列）</td><td>Class 100</td></tr>
<tr><td>ISO 6</td><td>1,000,000</td><td>35,200</td><td>293</td><td>Class 1,000</td></tr>
<tr><td>ISO 7</td><td>—</td><td>352,000</td><td>2,930</td><td>Class 10,000</td></tr>
<tr><td>ISO 8</td><td>—</td><td>3,520,000</td><td>29,300</td><td>Class 100,000</td></tr>
</tbody></table></div>
<p>驗算：ISO 5、0.5 µm → <code>10⁵ × (0.1/0.5)^2.08 = 10⁵ × 0.0352 ≈ 3,520</code> ✓。表中「—」為標準未列或不適用之欄位，請以 ISO 14644-1:2015 原文為準。</p>
<p><b>算例：500 m² ISO 6（非單向流）</b>，淨高 3 m，覆蓋率取 30%（本章設計條件表 ISO 6 為 25–50% <span class="tag">經驗值</span>），採 1200×1200 mm 模組（外框 1.44 m²、有效過濾面積 1.30 m² <span class="tag">依型錄</span>），面風速 0.40 m/s：</p>
<ol>
<li>台數：<code>⌈500 × 0.30 / 1.44⌉ = ⌈104.2⌉ = 105 台</code></li>
<li>單台風量：<code>1.30 × 0.40 × 3,600 = 1,872 CMH</code>（0.52 m³/s）</li>
<li>總循環風量：<code>105 × 1,872 = 196,560 CMH ≈ 54.6 m³/s</code></li>
<li>換氣次數：<code>196,560 ÷ (500 × 3) ≈ 131 ACH</code>（落在 ISO 6 常見 60–150 ACH 內）</li>
<li>房間平均下吹速度：<code>54.6 ÷ 500 ≈ 0.11 m/s</code></li>
<li>FFU 耗電：<code>0.52 × 250 Pa ÷ 0.55 ≈ 236 W/台</code> → 105 台 ≈ 24.8 kW，全部算進 <a href="#dcc/design">DCC 冷量</a>。</li>
</ol>
<p><b>ISO 5 單向流不一樣</b>：覆蓋率接近 80–100%，設計指標是<b>斷面風速</b>（本章 0.30–0.45 m/s <span class="tag">經驗值</span>），ACH 只是算出來的結果，常達 300–600 次/h；不要用 ACH 去規定單向流。</p>
<p><b>恢復時間估算</b>（理想完全混合）：濃度降到 1/100 所需時間 <code>t ≈ ln(100) / ACH = 4.6 / 131 h ≈ 2.1 分鐘</code>。實測依 ISO 14644-3 的 100:1 恢復試驗；實際會比理想值長（混合不完全、死角）。</p>
</details>
<div class="recall"><p>500 m²、淨高 3 m，總循環風量 196,560 CMH，換氣次數多少？</p><div>196,560 ÷ 1,500 ≈ 131 ACH。</div></div>
<div class="recall"><p>ISO 6 與 ISO 5 的 ≥ 0.5 µm 允許濃度差幾倍？</p><div>10 倍（35,200 vs 3,520 個/m³）；ISO 每差一級差 10 倍。</div></div>
</section>

<section><h3>風量、台數、靜壓與功耗計算</h3>
<p class="gist">風量要用扣掉邊框後的有效出風面積來算才正確；靜壓要包含濾網變髒後的壓損和回風路徑，耗電則要算進 DCC 負荷。</p>
<p class="src">靜壓、動壓、全壓與壓損／壓降的定義見 <a href="#piping/design">管路章「風壓與水壓基礎」</a>。</p>
<div class="call memo"><b>靜壓與熱負荷口訣</b>「有效面積算風量、兩倍初壓算終靜壓、百趴電功進乾盤管」，避免風量虛胖或後期缺風。</div>
<details class="more"><summary>展開：單台風量、總靜壓、功耗公式與 1,000 m² 算例</summary>
<p>選型時不能只看濾網初壓損，必須把<b>回風路徑壓損（高架地板、回風豎井、DCC 乾盤管、AMC 化學濾網）</b>與<b>濾網積塵終壓損</b>計入總靜壓餘裕，否則濾網壽命後期風量會掉出規格。</p>
<dl class="spec">
<dt>單台風量</dt><dd><code>Q_unit [CMH] = A_eff [m²] × v_face [m/s] × 3600</code>（1200×1200 模組扣除框架後有效濾材投影面積約 1.25–1.32 m² <span class="tag">依型錄</span>）</dd>
<dt>設計總靜壓</dt><dd>濾網壓損（初壓損約 80–130 Pa，終壓損常抓 2 倍初壓損）＋ 回風夾道及 DCC 系統壓損（常見 30–80 Pa）<span class="tag">經驗值</span></dd>
<dt>輸入電功率</dt><dd><code>P_unit [W] = (Q_unit / 3600) × ΔP_total [Pa] / η_total</code>（EC 機組總效率 η 常見 50–65% <span class="tag">依型錄</span>）</dd>
<dt>熱負荷連動</dt><dd>FFU 總輸入電功率幾乎 100% 轉化為空氣顯熱，必須計入 <a href="#dcc">DCC 乾盤管</a>的顯熱負荷計算（避免重複疊加安全裕度）。</dd>
</dl>
<p><b>算例</b>：1,000 m² ISO 5 潔淨室，覆蓋率 80%，採 1200×1200 mm 模組（1.44 m²），需 <code>⌈1000 × 0.8 / 1.44⌉ = 556 台</code>。若單台有效面積 1.30 m²、面風速 0.45 m/s，單台風量 <code>2,106 CMH</code>（0.585 m³/s）；設計壓損 160 Pa、總效率 58%，單台約 <code>161 W</code>，總功耗約 <code>89.7 kW</code>。</p>
</details>
</section>

<section><h3>靜壓逐項加總、風機工作點、噪音疊加與採樣點數</h3>
<p class="gist">FFU 的靜壓是「濾網＋回風路徑」加起來；濾網會從新到舊變髒，所以要看工作點怎麼在風機曲線上移動，才知道轉速餘裕夠不夠。</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 150" style="width:100%;min-width:500px;height:auto" role="img" aria-label="FFU 靜壓組成：新濾網 150 Pa、髒濾網 250 Pa">
  <text x="10" y="48" font-size="12" font-weight="600" fill="var(--ink)">新濾網</text>
  <text x="10" y="98" font-size="12" font-weight="600" fill="var(--ink)">終期（髒）</text>
  <g transform="translate(90,30)">
    <rect width="${100*1.8}" height="28" fill="var(--brand)"/><rect x="${100*1.8}" width="${30*1.8}" height="28" fill="var(--cold)"/><rect x="${130*1.8}" width="${10*1.8}" height="28" fill="var(--ok)"/><rect x="${140*1.8}" width="${10*1.8}" height="28" fill="var(--mute)"/>
    <text x="${150*1.8+8}" y="19" font-size="12" font-weight="700" fill="var(--ink)">150 Pa</text>
  </g>
  <g transform="translate(90,80)">
    <rect width="${200*1.8}" height="28" fill="var(--brand)"/><rect x="${200*1.8}" width="${30*1.8}" height="28" fill="var(--cold)"/><rect x="${230*1.8}" width="${10*1.8}" height="28" fill="var(--ok)"/><rect x="${240*1.8}" width="${10*1.8}" height="28" fill="var(--mute)"/>
    <text x="${250*1.8+8}" y="19" font-size="12" font-weight="700" fill="var(--ink)">250 Pa</text>
  </g>
  <g font-size="11" fill="var(--ink)"><rect x="90" y="124" width="12" height="12" fill="var(--brand)"/><text x="106" y="134">HEPA / ULPA 濾網 100 → 200</text><rect x="290" y="124" width="12" height="12" fill="var(--cold)"/><text x="306" y="134">DCC 30</text><rect x="370" y="124" width="12" height="12" fill="var(--ok)"/><text x="386" y="134">回風夾道 10</text><rect x="470" y="124" width="12" height="12" fill="var(--mute)"/><text x="486" y="134">高架地板 10</text></g>
</svg></div></div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 290" style="width:100%;min-width:500px;height:auto" role="img" aria-label="FFU 風機曲線與系統曲線：髒濾網在 75% 轉速、新濾網定風量時約 61% 轉速、新濾網定轉速時風量變多">
${(()=>{const X=q=>60+q/0.8*480,Y=h=>240-h/500*200,H0=520,a=157.2;
const fan=n=>{let d='';for(let q=0;q<=0.8;q+=0.02){const h=n*n*H0-a*q*q;if(h<0)break;d+=(d?'L':'M')+X(q).toFixed(1)+' '+Y(h).toFixed(1)}return d};
const sys=fp=>{let d='';for(let q=0;q<=0.8;q+=0.02){const h=fp*q/0.52+50*(q/0.52)**2;if(h>500)break;d+=(d?'L':'M')+X(q).toFixed(1)+' '+Y(h).toFixed(1)}return d};
let s='<path d="M60 40V240H540" fill="none" stroke="var(--ink)" stroke-width="1.2"/>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="end">'+[0,100,200,300,400,500].map(h=>'<text x="54" y="'+(Y(h)+4)+'">'+h+'</text>').join('')+'</g>';
s+='<g font-size="11" fill="var(--mute)" text-anchor="middle">'+[0,0.2,0.4,0.6,0.8].map(q=>'<text x="'+X(q)+'" y="256">'+q+'</text>').join('')+'</g>';
s+='<text x="64" y="32" font-size="11" fill="var(--mute)">靜壓 (Pa)</text><text x="540" y="274" font-size="11" fill="var(--mute)" text-anchor="end">單台風量 (m³/s)</text>';
s+='<path d="'+fan(1)+'" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="'+fan(0.75)+'" fill="none" stroke="var(--brand)" stroke-width="2"/><path d="'+fan(0.61)+'" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="6 4"/>';
s+='<path d="'+sys(200)+'" fill="none" stroke="var(--hot)" stroke-width="2"/><path d="'+sys(100)+'" fill="none" stroke="var(--ok)" stroke-width="2"/>';
const pt=(q,h,c,t,dx,dy,an)=>'<circle cx="'+X(q)+'" cy="'+Y(h)+'" r="5" fill="'+c+'"/><text x="'+(X(q)+dx)+'" y="'+(Y(h)+dy)+'" font-size="11" fill="var(--ink)" text-anchor="'+(an||'start')+'">'+t+'</text>';
s+=pt(0.52,250,'var(--hot)','髒濾網 75% 轉速',8,-8);
s+=pt(0.52,150,'var(--ok)','新濾網定風量 61%',8,16);
s+=pt(0.685,219,'var(--warn)','定轉速：風量 +32%',8,-10);
s+=pt(0.52,477,'var(--ink)','100% 轉速可到 477 Pa（餘裕）',8,-6);
s+='<g font-size="10.5"><text x="'+X(0.34)+'" y="'+Y(55)+'" fill="var(--ok)">新濾網系統曲線</text><text x="'+X(0.22)+'" y="'+Y(150)+'" fill="var(--hot)">髒濾網系統曲線</text></g>';
return s})()}
</svg></div></div>
<div class="call memo"><b>為什麼設計點要壓在 70–80% 轉速</b>濾網從新到髒，同樣風量要的靜壓從 150 Pa 升到 250 Pa；設計點放在 75% 轉速，100% 轉速時還能多撐到約 477 Pa，留給濾網更髒和鄰台故障補風。</div>
${HV.fig.bars([
  ['1 台',50,'var(--mute)'],
  ['2 台',53],
  ['4 台',56],
  ['10 台',60,'var(--hot)']
],{unit:'dBA',label:'同樣 50 dBA 的聲源疊加：台數加倍 +3 dB'})}
<details class="more"><summary>展開：靜壓逐項、工作點移動、FFU 耗電變化、噪音疊加與採樣點數</summary>
<p>延續上節 500 m² ISO 6 算例（105 台、單台 0.52 m³/s、總效率 0.55）。各項壓損與風機曲線為示範值 <span class="tag est">⚠ 示範值：實際依型錄與風機曲線</span>。</p>
<ol>
<li><b>靜壓逐項</b>：HEPA 新網 100 Pa、終期抓 2 倍 200 Pa；DCC 乾盤管 30 Pa、回風夾道 10 Pa、高架地板 10 Pa。新網合計 <b>150 Pa</b>，終期 <b>250 Pa</b>（上節耗電就是用 250 Pa 算）。</li>
<li><b>工作點怎麼移動</b>：濾網壓損大致和風速成正比（濾材內是層流），回風路徑則和風速平方成正比，所以系統曲線是「一次項＋二次項」。
  <ul>
  <li>設計點：髒濾網、0.52 m³/s、250 Pa，放在 75% 轉速。</li>
  <li>新濾網、<b>定風量模式</b>：EC 降轉速到約 <b>61%</b> 就夠，單台耗電 <code>0.52 × 150 ÷ 0.55 ≈ 142 W</code>（髒網 236 W）。</li>
  <li>新濾網、<b>定轉速模式</b>：轉速留在 75%，工作點沿風機曲線往右，風量變成約 0.685 m³/s（<b>多 32%</b>），風速超出設計、浪費電，也會讓 DCC 負荷變大。</li>
  </ul></li>
<li><b>DCC 冷量要用哪一個</b>：105 台新網約 14.9 kW、終期 24.8 kW。DCC 要能處理 24.8 kW，否則濾網後期室溫會偏高。</li>
<li><b>噪音疊加</b>：分貝要用能量相加，<code>L_total = 10 × log₁₀(Σ 10^(Lᵢ/10))</code>。兩台一樣大聲 +3 dB、四台 +6 dB、十台 +10 dB。人員位置若受最近 4 台各 48 dBA、外圍 8 台各 42 dBA 影響：<code>10 × log₁₀(4 × 10^4.8 + 8 × 10^4.2) ≈ 55.8 dBA</code> <span class="tag est">⚠ 示範值</span>。單台「1 m 處 ≤ 50–55 dBA」和「室內背景噪音」是兩個不同的規格，送審時兩個都要看。</li>
<li><b>採樣點數（ISO 14644-1:2015 表 A.1）</b>：2015 版改用查表，不再用舊版的 √A。表中 436 m² 為 25 點、636 m² 為 26 點、1,000 m² 為 27 點；面積落在兩值之間取較大者，所以 500 m² 取 <b>26 點</b>。超過 1,000 m² 用 <code>N = 27 × (A ÷ 1,000)</code>。把房間分成 26 塊面積相近的區塊，每塊至少一點。</li>
<li><b>每點採樣量</b>：<code>V_s = (20 ÷ C_n,m) × 1,000 L</code>，C_n,m 是最大關注粒徑的等級上限，且每點至少 2 L、至少 1 分鐘。ISO 5、0.5 µm（3,520 個/m³）→ <code>20 ÷ 3,520 × 1,000 ≈ 5.7 L</code>，也就是上限濃度下至少要數到 20 顆。</li>
</ol>
</details>
</section>

<div class="recall"><p>FFU 新濾網時，定轉速和定風量兩種控制，工作點各會怎樣？</p><div>定轉速：系統阻力變小，工作點沿風機曲線往右，風量變多（本例 +32%），浪費電且風速超出設計。定風量：EC 自動降轉速（本例約 61%）維持風量，耗電從 236 W 降到約 142 W。</div></div>
<div class="recall"><p>500 m² 無塵室依 ISO 14644-1:2015 最少要幾個採樣點？為什麼不是 √500 ≈ 23？</p><div>26 點：2015 版用表 A.1 查表，500 m² 落在 436（25 點）和 636（26 點）之間，取較大者。√A 是 1999 舊版的算法。</div></div>

<section><h3>HEPA / ULPA 濾網與濾材選型</h3>
<p class="gist">玻璃纖維濾材便宜，但較脆、含微量硼；PTFE 濾材壓損低、不釋出硼，適合先進製程，長期看生命週期成本也可能比較划算。</p>
${HV.fig.compare(
  {ok:null, title:'玻璃纖維（Glass Fiber）', lines:['MPPS 可達 H13–U16','初壓損較高、濾紙較脆易破','含微量硼（Boron）可能釋氣','初設成本較低']},
  {ok:null, title:'PTFE 薄膜複合濾材', lines:['可達 H14–U17，易做 U15/U16','初壓損較低，省長期運轉電費','無硼釋出、耐氫氟酸化學氣體','韌性佳破損少，看全生命週期成本']},
  {label:'玻璃纖維與 PTFE 濾材特性對照'}
)}
<details class="more"><summary>展開：濾材性能比較表與密封方式（Gasket vs Gel Seal）</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>玻璃纖維（Glass Fiber）</th><th>PTFE 薄膜複合濾材</th></tr></thead>
<tbody>
<tr><td><b>MPPS 效率</b></td><td>可達 H13–U16（EN 1822 / ISO 29463）</td><td>可達 H14–U17，低壓損下更容易做到 U15/U16</td></tr>
<tr><td><b>初壓損</b></td><td>較高（相同面風速下通常高於 PTFE）<span class="tag">依型錄</span></td><td>較低，可節省 FFU 長期運轉電費</td></tr>
<tr><td><b>化學釋氣（Outgassing）</b></td><td>含微量硼（Boron），可能污染晶圓或光學元件</td><td>無硼釋出、耐氫氟酸等化學氣體，半導體先進製程常用</td></tr>
<tr><td><b>機械強度</b></td><td>濾紙較脆，安裝與搬運撞擊易破損漏點</td><td>韌性佳，破損風險較低</td></tr>
<tr><td><b>初設成本</b></td><td>較低</td><td>較高，需以全生命週期電費（LCC）評估</td></tr>
</tbody></table></div>
<div class="call tip"><b>濾網密封方式</b>傳統海綿墊片（Gasket）須依賴 T-Bar 壓緊氣密；ISO 5 以上高潔淨度或大風壓案場常採用<b>液槽密封（Gel Seal）</b>搭配刀口式 T-Bar，可大幅降低邊框旁通洩漏風險。</div>
</details>
</section>

<section><h3>風機馬達（EC vs AC）與群控架構</h3>
<p class="gist">FFU 24 小時運轉，應優先選 EC 馬達；設計點的轉速壓在最高轉速的 70–80% 以下，留空間給濾網積塵後升速。</p>
${HV.fig.tree({
  q:'製程對壓損、硼釋氣與 LCC 要求？',
  yes:{q:'要求無硼釋氣 / 極低壓損？', yes:{t:'EC 馬達 + PTFE + Gel Seal',sub:'保留 ≤70–80% 轉速餘裕'}, no:{t:'EC 馬達 + 玻纖 ULPA',sub:'確認群組噪音 ≤50–55 dBA'}},
  no:{t:'EC 馬達 + H13/H14 Gasket',sub:'Modbus/LonWorks 群控調速'}
},{label:'FFU 風機與濾網選型決策樹'})}
<details class="more"><summary>展開：EC 馬達優勢、群控通訊、噪音與餘裕設計要點</summary>
<ul>
<li><b>EC 馬達優先</b>：大型無塵室 FFU 24 小時全年運轉，EC 馬達在 60–80% 部分負載轉速下效率明顯優於 AC 馬達，且發熱較少，同時減少 DCC 冷卻負荷。</li>
<li><b>群控與通訊</b>：常用 Modbus RTU/TCP、LonWorks 或專屬閘道器連接至 FMCS/BMS，可分區設定轉速、恆風量／恆轉速模式、監測故障警報與運轉時數。</li>
<li><b>噪音控制</b>：單台 FFU 距出風面 1 m 聲壓級常要求 ≤ 50–55 dBA（含群組疊加後室內背景噪音需低於製程與人員規範）<span class="tag">依案場</span>。</li>
<li><b>備援與餘裕</b>：設計工作點應落在風機最高轉速的 70–80% 以下，保留濾網積塵升壓與鄰機故障補風之餘裕。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">設計階段最常出錯的四件事：低估濾網終壓損、漏算 FFU 發熱給 DCC、回風夾道做太窄、天花板模數和其他設備打架。</p>
<div class="trap">
  <div><b>錯誤</b>只按「新濾網初壓損」選風機，未計入終壓損與系統壓損。</div>
  <div><b>後果</b>積塵半年後靜壓不足，風速掉出 ISO 驗證範圍。</div>
  <div><b>正確</b>以終壓損（常見 2× 初壓損）＋回風道及 DCC 壓損檢核最大風量點。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>FFU 電功率未計入 DCC 顯熱負荷，或未檢核回風夾道風速。</div>
  <div><b>後果</b>無塵室回風溫度偏高、Plenum 靜壓不均使局部風速嚴重偏低。</div>
  <div><b>正確</b>將運轉中 FFU 實耗電功率 100% 計入顯熱負荷，並檢核回風道風速 ≤ 3–5 m/s。</div>
</div>
<details class="more"><summary>展開：完整四項常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>只按「新濾網初壓損」選風機</td><td>積塵半年後靜壓不足，風速掉出 ISO 驗證範圍</td><td>以終壓損（常見 2× 初壓損）＋系統壓損檢核最大風量點</td></tr>
<tr><td>FFU 電功率未計入 DCC 顯熱負荷</td><td>無塵室回風溫度偏高、DCC 能力不足</td><td>將所有運轉中 FFU 實耗電功率 100% 計入區域顯熱負荷</td></tr>
<tr><td>回風夾道高度不足或障礙物多</td><td>Plenum 靜壓不均，造成局部 FFU 風速嚴重偏低</td><td>檢核回風道風速（常見 ≤ 3–5 m/s <span class="tag">經驗值</span>）與橫樑淨空</td></tr>
<tr><td>忽略照明、撒水頭與盲板配置</td><td>T-Bar 模數衝突，實際可裝 FFU 覆蓋率不足</td><td>與建築、消防、照明同步整合 RCP（天花板反射平面圖）</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 1200×1200 mm 的 FFU 計算單台風量時，不能直接用 1.44 m² 乘以面風速？</p><div>1.44 m² 是外框總面積，扣除鋁框與密封結構後有效濾材投影面積僅約 1.25–1.32 m²；用外框面積會虛增設計風量。</div></div>
<div class="recall"><p>為何半導體先進製程（如微影區）常改用 PTFE 濾材搭配 Gel Seal，而非玻璃纖維加海綿墊片？</p><div>PTFE 無硼（Boron）化學釋氣且初壓損較低省電；Gel Seal 液槽搭配刀口 T-Bar 可大幅降低邊框旁通洩漏風險。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>先依 ISO 14644-1 潔淨度等級與氣流型態決定覆蓋率、面風速（ISO 5 約 0.30–0.45 m/s）或 ACH。</li>
<li>單台風量必須用扣除框架後的有效濾材面積（1200×1200 約 1.25–1.32 m²）計算。</li>
<li>風機總靜壓須計入終期壓損（常見 2× 初壓損）及回風夾道、DCC、AMC 系統壓損。</li>
<li>FFU 總輸入電功率幾乎 100% 轉為顯熱，必須計入 DCC 乾盤管負荷且不重複疊加裕度。</li>
<li>回風夾道風速須控制在 3–5 m/s 以下，並與消防、照明同步整合 RCP 避免模數衝突。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-1/-4；EN 1822 / ISO 29463；IEST-RP-CC001。覆蓋率、ACH 與壓損為常見經驗值，依案場與型錄。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>先核對有效出風面積</b>不能用 1.44 m² 外框面積算風量，要用扣掉邊框後的有效出風面積去對面風速，不然風量會被灌水。</div>
  <div><b>曲線上要標濾網變髒的點</b>Q–P 曲線要標出「2 倍初壓損＋系統壓損」時的操作點，而且那時轉速還要有餘裕。</div>
  <div><b>天花板圖要跨專業對</b>FFU、盲板、淚滴燈和消防撒水頭在天花板圖（RCP）上不能打架；電氣諧波請電氣專業另外審。</div>
</div>

<div class="nums">
  <div class="num"><b>1.25–1.32 m²</b><span>1200 模組有效面積</span><small>扣除框架後之濾材面積（依型錄）</small></div>
  <div class="num"><b>2× 初壓損</b><span>濾網終期壓損基準</span><small>須加計回風與 DCC 壓損（經驗值）</small></div>
  <div class="num"><b>≤ 70–80 %</b><span>設計轉速上限</span><small>保留積塵與鄰機補風餘裕（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">FFU 和高效濾網常分開送、也可能整組送；只要缺任何一份核心性能或認證文件，都應該退回補件。</p>
<ul class="chk">
<li>設備型錄與規格比較表（含模組尺寸、材質、重量、電機型式、調速方式、噪音量測條件）</li>
<li>風機性能曲線（Q–P 曲線、輸入功率曲線、不同轉速曲線）與案場設計點標示</li>
<li>濾網認證與出廠測試規範說明（EN 1822 / ISO 29463 或 IEST-RP-CC001 等級、MPPS 效率、初壓損、濾材材質與無硼證明如適用）</li>
<li>單台與群控電氣資料（電壓、電流、功率因數、THD 諧波、啟動電流、防護等級）<small>請電氣專業另行審查</small></li>
<li>群控系統架構圖（閘道器、通訊協定 Modbus/BACnet、點表、每條迴路最多串接台數與斷線保護）</li>
<li>結構圖與 T-Bar 配合詳圖（濾網密封方式：Gasket 或 Gel Seal、吊點位置、耐震固定詳圖）</li>
<li>單台出廠測試計畫（掃描檢漏方式、風量均勻度抽測比例）</li>
<li>備品清單（備用濾網、EC 風機馬達模組、控制板）與保固條款</li>
</ul>
<details class="more"><summary>展開：送審文件完整性與認證對照重點</summary>
<div class="call std"><b>分級標準對照</b>送審時應確認濾網測試報告註明採用 <b>EN 1822 / ISO 29463</b>（MPPS 掃描）或 <b>IEST-RP-CC001</b>，並核對局部穿透率（local penetration）與整體效率（overall efficiency）兩項數值均達標。</div>
</details>
</section>

<section><h3>選型與性能文件逐項核對</h3>
<p class="gist">照這個順序核對：有效出風面積、濾網變髒後的靜壓操作點、能效上限、噪音的量測條件、化學釋氣要求。</p>
${HV.fig.flow([
  {t:'有效面積', sub:'扣框後核對面風速'},
  {t:'終期靜壓', sub:'2×初壓＋系統壓損'},
  {t:'能效與轉速', sub:'W/CMH 與 ≤80% RPM'},
  {t:'噪音與材質', sub:'1 m dBA 與防蝕材質'},
  {t:'AMC 釋氣', sub:'無硼與低釋氣膠', hold:true}
],{label:'FFU 送審性能五步核對流程'})}
<ul class="chk">
<li>設計風速下的濾網有效出風面積與額定風量吻合，不可用模組外框面積虛增風量</li>
<li>風機在「終期設計靜壓（含濾網積塵＋回風道＋DCC 壓損）」下仍可輸出額定風量，且轉速保留餘裕</li>
<li>輸入功率（W）與總效率符合契約能效上限（W/CMH 或 W/台）</li>
<li>單台噪音值量測條件明確（背景噪音修正、測試距離、是否含濾網），符合 RCP 群組疊加後之室內噪音限值</li>
<li>濾網材質、框架材質（陽極處理鋁擠型、鍍鋅鋼或烤漆）與密封條（PU/氯丁橡膠/Gel）符合無塵室化學與防蝕要求</li>
<li>若為半導體微影或前段製程，確認濾材／密封膠／結構膠的化學釋氣（AMC outgassing）符合規格</li>
</ul>
</section>

<section><h3>天花板界面與圖面審查</h3>
<p class="gist">這一節對天花板：RCP 模數有沒有打架、T-Bar 承重、FFU 進風口上方的淨空，以及 Gel Seal 刀口和濾網框是否匹配。</p>
<ul class="chk">
<li>天花板反射平面圖（RCP）中 FFU、盲板、LED 淚滴燈、消防撒水頭、煙霧偵測器（請消防/弱電另行審查）無位置衝突</li>
<li>T-Bar 規格與荷載計算已計入 FFU、濾網、維修人員踩踏（如為步入式天花板）或獨立吊桿承重</li>
<li>回風夾道（Plenum）內之管線、風管與橋架未遮擋 FFU 進風口（進風口上方需保留淨空高度，依原廠 IOM）</li>
<li>Gel Seal 濾網之 T-Bar 刀口高度、轉角接縫氣密膠與壓緊機構與濾網型式一致</li>
</ul>
</section>

<section><h3>常見缺漏與業主審查意見範例</h3>
<p class="gist">審查意見要寫清楚要什麼：補濾網變髒後的操作點、補有效面積、補群控斷線時 FFU 會怎麼動作。</p>
${HV.fig.compare(
  {ok:false, title:'送審高頻退件缺漏', lines:['Q–P 曲線僅標示新濾網初壓損點','只列 1200×1200 外框尺寸算風量','群控架構漏寫通訊斷線預設動作','缺 EC 馬達整廠諧波 THDi 評估']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求補充 2× 初壓損加系統壓損操作點','明確要求標示有效濾材出風面積','要求說明斷線維持最後或安全轉速','電氣諧波標註「請相關專業另行審查」']},
  {label:'FFU 送審常見缺漏與審查意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查時未核對濾網有效過濾面積，直接以 1200×1200 外框換算風速。</div>
  <div><b>後果</b>現場有效面積僅約 1.30 m²，導致實際面風速或總風量灌水約 10%。</div>
  <div><b>正確</b>要求型錄明確標示有效出風面積，並以此核對設計面風速與額定風量。</div>
</div>
<details class="more"><summary>展開：四大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>風機 Q–P 曲線未含終期壓損點</td><td>請補充濾網達建議更換終壓損（如 2 倍初壓損）加計系統壓損後之操作點，並確認風機轉速與功耗餘裕。</td></tr>
<tr><td>濾網未標示有效過濾面積</td><td>型錄僅列模組外框尺寸 1200×1200 mm，請明確標示濾材有效出風面積及對應面風速下之額定風量與壓損。</td></tr>
<tr><td>群控架構未寫斷線預設行為</td><td>請補充 FFU 群控通訊中斷時之風機預設動作（維持最後轉速或跳回安全轉速），並確認通訊點表完整。</td></tr>
<tr><td>電氣諧波或控制電源缺</td><td>未見 EC 馬達整廠諧波電流（THDi）評估資料，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查 FFU 性能曲線時，為什麼不能只看新濾網的初壓損操作點？</p><div>濾網積塵後壓損會升至約 2 倍初壓損，必須加上回風道與 DCC 壓損後仍在風機曲線高效區且轉速留有餘裕，才能確保全壽期風量達標。</div></div>
<div class="recall"><p>遇到 EC 馬達整廠諧波（THDi）資料缺漏時，空調審查人員應如何處理？</p><div>確認資料缺漏並於意見表要求補件，同時標註「電氣部分請相關專業另行審查」，不越權代審電氣計算。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>核對濾網有效出風面積與對應面風速，不可用外框總面積虛增額定風量。</li>
<li>Q–P 曲線必須標示「2 倍初壓損＋系統壓損」操作點，且設計轉速保留足夠餘裕。</li>
<li>確認濾網測試報告採用 EN 1822 / ISO 29463 或 IEST-RP-CC001，並核對局部穿透率與整體效率。</li>
<li>RCP 審查須確認 FFU、盲板、淚滴燈與消防撒水頭無衝突，且進風口上方留有淨空。</li>
<li>群控架構須載明通訊斷線預設動作，電氣與 THDi 諧波資料標註請電氣專業另行審查。</li>
</ol>
</section>
<p class="src">出處：EN 1822 / ISO 29463；IEST-RP-CC001 / CC036；業主方無塵室送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>先清乾淨再裝濾網</b>粉塵、批土、油漆還沒做完前，HEPA / ULPA 不准拆封，要經過潔淨施工（Clean-build）簽認。</div>
  <div><b>不讓空氣繞過濾網最重要</b>T-Bar 接縫、盲板氣密條、Gel Seal 刀口有沒有做平，決定 PAO 掃描過不過。</div>
  <div><b>FFU 上方要留空間</b>電線、管線不能壓在 FFU 的進風護網上，也要留出上方馬達檢修蓋打開的空間。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 2–3 層</b><span>濾網倉儲堆疊上限</span><small>須直立存放乾燥室內（依型錄）</small></div>
  <div class="num"><b>0 粉塵</b><span>裝網前環境要求</span><small>須停止切割打磨並正壓吹掃（ISO 14644-4）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">施工順序：先清回風夾道、調平 T-Bar、FFU 機箱就位、深度清潔，停檢點簽認後才裝濾網。</p>
${HV.fig.flow([
  {t:'夾道清理', sub:'高空管線完工吸塵'},
  {t:'T-Bar 調平', sub:'放樣與耐震斜撐'},
  {t:'機箱就位', sub:'不含濾網先接電控'},
  {t:'深度清潔', sub:'Clean-build 正壓吹掃', hold:true},
  {t:'濾網安裝', sub:'拆封目檢嵌入密封'},
  {t:'TAB 驗證', sub:'風速與 PAO 掃描'}
],{label:'FFU 與高效濾網六步施工流程'})}
<details class="more"><summary>展開：施工六步驟詳細作業說明</summary>
<ol class="flow">
<li><b>回風夾道清理與高空管線完工</b>Plenum 內風管、冰水管、電氣橋架、保溫與消防管線全數完工並清潔吸塵</li>
<li><b>T-Bar 龍骨安裝與調平</b>依 RCP 放樣安裝吊桿與 T-Bar，檢核水平度與對角線尺寸，並完成防震斜撐</li>
<li><b>FFU 機箱就位</b>將不含濾網的 FFU 風機箱吊掛或置入 T-Bar（或獨立吊掛），接妥電源線與群控通訊線</li>
<li><b>全區深度清潔（Clean-build）</b>建築粉塵作業完全停止，清洗/吸塵回風夾道與室內部，建立正壓吹掃</li>
<li><b>濾網進場拆封與安裝</b>現場拆封並目視檢查濾材無破損後裝入 T-Bar，確認密封壓緊或嵌入 Gel Seal</li>
<li><b>交由 TAB 與無塵室驗證</b>進行風速調整與 PAO/DEHS 洩漏掃描（見「測試試車」分頁）</li>
</ol>
</details>
</section>

<section><h3>進場檢查與倉儲管理</h3>
<p class="gist">濾網要直立、放乾燥的地方，核對每片的序號和出廠掃描報告；搬運時手不能碰到濾材紙面。</p>
<details class="more"><summary>展開：濾網進場儲存、序號核對與搬運規範</summary>
<ul>
<li>HEPA / ULPA 濾網屬於極脆弱精密耗材，進場須直立堆放於乾燥室內倉庫，不可重壓、不可受潮，堆疊層數依外箱標示（常見不超過 2–3 層 <span class="tag">依型錄</span>）。</li>
<li>每片濾網外箱與框架上須有唯一序號及出廠掃描測試報告（或條碼），到場核對清單與等級（H14/U15）。</li>
<li>拆封搬運時嚴禁手指碰觸濾材紙面或拉扯隔板，只能握持鋁框邊緣。</li>
</ul>
</details>
</section>

<section><h3>T-Bar、機箱與電控安裝要點</h3>
<p class="gist">安裝重點：盲板要氣密、FFU 要有獨立吊掛、上方留檢修空間、線槽固定好，而且嚴守「裝網前」的停檢點。</p>
<div class="call hold"><b>濾網安裝前 Hold Point</b>嚴禁在室內仍有切割、打磨、批土、油漆或保溫施作時拆封安裝 HEPA/ULPA 濾網！必須確認回風夾道與工作區已完成粗清與細清，且 MAU 已可送風維持微正壓，經監造/業主簽認後方可裝網。</div>
<details class="more"><summary>展開：氣密性、獨立吊掛、檢修空間與電氣通訊安裝要點</summary>
<ul>
<li><b>氣密性</b>：T-Bar 接縫與盲板四周須貼附閉孔發泡密封條（或打低釋氣矽利康），避免回風夾道未過濾空氣旁通進入潔淨室。</li>
<li><b>獨立吊掛與耐震</b>：重型 FFU 或跨距大之 T-Bar 需設獨立安全吊線（Safety wire）及耐震斜撐，不可僅靠單薄鋁框承受。</li>
<li><b>預留檢修空間</b>：FFU 上方馬達檢修蓋開啟高度內不可有管線阻擋，確保日後可在不停室情況下由上方更換風機或控制板。</li>
<li><b>電氣與通訊</b>：電源與通訊線須穿管或整齊綁紮於橋架，不可垂落壓在風機進風護網上（電氣部分請相關專業另行審查）。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">驗收最常失敗的三個原因：太早裝網被粉塵堵住、盲板漏氣、Gel Seal 刀口被割破。</p>
${HV.fig.compare(
  {ok:false, title:'常見施工錯誤做法', lines:['油漆批土未完就提早裝濾網','盲板未貼氣密條或尺寸偏小','Gel Seal 重複拆裝或刀口不平','電源線垂落擋住風機進風護網']},
  {ok:true, title:'正確施工控管做法', lines:['Clean-build 與正壓吹掃後再裝網','盲板四周貼閉孔發泡條或低釋氣膠','一次對準嵌入刀口，確保水平度','線纜綁紮於橋架並留上方檢修淨空']},
  {label:'FFU 現場施工常見缺失對照'}
)}
<div class="trap">
  <div><b>錯誤</b>為趕工期在批土、油漆或保溫收尾前就拆封安裝 HEPA/ULPA 濾網。</div>
  <div><b>後果</b>施工粉塵瞬間堵塞濾網，未正式啟用即達終壓損報廢。</div>
  <div><b>正確</b>完成全區深度清潔並由 MAU 建立正壓吹掃，經 Hold Point 簽認後再裝網。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>提早安裝濾網且未保護</td><td>施工粉塵瞬間堵塞濾網，未啟用即達終壓損</td></tr>
<tr><td>盲板未貼氣密條或尺寸偏小</td><td>夾道未過濾空氣旁通漏入，造成無塵室微粒超標</td></tr>
<tr><td>Gel Seal 濾網重複拆裝或刀口不平</td><td>凝膠溝槽被割裂或未吃入刀口，PAO 掃描洩漏</td></tr>
<tr><td>FFU 電源線或管線擋住進風口</td><td>進風氣流偏斜、噪音增加、局部面風速偏低</td></tr>
<tr><td>濾網方向裝反或碰傷濾紙</td><td>密封失效或濾材破洞，驗收時整片報廢更換</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 Gel Seal 濾網在安裝時最忌諱重複拆裝或 T-Bar 刀口不平？</p><div>刀口不平或重複拆裝會割裂凝膠溝槽或造成部分區段未吃入刀口，導致 PAO/DEHS 掃描時邊框旁通洩漏。</div></div>
<div class="recall"><p>FFU 機箱就位時，為什麼一定要檢查上方馬達檢修蓋的開啟淨空？</p><div>日後無塵室投產後若單台風機或驅動板故障，須由上方在不拆濾網、不停室的情況下更換，上方被管線擋住將無法維修。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>濾網進場須直立乾燥存放（常見堆疊 ≤ 2–3 層），核對唯一序號與出廠掃描報告。</li>
<li>裝網前 Hold Point：須完成 Clean-build 深度清潔且 MAU 建立正壓吹掃後方可拆封裝網。</li>
<li>T-Bar 接縫與盲板四周須貼閉孔發泡條或打低釋氣矽利康，防止未過濾空氣旁通。</li>
<li>重型 FFU 須設獨立安全吊線與耐震斜撐，且上方須預留馬達檢修蓋開啟淨空。</li>
<li>搬運濾網嚴禁手指觸碰濾材紙面，電源與通訊線須整齊綁紮不可壓在進風護網上。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-4（Clean-build 協議）；IEST-RP-CC001 / CC006；原廠 FFU 安裝手冊通則。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>分五層驗證</b>從出廠逐片掃描（L1）到第三方 ISO 14644-3 認證（L5），每一層都要做，不能跳。</div>
  <div><b>先吹 24 小時再測</b>正式驗證前，要先粗調風速，讓群控穩定吹掃 24 小時以上，把殘留微粒吹乾淨。</div>
  <div><b>漏點可以修，但有上限</b>PAO / DEHS 掃到邊框小漏可以照規範修補（常見修補面積 ≤ 3–5%）；濾材本身破大洞就直接換。</div>
</div>

<div class="nums">
  <div class="num"><b>3–5 %</b><span>FAT 機組抽測比例</span><small>於額定靜壓測風量功耗噪音（依案場）</small></div>
  <div class="num"><b>150–300 mm</b><span>風速量測距離</span><small>濾網下方固定距離多點量測（ISO 14644-3）</small></div>
  <div class="num"><b>±15–20 %</b><span>單向流風速均勻度</span><small>各點與平均值偏差上限（依案場）</small></div>
  <div class="num"><b>≤ 0.01 %</b><span>PAO 洩漏掃描限值</span><small>光度計法相對上游濃度（ISO 14644-3）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">試車分五層：L1 出廠、L2 到場、L3 單機、L4 系統功能，最後 L5 第三方無塵室驗證，一層一層往上做。</p>
${HV.fig.timeline([
  {t:'L1', d:'出廠掃描抽測'},
  {t:'L2', d:'序號外觀核對'},
  {t:'L3', d:'單機通電定址'},
  {t:'L4', d:'平衡斷線測試'},
  {t:'L5', d:'ISO 14644-3'}
],{label:'FFU Commissioning L1–L5 測試階段軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>濾網 100% 個別掃描檢漏；FFU 風機抽測 Q–P 曲線、電流、功率、噪音</td><td>濾網/設備廠，業主或第三方見證（依合約）</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>濾網外觀、出廠序號與報告核對；FFU 機箱型號與電氣規格確認</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>FFU 逐台通電轉向、群控通訊定址、轉速調控測試</td><td>承包商、控制廠商</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>分區風速平衡、壓差連動、故障警報與斷線測試</td><td>TAB 廠商 + 控制廠商，CxA 見證</td></tr>
<tr><td><b>L5 無塵室驗證</b></td><td>依 ISO 14644-3 進行 As-built / At-rest 潔淨度、洩漏、風速、恢復時間等認證</td><td>第三方認證機構（NEBB/TABB 或合格單位），業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>出廠測試（FAT）與單片濾網檢漏</h3>
<p class="gist">每片濾網都要附逐片掃描報告；FFU 風機要抽測 Q–P 性能、耗電和噪音，群控系統要模擬每台的位址。</p>
<ul class="chk">
<li>每片 HEPA/ULPA 濾網須附出廠逐片掃描測試報告（EN 1822 / IEST-RP-CC001），註明序號、測試風量、壓損與局部最大穿透率</li>
<li>FFU 機組抽測（依合約比例，常見 3–5% <span class="tag">依案場</span>）：於額定靜壓下量測風量、輸入功率（W）、轉速（RPM）與噪音（dBA）</li>
<li>群控通訊軟體與閘道器於廠內進行模擬定址與警報回傳測試</li>
</ul>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">驗證前確認：回風夾道已經乾淨、MAU 維持正壓、群控沒有重複位址、濾網完整，並穩定吹掃 24 小時。</p>
<ul class="chk">
<li>回風夾道、DCC 盤管、高架地板及天花板已完成最終無塵擦拭清潔</li>
<li>MAU 已完成試車並可穩定送風維持正壓，避免室外髒空氣倒灌污染新濾網</li>
<li>所有 FFU 電源送電正常、群控通訊定址完成且無重複位址（Address conflict）</li>
<li>濾網已全數就位並完成外觀與氣密目視檢查</li>
</ul>
<div class="call hold"><b>驗證測試前</b>先完成所有 FFU 風速粗調與群控穩定運轉 24 小時以上（吹掃），再由認證單位進場執行 ISO 14644-3 正式驗證。</div>
</section>

<section><h3>單機運轉與 ISO 14644-3 驗證項目</h3>
<p class="gist">照順序做：群控調速、風速均勻度、PAO / DEHS 洩漏掃描、微粒計數、恢復時間測試。</p>
${HV.fig.flow([
  {t:'群控調速', sub:'確認轉速與故障回傳'},
  {t:'風速 / ACH', sub:'150–300 mm 均勻度'},
  {t:'洩漏掃描', sub:'PAO / DEHS + DPC'},
  {t:'微粒計數', sub:'ISO 14644-1 達標'},
  {t:'恢復時間', sub:'降至 1/100 濃度'}
],{label:'ISO 14644-3 現場驗證五步流程'})}
<ul class="chk">
<li>單向流風速均勻度符合規範（常見各點在平均值的 ±15% 或 ±20% 以內 <span class="tag">依案場</span>）</li>
<li>PAO / DEHS 掃描無超過限值之漏點（光度計法常見限值 ≤ 0.01% 上游濃度；ULPA 常採 DPC 法，依 ISO 14644-3）</li>
<li>各區室間壓差、噪音（dBA）、照度均在合約規格內</li>
</ul>
<div class="trap">
  <div><b>錯誤</b>MAU 尚未送風建立正壓且未吹掃 24 小時，就直接進行 PAO 掃描與微粒計數。</div>
  <div><b>後果</b>室外髒空氣倒灌與施工殘塵造成背景粒子過高，驗證數據失真重測。</div>
  <div><b>正確</b>先確認 MAU 維持正壓與全區粗調穩定吹掃 24 小時以上，再進場執行正式驗證。</div>
</div>
<details class="more"><summary>展開：ISO 14644-3 五項現場驗證作業詳細說明</summary>
<ol class="flow">
<li><b>群控點檢與調速</b>逐台測試啟停、轉速寫入、故障回傳，並將各區 FFU 初步調整至設計風速區間</li>
<li><b>氣流風速與均勻度（Airflow Velocity / Volume）</b>單向流區於濾網下方固定距離（常見 150–300 mm）多點量測風速，計算平均值與均勻度；非單向流區量測總風量並換算 ACH</li>
<li><b>高效濾網安裝洩漏掃描（Installed Filter Leakage Test）</b>上游均勻發煙（PAO 或 DEHS 氣溶膠），下游以光度計（Photometer）或離散粒子計數器（DPC）逐片掃描濾材、邊框及 T-Bar 接縫</li>
<li><b>微粒計數（Airborne Particle Count）</b>依 ISO 14644-1 採樣點數與採樣量，確認達標該區潔淨度等級</li>
<li><b>潔淨度恢復時間（Recovery Test）</b>於非單向流區進行發煙後測得粒子濃度降至原基準 1/100 所需時間（如合約要求）</li>
</ol>
</details>
</section>

<section><h3>驗收標準</h3>
<p class="gist">驗收看四件事：潔淨度在 95% 信賴上限內達標、掃描沒有超標漏點、風速只允許比設計高不能低，以及交付完整的 RCP 位址圖與校正報告。</p>
<details class="more"><summary>展開：潔淨度、洩漏修補比例、風速偏差與交付文件明細</summary>
<dl class="spec">
<dt>潔淨度等級</dt><dd>ISO 14644-1 各採樣點 95% UCL（如適用）與單點濃度均低於目標等級上限</dd>
<dt>濾網洩漏</dt><dd>掃描無破洞洩漏；邊框或接縫微漏經修補（低釋氣膠修補面積須符合規範上限，常見不超過濾面 3–5% <span class="tag">經驗值</span>）後複測合格；濾材大面積破損直接更換</dd>
<dt>風速與 ACH</dt><dd>單向流平均風速與均勻度、非單向流 ACH 均達設計值（一般僅允許正偏差，不允許低於下限）</dd>
<dt>交付文件</dt><dd>群控位址對照表（RCP 對應表）、TAB 平衡報告、ISO 14644-3 驗證報告（含儀器校正證明）</dd>
</dl>
</details>
</section>

<div class="recall"><p>PAO / DEHS 安裝洩漏掃描時，光度計法與 ULPA 常用的 DPC 法有何差異？</p><div>光度計法以相對上游氣溶膠濃度 ≤ 0.01% 為限值；ULPA 濾網因穿透極低，常改用離散粒子計數器（DPC）進行逐點掃描檢漏。</div></div>
<div class="recall"><p>發現濾網有洩漏時，什麼情況可修補？什麼情況必須直接更換？</p><div>邊框或接縫微漏可用低釋氣膠修補且修補總面積不超過濾面 3–5%（依規範）後複測；濾材大面積破損則須直接整片更換。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每片 HEPA/ULPA 須附出廠逐片掃描報告，FFU 機組依合約抽測（常見 3–5%）。</li>
<li>正式驗證前須確認 MAU 維持正壓、群控無位址衝突，並完成 24 小時以上穩定吹掃。</li>
<li>單向流區於濾網下方 150–300 mm 量測風速，均勻度常見要求在平均值 ±15% 或 ±20% 內。</li>
<li>PAO/DEHS 掃描限值常見 ≤ 0.01%（光度計法），ULPA 常採 DPC 法並依 ISO 14644-3 執行。</li>
<li>驗收須交付 RCP 群控位址對照表、TAB 平衡報告與含校正證明的 ISO 14644-3 報告。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-1/-3；IEST-RP-CC006；NEBB 無塵室測試認證程序標準。修補與抽測比例依案場規範。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>看轉速趨勢判斷積塵</b>恆風量模式下 % RPM 慢慢上升是正常積塵；單台電流突然跳高，多半是軸承或驅動板出問題。</div>
  <div><b>看壓損決定何時換網</b>前段有正壓和預過濾保護時，濾網常可用 5–8 年；壓損到新網約 2 倍時，照生命週期成本分批更換。</div>
  <div><b>不能自己把單向流降下來省電</b>夜間降頻（Setback）不可以全關；單向流區要降頻，必須先用微粒計數和煙霧流型驗證過。</div>
</div>

<div class="nums">
  <div class="num"><b>5–8 年+</b><span>末端濾網常見壽命</span><small>維持正壓與預過濾良好時（經驗值）</small></div>
  <div class="num"><b>100 %</b><span>轉速頂天警報點</span><small>恆風量下無法維持風速即排查（依型錄）</small></div>
</div>

<section><h3>日常監控與趨勢指標</h3>
<p class="gist">用 FMCS 追蹤三件事就能掌握全廠健康度：% RPM 和電流的趨勢、通訊離線清單、代表區的壓損抽測。</p>
<div class="call memo"><b>積塵 vs 故障判別</b>「群組緩升是積塵、單台驟升查軸承、整排失聯看總線」，用趨勢先定位再進室檢修。</div>
<details class="more"><summary>展開：FMCS 監控三大趨勢指標說明</summary>
<p>無塵室投入生產後，FFU 數量龐大，人工逐台量測不切實際，維運主要依賴 <b>FMCS 群控系統趨勢</b>與<b>定期抽測</b>：</p>
<dl class="spec">
<dt>轉速 / 電流趨勢</dt><dd>恆風量模式下，轉速百分比（% RPM）或電流逐月緩慢上升代表濾網正常積塵；若單台電流驟升或轉速達 100% 仍警報，可能為風機軸承異常或通訊板故障</dd>
<dt>通訊在線率</dt><dd>每日檢視群控離線清單，避免單台停機未察覺而在潔淨室形成局部死區或逆流</dd>
<dt>濾網壓損抽測</dt><dd>於代表性區域設置壓差計或定期手持量測 FFU 上下游壓差，作為整體濾網更換預算規劃依據</dd>
</dl>
</details>
</section>

<section><h3>定期保養週期</h3>
<p class="gist">每天看 FMCS 警報，每季或半年抽測比對，每年照 ISO 14644-2 再驗證一次，壓損到終壓損時分批換網。</p>
${HV.fig.layers([
  {t:'每日', sub:'FMCS 警報與離線'},
  {t:'每季 / 半年', sub:'微粒比對與風速抽測'},
  {t:'每年', sub:'ISO 14644-2 再驗證'},
  {t:'5–8 年+', sub:'2× 初壓損分批更換', color:'var(--warn)'}
],{label:'FFU 與高效濾網分層保養週期'})}
<details class="more"><summary>展開：定期保養週期表與壽命 LCC 說明</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>FMCS 檢查 FFU 故障警報、離線台數、轉速異常與室壓差趨勢</td></tr>
<tr><td>每季 / 每半年</td><td>微粒監測系統比對、代表性區域手持風速抽測、預過濾網（如有裝設）清潔或更換</td></tr>
<tr><td>每年</td><td>依 ISO 14644-2 執行定期再驗證（Re-qualification）：微粒計數、風速/ACH、壓差；關鍵區抽測或全測濾網洩漏</td></tr>
<tr><td>依壓損（約 5–8 年以上 <span class="tag">經驗值</span>）</td><td>濾網壓損達終壓損（常見 2× 初壓損）或無法維持額定風速時，分批規劃更換 HEPA/ULPA（需配合製程停機）</td></tr>
</tbody></table></div>
<p>若無塵室維持良好正壓且 MAU 初/中效濾網維護確實，FFU 末端高效濾網壽命通常可達數年以上；壽命終止往往不是因為破洞，而是<b>壓損過高導致耗電大幅增加</b>（LCC 考量）。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">把常見症狀分成五類來找原因：單台離線、局部微粒突然升高、整區風速偏低、異常振動、整排通訊斷線。</p>
${HV.fig.tree({
  q:'微粒濃度突升或區域風速偏低？',
  yes:{q:'僅單區微粒突升？', yes:{t:'查該區 FFU 狀態與 PAO 掃描',sub:'排查濾網/T-Bar 密封或機台漏塵'}, no:{t:'查 EC 轉速是否達 100%',sub:'確認終壓損、DCC 積塵或 Plenum 漏風'}},
  no:{q:'整排無法調速？', yes:{t:'查閘道器與 RS-485 總線',sub:'檢查終端電阻與分段拆線測試'}, no:{t:'就地查斷路器與軸承電流',sub:'排除驅動板燒毀或葉輪異物'}}
},{label:'FFU 故障排查決策樹'})}
<details class="more"><summary>展開：五大常見故障現象、可能原因與先檢查項目表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>單台無運轉 / 離線</b></td><td>電源斷路器跳脫、EC 驅動板燒毀、通訊線接觸不良</td><td>FMCS 警報代碼、就地電源指示燈、通訊接頭是否鬆脫</td></tr>
<tr><td><b>局部微粒濃度突升</b></td><td>濾網或 T-Bar 密封破損、該區 FFU 停機、鄰近機台開門或製程漏塵</td><td>該區 FFU 運轉狀態與風速、進行局部 PAO/DPC 掃描檢漏</td></tr>
<tr><td><b>區域平均風速持續偏低</b></td><td>濾網積塵達終壓損、群控設定被誤降、Plenum 漏風或回風道阻塞</td><td>EC 轉速是否已頂天（100%）、檢視 DCC 盤管是否積塵阻塞</td></tr>
<tr><td><b>單台異常高頻噪音或振動</b></td><td>葉輪積塵不平衡、軸承磨損、異物吸入進風網</td><td>就地聽診與電流檢查，安排停機更換風機模組</td></tr>
<tr><td><b>群控整排無法調速</b></td><td>閘道器故障、RS-485 總線短路或終端電阻異常</td><td>檢查閘道器狀態燈與分段拆線測試通訊總線</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>濾網更換與節能降頻操作</h3>
<p class="gist">非生產時段可以降頻但不能全關；換掉一片濾網後，要對那一片重新做 PAO / DEHS 掃描，並登錄到台帳。</p>
<div class="trap">
  <div><b>錯誤</b>為節省電費，直接調降單向流生產區 FFU 轉速或於非生產時段全關 FFU。</div>
  <div><b>後果</b>破壞單向流氣流流型或造成潔淨度崩潰、水氣入侵影響製程良率。</div>
  <div><b>正確</b>非單向流 Setback 須維持正壓不可全關；單向流降頻須經微粒與煙霧測試驗證。</div>
</div>
<details class="more"><summary>展開：節能降頻（Setback）與單片更換標準作業程序</summary>
<ul>
<li><b>非生產時段降頻（Setback）</b>：在不影響正壓梯度與製程要求的前提下，部分非單向流或空置區可於非生產時段適度降低 FFU 轉速，但<b>不可完全關閉</b>，以免潔淨度崩潰或水氣入侵。</li>
<li><b>單片更換程序</b>：停機更換故障風機或破損濾網前，應先隔離下方敏感製程機台、鋪設無塵防護膜；更換完成後須對該片濾網重新執行 <b>PAO/DEHS 洩漏掃描</b>與風速確認，並記錄序號於維運台帳。</li>
</ul>
<div class="call warn"><b>禁止隨意調降單向流區風速</b>無塵室節能若要調降 FFU 轉速，必須經過微粒計數與氣流流型（煙霧測試）驗證確認不影響製程良率，不可僅為省電逕自降頻。</div>
</details>
</section>

<div class="recall"><p>為什麼 FFU 末端高效濾網壽命終止的原因，往往不是濾網破洞？</p><div>只要無塵室維持正壓且 MAU 預過濾維護確實，末端濾網很少破洞，壽命終止通常是因積塵使壓損過高（如達 2× 初壓損），導致耗電大幅增加而不符全生命週期成本（LCC）。</div></div>
<div class="recall"><p>單片更換破損的 HEPA/ULPA 濾網後，必須補做哪兩項測試才能恢復生產？</p><div>須隔離下方機台鋪膜施工，更換完成後對該片重新執行 PAO/DEHS 洩漏掃描與風速確認，並將新序號登錄維運台帳。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>恆風量下 % RPM 緩升為正常積塵，單台電流驟升或頂天（100%）須查軸承與驅動板。</li>
<li>每日檢視 FMCS 離線與警報，每年依 ISO 14644-2 執行定期再驗證。</li>
<li>濾網壓損達終壓損（常見 2× 初壓損）時，依全生命週期成本（LCC）規劃分批更換。</li>
<li>非生產時段 Setback 不可全關 FFU，單向流區降頻須經微粒計數與煙霧流型測試驗證。</li>
<li>單片換網前須隔離防護下方機台，換後必測 PAO/DEHS 洩漏掃描與風速並更新序號台帳。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-2/-5；IEST-RP-CC006。濾網壽命與檢修週期為經驗值，依案場粉塵負荷與規範。</p>`
});
