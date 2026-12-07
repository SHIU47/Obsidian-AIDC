/* 交機與維運文件：工程分頁 */
HV.eng('flowhand',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>交機文件架構：Systems Manual 與 Turnover Package</h3>
<p>交機文件不是完工前才匆忙影印的單機說明書堆砌，而是必須在設計與招標規格書中明確定義的「系統操作與維護知識庫」。依 ASHRAE Guideline 0 與 Guideline 4，完整交機文件包應區分為單機維運資料與跨系統整合手冊。</p>
<dl class="spec">
<dt>Systems Manual</dt><dd>涵蓋設計意圖（OPR/BOD）、跨系統控制序控（SOO）、能源管理、正常與緊急操作程序及各系統單線圖</dd>
<dt>單機 O&amp;M 手冊</dt><dd>各設備原廠安裝操作維護手冊（IOM）、零件爆炸圖、電氣接線圖、保養週期表與故障排查表</dd>
<dt>竣工圖說（As-Built）</dt><dd>標示現場實際尺寸、配管路由、閥門編號（Valve Tag）、檢修門位置之 CAD / PDF / BIM 模型</dd>
<dt>測試與驗證紀錄</dt><dd>出廠測試（FAT）、<a href="#flowtab">TAB 報告</a>、<a href="#flowcx">L1–L5 Cx 報告</a>與 <a href="#flowcert">無塵室 ISO 14644 報告</a>（如適用）</dd>
</dl>
</section>

<section><h3>竣工圖（As-Built / Record Drawings）與 BIM 交付規範</h3>
<ul>
<li><b>圖資格式與圖層</b>：規格書應規定交付可編輯向量檔（如 DWG / RVT / IFC）與簽章 PDF，不可只交掃描圖檔，否則日後無法搜尋設備編號或改建套圖。</li>
<li><b>現場一致性</b>：管路穿牆位置、高程、閥門實際型式與方向、設備基礎與實際安裝型號須與現場 100% 吻合。</li>
<li><b>設備編號系統（Asset Tagging）</b>：設計階段即須與業主確認全廠統一的設備與閥門編碼原則（例如與 BMS 點位及 CMMS 系統一致），避免完工後出現兩套編號。</li>
</ul>
</section>

<section><h3>備品（Spare Parts）與保固條款設計原則</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>類別</th><th>規格定義重點</th><th>常見備品項目</th></tr></thead>
<tbody>
<tr><td><b>消耗性備品</b></td><td>明確寫出應供應之期間（例如 1 年或 2 年份用量 <span class="tag">依案場</span>）</td><td>初/中效濾網、皮帶、墊片、水處理藥劑初期用量、保險絲</td></tr>
<tr><td><b>關鍵保險備品</b></td><td>依總安裝台數百分比（常見 5–10%，至少 1–2 組 <span class="tag">經驗值</span>）</td><td>水泵機械軸封、重要感測器（溫濕壓差）、控制器模組、電動閥執行器</td></tr>
<tr><td><b>專用工具與儀表</b></td><td>原廠維護所需之非通用工具須隨機交付</td><td>特殊規格六角/扭力工具、濾網拆卸勾、軟體通訊線與授權金鑰</td></tr>
<tr><td><b>保固起算條件</b></td><td>明確定義保固起算日（通常為「正式移交/驗收合格日」，而非設備進場日）</td><td>須包含延長保固之條件（如進場後長期閒置之保護責任歸屬）</td></tr>
</tbody></table></div>
</section>

<section><h3>常見設計與合約規劃疏漏</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>疏漏</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>合約未設定交機文件預審時程</td><td>完工前一天才交出大量錯誤文件，卡住驗收或被迫放水</td><td>合約規定實質完工前 30–60 天先送目錄與初稿審查</td></tr>
<tr><td>只寫「附原廠手冊」，未要求中文摘要與 Systems Manual</td><td>外文手冊現場技師看不懂，跨系統緊急操作無SOP</td><td>明訂緊急應變與日常操作須附繁體中文 SOP 與系統整合手冊</td></tr>
<tr><td>保固起算寫「設備交貨起算」</td><td>工期延宕時，設備還沒試車保固就快過期</td><td>約定以「系統整合測試合格並完成正式移交」日起算保固</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）、ASHRAE Guideline 4（Preparation of Operating and Maintenance Documentation for HVAC&amp;R Systems）。預審天數與備品比例為常見合約經驗值，依案場規定。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>竣工圖與設備清冊審查清單</h3>
<p>業主審查交機文件時，切忌僅清點「有沒有交」，必須抽查內容與現場、型錄及測試報告是否一致。</p>
<ul class="chk">
<li>圖面涵蓋所有設計變更（RFI、DCN、現場變更通知），非僅將原施工圖更名</li>
<li>設備清冊（Equipment Schedule）登載實際採購廠牌、型號、序號、容量與電氣銘牌資料</li>
<li>閥門清冊與現場閥門掛牌（Valve Tag）編號一致，標明常開（NO）/常閉（NC）狀態</li>
<li>圖面交付含可編輯檔（DWG / BIM）與目錄索引，圖號與檔案名稱規則一致</li>
</ul>
</section>

<section><h3>O&amp;M 手冊與廠商資料（Vendor Data）審查</h3>
<ul class="chk">
<li>刪除與本案無關的通用型錄頁次，或明確圈選本案實際選用之規格與選項（Options）</li>
<li>包含完整系統操作說明：正常開關機順序、冬夏季切換、備援機輪替與緊急停機程序</li>
<li>列出明確保養週期表（日/週/月/季/年）與所需耗材規格、潤滑油牌號及填充量</li>
<li>列出常見故障代碼（Alarm Code）與現場排查處置流程</li>
<li>包含控制軟體備份（PLC/DDC 程式原始碼或參數備份檔）及管理員權限清單<small>弱電與資安部分請相關專業另行審查</small></li>
</ul>
</section>

<section><h3>TAB / Cx 報告與測試紀錄核對</h3>
<ul class="chk">
<li><a href="#flowtab">TAB 報告</a>風量/水量實測值在設計容許誤差內，且所有儀器附有效校正證書</li>
<li><a href="#flowcx">L1–L5 試車紀錄</a>與 BMS 點對點（P2P）測試表均有監造、CxA 與原廠技師（如適用）親筆簽認</li>
<li>水質檢測報告（含沖洗後濁度、鐵離子、乙二醇濃度或純水電導度，依系統要求）齊備</li>
<li>無塵室案件須核對 <a href="#flowcert">ISO 14644 驗證報告</a> 之三態條件與各點數據皆合格</li>
</ul>
<div class="call tip"><b>實務抽查技巧</b>抽查 3–5 台主要設備，比對「O&amp;M 手冊型號」、「竣工圖標示位置」、「現場銘牌照片」與「Cx 報告序號」四者是否完全一致，最容易抓出複製貼上造假的文件。</div>
</section>

<section><h3>常見缺漏與審查意見範例（業主口吻）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例</th></tr></thead>
<tbody>
<tr><td>O&amp;M 手冊直接附原廠多型號總目錄</td><td>所送 O&amp;M 手冊內含多款未採用之機型資料，請貴公司刪除無關頁次或明確標示本案實際安裝之型號、馬力及配件選項。</td></tr>
<tr><td>竣工圖未反映現場變更之管路與閥位</td><td>經現場抽查，B1 冰水泵旁通閥與竣工圖標示不符，請貴公司依現場實際配管重新繪製紅線圖並更新竣工圖後再行送審。</td></tr>
<tr><td>缺少控制程式備份與密碼</td><td>未見 DDC/PLC 控制程式備份檔及設備控制盤權限密碼清冊，請於正式移交前補齊，以利業主維運團隊後續維護。</td></tr>
<tr><td>保固書起算日與合約不符</td><td>所附保固書載明自設備進場日起算保固，與合約規定「自正式驗收合格日起算」不符，請貴公司修正並加蓋原廠及貴公司用印。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 4；業主方專案交機審查實務。</p>
</section>`,

/* ============================== 施工與準備 ============================== */
build:`
<section><h3>施工期間文件同步累積機制</h3>
<p>交機文件若等到工程末期才開始整理，往往因為人員異動、隱蔽工程已封板而無法補齊。必須在施工期間建立同步累積機制。</p>
<ol class="flow">
<li><b>設備進場建檔</b>設備到場開箱檢查時即拍照記錄銘牌序號，並將原廠 IOM 納入雲端交機資料夾</li>
<li><b>隱蔽工程留存</b>吊頂封板或管溝覆土前，拍照定位並記錄實際管線高程與走向</li>
<li><b>現場紅線圖標註</b>每週由現場工程師將設計變更（RFI/現場改管）即時以紅筆標註於施工圖</li>
<li><b>掛牌與標示施作</b>配管保溫完成後即依圖號施作管路流向貼紙、閥門吊牌與設備銘牌</li>
<li><b>單機試車彙整</b>每完成一台設備 L3 試車，即歸檔該設備之試車紀錄與保護設定表</li>
</ol>
</section>

<section><h3>紅線圖（Red-line Drawings）與設計變更追蹤</h3>
<ul>
<li>施工現場應備有一套專用「現場紅線圖（Field Red-line Set）」，任何未按原圖施作的管徑變更、閥門增減、風管繞道或電氣迴路調整，當週即須紅筆繪製並註記 RFI/DCN 編號。</li>
<li>特別注意高架地板下、天花板內等隱蔽區域，封板前須確認紅線圖已完整記錄，避免日後維運找不到關斷閥（Isolation Valve）。</li>
</ul>
</section>

<section><h3>設備銘牌、閥門標籤與管路標示核對</h3>
<ul>
<li>所有設備（冰水機、水泵、CDU、MAU、FFU 群組等）須固定永久性銘牌，標示設備編號（Asset ID）、服務區域與電源盤號。</li>
<li>閥門標籤（Valve Tag）材質須耐環境腐蝕（如不鏽鋼或雷射雕刻壓克力牌），並標示閥號與用途；高空或天花板內之閥門須於下方明顯處加貼位置指示標籤。</li>
<li>管路依標準色碼標示流體名稱與流向箭頭（例如冰水供/回水、冷卻水、TCS、製程排氣）。</li>
</ul>
<div class="call hold"><b>實質完工查驗前</b>現場設備掛牌、管路流向標示與紅線圖更新必須完成，否則業主無法在現場對應竣工圖進行功能查驗與教育訓練。</div>
</section>

<section><h3>常見施工期文件缺失與補救困難點</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>補救困難點與後果</th></tr></thead>
<tbody>
<tr><td>隱蔽管線未留照片與高程紀錄</td><td>封板後無法確認管路實際走向與檢修閥位置，日後漏水搶修需大面積拆天花板</td></tr>
<tr><td>出廠檢驗報告與材質證明遺失</td><td>管材/閥件已焊裝保溫，無法追溯來源，影響業主驗收與法規申報</td></tr>
<tr><td>未同步記錄控制器修改後之設定值</td><td>試車調機改過 PID 與保護門檻卻未紀錄，日後當機或重灌時系統無法復原</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0、Guideline 4；機電工程施工文件管理實務。</p>
</section>`,

/* ============================== 測試與交機驗收 ============================== */
test:`
<section><h3>交機驗收前置條件</h3>
<p>正式移交簽認（Handover）前，須確認下列文件與現場狀態已就緒：</p>
<ul class="chk">
<li>L1–L5 試車與 TAB 平衡測試全部完成，Critical 級別缺失已改善並複驗合格</li>
<li>交機文件包（竣工圖、O&amp;M 手冊、測試報告、保固書）初版審查意見已全數關閉</li>
<li>備品、耗材與專用工具已運抵業主指定庫房，並備妥清冊準備點交</li>
<li>教育訓練計畫（含課程大綱、講師資歷、時間地點）已經業主核可</li>
</ul>
</section>

<section><h3>業主維運團隊教育訓練</h3>
<ul>
<li><b>課堂訓練</b>：系統設計原理、設備構造、控制邏輯（SOO）、BMS 畫面操作、警報判讀與季節切換策略。</li>
<li><b>現場實機操作</b>：實際帶至機房操作手動啟停、閥門切換、過濾器清洗隔離、緊急停機與復電重啟程序。</li>
<li><b>紀錄留存</b>：訓練全程須錄影存檔，並附簽到表、教材簡報及學員測驗/問卷紀錄作為交機文件附件。</li>
</ul>
</section>

<section><h3>備品、耗材與專用工具點交</h3>
<ul class="chk">
<li>逐項核對備品型號、料號、數量與合約備品清冊一致</li>
<li>檢查備品包裝完整無受潮損壞；有保存期限之品項（如藥劑、膠條、電池）須為近期製造</li>
<li>確認電子備品（如 PLC 模組、感測器、變頻器主板）之防靜電包裝與儲放條件</li>
<li>雙方點交人於備品清冊簽認，並即時入庫貼上業主庫存標籤</li>
</ul>
</section>

<section><h3>保固起算認定與剩餘缺失清單（Punch List）控管</h3>
<ul>
<li><b>缺失分級</b>：
  <ul>
  <li><b>Critical（關鍵缺失）</b>：影響人身安全、系統無法運轉、無法達設計性能或違反法規者，<b>必須於移交前 100% 清零</b>。</li>
  <li><b>Minor（一般缺失）</b>：如局部油漆修補、標籤歪斜、文件微調等不影響運轉安全者，可列為遺留缺失清單（Punch List）並約定改善期限（常見 14–30 天 <span class="tag">經驗值</span>），同時保留對應尾款或保留款。</li>
  </ul>
</li>
<li><b>保固起算</b>：以系統正式移交證書（TOC / Acceptance Certificate）載明之合格日期為準；若因業主原因延遲部分區域移交，得採分區移交並分別起算保固。</li>
</ul>
</section>

<section><h3>正式移交簽認流程</h3>
<ol class="flow">
<li><b>文件定稿審查</b>確認所有審查意見關閉，交付規定份數之紙本與電子檔（含可編輯圖檔）</li>
<li><b>現場總檢與點交</b>業主、監造、CxA 與承包商共同確認設備狀態、備品數量與門禁鑰匙/密碼移交</li>
<li><b>教育訓練完成</b>確認課堂與實操訓練簽到及錄影檔案已歸檔</li>
<li><b>簽發移交證書</b>簽認移交清單，載明保固起迄日與剩餘 Minor Punch List 改善期限</li>
<li><b>維運接管</b>業主維運團隊正式接手日常巡檢與系統操作權限，承包商轉入保固支援角色</li>
</ol>
<p class="src">出處：ASHRAE Guideline 0、Guideline 4；工程專案管理交機驗收實務。缺失改善天數為常見合約經驗值。</p>
</section>`,

/* ============================== 維運與保固管理 ============================== */
ops:`
<section><h3>文件納入 CMMS 與設備履歷建置</h3>
<ul>
<li>交機文件不可鎖在主管辦公室書櫃裡，必須在移交後立即將設備清冊、保養週期與零件料號匯入 <b>CMMS（電腦化維護管理系統）</b>或業主資產管理平台。</li>
<li>建立每台設備的電子履歷（Asset History），包含出廠序號、試車基準數據（如新機時的泵浦電流、換熱器 Approach、過濾器初壓損），作為日後性能衰退評估的「黃金基準（Baseline）」。</li>
<li>現場機房應放置「精簡版緊急應變手冊與系統單線圖」，確保夜班人員在系統斷網時仍可快速查閱閥位與操作步驟。</li>
</ul>
</section>

<section><h3>保固期（DLP）報修與廠商響應追蹤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>管理項目</th><th>維運團隊注意事項</th></tr></thead>
<tbody>
<tr><td><b>保留保養紀錄</b></td><td>保固期間業主仍須依 O&amp;M 手冊執行日常保養並留存紀錄；若未保養導致損壞，原廠有權拒絕保固</td></tr>
<tr><td><b>報修 SLA 追蹤</b></td><td>建立保固報修台帳，記錄報修時間、廠商到場時間與修復時間，檢核是否符合合約 SLA</td></tr>
<tr><td><b>避免擅自拆改</b></td><td>保固期內設備故障應通知原廠商會同檢修；非緊急狀況下擅自拆機或修改控制參數可能導致保固失效</td></tr>
</tbody></table></div>
</section>

<section><h3>O&amp;M 手冊動態更新（變更管理 MOC）</h3>
<ul>
<li>工廠或資料中心在運轉期間常有擴充、改機、管路增設或控制邏輯優化。每次現場變更完成後，必須啟動變更管理（Management of Change, MOC）流程，同步更新竣工圖與 O&amp;M 手冊版次。</li>
<li>若未落實動態更新，幾年後的竣工圖將與現場嚴重脫節，失去參考價值。</li>
</ul>
</section>

<section><h3>保固期滿前總檢（End-of-Warranty Inspection）</h3>
<ul>
<li>在保固期滿前 1–2 個月（常見合約做法 <span class="tag">經驗值</span>），業主維運團隊應會同原廠商及監造/CxA 執行「保固期滿前總檢」。</li>
<li>檢視重點：調閱全年運轉趨勢與故障歷史、檢查季節性測試項目（例如冬季才啟動的低溫控制或夏季滿載散熱）、確認所有保固報修案件已徹底根除而非暫時繞道處理。</li>
<li>總檢缺失改善完成後，始簽認保固期滿證明並退還保固保證金。</li>
</ul>
<p class="src">出處：ASHRAE Guideline 4；ASHRAE/ACCA Standard 180（Commercial Building HVAC Maintenance）；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。</p>
</section>`
});
