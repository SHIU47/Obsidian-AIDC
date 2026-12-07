/* FFU 與 HEPA / ULPA：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('ffu',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：依 ISO 潔淨度決定覆蓋率與風速</h3>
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
</section>

<section><h3>風量、台數、靜壓與功耗計算</h3>
<p>選型時不能只看濾網初壓損，必須把<b>回風路徑壓損（高架地板、回風豎井、DCC 乾盤管、AMC 化學濾網）</b>與<b>濾網積塵終壓損</b>計入總靜壓餘裕，否則濾網壽命後期風量會掉出規格。</p>
<dl class="spec">
<dt>單台風量</dt><dd><code>Q_unit [CMH] = A_eff [m²] × v_face [m/s] × 3600</code>（1200×1200 模組扣除框架後有效濾材投影面積約 1.25–1.32 m² <span class="tag">依型錄</span>）</dd>
<dt>設計總靜壓</dt><dd>濾網壓損（初壓損約 80–130 Pa，終壓損常抓 2 倍初壓損）＋ 回風夾道及 DCC 系統壓損（常見 30–80 Pa）<span class="tag">經驗值</span></dd>
<dt>輸入電功率</dt><dd><code>P_unit [W] = (Q_unit / 3600) × ΔP_total [Pa] / η_total</code>（EC 機組總效率 η 常見 50–65% <span class="tag">依型錄</span>）</dd>
<dt>熱負荷連動</dt><dd>FFU 總輸入電功率幾乎 100% 轉化為空氣顯熱，必須計入 <a href="#dcc">DCC 乾盤管</a>的顯熱負荷計算（避免重複疊加安全裕度）。</dd>
</dl>
<p><b>算例</b>：1,000 m² ISO 5 潔淨室，覆蓋率 80%，採 1200×1200 mm 模組（1.44 m²），需 <code>⌈1000 × 0.8 / 1.44⌉ = 556 台</code>。若單台有效面積 1.30 m²、面風速 0.45 m/s，單台風量 <code>2,106 CMH</code>（0.585 m³/s）；設計壓損 160 Pa、總效率 58%，單台約 <code>161 W</code>，總功耗約 <code>89.7 kW</code>。</p>
</section>

<section><h3>HEPA / ULPA 濾網與濾材選型</h3>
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
</section>

<section><h3>風機馬達（EC vs AC）與群控架構</h3>
<ul>
<li><b>EC 馬達優先</b>：大型無塵室 FFU 24 小時全年運轉，EC 馬達在 60–80% 部分負載轉速下效率明顯優於 AC 馬達，且發熱較少，同時減少 DCC 冷卻負荷。</li>
<li><b>群控與通訊</b>：常用 Modbus RTU/TCP、LonWorks 或專屬閘道器連接至 FMCS/BMS，可分區設定轉速、恆風量／恆轉速模式、監測故障警報與運轉時數。</li>
<li><b>噪音控制</b>：單台 FFU 距出風面 1 m 聲壓級常要求 ≤ 50–55 dBA（含群組疊加後室內背景噪音需低於製程與人員規範）<span class="tag">依案場</span>。</li>
<li><b>備援與餘裕</b>：設計工作點應落在風機最高轉速的 70–80% 以下，保留濾網積塵升壓與鄰機故障補風之餘裕。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>只按「新濾網初壓損」選風機</td><td>積塵半年後靜壓不足，風速掉出 ISO 驗證範圍</td><td>以終壓損（常見 2× 初壓損）＋系統壓損檢核最大風量點</td></tr>
<tr><td>FFU 電功率未計入 DCC 顯熱負荷</td><td>無塵室回風溫度偏高、DCC 能力不足</td><td>將所有運轉中 FFU 實耗電功率 100% 計入區域顯熱負荷</td></tr>
<tr><td>回風夾道高度不足或障礙物多</td><td>Plenum 靜壓不均，造成局部 FFU 風速嚴重偏低</td><td>檢核回風道風速（常見 ≤ 3–5 m/s <span class="tag">經驗值</span>）與橫樑淨空</td></tr>
<tr><td>忽略照明、撒水頭與盲板配置</td><td>T-Bar 模數衝突，實際可裝 FFU 覆蓋率不足</td><td>與建築、消防、照明同步整合 RCP（天花板反射平面圖）</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-1（潔淨度分級）、ISO 14644-4（設計建造與啟動）；EN 1822 / ISO 29463（HEPA/ULPA 分級）；IEST-RP-CC001（HEPA and ULPA Filters）。覆蓋率、ACH 與系統壓損為常見設計經驗值，實際依案場製程需求與型錄。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>FFU 與高效濾網常分開或整組送審，缺任一核心性能或驗證文件均應退回補件。</p>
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
</section>

<section><h3>選型與性能文件逐項核對</h3>
<ul class="chk">
<li>設計風速下的濾網有效出風面積與額定風量吻合，不可用模組外框面積虛增風量</li>
<li>風機在「終期設計靜壓（含濾網積塵＋回風道＋DCC 壓損）」下仍可輸出額定風量，且轉速保留餘裕</li>
<li>輸入功率（W）與總效率符合契約能效上限（W/CMH 或 W/台）</li>
<li>單台噪音值量測條件明確（背景噪音修正、測試距離、是否含濾網），符合 RCP 群組疊加後之室內噪音限值</li>
<li>濾網材質、框架材質（陽極處理鋁擠型、鍍鋅鋼或烤漆）與密封條（PU/Neoprene/Gel）符合無塵室化學與防蝕要求</li>
<li>若為半導體微影或前段製程，確認濾材／密封膠／結構膠的化學釋氣（AMC outgassing）符合規格</li>
</ul>
<div class="call std"><b>分級標準對照</b>送審時應確認濾網測試報告註明採用 <b>EN 1822 / ISO 29463</b>（MPPS 掃描）或 <b>IEST-RP-CC001</b>，並核對局部穿透率（local penetration）與整體效率（overall efficiency）兩項數值均達標。</div>
</section>

<section><h3>天花板界面與圖面審查</h3>
<ul class="chk">
<li>天花板反射平面圖（RCP）中 FFU、盲板、LED 淚滴燈、消防撒水頭、煙霧偵測器（請消防/弱電另行審查）無位置衝突</li>
<li>T-Bar 規格與荷載計算已計入 FFU、濾網、維修人員踩踏（如為步入式天花板）或獨立吊桿承重</li>
<li>回風夾道（Plenum）內之管線、風管與橋架未遮擋 FFU 進風口（進風口上方需保留淨空高度，依原廠 IOM）</li>
<li>Gel Seal 濾網之 T-Bar 刀口高度、轉角接縫氣密膠與壓緊機構與濾網型式一致</li>
</ul>
</section>

<section><h3>常見缺漏與業主審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>風機 Q–P 曲線未含終期壓損點</td><td>請補充濾網達建議更換終壓損（如 2 倍初壓損）加計系統壓損後之操作點，並確認風機轉速與功耗餘裕。</td></tr>
<tr><td>濾網未標示有效過濾面積</td><td>型錄僅列模組外框尺寸 1200×1200 mm，請明確標示濾材有效出風面積及對應面風速下之額定風量與壓損。</td></tr>
<tr><td>群控架構未寫斷線預設行為</td><td>請補充 FFU 群控通訊中斷時之風機預設動作（維持最後轉速或跳回安全轉速），並確認通訊點表完整。</td></tr>
<tr><td>電氣諧波或控制電源缺</td><td>未見 EC 馬達整廠諧波電流（THDi）評估資料，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：EN 1822 / ISO 29463；IEST-RP-CC001；IEST-RP-CC036（FFU 測試與選用參考）；業主方無塵室送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>回風夾道清理與高空管線完工</b>Plenum 內風管、冰水管、電氣橋架、保溫與消防管線全數完工並清潔吸塵</li>
<li><b>T-Bar 龍骨安裝與調平</b>依 RCP 放樣安裝吊桿與 T-Bar，檢核水平度與對角線尺寸，並完成防震斜撐</li>
<li><b>FFU 機箱就位</b>將不含濾網的 FFU 風機箱吊掛或置入 T-Bar（或獨立吊掛），接妥電源線與群控通訊線</li>
<li><b>全區深度清潔（Clean-build）</b>建築粉塵作業完全停止，清洗/吸塵回風夾道與室內部，建立正壓吹掃</li>
<li><b>濾網進場拆封與安裝</b>現場拆封並目視檢查濾材無破損後裝入 T-Bar，確認密封壓緊或嵌入 Gel Seal</li>
<li><b>交由 TAB 與無塵室驗證</b>進行風速調整與 PAO/DEHS 洩漏掃描（見「測試試車」分頁）</li>
</ol>
</section>

<section><h3>進場檢查與倉儲管理</h3>
<ul>
<li>HEPA / ULPA 濾網屬於極脆弱精密耗材，進場須直立堆放於乾燥室內倉庫，不可重壓、不可受潮，堆疊層數依外箱標示（常見不超過 2–3 層 <span class="tag">依型錄</span>）。</li>
<li>每片濾網外箱與框架上須有唯一序號及出廠掃描測試報告（或條碼），到場核對清單與等級（H14/U15）。</li>
<li>拆封搬運時嚴禁手指碰觸濾材紙面或拉扯隔板，只能握持鋁框邊緣。</li>
</ul>
</section>

<section><h3>T-Bar、機箱與電控安裝要點</h3>
<ul>
<li><b>氣密性</b>：T-Bar 接縫與盲板四周須貼附閉孔發泡密封條（或打低釋氣矽利康），避免回風夾道未過濾空氣旁通進入潔淨室。</li>
<li><b>獨立吊掛與耐震</b>：重型 FFU 或跨距大之 T-Bar 需設獨立安全吊線（Safety wire）及耐震斜撐，不可僅靠單薄鋁框承受。</li>
<li><b>預留檢修空間</b>：FFU 上方馬達檢修蓋開啟高度內不可有管線阻擋，確保日後可在不停室情況下由上方更換風機或控制板。</li>
<li><b>電氣與通訊</b>：電源與通訊線須穿管或整齊綁紮於橋架，不可垂落壓在風機進風護網上（電氣部分請相關專業另行審查）。</li>
</ul>
<div class="call hold"><b>濾網安裝前 Hold Point</b>嚴禁在室內仍有切割、打磨、批土、油漆或保溫施作時拆封安裝 HEPA/ULPA 濾網！必須確認回風夾道與工作區已完成粗清與細清，且 MAU 已可送風維持微正壓，經監造/業主簽認後方可裝網。</div>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>提早安裝濾網且未保護</td><td>施工粉塵瞬間堵塞濾網，未啟用即達終壓損</td></tr>
<tr><td>盲板未貼氣密條或尺寸偏小</td><td>夾道未過濾空氣旁通漏入，造成無塵室微粒超標</td></tr>
<tr><td>Gel Seal 濾網重複拆裝或刀口不平</td><td>凝膠溝槽被割裂或未吃入刀口，PAO 掃描洩漏</td></tr>
<tr><td>FFU 電源線或管線擋住進風口</td><td>進風氣流偏斜、噪音增加、局部面風速偏低</td></tr>
<tr><td>濾網方向裝反或碰傷濾紙</td><td>密封失效或濾材破洞，驗收時整片報廢更換</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-4（潔淨室建造與 Clean-build 清潔協議）；IEST-RP-CC001 / CC006；原廠 FFU 安裝手冊通則。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>濾網 100% 個別掃描檢漏；FFU 風機抽測 Q–P 曲線、電流、功率、噪音</td><td>濾網/設備廠，業主或第三方見證（依合約）</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>濾網外觀、出廠序號與報告核對；FFU 機箱型號與電氣規格確認</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>FFU 逐台通電轉向、群控通訊定址、轉速調控測試</td><td>承包商、控制廠商</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>分區風速平衡、壓差連動、故障警報與斷線測試</td><td>TAB 廠商 + 控制廠商，CxA 見證</td></tr>
<tr><td><b>L5 無塵室驗證</b></td><td>依 ISO 14644-3 進行 As-built / At-rest 潔淨度、洩漏、風速、恢復時間等認證</td><td>第三方認證機構（NEBB/TABB 或合格單位），業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>出廠測試（FAT）與單片濾網檢漏</h3>
<ul class="chk">
<li>每片 HEPA/ULPA 濾網須附出廠逐片掃描測試報告（EN 1822 / IEST-RP-CC001），註明序號、測試風量、壓損與局部最大穿透率</li>
<li>FFU 機組抽測（依合約比例，常見 3–5% <span class="tag">依案場</span>）：於額定靜壓下量測風量、輸入功率（W）、轉速（RPM）與噪音（dBA）</li>
<li>群控通訊軟體與閘道器於廠內進行模擬定址與警報回傳測試</li>
</ul>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>回風夾道、DCC 盤管、高架地板及天花板已完成最終無塵擦拭清潔</li>
<li>MAU 已完成試車並可穩定送風維持正壓，避免室外髒空氣倒灌污染新濾網</li>
<li>所有 FFU 電源送電正常、群控通訊定址完成且無重複位址（Address conflict）</li>
<li>濾網已全數就位並完成外觀與氣密目視檢查</li>
</ul>
<div class="call hold"><b>驗證測試前</b>先完成所有 FFU 風速粗調與群控穩定運轉 24 小時以上（吹掃），再由認證單位進場執行 ISO 14644-3 正式驗證。</div>
</section>

<section><h3>單機運轉與 ISO 14644-3 驗證項目</h3>
<ol class="flow">
<li><b>群控點檢與調速</b>逐台測試啟停、轉速寫入、故障回傳，並將各區 FFU 初步調整至設計風速區間</li>
<li><b>氣流風速與均勻度（Airflow Velocity / Volume）</b>單向流區於濾網下方固定距離（常見 150–300 mm）多點量測風速，計算平均值與均勻度；非單向流區量測總風量並換算 ACH</li>
<li><b>高效濾網安裝洩漏掃描（Installed Filter Leakage Test）</b>上游均勻發煙（PAO 或 DEHS 氣溶膠），下游以光度計（Photometer）或離散粒子計數器（DPC）逐片掃描濾材、邊框及 T-Bar 接縫</li>
<li><b>微粒計數（Airborne Particle Count）</b>依 ISO 14644-1 採樣點數與採樣量，確認達標該區潔淨度等級</li>
<li><b>潔淨度恢復時間（Recovery Test）</b>於非單向流區進行發煙後測得粒子濃度降至原基準 1/100 所需時間（如合約要求）</li>
</ol>
<ul class="chk">
<li>單向流風速均勻度符合規範（常見各點在平均值的 ±15% 或 ±20% 以內 <span class="tag">依案場</span>）</li>
<li>PAO / DEHS 掃描無超過限值之漏點（光度計法常見限值 ≤ 0.01% 上游濃度；ULPA 常採 DPC 法，依 ISO 14644-3）</li>
<li>各區室間壓差、噪音（dBA）、照度均在合約規格內</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>潔淨度等級</dt><dd>ISO 14644-1 各採樣點 95% UCL（如適用）與單點濃度均低於目標等級上限</dd>
<dt>濾網洩漏</dt><dd>掃描無破洞洩漏；邊框或接縫微漏經修補（低釋氣膠修補面積須符合規範上限，常見不超過濾面 3–5% <span class="tag">經驗值</span>）後複測合格；濾材大面積破損直接更換</dd>
<dt>風速與 ACH</dt><dd>單向流平均風速與均勻度、非單向流 ACH 均達設計值（一般僅允許正偏差，不允許低於下限）</dd>
<dt>交付文件</dt><dd>群控位址對照表（RCP 對應表）、TAB 平衡報告、ISO 14644-3 驗證報告（含儀器校正證明）</dd>
</dl>
<p class="src">出處：ISO 14644-1、ISO 14644-3（Test Methods）；IEST-RP-CC006（Testing Cleanrooms）；NEBB Procedural Standards for Certified Testing of Cleanrooms。修補面積比例與抽測比例依案場規範。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監控與趨勢指標</h3>
<p>無塵室投入生產後，FFU 數量龐大，人工逐台量測不切實際，維運主要依賴 <b>FMCS 群控系統趨勢</b>與<b>定期抽測</b>：</p>
<dl class="spec">
<dt>轉速 / 電流趨勢</dt><dd>恆風量模式下，轉速百分比（% RPM）或電流逐月緩慢上升代表濾網正常積塵；若單台電流驟升或轉速達 100% 仍警報，可能為風機軸承異常或通訊板故障</dd>
<dt>通訊在線率</dt><dd>每日檢視群控離線清單，避免單台停機未察覺而在潔淨室形成局部死區或逆流</dd>
<dt>濾網壓損抽測</dt><dd>於代表性區域設置壓差計或定期手持量測 FFU 上下游壓差，作為整體濾網更換預算規劃依據</dd>
</dl>
</section>

<section><h3>定期保養週期</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>FMCS 檢查 FFU 故障警報、離線台數、轉速異常與室壓差趨勢</td></tr>
<tr><td>每季 / 每半年</td><td>微粒監測系統比對、代表性區域手持風速抽測、預過濾網（如有裝設）清潔或更換</td></tr>
<tr><td>每年</td><td>依 ISO 14644-2 執行定期再驗證（Re-qualification）：微粒計數、風速/ACH、壓差；關鍵區抽測或全測濾網洩漏</td></tr>
<tr><td>依壓損（約 5–8 年以上 <span class="tag">經驗值</span>）</td><td>濾網壓損達終壓損（常見 2× 初壓損）或無法維持額定風速時，分批規劃更換 HEPA/ULPA（需配合製程停機）</td></tr>
</tbody></table></div>
<p>若無塵室維持良好正壓且 MAU 初/中效濾網維護確實，FFU 末端高效濾網壽命通常可達數年以上；壽命終止往往不是因為破洞，而是<b>壓損過高導致耗電大幅增加</b>（LCC 考量）。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>單台無運轉 / 離線</b></td><td>電源斷路器跳脫、EC 驅動板燒毀、通訊線接觸不良</td><td>FMCS 警報代碼、就地電源指示燈、通訊接頭是否鬆脫</td></tr>
<tr><td><b>局部微粒濃度突升</b></td><td>濾網或 T-Bar 密封破損、該區 FFU 停機、鄰近機台開門或製程漏塵</td><td>該區 FFU 運轉狀態與風速、進行局部 PAO/DPC 掃描檢漏</td></tr>
<tr><td><b>區域平均風速持續偏低</b></td><td>濾網積塵達終壓損、群控設定被誤降、Plenum 漏風或回風道阻塞</td><td>EC 轉速是否已頂天（100%）、檢視 DCC 盤管是否積塵阻塞</td></tr>
<tr><td><b>單台異常高頻噪音或振動</b></td><td>葉輪積塵不平衡、軸承磨損、異物吸入進風網</td><td>就地聽診與電流檢查，安排停機更換風機模組</td></tr>
<tr><td><b>群控整排無法調速</b></td><td>閘道器故障、RS-485 總線短路或終端電阻異常</td><td>檢查閘道器狀態燈與分段拆線測試通訊總線</td></tr>
</tbody></table></div>
</section>

<section><h3>濾網更換與節能降頻操作</h3>
<ul>
<li><b>非生產時段降頻（Setback）</b>：在不影響正壓梯度與製程要求的前提下，部分非單向流或空置區可於非生產時段適度降低 FFU 轉速，但<b>不可完全關閉</b>，以免潔淨度崩潰或水氣入侵。</li>
<li><b>單片更換程序</b>：停機更換故障風機或破損濾網前，應先隔離下方敏感製程機台、鋪設無塵防護膜；更換完成後須對該片濾網重新執行 <b>PAO/DEHS 洩漏掃描</b>與風速確認，並記錄序號於維運台帳。</li>
</ul>
<div class="call warn"><b>禁止隨意調降單向流區風速</b>無塵室節能若要調降 FFU 轉速，必須經過微粒計數與氣流流型（煙霧測試）驗證確認不影響製程良率，不可僅為省電逕自降頻。</div>
<p class="src">出處：ISO 14644-2（監測與定期再驗證）；ISO 14644-5（潔淨室運轉操作）；IEST-RP-CC006。濾網壽命與檢修週期為經驗值，實際依案場環境粉塵負荷與製程規範。</p>
</section>`
});
