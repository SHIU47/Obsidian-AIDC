/* CDU 液冷分配單元：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('cdu',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：先定溫度鏈與熱量分配</h3>
<p>CDU 選型的輸入來自兩端：IT 端（每櫃液冷熱量、TCS 供液溫度與流量需求、允許壓差、冷卻液種類）與廠務端（FWS 供水溫度、可用流量與壓差、水質）。IT 端的要求以 IT 廠商需求文件或業主設計基準（BOD）為準，不要用型錄預設值代替。</p>
<dl class="spec">
<dt>液冷熱量</dt><dd>只算進入 TCS 的部分（冷板捕捉率不是 100%，其餘進機房空氣由空調處理）；捕捉比例依 IT 廠資料 <span class="tag">依案場</span></dd>
<dt>TCS 供液溫度 / 溫升</dt><dd>依 IT 需求文件；溫升決定流量（ΔT 越小，流量與泵浦越大）</dd>
<dt>TCS 流量需求</dt><dd>常以「每 kW 多少 LPM」或每櫃流量給定，<b>流量需求優先於溫升</b>：低負載時流量仍要維持</dd>
<dt>FWS 供水溫度</dt><dd>對應 ASHRAE W 等級（W17 / W27 / W32 / W40 / W45 / W+）；決定冷源型式與全年免壓縮機時數</dd>
<dt>Approach（ATD）</dt><dd>TCS 供液溫度 − FWS 供水溫度；FWS 溫度 = TCS 溫度 − approach，設計時要倒推</dd>
<dt>備援</dt><dd>CDU 台數 N+1（群組）、CDU 內泵浦 N+1、過濾器可切換；寫清楚是「CDU 台數」還是「單台內部元件」的備援</dd>
</dl>
<div class="call warn"><b>裕度只加一層</b>IT 熱量、CDU 額定能力、CDU 台數備援、FWS 流量各加一點，最後 FWS 泵浦與冷源被放大一大截。計算書要寫明裕度加在哪一層（例如只在 CDU 台數 N+1，額定能力以實際熱量選）。</div>
</section>

<section><h3>容量、approach 與流量計算</h3>
<p>流量公式：<code>V = Q / (ρ · cp · ΔT)</code>。FWS 為水時可用 <code>Q [kW] = 1.163 × V [m³/h] × ΔT [K]</code>；<b>TCS 為 PG25 時不可用 1.163</b>，要用冷卻液在該溫度下的 ρ 與 cp（ASHRAE Handbook—Fundamentals 二元醇水溶液物性表或冷卻液廠商資料）。</p>
<h4>算例</h4>
<ol class="flow">
<li><b>TCS 流量</b>液冷熱量 1,000 kW、TCS 溫升 10 K、PG25（ρ ≈ 1,012 kg/m³、cp ≈ 3.93 kJ/kg·K，40 °C 附近 <span class="tag est">⚠ 推測</span>）→ V = 1,000 / (1,012 × 3.93 × 10) = 0.0251 m³/s ≈ 90.5 m³/h（約 1,510 LPM）</li>
<li><b>FWS 溫度</b>TCS 供液 36 °C、CDU approach 4 K → FWS 供水不得高於 32 °C（對應 W32）</li>
<li><b>FWS 流量</b>FWS 溫升取 8 K → V = 1,000 / (1.163 × 8) ≈ 107 m³/h；FWS 回水 40 °C</li>
<li><b>確認</b>以廠商選型軟體在上述兩側流量、溫度、冷卻液與積垢條件下輸出能力，能力 ≥ 1,000 kW 且 approach ≤ 4 K</li>
</ol>
<div class="call tip"><b>能力一定要帶條件</b>同一台 CDU，approach 從 4 K 放寬到 8 K，能力可能接近加倍。型錄首頁的 MW 數字常是大 approach 或純水條件；比較機型時統一用案場的 approach、TCS 流量、冷卻液與 FWS 流量。</div>
</section>

<section><h3>型式與台數配置</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>方案</th><th>適用</th><th>優點</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>In-rack（櫃內）</b></td><td>少量液冷機櫃、改造案</td><td>迴路短、故障範圍一櫃</td><td>FWS 進機櫃，洩漏風險靠近 IT；備援常在櫃內有限</td></tr>
<tr><td><b>In-row（列間 / 列端）</b></td><td>高密度機櫃列</td><td>容量大、泵浦與過濾器 N+1、維修方便</td><td>佔白區面積；FWS 進白區須防漏與保溫</td></tr>
<tr><td><b>Facility（集中式）</b></td><td>大型 AI 機房、TCS 主幹管集中供多列</td><td>白區無 FWS、機電集中維修</td><td>TCS 管網大、液量大，充液與清潔度工作量大；單點故障影響範圍大，群組控制與台數備援必須做好</td></tr>
<tr><td><b>L2A（液對氣 sidecar）</b></td><td>沒有 FWS 的既有氣冷機房</td><td>不需設施水</td><td>熱量轉給機房空調；容量與 approach 受進風溫度限制</td></tr>
</tbody></table></div>
<ul>
<li><b>多台 CDU 共用 TCS 主幹管</b>：要有群組控制（lead / lag、負載分擔、故障接手），各台出口設止回閥與隔離閥，避免停機台成為旁通。</li>
<li><b>一台 CDU 一個 TCS 迴路</b>：控制單純，但該台故障就影響整個迴路，台內泵浦、過濾器、控制器與電源都要有冗餘。</li>
</ul>
</section>

<section><h3>壓差預算與泵浦</h3>
<p>CDU 泵浦的揚程要涵蓋 TCS 迴路所有阻力。送審時要求廠商把「CDU 內部壓損」與「可用外部壓差（available external head）」分開寫。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>段落</th><th>內容</th><th>注意</th></tr></thead>
<tbody>
<tr><td>CDU 內部</td><td>熱交換器、過濾器（乾淨 / 髒）、內部管閥、流量計</td><td>泵浦曲線是否已扣除內部損失要問清楚</td></tr>
<tr><td>TCS 管網</td><td>主幹管、分支管、閥件、流量平衡閥</td><td>依 Darcy-Weisbach，PG25 黏度高，不可用 Hazen-Williams</td></tr>
<tr><td>機櫃端</td><td>Manifold、軟管、快接頭（QD）、冷板</td><td>依 IT 廠資料，常是最大的一段 <span class="tag">依案場</span></td></tr>
<tr><td>餘裕</td><td>過濾器髒污、未來擴充</td><td>只加一次，並寫明</td></tr>
</tbody></table></div>
<ul>
<li>泵浦選型點要以<b>過濾器髒污壓差</b>檢核，否則濾芯一髒流量就不足。</li>
<li>N+1 時，N 台運轉即需達到設計流量與壓差；全部低速分擔時的效率與故障切換行為要另外確認。</li>
<li>泵浦入口最低壓力（NPSH）由膨脹 / 定壓裝置維持，TCS 系統最高點也要保持正壓，避免吸入空氣。</li>
</ul>
</section>

<section><h3>過濾、冷卻液與材料相容</h3>
<ul>
<li><b>過濾精度</b>：依冷板微通道尺寸，由 IT / 冷板廠指定；常用雙聯可切換濾筒，配置過濾器壓差量測。試車沖洗期可用較細的臨時濾網。</li>
<li><b>冷卻液選擇</b>：PG25（含抑制劑配方）或處理過的純水 / 去離子水，依 IT 廠要求。混用不同品牌或自行稀釋會破壞抑制劑配方。</li>
<li><b>PG25 對設計的影響</b>：體積熱容較水低約 4%、黏度約為水的 2 倍（40 °C 附近）<span class="tag est">⚠ 推測</span>，流量、壓降、泵浦功率與熱交換器面積都要以實際物性計算。</li>
<li><b>接液材料表</b>：列出 CDU 與 TCS 所有接液材料（金屬、橡膠、密封、塑膠），對照 IT 廠與冷卻液廠的相容清單；避免鋁與銅混用、避免含鋅黃銅在去離子水中脫鋅、橡膠選用與冷卻液相容者。</li>
<li><b>清潔度目標</b>：TCS 交機時的清潔度標準（顆粒等級，例如以 ISO 4406 顆粒碼表示）、取樣點與方法依業主規範。</li>
</ul>
</section>

<section><h3>控制、洩漏偵測與 BMS 介面</h3>
<ul>
<li><b>溫度控制</b>：FWS 控制閥維持 TCS 供液溫度；可選固定設定值或露點追蹤（設定值 = 量測露點 + 偏移量，取兩者較高）。控制閥要能在低負載穩定控制（可調比、閥權度）。</li>
<li><b>泵浦控制</b>：定壓差（多櫃共用 manifold 常用）或定流量；壓差感測點位置、設定值可否遠端寫入、壓差 / 流量上下限保護都要寫入規格。</li>
<li><b>補液與液位</b>：靜壓 / 液位低自動補液，補液泵運轉時間過長或次數過多要警報（代表洩漏）。</li>
<li><b>洩漏偵測</b>：CDU 底盤 / 集水盤內偵測器、TCS 管線與 manifold 下方感應線；警報後動作（只警報、隔離該支路、停泵）要在控制說明裡寫清楚，不能讓單一誤報停掉整個迴路。</li>
<li><b>BMS / DCIM 點位</b>：供回液溫度、流量、壓差、靜壓、液位、閥開度、泵浦轉速 / 狀態、過濾器壓差、熱量、露點、所有警報；通訊協定（Modbus / BACnet / SNMP 等）與點表在送審階段定案。</li>
<li><b>群組控制</b>：多台 CDU 的通訊介質與失聯時的預設行為（各自維持最後設定或改用本地設定）。</li>
</ul>
</section>

<section><h3>電源與斷電行為</h3>
<p>液冷晶片的熱容量很小，TCS 斷流後晶片溫度在很短時間內上升，所以 CDU 泵浦與控制器通常要和 IT 一樣有不斷電保護。FWS 側則靠蓄冷 / 緩衝水槽（見 <a href="#tank">蓄冷水槽</a>）撐過冷源重啟。</p>
<ul>
<li>雙電源 + ATS 或雙電源供應器、泵浦與控制器的 UPS 供電範圍、ATS 切換期間泵浦是否停轉、復電後自動重啟。</li>
<li>斷電時 FWS 控制閥的失效位置（保持 / 全開 / 全關）要與系統策略一致。</li>
<li>電氣容量、保護協調、UPS 容量與接地<b>請電氣專業另行審查</b>。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>TCS 用 1.163 算 PG25 流量</td><td>流量低估約 4%，壓降與泵浦也低估</td><td>用 PG25 在運轉溫度的 ρ、cp、黏度計算</td></tr>
<tr><td>只看 CDU 額定 kW，不看 approach</td><td>FWS 溫度需求比冷源能供的低，夏季守不住 TCS 溫度</td><td>以案場 approach、兩側流量與冷卻液重新選型</td></tr>
<tr><td>泵浦以乾淨濾網選型</td><td>濾芯髒後流量不足</td><td>以髒污壓差檢核泵浦</td></tr>
<tr><td>多櫃 manifold 採定流量</td><td>機櫃關閉後其他櫃壓差過高</td><td>採定壓差或設壓差上限</td></tr>
<tr><td>TCS 供液溫度設定未考慮露點</td><td>冷板、快接頭結露</td><td>露點追蹤或供液下限 &gt; 機房最高露點 + 餘裕</td></tr>
<tr><td>泵浦未接 UPS</td><td>電源切換瞬間 TCS 斷流，晶片過熱降頻或關機</td><td>泵浦與控制器納入不斷電範圍並測試</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》與液冷相關指引（W 等級）；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；ASHRAE Handbook—Fundamentals（二元醇水溶液物性、管路壓降）；ISO 4406（液體顆粒清潔度碼）。PG25 物性為依物性表量級之推測值，以冷卻液廠商資料為準；過濾精度、壓差、流量需求依 IT 廠與業主規範。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<ul class="chk">
<li>型錄：型號、型式（in-rack / in-row / facility / L2A）、尺寸、乾重與運轉重量、接管尺寸與位置</li>
<li>選型報告：以案場條件輸出<small>液冷熱量、TCS 冷卻液種類與濃度、TCS 供 / 回液溫度與流量、FWS 供 / 回水溫度與流量、approach、兩側壓降、積垢條件</small></li>
<li>性能曲線：不同 approach 與 TCS 流量下的能力曲線（不是只有單點）</li>
<li>熱交換器選型報告：板片材質、片數、面積、設計壓力、兩側壓降、積垢係數或面積餘裕</li>
<li>泵浦曲線：單泵與 N 台並聯，標示設計點、可用外部壓差（扣除 CDU 內部損失）與過濾器髒污條件</li>
<li>過濾器資料：精度、型式（單 / 雙聯）、乾淨與髒污壓差、濾芯更換方式</li>
<li>接液材料表與冷卻液相容性聲明</li>
<li>控制說明（Sequence of Operation）、控制點表、通訊協定、警報清單與設定值</li>
<li>電氣資料：電源型式、雙電源 / ATS、滿載電流、UPS 需求<small>請電氣專業另行審查</small></li>
<li>出廠測試（FAT）計畫與程序書、水壓試驗與洩漏測試方法</li>
<li>耐震計算書與錨定方式、運送與吊裝方式</li>
<li>保固、備品（濾芯、泵浦、感測器）與原廠試車服務範圍</li>
</ul>
</section>

<section><h3>選型報告與性能逐項核對</h3>
<ul class="chk">
<li>液冷熱量與設計圖說一致，且只計入進入 TCS 的熱量</li>
<li>TCS 冷卻液為設計指定（PG25 或處理水），選型軟體的物性選項與濃度正確<small>常見錯誤：以純水跑選型，實際充 PG25</small></li>
<li>TCS 供液溫度、流量與 IT 需求一致；低負載時仍能維持最低流量</li>
<li>FWS 供水溫度為冷源可保證的最高溫度（夏季最差條件），不是平均值</li>
<li>Approach ≤ 設計值；FWS 流量 ≤ 廠務可提供流量，FWS 側壓降回饋給廠務泵浦揚程</li>
<li>泵浦在 N 台運轉、過濾器髒污條件下仍可提供設計流量與外部壓差</li>
<li>泵浦可在運轉中隔離更換；單泵故障切換方式與時間有說明</li>
<li>設計壓力、安全閥設定值與 TCS 系統（manifold、軟管、冷板）的最低耐壓一致</li>
<li>溫度控制精度、低負載控制能力（閥可調比）有數據或說明</li>
<li>噪音資料（白區人員作業環境）</li>
</ul>
<div class="call std"><b>比較基準要一致</b>多家比較時，統一要求以相同的冷卻液、approach、TCS 流量、FWS 流量與積垢條件出選型報告。條件不同的能力數字不可直接比較。</div>
</section>

<section><h3>材料相容性與清潔度</h3>
<ul class="chk">
<li>接液材料表完整：熱交換器板片與焊料、泵浦殼體與葉輪、軸封、閥件、感測器接液部、軟管、密封墊</li>
<li>未見鋁材與銅材在同一 TCS 迴路中混用（或已有 IT / 冷卻液廠書面同意）</li>
<li>橡膠與密封材質與冷卻液相容（冷卻液廠或 IT 廠清單）</li>
<li>出廠清潔與封口方式：出廠沖洗、乾燥或充氮保壓、管口封蓋</li>
<li>出廠時內部是否已充冷卻液；若有，品牌與配方須與現場一致</li>
</ul>
</section>

<section><h3>控制點表與控制說明</h3>
<ul class="chk">
<li>溫度控制模式（固定設定 / 露點追蹤）、設定值範圍、可遠端寫入</li>
<li>泵浦控制模式（定壓差 / 定流量）、壓差感測點位置、上下限保護</li>
<li>補液邏輯：啟動條件、最長運轉時間、補液次數警報</li>
<li>關鍵溫度感測器冗餘與偏差警報；感測器故障時的控制行為</li>
<li>洩漏偵測警報後的動作（警報 / 隔離 / 停泵）與分級</li>
<li>群組控制：lead / lag、輪替、單台故障接手、通訊中斷時的預設行為</li>
<li>斷電與復電：自動重啟、控制閥失效位置、警報抑制時間</li>
<li>BMS 點表：點名、單位、讀寫屬性、警報等級，與業主點位命名規則一致</li>
</ul>
</section>

<section><h3>圖面與界面</h3>
<ul class="chk">
<li>平面：CDU 前後維修空間（濾芯、泵浦抽出方向）、搬運路徑、樓板載重</li>
<li>FWS 接管：隔離閥、過濾器、溫度 / 壓力量測、排氣與洩水、可撓接頭位置</li>
<li>TCS 接管：隔離閥、充液 / 排液口、排氣點、與 manifold 的界面點（誰供誰裝）</li>
<li>集水盤 / 防溢堤與洩漏偵測器位置；排水去向</li>
<li>白區內 FWS 管保溫防結露範圍</li>
<li>CDU 與 IT 廠、TCS 管路承包商的界面責任表（範圍、沖洗、充液、清潔度驗收）</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>選型以純水計算</td><td>選型報告之二次側流體為純水，與設計指定之 PG25 不符，請貴公司依 PG25 物性重新提送選型報告。</td></tr>
<tr><td>只附單點能力</td><td>未見不同 approach 與二次側流量下之能力曲線，請補充。</td></tr>
<tr><td>泵浦曲線未區分內外壓差</td><td>請說明泵浦曲線是否已扣除 CDU 內部熱交換器及過濾器壓損，並標示過濾器髒污條件下之可用外部壓差。</td></tr>
<tr><td>未附接液材料表</td><td>未見二次側接液材料清單，請依業主規範提送並附冷卻液相容性說明。</td></tr>
<tr><td>洩漏警報動作未定義</td><td>控制說明未載明洩漏偵測警報後之系統動作，請補充並與業主確認。</td></tr>
<tr><td>電源資料不全</td><td>請提供雙電源切換及泵浦不斷電之配置說明，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE TC 9.9 液冷相關指引；ASHRAE Handbook—Fundamentals（二元醇水溶液物性）；ISO 4406；業主方送審審查實務。各項限值依 IT 廠需求文件與業主規範。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>進場前準備</b>基座 / 底座、樓板載重、搬運路徑、白區清潔區管制</li>
<li><b>進場檢查</b>外觀、銘牌、出廠保壓壓力、管口封蓋、附件與文件</li>
<li><b>就位與錨定</b>水平、耐震錨定、集水盤與洩漏偵測</li>
<li><b>FWS 配管</b>隔離閥、過濾器、儀表、可撓接頭、獨立支撐</li>
<li><b>TCS 二次側界面</b>與 manifold / 主幹管連接，材料與清潔度管制</li>
<li><b>試壓</b>FWS 與 TCS 分別試壓，CDU 依原廠允許壓力隔離或一起試</li>
<li><b>沖洗與清潔度驗收</b>CDU 隔離或旁通，管網先沖洗合格</li>
<li><b>充液與排氣</b>以指定冷卻液充填，逐點排氣</li>
<li><b>電氣與控制</b>電源、通訊、洩漏偵測接線（電氣部分請相關專業另行審查）</li>
<li><b>試車前檢查</b>交給原廠 start-up（見「測試試車」）</li>
</ol>
</section>

<section><h3>進場、就位與錨定</h3>
<ul>
<li>進場時記錄出廠保壓壓力；壓力歸零或管口封蓋破損，要原廠確認內部清潔度後才能接管。</li>
<li>白區內施工：CDU 進場前白區應已完成粉塵作業；吊運與就位不可拖拉擠壓 TCS 管口。</li>
<li>水平度依原廠 IOM <span class="tag">依型錄</span>；膨脹槽、液位感測器與排氣閥的正確動作都依賴水平。</li>
<li>耐震錨定依核可計算；集水盤 / 防溢堤與洩漏偵測器在接管前就位，不要事後補。</li>
</ul>
<div class="call hold"><b>就位後、接管前</b>確認 CDU 位置、維修空間、管口方向與核可圖一致，並記錄出廠保壓與封口狀態。</div>
</section>

<section><h3>FWS 配管</h3>
<ul>
<li>CDU 接管處設獨立支撐，不讓 CDU 承受管重；可撓接頭只吸收振動與小量位移。</li>
<li>FWS 進口過濾器（保護板式熱交換器），網目依原廠；前後設壓力量測或測壓孔。</li>
<li>進出口隔離閥、溫度計 / 測溫孔、高點排氣、低點洩水；流量量測裝置依直管段要求。</li>
<li>白區內 FWS 管若低於露點須完整保溫，閥件與法蘭也要包覆；滴水會直接落在 IT 設備區。</li>
</ul>
</section>

<section><h3>TCS 二次側界面與材料管制</h3>
<ul>
<li>TCS 管材、焊接方式與接液材料只能用核可清單內的；現場不可臨時換成未核可的閥件、密封墊或軟管。</li>
<li>不鏽鋼管焊接以背面充氣保護（back purge）避免內壁氧化 <span class="tag">經驗值</span>；切管、去毛邊後立即封口。</li>
<li>CDU 與 manifold / 主幹管的界面點、法蘭或接頭型式依界面責任表；接頭扭力依原廠。</li>
<li>高點排氣閥、低點排液口、取樣口依圖面位置設置，充液與水質取樣都靠這些點。</li>
</ul>
</section>

<section><h3>試壓、沖洗與清潔度</h3>
<p>TCS 清潔度直接決定冷板會不會堵。原則是<b>管網先沖洗合格，再接 CDU 與冷板</b>；CDU 與機櫃端以旁通或隔離方式不參與初期沖洗。</p>
<ul class="chk">
<li>試壓壓力依適用管路規範（例如 ASME B31.9 / B31.3 規定之水壓試驗壓力）及原廠允許值，不超過 CDU、manifold、軟管的設計壓力</li>
<li>試壓介質與試後處理：以水試壓後要排乾或直接進入沖洗，避免殘水滋生微生物</li>
<li>沖洗流速、時間與排放依沖洗計畫；以臨時細濾網或濾袋收集雜質</li>
<li>清潔度驗收：濾網目視無雜質、取樣顆粒等級符合業主規範（例如以 ISO 4406 顆粒碼表示）</li>
<li>沖洗後更換或清洗所有濾芯 / 濾網並記錄</li>
</ul>
<div class="call hold"><b>接冷板 / 開機櫃閥前</b>TCS 管網清潔度經業主或 CxA 確認合格並留紀錄；未合格不得與 IT 設備連通。</div>
</section>

<section><h3>充液與排氣</h3>
<ul>
<li>以指定品牌、配方與濃度的冷卻液充填，<b>不可現場自行以自來水稀釋</b>；記錄批號與充填量。</li>
<li>以充液泵從低點慢慢充填，高點排氣閥逐一排氣；泵浦先點動，再分段運轉讓空氣集中後再排。</li>
<li>空氣殘留的徵兆：流量與壓差擺動、泵浦噪音、靜壓持續下降需要補液。</li>
<li>充填完成後取樣量測濃度（折射計）、pH、導電度，作為基準值。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>CDU 或冷板參與初期沖洗</td><td>焊渣與雜質堵塞熱交換器或冷板微通道</td></tr>
<tr><td>使用未核可的閥件、密封或軟管</td><td>材料不相容造成腐蝕、溶出物或橡膠膨潤</td></tr>
<tr><td>現場以自來水稀釋或混用品牌</td><td>抑制劑失效、濃度錯誤、微生物滋生</td></tr>
<tr><td>排氣不完全</td><td>流量不穩、泵浦氣蝕、局部冷板乾燒</td></tr>
<tr><td>白區 FWS 管保溫不完整</td><td>結露滴水在 IT 設備區</td></tr>
<tr><td>洩漏偵測線配置或接線錯誤</td><td>漏液時無警報，或頻繁誤報被關閉</td></tr>
</tbody></table></div>
<p class="src">出處：原廠安裝操作維護手冊（IOM）通則；ASME B31.9（Building Services Piping）/ B31.3（Process Piping）水壓試驗規定；ISO 4406；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。試壓值、清潔度等級、水平度依原廠與業主規範。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試（FAT）</b></td><td>水壓與洩漏、能力 / approach、泵浦 PQ、控制模式、泵浦切換、感測器準確度</td><td>原廠測試台，業主 / CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>外觀、保壓、型號、文件、附件</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>充液排氣後原廠 start-up：泵浦、閥、感測器、補液、警報</td><td>原廠技師，承包商、CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>以假負載或實際機櫃測溫度 / 壓差控制、泵浦與 CDU 切換、洩漏偵測、BMS 點位</td><td>承包商 + 控制廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>斷電復電、冷源切換、FWS 擾動、與 IT 負載整合</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>L1–L5 的完整定義見 <a href="#flowcx">工程流程 · Commissioning L1–L5</a>（規劃中章節）。</p>
</section>

<section><h3>出廠見證測試（FAT）</h3>
<ul class="chk">
<li>測試程序書事先送審：測試點、冷卻液種類、量測儀器與校正證明、資料記錄頻率</li>
<li>水壓試驗與洩漏測試依送審方法，保壓期間壓力無下降、無滲漏</li>
<li>測試前 CDU 已依程序沖洗，濾網檢查無雜質</li>
<li>定壓差模式：多個壓差設定點下的穩定時間與穩態波動</li>
<li>定流量模式：多個流量設定點（低到滿流量）下的穩定時間與穩態波動</li>
<li>流量計準確度：以校正過的外部參考流量計（電磁式或科氏力式）在實際冷卻液下比對</li>
<li>能力測試：在指定 approach 與 TCS 流量下達到額定能力，TCS 供液溫度維持在設定範圍</li>
<li>低負載測試：小負載下供液溫度不震盪（閥小開度控制）</li>
<li>冷啟動測試：無負載運轉一段時間後突加負載，溫度迴路不因積分飽和而反應遲緩</li>
<li>泵浦 PQ 曲線實測（含過濾器），確認可用外部壓差</li>
<li>泵浦故障切換：N+1 與全部分擔兩種配置，記錄切換時間與期間流量、溫度波動</li>
<li>如規格要求：多台群組控制，單台故障由其他台接手</li>
</ul>
<div class="call tip"><b>FAT 要錄趨勢，不只記一個讀值</b>穩定時間、超調量、切換期間的流量跌落都只能從連續記錄看出來。要求測試資料以固定取樣間隔（秒級）匯出原始檔，並同時記錄 CDU 內部感測器與外部校正儀器。</div>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>FWS 側管路沖洗完成、過濾器清理、FWS 流量與壓差可供應（廠務泵浦已試車）</li>
<li>TCS 管網清潔度驗收合格，冷卻液充填完成並取樣建立基準值</li>
<li>排氣完成，靜壓穩定在設定範圍，補液桶已備冷卻液</li>
<li>電源送電、相序正確、雙電源 / ATS 已測試（電氣部分請相關專業另行審查）</li>
<li>洩漏偵測器、集水盤已安裝並接線</li>
<li>熱負載來源已準備：假負載（load bank）或可運轉的 IT 機櫃，容量與連接方式經核可</li>
<li>BMS 通訊線路已接通</li>
</ul>
<div class="call hold"><b>首次啟動泵浦前</b>原廠技師完成 pre-start 檢查並簽認；確認 TCS 隔離閥狀態、機櫃端閥門開關狀態與液位，CxA 同意後才啟動。</div>
</section>

<section><h3>單機試車步驟</h3>
<ol class="flow">
<li><b>控制設定確認</b>溫度設定、控制模式、警報設定值、補液參數與核可值比對並記錄</li>
<li><b>泵浦啟動</b>逐台啟動確認轉向、電流、振動、噪音；運轉中持續排氣</li>
<li><b>流量 / 壓差控制</b>定壓差、定流量各測數個設定點，記錄穩定時間</li>
<li><b>溫度控制</b>加負載，確認 TCS 供液溫度穩定、控制閥動作順暢</li>
<li><b>保護與警報</b>低液位 / 低靜壓、高 / 低溫、高壓差、感測器偏差、洩漏偵測逐項觸發</li>
<li><b>泵浦切換</b>停一台泵浦（模擬故障），記錄備用泵接手時間與流量跌落</li>
</ol>
<h4>單機試車紀錄項目</h4>
<div class="scroll"><table class="stack">
<thead><tr><th>類別</th><th>紀錄項目</th></tr></thead>
<tbody>
<tr><td>TCS 側</td><td>供 / 回液溫度、流量、供回壓差、靜壓、液位、過濾器壓差、泵浦轉速</td></tr>
<tr><td>FWS 側</td><td>進 / 回水溫度、流量、壓降、控制閥開度</td></tr>
<tr><td>計算</td><td>熱量 = ρ·cp·V·ΔT（TCS 用冷卻液物性）；兩側熱量平衡；approach</td></tr>
<tr><td>電氣</td><td>電壓、電流、功率</td></tr>
<tr><td>冷卻液</td><td>濃度、pH、導電度（試車前後各一次）</td></tr>
</tbody></table></div>
</section>

<section><h3>系統功能測試（L4 / L5）</h3>
<ul class="chk">
<li>BMS 點位逐點測試：讀值、單位、警報、設定值寫入</li>
<li>TCS 供液溫度在負載階躍（例如 25% → 75% → 100%）時的超調與恢復時間</li>
<li>FWS 進水溫度擾動（冷源切換、自然冷卻切換）時 TCS 溫度維持</li>
<li>機櫃閥開關 / 機櫃增減時，定壓差控制下其他機櫃流量維持</li>
<li>CDU 單台故障：群組內其他台接手，TCS 流量與溫度波動在可接受範圍</li>
<li>主電源中斷 / ATS 切換：泵浦不斷流（或在允許時間內恢復），復電後自動恢復控制</li>
<li>洩漏偵測：模擬漏液，警報與後續動作（隔離 / 停泵）依控制說明</li>
<li>露點追蹤：調高機房露點（或模擬訊號），供液設定值隨之提高</li>
<li>補液邏輯：模擬液位下降，補液泵動作與補液次數警報</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>能力 / approach</dt><dd>FAT 依核可程序書；現場以熱量平衡確認趨勢，受負載與儀器精度限制</dd>
<dt>溫度控制</dt><dd>穩態 TCS 供液溫度波動在規格範圍內（依業主規範）</dd>
<dt>流量 / 壓差</dt><dd>穩態波動在規格範圍內，設定變更後的穩定時間符合規格</dd>
<dt>切換</dt><dd>泵浦 / CDU 故障切換時間與期間流量跌落符合規格，且不造成 IT 告警</dd>
<dt>清潔度與冷卻液</dt><dd>交機前取樣：濃度、pH、導電度、顆粒等級符合業主規範並作為維運基準</dd>
<dt>文件</dt><dd>FAT 報告、start-up 報告、試車與 L4 / L5 紀錄、設定值清單、點表測試表、冷卻液批號與基準分析、教育訓練紀錄</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）、Guideline 1.1（HVAC&amp;R Technical Requirements for the Commissioning Process）；ASHRAE TC 9.9 液冷相關指引；原廠 FAT 與 start-up 程序。各項允許波動與切換時間依業主規範。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監視：看趨勢</h3>
<dl class="spec">
<dt>Approach</dt><dd>TCS 供液溫度 − FWS 進水溫度（同負載、同流量下比較）。上升代表熱交換器積垢或 FWS 流量不足</dd>
<dt>過濾器壓差</dt><dd>同流量下比較；上升速度變快代表系統有新的雜質來源（腐蝕、施工殘留）</dd>
<dt>補液量 / 補液次數</dt><dd>閉式迴路正常幾乎不需補液；補液頻率增加 = 微漏，要找出位置</dd>
<dt>泵浦轉速與功率</dt><dd>定壓差下同負載轉速上升 → 系統阻力增加（濾網、冷板堵塞）</dd>
<dt>FWS 控制閥開度</dt><dd>同負載下長期偏大 → FWS 溫度偏高或熱交換器能力下降</dd>
<dt>露點餘裕</dt><dd>TCS 供液溫度 − 機房露點；梅雨季、外氣引入異常時特別注意</dd>
</dl>
</section>

<section><h3>冷卻液品質監測</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>方法</th><th>代表什麼</th></tr></thead>
<tbody>
<tr><td>濃度</td><td>折射計（現場）、實驗室</td><td>被水稀釋（防凍與抑菌能力下降）或補錯液</td></tr>
<tr><td>pH</td><td>pH 計</td><td>乙二醇氧化產生有機酸使 pH 下降，腐蝕風險上升</td></tr>
<tr><td>導電度</td><td>導電度計</td><td>離子增加：腐蝕產物、污染或補液不當</td></tr>
<tr><td>抑制劑濃度</td><td>實驗室分析</td><td>抑制劑耗損，需依冷卻液廠建議補充或更換</td></tr>
<tr><td>金屬離子（Cu、Fe 等）</td><td>實驗室分析</td><td>對應材料正在腐蝕</td></tr>
<tr><td>顆粒 / 濁度</td><td>顆粒計數、目視</td><td>冷板堵塞風險</td></tr>
<tr><td>微生物</td><td>培養試片、ATP 等</td><td>生物膜會堵塞冷板與造成微生物腐蝕</td></tr>
</tbody></table></div>
<p>現場項目（濃度、pH、導電度、外觀）常見每月量測，實驗室全分析常見每季到每半年 <span class="tag">經驗值</span>，以冷卻液廠與業主規範為準。結果要和交機基準值比較趨勢。</p>
</section>

<section><h3>定期保養</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>運轉值與警報、補液次數、集水盤與地面有無滲漏</td></tr>
<tr><td>每月</td><td>冷卻液現場量測、過濾器壓差趨勢、補液桶存量、洩漏偵測器測試（抽測）</td></tr>
<tr><td>每季</td><td>泵浦振動與軸封、控制閥全行程、感測器比對（以可攜儀器抽測）、電氣端子溫度</td></tr>
<tr><td>每年</td><td>冷卻液實驗室全分析、濾芯更換（或依壓差）、安全閥檢查、群組控制與泵浦切換演練</td></tr>
<tr><td>依狀態</td><td>熱交換器清洗（依 approach 趨勢）、泵浦軸封 / 軸承更換、冷卻液更換（依分析結果）</td></tr>
</tbody></table></div>
<p>以上為一般週期 <span class="tag">經驗值</span>，以原廠保養手冊與合約為準。</p>
</section>

<section><h3>補液與濾芯更換</h3>
<ul>
<li><b>補液只用同品牌、同配方的預混冷卻液</b>；不可用自來水或純水直接補，會稀釋濃度與抑制劑。</li>
<li>每次補液記錄日期、量、批號；補液量累計是洩漏判斷依據。</li>
<li>雙聯過濾器切換時先確認備用側已充液排氣，再緩慢切換；換下的濾芯檢視雜質種類（金屬屑、橡膠碎片、生物膜）並拍照記錄。</li>
<li>維修需打開 TCS 時，要有防漏液措施（吸液棉、集液盤），並在復原後排氣、補液、取樣。</li>
</ul>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>TCS 供液溫度偏高</b></td><td>FWS 進水溫度過高、FWS 流量 / 壓差不足、控制閥卡住、熱交換器積垢</td><td>FWS 進水溫度、閥開度與實際流量、approach 趨勢</td></tr>
<tr><td><b>供液溫度震盪</b></td><td>低負載閥小開度、PID 參數不當、FWS 壓差波動</td><td>閥開度範圍、廠務側壓差、控制參數</td></tr>
<tr><td><b>TCS 流量不足 / 壓差高</b></td><td>過濾器堵塞、冷板或 manifold 堵塞、閥門誤關</td><td>過濾器壓差、各支路流量、閥門狀態</td></tr>
<tr><td><b>流量 / 壓差擺動、泵浦噪音</b></td><td>系統有空氣、靜壓過低（泵浦入口壓力不足）</td><td>靜壓、液位、高點排氣</td></tr>
<tr><td><b>補液頻繁 / 低液位</b></td><td>微漏（快接頭、法蘭、軸封）、安全閥洩放</td><td>補液紀錄、集水盤、快接頭與軸封、安全閥排放口</td></tr>
<tr><td><b>泵浦故障切換</b></td><td>變頻器故障、馬達過熱、電源異常</td><td>變頻器故障碼、電源、切換紀錄；備用泵是否正常接手</td></tr>
<tr><td><b>溫度感測器偏差警報</b></td><td>感測器漂移或故障、接線鬆脫</td><td>以可攜溫度計比對，更換故障感測器</td></tr>
<tr><td><b>結露 / 露點警報</b></td><td>機房濕度高、供液設定過低、露點追蹤未啟用</td><td>機房露點、供液設定與模式</td></tr>
<tr><td><b>pH 下降、導電度上升</b></td><td>乙二醇氧化、腐蝕、污染</td><td>實驗室分析、金屬離子、最近補液批號</td></tr>
</tbody></table></div>
<div class="call warn"><b>洩漏警報不要直接復歸</b>先到現場確認是真漏還是誤報；真漏時依程序隔離支路，記錄位置與漏液量。偵測器因頻繁誤報被旁路是最常見、也最危險的維運缺失。</div>
</section>

<section><h3>長期停機與機櫃異動</h3>
<ul>
<li>TCS 停機時仍建議維持低速循環（依原廠），避免死水滋生微生物與沉積。</li>
<li>新增機櫃接入前，新段管路與快接頭要先沖洗與清潔度確認，再開閥並排氣、補液。</li>
<li>移除機櫃後關閉支路閥並封口；定流量模式下要重新檢討其他機櫃壓差。</li>
<li>換季前檢查露點追蹤設定與 FWS 溫度（自然冷卻切換點）。</li>
</ul>
<p class="src">出處：原廠保養手冊通則；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；ASHRAE/ACCA Standard 180（Standard Practice for Inspection and Maintenance of Commercial Building HVAC Systems）。週期為經驗值，冷卻液分析項目與限值依冷卻液廠與業主規範。</p>
</section>`
});
