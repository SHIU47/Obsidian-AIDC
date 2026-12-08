/* TAB 測試調整平衡：工程分頁（測孔與平衡設計 / TAB 計畫審查 / 現場前置查核 / 量測與比例平衡 / 季後再平衡與異常） */
HV.eng('flowtab',{

/* ============================== 設計選型（測孔與平衡設計） ============================== */
design:`
<section>
<h3>設計可平衡性與業主方容許誤差基準</h3>
<p>TAB（Testing, Adjusting, and Balancing）不是施工收尾時才外包給測試商的工作，而是<b>從設計階段就必須埋入系統的可測試性（Testability）與可平衡性（Balanceability）</b>。圖面上若未預留平衡元件、直管段與檢修空間，現場即使投入雙倍人力也量不到可信流量，最終只能靠「關小閥門、猜測開度」交差，並留下高耗電與局部過熱的長期隱患。</p>
<dl class="spec">
  <dt>核心目標</dt>
  <dd>確認風側與水側各末端流量符合設計值，同時使最不利迴路維持全開、系統總阻力與風機／泵浦能耗降至最低</dd>
  <dt>共通容許誤差</dt>
  <dd>一般空調風量／水量常見 ±10% <span class="tag">經驗值</span>；資料中心關鍵末端、冰水機／CDU 主設備與無塵室關鍵支管常見要求 ±5% <span class="tag">依案場</span></dd>
  <dt>獨立 TAB 原則</dt>
  <dd>關鍵案場（Tier III/IV 資料中心、半導體無塵室）應由業主直接委任或核可之獨立第三方（NEBB / AABC 認證機構）執行，避免機電統包商球員兼裁判</dd>
</dl>
</section>

<section>
<h3>ASHRAE 111 / NEBB 風管 Traverse 測點與直管段設計</h3>
<p>皮託管多點斷面量測（Traverse）是風側總量與幹管流量的仲裁基準。設計圖面若未預留足夠直管段，流場偏斜與渦流將導致單點讀值失真超過 20%，使後續比例法失去基準。</p>
<ul>
  <li><b>矩形風管（Log-Tchebycheff 法）</b>：依 ASHRAE Standard 111 與 NEBB 規範精神，測點並非單純等距切分，而是採用靠近管壁較密、中央較疏的 <b>Log-Tchebycheff 對數柴比雪夫分佈</b>，以修正管壁邊界層摩擦造成的速度梯度；邊長越大測點數越多（每邊通常 5–7 點，總測點 25–49 點 <span class="tag">依規範</span>）。</li>
  <li><b>圓形風管（等環面積 Log-Linear 法）</b>：於互相垂直的兩條直徑軸線開 2 個測孔，依圓環等面積原則分佈測點（小管徑常見 6 點/軸、大管徑 10 點/軸 <span class="tag">依規範</span>），確保每點代表相同斷面積。</li>
  <li><b>直管段設計基準</b>：經驗上 Traverse 測孔應設於下游無干擾、上游盡可能平順之直管段，常見建議為<b>上游 7.5–10 倍當量直徑（D<sub>e</sub>）、下游 2.5–3 倍 D<sub>e</sub></b> <span class="tag">經驗值</span>，且避開彎頭、三通、變徑管與風門下游擾流區。</li>
  <li><b>空間不足之替代設計</b>：若機房夾層或管廊確實無法滿足直管段，應於設計階段改採具整流網格之多點均速風量量測站（AFMS），並於規格書明訂其於短直管條件下之原廠校正精度。</li>
</ul>
<div class="call tip">
  <b>直管段估算範例（1,000 × 600 mm 矩形風管）</b>
  當量直徑 $D_e = 2WH/(W+H) = 2 \times 1000 \times 600 / 1600 = 750\text{ mm}$；若採經驗值上游 7.5 D<sub>e</sub>、下游 2.5 D<sub>e</sub>，則測孔上游需保留 <b>5.63 m</b>、下游需保留 <b>1.88 m</b> 平直段，設計畫圖時即須於結構柱與彎頭間留出此長度。
</div>
</section>

<section>
<h3>風側平衡元件與系統效應（System Effect）防範</h3>
<ul>
  <li><b>分支調節風門（Volume Damper, VD）</b>：每條分支幹管與每個末端風口前（送風箱頸部）應設手動對開／平行葉片調整風門，並附可鎖定之開度指示柄；<b>嚴禁只靠出風口擴散器（Diffuser）葉片節流</b>，否則將產生高頻哨音且導致靜壓分佈失控。</li>
  <li><b>系統效應（AMCA System Effect）預留</b>：風機進出口若緊接急彎頭、未設導流葉片或變徑過急，會造成實際風機性能曲線大幅低於型錄測試曲線（即系統效應損失）。設計階段應確保風機出口保留至少 2.5–3 倍當量直徑直管段 <span class="tag">經驗值</span>，無法避開時須於機外靜壓計算計入 System Effect 壓損裕度。</li>
  <li><b>風機調整裕度</b>：VFD 驅動或 EC Fan 設計工作點應落在曲線高效區且保留 10–15% 轉速調升餘裕 <span class="tag">經驗值</span>（不可設計工況即選在 60 Hz 滿頻上限），以利 TAB 總量調校與濾網積塵補償。</li>
</ul>
</section>

<section>
<h3>水側平衡閥選型：手動、動態、DPCV 與 PICV</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>閥件型式</th><th>工作原理</th><th>適用場景</th><th>業主設計審查重點</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>手動平衡閥（固定孔板／文氏管＋節流）</b></td>
    <td>量測內建測壓孔壓差並依開度對照 Kv 曲線換算流量</td>
    <td>定流量系統、冰水機／CDU／水泵出口、各樓層總幹管平衡</td>
    <td>須預留上游直管段；用於變流量末端會隨壓差波動而過流或欠流</td>
  </tr>
  <tr>
    <td><b>動態流量限制閥（自動平衡閥）</b></td>
    <td>內部彈簧膜片在設定壓差範圍內自動維持恆定流量</td>
    <td>定流量盤管、小型水冷設備、不參與比例調變之定流量支管</td>
    <td>工作壓差須落入閥件有效區間（常見約 15–200 kPa <span class="tag">依型錄</span>）；本身起步壓損較高</td>
  </tr>
  <tr>
    <td><b>壓差控制閥（DPCV）</b></td>
    <td>以膜片感測供回水壓差並節流，維持分支迴路兩端 ΔP 恆定</td>
    <td>大型變流量系統分支幹管、CDU 群組或長距離水平管網</td>
    <td>消除遠近端「搶水」干擾，確保末端兩通控制閥維持穩定閥權度</td>
  </tr>
  <tr>
    <td><b>壓力無關型控制閥（PICV）</b></td>
    <td>整合壓差調節器與比例控制閥，閥位開度直接線性對應流量</td>
    <td>CRAH / FWU / DCC 乾盤管等變流量空氣側末端</td>
    <td>選型依設計最大流量與最低啟動壓差；水質清潔度要求極高，上游必設細目過濾器</td>
  </tr>
</tbody>
</table></div>
<div class="call tip">
  <b>閥權度（Valve Authority）檢核不可漏</b>
  一般變流量控制閥全開時兩端壓降 $\Delta P_{valve}$ 至少須占該控制迴路總壓降（含盤管、支管與控制閥）的 30–50% <span class="tag">經驗值</span>，即 $\beta = \Delta P_{valve} / (\Delta P_{valve} + \Delta P_{coil+branch}) \ge 0.3$，否則部分負載關閥時流量曲線嚴重非線性，TAB 完成後仍會發生溫控震盪。
</div>
</section>

<section>
<h3>水側量測點位、液冷修正與檢修空間</h3>
<ul>
  <li><b>直管段與流體修正</b>：孔板平衡閥、文氏管或超音波流量計上下游須留足直管段（常見上游 5–10D、下游 2–5D <span class="tag">依型錄</span>）。採用乙二醇／丙二醇（如液冷 TCS 迴路 PG25）時，設計選型須計入較高黏度與較低比熱對壓降及換熱之影響，並於規格書明訂流量計須具備濃度／溫度補償。</li>
  <li><b>測溫與測壓輔助點</b>：每台冰水機、CDU、板式熱交換器及主要集分水器應設獨立測溫套管（Thermowell）與壓差計接點（P/T Port），供 TAB 同步執行水側熱平衡交叉檢核（$Q_{th} = 1.163 \times V \times \Delta T$，純水）。</li>
  <li><b>可及性設計</b>：圖面須檢討天花板檢修孔、管廊通道與保溫層外露延伸桿（Extended Stem），確保測壓孔與風門手柄不被橋架、風管或牆體擋死。</li>
</ul>
</section>

<section>
<h3>業主方設計審查常見地雷與對策</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>設計錯誤</th><th>現場後果</th><th>業主審查要求之正確做法</th></tr>
</thead>
<tbody>
  <tr>
    <td>主幹管彎頭緊接風機出口，毫無直管段</td>
    <td>System Effect 造成風量少 15–25%，且 Traverse 讀值跳動無法驗收</td>
    <td>風機出口保留 2.5–3 D<sub>e</sub> 直管段與導流葉片，或改設具整流功能之 AFMS</td>
  </tr>
  <tr>
    <td>變流量系統只裝一般電動兩通閥，無 DPCV 或 PICV</td>
    <td>近端設備過流搶水、低 ΔT 症候群爆發，遠端末端欠流</td>
    <td>幹管分支加設 DPCV 或末端直接選用 PICV，並檢核最低工作壓差</td>
  </tr>
  <tr>
    <td>未計入平衡閥與 PICV 起步壓損至泵浦揚程</td>
    <td>最不利迴路全開仍達不到 100% 設計流量，TAB 無法收斂</td>
    <td>水力計算書須明確列出最不利路徑上所有平衡元件之設計壓損</td>
  </tr>
  <tr>
    <td>液冷 TCS 迴路未預留超音波或電磁流量計直管段</td>
    <td>PG25 支管流量無法準確驗證，CDU 負載分配失衡</td>
    <td>於各機櫃列支管（Row Manifold）或 CDU 進出口預留流量計直管段與 P/T 孔</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Standard 111（Measurement, Testing, Adjusting, and Balancing of Building HVAC Systems）；NEBB《Procedural Standards for Testing, Adjusting and Balancing of Environmental Systems》；AMCA Publication 201（Fans and Systems）；ASHRAE Handbook—HVAC Applications「Testing, Adjusting, and Balancing」。</p>
</section>`,

/* ============================== 送審審查（TAB 計畫審查） ============================== */
review:`
<section>
<h3>TAB 機構獨立性與送審文件清單</h3>
<p>業主現場代表審查 TAB 送審文件（Submittal）時，核心目標是確認「<b>執行者獨立、儀器有效且適用、測孔圖面可執行、報告格式無造假空間</b>」。</p>
<ul class="chk">
  <li>TAB 執行機構與主任技師（TAB Supervisor）資格證明<small>如 NEBB、AABC 或規範指定之獨立認證資格，且與機電承商無隸屬關係</small></li>
  <li>TAB 執行計畫書（Method Statement）<small>涵蓋風側、水側、設備清單、分區測試順序、比例法步驟與誤差容許表</small></li>
  <li>預先標註所有量測點位之系統昇位圖與平面圖<small>標示 Traverse 測孔編號、上下游直管段實長、平衡閥編號及設計流量</small></li>
  <li>全套量測儀器清冊與有效校正證書（Calibration Certificates）<small>含追溯編號、校正日期、有效期限與精度等級</small></li>
  <li>空白 TAB 測試紀錄表範本<small>含設備銘牌表、Traverse 逐點原始風速表、水側壓差換算表、風機／泵浦曲線對照表</small></li>
  <li>偏差與缺失通報流程<small>Deficiency Report 機制及業主／CxA 抽測見證計畫</small></li>
</ul>
</section>

<section>
<h3>量測儀器適用邊界與校正審查</h3>
<p>不同量測儀器各有物理適用範圍，若計畫書在低風速無塵室仍只寫「皮託管量測」，或液冷管路未說明流體參數修正，業主應直接退件要求補正。</p>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>量測儀器</th><th>適用對象</th><th>物理適用邊界與限制</th><th>審查重點</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>標準皮託管＋微壓差計</b></td>
    <td>中高速主／支風管 Traverse</td>
    <td>風速低於約 3 m/s（動壓 $P_v < 5.4$ Pa）時訊號微弱，誤差急劇放大</td>
    <td>確認微壓計解析度達 0.1–1 Pa，低速管段須改用熱線風速計或氣動放大倍率皮託管</td>
  </tr>
  <tr>
    <td><b>熱線／熱式風速計</b></td>
    <td>低速風管、FFU 下吹面風速、線性出風口</td>
    <td>對流場方向敏感，高粉塵／油霧環境易污染探頭導致漂移</td>
    <td>確認校正點涵蓋無塵室目標風速區間（如 0.35–0.55 m/s）</td>
  </tr>
  <tr>
    <td><b>風罩（Flow Hood / Balometer）</b></td>
    <td>散流器、格柵等末端風口風量</td>
    <td>風罩本身具背壓（Backpressure），大風量或小尺寸風罩未做背壓補償會偏低</td>
    <td>確認風罩尺寸與風口吻合、具備背壓補償模式，且於校正有效期內</td>
  </tr>
  <tr>
    <td><b>平衡閥內建測壓孔＋數位壓差計</b></td>
    <td>手動平衡閥、文氏管、孔板水側流量</td>
    <td>低開度（如開度 &lt; 20% 或壓差 &lt; 3 kPa）時 Kv 曲線誤差大</td>
    <td>要求盡量將工作壓差維持在閥門可讀精準區間，並附原廠 Kv／壓差對照表</td>
  </tr>
  <tr>
    <td><b>外夾式超音波流量計</b></td>
    <td>無平衡閥之幹管、大口徑冰水管、TCS 管路</td>
    <td>需滿管且無氣泡，極度依賴管外徑、壁厚、內襯材質與流體音速參數設定</td>
    <td>審查計畫書是否註明各管徑壁厚實測方式、耦合劑使用及 PG25 音速／黏度設定</td>
  </tr>
</tbody>
</table></div>
<ul class="chk">
  <li>所有儀器校正證書均在有效期內（業界通常要求 12 個月內或依標準規定），且序號與現場實物一致</li>
  <li>無塵室 FFU 均勻度與高效濾網面風速測試明確採用熱線／熱式風速計或規範認可儀器，非僅用風罩估算</li>
  <li>液冷系統（如 PG25）或不同溫度區間（如高溫冰水 20/30 °C）已明列密度與黏度修正係數計算方式</li>
</ul>
</section>

<section>
<h3>施工圖可測試性（Testability）與測孔佈點審查</h3>
<ul class="chk">
  <li>風管平面圖已標示全部 Traverse 測孔位置，並逐點註記上游／下游直管段長度<small>標出未達 7.5 D<sub>e</sub> 之位置與加密測點或替代方案</small></li>
  <li>每台冰水機、冷卻水塔、水泵、CDU、CRAH/FWU 與各層分支幹管均設有獨立平衡閥或流量計量測點</li>
  <li>無塵室風量平衡表（MAU 送風 − 循環回風 − 各類製程排風 = 正壓滲漏餘風量）與建築房間壓差梯度圖邏輯一致</li>
  <li>所有測壓孔、手動風門把手及測孔位置皆已檢核高架地板、天花板檢修口與管架淨空，無無法觸及之死角</li>
</ul>
</section>

<section><h3>比例法平衡程序與表格範本審查</h3>
<ul class="chk">
  <li>送審程序書明確採用「比例法（Proportional Balancing）」，包含鎖定最不利支管（Index Terminal）全開、逐支節流對齊、及最終調降總風機／泵浦 VFD 頻率之步驟</li>
  <li>空白風管 Traverse 計算表確實包含「每個測點之原始動壓 $P_v$ 與換算風速 $v_i$」，而非僅留單一平均風量欄位（防範假報告）</li>
  <li>設備表格包含「設計值、初測值（Initial）、調整後最終值（Final）、偏差 %、閥門／風門設定開度、VFD 頻率與實測電流」</li>
</ul>
</section>

<section>
<h3>業主方常見退審缺漏與審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>常見送審缺漏</th><th>業主方審查意見範例（沉穩實務口吻）</th></tr>
</thead>
<tbody>
  <tr>
    <td>儀器校正報告過期或未附序號對照</td>
    <td>所附風罩及數位微壓差計校正報告已逾有效期限（或未見儀器序號對照），請貴公司補充有效校正追溯證明並更新儀器清冊後再行進場。</td>
  </tr>
  <tr>
    <td>計畫書未標示 Traverse 測孔位置與直管段</td>
    <td>未見風管 Traverse 測孔位置標註圖面，請於空調風管平面圖標示各測點編號及前後直管段長度；針對未達建議直管段之管段，請說明加密測點或替代量測方法。</td>
  </tr>
  <tr>
    <td>液冷 PG25 管路未說明流體修正參數</td>
    <td>本案二次側液冷迴路採用丙二醇水溶液（PG25），TAB 計畫書未說明超音波流量計音速設定與平衡閥壓差換算之密度／黏度修正方式，請補充原廠換算依據。</td>
  </tr>
  <tr>
    <td>僅附平均風速欄位、無原始逐點數據表</td>
    <td>所附風管風量紀錄表僅列平均風速與總風量，未見 Log-Tchebycheff / 等面積法之逐點原始動壓與風速紀錄欄，請依 ASHRAE 111 格式修正表格範本。</td>
  </tr>
  <tr>
    <td>未說明過濾網潔淨狀態之壓損模擬方式</td>
    <td>未見空調箱／FWU 於全新潔淨濾網狀態下進行 TAB 之壓損模擬說明（如節流模擬或雙工況紀錄），請補充說明以避免日後積塵導致風量不足。</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》；AABC《National Standards for Total System Balance》；業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝（現場前置查核） ============================== */
build:`
<section>
<h3>Pre-TAB 系統就緒查核流程</h3>
<p>TAB 團隊進場日最忌「現場還沒準備好，測試商空轉等工或勉強量出一堆垃圾數據」。業主監造必須嚴格把關前置就緒流程：</p>
<ol class="flow">
  <li><b>水側試壓、沖洗與清潔完成</b>所有冰水、冷卻水與 TCS 管路完成水壓試驗、化學清洗／循環沖洗，拆洗全數 Y 型過濾器並確認水質清澈度符合要求。</li>
  <li><b>保溫前查核測孔與延伸桿</b>於管路保溫與風管包覆前，巡檢平衡閥延伸桿、P/T 測壓孔、測溫套管與 Traverse 測孔是否外露且預留可拆式保溫塞蓋。</li>
  <li><b>設備單機安全啟動確認（L3 Start-up）</b>風機與水泵完成轉向、對心、皮帶張力與振動檢查，VFD 參數與電流保護設定完成。</li>
  <li><b>全系統路徑設定為 100% 設計開度</b>所有防火風門（FD）、防煙風門（SD）、電動風門、手動調節風門、手動平衡閥置於全開；PICV／兩通控制閥透過 BMS 強制設定為 100% 開啟。</li>
  <li><b>Pre-TAB 聯合巡檢與放行簽認</b>由機電包商提交 Pre-TAB Checklists，經業主代表／CxA 現場抽查無誤後，始准許 TAB 團隊正式進場量測。</li>
</ol>
</section>

<section>
<h3>水側平衡閥、Y 型過濾器與流量計安裝查核</h3>
<ul>
  <li><b>閥體流向與讀錶空間</b>：核對所有手動平衡閥、動態閥與 PICV 本體箭頭必須與實際水流方向一致；測壓孔（P/T Port）須朝向走道或操作側，不可緊貼牆面、樓板或另一支平行管。</li>
  <li><b>Y 型過濾器必設且必清</b>：動態平衡閥與 PICV 內部流道極細，上游必須裝設 Y 型過濾器；施工現場常見「沖洗時用細網、沖洗完沒拆洗就做 TAB」，導致壓降虛高，必須現場見證拆網清洗紀錄。</li>
  <li><b>異徑管與排氣</b>：水平管變徑須採「頂平偏心異徑管（Flat-on-Top）」防積氣；所有管路高點自動排氣閥（AAV）或手動排氣閥在開測前必須完成排氣，消除氣鎖（Air-Lock）假壓差。</li>
</ul>
</section>

<section>
<h3>風管 Traverse 測孔、檢修門與氣密查核</h3>
<ul>
  <li><b>測孔開孔精準度</b>：矩形風管依 Log-Tchebycheff 比例在對應邊開孔，孔徑符合皮託管外徑並加裝專用氣密橡膠塞或金屬滑門；測孔周圍鐵皮毛邊須修整，避免刮傷皮託管或造成洩漏。</li>
  <li><b>保溫層與無塵室氣密保護</b>：保溫風管須製作可拆式保溫套塞，不可直接撕開鋁箔貼紙後不復原；無塵室／高潔淨區正壓送風管開孔時須使用集塵器接屑，量測完畢立即密封並做漏風檢視。</li>
  <li><b>風門軸心與鎖定機構</b>：確認手動風門外露軸心標記線（指示葉片真實平行或垂直方向）正確，避免「把手顯示全開、內部葉片其實半關」的組裝烏龍。</li>
</ul>
</section>

<section>
<h3>Hold Point 管制：未達成就緒條件嚴禁開測</h3>
<div class="call hold">
  <b>Hold Point（Pre-TAB 停檢點）</b>
  業主代表與 CxA 須於現場確認以下紅線條件全數達標，始得簽認放行 TAB：<br>
  1. 系統已完成沖洗、清網與排氣，定壓補水壓力穩定。<br>
  2. 機房門窗、高架地板、冷熱通道封閉門板及機櫃盲板（Blanking Panels）已安裝就位，形成真實氣流邊界。<br>
  3. 所有控制閥與電動風門已鎖定 100% 開度，非處於自動溫控浮動狀態。<br>
  4. 臨時濾網或模擬壓損片已依規格要求就位。<br>
  <b>凡未過此 Hold Point 擅自施作之 TAB 數據，業主一律不予採計。</b>
</div>
</section>

<section>
<h3>現場常見施工缺失與搶水隱患</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>常見施工缺失</th><th>現場後果與對 TAB 之影響</th></tr>
</thead>
<tbody>
  <tr>
    <td>Y 型過濾器未清洗即進行水側平衡</td>
    <td>壓降虛高、流量嚴重偏低；日後維運一清濾網，該支管瞬間暴衝搶水</td>
  </tr>
  <tr>
    <td>平衡閥或風門被輕鋼架天花板／保溫層封死</td>
    <td>現場找不到或無法轉動閥柄，該支管直接跳過不測，報告造假溫床</td>
  </tr>
  <tr>
    <td>控制閥處於 Auto 溫控模式做 TAB</td>
    <td>室溫一變閥門就動，各支管比例持續漂移，平衡結果毫無意義</td>
  </tr>
  <tr>
    <td>皮託管測孔開在彎頭下游 1 D<sub>e</sub> 處</td>
    <td>流場逆流與渦流導致部分測點出現負動壓，算出的風量誤差可達 30% 以上</td>
  </tr>
  <tr>
    <td>冷熱通道封閉未完成或機櫃未裝盲板即測風側</td>
    <td>氣流大量短路旁通，風口靜壓與回風溫度失真，交機後機櫃進風溫度立即超標</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：SMACNA《HVAC Systems Testing, Adjusting, &amp; Balancing》；ASHRAE Standard 111；業主方現場施工查驗實務。</p>
</section>`,

/* ============================== 測試試車（量測與比例平衡） ============================== */
test:`
<section>
<h3>Pre-TAB 現場條件與模擬邊界確認</h3>
<ul class="chk">
  <li>水側管路沖洗、清網、排氣完成，膨脹定壓系統穩定，乙二醇／PG25 濃度經折射計實測確認符合設計</li>
  <li>風側空調箱、FWU、CRAH、FFU 濾網就位<small>若規格要求模擬設計終期／中期壓損，已依核可方式加裝模擬節流或換算基準</small></li>
  <li>所有風機與水泵轉向正確、實測電流低於銘牌 FLA、VFD 處於手動調頻（Hand）模式且保護連鎖有效</li>
  <li>所有防火風門（FD）、電動風門與末端控制閥均鎖定於 100% 設計全開位置</li>
  <li>空間門窗、高架地板開口、冷熱通道封閉與機櫃盲板均已就位，邊界條件與設計一致</li>
</ul>
</section>

<section>
<h3>風側與水側比例法（Proportional Balancing）實戰步驟</h3>
<p>比例法的核心精神是「<b>保持各支管相對開度固定時，改變總機轉速會讓全部支管依相同比例同步縮放</b>」，因此絕對不能先調總機或逐支管隨意亂關，必須嚴格按以下順序執行：</p>
<ol class="flow">
  <li><b>總量初測（Total Flow Check）</b>在主幹管執行 Traverse（風側）或主流量計量測（水側），確認總流量落在設計值 90–120% 區間；若偏低過多，先查濾網、轉向或未開閥門，勿盲目調高 VFD。</li>
  <li><b>全開狀態掃描與換算比例</b>於所有分支平衡元件 100% 全開下，逐一量測同一分支內各末端實測流量 $Q_{meas}$，換算為設計比例 $R = Q_{meas} / Q_{design}$（%）。</li>
  <li><b>鎖定最不利支管（Index Terminal）</b>找出 $R$ 值最低的支管（例如僅達 80%），現場複查確認其閥門／風門確實 100% 全開且無濾網堵塞；此後<b>該支管閥門／風門全程保持 100% 全開不動</b>。</li>
  <li><b>逐支節流對齊比例</b>從比例最高（或最接近主幹管）的支管開始，緩慢關小平衡閥／風門使流量降至與 Index Terminal 相同的百分比（例如全部對齊 80%）。調整後段會使前段流量微升，收尾時須複測微調一輪使誤差收斂。</li>
  <li><b>多層級幹線逐級平衡</b>各末端對齊後，將每個分區／樓層支幹管視為單元，以相同比例法對齊總幹管（確保各區 Index 支幹管全開）。</li>
  <li><b>總機 VFD 調校與降頻節電（Final Trim）</b>全系統比例一致後，依相似定律調整主風機／主泵浦 VFD 頻率（$N_{new} = N_0 \times 100\% / R_{index}$），使全部末端同步達 100% ± 容許誤差。若原始系統總量過剩（例如 Index 原本達 115%），此步驟可大幅<b>降頻節電</b>（功率依三次方下降），同時降低末端節流噪音。</li>
</ol>
<div class="call tip">
  <b>VFD 降頻節電實戰算例</b>
  假設風機在 50 Hz 運轉時，最不利支管已全開且實測達 115%，其餘支管對齊至 115% 後，最終將 VFD 降頻至 $N_{new} = 50 \times (100 / 115) = 43.5\text{ Hz}$。依相似定律，風機軸功率下降為 $(43.5/50)^3 \approx 65.8\%$，單台風機直接省下約 34% 電力，這正是「先比例對齊、最後調 VFD」的節能價值。
</div>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 215" style="width:100%;min-width:520px;height:auto" role="img" aria-label="比例法平衡與 VFD 降頻節電步驟圖">
  <rect x="8" y="10" width="230" height="195" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ink)">① 初始全開（搶水狀態）</text>
  <rect x="44" y="64" width="34" height="106" rx="4" fill="var(--hot)" opacity=".85"/><text x="61" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="var(--hot)">145%</text><text x="61" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">支管A</text>
  <rect x="106" y="76" width="34" height="94" rx="4" fill="var(--brand)" opacity=".85"/><text x="123" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="var(--brand)">128%</text><text x="123" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">支管B</text>
  <rect x="168" y="88" width="34" height="82" rx="4" fill="var(--warn)"/><text x="185" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn)">115%</text><text x="185" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn)">Index(最不利)</text>

  <rect x="255" y="10" width="230" height="195" rx="10" fill="none" stroke="var(--line)"/>
  <text x="269" y="34" font-size="13" font-weight="700" fill="var(--ink)">② 比例對齊至 Index（115%）</text>
  <line x1="274" y1="88" x2="466" y2="88" stroke="var(--warn)" stroke-dasharray="4 3"/>
  <rect x="291" y="88" width="34" height="82" rx="4" fill="var(--brand)" opacity=".85"/><text x="308" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">115%</text><text x="308" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">調小A</text>
  <rect x="353" y="88" width="34" height="82" rx="4" fill="var(--brand)" opacity=".85"/><text x="370" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">115%</text><text x="370" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">調小B</text>
  <rect x="415" y="88" width="34" height="82" rx="4" fill="var(--warn)"/><text x="432" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn)">115%</text><text x="432" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn)">100%全開不動</text>

  <rect x="502" y="10" width="230" height="195" rx="10" fill="none" stroke="var(--line)"/>
  <text x="516" y="34" font-size="13" font-weight="700" fill="var(--ok)">③ VFD 降頻（50→43.5 Hz）</text>
  <line x1="521" y1="100" x2="713" y2="100" stroke="var(--ok)" stroke-dasharray="4 3"/>
  <rect x="538" y="100" width="34" height="70" rx="4" fill="var(--ok)"/><text x="555" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">100%</text><text x="555" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">支管A</text>
  <rect x="600" y="100" width="34" height="70" rx="4" fill="var(--ok)"/><text x="617" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">100%</text><text x="617" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">支管B</text>
  <rect x="662" y="100" width="34" height="70" rx="4" fill="var(--ok)"/><text x="679" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">100%</text><text x="679" y="186" text-anchor="middle" font-size="11" fill="var(--ok)">功率↓34%</text>
</svg></div><p class="hint">比例法精髓：保持最不利支管（Index）全開當基準，其餘支管對齊相同比例後，最後由主機 VFD 一次同步降頻至 100% 設計值。</p></div>
</section>

<section>
<h3>儀器量測修正與系統效應現場處置</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>修正項目</th><th>何時必須修正</th><th>現場處置方式</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>空氣密度修正（海拔／溫度）</b></td>
    <td>高海拔地區或高溫熱通道回風（如 35–45 °C）</td>
    <td>標準動壓公式 $v = 1.291\sqrt{P_v}$ 僅適用 20 °C 海平面標準空氣（$1.204\text{ kg/m}^3$）；高溫或高海拔須依實測空氣密度 $\rho$ 修正（$v = \sqrt{2 P_v / \rho}$）</td>
  </tr>
  <tr>
    <td><b>系統效應（System Effect）</b></td>
    <td>現場實測總風量遠低於風機曲線預估值，且電流偏低</td>
    <td>檢視風機進出口是否緊鄰彎頭或帆布軟接扭曲；優先改善導流或拉直軟接，若受限結構則須於報告註記 System Effect 損失並評估調高轉速餘裕</td>
  </tr>
  <tr>
    <td><b>液冷 PG25 物性修正</b></td>
    <td>CDU 二次側 TCS 迴路或含防凍液系統</td>
    <td>PG25（40 °C 附近）密度約 1,012 kg/m³、比熱約 3.93 kJ/kg·K、黏度約 1.3 mPa·s <span class="tag est">⚠ 推測</span>；平衡閥 ΔP 換算與熱量校核不可直接套用純水公式</td>
  </tr>
  <tr>
    <td><b>新舊濾網壓差補償</b></td>
    <td>全新 HEPA／中效濾網初期壓損遠低於設計終壓</td>
    <td>依規格書決定：於空調箱／風機側加裝臨時節流板模擬中期／終期壓損後再調 VFD，或明確紀錄潔淨狀態轉速與滿載裕度</td>
  </tr>
</tbody>
</table></div>
</section>

<section>
<h3>業主抓假指南：如何識破「100.0% 完美假報告」</h3>
<p>現場最常見的劣質 TAB 報告，是廠商沒帶齊儀器或懶得逐支調整，直接把設計值微調 ±1% 填進 Excel 交差。業主現場代表審查報告與見證抽測時，抓出以下五大破綻即可直接退件：</p>
<ul>
  <li><b>破綻一：數字過於「完美」</b>——幾十個風口或水側支管實測值全部落在 99.2%–100.6% 之間，卻連一個 ±4–8% 的正常現場波動都沒有，極高機率是 Excel 亂數生成（<code>RANDBETWEEN</code>）。</li>
  <li><b>破綻二：最不利支管（Index）卻有節流紀錄</b>——比例法中 Index Terminal 閥門／風門必須 100% 全開；若報告中全數支管開度都在 50–70%，代表總風機／泵浦 VFD 調太高、全系統白白浪費電能，或根本沒做比例法。</li>
  <li><b>破綻三：主幹管總量 ≠ 各支管總和</b>——主幹管 Traverse 總風量與下游所有支管風口加總誤差超過 10–15%，代表風管嚴重漏風、有未關閉之旁通或 Traverse／風罩量測有嚴重錯誤。</li>
  <li><b>破綻四：缺原始逐點動壓／壓差數據</b>——只給「平均風速 8.5 m/s」卻拿不出 25 點或 35 點的原始動壓紀錄，或不同測試日但環境溫度／電流完全一模一樣。</li>
  <li><b>破綻五：熱量與電氣交叉驗證矛盾</b>——冰水／CDU 實測流量乘以溫差算出的熱負荷（$Q_{th}$），與當下假負載電表功率（kW）或主機消耗功率完全對不上；或風機風量號稱達 105%，但馬達電流卻只有銘牌的 50%。</li>
</ul>
</section>

<section>
<h3>業主見證抽測與鎖定標記（Memory Stop / Match Mark）</h3>
<ul class="chk">
  <li>業主／CxA 現場盲測抽驗<small>常見抽測 10–25% 末端風口／支管與 100% 主幹管及主要設備 <span class="tag">依案場</span>，複測誤差須與報告數據一致（常見 ±5% 內）</small></li>
  <li>所有手動風門轉軸以不易脫落之油漆筆劃設 <b>Match Mark 對位線</b>，並鎖緊軸心固定螺帽</li>
  <li>所有手動平衡閥將 <b>Memory Stop 記憶止擋器</b> 鎖定於最終平衡開度，並掛設防水編號吊牌（標註閥號、設計流量、實測流量、實測壓差與設定圈數）</li>
  <li>最終 VFD 頻率參數已記錄於 TAB 報告並於 BMS 標註最低／最高保護頻率限制，避免誤觸重置</li>
</ul>
</section>

<section>
<h3>TAB 報告驗收與退件紅線</h3>
<div class="call warn">
  <b>業主方退件紅線</b>
  凡出現以下任一情事，業主代表應立即退回報告並凍結該期請款：<br>
  1. 出現「100.0% 完美假報告」特徵或無原始 Traverse 逐點紀錄。<br>
  2. 抽測見證時現場複測誤差超過規範容許值且無法合理解釋。<br>
  3. 未附有效儀器校正證書、未標記 Memory Stop／Match Mark 或報告與現場吊牌開度不符。
</div>
<p class="src">出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》；ASHRAE Guideline 1.1；業主方資料中心試車驗收實務。</p>
</section>`,

/* ============================== 維運故障（季後再平衡與異常） ============================== */
ops:`
<section>
<h3>把 TAB 報告建立為運轉指紋基準線（Baseline）</h3>
<p>竣工移交的 TAB 報告不是鎖進檔案櫃的結案紙本，而是機電系統在「管路乾淨、閥位正確、流量達標」下的<b>健康指紋基準線</b>。日後資料中心發生機櫃局部熱點、冰水機低 ΔT 或無塵室正壓流失時，維運第一動作就是把當下運轉參數與 TAB Baseline 比對。</p>
<dl class="spec">
  <dt>核心基準指紋</dt>
  <dd>各主風機／水泵操作頻率（Hz）、運轉電流（A）、進出口壓差（kPa）、主幹管流量、Index 支管壓差與各區空間壓差</dd>
  <dt>堵塞與漂移警訊</dt>
  <dd>同頻率下泵浦壓差升高且流量下降（過濾器堵塞或閥門誤關）；同頻率下風機電流下降且風量不足（皮帶打滑或濾網滿載）</dd>
</dl>
</section>

<section>
<h3>不平衡「搶水／搶風」成因與診斷邏輯</h3>
<ul>
  <li><b>近端過流搶水</b>：未設 PICV/DPCV 或手動平衡閥 Memory Stop 被維修人員擅自全開，導致近端迴路壓損驟降、流量暴衝，遠端最不利迴路因此欠流且引發冰水機回水溫度過低（低 ΔT 症候群）。</li>
  <li><b>高點積氣氣鎖（Air-Lock）</b>：補水定壓異常或維修洩水後未徹底排氣，氣泡積聚於遠端或高處盤管頂部，使該支管阻力大增而「被動讓水給其他支管」。</li>
  <li><b>過濾器半堵與閥芯卡滯</b>：Y 型過濾器或 PICV 內精密濾網局部結垢堵塞，壓降飆高造成單一機櫃列／CDU 流量驟減，其餘分支則分得過多流量。</li>
  <li><b>冷熱通道破壞導致搶風</b>：機房內拆除機櫃或維護後未裝回盲板（Blanking Panel）、架高地板開孔未封，導致冷風短路回流，看似某區風量不足，實則有效送風被旁通浪費。</li>
</ul>
</section>

<section>
<h3>季後再平衡（Seasonal Re-balancing）與變動調適</h3>
<ul>
  <li><b>換季水路切換再平衡</b>：當系統由夏季冰水模式切換至冬季水側自然冷卻（Free Cooling，板熱串聯或旁通切換）時，冷卻水與冰水阻力路徑改變，須依 Seasonal Cx 計畫確認各泵浦曲線與旁通閥開度是否仍維持流量平衡。</li>
  <li><b>濾網生命週期壓損漂移</b>：隨初效／中效／HEPA 濾網積塵，風機 VFD 依壓差自動升頻補償時，須確認各支管是否仍維持等比例分佈（特別是併聯運轉之風牆 FWU 與無塵室壓差追蹤閥）。</li>
  <li><b>擴容與改裝觸發 Re-TAB</b>：凡發生 IT 機櫃大規模搬遷、高功率 AI 機櫃導入（氣冷改液冷）、無塵室新增製程排氣（Exhaust）或更換水泵葉輪／馬達時，必須局部或全系統重新執行 TAB。</li>
</ul>
</section>

<section>
<h3>日常巡檢與平衡元件保全管理</h3>
<ul>
  <li><b>定期比對 Match Mark 與吊牌</b>：每次盤管清洗、Y 型過濾器拆洗或風門保養後，維修人員復歸時必須確認平衡閥 Memory Stop 止擋位置與風門 Match Mark 對位線完好。</li>
  <li><b>固定式流量計零點校核</b>：定期將 BMS 上的固定式風量站（AFMS）與電磁／超音波流量計讀值，與人工可攜式儀器或水側熱量平衡交叉比對，及早發現感測器積垢或零點漂移。</li>
  <li><b>禁止以調高總壓掩蓋局部堵塞</b>：當單區冷量不足時，嚴禁直接把總泵浦／風機 VFD 頻率或壓差設定點（DP Setpoint）硬拉高，否則只是讓所有正常支管全部過流耗電，應先查明該區堵塞點。</li>
</ul>
</section>

<section>
<h3>常見失衡異常排查表</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>現場異常現象</th><th>最可能原因</th><th>維運優先檢查步驟</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>某排機櫃過熱，其餘區卻過冷</b></td>
    <td>近端平衡閥被誤調開大搶水，或該區 Y 型過濾器／盤管堵塞</td>
    <td>比對 TAB 吊牌開度與 Match Mark；量測該區支管平衡閥前後壓差與濾網壓降</td>
  </tr>
  <tr>
    <td><b>泵浦衝至 60 Hz 仍總流量不足</b></td>
    <td>主幹管濾網阻塞、系統積氣氣鎖、泵浦葉輪磨損或止回閥卡在半開</td>
    <td>量測泵浦進出口總壓差對照 H-Q 曲線、高點排氣閥排氣、檢查止回閥動作</td>
  </tr>
  <tr>
    <td><b>機房天花板或風口出現刺耳哨音</b></td>
    <td>系統總靜壓設定過高，導致末端風門或 VAV 風門過度節流</td>
    <td>盤點各支管風門開度，確認是否可調降總風機轉速並同步放大各支管風門</td>
  </tr>
  <tr>
    <td><b>無塵室正壓梯度驟降或波動</b></td>
    <td>製程排氣量增加、門封條／氣密破損、MAU 濾網滿載或風門連桿鬆脫</td>
    <td>比對 MAU AFMS 實測風量與排氣總量差值是否仍符合 TAB 正壓餘風量基準</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」、「Testing, Adjusting, and Balancing」；ASHRAE/ACCA Standard 180。</p>
</section>`
});
