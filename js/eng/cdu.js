/* CDU 液冷分配單元：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('cdu',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>先倒推溫度鏈</b>IT 允許的 TCS 供液溫度減掉 CDU Approach，才決定 FWS 最高供水溫度和冷源型式。</div>
  <div><b>PG25 不能套水的公式</b>PG25 比熱比水低約 4%、黏度約 2 倍，流量和壓降要用實際物性重算。</div>
  <div><b>泵浦用髒濾網壓差選</b>選型點要算進過濾器更換前的髒污壓差，而且系統裕度只能加一次。</div>
</div>

<div class="nums">
  <div class="num"><b>4 K</b><span>常見 CDU Approach</span><small>TCS 供液 − FWS 供水溫差（經驗值）</small></div>
  <div class="num"><b>90.5 m³/h</b><span>1,000 kW PG25 流量</span><small>ΔT 10 K、40 °C 物性換算（依型錄）</small></div>
  <div class="num"><b>~4% / 2×</b><span>PG25 vs 純水差異</span><small>體積熱容低約 4%、黏度約 2 倍（ASHRAE Handbook）</small></div>
</div>

<section><h3>設計條件：先定溫度鏈與熱量分配</h3>
<p class="gist">CDU 選型要先拿到 IT 端的液冷熱量、流量和 TCS 溫度，再用 Approach 倒推 FWS 供水溫度的上限。</p>
${HV.fig.flow([
  {t:'IT 冷板捕捉', sub:'僅計進入 TCS 熱量'},
  {t:'TCS 供液溫', sub:'流量需求優先於 ΔT'},
  {t:'CDU Approach', sub:'TCS 供液 − FWS 供水'},
  {t:'FWS 供水溫', sub:'對應 ASHRAE W 等級'},
  {t:'台數與備援', sub:'裕度只加一層'}
],{label:'CDU 設計溫度鏈與輸入順序'})}
<div class="call memo"><b>裕度只加一層原則</b>IT 熱量、CDU 額定能力、台數備援、FWS 流量若層層加碼，會讓泵浦與冷源過度放大；計算書須明寫裕度加在哪一層。</div>
<details class="more"><summary>展開：設計條件明細與裕度控制原則</summary>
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
</details>
</section>

<section><h3>容量、approach 與流量計算</h3>
<p class="gist">型錄上的能力會隨 Approach 大幅變化；PG25 的流量和換熱能力要用設計溫度下的實際物性來算。</p>
${HV.fig.compare(
  {ok:false, title:'錯誤基準：套用水公式或大 Approach', lines:['TCS 用 1.163 係數算 PG25 流量','型錄首頁 MW 值常為 8 K+ 或純水條件','結果：流量與壓降少估，夏季溫度守不住']},
  {ok:true, title:'正確基準：案場物性與實際 Approach', lines:['用設計溫度下 PG25 實際 ρ 與 cp','固定案場 approach（如 4 K）與兩側流量','結果：正確比對各廠牌 CDU 實際換熱能力']},
  {label:'CDU 選型基準對照'}
)}
<details class="more"><summary>展開：1,000 kW 流量與溫度鏈算例明細</summary>
<p>流量公式：<code>V = Q / (ρ · cp · ΔT)</code>。FWS 為水時可用 <code>Q [kW] = 1.163 × V [m³/h] × ΔT [K]</code>；<b>TCS 為 PG25 時不可用 1.163</b>，要用冷卻液在該溫度下的 ρ 與 cp（ASHRAE Handbook—Fundamentals 二元醇水溶液物性表或冷卻液廠商資料）。</p>
<h4>算例</h4>
<ol class="flow">
<li><b>TCS 流量</b>液冷熱量 1,000 kW、TCS 溫升 10 K、PG25（ρ ≈ 1,012 kg/m³、cp ≈ 3.93 kJ/kg·K，40 °C 附近 <span class="tag est">⚠ 推測</span>）→ V = 1,000 / (1,012 × 3.93 × 10) = 0.0251 m³/s ≈ 90.5 m³/h（約 1,510 LPM）</li>
<li><b>FWS 溫度</b>TCS 供液 36 °C、CDU approach 4 K → FWS 供水不得高於 32 °C（對應 W32）</li>
<li><b>FWS 流量</b>FWS 溫升取 8 K → V = 1,000 / (1.163 × 8) ≈ 107 m³/h；FWS 回水 40 °C</li>
<li><b>確認</b>以廠商選型軟體在上述兩側流量、溫度、冷卻液與積垢條件下輸出能力，能力 ≥ 1,000 kW 且 approach ≤ 4 K</li>
</ol>
<div class="call tip"><b>能力一定要帶條件</b>同一台 CDU，approach 從 4 K 放寬到 8 K，能力可能接近加倍。型錄首頁的 MW 數字常是大 approach 或純水條件；比較機型時統一用案場的 approach、TCS 流量、冷卻液與 FWS 流量。</div>
</details>
</section>

<section><h3>型式與台數配置</h3>
<p class="gist">依機房規模、白區空間，以及 FWS 能不能進到機櫃區，選擇 In-rack、In-row、集中式或 L2A。</p>
${HV.fig.tree({
  q:'白區是否有設施水 (FWS) 可接入？',
  yes:{q:'大型集中機房且欲隔離白區 FWS？', yes:{t:'Facility 集中式 CDU',sub:'多台共用 TCS 主幹 · 設群組與止回閥'}, no:{t:'In-row 或 In-rack CDU',sub:'迴路短 · 白區須防漏與保溫'}},
  no:{q:'純氣冷改造且無 FWS 管路？', yes:{t:'L2A 液對氣 Sidecar',sub:'熱排至機房空氣 · 受進風溫限制'}, no:{t:'先建置 FWS 冰水或溫水系統',sub:'依 ASHRAE W 等級規劃'}}
},{label:'CDU 型式選擇決策樹'})}
<details class="more"><summary>展開：四種 CDU 型式比較與群組配管配置原則</summary>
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
</details>
</section>

<section><h3>壓差預算與泵浦</h3>
<p class="gist">泵浦揚程要扣掉 CDU 內部損失，並用過濾器髒污時的壓差檢查，確保 N 台運轉就能達到設計外部壓差。</p>
<details class="more"><summary>展開：壓差預算四段組成與 N+1 泵浦檢核要點</summary>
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
</details>
</section>

<section><h3>過濾、冷卻液與材料相容</h3>
<p class="gist">過濾精度依冷板流道決定；TCS 的接液材料要全面清查相容性，不能銅鋁混用，也不能隨便混不同冷卻液。</p>
<details class="more"><summary>展開：過濾、PG25 物性影響、接液材料與清潔度目標</summary>
<ul>
<li><b>過濾精度</b>：依冷板微通道尺寸，由 IT / 冷板廠指定；常用雙聯可切換濾筒，配置過濾器壓差量測。試車沖洗期可用較細的臨時濾網。</li>
<li><b>冷卻液選擇</b>：PG25（含抑制劑配方）或處理過的純水 / 去離子水，依 IT 廠要求。混用不同品牌或自行稀釋會破壞抑制劑配方。</li>
<li><b>PG25 對設計的影響</b>：體積熱容較水低約 4%、黏度約為水的 2 倍（40 °C 附近）<span class="tag est">⚠ 推測</span>，流量、壓降、泵浦功率與熱交換器面積都要以實際物性計算。</li>
<li><b>接液材料表</b>：列出 CDU 與 TCS 所有接液材料（金屬、橡膠、密封、塑膠），對照 IT 廠與冷卻液廠的相容清單；避免鋁與銅混用、避免含鋅黃銅在去離子水中脫鋅、橡膠選用與冷卻液相容者。</li>
<li><b>清潔度目標</b>：TCS 交機時的清潔度標準（顆粒等級，例如以 ISO 4406 顆粒碼表示）、取樣點與方法依業主規範。</li>
</ul>
</details>
</section>

<section><h3>控制、洩漏偵測與 BMS 介面</h3>
<p class="gist">定壓差控制配合露點追蹤防結露；洩漏偵測要分級定義動作，避免一個感測器誤報就停掉整個迴路。</p>
<details class="more"><summary>展開：溫控、泵控、補液、洩漏偵測與 BMS 點位規劃</summary>
<ul>
<li><b>溫度控制</b>：FWS 控制閥維持 TCS 供液溫度；可選固定設定值或露點追蹤（設定值 = 量測露點 + 偏移量，取兩者較高）。控制閥要能在低負載穩定控制（可調比、閥權度）。</li>
<li><b>泵浦控制</b>：定壓差（多櫃共用 manifold 常用）或定流量；壓差感測點位置、設定值可否遠端寫入、壓差 / 流量上下限保護都要寫入規格。</li>
<li><b>補液與液位</b>：靜壓 / 液位低自動補液，補液泵運轉時間過長或次數過多要警報（代表洩漏）。</li>
<li><b>洩漏偵測</b>：CDU 底盤 / 集水盤內偵測器、TCS 管線與 manifold 下方感應線；警報後動作（只警報、隔離該支路、停泵）要在控制說明裡寫清楚，不能讓單一誤報停掉整個迴路。</li>
<li><b>BMS / DCIM 點位</b>：供回液溫度、流量、壓差、靜壓、液位、閥開度、泵浦轉速 / 狀態、過濾器壓差、熱量、露點、所有警報；通訊協定（Modbus / BACnet / SNMP 等）與點表在送審階段定案。</li>
<li><b>群組控制</b>：多台 CDU 的通訊介質與失聯時的預設行為（各自維持最後設定或改用本地設定）。</li>
</ul>
</details>
</section>

<section><h3>電源與斷電行為</h3>
<p class="gist">液冷晶片熱容量很小，CDU 泵浦和控制要接 UPS；FWS 側靠蓄冷水槽撐過冷源重新啟動的時間。</p>
<details class="more"><summary>展開：雙電源 UPS、閥失效位置與蓄冷水槽配合</summary>
<p>液冷晶片的熱容量很小，TCS 斷流後晶片溫度在很短時間內上升，所以 CDU 泵浦與控制器通常要和 IT 一樣有不斷電保護。FWS 側則靠蓄冷 / 緩衝水槽（見 <a href="#tank">蓄冷水槽</a>）撐過冷源重啟。</p>
<ul>
<li>雙電源 + ATS 或雙電源供應器、泵浦與控制器的 UPS 供電範圍、ATS 切換期間泵浦是否停轉、復電後自動重啟。</li>
<li>斷電時 FWS 控制閥的失效位置（保持 / 全開 / 全關）要與系統策略一致。</li>
<li>電氣容量、保護協調、UPS 容量與接地<b>請電氣專業另行審查</b>。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">最常見的設計錯誤：套用純水公式、忽略 Approach 和髒濾網壓差、泵浦沒有接 UPS。</p>
<div class="trap">
  <div><b>錯誤</b>TCS 側直接套用水的 1.163 係數計算 PG25 流量，且僅看 CDU 額定 kW 不看 Approach。</div>
  <div><b>後果</b>流量與壓降少估約 4% 以上，且夏季 FWS 水溫偏高時守不住 TCS 供液溫度。</div>
  <div><b>正確</b>以 PG25 運轉溫度下的實際 ρ、cp、黏度及案場 Approach 重新選型。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>CDU 泵浦未納入不斷電系統（UPS），且以乾淨濾網壓降選型。</div>
  <div><b>後果</b>電源切換瞬間 TCS 斷流使晶片過熱關機，濾芯稍髒後流量即不足。</div>
  <div><b>正確</b>泵浦與控制器皆納入 UPS 並測試切換，且以過濾器髒污壓差檢核泵浦揚程。</div>
</div>
<details class="more"><summary>展開：六大常見設計錯誤與正確做法對照表</summary>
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
</details>
</section>

<div class="recall"><p>為什麼 CDU 選型不能只看型錄首頁的 MW 額定能力，必須同時確認 Approach？</p><div>同一台 CDU 的 Approach 從 4 K 放寬到 8 K 時能力可能接近加倍；必須統一在案場指定的 Approach、TCS 流量、冷卻液與 FWS 流量下比對實際能力。</div></div>
<div class="recall"><p>多台機櫃共用 TCS manifold 時，CDU 泵浦應採定壓差還是定流量控制？為什麼？</p><div>應採定壓差控制（或設壓差上限）；若採定流量，部分機櫃關閉隔離閥後，其餘運轉機櫃的壓差與流量會異常飆高。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>先定 IT 側 TCS 供液溫與流量，減去 CDU Approach 才能決定 FWS 最高供水溫度。</li>
<li>PG25 不可用純水 1.163 公式，須依設計溫度下實際 ρ、cp 與黏度計算流量與壓降。</li>
<li>泵浦揚程須扣除 CDU 內部損失並以過濾器髒污壓差檢核，安全裕度只加一層。</li>
<li>TCS 接液材料須全面清查相容性（禁銅鋁混用），供液溫下限須受露點追蹤保護。</li>
<li>CDU 泵浦與控制器須納入 UPS 不斷電保護，FWS 側則搭配蓄冷水槽維持冷源重啟。</li>
</ol>
</section>
<p class="src">出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》與液冷指引（W 等級）。</p>
<p class="src">ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。</p>
<p class="src">ASHRAE Handbook—Fundamentals（二元醇水溶液物性、管路壓降）；ISO 4406（液體顆粒清潔度碼）。</p>
<p class="src">PG25 物性為依物性表量級之推測值，以冷卻液廠商資料為準；過濾精度、壓差、流量需求依 IT 廠與業主規範。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>選型要帶物性和曲線</b>要用指定冷卻液（例如 PG25）和多個 Approach 點的曲線，不接受純水的單點數據。</div>
  <div><b>分清內部和外部壓差</b>泵浦曲線要扣掉 CDU 內部損失，並標出過濾器變髒時還剩多少外部可用壓差。</div>
  <div><b>材料相容和電氣介面</b>要附完整的接液材料表和相容聲明；雙電源和 UPS 的部分請電氣專業另外審。</div>
</div>

<div class="nums">
  
  <div class="num"><b>100% 接液清單</b><span>相容性審查範圍</span><small>含板片、焊料、O-ring、軟管與感測器（依規範）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">缺冷卻液物性的選型報告、內外壓差曲線，或接液材料相容聲明，就直接退件補齊。</p>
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
<details class="more"><summary>展開：送審文件審查重點與邊界劃分明細</summary>
<dl class="spec">
<dt>型錄與尺寸重量核對</dt><dd>確認送審型號與設計圖說一致，並核對乾重與運轉重（含滿液重）是否符合機房高架地板或樓板結構載重上限；接管尺寸與法蘭規格須與一次側 FWS 及二次側 TCS 界面圖吻合。</dd>
<dt>熱交換器與泵浦曲線審查</dt><dd>板式熱交換器選型須註明板片材質（如 316L）、釺焊或墊片材質（銅焊料須確認與冷卻液相容）、設計壓力與表面積餘裕；泵浦曲線須清楚標示「扣除板熱、過濾器（髒污狀態）與內部管閥」後剩餘之可用外部壓差（Available External Head）。</dd>
<dt>過濾器與線上維護性</dt><dd>確認過濾精度符合冷板微流道要求，並檢查是否具備雙聯可切換濾筒（Duplex Strainer/Filter）設計，讓單側更換濾芯時不中斷 TCS 循環供液。</dd>
<dt>電氣與結構介面</dt><dd>電源型式、雙電源 ATS 切換時間、滿載電流（FLA）與 UPS 容量需求核對資料齊全後，標註「電氣部分請相關專業另行審查」；耐震計算書與錨定方式會同結構專業確認。</dd>
<dt>FAT 計畫與儀器校正</dt><dd>出廠測試程序書須列明測試冷卻液種類、測試工況點、量測儀器（流量計、PT100、壓差計）校正效期，以及連續趨勢紀錄之取樣頻率要求。</dd>
</dl>
</details>
</section>

<section><h3>選型報告與性能逐項核對</h3>
<p class="gist">先統一比較基準，再依序核對冷卻液、夏季 FWS 水溫、髒濾網時的外部揚程，以及系統耐壓。</p>
${HV.fig.flow([
  {t:'核液冷熱量', sub:'僅計入 TCS 捕捉熱'},
  {t:'核流體物性', sub:'PG25 濃度與溫度'},
  {t:'核最差 FWS', sub:'夏季上限非平均值'},
  {t:'核外部揚程', sub:'N 台 + 髒污壓差'},
  {t:'核最低耐壓', sub:'含冷板與快接頭'}
],{label:'CDU 選型報告五步核對流程'})}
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
<details class="more"><summary>展開：選型比較基準原則與多項目校核細節</summary>
<div class="call std"><b>比較基準要一致</b>多家比較時，統一要求以相同的冷卻液、approach、TCS 流量、FWS 流量與積垢條件出選型報告。條件不同的能力數字不可直接比較。</div>
<dl class="spec">
<dt>熱量捕捉比例校核</dt><dd>若機櫃總功率為 100 kW、液冷捕捉率 80%，則進入 TCS 僅 80 kW（其餘 20 kW 歸空氣側）；須確認選型熱量未誤用機櫃總功率重複計算。</dd>
<dt>低負載流與閥可調比</dt><dd>IT 機櫃常要求低負載時仍維持最低循環流量，導致 FWS 側溫差極小、控制閥開度偏低；須確認控制閥具備足夠可調比（Rangeability）避免小開度震盪。</dd>
<dt>耐壓與安全閥協調</dt><dd>TCS 迴路耐壓最低元件通常在機櫃端（快接頭、軟管或冷板），CDU 設計壓力與安全閥起跳壓力必須低於該最低耐壓上限，保護末端 IT 設備。</dd>
</dl>
</details>
</section>

<section><h3>材料相容性與清潔度</h3>
<p class="gist">逐項比對接液材料，避免電化腐蝕和溶出物，並確認出廠沖洗、封口和預充液的配方。</p>
<ul class="chk">
<li>接液材料表完整：熱交換器板片與焊料、泵浦殼體與葉輪、軸封、閥件、感測器接液部、軟管、密封墊</li>
<li>未見鋁材與銅材在同一 TCS 迴路中混用（或已有 IT / 冷卻液廠書面同意）</li>
<li>橡膠與密封材質與冷卻液相容（冷卻液廠或 IT 廠清單）</li>
<li>出廠清潔與封口方式：出廠沖洗、乾燥或充氮保壓、管口封蓋</li>
<li>出廠時內部是否已充冷卻液；若有，品牌與配方須與現場一致</li>
</ul>
<details class="more"><summary>展開：材料禁忌與出廠清潔封口審查重點</summary>
<dl class="spec">
<dt>常見金屬材料禁忌</dt><dd>同一 TCS 迴路若同時存在鋁質冷板與銅質熱交換器（或銅焊料、含鋅黃銅閥件），易發生電化腐蝕與銅離子沉積堵塞；一般建議以不鏽鋼 316L 搭配相容材料，或取得 IT 與冷卻液廠書面認可。</dd>
<dt>彈性體與密封件</dt><dd>乙二醇水溶液對部分橡膠材質有溶脹或硬化風險，須確認 O-ring、機械軸封與軟管內層（如 EPDM / PTFE 等）列於冷卻液廠商相容清單內。</dd>
<dt>出廠預充與封口</dt><dd>若 CDU 出廠預充冷卻液進行試壓，須確保工廠使用之測試液與現場正式配方完全一致或徹底排乾吹氮，避免異種抑制劑混合沉澱。</dd>
</dl>
</details>
</section>

<section><h3>控制點表與控制說明</h3>
<p class="gist">審核溫度和壓差的控制模式、感測器冗餘、洩漏分級動作，以及群組通訊中斷時的降級邏輯。</p>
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
<details class="more"><summary>展開：控制說明（SOO）關鍵邏輯審查細節</summary>
<dl class="spec">
<dt>露點追蹤與感測器失效保護</dt><dd>露點追蹤模式下須設定「最低安全下限」，且當機房溫濕度感測器失效或通訊中斷時，應自動切換至安全預設溫度而非停止溫控。</dd>
<dt>洩漏分級與誤報防呆</dt><dd>單點集水盤感測器觸發建議先發警報與複核，避免因單一感測器誤報直接停泵造成整排 AI 伺服器過熱跳機；停泵連鎖須有業主核可的雙重確認或嚴重洩漏條件。</dd>
<dt>群組通訊中斷行為</dt><dd>多台共用主幹管之 CDU 群組通訊中斷時，各台須能維持最後有效設定或切換至本地獨立定壓差/定溫控制，不可全組停機。</dd>
</dl>
</details>
</section>

<section><h3>圖面與界面</h3>
<p class="gist">確認前後抽出空間、防溢堤排水、白區 FWS 保溫，以及 CDU 和 IT、管路承包商之間的界面責任。</p>
<ul class="chk">
<li>平面：CDU 前後維修空間（濾芯、泵浦抽出方向）、搬運路徑、樓板載重</li>
<li>FWS 接管：隔離閥、過濾器、溫度 / 壓力量測、排氣與洩水、可撓接頭位置</li>
<li>TCS 接管：隔離閥、充液 / 排液口、排氣點、與 manifold 的界面點（誰供誰裝）</li>
<li>集水盤 / 防溢堤與洩漏偵測器位置；排水去向</li>
<li>白區內 FWS 管保溫防結露範圍</li>
<li>CDU 與 IT 廠、TCS 管路承包商的界面責任表（範圍、沖洗、充液、清潔度驗收）</li>
</ul>
<details class="more"><summary>展開：機房界面分工與白區防漏圖面檢核</summary>
<dl class="spec">
<dt>維修抽出淨空</dt><dd>確認前方或後方之雙聯過濾器濾芯抽出高度、泵浦拆裝空間與控制盤門開啟角度不被鄰近機櫃或主幹管柱阻擋。</dd>
<dt>界面責任矩陣（RACI）</dt><dd>送審須檢附 CDU 供應商、TCS 管路包商與 IT 機櫃廠間之分界表，載明法蘭/快接頭供貨、沖洗旁通短管設置、冷卻液首次充填與清潔度取樣之負責方。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">針對用純水算、沒分內外壓差、材料表不完整，以業主立場要求補算和補件。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['以純水物性跑 PG25 選型報告','僅附單點能力，無多點 Approach 曲線','泵浦曲線未扣除 CDU 內部壓損','未定義洩漏偵測警報後的系統動作']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求依 PG25 實際物性重新提送選型','要求補齊不同 Approach 與流量曲線','要求標示過濾器髒污下可用外部壓差','電氣雙電源與 UPS 標註「請相關專業另審」']},
  {label:'CDU 常見送審缺漏與業主意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>未要求區分 CDU 內部壓損與可用外部壓差，直接核定泵浦型錄。</div>
  <div><b>後果</b>到場後才發現內部板熱與髒污濾芯吃掉過多揚程，TCS 末端機櫃流量不足。</div>
  <div><b>正確</b>審查時要求標明扣除內部損失及髒污壓差後的「可用外部壓差」曲線。</div>
</div>
<details class="more"><summary>展開：六大常見缺漏與業主口吻審查意見範例表</summary>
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
</details>
</section>

<div class="recall"><p>審查 CDU 泵浦選型曲線時，必須確認已扣除哪些內部阻力並以什麼濾芯狀態為準？</p><div>必須確認曲線已扣除 CDU 內部熱交換器、內部管閥與流量計壓損，且須以「過濾器髒污條件」標示剩餘的可用外部壓差。</div></div>
<div class="recall"><p>為什麼 CDU 選型報告中的設計壓力與安全閥設定值，必須向 TCS 末端設備看齊？</p><div>因為 TCS 迴路中耐壓最低的元件常在機櫃端（如快接頭、軟管、冷板），CDU 設計壓力與安全閥起跳值必須保護這些最低耐壓元件不超壓。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>選型報告須以設計指定冷卻液（如 PG25）與夏季最差 FWS 水溫輸出，不可用純水替代。</li>
<li>須檢附不同 Approach 與流量的性能曲線，不可僅交單點能力值。</li>
<li>泵浦曲線須切分內部壓損，並以過濾器髒污壓差標示可用外部壓差。</li>
<li>接液材料表須涵蓋板片、焊料、O-ring 與軟管，嚴禁未經認可的銅鋁混用。</li>
<li>控制說明須明確定義洩漏分級動作與露點失效保護，電氣資料交相關專業另審。</li>
</ol>
</section>
<p class="src">出處：ASHRAE TC 9.9 液冷相關指引；ASHRAE Handbook—Fundamentals（二元醇水溶液物性）；ISO 4406；業主方送審審查實務。各項限值依 IT 廠需求文件與業主規範。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>管網洗乾淨才接機</b>TCS 管網的清潔度驗收合格之前，不能把 CDU 和機櫃冷板接上去。</div>
  <div><b>不能用自來水稀釋</b>預混冷卻液要用原裝配方充填；自來水會破壞抑制劑，也會讓微生物滋生。</div>
  <div><b>白區 FWS 要保溫</b>白區裡的 FWS 管、閥和法蘭溫度低於露點時，要完整包覆，避免滴水損壞 IT 設備。</div>
</div>

<div class="nums">
  <div class="num"><b>100% 隔離</b><span>管路初期沖洗原則</span><small>CDU 與冷板旁通不參與初期沖洗（依規範）</small></div>
  
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從白區潔淨準備、就位錨定、兩側配管，到旁通沖洗合格後才充液排氣，嚴守兩道停檢點。</p>
${HV.fig.flow([
  {t:'潔淨與查驗', sub:'保壓壓力·封蓋完整'},
  {t:'就位與錨定', sub:'水平·集水盤·洩漏線', hold:true},
  {t:'FWS/TCS配管', sub:'獨立支撐·背面充氬'},
  {t:'試壓與沖洗', sub:'旁通隔離·顆粒合格', hold:true},
  {t:'充液與排氣', sub:'指定配方·逐點排氣'},
  {t:'接線交試車', sub:'通訊接線·原廠開機'}
],{label:'CDU 施工安裝六階段與停留點'})}
<details class="more"><summary>展開：十步驟完整施工順序檢核清單</summary>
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
</details>
</section>

<section><h3>進場、就位與錨定</h3>
<p class="gist">進場先查出廠保壓和管口封蓋；白區粉塵作業結束才能進場；集水盤和偵測器在接管前就位。</p>
<details class="more"><summary>展開：進場保壓查驗、水平度與就位停檢點明細</summary>
<ul>
<li>進場時記錄出廠保壓壓力；壓力歸零或管口封蓋破損，要原廠確認內部清潔度後才能接管。</li>
<li>白區內施工：CDU 進場前白區應已完成粉塵作業；吊運與就位不可拖拉擠壓 TCS 管口。</li>
<li>水平度依原廠 IOM <span class="tag">依型錄</span>；膨脹槽、液位感測器與排氣閥的正確動作都依賴水平。</li>
<li>耐震錨定依核可計算；集水盤 / 防溢堤與洩漏偵測器在接管前就位，不要事後補。</li>
</ul>
<div class="call hold"><b>就位後、接管前</b>確認 CDU 位置、維修空間、管口方向與核可圖一致，並記錄出廠保壓與封口狀態。</div>
</details>
</section>

<section><h3>FWS 配管</h3>
<p class="gist">接管要有獨立支撐，不能壓在設備上；FWS 進口配過濾器和測壓孔；白區的低溫管和閥要完整保溫。</p>
<details class="more"><summary>展開：FWS 一次側配管、過濾與白區防結露保溫要求</summary>
<ul>
<li>CDU 接管處設獨立支撐，不讓 CDU 承受管重；可撓接頭只吸收振動與小量位移。</li>
<li>FWS 進口過濾器（保護板式熱交換器），網目依原廠；前後設壓力量測或測壓孔。</li>
<li>進出口隔離閥、溫度計 / 測溫孔、高點排氣、低點洩水；流量量測裝置依直管段要求。</li>
<li>白區內 FWS 管若低於露點須完整保溫，閥件與法蘭也要包覆；滴水會直接落在 IT 設備區。</li>
</ul>
</details>
</section>

<section><h3>TCS 二次側界面與材料管制</h3>
<p class="gist">嚴格管制核可的接液材料清單；不鏽鋼焊接要背面充氣保護，切管後馬上封口。</p>
<details class="more"><summary>展開：接液材料現場管制、背面充氬與排氣洩水配置</summary>
<ul>
<li>TCS 管材、焊接方式與接液材料只能用核可清單內的；現場不可臨時換成未核可的閥件、密封墊或軟管。</li>
<li>不鏽鋼管焊接以背面充氣保護（back purge）避免內壁氧化 <span class="tag">經驗值</span>；切管、去毛邊後立即封口。</li>
<li>CDU 與 manifold / 主幹管的界面點、法蘭或接頭型式依界面責任表；接頭扭力依原廠。</li>
<li>高點排氣閥、低點排液口、取樣口依圖面位置設置，充液與水質取樣都靠這些點。</li>
</ul>
</details>
</section>

<section><h3>試壓、沖洗與清潔度</h3>
<p class="gist">管網先用旁通隔離沖洗到顆粒清潔度合格，清乾淨濾網後，才可以和 CDU 及冷板接通。</p>
${HV.fig.compare(
  {ok:false, title:'錯誤：CDU 與冷板直接參與沖洗', lines:['施工焊渣與鐵鏽衝入板式熱交換器','冷板微通道堵塞且極難拆洗','水壓試完殘水留管滋生生物膜']},
  {ok:true, title:'正確：旁通隔離沖洗至取樣合格', lines:['以臨時旁通隔離 CDU 與機櫃端','臨時細濾網沖洗並取樣達 ISO 4406','合格簽認並更換濾芯後始接設備']},
  {label:'TCS 沖洗旁通隔離對照'}
)}
<ul class="chk">
<li>試壓壓力依適用管路規範（例如 ASME B31.9 / B31.3 規定之水壓試驗壓力）及原廠允許值，不超過 CDU、manifold、軟管的設計壓力</li>
<li>試壓介質與試後處理：以水試壓後要排乾或直接進入沖洗，避免殘水滋生微生物</li>
<li>沖洗流速、時間與排放依沖洗計畫；以臨時細濾網或濾袋收集雜質</li>
<li>清潔度驗收：濾網目視無雜質、取樣顆粒等級符合業主規範（例如以 ISO 4406 顆粒碼表示）</li>
<li>沖洗後更換或清洗所有濾芯 / 濾網並記錄</li>
</ul>
<details class="more"><summary>展開：接冷板前停留點與試壓沖洗管制細節</summary>
<div class="call hold"><b>接冷板 / 開機櫃閥前</b>TCS 管網清潔度經業主或 CxA 確認合格並留紀錄；未合格不得與 IT 設備連通。</div>
<dl class="spec">
<dt>試壓隔離與排水乾燥</dt><dd>試壓壓力不得超過迴路中耐壓最低之元件；水壓試驗後若無法立即進入沖洗與充液程序，須徹底排空並吹氮乾燥，避免死水滋生細菌與生物膜。</dd>
<dt>臨時濾網與取樣</dt><dd>沖洗期間於回水總管加裝臨時細濾袋或濾網，依壓差與時間定期拆檢拍照，直至濾網目視無雜質且實驗室或現場顆粒計數符合規範為止。</dd>
</dl>
</details>
</section>

<section><h3>充液與排氣</h3>
<p class="gist">從低點慢慢灌指定的預混液、從高點排氣；點動泵浦排乾淨殘氣後取樣，建立濃度基準。</p>
<div class="call memo"><b>排氣未淨三大徵兆</b>「流量壓差擺動、泵浦發出氣蝕噪音、靜壓持續往下掉需頻頻補液」，出現任一項就應立即停止升載並逐點排氣。</div>
<details class="more"><summary>展開：低點充液、點動排氣步驟與基準水樣紀錄</summary>
<ul>
<li>以指定品牌、配方與濃度的冷卻液充填，<b>不可現場自行以自來水稀釋</b>；記錄批號與充填量。</li>
<li>以充液泵從低點慢慢充填，高點排氣閥逐一排氣；泵浦先點動，再分段運轉讓空氣集中後再排。</li>
<li>空氣殘留的徵兆：流量與壓差擺動、泵浦噪音、靜壓持續下降需要補液。</li>
<li>充填完成後取樣量測濃度（折射計）、pH、導電度，作為基準值。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">施工缺失多半是：沒隔離就沖洗、現場自己加水稀釋、排氣不完全、白區保溫遺漏。</p>
<div class="trap">
  <div><b>錯誤</b>現場人員在預混冷卻液不足時，自行取自來水或純水稀釋充填，或混用不同品牌。</div>
  <div><b>後果</b>抑制劑配方遭破壞、濃度不足導致腐蝕與微生物滋生，損害冷板保固。</div>
  <div><b>正確</b>全程使用原廠指定配方與預混液，逐桶記錄批號並量測折射計濃度與 pH。</div>
</div>
<details class="more"><summary>展開：另一張踩雷卡（未沖洗即連通）與六大常見施工缺失一覽表</summary>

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
</details>
<div class="trap">
  <div><b>錯誤</b>未先進行管網旁通沖洗與顆粒驗收，便直接打開 CDU 與機櫃閥門充水循環。</div>
  <div><b>後果</b>施工焊渣與碎屑直接堵死板式熱交換器及伺服器冷板微通道。</div>
  <div><b>正確</b>嚴守接機前停留點，待旁通沖洗清潔度取樣合格並更換濾芯後再連通。</div>
</div>
</section>

<div class="recall"><p>為什麼 CDU 進場檢查時發現出廠保壓歸零或封蓋破損，不能直接進行配管？</p><div>代表內部可能已經受潮或進入環境粉塵雜質，必須由原廠技師檢查確認內部清潔度無虞後，才可接管。</div></div>
<div class="recall"><p>TCS 充液後若觀察到流量與壓差持續擺動、靜壓不斷下降需要補液，最可能的原因是什麼？</p><div>系統高點或泵浦腔體內仍有殘留空氣未排淨，應暫停升載並透過高點排氣與泵浦點動循環徹底排氣。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>進場查驗出廠保壓與管口封蓋，白區粉塵作業完成後方可移入 CDU。</li>
<li>FWS 須獨立支撐與過濾，白區低於露點之管閥法蘭須完整保溫防結露。</li>
<li>TCS 嚴格管制核可接液材料清單，不鏽鋼焊接採背面充氬防止內壁氧化。</li>
<li>管網須採旁通隔離沖洗至顆粒清潔度合格並簽認，始得連通 CDU 與冷板。</li>
<li>嚴禁以自來水稀釋冷卻液，由低點慢充高點排氣後取樣建立濃度與 pH 基準。</li>
</ol>
</section>
<p class="src">出處：原廠安裝操作維護手冊（IOM）通則；ASME B31.9 / B31.3 水壓試驗規定；ISO 4406。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASME B31.9（Building Services Piping）/ B31.3（Process Piping）；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。試壓值、清潔度等級、水平度依原廠與業主規範。</p>
</details>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>FAT 要錄連續趨勢</b>穩定時間、超調量和切換時的跌落，只有秒級的連續紀錄看得出來，不能只抄單點讀值。</div>
  <div><b>兩側都準備好才開機</b>FWS 流量可以供應、TCS 清潔度已簽認、充液排氣完成，才算符合開機前條件。</div>
  <div><b>L4 / L5 要測真實擾動</b>驗證負載階躍、FWS 水溫變化、機櫃閥開關，以及 ATS 切換時不斷流。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 1 s</b><span>FAT 趨勢取樣間隔</span><small>秒級取樣才能捕捉切換跌落與超調量（經驗值，依案場試車規範）</small></div>
  <div class="num"><b>25→75→100%</b><span>負載階躍測試點</span><small>驗證供液溫控超調與恢復時間（經驗值，Cx L4/L5）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從 L1 出廠測試到 L5 全系統整合一級一級驗證，完整定義見工程流程的 Cx L1–L5。</p>
${HV.fig.timeline([
  {t:'L1', d:'FAT 能力與切換'},
  {t:'L2', d:'到場外觀與保壓'},
  {t:'L3', d:'充液排氣單機試'},
  {t:'L4', d:'模式切換與點表'},
  {t:'L5', d:'復電擾動與整合'}
],{label:'CDU 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試（FAT）</b></td><td>水壓與洩漏、能力 / approach、泵浦 PQ、控制模式、泵浦切換、感測器準確度</td><td>原廠測試台，業主 / CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>外觀、保壓、型號、文件、附件</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>充液排氣後原廠 start-up：泵浦、閥、感測器、補液、警報</td><td>原廠技師，承包商、CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>以假負載或實際機櫃測溫度 / 壓差控制、泵浦與 CDU 切換、洩漏偵測、BMS 點位</td><td>承包商 + 控制廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>斷電復電、冷源切換、FWS 擾動、與 IT 負載整合</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>L1–L5 的完整定義見 <a href="#flowcx">工程流程 · Commissioning L1–L5</a>。</p>
</details>
</section>

<section><h3>出廠見證測試（FAT）</h3>
<p class="gist">用實際冷卻液和校正過的儀器，驗證能力、PQ 曲線、低負載控溫、冷啟動和泵浦故障切換。</p>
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
<details class="more"><summary>展開：FAT 趨勢紀錄要求與關鍵項目測試目的</summary>
<div class="call tip"><b>FAT 要錄趨勢，不只記一個讀值</b>穩定時間、超調量、切換期間的流量跌落都只能從連續記錄看出來。要求測試資料以固定取樣間隔（秒級）匯出原始檔，並同時記錄 CDU 內部感測器與外部校正儀器。</div>
<dl class="spec">
<dt>冷啟動與積分飽和測試</dt><dd>模擬機房剛上線或無負載待機時控制閥全關，突加負載時確認 PID 控制器具備抗積分飽和（Anti-windup）功能，能迅速開閥避免供液溫度大幅超調。</dd>
<dt>實液流量計比對</dt><dd>渦輪或超音波流量計在純水與 PG25 下的雷諾數與音速不同，須在 FAT 以實際指定冷卻液搭配校正後科氏力或電磁式參考流量計比對修正係數。</dd>
<dt>泵浦 N+1 與並聯切換</dt><dd>測試「運轉泵跳脫→備泵啟動」期間的流量跌落百分比與恢復時間，確認不會觸發 IT 機櫃流量不足保護或晶片過熱告警。</dd>
</dl>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">兩側管網清洗排氣完成、雙電源就緒、假負載準備好，經 CxA 簽認後，才可以第一次啟動泵浦。</p>
<ul class="chk">
<li>FWS 側管路沖洗完成、過濾器清理、FWS 流量與壓差可供應（廠務泵浦已試車）</li>
<li>TCS 管網清潔度驗收合格，冷卻液充填完成並取樣建立基準值</li>
<li>排氣完成，靜壓穩定在設定範圍，補液桶已備冷卻液</li>
<li>電源送電、相序正確、雙電源 / ATS 已測試（電氣部分請相關專業另行審查）</li>
<li>洩漏偵測器、集水盤已安裝並接線</li>
<li>熱負載來源已準備：假負載（load bank）或可運轉的 IT 機櫃，容量與連接方式經核可</li>
<li>BMS 通訊線路已接通</li>
</ul>
<details class="more"><summary>展開：首次啟動泵浦停留點與試車前確認細節</summary>
<div class="call hold"><b>首次啟動泵浦前</b>原廠技師完成 pre-start 檢查並簽認；確認 TCS 隔離閥狀態、機櫃端閥門開關狀態與液位，CxA 同意後才啟動。</div>
<dl class="spec">
<dt>靜壓與補液準備</dt><dd>啟動前須確認 TCS 系統最高點排氣完成且靜壓穩定，避免泵浦一啟動即吸入氣泡發生氣蝕或機械軸封乾磨損壞。</dd>
<dt>水力熱負載來源</dt><dd>使用液冷假負載（Liquid Load Bank）時，須事先確認其流阻曲線、快接頭型式與保護連鎖，避免流阻過高導致泵浦無法達設計流量。</dd>
</dl>
</details>
</section>

<section><h3>單機試車步驟</h3>
<p class="gist">照順序做：確認設定、泵浦點動排氣、流量和溫控測試、保護觸發、泵浦切換，並記錄讀值。</p>
${HV.fig.flow([
  {t:'設定確認', sub:'參數與核可值比對'},
  {t:'泵浦啟動', sub:'轉向電流·持續排氣'},
  {t:'壓差溫控', sub:'多點設定穩定時間'},
  {t:'保護警報', sub:'低液位·高溫·漏液'},
  {t:'泵浦切換', sub:'模擬故障測接手時間'}
],{label:'CDU 單機試車五步驟流程'})}
<details class="more"><summary>展開：六步驟單機試車程序與五大類紀錄項目表</summary>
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
</details>
</section>

<section><h3>系統功能測試（L4 / L5）</h3>
<p class="gist">全面驗證 BMS 點對點、負載階躍、FWS 擾動、ATS 斷電切換、露點追蹤和補液警報。</p>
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
<details class="more"><summary>展開：L4/L5 實測方法與負載階躍驗收注意</summary>
<dl class="spec">
<dt>ATS 與不斷電切換驗證</dt><dd>實測主電源切斷由備用電源或 UPS 承接時，變頻器是否出現低電壓跳脫（UV Trip），以及泵浦轉速與流量跌落是否符合 IT 不中斷要求。</dd>
<dt>FWS 溫度擾動抑制</dt><dd>冷源端由自然冷卻切換至冰水機時，FWS 進水溫度可能快速波動；確認 CDU 控制閥能即時調節維持 TCS 供液穩定。</dd>
<dt>露點追蹤實測</dt><dd>不可僅檢視畫面數值，須實際對露點感測器加濕或注入測試訊號，確認 TCS 供液設定值確實隨露點等比例上調且控制閥隨之關小。</dd>
</dl>
</details>
</section>

<section><h3>驗收標準</h3>
<p class="gist">確認 FAT 的能力趨勢、穩態控溫和切換波動都達標，並完成冷卻液基準分析和文件點交。</p>
<div class="trap">
  <div><b>錯誤</b>FAT 測試只看最終穩態單點讀值，未要求匯出秒級連續趨勢原始檔。</div>
  <div><b>後果</b>無法判定泵浦故障切換瞬間的流量跌落與負載階躍時的溫度超調是否合格。</div>
  <div><b>正確</b>在 FAT 程序書明訂秒級取樣紀錄，並同步比對 CDU 內建感測器與外部校正儀器。</div>
</div>
<details class="more"><summary>展開：六大驗收基準與移交文件明細</summary>
<dl class="spec">
<dt>能力 / approach</dt><dd>FAT 依核可程序書；現場以熱量平衡確認趨勢，受負載與儀器精度限制</dd>
<dt>溫度控制</dt><dd>穩態 TCS 供液溫度波動在規格範圍內（依業主規範）</dd>
<dt>流量 / 壓差</dt><dd>穩態波動在規格範圍內，設定變更後的穩定時間符合規格</dd>
<dt>切換</dt><dd>泵浦 / CDU 故障切換時間與期間流量跌落符合規格，且不造成 IT 告警</dd>
<dt>清潔度與冷卻液</dt><dd>交機前取樣：濃度、pH、導電度、顆粒等級符合業主規範並作為維運基準</dd>
<dt>文件</dt><dd>FAT 報告、start-up 報告、試車與 L4 / L5 紀錄、設定值清單、點表測試表、冷卻液批號與基準分析、教育訓練紀錄</dd>
</dl>
</details>
</section>

<div class="recall"><p>為什麼 FAT 測試時，流量計必須以校正過的外部參考流量計在「實際冷卻液」下比對？</p><div>因為 PG25 與純水的黏度、密度及聲學特性不同，在純水下校正的流量計使用於 PG25 可能產生系統性讀值偏差，須在實液下確認準確度。</div></div>
<div class="recall"><p>單機試車完成並通過 L4/L5 後，冷卻液取樣建立的「基準值」包含哪幾個核心指標？</p><div>包含濃度（折射計）、pH、導電度、外觀及顆粒等級，作為日後維運定期分析比對趨勢的 Day-1 基準。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>L1 FAT 須匯出秒級連續趨勢，驗證能力、低載控溫、冷啟動及泵浦切換跌落。</li>
<li>Pre-start 須待 FWS 流量可用與 TCS 清潔度簽認、充液排氣完成始可開機。</li>
<li>單機試車依序確認設定、泵浦轉向排氣、壓差溫控、保護警報與故障切換。</li>
<li>L4/L5 實測負載階躍、FWS 水溫擾動、露點追蹤及 ATS 電源切換不斷流。</li>
<li>驗收須收回冷卻液基準水樣分析（濃度、pH、導電度、顆粒）與完整試車文件。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）；ASHRAE TC 9.9 液冷相關指引。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASHRAE Guideline 1.1（HVAC&amp;R Technical Requirements for the Commissioning Process）；原廠 FAT 與 start-up 程序。各項允許波動與切換時間依業主規範。</p>
</details>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>跟基準比較找異常</b>每天追蹤 Approach、過濾器壓差和補液次數的趨勢，比看單點讀值更早預警。</div>
  <div><b>補液只用預混液</b>補液一定用同品牌、同配方的預混冷卻液，不能直接補自來水或純水。</div>
  <div><b>漏液警報不能旁路</b>先到現場確認是真的漏還是誤報；因為誤報太多就旁路偵測器，是最危險的做法。</div>
</div>

<div class="nums">
  <div class="num"><b>每月</b><span>現場冷卻液檢測</span><small>量測濃度、pH、導電度與外觀（經驗值）</small></div>
  <div class="num"><b>每季–半年</b><span>實驗室全分析</span><small>抑制劑、金屬離子與微生物（經驗值）</small></div>
</div>

<section><h3>日常監視：看趨勢</h3>
<p class="gist">看 Approach、過濾器壓差、補液次數和露點餘裕的長期趨勢，提早發現結垢和微漏。</p>
${HV.fig.compare(
  {ok:null, title:'Approach 持續上升', lines:['定義：TCS 供液 − FWS 進水（同負載流量）','原因：熱交換器積垢或 FWS 流量不足','對策：查 FWS 閥開度與流量，排程清洗板熱']},
  {ok:null, title:'過濾器壓差或補液上升', lines:['過濾器壓差快升：系統新增腐蝕或施工殘留','補液頻率增加：閉式迴路存在慢漏點','對策：檢查濾芯攔截物，逐段排查快接頭軸封']},
  {label:'CDU 兩大關鍵運轉趨勢診斷'}
)}
<div class="call memo"><b>維運趨勢口訣</b>「Approach 高看換熱與一次水、壓差高看濾芯與新機櫃、補液多就是有慢漏、轉速升代表下游堵。」</div>
<details class="more"><summary>展開：六大日常監視指標定義與異常判讀明細</summary>
<dl class="spec">
<dt>Approach</dt><dd>TCS 供液溫度 − FWS 進水溫度（同負載、同流量下比較）。上升代表熱交換器積垢或 FWS 流量不足</dd>
<dt>過濾器壓差</dt><dd>同流量下比較；上升速度變快代表系統有新的雜質來源（腐蝕、施工殘留）</dd>
<dt>補液量 / 補液次數</dt><dd>閉式迴路正常幾乎不需補液；補液頻率增加 = 微漏，要找出位置</dd>
<dt>泵浦轉速與功率</dt><dd>定壓差下同負載轉速上升 → 系統阻力增加（濾網、冷板堵塞）</dd>
<dt>FWS 控制閥開度</dt><dd>同負載下長期偏大 → FWS 溫度偏高或熱交換器能力下降</dd>
<dt>露點餘裕</dt><dd>TCS 供液溫度 − 機房露點；梅雨季、外氣引入異常時特別注意</dd>
</dl>
</details>
</section>

<section><h3>冷卻液品質監測</h3>
<p class="gist">定期量測濃度、pH、導電度、抑制劑、金屬離子和微生物，並和交機時的基準值比較。</p>
<details class="more"><summary>展開：冷卻液七項品質監測方法與異常代表意義表</summary>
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
</details>
</section>

<section><h3>定期保養</h3>
<p class="gist">依日、月、季、年和依狀態五種週期，做巡檢、檢查濾芯、比對感測器和演練群組切換。</p>
${HV.fig.timeline([
  {t:'每日', d:'警報補液與滲漏'},
  {t:'每月', d:'現場水質與壓差'},
  {t:'每季', d:'振動行程與感測'},
  {t:'每年', d:'全分析與切換演練'},
  {t:'依狀態', d:'洗板熱與換冷卻液'}
],{label:'CDU 定期保養五級週期'})}
<details class="more"><summary>展開：定期保養五級週期項目明細表</summary>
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
</details>
</section>

<section><h3>補液與濾芯更換</h3>
<p class="gist">補液要用同配方預混液並登錄批號；雙聯濾芯切換前，要確認備用側已經充液排氣。</p>
<details class="more"><summary>展開：補液紀錄、雙聯過濾器切換與拆檢防漏作業要點</summary>
<ul>
<li><b>補液只用同品牌、同配方的預混冷卻液</b>；不可用自來水或純水直接補，會稀釋濃度與抑制劑。</li>
<li>每次補液記錄日期、量、批號；補液量累計是洩漏判斷依據。</li>
<li>雙聯過濾器切換時先確認備用側已充液排氣，再緩慢切換；換下的濾芯檢視雜質種類（金屬屑、橡膠碎片、生物膜）並拍照記錄。</li>
<li>維修需打開 TCS 時，要有防漏液措施（吸液棉、集液盤），並在復原後排氣、補液、取樣。</li>
</ul>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">依溫升、震盪、氣蝕、頻繁補液、pH 下降等九種現象找原因；洩漏警報不能直接復歸或旁路。</p>
<div class="trap">
  <div><b>錯誤</b>洩漏偵測器頻繁誤報時，維運人員直接復歸或將偵測器旁路屏蔽。</div>
  <div><b>後果</b>真正發生慢漏或接頭滲漏時系統失去預警，造成白區機櫃進水損毀。</div>
  <div><b>正確</b>先到現場確認真漏或誤報，清理修復異常點，並確實執行漏液隔離程序。</div>
</div>
<details class="more"><summary>展開：九大常見故障現象、可能原因與優先檢查表</summary>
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
</details>
</section>

<section><h3>長期停機與機櫃異動</h3>
<p class="gist">停機時最好維持低速循環，避免死水滋生細菌；新機櫃接入前要先沖洗乾淨；換季前檢查露點追蹤設定。</p>
<details class="more"><summary>展開：停機低速循環、機櫃增減與換季調整規範</summary>
<ul>
<li>TCS 停機時仍建議維持低速循環（依原廠），避免死水滋生微生物與沉積。</li>
<li>新增機櫃接入前，新段管路與快接頭要先沖洗與清潔度確認，再開閥並排氣、補液。</li>
<li>移除機櫃後關閉支路閥並封口；定流量模式下要重新檢討其他機櫃壓差。</li>
<li>換季前檢查露點追蹤設定與 FWS 溫度（自然冷卻切換點）。</li>
</ul>
</details>
</section>

<div class="recall"><p>雙聯過濾器切換濾芯時，為什麼必須先確認備用側已「充液排氣」才可緩慢切換？</p><div>若備用側濾筒內充滿空氣就直接切換，大量氣泡會瞬間被吸入泵浦與 TCS 管網，造成流量壓差劇烈擺動甚至冷板局部氣鎖乾燒。</div></div>
<div class="recall"><p>冷卻液分析報告發現 pH 明顯下降且導電度上升，通常代表系統正在發生什麼變化？</p><div>代表乙二醇可能已氧化產生有機酸，抑制劑耗損並伴隨金屬離子溶出腐蝕，須進一步檢驗金屬離子與最近補液批號。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每日追蹤 Approach、過濾器壓差、補液次數與泵浦轉速趨勢，提前預警異常。</li>
<li>現場每月檢測冷卻液濃度、pH 與導電度，每季至半年送實驗室全分析。</li>
<li>補液僅可使用同品牌同配方預混冷卻液，切換雙聯濾芯前須先充液排氣。</li>
<li>洩漏偵測警報須至現場確認並記錄漏液量，嚴禁因誤報直接復歸或旁路。</li>
<li>新增機櫃接入前須完成新管段沖洗與清潔度確認，停機期維持低速循環防滋菌。</li>
</ol>
</section>
<p class="src">出處：原廠保養手冊通則；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASHRAE/ACCA Standard 180（Standard Practice for Inspection and Maintenance of Commercial Building HVAC Systems）。週期為經驗值，冷卻液分析項目與限值依冷卻液廠與業主規範。</p>
</details>`
});
