/* 模組：冰水機 · 水溫 · 跳機 */
HV.mod({id:'chiller',links:['tower','pump','coil','mau'],concepts:['lift','surge','cop','ecwt','lowdt'],sys:'source',dom:['dc','cr'],order:50,name:'冰水機 · 水溫 · 跳機',short:'冰水機',desc:'水溫決定高低壓、保護與跳機模擬、排查表、喘振',
html:`<div class="band">
<div class="intro">
<div><h2>冰水機：水溫怎麼決定高低壓，什麼情況會跳機</h2>
<p>冷卻水進水溫度決定冷凝壓力，冰水出水溫度決定蒸發壓力，兩者之差就是壓縮機的揚程。調整下方水溫、流量與結垢，看冷媒側溫度、電流與各項保護如何反應。</p></div>
<div class="key">1 RT = 3.517 kW = 3,024 kcal/h</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>冷卻水決定高壓，冰水決定低壓</b>冷卻水進水越熱，冷凝壓力越高；冰水出水越冷，蒸發壓力越低。兩者的差距就是壓縮機要做的揚程，揚程越大越耗電。</div>
  <div><b>水溫太高、太低都會跳機</b>冷卻水太熱會高壓跳機；冬天冷卻水太冷，高低壓差不夠，供油和供液不良，反而低壓跳機。冰水流量不足會觸發防凍。</div>
  <div><b>跳機後先看原因，不要直接復歸</b>先記下跳機前的壓力、水溫、電流和導葉開度，找到原因再開。同一原因重複跳機會傷壓縮機。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="c-lad" class="lad" viewBox="0 0 640 440" role="img" aria-label="冰水機溫度階梯"></svg></div>
<p class="hint">溫度階梯：上方為冷凝器（冷卻水 → 冷媒冷凝溫度），下方為蒸發器（冰水 → 冷媒蒸發溫度）。兩條冷媒溫度之間的距離就是壓縮機要做的「揚程 Lift」，越大越耗電、越接近高壓與喘振。紅色虛線為示意保護設定值。</p>
</div>
<div class="card">
<div class="grp"><h4>水側條件</h4>
<label class="sl"><span class="r"><span>冷卻水進水溫度 ECWT</span><output id="ch-o1"></output></span><input type="range" id="ch-ecw" min="10" max="40" step="0.5" value="32"></label>
<label class="sl"><span class="r"><span>冰水出水設定 LCHWT</span><output id="ch-o2"></output></span><input type="range" id="ch-lch" min="4" max="20" step="0.5" value="7"></label>
<label class="sl"><span class="r"><span>負載</span><output id="ch-o3"></output></span><input type="range" id="ch-ld" min="10" max="115" step="1" value="80"></label>
<label class="sl"><span class="r"><span>冷卻水流量（設計 = 100%）</span><output id="ch-o4"></output></span><input type="range" id="ch-cf" min="30" max="120" step="1" value="100"></label>
<label class="sl"><span class="r"><span>冰水流量（設計 = 100%）</span><output id="ch-o5"></output></span><input type="range" id="ch-ef" min="30" max="120" step="1" value="100"></label>
<label class="sl"><span class="r"><span>冷凝器結垢 / 不凝結氣體（額外趨近溫度）</span><output id="ch-o6"></output></span><input type="range" id="ch-fo" min="0" max="6" step="0.5" value="0"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-cs="32,7,80,100,100,0">設計夏季</button><button class="chip" data-cs="38,7,100,75,100,4">塔散熱差 + 結垢</button><button class="chip" data-cs="13,7,35,100,100,0">冬季冷卻水過冷</button><button class="chip" data-cs="30,5,70,100,45,0">冰水流量不足</button><button class="chip" data-cs="29,18,80,100,100,0">AIDC 高溫冰水</button>
</div></div>
<div class="grp"><h4>運轉狀態（示意模型，R-134a 離心機）</h4><div id="ch-ro"></div></div>
<div class="grp"><h4>保護與跳機判斷</h4><div class="prot" id="ch-prot"></div>
<p class="note">保護設定值為示意，實際依原廠控制器與冷媒（R-134a、R-513A、R-1233zd 低壓機差異很大）為準。</p></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：台灣夏季設計點</h3>
<p class="lead">用上方計算機的預設值（冷卻水進水 32 °C、冰水出水 7 °C、負載 80%）。</p>
<div class="doc">
<ol class="flow">
<li><b>冷凝側（高壓）</b>冷卻水 32 °C 進、36 °C 出，冷凝飽和溫度約 <b>37.1 °C</b>，壓力約 839 kPa(g)。</li>
<li><b>蒸發側（低壓）</b>冰水 11 °C 回、7 °C 出，蒸發飽和溫度約 <b>5.7 °C</b>，壓力約 257 kPa(g)；蒸發器趨近 1.3 K。</li>
<li><b>揚程</b>37.1 − 5.7 ≈ <b>31.4 K</b>，壓縮比 2.62。</li>
<li><b>效率</b>COP 約 <b>5.79</b>（0.607 kW/RT），各項保護正常。</li>
</ol>
<div class="call warn"><b>按「塔散熱差 ＋ 結垢」看看</b>冷卻水進水 38 °C、冷凝器多 4 K 趨近，冷凝溫度衝到約 50.5 °C、揚程 45 K，COP 掉到 4.32，耗電是設計點的 131%，最後高壓和電流一起跳機。</div>
<div class="call warn"><b>按「冬季冷卻水過冷」看看</b>冷卻水只有 13 °C，COP 看起來高達 10.5，但壓縮比只剩 1.35，高低壓差不夠，會「最小壓差」跳機。所以冬天要用水塔風扇變頻或旁通閥，維持最低冷卻水溫度。</div>
<div class="call tip"><b>按「AIDC 高溫冰水」比較</b>冰水出水提高到 18 °C，蒸發溫度約 16.7 °C、揚程降到約 17 K，COP 約 9.5，耗電只有設計點的 47%。這就是液冷和高溫冰水省電的原因。</div>
</div>
</div>

<div class="sec">
<h3>四個水溫，各自影響主機的哪一端</h3>
<p class="lead">冰水機只看得到四個水溫，但冷媒側的冷凝壓力、蒸發壓力全由它們決定。記住一句話：<b>冷卻水決定高壓，冰水決定低壓，兩者之差決定耗電。</b></p>
<div class="scroll"><table class="stack">
<thead><tr><th>水溫</th><th>常用設計值</th><th>決定冷媒側的</th><th>偏高時</th><th>偏低時</th></tr></thead>
<tbody>
<tr><td><b>冷卻水進水 ECWT</b></td><td>台灣 32°C（AHRI 測試 29.4°C）</td><td>冷凝溫度 / 高壓</td><td>高壓上升、電流上升、COP 下降、喘振邊界逼近，嚴重時高壓跳機</td><td>省電，但過低時壓差不足：供油、供液不良，蒸發壓力被拉低而低壓跳機</td></tr>
<tr><td><b>冷卻水出水 LCWT</b></td><td>37°C（ΔT 5°C）</td><td>冷凝器負荷是否排得掉</td><td>流量不足或負載過大；ΔT 遠大於 5°C 代表流量不足</td><td>ΔT 很小代表負載低或流量過大（泵浦耗電浪費）</td></tr>
<tr><td><b>冰水回水（進水）</b></td><td>12°C</td><td>主機實際負載</td><td>開機時回水溫度高，負載瞬間大 → 需緩載 (soft load) 與限電流 (demand limit)，否則過電流</td><td>回水溫度低、ΔT 太小 → 低 ΔT 症候群，主機開很多台卻都只帶低載</td></tr>
<tr><td><b>冰水出水 LCHWT</b></td><td>7°C（AIDC 液冷 / 精密空調系統可用 18–20°C 以上）</td><td>蒸發溫度 / 低壓</td><td>每升 1°C，耗電約降 2–4%（經驗值）；但除濕能力下降</td><td>蒸發溫度接近 0°C，有凍管風險，觸發防凍 / 低壓跳機</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>冷卻水溫「太高」與「太低」都會跳機</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>太高：高壓跳機</h4><div class="dir">冷凝溫度 ↑ → 高壓 ↑ → 揚程 ↑</div>
<p>常見原因：冷卻水塔風扇故障或填料堵塞、外氣濕球高、冷卻水量不足（Y 型過濾器堵、泵浦故障）、冷凝器銅管結垢、冷媒側有不凝結氣體、冷媒過量。</p>
<p>連帶效應：電流上升到限電流、離心機在低載時進入喘振、排氣溫度高。</p>
<div class="eq">判斷：冷凝器趨近溫度 = 冷凝飽和溫度 − 冷卻水出水溫度。新機約 0.5–1.5°C；持續上升代表結垢或不凝氣，需洗管或排氣 (purge)。</div></div>
<div class="lc" style="--c:var(--cold)"><h4>太低：壓差不足</h4><div class="dir">冷凝壓力 ↓ → 高低壓差 ↓</div>
<p>冬季或過渡季冷卻水塔全開、外氣冷，冷卻水降到 15°C 以下時，冷凝壓力太低：</p>
<p>螺旋機靠壓差噴油，壓差不足會油壓差跳機；膨脹閥 / 孔板前後壓差不足，供液不夠，蒸發壓力被拉低而低壓跳機；離心機回油不良。</p>
<div class="eq">對策：冷卻水塔風扇變頻或減台、塔旁通三通閥維持最低進水溫度、冷凝器出水閥做壓力控制 (head pressure control)。最低允許 ECWT 依原廠，啟動時需求通常比運轉時更嚴。</div></div>
<div class="lc" style="--c:var(--dp)"><h4>冰水側：低壓、防凍跳機</h4><div class="dir">蒸發溫度 ↓ → 低壓 / 凍管</div>
<p>冰水流量不足（泵浦跳脫、閥門誤關、過濾器堵）時，管內水流慢，局部結冰會脹破銅管，所以控制器設有流量開關與防凍保護。</p>
<p>冰水設定太低、冷媒不足、蒸發器結垢或冷媒中積油，也會讓蒸發溫度偏低。</p>
<div class="eq">判斷：蒸發器趨近溫度 = 冰水出水溫度 − 蒸發飽和溫度，正常約 0.5–2°C；變大代表冷媒不足、結垢或積油。</div></div>
<div class="lc" style="--c:var(--warn)"><h4>電流：過載與限電流</h4><div class="dir">高揚程 × 高負載 = 高電流</div>
<p>夏季午後冷卻水溫高、加上冰水回水溫度高（例如停機後重新開機），壓縮機同時要做大揚程與大流量，電流衝到額定 (RLA) 以上。</p>
<div class="eq">控制器會先限電流 (demand limit) 鎖住導葉開度，仍不行才過電流跳機。開機採緩載，避免一開機就全載拉降。</div></div>
<div class="lc" style="--c:var(--mix)"><h4>喘振（離心機）</h4><div class="dir">低負載 + 高揚程</div>
<p>冷卻水溫高、負載又低時，最容易越過喘振線。控制器會判斷電流擺動或壓力脈動，連續喘振會跳機保護。對策與原理見本頁下方喘振互動圖。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>節能方向</h4><div class="dir">降低揚程就是省電</div>
<p>經驗上冷卻水進水溫度每降 1°C、或冰水出水溫度每升 1°C，主機耗電約省 2–4%。但冷卻水溫降低要多開冷卻水塔風扇，需做主機 + 水塔 + 泵浦的系統最佳化，而不是只看主機。</p></div>
</div></div>

<div class="sec">
<h3>跳機訊息排查表</h3>
<p class="lead">跳機後先記錄控制器畫面上的跳機前資料（壓力、水溫、電流、導葉開度），不要直接復歸再開；同一原因重複跳機會損傷壓縮機。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>跳機訊息</th><th>先看什麼</th><th>常見原因</th><th>處置</th></tr></thead>
<tbody>
<tr><td><b>冷凝高壓 HP</b></td><td>冷卻水進出水溫度、ΔT、冷凝器趨近溫度</td><td>冷卻水塔散熱差、冷卻水量不足、結垢、不凝結氣體、冷媒過量</td><td>查冷卻水塔風扇與灑水、清 Y 型過濾器、量冷卻水流量、洗冷凝器、執行排氣</td></tr>
<tr><td><b>蒸發低壓 / 低溫 LP</b></td><td>冰水出水溫度、蒸發器趨近溫度、冷媒液位視窗</td><td>冰水流量不足、冷媒不足或洩漏、冷卻水溫太低造成供液不足、膨脹裝置故障</td><td>確認冰水泵與閥門、查漏、檢查冷卻水塔旁通控制、檢查膨脹閥 / 液位控制</td></tr>
<tr><td><b>冰水防凍</b></td><td>冰水出水溫度與設定值</td><td>設定太低、流量突降、負載驟降而卸載不及</td><td>提高設定、檢查流量、檢討台數控制與最低流量旁通</td></tr>
<tr><td><b>冰水 / 冷卻水斷流</b></td><td>流量開關、壓差開關、泵浦運轉狀態</td><td>泵浦跳脫、閥門未開、過濾器堵、流量開關故障</td><td>確認泵浦與連鎖順序、清過濾器、測試流量開關</td></tr>
<tr><td><b>油壓差低</b></td><td>油壓、油溫、油位、冷卻水溫</td><td>冷卻水溫太低（壓差不足）、油過濾器堵、油中溶冷媒多（油加熱器未通電）</td><td>提高冷卻水最低溫度、換油濾、停機期間保持油加熱器通電</td></tr>
<tr><td><b>過電流 / 馬達過載</b></td><td>電流、電壓、冷凝壓力</td><td>高揚程大負載、電壓不平衡或過低、限電流設定不當</td><td>先解決高壓原因、量測三相電壓、檢查緩載與限電流設定</td></tr>
<tr><td><b>喘振</b></td><td>負載、冷卻水溫、導葉開度、電流擺動</td><td>低負載時冷卻水溫偏高、單機低載運轉</td><td>降低冷卻水溫、調整台數控制避免低載、確認熱氣旁通動作</td></tr>
<tr><td><b>排氣溫度 / 馬達繞組溫度高</b></td><td>排氣溫度、馬達冷卻冷媒流量</td><td>高壓比、冷媒不足、馬達冷卻管路堵塞</td><td>檢查冷媒量與馬達冷卻迴路、降低揚程</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>開機與停機順序</h3>
<p class="lead">多數斷流與低壓跳機都出在順序不對：主機一定最後開、最先停，水側先建立流量。</p>
<ol class="steps">
<li><b>冷卻水泵</b><br>建立冷卻水流量，冷卻水塔視水溫延遲啟動風扇。</li>
<li><b>冰水泵</b><br>建立冰水流量，確認一次側流量開關導通。</li>
<li><b>確認連鎖</b><br>兩側流量開關、油加熱器已通電足夠時間、無警報。</li>
<li><b>主機啟動</b><br>緩載 (soft load) 逐步打開導葉，配合限電流。</li>
<li><b>停機反序</b><br>主機先停並卸載，水泵延時數分鐘再停，帶走殘熱與防凍。</li>
</ol>
</div>
</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>能力與能效公式</h3>

<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>冷凍能力</h4><div class="eq">Q [kW] = ṁ · Cp · ΔT = 0.0698 × LPM × ΔT<br>Q [RT] = LPM × ΔT / 50.4</div><p style="margin-top:8px">ΔT = 5°C 時每 RT 約需 <b>10.1 LPM（2.67 GPM）</b>；美規 ΔT = 10°F 為 2.4 GPM/RT。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>COP 與 kW/RT</h4><div class="eq">COP = 冷凍能力 kW / 輸入功率 kW<br>kW/RT = 3.517 / COP</div><p style="margin-top:8px">COP 6.5 ≈ 0.54 kW/RT。比較時需同為 AHRI 550/590 條件（冰水 6.7°C 出水、冷卻水 29.4°C 進水）。</p></div>
<div class="lc" style="--c:var(--h)"><h4>IPLV / NPLV</h4><div class="eq">IPLV = 0.01A + 0.42B + 0.45C + 0.12D（以 COP 計）<br>以 kW/RT 計：IPLV = 1 / (0.01/A + 0.42/B + 0.45/C + 0.12/D)</div><p style="margin-top:8px">A/B/C/D 為 100/75/50/25% 負載效率；部分負載時冷卻水溫依標準逐步降低。NPLV 為非標準條件下的同一算法。</p></div>
</div>
</div>
<div class="sec">
<h3>四種壓縮機型</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>機型</th><th>壓縮原理</th><th>常見容量</th><th class="n">滿載 COP（水冷）</th><th>特性與應用</th></tr></thead>
<tbody>
<tr><td><b>渦卷式 Scroll</b></td><td>容積式</td><td>5–150 RT（多機頭）</td><td class="n">3.5–4.8</td><td>結構簡單、震動低，多機頭模組化；常見於氣冷模組機與中小型建築。</td></tr>
<tr><td><b>螺旋式 Screw</b></td><td>容積式（單 / 雙螺桿）</td><td>80–600 RT</td><td class="n">4.8–6.0</td><td>可承受高壓比，<b>無喘振問題</b>；滑閥或變頻做容量控制，適合高揚程熱回收與中型廠房。</td></tr>
<tr><td><b>離心式 Centrifugal</b></td><td>速度型（動力式）</td><td>300–3,000+ RT</td><td class="n">6.0–7.0</td><td>單機容量大、滿載效率高；低負載高壓比有<b>喘振風險</b>，需 IGV、變頻、熱氣旁通協同控制。</td></tr>
<tr><td><b>磁浮變頻離心</b></td><td>無油速度型</td><td>多為 60–1,500 RT（多壓縮機組合）</td><td class="n">5.8–6.8</td><td>磁浮軸承無潤滑油、軟啟動電流低、部分負載效率極佳；最低負載受喘振限制，低負載時靠降速與 IGV 擴展範圍。</td></tr>
</tbody></table></div>
<p class="note">COP 範圍為一般市售水冷機型於 AHRI 條件下的概略值，實際依冷媒、容量與廠牌而異。</p>
</div>
<div class="sec">
<h3>離心機喘振 (Compressor Surge)</h3>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-surge" class="chart" viewBox="0 0 680 420" role="img" aria-label="喘振圖"></svg></div></div>
<div class="card">
<label class="sl"><span class="r"><span>冷凍負載（冷媒體積流量）</span><output id="su-lo"></output></span><input type="range" id="su-l" min="10" max="100" step="1" value="70"></label>
<label class="sl"><span class="r"><span>壓比 / 揚程（冷卻水溫、污垢）</span><output id="su-po"></output></span><input type="range" id="su-p" min="0.7" max="1.6" step="0.05" value="1"></label>
<div id="su-res"></div>
<div class="say" style="font-size:14px">
<p style="margin:0 0 8px"><strong>成因：</strong>葉輪能產生的揚程隨流量降低而有上限。流量太小、冷凝壓力又太高時，葉輪出口壓力不足以克服冷凝器背壓，氣流分離失速，冷凝器高壓氣體倒灌回葉輪；背壓降下後又恢復正流，每秒數次循環，伴隨低頻吼聲、電流大幅擺動，長時間會損傷軸承與葉輪。</p>
<p style="margin:0"><strong>對策：</strong>IGV 與變頻協同（低負載先關導葉再降速，避免轉速太低失去揚程）；熱氣旁通維持最小流量；降低冷卻水溫與清洗冷凝器銅管降低壓比；控制器設定喘振控制線 (surge control line) 保留餘裕。試車時以不同冷卻水溫測出喘振邊界並寫入控制器，即現場所稱的喘振標定。</p>
</div>
</div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先定四個水溫和負載；用案場水溫重跑選型，不直接用 AHRI 額定值；看全年加權耗電；VPF 要設最小流量旁通</td><td><a href="#chiller/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>先核冷卻水 32 °C、積垢係數和流量；水側壓降回頭檢查泵浦；預留抽管空間</td><td><a href="#chiller/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>沖洗時主機要旁通；避震不能重複疊加；管重不能壓在法蘭上</td><td><a href="#chiller/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>Pre-start 條件沒完成不開機；單機試車的 Approach 留作基準；L4 / L5 驗證序控和斷電復電</td><td><a href="#chiller/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>每天看蒸發器和冷凝器 Approach 的趨勢；依 Approach 決定洗管時機；跳機先查原因再復歸</td><td><a href="#chiller/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冷凝器 Approach 從 1 K 慢慢升到 3 K，代表什麼？</p><div>冷凝器銅管結垢，或冷媒側有不凝結氣體。要洗管或執行排氣。</div></div>
<div class="recall"><p>冬天冷卻水很冷，COP 很高，為什麼還會跳機？</p><div>高低壓差不夠，螺旋機供油、膨脹裝置供液都不足，會油壓差或低壓跳機。要維持最低冷卻水溫度。</div></div>
<div class="recall"><p>冰水出水溫度從 7 °C 提高到 18 °C，主機耗電會怎樣？</p><div>蒸發溫度跟著提高，揚程變小，耗電大約降到一半。經驗上冰水每升 1 °C 省 2–4%。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>冷卻水決定高壓，冰水決定低壓，兩者之差就是揚程。</li>
<li>揚程越大越耗電，也越接近高壓跳機和喘振。</li>
<li>冷卻水太冷也會跳機，冬天要維持最低進水溫度。</li>
<li>選型要用台灣 32 °C 和案場積垢重跑，不能只看 AHRI 額定值。</li>
<li>日常看兩端 Approach 的趨勢，依趨勢洗管；跳機先查原因。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
/* ================= VIEW 6 SURGE ================= */
function suRun(){
  const L=+$('su-l').value,r=+$('su-p').value;
  out('su-lo',L+' %');out('su-po',r===1?'正常（1.00×）':r>1?`偏高 ${r.toFixed(2)}×`:`偏低 ${r.toFixed(2)}×`);
  const x=70+(L-10)/90*530,y=330-(r-.7)/.9*270;
  const xs=y2=>190+(340-y2)/300*110;
  const surge=x<=xs(y);
  let s=`<path class="ax" d="M70 30V340H640"/>`;
  s+=`<path d="M70 30H300L190 340H70Z" fill="var(--hot)" fill-opacity=".12"/>`;
  s+=`<line x1="190" y1="340" x2="300" y2="30" stroke="var(--hot)" stroke-width="2.6" stroke-dasharray="7 4"/>`;
  s+=`<text class="o-pl k-hot" x="130" y="120" text-anchor="middle">喘振區</text><text class="o-sm k-hot" x="130" y="138" text-anchor="middle">Surge region</text>`;
  s+=`<text class="o-sm k-hot" x="255" y="60" transform="rotate(-70 255 60)" text-anchor="end">喘振線</text>`;
  s+=`<line x1="214" y1="340" x2="324" y2="30" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="3 3"/><text class="o-sm k-warn" x="330" y="46">控制線（含餘裕）</text>`;
  s+=`<text class="o-pl k-wb" x="480" y="300" text-anchor="middle">穩定運轉區</text>`;
  [[1,'100% 速度','var(--cold)',[285,80],[620,290]],[.8,'80%','var(--cold)',[250,165],[530,320]],[.6,'60%','var(--cold)',[220,245],[430,335]]].forEach(([,n,col,a,b])=>{
    s+=`<path d="M${a[0]} ${a[1]}Q${(a[0]+b[0])/2} ${a[1]-6} ${b[0]} ${b[1]}" fill="none" stroke="${col}" stroke-width="2" opacity=".7"/><text class="tk" x="${b[0]-4}" y="${b[1]-6}" text-anchor="end">${n}</text>`});
  s+=`<text class="at" x="355" y="372" text-anchor="middle">冷媒體積流量（負載 %）</text><text class="at" x="26" y="185" text-anchor="middle" transform="rotate(-90 26 185)">壓比 Pc / Pe</text>`;
  s+=`<line class="o-ln k-ink" x1="70" y1="${y}" x2="${x}" y2="${y}"/><line class="o-ln k-ink" x1="${x}" y1="${y}" x2="${x}" y2="340"/>`;
  s+=`<circle class="halo" cx="${x}" cy="${y}" r="15" style="fill:${surge?'var(--hot)':'var(--ok)'}"/><g class="${surge?'k-hot':'k-wb'}"><circle class="o-pt" cx="${x}" cy="${y}" r="7"/><text class="o-pl" x="${x>470?x-14:x+14}" y="${y-12}" text-anchor="${x>470?'end':'start'}">${surge?'喘振！':'穩定運轉'}</text></g>`;
  $('c-surge').innerHTML=s;
  $('su-res').innerHTML=surge?`<div class="alert bad"><b>工作點越過喘振線：</b>負載 ${L}% 且壓比 ${r.toFixed(2)}×，葉輪揚程不足以克服冷凝器背壓，冷媒反覆倒流。處置：開熱氣旁通、降低冷卻水溫或增加負載；長期則清洗冷凝器、檢討台數控制避免單機低載。</div>`
   :x<=xs(y)+24?`<div class="alert mid"><b>接近喘振控制線：</b>控制器會開始限制 IGV 關度、提高轉速或開啟熱氣旁通。</div>`
   :`<div class="alert ok"><b>穩定：</b>試著把負載拉到 30% 以下、壓比拉高到 1.3× 以上，觀察工作點跨進喘振區。</div>`;
}
['su-l','su-p'].forEach(id=>$(id).addEventListener('input',suRun));
/* ================= VIEW 6 CHILLER LIFT / TRIPS ================= */
const R134=[[-10,200.6],[-5,243.5],[0,292.8],[5,349.6],[10,414.6],[15,488.6],[20,571.7],[25,665.8],[30,770.2],[35,887.5],[40,1016.6],[45,1160.5],[50,1318.1],[55,1491.6],[60,1681.8],[65,1889.9]];
function pR(t){const a=R134;if(t<=a[0][0])return a[0][1]*Math.exp((t-a[0][0])*0.0386);for(let i=1;i<a.length;i++)if(t<=a[i][0]){const [t0,p0]=a[i-1],[t1,p1]=a[i];return Math.exp(Math.log(p0)+(t-t0)/(t1-t0)*(Math.log(p1)-Math.log(p0)))}const [t0,p0]=a[a.length-2],[t1,p1]=a[a.length-1];return Math.exp(Math.log(p1)+(t-t1)/(t1-t0)*(Math.log(p1)-Math.log(p0)))}
function chModel(ecw,lch,L,fc,fe,fo){
  const cop=(te,tc,l)=>Math.min(12,1/(1/(0.8*(te+273.15)/Math.max(tc-te,3))+0.03))*(1-0.3*(1-Math.min(l,1))**2);
  const appE=0.3+1.2*L/Math.sqrt(fe),te=lch-appE,ret=lch+5*L/fe;
  let c=5.5,lcw,tc;
  for(let i=0;i<4;i++){lcw=ecw+5*L/fc*(1+1/c)/1.17;tc=lcw+0.3+1.0*L/Math.sqrt(fc)+fo;c=cop(te,tc,L)}
  return{te,tc,lcw,ret,cop:c,appE,appC:tc-lcw,lift:tc-te}}
const CHD=chModel(32,7,1,1,1,0),PD=1/CHD.cop; // power per unit capacity at design
let chLast=null;
function chRun(){
  const ecw=+$('ch-ecw').value,lch=+$('ch-lch').value,ld=+$('ch-ld').value,cf=+$('ch-cf').value,ef=+$('ch-ef').value,fo=+$('ch-fo').value;
  out('ch-o1',f(ecw)+' °C');out('ch-o2',f(lch)+' °C');out('ch-o3',ld+' %');out('ch-o4',cf+' %');out('ch-o5',ef+' %');out('ch-o6','+'+f(fo)+' K');
  const L=ld/100,m=chModel(ecw,lch,L,cf/100,ef/100,fo);
  const pc=pR(m.tc)-101.3,pe=pR(m.te)-101.3,rla=L/m.cop/PD*100,ratio=pR(m.tc)/pR(m.te);
  const surgeL=Math.max(0,(m.lift-24)*3.2);
  // protections: [name, desc, state 0/1/2, value text]
  const P=[];
  const add=(n,d,s,v)=>P.push([n,d,s,v]);
  add('冷凝高壓 HP','冷凝溫度 ≥ 46°C 警告、≥ 50°C 跳機',m.tc>=50?2:m.tc>=46?1:0,`${f(m.tc)}°C · ${f(pc/1000,2)} MPa(g)`);
  add('蒸發低壓 / 防凍','蒸發溫度 ≤ 2°C 警告、≤ 0.5°C 跳機',m.te<=0.5?2:m.te<=2?1:0,`${f(m.te)}°C · ${f(pe,0)} kPa(g)`);
  add('冰水流量開關','低於 60% 警告、50% 跳機',ef<50?2:ef<60?1:0,ef+' %');
  add('冷卻水流量開關','低於 60% 警告、50% 跳機',cf<50?2:cf<60?1:0,cf+' %');
  add('最小壓差（供油 / 供液）','冷凝−蒸發 < 15 K 警告、< 10 K 跳機',m.lift<10?2:m.lift<15?1:0,`Lift ${f(m.lift)} K`);
  add('喘振（離心機）',`此揚程下約 ${f(surgeL,0)}% 負載以下會喘振`,L*100<surgeL?2:L*100<surgeL+8?1:0,`負載 ${ld}%`);
  add('馬達電流 %RLA','> 100% 限電流、> 110% 過電流跳機',rla>110?2:rla>100?1:0,f(rla,0)+' %');
  add('冷凝器趨近溫度（監視）','> 3 K 提示結垢 / 不凝氣',m.appC>3?1:0,f(m.appC)+' K');
  $('ch-prot').innerHTML=P.map(([n,d,s,v])=>`<div class="${['','w','t'][s]}"><i></i><span><b>${n}</b><small>${d}</small></span><em>${['正常','警告','跳機'][s]} · ${v}</em></div>`).join('');
  const trips=P.filter(x=>x[2]===2).map(x=>x[0]);
  $('ch-ro').innerHTML=ro([['COP',f(m.cop,2),`（${f(3.517/m.cop,3)} kW/RT）`],['揚程 Lift',f(m.lift),'K']])+kv([['冷凝飽和溫度 / 壓力',`${f(m.tc)}°C / ${f(pc,0)} kPa(g)`,`${f(pc/98.07,1)} kgf/cm²`],['蒸發飽和溫度 / 壓力',`${f(m.te)}°C / ${f(pe,0)} kPa(g)`,`${f(pe/98.07,2)} kgf/cm²`],['壓縮比 Pc/Pe',f(ratio,2),''],['冷卻水出水 LCWT',f(m.lcw),'°C'],['冰水回水',f(m.ret),'°C'],['蒸發器趨近',f(m.appE),'K'],['相對設計點耗電',f(L/m.cop/PD*100,0),'%']])+
   (trips.length?`<div class="alert bad"><b>會跳機：</b>${trips.join('、')}</div>`:P.some(x=>x[2]===1)?`<div class="alert mid">有保護進入警告區，控制器會開始卸載或限制運轉。</div>`:`<div class="alert ok">各項保護正常。</div>`);
  // ladder
  const y=t=>400-(t+5)/60*380,X0=70,X1=470;
  let s='';
  for(let t=0;t<=55;t+=5)s+=`<line x1="${X0}" x2="${X1}" y1="${y(t)}" y2="${y(t)}" stroke="var(--grid2)"/><text x="${X0-8}" y="${y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${t}°C</text>`;
  const trip=(t,a,b)=>`<line x1="${X0}" x2="${X1}" y1="${y(t)}" y2="${y(t)}" stroke="var(--hot)" stroke-dasharray="6 4" stroke-width="1.6"/><text x="${X1+8}" y="${y(t)-2}" font-size="12.5" font-weight="700" fill="var(--hot)">${a}</text><text x="${X1+8}" y="${y(t)+13}" font-size="11.5" fill="var(--hot)">${b}</text>`;
  s+=trip(50,'高壓跳機','冷凝 50°C（示意）')+trip(0.5,'低壓 / 防凍跳機','蒸發 0.5°C（示意）');
  const band=(t1,t2,tr,col,lab,lab2,app)=>{const ya=y(Math.max(t1,t2)),yb=y(Math.min(t1,t2)),hh=Math.max(yb-ya,18),yy=Math.min(ya,yb-18);
    return `<line x1="${X0+10}" x2="${X0+250}" y1="${y(tr)}" y2="${y(tr)}" stroke="${col}" stroke-width="3"/><rect x="${X0+20}" y="${yy}" width="150" height="${hh}" rx="4" fill="${col}" fill-opacity=".16" stroke="${col}"/><text x="${X0+95}" y="${yy+hh/2+4}" text-anchor="middle" font-size="12" font-weight="600" fill="${col}" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${lab}</text>
    <text x="${X0+258}" y="${y(tr)+4}" font-size="13" font-weight="700" fill="${col}">${lab2} ${f(tr)}°C</text><text x="${X0+258}" y="${y(tr)+19}" font-size="11" fill="var(--mute)">趨近 ${f(app)} K</text>`};
  s+=band(ecw,m.lcw,m.tc,'var(--hot)',`冷卻水 ${f(ecw)}→${f(m.lcw)}°C`,'冷凝',m.appC);
  s+=band(m.ret,lch,m.te,'var(--cold)',`冰水 ${f(m.ret)}→${f(lch)}°C`,'蒸發',m.appE);
  const xl=X0+205,ym=(y(m.te)+y(m.tc))/2;
  s+=`<line x1="${xl}" x2="${xl}" y1="${y(m.te)-2}" y2="${y(m.tc)+12}" stroke="var(--ink)" stroke-width="2.4"/><path d="M${xl} ${y(m.tc)}l-7 13h14z" fill="var(--ink)"/>`+(m.lift>=16?`<text x="${xl+10}" y="${ym}" font-size="14" font-weight="700" fill="var(--ink)">揚程 ${f(m.lift)} K</text><text x="${xl+10}" y="${ym+18}" font-size="12" fill="var(--mute)">壓縮比 ${f(ratio,2)}</text>`:`<text x="${xl}" y="${y(m.tc)-14}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">揚程 ${f(m.lift)} K · 壓縮比 ${f(ratio,2)}</text>`);
  $('c-lad').innerHTML=s;
}
['ch-ecw','ch-lch','ch-ld','ch-cf','ch-ef','ch-fo'].forEach(id=>$(id).addEventListener('input',chRun));
document.querySelectorAll('[data-cs]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.cs.split(',');['ch-ecw','ch-lch','ch-ld','ch-cf','ch-ef','ch-fo'].forEach((id,i)=>$(id).value=v[i]);chRun()}));


rsz.observe($('c-surge'));suRun();chRun();
}});
