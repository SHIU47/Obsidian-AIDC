/* 模組：泵浦與 NPSH（原理頁改寫為白話導讀版：先講為什麼、再講公式、每個觀念配實際數字） */
HV.mod({id:'pump',links:['chiller','tower'],concepts:['npsh','affinity','sysc'],sys:'water',dom:['dc','cr'],order:70,name:'泵浦與 NPSH',short:'泵浦',desc:'泵浦曲線、系統曲線、相似定律、NPSHa 計算',
html:`<div class="band">
<div class="intro">
<div><h2>泵浦：把水推過整個管路，花的力氣叫「揚程」</h2>
<p>這章只要先抓住一件事：泵浦不會照你選的點跑。它會停在「泵浦能給的揚程」剛好等於「管路需要的揚程」的地方，這個點叫<b>操作點</b>。看懂操作點，選型、送審、試車、節能這幾件事就能串在一起。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>泵浦 H-Q</span><span><i style="background:var(--hot)"></i>系統曲線</span><span><i style="background:var(--wb)"></i>效率 η</span><span><i style="background:var(--h)"></i>NPSHr</span></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>操作點是兩條線的交點</b>泵浦曲線是「它能給多少揚程」，系統曲線是「管路要多少揚程」。兩條線交在哪，水就跑多少。</div>
  <div><b>降流量用變頻，不要靠關閥</b>兩種都能把水量降下來，但關閥是把多出來的壓力燒在閥上；變頻是讓泵浦一開始就少出力，電費差將近一倍。</div>
  <div><b>吸入口壓力不夠會氣蝕</b>現場能給的 NPSHa 要比泵浦需要的 NPSHr 多一段餘裕，不然水會在葉輪入口沸騰，把葉輪打出坑洞。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-pump" class="chart" viewBox="0 0 700 470" role="img" aria-label="泵浦曲線"></svg></div><p class="hint">怎麼看這張圖：泵浦 H-Q 線往右下彎（流量越大，泵浦給得出的揚程越小）；系統曲線往右上翹（水流越多，管路阻力越大）。兩條線的交點就是操作點。灰色虛線是 100% 轉速，方便對照。右軸的效率 0–100% 和 NPSHr 0–10 m 共用刻度。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>泵浦轉速（VFD）</span><output id="pu-ro"></output></span><input type="range" id="pu-rpm" min="40" max="100" step="1" value="100"></label>
<label class="sl"><span class="r"><span>系統阻力係數 k（關閥 / 濾網堵塞）</span><output id="pu-ko"></output></span><input type="range" id="pu-k" min="0.6" max="3" step="0.1" value="1"></label>
<label class="sl"><span class="r"><span>系統靜揚程 Hs（密閉系統 = 0）</span><output id="pu-so"></output></span><input type="range" id="pu-s" min="0" max="20" step="1" value="5"></label>
<div class="tg" style="margin:4px 0 8px"><button class="chip" data-pu="100,1,5">設計點</button><button class="chip" data-pu="80,1,5">變頻降到 80%</button><button class="chip" data-pu="100,2,5">改用關閥降流量</button><button class="chip" data-pu="100,1,0">密閉迴路（Hs = 0）</button><button class="chip" data-pu="70,1,15">水塔泵降到 70%</button></div>
<div id="pu-res"></div>
</div>
</div>

<div class="sec">
<h3>先把六個名詞講白話</h3>
<p class="lead">讀泵浦型錄、計算書、試車紀錄，反覆出現的就是這幾個詞。先弄懂它們，後面的公式都只是把這些話寫成數學。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>揚程 H（m）</h4><div class="dir">泵浦給水的「推力」</div><p>用「公尺水柱」表示泵浦能把水推多高。在密閉迴路裡，它就是泵浦進出口的壓差：1 m 約等於 9.8 kPa，所以 30 m 揚程約是進出口差 294 kPa（約 3 kg/cm²）。</p><p>用公尺而不用 kPa，是因為同一台泵浦不管推的是水還是乙二醇，能推的「高度」差不多，但壓差會跟著液體密度變。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>泵浦曲線 H-Q</h4><div class="dir">泵浦「能給多少」</div><p>型錄上那條往右下彎的線。流量越大，泵浦給得出的揚程越小。</p><p>把出口閥關死、流量等於 0 時揚程最高，這叫<b>關斷揚程</b>（shut-off head）；往右邊跑到流量最大的那一端叫 <b>run-out</b>。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>系統曲線</h4><div class="dir">管路「需要多少」</div><p>水流得越快，摩擦越大。阻力大約跟流量的平方成正比：流量變 2 倍，阻力變 4 倍。</p><p>開放式冷卻水塔還要多一段固定的<b>靜揚程</b>（把水抬到噴頭的高度）。密閉迴路裡上去的水和下來的水高度互相抵銷，靜揚程是 0，千萬不要把樓高加進去。</p></div>
<div class="lc" style="--c:var(--ink)"><h4>操作點</h4><div class="dir">實際會跑多少</div><p>泵浦曲線和系統曲線的交點。泵浦會自己找到這一點，不會照設計圖上寫的流量跑。</p><p>所以系統阻力算錯，操作點就會跑掉：算太大，實際流量會比設計多，馬達可能過載；算太小，水量不夠。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>BEP 最佳效率點</h4><div class="dir">泵浦最舒服的位置</div><p>泵浦曲線上效率最高的那一點。操作點離它越遠，效率越差、振動越大、軸封和軸承壽命越短。</p><p>設計時希望操作點落在 BEP 流量的 <b>70–110%</b>（ANSI/HI 9.6.3 的優先運轉區 POR）。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>軸功率 P</h4><div class="dir">馬達實際要出的力</div><p>水量越多、揚程越高越耗電；泵浦效率越低也越耗電。</p><div class="eq">P [kW] = Q [m³/h] × H [m] × SG ÷ (367 × η)</div><p style="margin-top:8px">367 是把 m³/h、m 換成 kW 的係數；SG 是比重，水 = 1.0。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>泵浦曲線是「它能給多少」，系統曲線是「管路要多少」，交點就是「實際跑多少」。</div>
</div>

<div class="sec">
<h3>想讓水少一點：變頻和關閥差在哪</h3>
<p class="lead">現場要把流量降下來有兩種做法。流量降到一樣，電費卻差將近一倍。下面用上方的圖（預設靜揚程 Hs = 5 m）實際算給你看，可以按「變頻降到 80%」和「改用關閥降流量」兩顆按鈕自己對照。</p>
<div class="doc">
<p>起點是設計點：100% 轉速、設計阻力，操作點是 <b>120 m³/h、28 m</b>，軸功率約 <b>11.2 kW</b>。現在想把流量降到大約 92 m³/h：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>做法</th><th>改的是哪條線</th><th>新的操作點</th><th>軸功率</th></tr></thead>
<tbody>
<tr><td><b>變頻降到 80%</b></td><td>泵浦曲線整條往下縮</td><td>92 m³/h · 18.5 m</td><td>約 5.7 kW</td></tr>
<tr><td><b>關小閥門（阻力約 2 倍）</b></td><td>系統曲線變陡</td><td>92 m³/h · 32.1 m</td><td>約 10.6 kW</td></tr>
</tbody></table></div>
<p>同樣的流量，關閥要多花將近一倍的電。原因很直接：關閥時泵浦還是全速在出力，多出來的 32.1 − 18.5 ≈ 14 m 揚程，全部消耗在閥門上變成熱和噪音。</p>
<p>濾網堵塞、管內積垢也是同一件事：它們都讓系統曲線變陡。所以當吸入側 Y 型過濾器壓差升高時，你會在現場看到流量變少、泵浦出口壓力反而變高。</p>
<div class="call tip"><b>那閥門還要不要？</b>要，但用途不同。平衡閥是做初期水量分配，控制閥是控制個別盤管或 CDU 的溫度，它們負責「把水分到對的地方」。整台泵浦要送多少水，交給 VFD 控制。</div>
</div>
</div>

<div class="sec">
<h3>相似定律：轉速降一點，耗電降很多</h3>
<p class="lead">同一台泵浦只改轉速時，流量、揚程、功率會照固定比例改變。這就是 VFD 能省電的原因，也是試車時拿來換算的依據。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>跟轉速的關係</th><th>轉速降到 80% 時</th></tr></thead>
<tbody>
<tr><td><b>流量 Q</b></td><td>一次方 Q ∝ N</td><td>剩 80%</td></tr>
<tr><td><b>揚程 H</b></td><td>平方 H ∝ N²</td><td>剩 64%</td></tr>
<tr><td><b>軸功率 P</b></td><td>三次方 P ∝ N³</td><td>只剩約 51%</td></tr>
<tr><td><b>NPSHr</b></td><td>約平方（近似）</td><td>約剩 64%</td></tr>
</tbody></table></div>
<p>按「密閉迴路（Hs = 0）」再把轉速拉到 80% 驗證一下：流量從 128.8 降到 103 m³/h（80%），軸功率從 11.4 降到 5.8 kW（51%），和三次方的預測一致。</p>
<div class="call warn"><b>三次方只在沒有靜揚程時成立</b>三次方的前提是系統曲線從原點出發，也就是只有摩擦、沒有靜揚程。開放式冷卻水塔有一段固定要克服的高度，降頻時流量掉得比轉速快。按「水塔泵降到 70%」看看：靜揚程 15 m、轉速剩 70%，流量從約 100 掉到 40 m³/h，只剩四成，操作點也離 BEP 很遠。這就是水塔泵浦的 VFD 一定要設最低頻率的原因。</div>
</div>
</div>

<div class="sec">
<h3>氣蝕與 NPSH：吸入口壓力不夠，水會在泵浦裡沸騰</h3>
<p class="lead">水在壓力夠低的時候，常溫也會沸騰。泵浦葉輪的入口（葉輪眼）是整台泵浦壓力最低的地方。如果那裡的壓力低過水的飽和蒸氣壓，水就會冒出蒸氣泡；氣泡被帶到高壓區一瞬間破掉，像小錘子一直敲葉輪，這就是<b>氣蝕</b>（cavitation）。現場聽起來像泵浦裡有碎石在滾，壓力錶指針亂跳，久了葉輪會被打成蜂窩狀。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>NPSHa：現場給的</h4><div class="dir">Available，由系統設計決定</div><p>吸入口還有多少壓力，可以讓水不沸騰。它等於大氣壓，加上液面比葉輪高出的高度，扣掉吸入管路損失，再扣掉水的蒸氣壓。</p><p>設計者能改的就是這一項：把水池墊高、吸入管做短做粗、濾網保持乾淨。</p></div>
<div class="lc" style="--c:var(--h)"><h4>NPSHr：泵浦要的</h4><div class="dir">Required，由泵浦決定，看型錄</div><p>泵浦為了不氣蝕需要多少。流量越大，NPSHr 越高。</p><p>要特別注意：型錄上的 NPSHr 是在「揚程掉 3%」時量的（NPSH3），量到的那一刻其實已經在氣蝕了。所以不能剛好等於，一定要留餘裕。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>怎麼判斷安不安全</h4><div class="dir">ANSI/HI 9.6.1</div><p>NPSHa 至少要比 NPSHr 多 0.6 m，或是 NPSHr 的 1.1–1.3 倍，兩個取比較嚴的。</p><p>下方計算機算出的 NPSHa 會直接畫到上面的泵浦圖上，和操作點的 NPSHr 比對。</p></div>
</div>
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:16px">
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">NPSHa 現場計算機</h3>
<p style="font-size:14.5px;margin:0 0 6px;color:var(--mute)">調整水溫、液面高度、吸入管損失和海拔，看 NPSHa 怎麼變。結果會連動上方泵浦圖的氣蝕檢核。</p>
<label class="sl"><span class="r"><span>水溫</span><output id="np-to"></output></span><input type="range" id="np-t" min="5" max="90" step="1" value="32"></label>
<label class="sl"><span class="r"><span>吸水液面相對葉輪中心 Hs（+灌注 / −吸上）</span><output id="np-ho"></output></span><input type="range" id="np-h" min="-5" max="6" step="0.5" value="1.5"></label>
<label class="sl"><span class="r"><span>吸入管摩擦損失 hf（含 Y 型過濾器）</span><output id="np-fo"></output></span><input type="range" id="np-f" min="0.3" max="6" step="0.1" value="1.8"></label>
<label class="sl"><span class="r"><span>海拔</span><output id="np-zo"></output></span><input type="range" id="np-z" min="0" max="2000" step="50" value="0"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-np="32,1.5,1.8,0">平常的冷卻水</button><button class="chip" data-np="38,-2,4.5,0">夏天＋低水位＋濾網髒</button><button class="chip" data-np="32,1.5,1.8,1500">海拔 1,500 m</button><button class="chip" data-np="90,1.5,1.8,0">90 °C 熱水</button></div>
<div class="say" id="np-res"></div>
</div>
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">算例：同一台冷卻水泵，夏天就出事</h3>
<p style="font-size:14.5px;margin:0 0 10px">先按上方的「設計點」。這台泵浦在操作點 120 m³/h 時，NPSHr 約 3.2 m；再按左邊兩顆情境按鈕對照。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>情境</th><th>NPSHa</th><th>結果</th></tr></thead>
<tbody>
<tr><td><b>平常</b>：32 °C、液面高於葉輪 1.5 m、吸入損失 1.8 m</td><td>9.6 m</td><td>餘裕 6.4 m，安全</td></tr>
<tr><td><b>夏天</b>：38 °C、水塔低水位（液面低於葉輪 2 m）、Y 型過濾器髒到損失 4.5 m</td><td>3.2 m</td><td>餘裕 0，開始氣蝕</td></tr>
</tbody></table></div>
<p style="font-size:14.5px;margin:10px 0 0">夏天那一行拆開來算：大氣壓約 10.4 m 水柱，38 °C 水的蒸氣壓 6.6 kPa 要扣掉 0.7 m，液面低於葉輪要扣 2 m，髒濾網再扣 4.5 m：10.4 − 0.7 − 2 − 4.5 ≈ 3.2 m。</p>
<p class="note">所以 NPSHa 計算書一定要用最高水溫、最低水位、濾網髒堵的情況來算，不能只用設計日的數字。</p>
</div>
</div>
<div class="doc" style="margin-top:16px">
<div class="call tip"><b>現場能做什麼</b>開放式冷卻水：讓水塔集水盆高於泵浦（灌注式）、吸入管短而粗、Y 型過濾器裝壓差監測並定期清洗。密閉迴路：把膨脹水箱接在泵浦吸入側，用定壓把吸入口壓力撐住。</div>
</div>
</div>

<div class="sec">
<h3>並聯和串聯：兩台泵浦不等於兩倍水</h3>
<p class="lead">資料中心幾乎都會有多台泵浦一起跑（N+1 備援），所以要知道多台泵浦合在一起時，操作點怎麼移動。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>並聯（最常見）</h4><div class="dir">同揚程下，流量相加</div><p>兩台並聯的曲線，是在同一個揚程下把兩台的流量加起來。但系統曲線是往上翹的，開兩台時需要的揚程也變高，所以實際流量約是單台的 <b>1.6–1.8 倍</b>，不是 2 倍。系統越陡，加開一台多出來的水越少。</p><p>反過來，從兩台切回一台時，那一台會往右跑到大流量區，要檢查會不會過載或氣蝕。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>串聯</h4><div class="dir">同流量下，揚程相加</div><p>用在需要很高揚程或分區加壓的地方。第二台的進口已經有第一台的出口壓力，所以要檢查第二台的泵殼和軸封耐不耐得住這個壓力。</p></div>
</div>
</div>

<div class="sec">
<h3>完整算例：一台冰水泵怎麼選</h3>
<p class="lead">把上面的觀念串起來，從熱負載一路算到馬達。數字是示範用的假設，實際以你的案子和廠商型錄為準。</p>
<div class="doc">
<ol class="flow">
<li><b>算流量</b>冰水負載 1,500 kW、ΔT 6 K（例如 20 °C 供水、26 °C 回水）→ <code>V = 1,500 ÷ (1.163 × 6) ≈ 215 m³/h</code>。1.163 是水的密度乘比熱、換成 kW 和 m³/h 的係數；用乙二醇或丙二醇時要另外修正。</li>
<li><b>算揚程</b>找最不利（最遠、阻力最大）的那條迴路，把沿路損失加起來：管路摩擦 9 m + 管件閥門 4 m + 冰水機蒸發器 6 m + 最遠 FWU 盤管 4 m + 控制閥 4 m ≈ <b>27 m</b>。這是密閉迴路，靜揚程 = 0，不加樓高。</li>
<li><b>挑機型</b>在型錄上找 215 m³/h、27 m 落在 BEP 附近的泵浦。假設 BEP 在 230 m³/h：215 ÷ 230 ≈ 93%，落在 70–110% 之內。</li>
<li><b>算軸功率</b>假設效率 η = 80%、水 SG = 1.0：<code>P = 215 × 27 ÷ (367 × 0.8) ≈ 19.8 kW</code>。</li>
<li><b>選馬達</b>不能只看設計點。假設型錄上這個葉輪整條曲線的最大軸功率約 24 kW，就選 30 kW，不選 22 kW。這樣系統阻力比算的小、或只開單台往右跑時，馬達也不會過載跳機（non-overloading）。</li>
<li><b>查 NPSH</b>密閉迴路把膨脹水箱接在吸入側，靜壓會撐住吸入口，通常不是問題；若是開放式冷卻水泵，就照上一節用最糟情況算。</li>
</ol>
<div class="call warn"><b>裕度不要層層疊</b>每一項都偷加 10–20%，總揚程可能多算 30% 以上。實際系統比你算的「好走」，操作點會往右滑到大流量區，結果是馬達過載、管內流速過高、泵浦長期離開 BEP。裕度加一次就好，並寫清楚加在哪一項。</div>
</div>
</div>

<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody>
<tr><td><b>設計選型</b></td><td>操作點、BEP 70–110%、馬達整條曲線不過載、NPSHa 最不利情況</td><td><a href="#pump/design">設計選型</a></td></tr>
<tr><td><b>送審審查</b></td><td>曲線上有沒有標齊單台、並聯、最小流量、關斷點；NPSHa 計算書是不是用最糟條件</td><td><a href="#pump/review">送審審查</a></td></tr>
<tr><td><b>施工安裝</b></td><td>吸入口直管段、偏心異徑管方向、三次對心，都是為了讓水平順進入葉輪</td><td><a href="#pump/build">施工安裝</a></td></tr>
<tr><td><b>測試試車</b></td><td>用壓差對照曲線推算流量、用相似定律換算轉速、並聯均流、振動基準</td><td><a href="#pump/test">測試試車</a></td></tr>
<tr><td><b>維運故障</b></td><td>同頻率壓差變小代表葉輪磨耗；碎石聲加指針亂跳代表氣蝕</td><td><a href="#pump/ops">維運故障</a></td></tr>
</tbody></table></div>
<div class="recall"><p>關閥和變頻都能把流量降到 92 m³/h，為什麼關閥要多花將近一倍的電？</p><div>關閥時泵浦仍然全速運轉，多出來約 14 m 的揚程全部消耗在閥門上；變頻是讓泵浦曲線整條往下縮，一開始就少出力。</div></div>
<div class="recall"><p>開放式冷卻水塔的泵浦，為什麼不能直接用三次方估算降頻省多少電？</p><div>因為有靜揚程，系統曲線不是從原點出發。降頻時流量掉得比轉速快，轉速太低甚至送不上去，所以要設 VFD 最低頻率。</div></div>
<div class="recall"><p>型錄 NPSHr 是 3.0 m，現場算出 NPSHa 3.2 m，可以接受嗎？</p><div>不行。NPSHr 是在揚程掉 3% 時量的，那時已經在氣蝕。至少要多 0.6 m，或達到 1.1–1.3 倍，取比較嚴的，所以要 3.6 m 以上。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>操作點是泵浦曲線和系統曲線的交點，泵浦不會照設計圖上的數字跑。</li>
<li>降流量用變頻，不要靠關閥；同樣流量，關閥可能多花將近一倍的電。</li>
<li>功率跟轉速三次方成正比，但只在沒有靜揚程時成立，開放式水塔要設 VFD 最低頻率。</li>
<li>NPSHa 要比 NPSHr 多 0.6 m 或 1.1–1.3 倍（取嚴者），而且要用最高水溫、最低水位、濾網髒堵來算。</li>
<li>兩台並聯約是單台的 1.6–1.8 倍流量；切回單台時要檢查過載和氣蝕。</li>
</ol>
</section>
<details class="more"><summary>展開：公式速查</summary>
<table><tbody>
<tr><td>軸功率</td><td>P [kW] = Q[m³/h] × H[m] × SG / (367 × η)</td></tr>
<tr><td>相似定律</td><td>Q ∝ N，H ∝ N²，P ∝ N³，NPSHr ∝ N²（近似）</td></tr>
<tr><td>NPSHa</td><td>(Patm − Pv)/ρg + Hs − hf</td></tr>
<tr><td>安全餘裕</td><td>NPSHa ≥ NPSHr + 0.6 m 或 ≥ 1.1–1.3 × NPSHr（取大者，參考 ANSI/HI 9.6.1）</td></tr>
<tr><td>並聯</td><td>同揚程流量相加；兩台同型並聯實際流量約單台 1.6–1.8 倍，系統越陡增量越少</td></tr>
<tr><td>串聯</td><td>同流量揚程相加；第二台殼體與軸封耐壓需檢核</td></tr>
<tr><td>設計流量（水）</td><td>V [m³/h] = Q [kW] / (1.163 × ΔT [K])</td></tr>
<tr><td>壓力換算</td><td>1 m 水柱 ≈ 9.81 kPa</td></tr>
</tbody></table>
<p class="note">相似定律的 P ∝ N³ 只在系統曲線通過原點（Hs = 0、純摩擦）時成立。有靜揚程或定壓差控制時，降頻省電幅度會小於三次方。</p>
</details>
<p class="src">出處：ANSI/HI 9.6.1（NPSH Margin）、9.6.3（Operating Region）；ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。算例數字由本頁互動模型計算，屬示範用假設。</p>
</div>
</div>
</div>`,
init(){
/* ================= VIEW 5 PUMP ================= */
let npsha=9.5;
const PX=q=>70+q/200*550,PY=h=>400-h/50*350;
const pH=(q,n)=>Math.max(0,38*n*n-0.000694*q*q);
const npr=(q,n)=>(1.5+0.00012*(q/Math.max(n,.01))**2)*n*n;
function puRun(){
  const n=+$('pu-rpm').value/100,kf=+$('pu-k').value,Hs=+$('pu-s').value,k=0.001597*kf;
  out('pu-ro',Math.round(n*100)+' %');out('pu-ko',kf.toFixed(1)+'×'+(kf===1?'（設計值）':''));out('pu-so',Hs+' m');
  const curve=(fn,qmax,st2=4)=>{const p=[];for(let q=0;q<=qmax;q+=st2){const v=fn(q);if(v===null)break;p.push([PX(q),v])}return p.length>1?pth(p):''};
  let s='';
  for(let i=1;i<=5;i++)s+=`<line class="g2" x1="70" x2="620" y1="${PY(i*10)}" y2="${PY(i*10)}"/>`;
  for(let q=40;q<=200;q+=40)s+=`<line class="g2" x1="${PX(q)}" x2="${PX(q)}" y1="50" y2="400"/>`;
  s+=`<path class="ax" d="M70 50V400H620V50"/>`;
  for(let q=0;q<=200;q+=40)s+=`<text class="tk" x="${PX(q)}" y="418" text-anchor="middle">${q}</text>`;
  for(let h=0;h<=50;h+=10)s+=`<text class="tk" x="62" y="${PY(h)+4}" text-anchor="end">${h}</text><text class="tk" x="626" y="${PY(h)+4}">${h*2}% / ${h/5}m</text>`;
  s+=`<text class="at" x="345" y="446" text-anchor="middle">流量 Q (m³/h)</text><text class="at" x="22" y="225" text-anchor="middle" transform="rotate(-90 22 225)">揚程 H (m)</text>`;
  s+=`<path d="${curve(q=>{const h=pH(q,1);return h>0||q===0?PY(h):null},200)}" fill="none" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="5 5"/>`;
  s+=`<path d="${curve(q=>{const h=pH(q,n);return h>0||q===0?PY(h):null},200)}" fill="none" stroke="var(--cold)" stroke-width="3.4"/>`;
  s+=`<path d="${curve(q=>{const h=Hs+k*q*q;return h<=50?PY(h):null},200)}" fill="none" stroke="var(--hot)" stroke-width="3"/>`;
  const qB=125*n,eff=q=>82*(1-((q-qB)/qB)**2);
  const ep=[];for(let q=0;q<=200*n;q+=3){const e=eff(q);if(e>0)ep.push([PX(q),400-e/100*350])}
  if(ep.length>1)s+=`<path d="${pth(ep)}" fill="none" stroke="var(--wb)" stroke-width="2" stroke-dasharray="6 3"/>`;
  s+=`<path d="${curve(q=>{const v=npr(q,n);return v<=10?400-v/10*350:null},200,5)}" fill="none" stroke="var(--h)" stroke-width="2.5"/>`;
  s+=`<line x1="70" x2="620" y1="${400-npsha/10*350}" y2="${400-npsha/10*350}" stroke="var(--h)" stroke-dasharray="2 4" stroke-width="1.4" ${npsha>10||npsha<0?'display="none"':''}/>`;
  if(npsha<=10&&npsha>=0)s+=`<text class="o-sm k-h" x="612" y="${400-npsha/10*350-5}" text-anchor="end">現場 NPSHa ${f(npsha,1)} m</text>`;
  const num=38*n*n-Hs,Q=num>0?Math.sqrt(num/(0.000694+k)):0,Hh=Hs+k*Q*Q,e=Math.max(20,eff(Q)),P=Q>0?Q*Hh/(367*e/100):0,NR=npr(Q,n);
  const x=PX(Q),y=PY(Hh);
  s+=`<line class="o-ln k-ink" x1="${x}" y1="${y}" x2="${x}" y2="400"/><line class="o-ln k-ink" x1="70" y1="${y}" x2="${x}" y2="${y}"/><circle class="halo" cx="${x}" cy="${y}" r="13"/><g class="k-hot"><circle class="o-pt" cx="${x}" cy="${y}" r="7"/><text class="o-pl" x="${x>480?x-12:x+12}" y="${y-12}" text-anchor="${x>480?'end':'start'}">操作點 ${f(Q,0)} m³/h · ${f(Hh)} m</text></g>`;
  $('c-pump').innerHTML=s;
  const P100=(()=>{const n1=1,nm=38-Hs,Q1=nm>0?Math.sqrt(nm/(0.000694+k)):0,H1=Hs+k*Q1*Q1,q1b=125;const e1=Math.max(20,82*(1-((Q1-q1b)/q1b)**2));return Q1>0?Q1*H1/(367*e1/100):0})();
  const mg=npsha-NR,need=Math.max(.6,NR*.1);
  $('pu-res').innerHTML='<div class="grp"><h4>操作點</h4>'+ro([['流量 Q',f(Q),'m³/h'],['揚程 H',f(Hh),'m']])+kv([['效率 η',f(e,0),'%'],['軸功率',f(P),'kW'],['NPSHr',f(NR,2),'m'],['相對 100% 轉速功率',P100>0?f(P/P100*100,0):'—','%']])+'</div>'+
   `<div class="alert ${mg<0?'bad':mg<need?'mid':'ok'}">${mg<0?`<b>會發生氣蝕：</b>NPSHa ${f(npsha,2)} m 小於 NPSHr ${f(NR,2)} m。降低水溫、提高吸水液面、清洗 Y 型過濾器或降低流量。`:mg<need?`<b>餘裕不足：</b>NPSHa − NPSHr = ${f(mg,2)} m，建議至少 ${f(need,1)} m。`:`<b>氣蝕檢核通過：</b>NPSHa ${f(npsha,2)} m − NPSHr ${f(NR,2)} m = ${f(mg,2)} m 餘裕。`}</div>`+
   (Q<0.6*qB?`<div class="alert mid">操作點遠低於 BEP（${f(qB,0)} m³/h），長期低流量運轉會有回流、振動與溫升問題。</div>`:'');
}
function npRun(){
  const t=+$('np-t').value,hs=+$('np-h').value,hf=+$('np-f').value,z=+$('np-z').value;
  out('np-to',t+' °C');out('np-ho',(hs>=0?'+':'')+f(hs)+' m');out('np-fo',f(hf)+' m');out('np-zo',z+' m');
  const Pa=101.325*(1-2.25577e-5*z)**5.2559,rho=1000-0.0178*Math.abs(t-4)**1.7,pv=ps(t);
  const ha=Pa*1000/(rho*9.80665),hv=pv*1000/(rho*9.80665);npsha=ha+hs-hf-hv;
  $('np-res').innerHTML=`NPSHa = (Patm − Pv)/ρg + Hs − hf<br>= ${f(ha,2)} − ${f(hv,2)} ${hs>=0?'+':'−'} ${f(Math.abs(hs),2)} − ${f(hf,2)} = <b style="font-size:22px;color:${npsha<3?'var(--hot)':'var(--brand)'}">${f(npsha,2)} m</b><p class="note" style="margin:6px 0 0">${t} °C 水的蒸氣壓 ${f(pv,2)} kPa、密度約 ${f(rho,0)} kg/m³。冷卻水回水溫度高、熱水系統或高海拔時，NPSHa 下降明顯；開放式冷卻水塔集水盆應高於泵浦，避免負壓吸上。</p>`;
  puRun()}
['pu-rpm','pu-k','pu-s'].forEach(id=>$(id).addEventListener('input',puRun));
['np-t','np-h','np-f','np-z'].forEach(id=>$(id).addEventListener('input',npRun));

document.querySelectorAll('[data-pu]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.pu.split(',');['pu-rpm','pu-k','pu-s'].forEach((id,i)=>$(id).value=v[i]);puRun()}));
document.querySelectorAll('[data-np]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.np.split(',');['np-t','np-h','np-f','np-z'].forEach((id,i)=>$(id).value=v[i]);npRun()}));
rsz.observe($('c-pump'));npRun();
}});
