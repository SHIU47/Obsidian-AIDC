/* 模組：TCS 二次側液冷迴路 — CDU 二次側到機櫃：主管、row manifold、rack manifold、快接頭、冷板、冷卻液 */
HV.mod({id:'tcs',links:['cdu','piping','pressur','pump'],concepts:['revret','rcp'],sys:'liquid',dom:['dc'],order:20,name:'TCS 二次側液冷迴路',short:'TCS 迴路',desc:'Manifold 流量分配、快接頭、冷板熱阻、PG25 冷卻液、清潔度與材料相容',
html:`<div class="band">
<div class="intro">
<div><h2>TCS：熱從晶片走到 CDU 的最後一段路</h2>
<p>TCS（Technology Cooling System）是 CDU 二次側到冷板之間的閉式迴路：CDU → 二次側主管 → row manifold → rack manifold → 快接頭 → 軟管 → 冷板，再循原路回 CDU。這段迴路流道最細、接頭最多、離 IT 設備最近，所以<b>流量分配、清潔度、材料相容與洩漏</b>比一般冰水系統嚴格得多。調整下方條件，看流量、流速、壓降與各櫃流量分配怎麼變。</p></div>
<div class="key">Q [kW] = ρ · c<sub>p</sub> · V̇ · ΔT（PG25 不可用 1.163）</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>TCS 是直接流過晶片的那一段</b>從 CDU 出來、經過 manifold、快接頭、軟管進到冷板再回來，這整段叫 TCS。它就在 IT 設備旁邊，乾淨、相容、不漏是第一要求。</div>
  <div><b>最遠、最不利的那一櫃要顧到</b>流量和壓差要保證「分得最少的那一櫃」仍然高於 IT 要求的最小流量，所以壓差感測點要放在最不利的機櫃，不是 CDU 出口。</div>
  <div><b>整個迴路只能有一套金屬</b>碳鋼、鍍鋅管、銅鋁混用都會腐蝕或溶出，堵住冷板微通道。所有接液材料都要列表審查。</div>
</div>
<div class="work">
<div>
<div class="chartbox"><div class="scroll"><svg id="tc-svg" class="lad" viewBox="0 0 680 440" role="img" aria-label="Row manifold 流量分配：直接回水與反向回水"></svg></div>
<p class="hint">上方為 row manifold 示意：藍線為供液 header，紅線為回液 header；直接回水的回液出口在進口同一端，反向回水在另一端。下方長條為各櫃實際流量相對平均值（100%），灰帶為 ±5% 參考帶（實際容許偏差依 IT 廠商與案場規範）。</p></div>
</div>
<div class="card">
<div class="grp"><h4>冷卻液</h4>
<div class="seg" id="tc-fl"><button data-f="pg" aria-pressed="true">PG25</button><button data-f="w" aria-pressed="false">去離子水</button></div>
</div>
<div class="grp"><h4>負載與溫度</h4>
<label class="sl"><span class="r"><span>row 內機櫃數（並聯分支）</span><output id="tc-o1"></output></span><input type="range" id="tc-n" min="4" max="20" step="1" value="10"></label>
<label class="sl"><span class="r"><span>每櫃液冷熱負載</span><output id="tc-o2"></output></span><input type="range" id="tc-kw" min="20" max="250" step="5" value="120"></label>
<label class="sl"><span class="r"><span>TCS 供液溫度</span><output id="tc-o3"></output></span><input type="range" id="tc-ts" min="20" max="50" step="1" value="40"></label>
<label class="sl"><span class="r"><span>供回液溫差 ΔT</span><output id="tc-o4"></output></span><input type="range" id="tc-dt" min="4" max="20" step="0.5" value="10"></label>
</div>
<div class="grp"><h4>管路與分支阻力</h4>
<label class="sl"><span class="r"><span>主管 / row manifold 管徑（不鏽鋼 Sch 10S）</span><output id="tc-o5"></output></span><input type="range" id="tc-dn" min="0" max="8" step="1" value="5"></label>
<label class="sl"><span class="r"><span>CDU 到 row 主管長度（單程）</span><output id="tc-o6"></output></span><input type="range" id="tc-lm" min="5" max="150" step="5" value="40"></label>
<label class="sl"><span class="r"><span>機櫃分支壓降（rack manifold + 快接頭 + 軟管 + 冷板）</span><output id="tc-o7"></output></span><input type="range" id="tc-rk" min="10" max="200" step="5" value="80"></label>
<label class="sl"><span class="r"><span>機櫃間距（header 每段長度）</span><output id="tc-o8"></output></span><input type="range" id="tc-pt" min="0.6" max="1.2" step="0.1" value="0.6"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-tc="pg,10,120,40,10,5,40,80,0.6">AI 機櫃 row</button><button class="chip" data-tc="pg,16,120,40,10,3,40,80,0.6">manifold 偏小</button><button class="chip" data-tc="pg,16,120,40,10,3,40,20,0.6">偏小 + 低阻分支</button><button class="chip" data-tc="pg,10,120,40,5,5,40,80,0.6">ΔT 只有 5 K</button><button class="chip" data-tc="w,10,120,40,10,5,40,80,0.6">改用水</button></div>
</div>
<div class="grp"><h4>計算結果</h4><div id="tc-res"></div>
<p class="note">冷卻液物性為溫度內插的概略值，PG25 依 ASHRAE Handbook—Fundamentals 丙二醇水溶液表約 25% 濃度估讀 <span class="tag est">⚠ 推測</span>，正式設計請用冷卻液廠商資料（註明溫度與濃度）。壓降以 Darcy-Weisbach + Swamee-Jain、絕對粗糙度 0.015 mm 計算，header 每段另加三通直通 K = 0.4 <span class="tag">經驗值</span>；主管未含彎頭閥件。</p></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：一排 10 櫃、每櫃 120 kW</h3>
<p class="lead">用上方兩個計算機的預設值。</p>
<div class="doc">
<p><b>Row 流量和壓降</b></p>
<ol class="flow">
<li><b>每櫃流量</b>120 kW、PG25、ΔT 10 K → 每櫃約 <b>181 L/min</b>，整排 1,810 L/min（108.6 m³/h）。</li>
<li><b>主管流速和壓降</b>主管流速約 1.47 m/s，每公尺壓降約 110 Pa；40 m 單程，供回合計約 8.8 kPa（還沒算管件）。</li>
<li><b>分配均不均</b>機櫃分支壓降 80 kPa，遠大於 header 的壓降，所以每櫃流量差不到 2%（99.5–101.3%），直接回水就夠用。</li>
<li><b>CDU 要給多少外部壓差</b>約 <b>92 kPa</b>，另外還要加管件和閥的損失。</li>
</ol>
<p><b>冷板與晶片溫度</b></p>
<ol class="flow">
<li><b>每片冷板的溫升</b>每顆晶片 1,200 W、冷板流量 2 L/min → 冷卻液每經過一片升高約 <b>9.1 K</b>。</li>
<li><b>晶片比冷卻液高多少</b>P × Rth ＝ 1,200 × 0.025 ＝ <b>30 K</b>。</li>
<li><b>最熱的晶片</b>兩片串聯，第二片的入口已經是 49.1 °C，外殼溫度 49.1 ＋ 30 ≈ <b>79.1 °C</b>。所以供液溫度上限要用「最後一片」來回推。</li>
</ol>
<div class="call warn"><b>按「manifold 偏小」和「偏小 ＋ 低阻分支」看看</b>16 櫃配小管，直接回水的流量分配變成 90–125%；分支壓降又只有 20 kPa 時，最少的一櫃只剩約 72%。這時改反向回水，或加大 manifold，才能把最不利櫃拉回來。</div>
<div class="call tip"><b>按「ΔT 只有 5 K」看看</b>溫升減半，流量就變兩倍，主管流速從 1.47 變成 2.95 m/s，壓降大約變成 3–4 倍。ΔT 是 IT 廠給的，但要知道它對管徑和泵浦的影響。</div>
</div>
</div>

<div class="sec">
<h3>熱的路徑：晶片 → 冷板 → 冷卻液 → CDU</h3>
<p class="lead">液冷只把晶片與部分元件的熱帶走，機櫃內其餘的熱仍由空氣側處理。從晶片到 CDU，每一段都在「吃」溫差；供液溫度能設多高，取決於最熱那顆晶片的外殼溫度上限減去這一路的溫升。</p>
<div class="scroll"><svg id="tc-path" class="lad" viewBox="0 0 680 210" role="img" aria-label="晶片到 CDU 的熱路徑"></svg></div>
<div class="grid3" style="margin-top:12px">
<div class="lc" style="--c:var(--hot)"><h4>晶片 → 冷板</h4><div class="dir">導熱：TIM + 冷板底座</div>
<p>晶片外殼（lid）與冷板底座之間靠熱介面材料（TIM）傳熱，接觸壓力、TIM 厚度與平整度決定這一段熱阻。這是 IT 廠商的範圍，但安裝不良（扣具未鎖到位）會在試車時以「單顆晶片特別熱」的形式出現。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>冷板 → 冷卻液</h4><div class="dir">對流：微流道 / 鰭片</div>
<p>冷板內是很細的微流道或鰭片，流道小、流速低，多半在層流或過渡區。熱阻隨流量增加而下降但遞減；冷卻液黏度越高（PG25 低溫時）對流係數越低。顆粒與膠狀物最先堵的就是這裡。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>冷卻液 → CDU</h4><div class="dir">顯熱帶走：ΔT = Q / (ṁ c<sub>p</sub>)</div>
<p>冷卻液吸熱升溫，經 rack manifold、row manifold 回 CDU，在 CDU 熱交換器交給一次側（設施水，見 <a href="#cdu">CDU</a>）。流量給太少，ΔT 變大、下游冷板入口變熱；給太多，泵浦耗電與壓降上升、CDU approach 變差。</p></div>
</div>
</div>

<div class="sec">
<h3>冷板熱阻與串聯冷板：晶片外殼溫度怎麼算</h3>
<p class="lead">冷板型錄常用 <b>R<sub>th</sub> = (T<sub>case</sub> − T<sub>in</sub>) / P</b>（K/W，以冷板入口溫度為基準）表示熱阻，而且會附「熱阻 − 流量」曲線。多顆晶片串聯時，下游冷板的入口溫度 = 上游出口溫度，越後面越熱。</p>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="tc-cp" class="lad" viewBox="0 0 640 330" role="img" aria-label="串聯冷板溫度"></svg></div><p class="hint">藍線為冷卻液溫度（經過每片冷板階梯上升），紅點為各晶片外殼溫度 = 該冷板入口溫度 + P × R<sub>th</sub>。冷卻液種類沿用上方選擇。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>單顆晶片功耗 P</span><output id="cp-o1"></output></span><input type="range" id="cp-p" min="300" max="2500" step="50" value="1200"></label>
<label class="sl"><span class="r"><span>冷板熱阻 R<sub>th</sub>（此流量下，依型錄曲線）</span><output id="cp-o2"></output></span><input type="range" id="cp-r" min="0.010" max="0.060" step="0.001" value="0.025"></label>
<label class="sl"><span class="r"><span>流經冷板的流量</span><output id="cp-o3"></output></span><input type="range" id="cp-q" min="0.5" max="6" step="0.1" value="2"></label>
<label class="sl"><span class="r"><span>第一片冷板入口溫度</span><output id="cp-o4"></output></span><input type="range" id="cp-ti" min="20" max="50" step="1" value="40"></label>
<label class="sl"><span class="r"><span>串聯冷板數</span><output id="cp-o5"></output></span><input type="range" id="cp-ns" min="1" max="4" step="1" value="2"></label>
<div id="cp-res"></div>
<p class="note">R<sub>th</sub> 範圍為示意 <span class="tag est">⚠ 推測</span>，實際值與流量關係依冷板型錄；晶片外殼溫度上限依 IT 廠商規格。</p>
</div>
</div>
</div>

<div class="sec">
<h3>流量、ΔT 與冷卻液：PG25 不是水</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目（約 40 °C）</th><th>去離子水</th><th>PG25（丙二醇約 25%）</th><th>工程影響</th></tr></thead>
<tbody>
<tr><td>密度 ρ</td><td>約 992 kg/m³</td><td>約 1,012 kg/m³ <span class="tag est">⚠ 推測</span></td><td>差異小</td></tr>
<tr><td>比熱 c<sub>p</sub></td><td>約 4.18 kJ/kg·K</td><td>約 3.93 kJ/kg·K <span class="tag est">⚠ 推測</span></td><td>同熱量、同 ΔT 下 PG25 體積流量約多 4%</td></tr>
<tr><td>黏度 μ</td><td>約 0.65 mPa·s</td><td>約 1.3 mPa·s <span class="tag est">⚠ 推測</span></td><td>約水的 2 倍：Re 減半，同流速下紊流管段壓降約增 10–15%；層流段（冷板微流道）壓降近乎與黏度成正比</td></tr>
<tr><td>冰點</td><td>0 °C</td><td>約 −10 °C <span class="tag est">⚠ 推測</span></td><td>TCS 在室內，防凍不是主因；主要價值是<b>抑菌與防蝕添加劑</b>一起包在配方裡</td></tr>
<tr><td>導熱係數</td><td>約 0.63 W/m·K</td><td>明顯較低（約水的 80% 左右）<span class="tag est">⚠ 推測</span></td><td>冷板對流係數下降，同流量下熱阻較高</td></tr>
</tbody></table></div>
<p class="note">表中 PG25 數值為依 ASHRAE Handbook—Fundamentals 二元醇水溶液表估讀的概略值，濃度定義（體積 % / 質量 %）與溫度不同會有差異，送審計算一律以冷卻液廠商資料為準。</p>
<div class="grid3" style="margin-top:12px">
<div class="lc" style="--c:var(--cold)"><h4>流量由 ΔT 決定</h4><div class="eq">V̇ [L/min] = Q [kW] × 60,000 / (ρ [kg/m³] × c<sub>p</sub> [kJ/kg·K] × ΔT [K])</div>
<p style="margin-top:8px">PG25、40 °C、ΔT 10 K：每 kW 約 1.5 L/min；ΔT 改 5 K 就要加倍。流量需求通常由 IT 廠商以「每 kW 最小流量」或「每櫃設計流量」給定，設計時兩者取嚴。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>ΔT 太大的代價</h4><div class="dir">下游冷板入口變熱</div>
<p>同一冷卻迴路串聯多片冷板時，ΔT 由所有冷板共同累加；row ΔT 加大可省泵浦，但最後一片冷板的入口溫度上升，晶片外殼溫度跟著上升。供液溫度與 ΔT 要一起往回推，不能只看 CDU 出口。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>流量太大的代價</h4><div class="dir">壓降 ∝ 流量²（紊流）</div>
<p>多給 20% 流量，管路壓降約增加 44%，CDU 泵浦耗電與快接頭流速都上升；且 CDU 熱交換器 approach 可能變差。流量裕度只在一處給（IT 需求或 CDU 選型擇一）。</p></div>
</div>
</div>

<div class="sec">
<h3>Manifold 流量分配：直接回水與反向回水</h3>
<p class="lead">一條 row manifold 上並聯十幾個機櫃，每櫃得到的流量取決於「該櫃供回 header 之間的可用壓差」。header 越細、越長，近端與遠端的可用壓差差越多。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>方式</th><th>配置</th><th>流量分配</th><th>優缺點</th></tr></thead>
<tbody>
<tr><td><b>直接回水 Direct return</b></td><td>供、回液進出口在 row 同一端</td><td>近端分支路徑短、可用壓差大 → 流量偏多；遠端偏少</td><td>管路最短、最省空間；分支壓降遠大於 header 壓降時差異可忽略</td></tr>
<tr><td><b>反向回水 Reverse return</b></td><td>回液出口在 row 另一端，每條路徑總長相近</td><td>各分支路徑長度相等，自然平衡</td><td>多一段回液管、空間與成本增加；header 很粗時改善有限</td></tr>
<tr><td><b>平衡元件</b></td><td>每櫃設平衡閥 / 定流量閥，或 rack 端流量控制</td><td>主動或被動修正分配</td><td>多一個壓降與潛在堵塞點；需 TAB 或試車驗證</td></tr>
</tbody></table></div>
<div class="call tip" style="margin-top:12px"><b>判斷原則</b>分支壓降 ≫ header 壓降（經驗上 header 總壓降小於分支壓降的十分之一）時，直接回水已足夠均勻 <span class="tag">經驗值</span>。在上方把 manifold 管徑調小、分支壓降調低，看直接回水的近遠端偏差怎麼放大。</div>
</div>

<div class="sec">
<h3>濕潤材料相容性：整個迴路只能有一套金屬</h3>
<p class="lead">TCS 的每一個濕潤面（wetted material）都要列表管理：管材、焊材、manifold、快接頭、軟管內襯、O-ring、冷板、CDU 熱交換器、泵浦、過濾器、感測器。任何一個不相容，腐蝕產物就會跑到最細的冷板流道。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>材料</th><th>常見用途</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>不鏽鋼 304L / 316L</b></td><td>主管、row / rack manifold、快接頭本體</td><td>低碳等級焊接後耐蝕佳；焊道背面需充氬保護避免氧化（糖化）；試壓水氯離子要管控</td></tr>
<tr><td><b>銅 / 銅合金</b></td><td>冷板、部分熱交換器</td><td>可與不鏽鋼共存（需配合抑制劑）；流速過高有沖蝕腐蝕；含鋅黃銅在部分水質會脫鋅</td></tr>
<tr><td><b>鋁</b></td><td>部分氣冷散熱器、某些冷板</td><td><b>避免與銅混用在同一迴路</b>：銅離子會在鋁表面沉積造成孔蝕；除非整個迴路與冷卻液都按鋁相容設計</td></tr>
<tr><td><b>EPDM</b></td><td>O-ring、軟管內層、墊片</td><td>耐乙二醇 / 丙二醇與水；<b>不耐礦物油</b>，安裝潤滑劑要用相容型</td></tr>
<tr><td><b>FKM / PTFE / PPS 等</b></td><td>密封、感測器、塑膠件</td><td>逐項確認與冷卻液及抑制劑相容；塑膠件注意溶出物與透氧</td></tr>
<tr><td><b>碳鋼、鍍鋅鋼</b></td><td>—</td><td>不用於 TCS：生鏽顆粒與鋅溶出會汙染冷卻液、堵塞冷板</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>快接頭、過濾與清潔度</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>無滴漏快接頭</h4><div class="dir">UQD 等通用快接頭</div>
<p>機櫃與 manifold 之間用無滴漏快接頭（dripless quick disconnect），拔開時兩端閥芯自動關閉，只留極少量殘液。選型看：流量 − 壓降曲線（Cv / Kv）、拔插時的溢液量與進氣量、耐壓、濕潤材料、公母端互配性。</p>
<div class="eq">快接頭常是迴路中流速最高的點，壓降佔分支壓降的一大部分；不同廠牌混插要先確認互配性認證。</div></div>
<div class="lc" style="--c:var(--warn)"><h4>過濾</h4><div class="dir">保護最細的流道</div>
<p>冷板微流道比一般管路細很多，過濾等級由冷板最小流道決定，數值依 IT 廠商要求 <span class="tag">依案場</span>。常見做法：CDU 內建主過濾器（可線上切換或旁通）＋沖洗期間的臨時細濾；過濾器壓差要上 BMS 趨勢。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>清潔度</h4><div class="dir">施工決定一半，水質決定另一半</div>
<p>焊渣、切屑、包裝材料、油脂在試車初期會集中到過濾器與冷板。清潔度通常以顆粒數 / 粒徑分布、目視、濁度、細菌數等項目驗收，標準依業主規範；沖洗要沖到連續取樣合格，不是沖固定時間。</p></div>
</div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>鎖定液冷熱量、供液溫度、流量和機櫃壓降；用 PG25 物性和 Darcy-Weisbach 算；壓差點放最不利櫃</td><td><a href="#tcs/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>要有 Row 內每櫃流量分配分析；濕潤材料清單包含 O-ring、軟管、快接頭；清潔和試壓標準要量化</td><td><a href="#tcs/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>不鏽鋼工具專用、切管後封口；TIG 背面充氬；機櫃和 CDU 不參與初期沖洗</td><td><a href="#tcs/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>連續取樣合格才建基準；用超音波流量計實測每櫃流量；L5 用液冷型假負載</td><td><a href="#tcs/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>熱負載沒變但 ΔT 變大或補液變多，就是濾網堵或慢漏；新機櫃上線時加密監視過濾器壓差</td><td><a href="#tcs/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>CDU 的壓差感測點為什麼不放在 CDU 出口？</p><div>放在出口只能保證出口壓差，遠端機櫃可能分不到流量。放在最不利的機櫃或 Row 末端，才能確保每一櫃都夠。</div></div>
<div class="recall"><p>兩片冷板串聯，供液溫度上限要用哪一片來算？</p><div>最後一片。它的入口已經被前一片加熱了約 9 K，晶片外殼溫度最高。</div></div>
<div class="recall"><p>機櫃和 CDU 為什麼不能參與初期沖洗？</p><div>沖洗水裡有焊渣、粉屑，冷板微通道和 CDU 板熱很容易被堵死。要用跳管旁通，洗到連續取樣合格才接上。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>TCS 從 CDU 到冷板，乾淨、相容、不漏是第一要求。</li>
<li>流量和壓降用 PG25 實際物性算，管材用不鏽鋼。</li>
<li>壓差感測點放在最不利機櫃，確保最少那一櫃也夠流量。</li>
<li>串聯冷板時，用最後一片的晶片溫度回推供液溫度上限。</li>
<li>施工最怕髒東西進管：充氬焊、封口、跳管沖洗到合格才接機。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
/* ---------- 冷卻液物性（溫度內插） ---------- */
const PGT=[20,30,40,50,60],PGrho=[1021,1017,1012,1007,1001],PGcp=[3.89,3.91,3.93,3.95,3.97],PGmu=[2.2,1.65,1.3,1.05,0.86]; // ⚠ 推測：ASHRAE 丙二醇表約 25% 濃度估讀；全站統一基準 40 °C：ρ 1,012、cp 3.93、μ 1.3 mPa·s
const lin=(xs,ys,x)=>{if(x<=xs[0])return ys[0]+(x-xs[0])*(ys[1]-ys[0])/(xs[1]-xs[0]);for(let i=1;i<xs.length;i++)if(x<=xs[i])return ys[i-1]+(x-xs[i-1])*(ys[i]-ys[i-1])/(xs[i]-xs[i-1]);const n=xs.length;return ys[n-1]+(x-xs[n-1])*(ys[n-1]-ys[n-2])/(xs[n-1]-xs[n-2])};
const prop=(fl,T)=>fl==='w'?{rho:1000-0.0178*Math.abs(T-4)**1.7,cp:4.18,mu:2.414e-5*10**(247.8/(T+273.15-140))}
  :{rho:lin(PGT,PGrho,T),cp:lin(PGT,PGcp,T),mu:Math.max(0.6,lin(PGT,PGmu,T))/1000};
/* 不鏽鋼管 Sch 10S 內徑（ASME B36.19M） */
const DN=[[50,54.8],[65,66.9],[80,82.8],[100,108.2],[125,134.5],[150,161.5],[200,211.6],[250,264.7],[300,314.8]];
const EPS=0.015e-3;
const fric=Re=>Re<2300?64/Math.max(Re,1):0.25/Math.log10(EPS/(3.7*Dg)+5.74/Re**0.9)**2;
let Dg=0.1615;
let fl='pg';
/* 單段壓降 Pa：流量 q m³/s、長 L、附加 K */
function seg(q,D,L,K,P){if(q<=0)return 0;const A=Math.PI*D*D/4,v=q/A,Re=P.rho*v*D/P.mu;Dg=D;const fr=fric(Re);return (fr*L/D+K)*P.rho*v*v/2}
/* 並聯分支流量分配：rev=true 反向回水 */
function dist(N,Q,D,Lp,kb,P,rev){
  let q=Array(N).fill(Q/N),dP=0;
  for(let it=0;it<120;it++){
    const Ps=[],Pr=Array(N).fill(0);let acc=0,cum=0;
    for(let i=0;i<N;i++){let S=0;for(let j=i;j<N;j++)S+=q[j];acc+=seg(S,D,Lp,0.4,P);Ps[i]=-acc}
    if(!rev){acc=0;for(let i=0;i<N;i++){let R=0;for(let j=i;j<N;j++)R+=q[j];acc+=seg(R,D,Lp,0.4,P);Pr[i]=acc}}
    else{const segR=[];cum=0;for(let k=0;k<N;k++){cum+=q[k];segR[k]=seg(cum,D,Lp,0.4,P)}for(let i=0;i<N;i++){let s=0;for(let k=i;k<N;k++)s+=segR[k];Pr[i]=s}}
    // 找進出口壓差 dP 使總流量 = Q
    let lo=Math.max(...Ps.map((p,i)=>Pr[i]-p)),hi=lo+1e3;
    const tot=d=>Ps.reduce((s,p,i)=>s+Math.sqrt(Math.max(0,d+p-Pr[i])/kb),0);
    while(tot(hi)<Q)hi=lo+(hi-lo)*2;
    for(let b=0;b<60;b++){const m=(lo+hi)/2;tot(m)<Q?lo=m:hi=m}
    dP=(lo+hi)/2;
    const nq=Ps.map((p,i)=>Math.sqrt(Math.max(0,dP+p-Pr[i])/kb));
    let ch=0;q=q.map((x,i)=>{const y=0.5*x+0.5*nq[i];ch=Math.max(ch,Math.abs(y-x)/x);return y});
    if(ch<1e-7)break;
  }
  return{q,dP};
}
function tcRun(){
  const N=+$('tc-n').value,kw=+$('tc-kw').value,Ts=+$('tc-ts').value,dT=+$('tc-dt').value,di=+$('tc-dn').value,Lm=+$('tc-lm').value,dPr=+$('tc-rk').value,Lp=+$('tc-pt').value;
  const [dn,id]=DN[di],D=id/1000;
  out('tc-o1',N+' 櫃');out('tc-o2',kw+' kW');out('tc-o3',Ts+' °C');out('tc-o4',f(dT)+' K');out('tc-o5',`DN${dn}（ID ${f(id,1)} mm）`);out('tc-o6',Lm+' m');out('tc-o7',dPr+' kPa');out('tc-o8',f(Lp)+' m');
  const P=prop(fl,Ts+dT/2);
  const qr=kw/(P.rho*P.cp*dT),Q=qr*N; // m³/s
  const A=Math.PI*D*D/4,v=Q/A,Re=P.rho*v*D/P.mu;Dg=D;const fr=fric(Re),ppm=fr/D*P.rho*v*v/2;
  const dPm=2*Lm*ppm;
  const kb=dPr*1000/(qr*qr);
  const a=dist(N,Q,D,Lp,kb,P,false),b=dist(N,Q,D,Lp,kb,P,true);
  const pa=a.q.map(x=>x/(Q/N)*100),pb=b.q.map(x=>x/(Q/N)*100);
  const mm=arr=>[Math.min(...arr),Math.max(...arr)];
  const [amin,amax]=mm(pa),[bmin,bmax]=mm(pb);
  const lpm=qr*60000,LPM=Q*60000;
  const vlim=v>3?'bad':v>2.5?'mid':'ok',plim=ppm>400?'mid':'ok';
  $('tc-res').innerHTML=ro([['每櫃流量',f(lpm,0),'L/min'],['row 總流量',f(LPM,0),`L/min（${f(Q*3600,1)} m³/h）`]])+
   kv([['冷卻液（平均 '+f(Ts+dT/2,0)+' °C）',fl==='w'?'去離子水':'PG25',`ρ ${f(P.rho,0)} · cp ${f(P.cp,2)} · μ ${f(P.mu*1000,2)} mPa·s`],['每 kW 流量',f(lpm/kw,2),'L/min/kW'],['主管流速',f(v,2),'m/s'],['雷諾數 Re',f(Re/1000,0)+'k',fr?`f = ${f(fr,4)}`:''],['主管單位壓降',f(ppm,0),'Pa/m'],['主管供 + 回壓降',f(dPm/1000,1),'kPa（未含管件）'],['row 進出口壓差（直接回水）',f(a.dP/1000,1),'kPa'],['直接回水 最少 / 最多',`${f(amin,1)} / ${f(amax,1)}`,'% 平均'],['反向回水 最少 / 最多',`${f(bmin,1)} / ${f(bmax,1)}`,'% 平均'],['CDU 外部壓差需求（估）',f((dPm+a.dP)/1000,0),'kPa，另加管件與閥']])+
   `<div class="alert ${vlim}">${vlim==='ok'?`<b>主管流速 ${f(v,2)} m/s：</b>在不鏽鋼主管常用範圍內。`:`<b>主管流速 ${f(v,2)} m/s 偏高：</b>壓降、噪音與沖蝕風險上升，快接頭與冷板的流速會更高；考慮放大管徑或分成兩條 row 迴路。`}${plim==='mid'?` 單位壓降 ${f(ppm,0)} Pa/m 超過 ASHRAE 一般設計範圍 100–400 Pa/m 上限。`:''}</div>`+
   (amax-amin>10?`<div class="alert bad"><b>直接回水分配不均：</b>近端 ${f(amax,1)}%、遠端 ${f(amin,1)}%，header 壓降已不能忽略。對策：放大 manifold、改反向回水（${f(bmin,1)}–${f(bmax,1)}%），或在每櫃加平衡 / 流量控制。</div>`
   :amax-amin>4?`<div class="alert mid"><b>直接回水偏差 ${f(amax-amin,1)} 個百分點：</b>近端多、遠端少。是否可接受看 IT 廠商對每櫃最小流量的要求；遠端機櫃要以最小流量檢核。</div>`
   :`<div class="alert ok"><b>分配均勻：</b>分支壓降（${dPr} kPa）遠大於 header 壓降，直接回水即可。試著選「manifold 偏小」看差異。</div>`);
  /* ---- SVG ---- */
  const X0=60,X1=650,W=(X1-X0)/N;
  let s='';
  // header 示意
  const ys=40,yr=96;
  s+=`<text class="o-sm" x="${X0}" y="20" fill="var(--mute)">Row manifold（${N} 櫃並聯）</text>`;
  s+=`<line x1="${X0-30}" x2="${X1}" y1="${ys}" y2="${ys}" stroke="var(--cold)" stroke-width="5"/><path d="M${X0-20} ${ys}l-10 -7v14z" fill="var(--cold)"/>`;
  s+=`<text class="o-sm k-cold" x="${X0-34}" y="${ys-10}">供液</text>`;
  s+=`<line x1="${X0-30}" x2="${X1+15}" y1="${yr}" y2="${yr}" stroke="var(--hot)" stroke-width="5"/>`;
  s+=`<path d="M${X0-40} ${yr}l10 -7v14z" fill="var(--hot)"/><text class="o-sm k-hot" x="${X0-34}" y="${yr+22}">直接回水出口</text>`;
  s+=`<path d="M${X1+25} ${yr}l-10 -7v14z" fill="var(--hot)"/><text class="o-sm k-hot" x="${X1+20}" y="${yr+22}" text-anchor="end">反向回水出口</text>`;
  for(let i=0;i<N;i++){const cx=X0+W*(i+.5),bw=Math.min(26,W*.6);
    s+=`<line x1="${cx-bw/4}" x2="${cx-bw/4}" y1="${ys}" y2="${yr-28}" stroke="var(--cold)" stroke-width="2"/><line x1="${cx+bw/4}" x2="${cx+bw/4}" y1="${yr-12}" y2="${yr}" stroke="var(--hot)" stroke-width="2"/>`;
    s+=`<rect x="${cx-bw/2}" y="${yr-30}" width="${bw}" height="18" rx="3" fill="var(--panel)" stroke="var(--mute)"/>`;}
  // 長條
  const all=[...pa,...pb],lo=Math.min(90,Math.floor(Math.min(...all)/5)*5),hi=Math.max(110,Math.ceil(Math.max(...all)/5)*5);
  const Y=p=>400-(p-lo)/(hi-lo)*250;
  s+=`<rect x="${X0}" y="${Y(105)}" width="${X1-X0}" height="${Y(95)-Y(105)}" fill="var(--mute)" fill-opacity=".12"/>`;
  for(let p=lo;p<=hi;p+=(hi-lo>40?10:5))s+=`<line x1="${X0}" x2="${X1}" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--grid2)"/><text class="tk" x="${X0-6}" y="${Y(p)+4}" text-anchor="end">${p}%</text>`;
  s+=`<line x1="${X0}" x2="${X1}" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  for(let i=0;i<N;i++){const cx=X0+W*(i+.5),bw=Math.min(16,W*.36);
    const r1=Math.min(Y(pa[i]),Y(100)),h1=Math.abs(Y(pa[i])-Y(100)),r2=Math.min(Y(pb[i]),Y(100)),h2=Math.abs(Y(pb[i])-Y(100));
    s+=`<rect x="${cx-bw}" y="${r1}" width="${bw}" height="${Math.max(h1,1.5)}" fill="var(--hot)"/><rect x="${cx}" y="${r2}" width="${bw}" height="${Math.max(h2,1.5)}" fill="var(--cold)"/>`;
    if(N<=14||i%2===0)s+=`<text class="tk" x="${cx}" y="418" text-anchor="middle">${i+1}</text>`}
  s+=`<text class="at" x="${(X0+X1)/2}" y="436" text-anchor="middle">機櫃編號（1 = 供液進口端）</text>`;
  s+=`<rect x="${X1-210}" y="${Y(hi)-2}" width="10" height="10" fill="var(--hot)"/><text class="o-sm" x="${X1-196}" y="${Y(hi)+7}">直接回水</text><rect x="${X1-120}" y="${Y(hi)-2}" width="10" height="10" fill="var(--cold)"/><text class="o-sm" x="${X1-106}" y="${Y(hi)+7}">反向回水</text>`;
  $('tc-svg').innerHTML=s;
  cpRun();
}
/* ---------- 串聯冷板 ---------- */
function cpRun(){
  const Pw=+$('cp-p').value,R=+$('cp-r').value,q=+$('cp-q').value,ti=+$('cp-ti').value,n=+$('cp-ns').value;
  out('cp-o1',Pw+' W');out('cp-o2',f(R,3)+' K/W');out('cp-o3',f(q)+' L/min');out('cp-o4',ti+' °C');out('cp-o5',n+' 片');
  const P=prop(fl,ti+5),m=q/60000*P.rho,dt=Pw/1000/(m*P.cp);
  const rows=[];let t=ti;for(let i=0;i<n;i++){rows.push([t,t+dt,t+Pw*R]);t+=dt}
  const tmax=Math.max(...rows.map(r=>r[2])),tmin=ti;
  const lo=Math.floor(tmin/5)*5-5,hi=Math.max(lo+30,Math.ceil(tmax/5)*5+5);
  const X0=70,X1=610,Y=v=>290-(v-lo)/(hi-lo)*250,W=(X1-X0)/n;
  let s='';
  for(let v=lo;v<=hi;v+=5)s+=`<line x1="${X0}" x2="${X1}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid2)"/><text class="tk" x="${X0-8}" y="${Y(v)+4}" text-anchor="end">${v}°C</text>`;
  const pts=[[X0,Y(ti)]];
  rows.forEach((r,i)=>{const xa=X0+W*i,xb=xa+W,xm=xa+W/2;
    s+=`<rect x="${xa+W*.2}" y="300" width="${W*.6}" height="14" rx="3" fill="var(--panel)" stroke="var(--mute)"/><text class="tk" x="${xm}" y="325" text-anchor="middle">冷板 ${i+1}</text>`;
    pts.push([xa+W*.2,Y(r[0])],[xa+W*.8,Y(r[1])],[xb,Y(r[1])]);
    s+=`<line class="o-ln k-hot" x1="${xm}" y1="${Y(r[0])}" x2="${xm}" y2="${Y(r[2])}"/><g class="k-hot"><circle class="o-pt" cx="${xm}" cy="${Y(r[2])}" r="6"/><text class="o-sm" x="${xm}" y="${Y(r[2])-12}" text-anchor="middle">外殼 ${f(r[2])}°C</text></g>`;
    s+=`<text class="o-sm k-cold" x="${xa+W*.8}" y="${Y(r[1])+18}" text-anchor="middle">出 ${f(r[1])}°C</text>`});
  s+=`<path d="${pth(pts)}" fill="none" stroke="var(--cold)" stroke-width="3"/>`;
  $('tc-cp').innerHTML=s;
  const last=rows[rows.length-1];
  $('cp-res').innerHTML=ro([['每片溫升',f(dt,1),'K'],['最熱晶片外殼',f(last[2],1),'°C']])+
   kv([['冷板組出口溫度',f(last[1],1),'°C'],['第一片 vs 最後一片外殼溫差',f(last[2]-rows[0][2],1),'K'],['P × R<sub>th</sub>（每片對入口溫升）',f(Pw*R,1),'K']])+
   `<div class="alert ${n>1&&last[2]-rows[0][2]>5?'mid':'ok'}">${n>1?`串聯後最後一片冷板入口已比第一片高 ${f(last[0]-ti,1)} K。供液溫度上限要以<b>最後一片</b>的外殼溫度回推；加大流量或改並聯可縮小差距，但壓降與流量需求會增加。`:'單片冷板：外殼溫度 = 入口溫度 + P × R<sub>th</sub>。加大流量讓 R<sub>th</sub> 下降，但效果遞減（看型錄熱阻 − 流量曲線）。'}</div>`;
}
/* ---------- 熱路徑示意（靜態） ---------- */
(function(){
  const box=(x,w,c,t1,t2)=>`<rect x="${x}" y="70" width="${w}" height="64" rx="10" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.6"/><text x="${x+w/2}" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${t1}</text><text x="${x+w/2}" y="118" text-anchor="middle" font-size="11.5" fill="var(--mute)">${t2}</text>`;
  const ar=(x1,x2,y,c)=>`<line x1="${x1}" x2="${x2-8}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="2.4"/><path d="M${x2} ${y}l-10 -6v12z" fill="${c}"/>`;
  let s=box(10,100,'var(--hot)','晶片','外殼溫度上限')+box(140,110,'var(--mix)','冷板','Rth = ΔT / P')+box(280,120,'var(--warn)','rack manifold','快接頭 · 軟管')+box(430,110,'var(--h)','row manifold','主管 · 過濾')+box(570,100,'var(--cold)','CDU','熱交換 → 一次側');
  s+=ar(110,140,102,'var(--hot)')+ar(250,280,102,'var(--mix)')+ar(400,430,102,'var(--warn)')+ar(540,570,102,'var(--h)');
  s+=`<text x="340" y="30" text-anchor="middle" font-size="13" fill="var(--ink)" font-weight="600">熱流方向 →（冷卻液回液）</text>`;
  s+=`<path d="M620 140V180H60V140" fill="none" stroke="var(--cold)" stroke-width="2" stroke-dasharray="6 4"/><path d="M60 140l-6 10h12z" fill="var(--cold)"/><text x="340" y="200" text-anchor="middle" font-size="12" fill="var(--cold)">供液：CDU → 主管 → manifold → 冷板（低溫側）</text>`;
  $('tc-path').innerHTML=s;
})();
['tc-n','tc-kw','tc-ts','tc-dt','tc-dn','tc-lm','tc-rk','tc-pt'].forEach(id=>$(id).addEventListener('input',tcRun));
['cp-p','cp-r','cp-q','cp-ti','cp-ns'].forEach(id=>$(id).addEventListener('input',cpRun));
const setFl=v=>{fl=v;document.querySelectorAll('#tc-fl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===v))};
document.querySelectorAll('#tc-fl button').forEach(b=>b.addEventListener('click',()=>{setFl(b.dataset.f);tcRun()}));
document.querySelectorAll('[data-tc]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.tc.split(',');setFl(v[0]);['tc-n','tc-kw','tc-ts','tc-dt','tc-dn','tc-lm','tc-rk','tc-pt'].forEach((id,i)=>$(id).value=v[i+1]);tcRun()}));
rsz.observe($('tc-svg'));tcRun();
}});
HV.concept({id:'revret',name:'反向回水 Reverse return',home:'tcs',desc:'回水出口在另一端，各並聯分支路徑長度相等，流量自然平衡'});
HV.concept({id:'rcp',name:'冷板熱阻 Rth',home:'tcs',desc:'(T_case − T_in) / P；串聯冷板下游入口較熱'});
