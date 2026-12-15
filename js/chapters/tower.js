/* 模組：冷卻水塔（開放式 / 密閉式）— Merkel 熱交換、Range/Approach、水量平衡 */
HV.mod({id:'tower',links:['chiller','pump'],concepts:['approach','range','coc','merkel','wb','ecwt'],sys:'reject',dom:['dc','cr'],order:60,name:'冷卻水塔（開放式 / 密閉式）',short:'冷卻水塔',desc:'Merkel 焓差驅動力、Range 與 Approach、開放式與密閉式比較、補水與排放',
html:`<div class="band">
<div class="intro">
<div><h2>冷卻水塔：靠蒸發把熱排掉，極限是濕球溫度</h2>
<p>水與空氣接觸時，熱量主要以蒸發潛熱帶走，驅動力是「水溫下的飽和空氣焓 − 實際空氣焓」。所以出水溫度只能逼近外氣濕球，永遠到不了。調整濕球、負載、水量與風扇轉速，看 Approach 怎麼變。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="tw-type"><button data-t="open" aria-pressed="true">開放式</button><button data-t="closed" aria-pressed="false">密閉式</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>冷卻水塔靠蒸發排熱</b>水和空氣接觸時，少量的水蒸發帶走大量的熱。所以塔看的是外氣濕球溫度，不是乾球溫度。</div>
  <div><b>出水溫度永遠到不了濕球</b>出水只能逼近濕球。出水比濕球高幾度叫 Approach，代表塔的大小；Approach 每再縮小 1 K，塔和風量都要大很多。</div>
  <div><b>開放式和密閉式差在水有沒有碰到空氣</b>開放式直接把冷卻水灑在填料上，Approach 小、便宜，但水會髒；密閉式讓水走盤管，主迴路乾淨，適合液冷和水冷 DX。</div>
</div>
<div class="work">
<div>
<div class="chartbox"><div class="scroll"><svg id="tw-mk" class="lad" viewBox="0 0 640 420" role="img" aria-label="Merkel 焓差圖"></svg></div>
<p class="hint">Merkel 圖：藍色曲線為「水溫下的飽和空氣焓」，橘線為空氣從進塔到出塔的焓（斜率 = L/G × Cpw）。兩線之間的距離就是傳熱驅動力，橘線越靠近藍線（夾點），塔越吃力。</p></div>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg id="tw-pc" class="lad" viewBox="0 0 640 300" role="img" aria-label="冷卻水塔性能曲線"></svg></div>
<p class="hint">性能曲線：目前負載、水量、風量下，出水溫度隨濕球變化。紅點為目前狀態。</p></div>
</div>
<div class="card">
<div class="grp"><h4>外氣與負載</h4>
<label class="sl"><span class="r"><span>外氣濕球 WB</span><output id="tw-o1"></output></span><input type="range" id="tw-wb" min="10" max="31" step="0.5" value="28"></label>
<label class="sl"><span class="r"><span>排熱負載（設計 = 100%）</span><output id="tw-o2"></output></span><input type="range" id="tw-ld" min="20" max="120" step="1" value="100"></label>
<label class="sl"><span class="r"><span>循環水量（設計 = 100%）</span><output id="tw-o3"></output></span><input type="range" id="tw-wf" min="50" max="130" step="1" value="100"></label>
<label class="sl"><span class="r"><span>風扇轉速（VFD）</span><output id="tw-o4"></output></span><input type="range" id="tw-fan" min="20" max="100" step="1" value="100"></label>
</div>
<div class="grp"><h4>水量平衡</h4>
<label class="sl"><span class="r"><span>設計循環水量</span><output id="tw-o5"></output></span><input type="range" id="tw-q" min="100" max="4000" step="50" value="800"></label>
<label class="sl"><span class="r"><span>濃縮倍數 COC</span><output id="tw-o6"></output></span><input type="range" id="tw-coc" min="2" max="10" step="0.5" value="5"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-tw="28,100,100,100">台灣夏季設計</button><button class="chip" data-tw="24,70,100,60">過渡季降頻</button><button class="chip" data-tw="15,50,100,30">冬季低載</button><button class="chip" data-tw="28,100,75,100">水量不足</button></div>
</div>
<div class="grp"><h4>計算結果（設計點：WB 28°C、32 → 37°C、Approach 4 K）</h4><div id="tw-res"></div></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：台灣夏季設計點</h3>
<p class="lead">用上方計算機的預設值（濕球 28 °C、循環水 800 m³/h）。</p>
<div class="doc">
<ol class="flow">
<li><b>溫度</b>冷卻水 37 °C 進塔、32 °C 出塔，Range 5 K；出水比濕球高 4 K，Approach ＝ <b>4 K</b>。</li>
<li><b>排熱量</b>800 m³/h × 5 K → 約 <b>4,651 kW</b>。記得排熱 ＝ 冰水機冷量 ＋ 壓縮機耗電，只算冷量會少估 15–20%。</li>
<li><b>有效度</b>Range ÷（Range ＋ Approach）＝ 5 ÷ 9 ≈ 0.56。</li>
<li><b>水量平衡</b>蒸發約 5.9 噸/小時；COC 5 時排放約 1.4 噸/小時，補水約 <b>7.3 噸/小時</b>，一天約 176 噸。</li>
</ol>
<div class="call tip"><b>按「過渡季降頻」看看</b>濕球 24 °C、負載 70%，風扇降到 60%，耗電只剩約 22%（風扇耗電和轉速的三次方成正比），出水仍有 30.1 °C。這時省風扇電，比再把水溫壓低更划算。</div>
<div class="call warn"><b>按「水量不足」看看</b>水量剩 75%，出水溫度看起來差不多（31.7 °C），但進塔水溫升到 38.4 °C，Range 變 6.7 K。這代表冰水機冷凝器裡的水流量不足、冷凝溫度變高，耗電增加，嚴重時高壓跳機。</div>
</div>
</div>

<div class="sec">
<h3>開放式與密閉式，差在冷卻水有沒有碰到空氣</h3>
<div class="grid2tw">
<div class="chartbox"><svg viewBox="0 0 440 300" class="lad" id="tw-x-open" role="img" aria-label="開放式冷卻水塔剖面"></svg></div>
<div class="chartbox"><svg viewBox="0 0 440 300" class="lad" id="tw-x-closed" role="img" aria-label="密閉式冷卻水塔剖面"></svg></div>
</div>
<div class="scroll" style="margin-top:14px"><table class="stack">
<thead><tr><th>項目</th><th>開放式冷卻水塔</th><th>密閉式冷卻水塔</th></tr></thead>
<tbody>
<tr><td><b>熱交換方式</b></td><td>冷卻水直接灑在填料上與空氣接觸</td><td>製程水在盤管內，管外以噴淋水蒸發冷卻（間接）</td></tr>
<tr><td><b>Approach</b></td><td>較小，常見 3–5 K</td><td>多一道管壁熱阻，常見 4–7 K</td></tr>
<tr><td><b>主迴路水質</b></td><td>暴露於空氣，灰塵、微生物進入，冷凝器較易結垢，需過濾與水質處理設備</td><td>主迴路密閉乾淨，適合冰水機冷凝器、液冷 FWS、製程設備；只有噴淋水需處理</td></tr>
<tr><td><b>泵浦揚程</b></td><td>需含集水盆到灑水頭的靜揚程</td><td>密閉迴路無靜揚程，只算盤管壓損；另有小型噴淋泵</td></tr>
<tr><td><b>冬季運轉</b></td><td>集水盆需電熱防凍，低溫易結冰</td><td>可停噴淋做乾式運轉（能力約濕式的 20–35%），盤管需防凍液或排空</td></tr>
<tr><td><b>尺寸與成本</b></td><td>同能力較小、較輕、較便宜</td><td>盤管使重量與成本較高，同能力體積約大 1.5–2 倍</td></tr>
<tr><td><b>維護重點</b></td><td>填料堵塞、布水不均、集水盆污泥</td><td>盤管外表面結垢（噴淋水濃縮）、噴嘴堵塞</td></tr>
<tr><td><b>典型應用</b></td><td>大型冰水機房、商辦、一般廠房</td><td>水冷 DX、熱泵、液冷系統、對水質敏感的製程冷卻</td></tr>
</tbody></table></div>
<p class="note">表中 Approach、乾式能力比例與尺寸比為一般概略值，實際依廠牌與選型而定。</p>
</div>

<div class="sec">
<h3>看懂冷卻水塔的七個名詞</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>Range 冷卻溫差</h4><div class="dir">進水溫度 − 出水溫度</div><p>由排熱量與水量決定：Range = Q / (ṁw · Cpw)。台灣冰水機房常用 32 → 37°C，Range 5 K。水量減少時 Range 變大、進水溫度變高。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>Approach 逼近溫度</h4><div class="dir">出水溫度 − 外氣濕球</div><p>代表塔的大小與效能。Approach 每縮小 1 K，塔體與風量增加很快；一般選 3–5 K，再小就不經濟。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>設計濕球溫度</h4><div class="dir">冷卻水塔的「外氣條件」</div><p>冷卻水塔只看濕球，不看乾球。台灣夏季設計濕球常取 27–28.5°C；屋頂受鄰近排氣或再循環影響時，實際進風濕球會比氣象值高 0.5–1.5 K，選型要留餘裕。</p></div>
<div class="lc" style="--c:var(--h)"><h4>L/G 水氣比</h4><div class="dir">水質量流量 / 空氣質量流量</div><p>Merkel 圖上操作線的斜率。風扇降速 → G 變小 → L/G 變大 → 操作線變陡、更靠近飽和線 → Approach 變大。</p></div>
<div class="lc" style="--c:var(--v)"><h4>KaV/L 塔特性值</h4><div class="dir">Merkel 數 = ∫ Cpw dT / (hs − ha)</div><p>需求值由水溫與 L/G 決定，供給值由填料決定，常寫成 KaV/L = C·(L/G)⁻ⁿ（n 約 0.5–0.8）。本頁以設計點校正 C，再推算各種工況。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>有效度</h4><div class="dir">Range / (Range + Approach)</div><p>實際降溫佔理論最大降溫（進水溫度降到濕球）的比例。設計點 5 / (5 + 4) ≈ 0.56。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>濃縮倍數 COC</h4><div class="dir">循環水溶解物濃度 / 補水濃度</div><p>蒸發只帶走純水，鹽類留下來濃縮。COC 越高越省水，但越容易結垢；實際上限依補水水質與藥劑方案而定，常見 3–6 倍。</p></div>
</div></div>

<div class="sec">
<h3>水量平衡：蒸發、排放、飄水、補水</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>蒸發量 E</h4><p>約 80–90% 的排熱靠蒸發帶走，水的汽化熱約 2,400 kJ/kg。經驗值：每 1 K Range 約蒸發循環水量的 0.15–0.17%。</p><div class="eq">E ≈ 0.85 × Q[kW] / 2,430 × 3,600 [kg/h]</div></div>
<div class="lc" style="--c:var(--warn)"><h4>排放量 B</h4><p>為了把濃縮倍數控制在設定值，需連續或依導電度排放。</p><div class="eq">B = E / (COC − 1) − D</div></div>
<div class="lc" style="--c:var(--mix)"><h4>補水量 M</h4><p>補水管與補水箱依最大補水量設計，並考慮停電後重新啟動的瞬時補水。</p><div class="eq">M = E + B + D；飄水 D 約為循環水量的 0.001–0.005%（有除霧器）</div></div>
</div></div>

<div class="sec">
<h3>補水量怎麼算：從排熱量一路算到每天幾噸</h3>
<p class="lead">沿用上面「算一次給你看」的例子：循環水 800 m³/h、Range 5 K、排熱約 4,651 kW、COC 5。先看水和鹽分各從哪裡進出，再一步步算。</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 640 360" style="width:100%;min-width:520px;height:auto" role="img" aria-label="冷卻水塔水量平衡：蒸發 E 5.86 t/h 只帶走水；飄水 D 0.016 t/h 與排放 B 1.45 t/h 帶走濃縮 5 倍的鹽分；補水 M 7.32 t/h 帶進 1 倍鹽分；循環水 800 m³/h 經冷凝器回塔頂">
  <defs><marker id="twb-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker></defs>
  <path d="M250 90H390L405 250H235Z" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <ellipse cx="320" cy="86" rx="46" ry="7" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
  <g stroke="var(--cold)" stroke-width="1.2" stroke-dasharray="2 6"><path d="M275 110V200"/><path d="M300 110V200"/><path d="M325 110V200"/><path d="M350 110V200"/><path d="M375 110V200"/></g>
  <path d="M237 212H403L405 250H235Z" fill="var(--cold)" fill-opacity=".35"/>
  <text x="320" y="232" font-size="11.5" font-weight="700" fill="var(--cold)" text-anchor="middle">集水盆：鹽分濃縮 5 倍</text>
  <text x="320" y="160" font-size="11" fill="var(--mute)" text-anchor="middle">淋水填料</text>
  <path d="M320 78V26" stroke="var(--hot)" stroke-width="3" color="var(--hot)" marker-end="url(#twb-ar)"/>
  <text x="332" y="30" font-size="12" font-weight="700" fill="var(--hot)">蒸發 E 5.86 t/h</text>
  <text x="332" y="46" font-size="10.5" fill="var(--mute)">只有水變成水蒸氣，鹽分全部留下</text>
  <path d="M392 100L452 70" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="4 3" color="var(--warn)" marker-end="url(#twb-ar)"/>
  <text x="458" y="70" font-size="11" font-weight="700" fill="var(--warn)">飄水 D 0.016 t/h</text>
  <text x="458" y="85" font-size="10.5" fill="var(--mute)">小水滴被風帶走，帶鹽</text>
  <path d="M405 236H600" stroke="var(--warn)" stroke-width="3" color="var(--warn)" marker-end="url(#twb-ar)"/>
  <text x="420" y="227" font-size="12" font-weight="700" fill="var(--warn)">排放 B 1.45 t/h</text>
  <text x="420" y="254" font-size="10.5" fill="var(--mute)">排掉濃縮水（鹽 5 倍）</text>
  <path d="M30 330H330V254" fill="none" stroke="var(--ok)" stroke-width="3" color="var(--ok)" marker-end="url(#twb-ar)"/>
  <text x="40" y="321" font-size="12" font-weight="700" fill="var(--ok)">補水 M 7.32 t/h（市水，鹽 1 倍）</text>
  <text x="40" y="348" font-size="10.5" fill="var(--mute)">M ＝ E ＋ B ＋ D</text>
  <path d="M260 250V292H150V100H244" fill="none" stroke="var(--brand)" stroke-width="2.4" color="var(--brand)" marker-end="url(#twb-ar)"/>
  <rect x="122" y="170" width="56" height="44" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.6"/>
  <text x="150" y="190" font-size="10.5" fill="var(--brand)" text-anchor="middle">冰水機</text><text x="150" y="205" font-size="10.5" fill="var(--brand)" text-anchor="middle">冷凝器</text>
  <text x="114" y="250" font-size="10.5" fill="var(--brand)" text-anchor="end">循環水</text><text x="114" y="265" font-size="10.5" fill="var(--brand)" text-anchor="end">800 m³/h</text>
  <g font-size="11"><text x="420" y="290" font-weight="700" fill="var(--ink)">鹽分進 ＝ 鹽分出</text><text x="420" y="307" fill="var(--mute)">M × 1 ＝（B ＋ D）× 5</text><text x="420" y="324" fill="var(--mute)">7.32 × 1 ≈ 1.46 × 5</text></g>
</svg></div><p class="hint">蒸發 E 由排熱量決定，COC 決定要排掉多少濃縮水，補水 M 是三者加總。</p></div>
<div class="doc">
<p><b>五步算出補水量</b></p>
<ol class="flow">
<li><b>排熱量 Q</b><code>Q ＝ 1.163 × 800 × 5 ≈ 4,651 kW</code>。冰水機冷量加壓縮機耗電，不是只有冷量。</li>
<li><b>蒸發量 E</b>假設 85% 的熱靠蒸發帶走 <span class="tag">經驗值</span>，水的汽化熱約 2,430 kJ/kg：<code>E ＝ 0.85 × 4,651 ÷ 2,430 × 3,600 ≈ 5,860 kg/h</code>，約為循環水量的 0.73%。</li>
<li><b>飄水 D</b>開放式塔、有除霧器，取循環水量的 0.002% <span class="tag">依型錄</span>：<code>800 t/h × 0.002% ≈ 16 kg/h</code>。量很小，但它也帶走鹽分，要寫進平衡式。</li>
<li><b>排放量 B</b>鹽分進出要平衡：<code>B ＝ E ÷（COC − 1）− D ＝ 5,860 ÷ 4 − 16 ≈ 1,450 kg/h</code>。</li>
<li><b>補水量 M</b><code>M ＝ E ＋ B ＋ D ≈ 7,320 kg/h ≈ 7.3 t/h</code>，滿載一天約 176 噸。</li>
</ol>
<p><b>為什麼 B ＝ E ÷（COC − 1）</b></p>
<ul>
<li>COC 是循環水濃度除以補水濃度。補水帶進的鹽分 ＝ M × 1，排放和飄水帶走的鹽分 ＝（B ＋ D）× COC。</li>
<li>兩邊相等，再把 M ＝ E ＋ B ＋ D 代進去：<code>E ＋ B ＋ D ＝ COC ×（B ＋ D）</code> → <code>B ＋ D ＝ E ÷（COC − 1）</code>。</li>
<li>所以 <b>M ＝ E × COC ÷（COC − 1）</b>。只要知道蒸發量和 COC，就能直接算出補水量。</li>
</ul>
</div>

<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 300" style="width:100%;min-width:500px;height:auto" role="img" aria-label="補水量與 COC 的關係：E 固定 5.86 t/h，COC 2 時補水 11.7 t/h，COC 3 時 8.8，COC 5 時 7.3，COC 8 時 6.7；COC 越高越接近只補蒸發量">
${(()=>{const E=5.86,X=c=>70+(c-2)/8*480,Y=m=>250-m/12*195;let s='';
s+='<rect x="'+X(6)+'" y="40" width="'+(X(10)-X(6))+'" height="210" fill="var(--warn)" fill-opacity=".08"/>';
s+='<text x="'+(X(8))+'" y="58" font-size="11" fill="var(--warn)" text-anchor="middle">再提高 COC 省很少，結垢風險變大</text>';
for(let m=0;m<=12;m+=3){s+='<path d="M70 '+Y(m)+'H550" stroke="var(--line)" stroke-width="1"/><text x="62" y="'+(Y(m)+4)+'" font-size="10.5" fill="var(--mute)" text-anchor="end">'+m+'</text>';}
for(let c=2;c<=10;c++){s+='<text x="'+X(c)+'" y="268" font-size="10.5" fill="var(--mute)" text-anchor="middle">'+c+'</text>';}
s+='<text x="310" y="290" font-size="11" fill="var(--mute)" text-anchor="middle">濃縮倍數 COC</text><text x="20" y="26" font-size="11" fill="var(--mute)">補水 M（t/h）</text>';
s+='<path d="M70 '+Y(E)+'H550" stroke="var(--hot)" stroke-dasharray="5 4" stroke-width="1.4"/><text x="548" y="'+(Y(E)+16)+'" font-size="10.5" fill="var(--hot)" text-anchor="end">下限：只剩蒸發 E 5.86</text>';
let p='';for(let c=2;c<=10.001;c+=0.1){p+=(p?'L':'M')+X(c).toFixed(1)+' '+Y(E*c/(c-1)).toFixed(1);}
s+='<path d="'+p+'" fill="none" stroke="var(--ok)" stroke-width="2.6"/>';
[[2,'11.7'],[3,'8.8'],[5,'7.3'],[8,'6.7']].forEach(([c,t])=>{s+='<circle cx="'+X(c)+'" cy="'+Y(E*c/(c-1))+'" r="4" fill="var(--ok)"/><text x="'+(X(c)+(c===2?10:8))+'" y="'+(Y(E*c/(c-1))-(c===2?-4:8))+'" font-size="11" font-weight="700" fill="var(--ok)">'+t+'</text>';});
s+='<path d="M'+X(3)+' 222H'+X(5)+'" stroke="var(--brand)" stroke-width="1.4"/><text x="'+((X(3)+X(5))/2)+'" y="216" font-size="10.5" fill="var(--brand)" text-anchor="middle">COC 3→5 省 1.5 t/h</text>';
s+='<path d="M'+X(5)+' 238H'+X(8)+'" stroke="var(--brand)" stroke-width="1.4"/><text x="'+((X(5)+X(8))/2)+'" y="232" font-size="10.5" fill="var(--brand)" text-anchor="middle">COC 5→8 只再省 0.6 t/h</text>';
return s;})()}
</svg></div><p class="hint">曲線是 M ＝ E × COC ÷（COC − 1），E 固定 5.86 t/h。COC 從 2 拉到 5 很有感，再往上效益越來越小。</p></div>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>COC</th><th>排放 B（t/h）</th><th>補水 M（t/h）</th><th>滿載一天（噸）</th><th>補水 ÷ 循環水</th></tr></thead>
<tbody>
<tr><td>3</td><td>2.9</td><td>8.8</td><td>211</td><td>1.10%</td></tr>
<tr><td>4</td><td>1.9</td><td>7.8</td><td>188</td><td>0.98%</td></tr>
<tr><td><b>5</b></td><td><b>1.45</b></td><td><b>7.3</b></td><td><b>176</b></td><td><b>0.92%</b></td></tr>
<tr><td>6</td><td>1.2</td><td>7.0</td><td>169</td><td>0.88%</td></tr>
<tr><td>8</td><td>0.8</td><td>6.7</td><td>161</td><td>0.84%</td></tr>
</tbody></table></div>
<p class="src">本頁算例，D 以 16 kg/h 計。</p>
<p><b>COC 能拉到多少，由水質決定</b></p>
<ul>
<li>現場用導電度量：<code>COC ≈ 循環水導電度 ÷ 補水導電度</code>。例如補水 300 µS/cm、水處理商訂的循環水上限 1,500 µS/cm，COC 就是 5 <span class="tag est">⚠ 示意數字，上限依水處理商</span>。</li>
<li>真正卡住的常是矽、鈣硬度、氯離子其中一項先到上限。補水水質差（例如地下水、矽高）時，COC 可能只能 3；改用軟水或 RO 水可以拉高，但多了前處理的廢水和耗電。</li>
<li>用排放錶和補水錶可以反算：<code>COC ≈ M ÷（B ＋ D）</code>。和導電度算出來差很多，通常是有漏水、溢流或飄水異常。</li>
</ul>
<p><b>設計用尖峰，帳單用年平均</b></p>
<ul>
<li>上面 7.3 t/h 是夏季設計點、滿載的尖峰值。補水管、補水泵、補給水箱都用這個值。</li>
<li>過渡季和冬季排熱少、蒸發比例也降低，年平均補水量會明顯小於尖峰 × 8,760 h。算年用水量或 WUE 要用逐時氣象模擬，不要用尖峰值直接乘。</li>
<li>快速估算：每 1 K Range 蒸發約循環水量 0.15–0.17% <span class="tag">經驗值</span>，Range 5 K 約 0.75–0.85%，再乘 COC ÷（COC − 1）。</li>
</ul>
</div>
<div class="trap">
  <div><b>錯誤</b>補水量直接取「循環水量的 1%」或「蒸發量」，沒有依 COC 算排放量。</div>
  <div><b>後果</b>COC 3 的水質卻用 1% 算，實際要 1.1%；只算蒸發量則少了 20–33%，補水管和補給水箱都會偏小。</div>
  <div><b>正確</b>先用排熱量算 E，再用水處理商訂的 COC 算 M ＝ E × COC ÷（COC − 1）。</div>
</div>
</div>

<div class="sec">
<h3>補給水箱：存多少、怎麼接、水位怎麼設</h3>
<p class="lead">市水停水時，冷卻水塔還是要繼續蒸發，冰水機才不會跳機。補給水箱就是讓冷卻水塔在沒有市水時還能撐住的存水。</p>
<div class="call memo"><b>要撐多久，先查設計基準</b>Uptime Institute《Tier Standard: Topology》對蒸發式冷卻的補水要求：在 N 負載下，現場儲水要能供應 12 小時；Tier II 以上還要求任何一座儲水設施隔離維修時，仍有 12 小時 <span class="tag est">⚠ 以最新版原文為準</span>。實際小時數依業主規範，有的案子要求更長。</div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 640 350" style="width:100%;min-width:520px;height:auto" role="img" aria-label="補水系統示意：市水經空氣間隙進入分 A、B 兩格的補給水箱，水箱有 HH 溢流、H 停止進水、L 低水位警報、LL 泵浦停機四條水位；補水泵一用一備，經過濾器與補水錶送到屋頂冷卻水塔集水盆的液位控制閥">
  <defs><marker id="twt-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="currentColor"/></marker></defs>
  <path d="M20 60H150V78" fill="none" stroke="var(--cold)" stroke-width="2.4"/>
  <text x="20" y="50" font-size="11.5" font-weight="700" fill="var(--cold)">市水</text>
  <text x="58" y="50" font-size="10" fill="var(--mute)">（進水閥：L 開、H 關）</text>
  <text x="158" y="80" font-size="10" fill="var(--mute)">空氣間隙</text>
  <rect x="100" y="92" width="200" height="190" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <path d="M200 92V282" stroke="var(--ink)" stroke-width="1.6"/>
  <rect x="101" y="125" width="198" height="156" fill="var(--cold)" fill-opacity=".18"/>
  <rect x="101" y="258" width="198" height="23" fill="var(--mute)" fill-opacity=".22"/>
  <g stroke-dasharray="5 4" stroke-width="1.3"><path d="M100 108H300" stroke="var(--hot)"/><path d="M100 125H300" stroke="var(--ok)"/><path d="M100 220H300" stroke="var(--warn)"/><path d="M100 258H300" stroke="var(--hot)"/></g>
  <g font-size="10.5" text-anchor="end"><text x="94" y="112" fill="var(--hot)">HH 溢流</text><text x="94" y="129" fill="var(--ok)">H 停止進水</text><text x="94" y="224" fill="var(--warn)">L 警報</text><text x="94" y="262" fill="var(--hot)">LL 泵停機</text><text x="94" y="279" fill="var(--mute)">吸不到的水</text></g>
  <text x="150" y="180" font-size="12" font-weight="700" fill="var(--cold)" text-anchor="middle">A 格</text><text x="250" y="180" font-size="12" font-weight="700" fill="var(--cold)" text-anchor="middle">B 格</text>
  <text x="200" y="300" font-size="10.5" fill="var(--mute)" text-anchor="middle">一格清洗時，另一格照常供水</text>
  <path d="M300 270H340" stroke="var(--ok)" stroke-width="2.4"/>
  <path d="M340 245V295" stroke="var(--ok)" stroke-width="2.4"/>
  <path d="M340 245H380M340 295H380" stroke="var(--ok)" stroke-width="2.4"/>
  <circle cx="392" cy="245" r="12" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/><circle cx="392" cy="295" r="12" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="392" y="226" font-size="10.5" fill="var(--ok)" text-anchor="middle">P1 運轉</text><text x="392" y="322" font-size="10.5" fill="var(--ok)" text-anchor="middle">P2 備用</text>
  <path d="M404 245H430M404 295H430V140" fill="none" stroke="var(--ok)" stroke-width="2.4"/>
  <rect x="421" y="190" width="18" height="22" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="446" y="200" font-size="10.5" fill="var(--ok)">過濾器</text>
  <circle cx="430" cy="160" r="8" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="446" y="164" font-size="10.5" font-weight="700" fill="var(--brand)">補水錶（記 M）</text>
  <path d="M430 140V70H492" fill="none" stroke="var(--ok)" stroke-width="2.4" color="var(--ok)" marker-end="url(#twt-ar)"/>
  <path d="M330 118H640" stroke="var(--mute)" stroke-width="1.2" stroke-dasharray="2 4"/><text x="600" y="132" font-size="10" fill="var(--mute)" text-anchor="end">屋頂樓板</text>
  <path d="M520 20H600L610 110H510Z" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M513 82H607L610 110H510Z" fill="var(--cold)" fill-opacity=".35"/>
  <text x="560" y="50" font-size="11" fill="var(--ink)" text-anchor="middle">冷卻水塔</text>
  <text x="560" y="100" font-size="10" fill="var(--cold)" text-anchor="middle">集水盆</text>
  <path d="M492 64L504 76M492 76L504 64" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="436" y="60" font-size="10" fill="var(--ok)">液位控制閥</text>
  <path d="M610 100H634V160" fill="none" stroke="var(--warn)" stroke-width="2"/>
  <circle cx="634" cy="170" r="6" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="626" y="196" font-size="10.5" fill="var(--warn)" text-anchor="end">排放錶（記 B）</text>
</svg></div><p class="hint">補水錶和排放錶要分開裝：用來反算 COC，也是 WUE 的用水量資料來源。</p></div>
<div class="doc">
<p><b>補給水箱五步定大小（沿用上例 M ＝ 7.32 t/h，要求 12 h）</b></p>
<ol class="flow">
<li><b>需要的有效水量</b><code>7.32 t/h × 12 h ≈ 88 m³</code>。用尖峰補水量，不要用年平均。</li>
<li><b>加上吸不到的水和頂部空間</b>吸水口以下有一段水泵抽不到，溢流口以上要留空間。有效容量約占總容積 80–85% <span class="tag">經驗值</span>：<code>88 ÷ 0.85 ≈ 104 m³</code>。</li>
<li><b>分格或分座</b>一座分 A、B 兩格，清洗時至少還有一半能用。若業主要求「任一座隔離仍有 12 h」，每一格（或每一座）都要有 88 m³ 有效容量，總容積約 <b>2 × 104 ≈ 208 m³</b>，是只看總量時的 2 倍。</li>
<li><b>放在哪裡</b>約 104–208 t 的水，通常放在地面或地下，由補水泵送上屋頂。要放在屋頂，結構荷重要先請結構確認。</li>
<li><b>水質與水齡</b>水箱裡的水每天要被用掉一輪左右，不要變成死水。進水口和出水口放在對角、加蓋避光、通氣口加防蟲網，防止藻類和退伍軍人菌。</li>
</ol>
</div>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 300" style="width:100%;min-width:500px;height:auto" role="img" aria-label="市水停水後補給水箱有效水量下降：正常排放時每小時用 7.32 m³，12 小時用完；暫停排放只補蒸發每小時 5.87 m³，可撐 15 小時；L 警報設在剩 25% 時，分別在第 9 與第 11.2 小時">
${(()=>{const X=h=>70+h/16*480,Y=v=>250-v/88*200;let s='';
for(let v=0;v<=88;v+=22){s+='<path d="M70 '+Y(v)+'H550" stroke="var(--line)" stroke-width="1"/><text x="62" y="'+(Y(v)+4)+'" font-size="10.5" fill="var(--mute)" text-anchor="end">'+v+'</text>';}
for(let h=0;h<=16;h+=2){s+='<text x="'+X(h)+'" y="268" font-size="10.5" fill="var(--mute)" text-anchor="middle">'+h+'</text>';}
s+='<text x="310" y="290" font-size="11" fill="var(--mute)" text-anchor="middle">市水停水後經過的時間（h）</text><text x="20" y="34" font-size="11" fill="var(--mute)">水箱有效水量（m³）</text>';
s+='<path d="M70 '+Y(22)+'H550" stroke="var(--warn)" stroke-dasharray="5 4" stroke-width="1.4"/><text x="548" y="'+(Y(22)-6)+'" font-size="10.5" fill="var(--warn)" text-anchor="end">L 警報：剩 25%，叫水車</text>';
s+='<path d="M'+X(0)+' '+Y(88)+'L'+X(12.02)+' '+Y(0)+'" stroke="var(--hot)" stroke-width="2.6"/>';
s+='<path d="M'+X(0)+' '+Y(88)+'L'+X(15)+' '+Y(0)+'" stroke="var(--ok)" stroke-width="2.6"/>';
s+='<circle cx="'+X(9.02)+'" cy="'+Y(22)+'" r="4" fill="var(--hot)"/><circle cx="'+X(11.24)+'" cy="'+Y(22)+'" r="4" fill="var(--ok)"/>';
s+='<text x="'+X(11.3)+'" y="'+(Y(0)-4)+'" font-size="11" font-weight="700" fill="var(--hot)" text-anchor="end">12 h 用完</text>';
s+='<text x="'+(X(15)+6)+'" y="'+(Y(0)-8)+'" font-size="11" font-weight="700" fill="var(--ok)">15 h</text>';
s+='<text x="'+X(3.2)+'" y="'+Y(76)+'" font-size="11" fill="var(--hot)">正常排放：每小時 7.32 m³</text>';
s+='<text x="'+X(6.6)+'" y="'+Y(66)+'" font-size="11" fill="var(--ok)">暫停排放：每小時 5.87 m³</text>';
return s;})()}
</svg></div><p class="hint">L 警報設在剩 25% 是示意 <span class="tag est">⚠ 依維運程序</span>；重點是警報要早到，留時間叫水車或切換備援水源。</p></div>
<div class="doc">
<p><b>停水時暫停排放，可以多撐一點</b></p>
<ul>
<li>暫停排放後只補蒸發和飄水：<code>88 ÷（5.86 ＋ 0.016）≈ 15 h</code>，多撐約 3 小時。</li>
<li>代價是 COC 一路往上，幾小時內還好，長時間會結垢。這是緊急程序，要在水處理計畫裡寫好可以停多久，<b>不能拿來當設計儲量</b>。</li>
</ul>
<p><b>補水泵和補水管</b></p>
<ul>
<li><b>流量</b>＝尖峰補水量 ＋ 回填需求。例如集水盆清洗後要回填 20 m³、希望 2 小時內補回 <span class="tag est">⚠ 假設，依維運需求</span>：<code>7.32 ＋ 20 ÷ 2 ≈ 17.3 → 取 18 m³/h</code>，一用一備。</li>
<li><b>管徑</b>18 m³/h、DN65 流速約 1.5 m/s，在一般給水管常用範圍內。</li>
<li><b>揚程</b>＝水箱低水位到屋頂補水閥的高差 ＋ 管路損失 ＋ 液位控制閥需要的進口壓力（看型錄）。例如屋頂高 30 m、管損 4 m、閥 10 m，約 44 m <span class="tag est">⚠ 示意</span>。</li>
<li><b>停電</b>補水泵要接在冷卻系統同一級的備用電源上，否則停電時冷卻水塔有發電機、補水泵卻沒電，水箱再大也送不上去。</li>
</ul>
<p><b>集水盆和補給水箱的水位，各自的用途</b></p>
<div class="scroll"><table class="stack">
<thead><tr><th>位置</th><th>水位</th><th>做什麼</th></tr></thead>
<tbody>
<tr><td>集水盆</td><td>溢流口</td><td>最後防線，溢流就代表補水閥沒關或停泵回流太多</td></tr>
<tr><td>集水盆</td><td>正常運轉水位</td><td>液位控制閥維持的水位，要預留停泵時管路回流的空間</td></tr>
<tr><td>集水盆</td><td>低水位警報、低低水位</td><td>警報通知；低低水位停冷卻水泵，防止吸入渦流與空氣</td></tr>
<tr><td>補給水箱</td><td>H／L</td><td>市水進水閥在 L 開、H 關</td></tr>
<tr><td>補給水箱</td><td>L 警報</td><td>表示市水沒有補進來，開始計時、通知備援水源</td></tr>
<tr><td>補給水箱</td><td>LL</td><td>停補水泵，防止乾轉</td></tr>
</tbody></table></div>
</div>
<div class="trap">
  <div><b>錯誤</b>補給水箱只算總容積，沒有扣吸不到的水，也沒有考慮一格清洗時的容量。</div>
  <div><b>後果</b>帳面上 12 h，實際能用的只有 10 h 左右；清洗其中一格時只剩一半，等於沒有備援。</div>
  <div><b>正確</b>先算有效容量（M 尖峰 × 小時數），再除以有效比例，並依業主規範確認是「總共 12 h」還是「任一格隔離仍有 12 h」。</div>
</div>
<div class="recall"><p>COC 從 5 提高到 8，補水量大概少多少？為什麼不一直拉高？</p><div>M ＝ E × COC ÷（COC − 1），本例從 7.3 降到 6.7 t/h，只少約 8%。COC 越高越接近只補蒸發量，省水效益越來越小，但結垢、腐蝕的風險和加藥量會增加，上限由水質決定。</div></div>
<div class="recall"><p>補給水箱要存 12 小時，用的是哪個補水量？還要多算哪些？</p><div>用夏季設計點滿載的尖峰補水量。除了有效水量，還要加吸水口以下吸不到的水和頂部空間；若要求任一格隔離仍有 12 h，每一格都要有完整的有效容量。補水泵也要有備用電源。</div></div>
</div>

<div class="sec">
<h3>控制與冬季運轉</h3>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>風扇變頻與台數</h4><p>同一總風量下，多台低速比少台高速省電（風扇功率約與轉速三次方成正比）。冷卻水溫設定值可隨濕球浮動（濕球 + 固定 Approach），讓冰水機與水塔整體耗電最低。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>最低出水溫度</h4><p>冬季濕球低，水塔能把水冷到很低，但冰水機需要最低冷凝壓力。以風扇降速、停台、旁通閥（回水直接流回集水盆）維持出水溫度不低於原廠下限，詳見冰水機章節。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>防凍</h4><p>開放式：集水盆電熱器、停機時排空外露管、避免低流量下部分填料結冰。密閉式：停噴淋做乾式運轉、盤管使用防凍液，或停機自動排空。</p></div>
</div></div>

<div class="sec">
<h3>現場排查</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>先看什麼</th><th>常見原因</th><th>處置</th></tr></thead>
<tbody>
<tr><td><b>出水溫度偏高、Approach 變大</b></td><td>實測進風濕球、風扇電流、各塔進出水溫度</td><td>填料堵塞或破損、布水盤 / 噴嘴堵塞、風扇皮帶打滑或葉片角度錯、熱風再循環</td><td>清洗填料與布水、檢查風扇、量測進風濕球是否被排氣抬高</td></tr>
<tr><td><b>各塔水量不均</b></td><td>各塔布水盤水位、平衡閥開度</td><td>平衡管未設或太小、進水閥未調、單塔停機但水閥未關</td><td>設平衡管、做水量平衡、停機塔的進水閥連鎖關閉</td></tr>
<tr><td><b>集水盆溢流或缺水</b></td><td>停機時水位、補水閥、平衡管</td><td>停泵時管內水回流、浮球故障、多塔水位不平衡</td><td>檢討回流量與集水盆容量、改電子液位補水、設平衡管</td></tr>
<tr><td><b>飄水大、白煙</b></td><td>除霧器、風速</td><td>除霧器缺損或裝反、風量過大；冬季白煙為正常冷凝</td><td>更換除霧器；白煙敏感場所可選消白煙型</td></tr>
<tr><td><b>結垢、腐蝕、藻類</b></td><td>導電度、pH、藥劑濃度、排放紀錄</td><td>COC 太高、排放不足、加藥中斷、日照集水盆</td><td>調整排放設定、檢查水質處理設備、遮光、定期退伍軍人菌檢測</td></tr>
<tr><td><b>振動與噪音</b></td><td>振動開關、軸承溫度、減速機油位</td><td>葉片不平衡、軸承磨損、變頻器共振頻率</td><td>動平衡、更換軸承、變頻器設跳頻帶</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>配置要點</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>熱風再循環</h4><p>排出的濕熱空氣被吸回進風口，等於進風濕球升高。塔與塔、塔與牆之間要留足進風距離，排風口最好高於周邊牆面；多台並排時注意風向。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>周邊排氣與干擾</h4><p>避開廚房、鍋爐、製程排氣口與發電機排氣；也要避免水塔飄水被空調外氣口吸入（退伍軍人菌風險）。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>液冷高溫水系統</h4><p>液冷 W40–W45 等高溫水系統，冷卻水溫可遠高於濕球，可改用乾式冷卻塔（以乾球為極限、零水耗）或絕熱噴霧式冷卻塔；仍需蒸發冷卻時，密閉式可保持 FWS 迴路乾淨，或以開放式加熱交換器隔離。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>排熱要含壓縮機功率；進風濕球要加再循環裕度；Approach 依全系統全年耗電決定；多塔要設平衡管</td><td><a href="#tower/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>核對濕球裕度和排熱量；分清楚 CTI 認證和 ATC-105 現場測試；進水壓力要回饋給水泵計算</td><td><a href="#tower/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>動火作業要在裝填料前做完；集水盆要水平；沖洗時冷凝器要旁通；新鍍鋅塔要鈍化</td><td><a href="#tower/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>先確認風扇轉向和共振跳頻；ATC-105 熱性能 ≥ 100%；驗證停用 cell 連鎖和平衡管水位</td><td><a href="#tower/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>用進風口實測濕球看 Approach 趨勢；依 ASHRAE 188 管理退伍軍人菌；低載時關部分 cell</td><td><a href="#tower/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冷卻水塔的出水溫度，可以降到比外氣濕球還低嗎？</p><div>不行。蒸發冷卻的極限就是濕球溫度，出水只能逼近它。</div></div>
<div class="recall"><p>選冷卻水塔時，排熱量要怎麼算？</p><div>冰水機冷量加上壓縮機的輸入功率。只算冷量，塔會小 15–20%。</div></div>
<div class="recall"><p>同樣工況下 Approach 慢慢變大，可能是什麼原因？</p><div>填料堵塞、布水不均、風扇轉速或皮帶問題，或是進風濕球因為再循環變高。要用進風口的實測濕球來判斷。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>冷卻水塔靠蒸發排熱，極限是外氣濕球溫度。</li>
<li>Range 由排熱量和水量決定，Approach 代表塔的大小。</li>
<li>排熱量要加上壓縮機功率；進風濕球要加再循環裕度。</li>
<li>風扇耗電和轉速三次方成正比，低載時降頻很省電。</li>
<li>開放式要管水質和退伍軍人菌；密閉式主迴路乾淨。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const CPW=4.186,N=0.6,LGd=1.2,WBd=28,Rd=5,Ad=4;
const hs=t=>H(t,Ws(t));
const ntu=(to,ti,lg,ha)=>{const R=ti-to;let s=0;for(const x of [.1,.4,.6,.9]){const T=to+R*x,d=hs(T)-(ha+lg*CPW*(T-to));if(d<=0)return Infinity;s+=1/d}return CPW*R/4*s};
const Cd=ntu(WBd+Ad,WBd+Ad+Rd,LGd,hs(WBd))*LGd**N;
let tt='open';
function solve(wb,L,wf,fan,type){ // returns {to,ti,R,lg,ha}
  const lg=LGd*wf/Math.max(fan,.05),R=Rd*L/wf,ha=hs(wb);
  const C=type==='closed'?Cd*0.8:Cd,need=C*lg**-N;
  let lo=wb+0.02,hi=wb+60;
  for(let i=0;i<70;i++){const m=(lo+hi)/2,v=ntu(m,m+R,lg,ha);if(v>need)lo=m;else hi=m}
  let to=(lo+hi)/2;const tsp=to;if(type==='closed')to+=1.6*L/Math.sqrt(wf);
  return{to,ti:to+R,R,lg,ha,tsp,need}}
function run(){
  const wb=+$('tw-wb').value,ld=+$('tw-ld').value,wf=+$('tw-wf').value,fan=+$('tw-fan').value,q=+$('tw-q').value,coc=+$('tw-coc').value;
  out('tw-o1',f(wb)+' °C');out('tw-o2',ld+' %');out('tw-o3',wf+' %');out('tw-o4',fan+' %');out('tw-o5',q.toLocaleString()+' m³/h');out('tw-o6',f(coc)+' 倍');
  const L=ld/100,r=solve(wb,L,wf/100,fan/100,tt),A=r.to-wb,eff=r.R/(r.R+A);
  const mw=q*wf/100*1000/3600,Q=mw*CPW*r.R,E=0.85*Q/2430*3600,D=q*wf/100*1000*(tt==='closed'?0.00001:0.00002),B=Math.max(0,E/(coc-1)-D),M=E+B+D;
  const fanP=(fan/100)**3*100;
  $('tw-res').innerHTML=ro([['出水溫度',f(r.to),'°C'],['Approach',f(A),'K']])+kv([['進水溫度',f(r.ti),'°C'],['Range',f(r.R),'K'],['有效度',f(eff,2),''],['排熱量',Math.round(Q).toLocaleString(),'kW'],['L/G',f(r.lg,2),''],['風扇耗電（相對全速）',f(fanP,0),'%'],['蒸發量 E',Math.round(E).toLocaleString(),'kg/h'],['排放量 B',Math.round(B).toLocaleString(),'kg/h'],['補水量 M',Math.round(M).toLocaleString(),'kg/h']])+
   (tt==='closed'?`<p class="note">密閉式：噴淋水出水約 ${f(r.tsp)}°C，盤管再多約 ${f(r.to-r.tsp)} K 溫差，製程水出水 ${f(r.to)}°C。此為同尺寸塔體比較，實務會選較大的密閉式塔體以達到相同 Approach。</p>`:'')+
   (r.to>33.5?`<div class="alert bad">冷卻水出水 ${f(r.to)}°C 高於冰水機設計 32°C，主機高壓與耗電上升；請檢查濕球、風量與填料，或增開水塔。</div>`:r.to<18?`<div class="alert mid">出水只有 ${f(r.to)}°C，可能低於冰水機最低冷凝水溫，需風扇降速、停台或旁通維持下限。</div>`:`<div class="alert ok">出水溫度在冰水機正常運轉範圍。</div>`);
  drawMk(wb,r);drawPc(L,wf/100,fan/100,wb,r.to);
}
function drawMk(wb,r){
  const tmin=Math.floor(wb-3),tmax=Math.ceil(r.ti+4),hmin=Math.floor((r.ha-15)/10)*10,hmax=Math.ceil((hs(tmax)+5)/10)*10;
  const x0=60,x1=600,y0=370,y1=20,X=t=>x0+(t-tmin)/(tmax-tmin)*(x1-x0),Y=h=>y0-(h-hmin)/(hmax-hmin)*(y0-y1);
  let s='';
  for(let t=Math.ceil(tmin/2)*2;t<=tmax;t+=2)s+=`<line x1="${X(t)}" x2="${X(t)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(t)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${t}</text>`;
  const hstep=(hmax-hmin)>120?20:10;
  for(let h=hmin;h<=hmax;h+=hstep)s+=`<line x1="${x0}" x2="${x1}" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Y(h)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${h}</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">水溫 (°C)</text><text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">空氣焓 (kJ/kg')</text>`;
  // driving force polygon
  const top=[],bot=[];const to=tt==='closed'?r.tsp:r.to,ti=to+r.R;
  for(let i=0;i<=20;i++){const T=to+r.R*i/20;top.push([X(T),Y(hs(T))]);bot.push([X(T),Y(r.ha+r.lg*CPW*(T-to))])}
  s+=`<path d="M${top.map(p=>p.join(' ')).join('L')}L${bot.reverse().map(p=>p.join(' ')).join('L')}Z" fill="var(--cold)" fill-opacity=".14"/>`;
  const sc=[];for(let T=tmin;T<=tmax;T+=.25)sc.push([X(T),Y(hs(T))]);
  s+=`<path d="M${sc.map(p=>p.join(' ')).join('L')}" fill="none" stroke="var(--cold)" stroke-width="2.6"/>`;
  s+=`<text x="${X(tmax)-4}" y="${Y(hs(tmax))+18}" text-anchor="end" font-size="12.5" font-weight="700" fill="var(--cold)">飽和空氣焓 hs(水溫)</text>`;
  const hb=r.ha+r.lg*CPW*r.R;
  s+=`<line x1="${X(wb)}" y1="${Y(r.ha)}" x2="${X(to)}" y2="${Y(r.ha)}" stroke="var(--wb)" stroke-dasharray="5 4" stroke-width="1.6"/>`;
  s+=`<line x1="${X(to)}" y1="${Y(r.ha)}" x2="${X(ti)}" y2="${Y(hb)}" stroke="var(--h)" stroke-width="3.4"/>`;
  const dot=(t,h,c,l,dx,dy,a)=>`<circle cx="${X(t)}" cy="${Y(h)}" r="6" fill="${c}" stroke="var(--bg)" stroke-width="2"/><text x="${X(t)+dx}" y="${Y(h)+dy}" text-anchor="${a}" font-size="12.5" font-weight="700" fill="${c}" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${l}</text>`;
  s+=dot(wb,r.ha,'var(--wb)',`進風 WB ${f(wb)}°C`,-8,-10,'end');
  s+=dot(to,r.ha,'var(--h)',`出水 ${f(to)}°C`,8,-10,'end');
  s+=dot(ti,hb,'var(--hot)',`進水 ${f(ti)}°C · 出風空氣`,10,18,'start');
  s+=`<line x1="${X(wb)}" x2="${X(to)}" y1="${y0-10}" y2="${y0-10}" stroke="var(--ink)" stroke-width="1.6"/><text x="${(X(wb)+X(to))/2}" y="${y0-16}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Approach ${f(to-wb)}</text>`;
  s+=`<line x1="${X(to)}" x2="${X(ti)}" y1="${y0-10}" y2="${y0-10}" stroke="var(--hot)" stroke-width="1.6"/><text x="${(X(to)+X(ti))/2}" y="${y0-16}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">Range ${f(r.R)}</text>`;
  const tm=to+r.R*.4;s+=`<text text-anchor="middle" x="${X(tm)}" y="${(Y(hs(tm))+Y(r.ha+r.lg*CPW*(tm-to)))/2+4}" font-size="12" font-weight="600" fill="var(--cold)">驅動力 hs − ha</text>`;
  $('tw-mk').innerHTML=s;
}
function drawPc(L,wf,fan,wbNow,toNow){
  const x0=60,x1=560,y0=250,y1=20,t0=8,t1=32,T0=10,T1=45,X=t=>x0+(t-t0)/(t1-t0)*(x1-x0),Y=t=>y0-(t-T0)/(T1-T0)*(y0-y1);
  let s='';
  for(let t=t0;t<=t1;t+=4)s+=`<line x1="${X(t)}" x2="${X(t)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(t)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${t}</text>`;
  for(let t=T0;t<=T1;t+=5)s+=`<line x1="${x0}" x2="${x1}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${t}</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">外氣濕球 (°C)</text><text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">出水溫度 (°C)</text>`;
  s+=`<path d="M${X(t0)} ${Y(t0)}L${X(t1)} ${Y(t1)}" stroke="var(--wb)" stroke-dasharray="5 4" fill="none"/><text x="${X(13)}" y="${Y(13)+18}" font-size="12" fill="var(--wb)">出水 = 濕球（不可能達到）</text>`;
  const lines=[[1,'var(--brand)','風扇 100%'],[.6,'var(--v)','60%'],[.3,'var(--mix)','30%']];
  for(const [fn,c,l] of lines){const p=[];for(let w=t0;w<=t1;w+=1)p.push([X(w),Y(solve(w,L,wf,fn,tt).to)]);
    s+=`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${fn===1?2.6:1.8}"/><text x="${p[p.length-1][0]+4}" y="${p[p.length-1][1]+4}" font-size="11.5" font-weight="600" fill="${c}">${l}</text>`}
  if(fan!==1&&fan!==.6&&fan!==.3){const p=[];for(let w=t0;w<=t1;w+=1)p.push([X(w),Y(solve(w,L,wf,fan,tt).to)]);s+=`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--hot)" stroke-width="1.6" stroke-dasharray="4 3"/>`}
  s+=`<line x1="${x0}" x2="${x1}" y1="${Y(32)}" y2="${Y(32)}" stroke="var(--hot)" stroke-dasharray="2 4"/><text x="${x0+6}" y="${Y(32)-5}" font-size="11.5" fill="var(--hot)">冰水機設計冷卻水 32°C</text>`;
  s+=`<circle cx="${X(wbNow)}" cy="${Y(toNow)}" r="7" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/>`;
  $('tw-pc').innerHTML=s;
}
function xsec(){
  const O=`<rect x="70" y="40" width="300" height="200" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <ellipse cx="220" cy="40" rx="70" ry="10" fill="var(--mute)"/><path d="M200 26l20-16 20 16" fill="none" stroke="var(--h)" stroke-width="3"/><text x="250" y="20" font-size="12" fill="var(--h)" font-weight="600">濕熱空氣排出</text>
  <path d="M90 80H350" stroke="var(--hot)" stroke-width="4"/>${[110,150,190,230,270,310].map(x=>`<path d="M${x} 84v10" stroke="var(--hot)" stroke-width="2"/>`).join('')}<text x="90" y="72" font-size="12" font-weight="600" fill="var(--hot)">熱水 37°C 噴灑</text>
  <rect x="90" y="105" width="260" height="70" fill="var(--wb)" fill-opacity=".14" stroke="var(--wb)"/>${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<path d="M${100+i*20} 110l10 30-10 30" fill="none" stroke="var(--wb)" stroke-opacity=".6"/>`).join('')}<text x="220" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:5px">填料：水與空氣直接接觸</text>
  <path d="M20 205h45M20 160h45" stroke="var(--h)" stroke-width="3"/><path d="M65 205l-9-5v10zM65 160l-9-5v10z" fill="var(--h)"/><text x="18" y="150" font-size="12" fill="var(--h)" font-weight="600">外氣</text>
  <rect x="80" y="200" width="280" height="34" fill="var(--cold)" fill-opacity=".25"/><text x="220" y="222" text-anchor="middle" font-size="12" font-weight="600" fill="var(--cold)">集水盆 32°C → 冰水機冷凝器</text>
  <text x="220" y="280" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">開放式冷卻水塔</text>`;
  const C=`<rect x="70" y="40" width="300" height="200" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <ellipse cx="220" cy="40" rx="70" ry="10" fill="var(--mute)"/><path d="M200 26l20-16 20 16" fill="none" stroke="var(--h)" stroke-width="3"/>
  <path d="M90 72H350" stroke="var(--wb)" stroke-width="3"/>${[110,150,190,230,270,310].map(x=>`<path d="M${x} 75v8" stroke="var(--wb)" stroke-width="2"/>`).join('')}<text x="90" y="64" font-size="12" font-weight="600" fill="var(--wb)">噴淋水（只在塔內循環）</text>
  ${[0,1,2,3].map(r=>`<path d="M100 ${100+r*20}H340" stroke="var(--hot)" stroke-width="7" stroke-linecap="round" opacity=".85"/>`).join('')}<text x="220" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">盤管：製程水在管內，不接觸空氣</text>
  <path d="M370 100h50M370 160h50" stroke="var(--hot)" stroke-width="4"/><text x="380" y="94" font-size="12" fill="var(--hot)" font-weight="600">進 37°C</text><text x="380" y="176" font-size="12" fill="var(--cold)" font-weight="600">出 33°C</text>
  <path d="M20 205h45" stroke="var(--h)" stroke-width="3"/><path d="M65 205l-9-5v10z" fill="var(--h)"/><text x="18" y="196" font-size="12" fill="var(--h)" font-weight="600">外氣</text>
  <rect x="80" y="205" width="280" height="30" fill="var(--wb)" fill-opacity=".2"/><path d="M340 220h22v-148h-12" fill="none" stroke="var(--wb)" stroke-width="2.5"/><circle cx="362" cy="220" r="8" fill="var(--panel)" stroke="var(--wb)" stroke-width="2"/><text x="215" y="225" text-anchor="middle" font-size="12" font-weight="600" fill="var(--wb)">集水盆 + 噴淋泵</text>
  <text x="220" y="280" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">密閉式冷卻水塔</text>`;
  $('tw-x-open').innerHTML=O;$('tw-x-closed').innerHTML=C;
}
['tw-wb','tw-ld','tw-wf','tw-fan','tw-q','tw-coc'].forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-tw]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.tw.split(',');['tw-wb','tw-ld','tw-wf','tw-fan'].forEach((id,i)=>$(id).value=v[i]);run()}));
$('tw-type').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tt=b.dataset.t;$('tw-type').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});
xsec();run();
}});
