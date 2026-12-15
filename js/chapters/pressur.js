/* 模組：定壓補水 · 膨脹 · 脫氣 */
HV.concept({id:'pressur_zpp',name:'零壓點 ZPP',home:'pressur',desc:'膨脹水箱接點是密閉系統唯一的壓力固定點，泵浦壓差由此分佈'});
HV.concept({id:'pressur_henry',name:'亨利定律與微氣泡脫氣',home:'pressur',desc:'氣體溶解度隨壓力上升、溫度下降而增加；高溫低壓處最易析出氣泡'});

HV.mod({id:'pressur',links:['pump','cdu','tcs'],concepts:['pressur_zpp','pressur_henry'],sys:'water',dom:['dc','cr'],order:85,
name:'定壓補水 · 膨脹 · 脫氣',short:'膨脹水箱 · 定壓',desc:'閉式系統壓力基準點、膨脹量、預充壓力與微氣泡脫氣',
html:`<div class="band">
<div class="intro">
<div><h2>膨脹水箱接在哪裡，那裡就是系統壓力的「零壓點」</h2>
<p>密閉水系統運轉時，泵浦只製造「壓差」，不決定系統的絕對壓力基準。膨脹水箱連接點稱為<b>零壓點（Zero Pressure Point, ZPP）</b>，無論泵浦啟停，該點壓力近似不變。接在泵浦吸入口可讓全系統保持正壓；若誤接在吐出口，泵浦壓差會向下扣除，導致系統高點與吸入口出現負壓、吸氣與氣蝕。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>靜壓基準</span><span><i style="background:var(--brand)"></i>運轉壓力線</span><span><i style="background:var(--hot)"></i>負壓 / 汽化警戒</span></div>
</div>

<div class="keys" style="margin-top:18px">
  <div><b>泵浦只製造壓差，不決定系統壓力</b>密閉系統的絕對壓力由膨脹水箱接的那一點決定，這點叫零壓點（ZPP）。泵浦開或關，這一點的壓力幾乎不變。</div>
  <div><b>膨脹水箱要接在泵浦吸入口</b>接在吸入口，泵浦的揚程往上加，全系統都是正壓。接在吐出口，揚程會往下扣，吸入口和最高點可能變負壓、吸進空氣。</div>
  <div><b>水會熱脹，空氣會溶進水裡</b>水溫變化讓水的體積改變，膨脹水箱負責吸收；溶在水裡的空氣在高溫、低壓處會跑出來，要靠脫氣設備排掉。</div>
</div>
<div class="work">
<div class="chartbox">
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="pr-zpp-suc">水箱接於泵浦吸入口（標準）</button>
    <button type="button" id="pr-zpp-dis">水箱接於泵浦吐出口（錯誤示範）</button>
  </div>
  <div class="scroll"><svg id="c-pressur" class="chart" viewBox="0 0 700 420" role="img" aria-label="零壓點壓力分佈圖"></svg></div>
  <p class="hint">橫軸為系統迴路位置（泵浦吸入口 → 泵浦吐出口 → 主機/盤管 → 最高點 → 回水幹管），縱軸為表壓 kPa(g)。</p>
</div>
<div class="card">
  <label class="sl"><span class="r"><span>水箱至最高點高差 Hst</span><output id="pr-hso"></output></span><input type="range" id="pr-hs" min="5" max="60" step="1" value="20"></label>
  <label class="sl"><span class="r"><span>泵浦運轉揚程 Hp</span><output id="pr-hpo"></output></span><input type="range" id="pr-hp" min="10" max="50" step="1" value="30"></label>
  <label class="sl"><span class="r"><span>預充壓力 P0（相對靜水壓裕度）</span><output id="pr-mgo"></output></span><input type="range" id="pr-mg" min="10" max="100" step="5" value="35"></label>
  <div id="pr-zpp-res"></div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>ZPP 零壓點</h4><div class="dir">壓力固定不動的那一點</div><p>Zero Pressure Point，不是指壓力為零，而是「泵浦啟停時壓力不變」的點，也就是膨脹水箱或定壓機組接管的位置。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>靜水壓 Pst</h4><div class="dir">水柱本身的重量</div><p>從水箱接點到系統最高點的高差造成的壓力。每 10 m 約 98 kPa。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>預充壓力 P₀</h4><div class="dir">氣囊裡先打進去的氮氣壓力</div><p>P₀ ＝ Pst ＋ 30–50 kPa，讓最高點在冷態也維持正壓。一定要在水箱還沒注水時量和充。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>膨脹量 Ve</h4><div class="dir">水溫升高多出來的水</div><p>從最低水溫到最高可能水溫（包括停機回溫）水會變多少。PG25 的膨脹比純水大。</p></div>
<div class="lc" style="--c:var(--h)"><h4>接收係數</h4><div class="dir">氣囊能收多少水</div><p>水箱總容積裡，在 P₀ 到 Pmax 之間真的能接收水的比例。所以水箱總容積要比 Ve 大很多。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>亨利定律</h4><div class="dir">空氣溶在水裡的多寡</div><p>壓力越高、溫度越低，溶得越多。所以微氣泡脫氣器要裝在最熱、壓力最低的地方，讓氣泡先跑出來被抓走。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>水箱接在泵浦吸入口；P₀ 比靜水壓高 30–50 kPa；水箱大小用膨脹量除以接收係數。</div>
</div>
<div class="sec">
<h3>算一次給你看：高差 20 m、系統水量 40 m³</h3>
<p class="lead">用上方兩個計算機的預設值。</p>
<div class="doc">
<p><b>壓力分布</b></p>
<ol class="flow">
<li><b>靜水壓</b>水箱到最高點 20 m → Pst 約 <b>196 kPa</b>。</li>
<li><b>預充壓力</b>196 ＋ 35 kPa 裕度 → P₀ 約 <b>231 kPa(g)</b>，這也是泵浦吸入口的壓力。</li>
<li><b>運轉時最高點</b>約 167 kPa(g)，全系統都是正壓，不會吸氣或汽化。</li>
</ol>
<div class="call warn"><b>按「水箱接於泵浦吐出口」看看</b>同樣的系統，泵浦吸入口變成約 −63 kPa(g)，計算出的最高點更低到 −127 kPa(g)。實際壓力不可能低於約 −101 kPa(g)，算出這種數字代表那裡的水會汽化、空氣會被吸進來，泵浦會氣蝕。</div>
<p><b>膨脹水箱大小</b></p>
<ol class="flow">
<li><b>膨脹量</b>40 m³ 純水，從 7 °C 到 35 °C → Ve 約 <b>241 L</b>。</li>
<li><b>接收係數</b>P₀ 231 kPa(g)、最高工作壓力 600 kPa(g) → 約 52.7%。</li>
<li><b>水箱總容積</b>241 ÷ 0.527 ≈ <b>458 L</b>，選 500 L 的囊式水箱，未注水前充氮到 231 kPa(g)。</li>
</ol>
<div class="call tip"><b>切到 PG25 看看</b>膨脹量變成約 338 L，水箱要約 641 L，選 650 L。這裡 PG25 用約 1.4 倍純水膨脹率估算，正式設計要用流體廠商的物性表。</div>
</div>
</div>

<div class="sec">
<h3>另一種做法：開放式膨脹水箱（屋頂水箱）</h3>
<p class="lead">開放式膨脹水箱就是一個「通大氣的水桶」放在整個系統的最高處，用水箱水面的高度（靜水頭）決定系統壓力。它和囊式水箱做的是同一件事：固定零壓點、吸收膨脹量；差別在壓力來源是「水柱高度」，不是「氮氣預充」。</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 340" style="width:100%;min-width:500px;height:auto" role="img" aria-label="開放式膨脹水箱示意：屋頂水箱低水位比系統最高點高 3 m，膨脹管接到地下室泵浦吸入口；最高點靜壓 29 kPa(g)，泵浦吸入口 225 kPa(g)">
    <path d="M20 304H520" stroke="var(--mute)" stroke-width="1.2"/>
  <text x="24" y="320" font-size="10.5" fill="var(--mute)">地下室（z = 0）</text>
  <path d="M140 290H120V90H380V290H170" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <circle cx="155" cy="290" r="13" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.4"/><path d="M161 284L147 290L161 296Z" fill="var(--brand)"/>
  <text x="155" y="276" font-size="11" fill="var(--ink)" text-anchor="middle">泵浦</text>
  <rect x="196" y="76" width="70" height="28" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.6"/><text x="231" y="94" font-size="10.5" fill="var(--ink)" text-anchor="middle">最高設備</text>
  <rect x="236" y="250" width="80" height="36" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.6"/><text x="276" y="272" font-size="10.5" fill="var(--ink)" text-anchor="middle">冰水主機</text>
  <circle cx="320" cy="90" r="5" fill="var(--hot)"/>
  <text x="372" y="110" font-size="11" font-weight="700" fill="var(--hot)" text-anchor="end">最高點 z = 20 m</text>
  <text x="372" y="126" font-size="10.5" fill="var(--ink)" text-anchor="end">靜壓 3 m → 29 kPa(g)</text>
  <rect x="420" y="26" width="100" height="44" rx="3" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <rect x="421" y="44" width="98" height="25" fill="var(--cold)" fill-opacity=".35"/>
  <path d="M421 44H519" stroke="var(--cold)" stroke-width="1.6"/>
  <text x="470" y="20" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">開放式膨脹水箱</text>
  <path d="M510 26V12" stroke="var(--mute)" stroke-width="1.6"/><text x="515" y="12" font-size="9.5" fill="var(--mute)">通氣口</text>
  <path d="M519 36H548" stroke="var(--ok)" stroke-width="1.8"/><text x="552" y="40" font-size="9.5" fill="var(--ok)">補水</text>
  <path d="M519 50H548V64" stroke="var(--mute)" stroke-width="1.6"/><text x="552" y="60" font-size="9.5" fill="var(--mute)">溢流</text>
  <path d="M470 70V300H180V292" fill="none" stroke="var(--cold)" stroke-width="2.4" stroke-dasharray="7 4"/>
  <text x="478" y="190" font-size="10.5" fill="var(--cold)">膨脹管</text>
  <text x="478" y="204" font-size="10" fill="var(--mute)">（不裝閥、不裝止回閥）</text>
  <circle cx="180" cy="290" r="5" fill="var(--warn)"/>
  <text x="176" y="326" font-size="11" font-weight="700" fill="var(--warn)">零壓點：泵浦吸入口 23 m → 225 kPa(g)</text>
  <g stroke="var(--ink)" stroke-width="1" fill="none"><path d="M410 44V90M405 44H415M405 90H415"/><path d="M590 90V290M585 90H595M585 290H595"/></g>
  <text x="402" y="72" font-size="10.5" fill="var(--ink)" text-anchor="end">3 m</text>
  <text x="586" y="256" font-size="10.5" fill="var(--ink)" text-anchor="end">20 m</text>
  <text x="470" y="39" font-size="10" fill="var(--mute)" text-anchor="middle">水面＝大氣壓</text>
</svg></div></div>
<p class="hint">任何一點的冷態壓力 ＝ 水箱水面到該點的高差 × 9.8 kPa/m。水箱放多高，就決定了全系統的壓力。</p>
${HV.fig.compare(
  {ok:null, title:'開放式膨脹水箱', lines:['壓力來源：水箱水面高度','必須放在系統最高點之上','水面接觸空氣，水會吸收氧氣','構造簡單：浮球閥補水、溢流排水']},
  {ok:null, title:'密閉囊式水箱／定壓機組', lines:['壓力來源：氮氣預充或泵浦補壓','可放在任何高度（常在地下室）','水不接觸空氣、壓力可自由設定','資料中心、高樓與新案的主流']},
  {label:'開放式與密閉式定壓比較'}
)}
<div class="doc">
<p><b>同一個例子用開放式水箱算</b>（系統 40 m³、7 → 35 °C、最高點在泵浦上方 20 m）</p>
<ol class="flow">
<li><b>膨脹量</b>和上面一樣，Ve 約 <b>241 L</b>。</li>
<li><b>水箱有效容積</b>開放式水箱常用 <code>V = 2 × Ve</code>，係數 2 是預留餘裕 <span class="tag est">⚠ 依 Engineering ToolBox 整理之開式水箱公式，引用前請對照 ASHRAE Handbook—HVAC Systems and Equipment</span> → 2 × 241 ≈ <b>482 L</b>。這是「低水位到溢流口」之間要有的容積，另外還要加底部沉積和溢流口上方的空間。</li>
<li><b>水箱要放多高</b>本章建議最高點冷態要有 30–50 kPa 正壓，換成水柱就是 3–5 m。所以水箱低水位要比最高點再高 <b>3–5 m</b>；圖中取 3 m，最高點約 <b>29 kPa(g)</b>，泵浦吸入口 20 + 3 = 23 m，約 <b>225 kPa(g)</b>。</li>
<li><b>和囊式水箱比</b>囊式水箱要 500 L、放在地下室、充氮 231 kPa(g)；開放式水箱約 0.5 m³ 有效容積，但要搬到屋頂再墊高 3–5 m，而且最高點的壓力裕度被屋頂高度綁死，加不上去。</li>
</ol>
<div class="call warn"><b>一樣要接在泵浦吸入口</b>開放式水箱的接點同樣是零壓點。接到泵浦吐出口，吸入口會被扣掉泵浦揚程，例如揚程 30 m（294 kPa）時吸入口變成 225 − 294 ≈ −69 kPa(g)，吸氣、氣蝕的問題和囊式水箱接錯一模一樣。</div>
<div class="call memo"><b>不要搞混：「開放式膨脹水箱」和「開放式系統」</b>開放式膨脹水箱是「密閉循環＋一個通大氣的水箱」，循環水平常不碰空氣。開放式系統則是循環水本身流經大氣，例如冷卻水塔：塔底水盤就扮演膨脹水箱的角色，所以冷卻水系統不需要另裝膨脹水箱，但泵浦要靠水盤水位維持吸入壓力（NPSH）。</div>
</div>
<div class="recall"><p>開放式膨脹水箱的系統壓力是怎麼決定的？為什麼一定要放在最高點之上？</p><div>由水箱水面到各點的高差決定，每公尺約 9.8 kPa。水箱水面是大氣壓；如果水箱比系統最高點低，最高點就會是負壓，會吸進空氣甚至汽化。</div></div>
<div class="recall"><p>為什麼現在資料中心幾乎都用密閉囊式水箱或定壓機組，不用開放式水箱？</p><div>開放式水箱要放在最高點上方 3–5 m，屋頂常放不下；水面接觸空氣會帶進氧氣加速腐蝕；壓力裕度被高度綁死。密閉式可以放在地下室、含氧低、壓力可以自由設定。</div></div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">密閉系統膨脹量與膨脹水箱計算器</h3>
  <p style="font-size:14.5px;margin:0 0 8px;color:var(--mute)">依水密度隨溫度變化計算體膨脹量，再依波義耳定律求囊式膨脹水箱最小總容積。</p>
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="pr-fl-w">純水</button>
    <button type="button" id="pr-fl-g">PG25（25% 丙二醇）</button>
  </div>
  <label class="sl"><span class="r"><span>系統總水容積 Vs</span><output id="pr-vso"></output></span><input type="range" id="pr-vs" min="5" max="200" step="5" value="40"></label>
  <label class="sl"><span class="r"><span>最低操作水溫 Tmin</span><output id="pr-tmino"></output></span><input type="range" id="pr-tmin" min="4" max="25" step="1" value="7"></label>
  <label class="sl"><span class="r"><span>最高可能水溫 Tmax（含停機回溫）</span><output id="pr-tmaxo"></output></span><input type="range" id="pr-tmax" min="25" max="65" step="1" value="35"></label>
  <label class="sl"><span class="r"><span>系統最高允許工作壓力 Pmax</span><output id="pr-pmaxo"></output></span><input type="range" id="pr-pmax" min="300" max="1000" step="20" value="600"></label>
  <div id="pr-exp-res"></div>
</div>
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">核心公式與設計準則</h3>
  <table><tbody>
  <tr><td>熱膨脹量 Ve</td><td>V<sub>e</sub> = V<sub>s</sub> × (ρ<sub>min</sub> / ρ<sub>max</sub> − 1)</td></tr>
  <tr><td>靜水壓 Pst</td><td>P<sub>st</sub> = ρ × g × H<sub>st</sub> / 1000 [kPa(g)]</td></tr>
  <tr><td>預充壓力 P0</td><td>P<sub>0</sub> = P<sub>st</sub> + 30~50 kPa（確保最高點正壓、防空氣滲入與高溫汽化）</td></tr>
  <tr><td>水箱總容積 Vt</td><td>V<sub>t</sub> = V<sub>e</sub> / [1 − (P<sub>0</sub> + P<sub>atm</sub>) / (P<sub>max</sub> + P<sub>atm</sub>)]（P<sub>atm</sub> = 101.3 kPa）</td></tr>
  <tr><td>安全閥設定</td><td>一般取安全閥設定壓力 P<sub>sv</sub> ≥ P<sub>max</sub> / 0.9，避免熱膨脹達最高工作壓力即跳閥排水</td></tr>
  <tr><td>亨利定律</td><td>氣體溶解度 ∝ 氣體分壓，且隨水溫升高而降低；微氣泡脫氣器應裝在「最高溫、最低壓」位置（如熱源出口或冰機前）</td></tr>
  </tbody></table>
  <p class="note">PG25 乙二醇／丙二醇水溶液體膨脹係數大於純水，本計算器 PG25 模式採用約 1.4 倍純水膨脹率近似估算 <span class="tag est">⚠ 推測</span>，正式設計須依 ASHRAE Handbook—Fundamentals 二元醇章節或流體廠商物性表計算。</p>
</div>
</div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>定壓點設在泵浦吸入口；P₀ ＝ Pst ＋ 30–50 kPa；水容積要含蓄冷槽和主機水室；依氣體型態選脫氣設備</td><td><a href="#pressur/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>核對水容積明細、P₀、Pmax 和接收係數；膨脹管不能有止回閥；補水要有 RPZ 和接 BMS 的水錶</td><td><a href="#pressur/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>未注水前充氮設 P₀；試壓時隔離水箱；快速充水旁通閥試車後鎖關</td><td><a href="#pressur/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>泵浦啟停時 ZPP 壓力要幾乎不動；最高點 ≥ 30 kPa(g)；初期脫氣機連續跑 1–2 週</td><td><a href="#pressur/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>密閉系統補水量異常就是有漏；每年隔離洩空實測 P₀；冬天防凍</td><td><a href="#pressur/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>膨脹水箱注水後，用氣嘴量到的壓力是 P₀ 嗎？</p><div>不是。注水後量到的是水壓。要關隔離閥、把水側洩空，量到的才是氣囊真正的預充壓力。</div></div>
<div class="recall"><p>為什麼膨脹管上不能裝止回閥？</p><div>水熱脹時要流進水箱、冷縮時要流回系統，兩個方向都要通。裝了止回閥，其中一邊就被擋住，壓力會失控。</div></div>
<div class="recall"><p>密閉系統的補水錶一直在跑，有什麼問題？</p><div>代表系統在漏水。持續補生水還會帶進氧氣、稀釋藥劑，加速腐蝕。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>膨脹水箱接的點是零壓點，泵浦啟停時壓力不變。</li>
<li>水箱要接在泵浦吸入口，讓全系統維持正壓。</li>
<li>P₀ ＝ 靜水壓 ＋ 30–50 kPa，要在未注水時充氮設定。</li>
<li>水箱總容積 ＝ 膨脹量 ÷ 接收係數，水容積要算進蓄冷槽。</li>
<li>密閉系統幾乎不補水，補水量增加就是漏水。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  let zppMode='suc'; // 'suc' or 'dis'
  let fluid='water'; // 'water' or 'pg25'

  const rhoWater=t=>1000-0.0178*Math.abs(t-4)**1.7;

  function drawZpp(){
    const hs=+$('pr-hs').value, hp=+$('pr-hp').value, mg=+$('pr-mg').value;
    out('pr-hso',hs+' m'); out('pr-hpo',hp+' m'); out('pr-mgo','+'+mg+' kPa');

    const pst=998*9.80665*hs/1000;
    const p0=pst+mg; // 預充/定壓點壓力 kPa(g)
    const dPp=998*9.80665*hp/1000; // 泵浦壓差 kPa

    // 迴路關鍵節點壓力（簡化為水箱位於低處、最高點位於迴路 55% 處，假設均勻壓降）
    // 節點：0:吸入口(0%), 1:吐出口(10%), 2:主機/盤管(35%), 3:系統最高點(55%), 4:回水幹管(85%), 5:吸入口(100%)
    const ptsX=[80,150,290,410,550,640];
    let pRun;
    if(zppMode==='suc'){
      // 吸入口 = p0；吐出口 = p0 + dPp；沿程線性下降回到 p0（且最高點扣去高程靜壓 pst）
      pRun=[
        p0,
        p0+dPp,
        p0+dPp*0.72-pst*0.3,
        p0+dPp*0.45-pst,
        p0+dPp*0.15-pst*0.2,
        p0
      ];
    }else{
      // 吐出口 = p0；吸入口 = p0 - dPp
      pRun=[
        p0-dPp,
        p0,
        p0-dPp*0.28-pst*0.3,
        p0-dPp*0.55-pst,
        p0-dPp*0.85-pst*0.2,
        p0-dPp
      ];
    }
    const pStatic=[p0, p0, p0-pst*0.3, p0-pst, p0-pst*0.2, p0];

    const pMin=Math.min(-150, ...pRun, ...pStatic);
    const pMax=Math.max(400, ...pRun, ...pStatic)+60;
    const yMin=Math.floor(pMin/100)*100, yMax=Math.ceil(pMax/100)*100;
    const PY=p=>360-(p-yMin)/(yMax-yMin)*310;

    let s='';
    for(let p=yMin;p<=yMax;p+=100){
      const y=PY(p);
      s+=`<line class="${p===0?'ax':'g2'}" x1="70" x2="650" y1="${y}" y2="${y}"/>`;
      s+=`<text class="tk" x="62" y="${y+4}" text-anchor="end">${p}</text>`;
    }
    if(yMin<0){
      s+=`<rect x="70" y="${PY(0)}" width="580" height="${PY(yMin)-PY(0)}" fill="rgba(220,60,60,0.08)"/>`;
      s+=`<text class="o-sm" x="642" y="${PY(0)+16}" text-anchor="end" fill="var(--hot)">負壓區（&lt; 0 kPa(g)，易吸氣與氣蝕）</text>`;
    }
    s+=`<path class="ax" d="M70 50V360H650"/>`;
    s+=`<text class="at" x="20" y="205" text-anchor="middle" transform="rotate(-90 20 205)">系統表壓 (kPa)</text>`;

    const labels=['泵吸入口','泵吐出口','冷源設備','系統最高點','回水幹管','泵吸入口'];
    ptsX.forEach((x,i)=>{
      s+=`<line class="g1" x1="${x}" x2="${x}" y1="50" y2="360"/>`;
      s+=`<text class="tk" x="${x}" y="382" text-anchor="middle">${labels[i]}</text>`;
    });

    // 靜壓線
    s+=`<path d="${pth(ptsX.map((x,i)=>[x,PY(pStatic[i])]))}" fill="none" stroke="var(--cold)" stroke-width="2" stroke-dasharray="5 4"/>`;
    // 運轉線
    s+=`<path d="${pth(ptsX.map((x,i)=>[x,PY(pRun[i])]))}" fill="none" stroke="var(--brand)" stroke-width="3.2"/>`;
    ptsX.forEach((x,i)=>{
      const p=pRun[i], neg=p<0;
      s+=`<circle cx="${x}" cy="${PY(p)}" r="5.5" fill="${neg?'var(--hot)':'var(--brand)'}" stroke="#fff" stroke-width="1.5"/>`;
      s+=`<text class="o-sm" x="${x}" y="${PY(p)-10}" text-anchor="middle" fill="${neg?'var(--hot)':'var(--ink)'}">${f(p,0)}</text>`;
    });

    $('c-pressur').innerHTML=s;

    const minP=Math.min(...pRun), topP=pRun[3], sucP=pRun[0];
    $('pr-zpp-res').innerHTML=
      '<div class="grp"><h4>壓力檢核結果</h4>'+
      ro([['水箱定壓 P0',f(p0,1),'kPa(g)'],['最高點運轉壓力',f(topP,1),'kPa(g)']])+
      kv([['靜水壓 Pst',f(pst,1),'kPa'],['泵浦壓差 ΔPp',f(dPp,1),'kPa'],['泵吸入口壓力',f(sucP,1),'kPa(g)']])+
      '</div>'+
      (minP<0
        ? `<div class="alert bad"><b>出現負壓（${f(minP,1)} kPa(g)）：</b>水箱接在吐出口時，泵浦壓差向下扣除，造成${sucP<0?'泵浦吸入口氣蝕':''}${topP<0?'、系統最高點負壓吸氣':''}。應改接於泵浦吸入口！</div>`
        : topP<20
          ? `<div class="alert mid"><b>最高點正壓偏低（${f(topP,1)} kPa(g)）：</b>建議維持 ≥ 30 kPa(g) 以防微小負壓波動吸氣。</div>`
          : `<div class="alert ok"><b>全系統維持正壓：</b>最低壓力點為 ${f(minP,1)} kPa(g)，無吸氣與高點汽化風險。</div>`);
  }

  function calcExp(){
    const vs=+$('pr-vs').value;
    let tmin=+$('pr-tmin').value, tmax=+$('pr-tmax').value;
    if(tmax<=tmin){tmax=tmin+5;$('pr-tmax').value=tmax;}
    const pmax=+$('pr-pmax').value;
    const hs=+$('pr-hs').value, mg=+$('pr-mg').value;

    out('pr-vso',vs+' m³ ('+(vs*1000).toLocaleString()+' L)');
    out('pr-tmino',tmin+' °C');
    out('pr-tmaxo',tmax+' °C');
    out('pr-pmaxo',pmax+' kPa(g)');

    const pst=998*9.80665*hs/1000;
    const p0=pst+mg;
    const rMin=rhoWater(tmin), rMax=rhoWater(tmax);
    const factor=fluid==='pg25'?1.4:1.0;
    const ve=vs*1000*(rMin/rMax-1)*factor;
    const patm=101.325;
    const acc=1-(p0+patm)/(pmax+patm);
    const vt=acc>0.02?ve/acc:Infinity;

    $('pr-exp-res').innerHTML=
      '<div class="grp"><h4>膨脹水箱選型結果</h4>'+
      ro([['水體膨脹量 Ve',f(ve,1),'L'],['所需總容積 Vt',Number.isFinite(vt)?f(vt,0):'無解','L']])+
      kv([['預充壓力 P0',f(p0,1),'kPa(g)'],['最高工作壓力 Pmax',f(pmax,0),'kPa(g)'],['水箱接收係數',acc>0?f(acc*100,1):'0','%'],['流體模式',fluid==='pg25'?'PG25（≈1.4×純水）':'純水','']])+
      '</div>'+
      (acc<=0.05
        ? `<div class="alert bad"><b>工作壓差過小：</b>P0（${f(p0,0)} kPa）過於接近 Pmax（${pmax} kPa），接收係數極低，水箱體積會不合理暴增，請提高設備耐壓等級或改用幫浦定壓機組。</div>`
        : `<div class="alert ok"><b>選型建議：</b>選用額定總容積 ≥ ${Math.ceil(vt/50)*50} L 的囊式膨脹水箱（依標準規格進位），氣囊預充氮氣至 ${f(p0,0)} kPa(g)（冷態未注水前）。</div>`);
  }

  $('pr-zpp-suc').addEventListener('click',()=>{zppMode='suc';$('pr-zpp-suc').classList.add('on');$('pr-zpp-dis').classList.remove('on');drawZpp();});
  $('pr-zpp-dis').addEventListener('click',()=>{zppMode='dis';$('pr-zpp-dis').classList.add('on');$('pr-zpp-suc').classList.remove('on');drawZpp();});
  $('pr-fl-w').addEventListener('click',()=>{fluid='water';$('pr-fl-w').classList.add('on');$('pr-fl-g').classList.remove('on');calcExp();});
  $('pr-fl-g').addEventListener('click',()=>{fluid='pg25';$('pr-fl-g').classList.add('on');$('pr-fl-w').classList.remove('on');calcExp();});

  ['pr-hs','pr-hp','pr-mg'].forEach(id=>$(id).addEventListener('input',()=>{drawZpp();calcExp();}));
  ['pr-vs','pr-tmin','pr-tmax','pr-pmax'].forEach(id=>$(id).addEventListener('input',calcExp));

  rsz.observe($('c-pressur'));
  drawZpp();
  calcExp();
}});
