/* 模組：CDU 液冷分配單元 — FWS / TCS 兩迴路、板式熱交換、approach、流量與壓差控制 */
HV.concept({id:'fwstcs',name:'FWS / TCS 一次側與二次側',home:'cdu',desc:'FWS 為設施水（一次側），TCS 為進機櫃的技術冷卻迴路（二次側），以 CDU 熱交換器隔開'});
HV.concept({id:'wclass',name:'ASHRAE W 等級',home:'cdu',desc:'液冷設施水供水溫度等級 W17 / W27 / W32 / W40 / W45 / W+，決定能否免壓縮機冷卻'});
HV.concept({id:'dpctl',name:'定壓差 / 定流量控制',home:'cdu',desc:'CDU 泵浦以二次側壓差或總流量為控制目標；機櫃增減時兩者行為不同'});

HV.mod({id:'cdu',links:['pump','hex','tcs','tank','pressur','drycooler','chiller','bms','rdhx'],concepts:['approach','fwstcs','wclass','dpctl','dp'],sys:'liquid',dom:['dc'],order:10,name:'CDU 液冷分配單元',short:'CDU',desc:'FWS / TCS 兩迴路、板式熱交換與 approach、定壓差 / 定流量控制、泵浦備援、過濾與冷卻液',
html:`<div class="band">
<div class="intro">
<div><h2>CDU：用一台熱交換器把「設施水」和「進機櫃的冷卻液」隔開</h2>
<p>CDU（Coolant Distribution Unit）一側接設施水 FWS（一次側），另一側用自己的泵浦推動 TCS（二次側）冷卻液進入冷板。TCS 供水溫度由 FWS 控制閥調節，TCS 流量 / 壓差由泵浦變頻控制。調整下方負載、水溫、流量與熱交換器大小，看 CDU 能不能守住 TCS 供水溫度。</p></div>
<div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px"><div class="seg" id="cdu-fl"><button data-c="pg" aria-pressed="true">TCS：PG25</button><button data-c="w" aria-pressed="false">TCS：處理水</button></div><div class="key">Q = ρ · cp · V · ΔT</div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>CDU 的工作是隔開兩種水</b>一邊是廠務的設施水 FWS，一邊是流過晶片冷板的冷卻液 TCS。TCS 對清潔度、材料和溫度穩定的要求高很多，所以兩邊不能直接接通。</div>
  <div><b>溫度要從晶片往回推</b>晶片允許溫度決定 TCS 供液溫度，減掉 CDU 的 Approach，才是 FWS 最高可以供幾度，最後才決定用乾式冷卻器、冷卻水塔還是冰水機。</div>
  <div><b>PG25 不是水</b>PG25 比熱比水低約 4%、黏度約 2 倍。用水的公式算流量和壓降，泵浦和管徑都會選錯。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="cdu-sch" class="lad" viewBox="0 0 680 430" role="img" aria-label="CDU 一次側與二次側示意與熱交換器溫度分佈"></svg></div>
<p class="hint">上：CDU 兩迴路示意（藍 = FWS 設施水，橘 = TCS 冷卻液）。下：逆流板式熱交換器沿板長的溫度分佈（示意直線）；右端 TCS 供水與 FWS 進水的溫差就是 CDU 的 approach（ATD）。紫色虛線為機房露點。</p></div>
<div class="card">
<div class="grp"><h4>負載與 TCS 二次側</h4>
<label class="sl"><span class="r"><span>IT 熱負載（進入 TCS）</span><output id="cdu-o1"></output></span><input type="range" id="cdu-q" min="100" max="2000" step="50" value="1000"></label>
<label class="sl"><span class="r"><span>TCS 供液溫度設定</span><output id="cdu-o2"></output></span><input type="range" id="cdu-ts" min="18" max="50" step="0.5" value="36"></label>
<label class="sl"><span class="r"><span>TCS 設計溫升 ΔT（決定泵浦流量）</span><output id="cdu-o3"></output></span><input type="range" id="cdu-dt" min="4" max="15" step="0.5" value="10"></label>
</div>
<div class="grp"><h4>FWS 一次側與熱交換器</h4>
<label class="sl"><span class="r"><span>FWS 進水溫度</span><output id="cdu-o4"></output></span><input type="range" id="cdu-tf" min="12" max="48" step="0.5" value="32"></label>
<label class="sl"><span class="r"><span>FWS 可用最大流量（閥全開）</span><output id="cdu-o5"></output></span><input type="range" id="cdu-vf" min="20" max="300" step="5" value="150"></label>
<label class="sl"><span class="r"><span>熱交換器 UA（板片面積 / 積垢）</span><output id="cdu-o6"></output></span><input type="range" id="cdu-ua" min="60" max="600" step="10" value="250"></label>
<label class="sl"><span class="r"><span>機房露點</span><output id="cdu-o7"></output></span><input type="range" id="cdu-dp" min="5" max="26" step="0.5" value="15"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-cdu="1000,36,10,32,150,250,15">設計點</button><button class="chip" data-cdu="1000,36,10,35,150,250,15">FWS 進水偏高</button><button class="chip" data-cdu="1000,36,10,32,70,250,15">FWS 流量不足</button><button class="chip" data-cdu="1000,36,10,32,150,130,15">HX 積垢</button><button class="chip" data-cdu="200,36,10,32,150,250,15">低負載</button><button class="chip" data-cdu="800,20,10,16,150,250,19">低溫供液 + 高露點</button></div>
</div>
<div class="grp"><h4>計算結果（逆流 ε-NTU 示意模型）</h4><div id="cdu-res"></div>
<p class="note">模型假設 UA 固定、不隨流量變化；FWS 為水（Q = 1.163 × V × ΔT）。PG25 物性取 40 °C 附近 ρ ≈ 1,012 kg/m³、cp ≈ 3.93 kJ/kg·K <span class="tag est">⚠ 推測</span>（依二元醇水溶液物性表量級，實際以冷卻液廠商資料為準）；處理水取 ρ ≈ 992 kg/m³、cp ≈ 4.18 kJ/kg·K。</p></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：1 MW 的 AI 機房 CDU</h3>
<p class="lead">用上方計算機的「設計點」。看完再按其他按鈕，比較 CDU 在什麼情況下守不住供液溫度。</p>
<div class="doc">
<ol class="flow">
<li><b>TCS 要多少流量</b>1,000 kW、PG25、溫升 10 K → 約 <b>1,509 LPM（90.5 m³/h）</b>，每 kW 約 1.51 LPM。按上方「TCS：處理水」，同樣條件只要約 1,447 LPM，PG25 多出約 4%。</li>
<li><b>Approach</b>TCS 供液 36 °C、FWS 進水 32 °C，Approach ＝ <b>4 K</b>。這個數字由板熱面積、兩側流量和積垢決定。</li>
<li><b>FWS 要多少流量</b>FWS 溫差也是 10 K（32 → 42 °C），需要約 <b>86 m³/h</b>，只用了可用流量 150 m³/h 的 57%，控制閥還有空間。</li>
<li><b>FWS 等級和露點</b>FWS 供 32 °C 屬於 ASHRAE <b>W32</b>；TCS 36 °C 比機房露點 15 °C 高 21 K，冷板和快接頭不會結露。</li>
</ol>
<div class="call warn"><b>按「FWS 進水偏高」「FWS 流量不足」「HX 積垢」看看</b>三種情況的結果都一樣：FWS 閥全開還是不夠，TCS 供液升到 37–38 °C。CDU 守不住溫度時，原因不一定在 CDU 本身，常常是一次側水溫、水量或板熱髒了。</div>
<div class="call tip"><b>按「低負載」看看</b>負載只剩 200 kW 時，FWS 流量只要 8%，控制閥幾乎全關，PID 很容易震盪。這就是為什麼試車要測低負載控溫，選閥時也要看可調比。</div>
</div>
</div>

<div class="sec">
<h3>兩個迴路，各自的任務不一樣</h3>
<p class="lead">CDU 的存在理由是<b>隔離</b>：FWS 是大系統、水質與壓力由廠務決定；TCS 是直接流過晶片冷板微通道的小迴路，對清潔度、材料、壓力、溫度穩定度的要求高一個等級。兩者不能直接連通。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>FWS 一次側（Facility Water System）</th><th>TCS 二次側（Technology Cooling System）</th></tr></thead>
<tbody>
<tr><td><b>流體</b></td><td>處理水（閉式），部分案場用乙二醇溶液防凍</td><td>PG25 或處理過的純水 / 去離子水，依 IT 廠要求 <span class="tag">依案場</span></td></tr>
<tr><td><b>熱源 / 去處</b></td><td>把熱帶到乾式冷卻器、冷卻水塔、熱交換器或冰水機</td><td>從冷板吸熱，回到 CDU 熱交換器</td></tr>
<tr><td><b>溫度控制</b></td><td>由冷源設備決定供水溫度；CDU 只調 FWS 流量</td><td>CDU 以 FWS 控制閥維持 TCS 供液溫度</td></tr>
<tr><td><b>流量控制</b></td><td>廠務泵浦（多為變頻定壓差）</td><td>CDU 內部泵浦，定壓差或定流量</td></tr>
<tr><td><b>清潔度</b></td><td>一般閉式水系統標準 + 過濾</td><td>冷板微通道很窄，要求高；需專用過濾與沖洗驗收</td></tr>
<tr><td><b>材料</b></td><td>碳鋼、鑄鐵、銅等一般水系統材料</td><td>全部接液材料要列表審查（不鏽鋼、銅、相容的 EPDM 等），避免異種金屬與不相容橡膠</td></tr>
<tr><td><b>洩漏後果</b></td><td>機房外或管道間，影響較小</td><td>就在 IT 設備旁，必須偵測、隔離與限制洩漏量</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>Approach 與 W 等級：TCS 溫度往上推一路傳到冷源</h3>
<p class="lead">溫度鏈：晶片允許溫度 → 冷板熱阻 → <b>TCS 供液溫度</b> → CDU approach → <b>FWS 供水溫度</b> → 冷源（乾式冷卻器 / 冷卻水塔 / 冰水機）。每一段溫差都是設計參數，CDU 的 approach 越小，FWS 可以越熱，全年免壓縮機時數越長。</p>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>CDU approach（ATD）</h4><div class="dir">TCS 供液溫度 − FWS 進水溫度</div>
<p>由熱交換器面積、兩側流量與積垢決定。Approach 越小，熱交換器越大、越貴、FWS 流量越多。送審的能力一定要對應「哪個 approach、哪個 FWS 流量、哪個 TCS 流量」，只寫 kW 沒有意義。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>ASHRAE W 等級</h4><div class="dir">FWS 供水溫度上限分級</div>
<p>ASHRAE TC 9.9 液冷指引把設施水供水溫度分為 W17、W27、W32、W40、W45、W+（數字為供水溫度上限 °C）。等級越高，越能只用乾式冷卻器或冷卻水塔散熱；但 IT 端是否接受，以 IT 廠商需求為準。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>露點：溫度太低也不行</h4><div class="dir">TCS 供液溫度 &gt; 機房露點 + 餘裕</div>
<p>冷板、軟管、快接頭與 manifold 通常沒有保溫。TCS 供液溫度低於機房露點就會在 IT 設備內結露。部分 CDU 有「露點追蹤」模式：供液設定值自動維持在量測露點之上一個偏移量。</p></div>
</div>
</div>

<div class="sec">
<h3>泵浦控制：定壓差還是定流量</h3>
<p class="lead">TCS 側機櫃會增減、機櫃入口閥會開關。CDU 泵浦用哪一個量當控制目標，決定剩下的機櫃會不會流量過大或壓差過高。</p>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="cdu-dpsv" class="lad" viewBox="0 0 640 300" role="img" aria-label="定壓差與定流量比較"></svg></div>
<p class="hint">10 個並聯機櫃，每櫃以冷板阻抗決定流量（q ∝ √ΔP）。灰色框為設計流量（100%）。忽略 manifold 管損，壓差感測點視為在 CDU 出口。</p></div>
<div class="card">
<div class="seg" id="cdu-md"><button data-m="dp" aria-pressed="true">定壓差</button><button data-m="fl" aria-pressed="false">定流量</button></div>
<label class="sl" style="margin-top:10px"><span class="r"><span>運轉中（閥開啟）的機櫃數</span><output id="cdu-o8"></output></span><input type="range" id="cdu-n" min="1" max="10" step="1" value="10"></label>
<label class="sl"><span class="r"><span>壓差 / 流量設定（設計 = 100%）</span><output id="cdu-o9"></output></span><input type="range" id="cdu-sp" min="60" max="130" step="5" value="100"></label>
<div id="cdu-dpr"></div>
</div>
</div>
<div class="grid3" style="margin-top:14px">
<div class="lc" style="--c:var(--ok)"><h4>定壓差（DP 控制）</h4><div class="dir">維持供回壓差，總流量隨機櫃數變</div><p>每櫃壓差固定，所以每櫃流量不受其他機櫃開關影響，泵浦隨負載降頻省電。最常用於多機櫃共用 manifold 的系統。壓差感測點的位置（CDU 出口或最遠端 manifold）要在設計時決定。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>定流量（Flow 控制）</h4><div class="dir">維持總流量，壓差隨系統阻抗變</div><p>總流量固定，關掉幾櫃後剩下的機櫃分到更多流量，壓差以平方上升，可能超過冷板 / 快接頭允許壓差。適合單一負載或試車、量測階段，多櫃系統使用時要有壓差上限保護。</p></div>
<div class="lc" style="--c:var(--h)"><h4>溫度控制</h4><div class="dir">FWS 控制閥 ↔ TCS 供液溫度</div><p>溫度迴路與泵浦迴路分開：控制閥調 FWS 流量守 TCS 供液溫度。低負載時閥只開一點點，控制容易震盪；冷啟動時 PID 積分飽和（windup）會讓閥反應太慢，這是試車必測項目。</p></div>
</div>
</div>

<div class="sec">
<h3>CDU 型式比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>型式</th><th>位置與服務範圍</th><th>一次側</th><th>特性</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>In-rack CDU</b>（液對液）</td><td>裝在機櫃內，服務單一機櫃</td><td>FWS 進機櫃</td><td>迴路短、液量少，故障只影響一櫃</td><td>FWS 管進到 IT 機櫃旁，泵浦與過濾器在櫃內，維修空間有限；冗餘要看機型</td></tr>
<tr><td><b>In-row CDU</b>（液對液）</td><td>放在機櫃列中或列端，服務一列或數列</td><td>FWS 接到列端</td><td>容量常見數百 kW 到 MW 級 <span class="tag">依型錄</span>，泵浦與過濾器可做 N+1</td><td>佔用白區面積；TCS 二次側 manifold 較長，沖洗與排氣工作量大</td></tr>
<tr><td><b>Facility CDU</b>（大型液對液）</td><td>放在機電室或白區外，經 TCS 主幹管送多列</td><td>FWS 不進白區</td><td>單台 MW 級，水系統集中，白區無 FWS</td><td>TCS 管網大、液量大，一台故障影響範圍大；需群組控制與備援台數</td></tr>
<tr><td><b>L2A CDU</b>（液對氣，sidecar）</td><td>放在機櫃旁，用風扇把 TCS 熱排到機房空氣</td><td>無，熱進機房空氣</td><td>不需要 FWS，可放進既有氣冷機房</td><td>熱量轉由機房空調處理，容量受風側限制；approach 以進風溫度計，比液對液大很多；風扇需備援</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>CDU 裡面有什麼</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>熱交換器 + FWS 控制閥</h4><p>多為硬焊或墊片式板式熱交換器。控制閥（兩通或三通）調 FWS 流量；閥的 Cv 與可調比決定低負載時能否穩定控制。FWS 進口通常有過濾器保護板片。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>泵浦（N+1）</h4><p>變頻泵並聯，一台備用或全部低速分擔。要看：單泵故障時的切換時間與期間流量跌落、泵浦能否在不停機下更換（熱插拔 / 隔離閥）、輪替運轉。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>過濾器</h4><p>TCS 側過濾保護冷板微通道，精度依冷板廠要求；最好雙聯可切換，不停機換濾芯。過濾器壓差是日常最重要的趨勢點之一。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>膨脹 / 定壓與補液</h4><p>TCS 是小容量閉式迴路，冷卻液熱脹冷縮要有膨脹槽或儲液槽吸收，並維持泵浦入口最低壓力。補液泵依靜壓或液位自動補液；補液次數與補液量是判斷微漏的關鍵。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>感測器與保護</h4><p>供 / 回液溫度（關鍵點常做多重感測並比對偏差）、流量計、供回壓差、靜壓、液位、洩漏偵測、露點（機房溫濕度）。安全閥保護 TCS 不超壓。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>控制器與通訊</h4><p>單機控制溫度、泵浦、補液與警報；多台 CDU 共用 TCS 時以群組控制做 lead / lag 與故障接手。對 BMS 以 Modbus / BACnet 等協定提供點位。</p></div>
</div>
</div>
</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>關鍵公式與冷卻液</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>流量</h4><div class="eq">V [m³/s] = Q [kW] / (ρ [kg/m³] × cp [kJ/kg·K] × ΔT [K])<br>水：Q [kW] = 1.163 × V [m³/h] × ΔT</div><p style="margin-top:8px">PG25 不可用 1.163。以上方物性，1,000 kW、ΔT 10 K 約需 90.5 m³/h（約 1,510 LPM）。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>逆流熱交換器</h4><div class="eq">ε = (1 − e<sup>−NTU(1−Cr)</sup>) / (1 − Cr·e<sup>−NTU(1−Cr)</sup>)<br>NTU = UA / Cmin、Cr = Cmin / Cmax<br>Q = ε · Cmin · (T<sub>TCS,回</sub> − T<sub>FWS,進</sub>)</div><p style="margin-top:8px">C = ṁ·cp（kW/K）。FWS 流量加大可降低 approach，但效果遞減；UA 下降（積垢）時 approach 直接變大。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>PG25 與水</h4><div class="eq">PG25（約 40 °C）：ρ ≈ 1,012 kg/m³、cp ≈ 3.93 kJ/kg·K、黏度約為水的 2 倍、冰點約 −10 °C <span class="tag est">⚠ 推測</span></div><p style="margin-top:8px">同熱量同 ΔT 下 PG25 體積流量約多 4%，黏度高使壓降與泵浦功率增加、熱交換器傳熱係數降低。PG25 的價值在防凍與含抑制劑的配方（防腐、抑菌），不是熱性能。</p></div>
</div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>從晶片溫度往回推出 TCS 和 FWS 溫度；用 PG25 實際物性算流量；泵浦揚程用髒濾網壓差；泵浦和控制接 UPS</td><td><a href="#cdu/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>選型報告要用指定冷卻液和多個 Approach 點；泵浦曲線扣掉 CDU 內部損失；接液材料相容聲明</td><td><a href="#cdu/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>TCS 管網洗乾淨才接 CDU 和冷板；只用原裝預混液充填；白區 FWS 管和閥要保溫</td><td><a href="#cdu/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>FAT 錄連續趨勢看穩定時間和切換跌落；L4 / L5 測負載階躍、FWS 水溫擾動和 ATS 切換</td><td><a href="#cdu/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>追 Approach、過濾器壓差和補液次數；補液只用同配方預混液；漏液警報不能旁路</td><td><a href="#cdu/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>CDU 守不住 TCS 供液溫度，一定是 CDU 太小嗎？</p><div>不一定。FWS 進水太熱、FWS 流量不夠或板熱積垢，都會讓閥全開還是不夠。先看一次側。</div></div>
<div class="recall"><p>為什麼 CDU 泵浦和控制要接 UPS？</p><div>液冷晶片的熱容量很小，冷卻液停流幾秒鐘晶片就會過熱。FWS 側可以靠蓄冷水槽撐，TCS 泵浦不能停。</div></div>
<div class="recall"><p>Approach 從 4 K 慢慢變成 6 K，代表什麼？</p><div>板熱開始積垢，或 FWS 過濾器堵了、流量不夠。要對照過濾器壓差和 FWS 流量一起判斷。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>CDU 用熱交換器把 FWS 和 TCS 隔開，TCS 要求高很多。</li>
<li>溫度從晶片往回推：TCS 供液 − Approach ＝ FWS 最高供水溫度。</li>
<li>PG25 的流量和壓降要用實際物性算，不能套水的公式。</li>
<li>多櫃系統多用定壓差控制，泵浦和控制要接 UPS。</li>
<li>維運看趨勢：Approach、過濾器壓差、補液次數和露點餘裕。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
/* ================= CDU 熱交換與溫度控制 ================= */
let fl='pg';
const FL={pg:{rho:1012,cp:3.93,n:'PG25'},w:{rho:992,cp:4.18,n:'處理水'}};
const eps=(N,Cr)=>{if(Math.abs(1-Cr)<1e-6)return N/(1+N);const e=Math.exp(-N*(1-Cr));return(1-e)/(1-Cr*e)};
const wcls=t=>t<=17?'W17':t<=27?'W27':t<=32?'W32':t<=40?'W40':t<=45?'W45':'W+';
const IDS=['cdu-q','cdu-ts','cdu-dt','cdu-tf','cdu-vf','cdu-ua','cdu-dp'];
function run(){
  const [Q,Ts,dT,Tfi,Vmax,UA,DP]=IDS.map(id=>+$(id).value);
  out('cdu-o1',Q+' kW');out('cdu-o2',f(Ts)+' °C');out('cdu-o3',f(dT)+' K');out('cdu-o4',f(Tfi)+' °C ('+wcls(Tfi)+')');out('cdu-o5',Vmax+' m³/h');out('cdu-o6',UA+' kW/K');out('cdu-o7',f(DP)+' °C');
  const p=FL[fl],Ct=Q/dT,Vt=Q/(p.rho*p.cp*dT)*3600,lpm=Vt*1000/60;
  const Thin0=Ts+dT;
  const Qv=(V,Th)=>{const Cf=1.163*V,mn=Math.min(Ct,Cf),mx=Math.max(Ct,Cf);return eps(UA/mn,mn/mx)*mn*(Th-Tfi)};
  let ok=Ts>Tfi&&Qv(Vmax,Thin0)>=Q,V=Vmax,Tsa=Ts;
  if(ok){let a=0.01,b=Vmax;for(let i=0;i<60;i++){const m=(a+b)/2;Qv(m,Thin0)>=Q?b=m:a=m}V=b}
  else{const Cf=1.163*Vmax,mn=Math.min(Ct,Cf),mx=Math.max(Ct,Cf);Tsa=Tfi+Q/(eps(UA/mn,mn/mx)*mn)-dT}
  const Thin=Tsa+dT,dTf=Q/(1.163*V),Tfo=Tfi+dTf,app=Tsa-Tfi,pct=V/Vmax*100;
  const d1=Thin-Tfo,d2=Tsa-Tfi,lmtd=Math.abs(d1-d2)<1e-6?d1:(d1-d2)/Math.log(d1/d2);
  const mT=Tsa-DP,mF=Tfi-DP;
  const A=[];
  if(!ok)A.push(Ts<=Tfi?`<div class="alert bad"><b>不可能達成：</b>TCS 供液設定 ${f(Ts)} °C 不高於 FWS 進水 ${f(Tfi)} °C。CDU 只能把 TCS 冷到比 FWS 更熱，approach 必須大於 0。</div>`
    :`<div class="alert bad"><b>守不住供液溫度：</b>FWS 閥全開仍不足，TCS 供液升到 ${f(Tsa)} °C（設定 ${f(Ts)} °C，超出 ${f(Tsa-Ts)} K）。對策：降低 FWS 進水溫度、提高 FWS 可用流量、清洗熱交換器，或提高 TCS 設定（需 IT 端同意）。</div>`);
  else if(pct>90)A.push(`<div class="alert mid"><b>控制餘裕不足：</b>FWS 流量需求已達可用量的 ${f(pct,0)}%，FWS 水溫再升或積垢一點就會守不住。</div>`);
  else if(pct<12)A.push(`<div class="alert mid"><b>控制閥開度很小：</b>FWS 流量只需 ${f(pct,0)}%，閥在小開度區控制容易震盪，需檢查閥的可調比與 PID 參數 <span class="tag">經驗值</span>。</div>`);
  else A.push(`<div class="alert ok"><b>可維持供液溫度：</b>FWS 流量需求為可用量的 ${f(pct,0)}%，仍有調節餘裕。</div>`);
  if(mT<2)A.push(`<div class="alert ${mT<0?'bad':'mid'}"><b>${mT<0?'會結露':'露點餘裕不足'}：</b>TCS 供液 ${f(Tsa)} °C − 露點 ${f(DP)} °C = ${f(mT)} K。冷板、軟管與快接頭沒有保溫，示意門檻取 2 K（依業主規範）。</div>`);
  if(mF<0)A.push(`<div class="alert mid"><b>FWS 供水低於露點：</b>FWS 管在白區內須完整保溫防結露（In-row / In-rack CDU 尤其要注意）。</div>`);
  $('cdu-res').innerHTML=ro([['Approach（ATD）',f(app),'K',!ok],['TCS 流量',f(lpm,0),'LPM']])+kv([
    ['TCS 供 / 回液',`${f(Tsa)} / ${f(Thin)}`,'°C'],['TCS 流量',`${f(Vt,1)} m³/h · ${f(lpm/Q,2)} LPM/kW`,p.n],
    ['FWS 需要流量',`${f(V,1)} m³/h（${f(pct,0)}%）`,ok?'':'閥全開'],['FWS 進 / 回水',`${f(Tfi)} / ${f(Tfo)}`,'°C'],
    ['FWS ΔT',f(dTf),'K'],['LMTD',f(lmtd,2),'K'],['FWS 等級（ASHRAE）',wcls(Tfi),''],['TCS 露點餘裕',f(mT),'K']])+A.join('');
  // ---- 示意圖 ----
  const C='var(--cold)',H='var(--hot)';
  const tb=(x,y,t,c,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" font-weight="700" fill="${c}" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${t}</text>`;
  const lab=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="12" fill="var(--mute)">${t}</text>`;
  const ar=(x,y,d,c)=>`<path d="M${x} ${y}l${d*-9} -5v10z" fill="${c}"/>`;
  let s='';
  s+=`<rect x="8" y="14" width="214" height="214" rx="10" fill="${C}" fill-opacity=".05" stroke="${C}" stroke-opacity=".35" stroke-dasharray="4 4"/>`+lab(115,32,'FWS 一次側（設施水）');
  s+=`<rect x="448" y="14" width="224" height="214" rx="10" fill="${H}" fill-opacity=".05" stroke="${H}" stroke-opacity=".35" stroke-dasharray="4 4"/>`+lab(560,32,'TCS 二次側（技術冷卻迴路）');
  // FWS lines
  s+=`<line x1="20" y1="80" x2="250" y2="80" stroke="${C}" stroke-width="5"/>`+ar(245,80,1,C);
  s+=`<line x1="250" y1="180" x2="20" y2="180" stroke="var(--warn)" stroke-width="5"/>`+ar(25,180,-1,'var(--warn)');
  s+=tb(60,68,'進 '+f(Tfi)+' °C',C)+tb(60,206,'回 '+f(Tfo)+' °C','var(--warn)');
  // valve
  s+=`<path d="M128 70l24 20v-20l-24 20z" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><line x1="140" y1="80" x2="140" y2="60" stroke="var(--ink)" stroke-width="2"/><rect x="130" y="50" width="20" height="10" fill="var(--ink)"/>`;
  s+=tb(140,110,'閥 '+f(pct,0)+'%',pct>90||!ok?'var(--hot)':'var(--ink)')+lab(140,126,f(V,0)+' m³/h');
  // HX
  s+=`<rect x="250" y="56" width="80" height="148" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>`;
  for(let i=0;i<7;i++)s+=`<line x1="${262+i*9.5}" y1="64" x2="${262+i*9.5}" y2="196" stroke="${i%2?H:C}" stroke-width="2" opacity=".6"/>`;
  s+=tb(290,222,'板式 HX · UA '+UA,'var(--ink)');
  // TCS lines
  s+=`<line x1="330" y1="80" x2="640" y2="80" stroke="${H}" stroke-opacity=".75" stroke-width="5"/>`+ar(560,80,1,H);
  s+=`<line x1="640" y1="180" x2="330" y2="180" stroke="${H}" stroke-width="5"/>`+ar(338,180,-1,H);
  // pumps
  [[390,80,'P1'],[390,128,'P2 備']].forEach(([x,y,n],i)=>{s+=`<circle cx="${x}" cy="${y}" r="15" fill="var(--bg)" stroke="${i?'var(--mute)':'var(--ink)'}" stroke-width="2" ${i?'stroke-dasharray="3 3"':''}/><path d="M${x-7} ${y-7}L${x+9} ${y}L${x-7} ${y+7}" fill="none" stroke="${i?'var(--mute)':'var(--ink)'}" stroke-width="2"/>`+lab(x,y+30,n)});
  s+=`<path d="M365 80V128H375M405 128H415V80" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="3 3"/>`;
  // filter
  s+=`<rect x="452" y="68" width="26" height="24" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><path d="M455 71l20 18M475 71l-20 18" stroke="var(--ink)" stroke-width="1.2"/>`+lab(465,112,'過濾器');
  // expansion tank
  s+=`<line x1="430" y1="180" x2="430" y2="160" stroke="var(--mute)" stroke-width="2"/><rect x="418" y="138" width="24" height="22" rx="8" fill="var(--bg)" stroke="var(--mute)" stroke-width="2"/>`+lab(430,215,'膨脹 / 補液');
  // racks
  s+=`<rect x="560" y="96" width="96" height="70" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`;
  for(let i=0;i<4;i++)s+=`<rect x="${568+i*22}" y="106" width="16" height="50" rx="2" fill="${H}" fill-opacity=".18" stroke="${H}"/>`;
  s+=tb(608,190,'IT 冷板 '+Q+' kW','var(--ink)');
  s+=tb(520,68,'供 '+f(Tsa)+' °C',ok?H:'var(--hot)')+tb(520,206,'回 '+f(Thin)+' °C',H)+lab(530,126,f(lpm,0)+' LPM');
  // ---- HX temperature profile ----
  const all=[Thin,Tsa,Tfo,Tfi,DP],lo=Math.floor(Math.min(...all)/5)*5-2,hi=Math.ceil(Math.max(...all)/5)*5+2;
  const X0=90,X1=560,Y0=410,Y1=262,yy=t=>Y0-(t-lo)/(hi-lo)*(Y0-Y1);
  s+=`<path class="ax" d="M${X0} ${Y1}V${Y0}H${X1}"/>`;
  for(let t=Math.ceil(lo/5)*5;t<=hi;t+=5)s+=`<line class="g2" x1="${X0}" x2="${X1}" y1="${yy(t)}" y2="${yy(t)}"/><text class="tk" x="${X0-6}" y="${yy(t)+4}" text-anchor="end">${t}</text>`;
  s+=`<text class="tk" x="${X0}" y="${Y0+16}">TCS 進（回液端）</text><text class="tk" x="${X1}" y="${Y0+16}" text-anchor="end">TCS 出（供液端）</text>`;
  s+=`<line x1="${X0}" y1="${yy(DP)}" x2="${X1}" y2="${yy(DP)}" stroke="var(--dp)" stroke-width="1.6" stroke-dasharray="6 4"/>`+`<text x="${X0+6}" y="${yy(DP)-5}" font-size="12" fill="var(--dp)">露點 ${f(DP)} °C</text>`;
  s+=`<line x1="${X0}" y1="${yy(Thin)}" x2="${X1}" y2="${yy(Tsa)}" stroke="${H}" stroke-width="3.2"/><line x1="${X0}" y1="${yy(Tfo)}" x2="${X1}" y2="${yy(Tfi)}" stroke="${C}" stroke-width="3.2"/>`;
  s+=tb(X0+8,yy(Thin)-8,'TCS '+f(Thin)+'°C',H,'start')+tb(X0+8,yy(Tfo)+(Tfo>Thin?-8:18),'FWS 出 '+f(Tfo)+'°C',C,'start');
  s+=`<line x1="${X1+16}" y1="${yy(Tsa)}" x2="${X1+16}" y2="${yy(Tfi)}" stroke="var(--ink)" stroke-width="2"/><line x1="${X1+10}" x2="${X1+22}" y1="${yy(Tsa)}" y2="${yy(Tsa)}" stroke="var(--ink)" stroke-width="2"/><line x1="${X1+10}" x2="${X1+22}" y1="${yy(Tfi)}" y2="${yy(Tfi)}" stroke="var(--ink)" stroke-width="2"/>`;
  s+=tb(X1+28,(yy(Tsa)+yy(Tfi))/2-4,'Approach','var(--ink)','start')+tb(X1+28,(yy(Tsa)+yy(Tfi))/2+13,f(app)+' K','var(--ink)','start');
  s+=`<text class="at" x="22" y="${(Y0+Y1)/2}" text-anchor="middle" transform="rotate(-90 22 ${(Y0+Y1)/2})">溫度 °C</text>`;
  $('cdu-sch').innerHTML=s;
}
IDS.forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-cdu]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.cdu.split(',');IDS.forEach((id,i)=>$(id).value=v[i]);run()}));
$('cdu-fl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl=b.dataset.c;$('cdu-fl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});

/* ================= 定壓差 vs 定流量 ================= */
let md='dp';
const N=10;
function dpRun(){
  const n=+$('cdu-n').value,sp=+$('cdu-sp').value/100;
  out('cdu-o8',n+' / '+N+' 櫃');out('cdu-o9',Math.round(sp*100)+' %'+(md==='dp'?'（壓差）':'（總流量）'));
  // 每櫃 q = √ΔP（設計點 ΔP = 1 → q = 1）
  let dp,q;
  if(md==='dp'){dp=sp;q=Math.sqrt(dp)}else{q=sp*N/n;dp=q*q}
  const tot=q*n/N,pw=tot*dp; // 相對水力功率（相對設計點 = 1）
  let s='';const X0=50,W=56,Y0=250,sc=110;
  s+=`<line class="g2" x1="${X0-10}" x2="${X0+N*W}" y1="${Y0-sc}" y2="${Y0-sc}"/><text class="tk" x="${X0-14}" y="${Y0-sc+4}" text-anchor="end">100%</text>`;
  s+=`<line class="g2" x1="${X0-10}" x2="${X0+N*W}" y1="${Y0-2*sc}" y2="${Y0-2*sc}"/><text class="tk" x="${X0-14}" y="${Y0-2*sc+4}" text-anchor="end">200%</text>`;
  s+=`<path class="ax" d="M${X0-10} ${Y0}H${X0+N*W}"/>`;
  for(let i=0;i<N;i++){const x=X0+i*W,on=i<n,h=on?Math.min(q,2.2)*sc:0,c=!on?'var(--mute)':q>1.3?'var(--hot)':q<0.85?'var(--warn)':'var(--ok)';
    s+=`<rect x="${x+8}" y="${Y0-sc}" width="${W-16}" height="${sc}" fill="none" stroke="var(--mute)" stroke-dasharray="3 3"/>`;
    if(on)s+=`<rect x="${x+8}" y="${Y0-h}" width="${W-16}" height="${h}" rx="3" fill="${c}" fill-opacity=".75"/>`;
    s+=`<text class="tk" x="${x+W/2}" y="${Y0+16}" text-anchor="middle">${on?'R'+(i+1):'關'}</text>`}
  s+=`<text class="o-sm" x="${X0+N*W}" y="24" text-anchor="end" fill="var(--ink)">每櫃流量 ${f(q*100,0)}% · 供回壓差 ${f(dp*100,0)}%</text>`;
  $('cdu-dpsv').innerHTML=s;
  const bad=dp>1.3,low=q<0.85;
  $('cdu-dpr').innerHTML=kv([['每櫃流量',f(q*100,0),'% 設計'],['總流量',f(tot*100,0),'% 設計'],['供回壓差',f(dp*100,0),'% 設計'],['相對水力功率（Q × ΔP）',f(pw*100,0),'%']])+
   (bad?`<div class="alert bad"><b>壓差過高：</b>剩下的機櫃承受 ${f(dp*100,0)}% 設計壓差，可能超過冷板 / 快接頭 / 軟管的允許壓差；流量過大也會沖蝕微通道。定流量模式需設壓差上限。</div>`
    :low?`<div class="alert mid"><b>流量不足：</b>每櫃只有設計流量的 ${f(q*100,0)}%，晶片溫度會上升。</div>`
    :`<div class="alert ok">每櫃流量在設計值附近。試著切到「定流量」再把機櫃數減到 6 櫃以下。</div>`);
}
['cdu-n','cdu-sp'].forEach(id=>$(id).addEventListener('input',dpRun));
$('cdu-md').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;md=b.dataset.m;$('cdu-md').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));dpRun()});

rsz.observe($('cdu-sch'));run();dpRun();
}});
