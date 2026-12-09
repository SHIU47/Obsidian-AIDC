---
title: Commissioning L1–L5 · Hold Point · 假負載
---

## [原理] 在 Commissioning L1–L5 架構中，什麼是「Hold Point（停檢點）」？
level: 1
- [ ] 設備原廠建議的定期保養與更換耗材日期
- [x] 上一階段查驗與文件未經簽認合格前，禁止進入下一級測試的強制把關點
- [ ] 假負載測試結束後冷卻設備的靜置等待時間
- [ ] 水泵停止運轉時管網內測得的靜揚程數值
> **正解 B**：Hold Point（停檢點）用於防止工程趕工跳級測試（例如管路未沖洗完成即送電啟動水泵或 CDU），必須由 CxA 與業主代表簽認前一階段合格後才能放行下一階段。
> 定期保養日期屬於維運階段 O&M 計畫（A 錯）；測試後冷卻等待時間與靜揚程數值皆非階段管制閘門定義（C、D 錯）。
> 出處：ASHRAE Guideline 0；Commissioning L1–L5 管制架構。

## [原理] Commissioning 各階段中，驗證「市電斷電（Pull-the-Plug）→ 發電機啟動 → 冰水機重啟與蓄冷槽接續」跨專業聯動的屬於哪一級？
level: 1
- [ ] L1 出廠測試（FAT）
- [ ] L3 單機啟動（Start-up）
- [ ] L4 功能性能測試（FPT）
- [x] L5 整合系統測試（IST）
> **正解 D**：L5 IST（Integrated Systems Testing）將電力（UPS、發電機、ATS）、空調、液冷與消防等全廠系統整合，執行真實斷電與極端故障模擬以驗證連續冷卻韌性。
> L1 FAT 僅在工廠測試台驗證單機（A 錯）；L3 Start-up 聚焦單機首次送電與 TAB 平衡（B 錯）；L4 FPT 驗證單一子系統的功能與自動控制邏輯，不涉及全廠雙迴路市電切斷連動（C 錯）。
> 出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1。

## [原理] 下圖為 Commissioning L1 至 L5 階段流程與 Hold Point（HP）示意圖。關於圖中「HP2」停檢點，下列何者是放行進入下一階段（L3）的必要條件？
level: 2
```svg
<svg viewBox="0 0 640 160" role="img" aria-label="Commissioning L1 至 L5 階段流程與 Hold Point 示意圖">
  <rect x="0" y="0" width="640" height="160" fill="var(--bg)"/>
  <rect x="18" y="38" width="96" height="54" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="66" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">L1</text>
  <text x="66" y="80" text-anchor="middle" font-size="12" fill="var(--mute)">FAT 出廠</text>
  <line x1="114" y1="65" x2="146" y2="65" stroke="var(--mute)" stroke-width="2"/>
  <polygon points="130,45 142,65 130,85 118,65" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="130" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">HP1</text>

  <rect x="146" y="38" width="96" height="54" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="194" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">L2</text>
  <text x="194" y="80" text-anchor="middle" font-size="12" fill="var(--mute)">IVC 查驗</text>
  <line x1="242" y1="65" x2="274" y2="65" stroke="var(--mute)" stroke-width="2"/>
  <polygon points="258,45 270,65 258,85 246,65" fill="var(--hot)" stroke="var(--hot)" stroke-width="2"/>
  <text x="258" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">HP2</text>

  <rect x="274" y="38" width="96" height="54" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="322" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">L3</text>
  <text x="322" y="80" text-anchor="middle" font-size="12" fill="var(--mute)">單機啟動</text>
  <line x1="370" y1="65" x2="402" y2="65" stroke="var(--mute)" stroke-width="2"/>
  <polygon points="386,45 398,65 386,85 374,65" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="386" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">HP3</text>

  <rect x="402" y="38" width="96" height="54" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="450" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">L4</text>
  <text x="450" y="80" text-anchor="middle" font-size="12" fill="var(--mute)">FPT 功能</text>
  <line x1="498" y1="65" x2="530" y2="65" stroke="var(--mute)" stroke-width="2"/>
  <polygon points="514,45 526,65 514,85 502,65" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="514" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">HP4</text>

  <rect x="530" y="38" width="92" height="54" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="576" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">L5</text>
  <text x="576" y="80" text-anchor="middle" font-size="12" fill="var(--mute)">IST 整合</text>

  <text x="320" y="132" text-anchor="middle" font-size="12" fill="var(--mute)">菱形為強制 Hold Point：前一階段未簽認合格不得進入下一階段</text>
</svg>
```
- [ ] 全系統 TAB 風水量平衡最終報告已核可且關鍵偏差消除
- [x] L2 靜態安裝查驗表（Red-Tag Checklists）100% 簽認且管路試壓沖洗清網完成
- [ ] L4 子系統 FPT 測試腳本通過且 BMS 假警報清零
- [ ] 設備已於工廠測試台完成性能曲線驗證並核發裝運放行通知
> **正解 B**：HP2 位於 L2（靜態安裝查驗）與 L3（單機啟動）之間，須確認 L2 Checklists 100% 完成、管路試壓沖洗與過濾器清洗完畢、安全連鎖就緒並解除 Red-Tag，始准送電啟動。
> A 為 HP3（L3 進入 L4）的門檻；C 為 HP4（L4 進入 L5）的門檻；D 為 HP1（L1 放行出貨）的門檻。
> 出處：ASHRAE Guideline 0；Commissioning L1–L5 階段門檻實務。

## [原理] 依 ASHRAE Guideline 0，為何「Issues Log（缺失追蹤表）」必須採 Class A / B / C 三級管理而非只做口頭交代？
level: 2
- [ ] 為了減少測試期間需要填寫的文件頁數
- [x] 避免問題被趕工進度掩蓋，並強制影響安全、備援或核心冷力的 Class A 缺失歸零後才放行 Hold Point
- [ ] 讓施工廠商可以自行決定將嚴重缺失延後到保固期滿再修
- [ ] 僅用來統計包商的加班工時與請款進度
> **正解 B**：Issues Log 採透明三級管理，Class A（影響人身安全、備援切換、核心冷力或控制邏輯）未 100% 關閉前禁止簽認該階段 Hold Point，可有效防止問題累積至 L5 爆發重工。
> 登錄缺失會增加文件可追溯性而非減少頁數（A 錯）；Class A 缺失嚴禁延後至移交後（C 錯）；Issues Log 用於工程品質追蹤而非工時統計（D 錯）。
> 出處：ASHRAE Guideline 0；業主方現場 Cx 管理實務。

## [設計] 依 ASHRAE Guideline 0，Commissioning 工作最早應在什麼階段介入？
level: 1
- [ ] 設備全部安裝完成準備送電啟動前
- [x] 專案定義與設計階段（建立 OPR 業主需求與審查 BOD 設計基礎、預留可測試性）
- [ ] 僅在 L5 整合系統測試當週進場見證
- [ ] 建築取得使用執照後之保固期內
> **正解 B**：Cx 始於專案定義階段，業主須透過 BOD 將抽象的 OPR 轉譯為可量測、有 Pass/Fail 門檻的驗收指標，並確保假負載介面、分期隔離閥與 SOO 邏輯納入設計。
> 若拖到安裝完成前、L5 當週或保固期才介入，假負載接管與分期隔離已無法低成本補救（A、C、D 錯）。
> 出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1。

## [設計] 計算題：某資料中心機房設計 IT 負載為 2,000 kW，L5 執行 75% 負載測試（1,500 kW），空氣側設計溫差 ΔT_air = 12 K，依空氣顯熱公式 Q [kW] = 1.21 × V [m³/s] × ΔT [K]，所需對應總風量約為多少 m³/s？
level: 2
answer: 103.3 ± 2 m³/s
> **正解**：依空氣顯熱公式 Q [kW] = 1.21 × V [m³/s] × ΔT [K]，將 Q = 1,500 kW、ΔT = 12 K 代入：V = 1,500 / (1.21 × 12) = 1,500 / 14.52 ≈ **103.31 m³/s**（約 371,916 m³/h）。
> 出處：ASHRAE Handbook—Fundamentals；本系統 L4/L5 假負載配置計算機公式。

## [設計] 大型資料中心採分期（Phase 1 / Phase 2）建置時，設計階段針對冰水與液冷管網介面應採取何種措施以利分期 Cx？
level: 2
- [ ] 一期與二期管路直接焊接貫通，待二期施工時再全棟停水切管
- [x] 在分期介面設置雙隔離閥加中間洩水閥（Double Block and Bleed）或實體盲板法蘭
- [ ] 僅需在設計圖面標註「二期預留位置」文字即可，不需設閥
- [ ] 在分期介面僅安裝單顆蝶閥，並要求一期水泵在二期試壓時停機
> **正解 B**：Double Block and Bleed（串聯雙隔離閥＋中間洩水閥）或實體盲板法蘭可提供可靠物理隔離，確保一期 L5 測試或營運時，二期試壓與化學沖洗不會漏水或污染一期水質。
> 直接焊死須停水切管影響營運（A 錯）；無閥僅標文字無法隔離（C 錯）；單顆蝶閥內漏風險高，二期試壓水極易滲入一期管網引發事故（D 錯）。
> 出處：業主方資料中心分期施工設計審查實務。

## [送審] 業主與 CxA 審查承包商提送的「L4 FPT 功能測試腳本（Test Scripts）」與「L5 IST 程序書」時，下列哪些審查要求是正確的？（複選）
level: 3
- [x] 每份 L4 腳本須具備前置條件、逐條操作步驟、預期反應與量化合格門檻，不可只寫「運轉正常」
- [x] 必須納入異常與故障工況（如感測器斷線、通訊中斷、單機跳脫接管與斷電復歸）
- [ ] 只要已取得 L3 原廠 Start-up 報告，L4 FPT 腳本可全面免除並直接進入 L5
- [x] L5 IST 斷電測試程序書必須事先核可 Cause & Effect 連動矩陣與 Abort Criteria（測試中止準則）
- [ ] 輔助驗證儀器的校正證書可待全案驗收完成後再補附，開測前不需審查
> **正解 A、B、D**：L4 FPT 腳本須具四要素並量化門檻（A 對），且核心價值在於驗證故障切換與異常韌性（B 對）；L5 Pull-the-Plug 具高風險，開測前必備 Cause & Effect 矩陣與 Abort Criteria（D 對）。
> L3 Start-up 僅測單機啟動，無法取代子系統邏輯與 PID 驗證（C 錯）；無有效校正證書的儀器所測數據無效，開測前即須審查（E 錯）。
> 出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；業主方 Cx 送審審查實務。

## [送審] 審查 L5 IST 整合測試計畫書時，為何必須要求承包商附上「Abort Criteria（測試中止準則）」？
level: 2
- [ ] 為了讓現場工程師可以提早下班縮短測試時數
- [x] 斷電與滿載測試具高風險，須事先明訂設備溫度、壓力、UPS 電量或安全達何種紅線時立即中止測試並復歸保護
- [ ] 因為緊急發電機依規範不允許連續運轉超過 5 分鐘
- [ ] 用於計算承包商在假日進行測試的加班費率
> **正解 B**：Pull-the-Plug 全廠斷電與滿載燒機涉及真實電力切換與高熱負載，事前定義 Abort Criteria 與緊急卸載復歸步驟，是防止設備損毀與保障人員安全的必要措施。
> A、D 與測試安全無關；發電機在供油充足下可長期連續運轉，並非限 5 分鐘（C 錯）。
> 出處：ASHRAE Guideline 0；業主方 L5 IST 審查實務。

## [送審] 下圖為某機房 L4/L5 送審的「風冷假負載（Load Bank）平面佈置圖」，業主審查時發現圖中存在明顯氣流短路與過熱風險。請問下列哪一項最可能是該圖應退件修正的主因？
level: 2
```svg
<svg viewBox="0 0 600 280" role="img" aria-label="某機房假負載平面佈置與氣流方向審查示意圖">
  <rect x="0" y="0" width="600" height="280" fill="var(--bg)"/>
  <!-- CRAH -->
  <rect x="24" y="40" width="84" height="200" rx="6" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="66" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="var(--cold)">CRAH</text>
  <text x="66" y="156" text-anchor="middle" font-size="12" fill="var(--mute)">送風至冷通道</text>
  <path d="M108 90 H170 M108 190 H170" stroke="var(--cold)" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="140" y="82" text-anchor="middle" font-size="12" fill="var(--cold)">冷風 →</text>

  <!-- 機櫃列 -->
  <rect x="180" y="34" width="160" height="36" rx="4" fill="var(--panel)" stroke="var(--line)" stroke-width="1.6"/>
  <text x="260" y="57" text-anchor="middle" font-size="12" fill="var(--ink)">假負載 1（進風朝冷通道）</text>

  <rect x="180" y="120" width="160" height="36" rx="4" fill="var(--panel)" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="260" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">假負載 2（進排風反向）</text>

  <rect x="180" y="206" width="160" height="36" rx="4" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="260" y="229" text-anchor="middle" font-size="12" fill="var(--warn)">預留機位（未裝盲板）</text>

  <!-- 氣流短路示意 -->
  <path d="M180 138 C140 138 140 85 180 56" fill="none" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="142" y="122" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">熱風直吹</text>
  <text x="142" y="138" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">冷通道</text>

  <!-- 熱通道 -->
  <rect x="380" y="34" width="190" height="208" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="475" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">熱通道（Hot Aisle）</text>
  <text x="475" y="154" text-anchor="middle" font-size="12" fill="var(--mute)">排風回流至 CRAH 頂部</text>
</svg>
```
- [ ] CRAH 送風方向朝向機櫃列左側的冷通道
- [x] 假負載 2 進排風方向反置將熱風排入冷通道，且預留機位未裝設臨時盲板
- [ ] 熱通道集中於機櫃列右側並回流至 CRAH 頂部
- [ ] 假負載沿機櫃列分散擺放而非全部堆在單一角落
> **正解 B**：風冷假負載進風面必須朝向冷通道、排風面朝向熱通道，且機櫃列空位須裝設臨時盲板。圖中假負載 2 反向排熱至冷通道且預留機位缺盲板，會造成嚴重短路回風（Short-circuiting）與局部進風超溫跳機。
> CRAH 送冷風至冷通道、熱通道回流至頂部回風、假負載分散擺放均為正確設計（A、C、D 錯）。
> 出處：本系統 Commissioning 假負載佈置審查對照；ASHRAE TC 9.9。

## [施工] 現場執行 L2 靜態安裝查驗（IVC / Red-Tag Checklists）時，下列哪一項必須在進入 L3 單機啟動送電前完成？
level: 1
- [ ] L5 全廠雙迴路斷電與復電整合測試報告簽認
- [x] 管路試壓與沖洗完成、Y 型過濾器清洗、設備水平與獨立支撐確認及安全連鎖就緒
- [ ] 機房完成一年四季的季節性延後測試（Seasonal Cx）
- [ ] 拆除所有假負載設備與臨時測試配電盤
> **正解 B**：L2 IVC 是確保設備安全且正確安裝完成的靜態關卡，未完成試壓沖洗清網、配管獨立支撐或安全連鎖即送電啟動，極易造成葉輪打傷、板熱堵塞或軸封燒毀。
> L5 測試與假負載拆除均在 L3 之後（A、D 錯）；Seasonal Cx 則於交機後首個異季執行（C 錯）。
> 出處：ASHRAE Guideline 0；L1–L3 預試連鎖規範。

## [施工] 現場執行 L2 IVC 靜態查驗時，下列哪些施工細節屬於必須核對的項目，否則將在 L3/L4 引發設備故障或控制震盪？（複選）
level: 3
- [x] 水管測溫套管（Thermowell）是否已注入導熱介質（導熱膏）
- [x] 設備配管是否設有獨立吊架支撐，避免管重壓迫設備法蘭
- [ ] 假負載電纜是否已從永久配電盤全面拆除退場
- [x] 急停按鈕（EMO）、漏液偵測線與安全閥排洩管是否就緒
- [ ] 冰水主機是否已完成 L5 滿載 24 小時燒機測試
> **正解 A、B、D**：套管未注導熱膏會導致水溫量測滯後或偏差 1–2 K，造成群控誤動作與 PID 震盪（A 對）；配管須獨立支撐以免拉傷設備法蘭與破壞對心（B 對）；安全連鎖（EMO、漏液、安全閥排洩管）須於送電前就緒（D 對）。
> C 與 E 皆非 L2 送電前查驗項目（此時尚未開始 L3/L4/L5 測試）。
> 出處：業主方現場 Cx 管理與 L2 靜態查驗實務。

## [施工] 施工階段關於「Cx Issues Log（缺失追蹤表）」的正確管理方式為何？
level: 2
- [ ] 由監造口頭提醒施工人員改善即可，不需建立書面紀錄
- [x] 即時登錄缺失等級、照片、責任廠商與期限，Class A 缺失未關閉前不得簽認該階段 Hold Point
- [ ] 等到 L5 IST 全部測試結束後，再將剩餘問題一次寫進結案會議紀錄
- [ ] 只記錄冰水機與水泵等空調設備缺失，控制與電氣介面不需列管
> **正解 B**：所有 L1–L5 發現之異常皆須登錄 Issues Log 並分 Class A/B/C 三級追蹤；Class A 缺失未 100% 關閉前不得解除 Hold Point，確保問題透明不累積。
> 口頭交代、事後補記或排除跨專業介面，皆會導致問題在 L5 集中爆發並造成嚴重延誤（A、C、D 錯）。
> 出處：ASHRAE Guideline 0；Cx Issues Log 三級管理實務。

# 題組：某資料中心 L5 全廠雙迴路斷電與滿載燒機測試（以下 4 題共用此情境）
某高密度 AI 資料中心（設計 IT 負載 2,000 kW）已完成 L4 FPT 簽認並解除 HP4，準備執行 L5 IST 全廠雙迴路斷電測試（Pull-the-Plug）與液冷假負載滿載燒機。下圖為本次斷電測試之典型時間軸與蓄冷放冷銜接示意。
```svg
<svg viewBox="0 0 640 200" role="img" aria-label="某資料中心全廠雙迴路斷電與蓄冷放冷時間軸示意圖">
  <rect x="0" y="0" width="640" height="200" fill="var(--bg)"/>
  <line x1="40" y1="75" x2="600" y2="75" stroke="var(--line)" stroke-width="2.5"/>
  <!-- 節點 -->
  <circle cx="70" cy="75" r="7" fill="var(--hot)"/>
  <text x="70" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">T = 0 s</text>
  <text x="70" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">雙迴路斷電</text>
  <text x="70" y="119" text-anchor="middle" font-size="12" fill="var(--mute)">UPS 撐核心</text>

  <circle cx="195" cy="75" r="7" fill="var(--warn)"/>
  <text x="195" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">10–30 s</text>
  <text x="195" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">發電機併聯</text>
  <text x="195" y="119" text-anchor="middle" font-size="12" fill="var(--mute)">ATS 切換完成</text>

  <circle cx="325" cy="75" r="7" fill="var(--cold)"/>
  <text x="325" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">30 s+</text>
  <text x="325" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">TES 放冷</text>
  <text x="325" y="119" text-anchor="middle" font-size="12" fill="var(--mute)">接續冷量空窗</text>

  <circle cx="455" cy="75" r="7" fill="var(--brand)"/>
  <text x="455" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">1–5 min</text>
  <text x="455" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">步階重啟</text>
  <text x="455" y="119" text-anchor="middle" font-size="12" fill="var(--mute)">冰機快重啟</text>

  <circle cx="570" cy="75" r="7" fill="var(--ok)"/>
  <text x="570" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">+15–30 m</text>
  <text x="570" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">溫穩復電</text>
  <text x="570" y="119" text-anchor="middle" font-size="12" fill="var(--mute)">TES 視策略回充</text>

  <rect x="70" y="144" width="500" height="34" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="320" y="166" text-anchor="middle" font-size="12" fill="var(--ink)">BMS 高頻 Trend Log 採樣設定：10–30 秒/筆（捕捉溫度過衝與壓力突波）</text>
</svg>
```

## [試車] 依上圖時間軸，在發電機母線穩定進入「1–5 min 步階重啟（Load Stepping）」階段時，EMS/BMS 啟動冰水機房設備的正確電力步階順序為何？
level: 2
- [ ] 先啟動冰水機壓縮機 → 再啟動冰水泵 → 最後啟動冷卻水泵與水塔風機
- [x] 先啟動冷卻水泵與水塔風機 → 再啟動冰水泵 → 最後逐台啟動冰水機
- [ ] 所有冰水機、水泵與水塔風機於同一秒同時全壓啟動
- [ ] 先啟動照明與辦公區空調 → 再啟動冰水機 → 最後啟動冷卻水塔
> **正解 B**：發電機步階加載須先建立水側循環流量（冷卻水側與冰水側）並確認水流開關/壓差正常，再逐台啟動冰水機，才能避免發電機瞬間過載或冰機因無流量保護（Low Flow）跳脫。
> 先開冰機再開水泵會立即低流量或高壓跳機（A 錯）；全數同時啟動會造成發電機突波過載跳脫（C 錯）；非關鍵負載不應優先於製冷核心（D 錯）。
> 出處：ASHRAE Guideline 0；資料中心 Pull-the-Plug 步階重啟實務。

## [試車] 計算題：若上述機房先以 75% 負載（1,500 kW）進行液冷假負載車（Liquid Load Bank）測試，水側設計溫差 ΔT_w = 8 K，依水側熱量公式 Q [kW] = 1.163 × V [m³/h] × ΔT [K]，所需水側循環流量約為多少 m³/h？
level: 2
answer: 161.2 ± 2 m³/h
> **正解**：依水側熱量公式 Q [kW] = 1.163 × V [m³/h] × ΔT [K]，將 Q = 1,500 kW、ΔT_w = 8 K 代入：V = 1,500 / (1.163 × 8) = 1,500 / 9.304 ≈ **161.22 m³/h**。
> 出處：工程基準水側熱量公式；本系統 L4/L5 假負載配置計算機。

## [試車] 計算題：承上，該機房後續擴增至 3,000 kW 滿載熱負載燒機測試，現場調度每台額定 250 kW 的電熱假負載（PF ≈ 1.0）連續運轉 8 小時。請問測試期間假負載總消耗電能為多少 kWh？
level: 3
answer: 24000 ± 100 kWh
> **正解**：所需假負載台數 = 3,000 / 250 = 12 台；連續運轉 8 小時之總消耗電能 = 3,000 kW × 8 hr = **24,000 kWh**。
> 出處：本系統 L4/L5 假負載配置計算機；L5 IST 燒機測試實務。

## [試車] 執行上述 Pull-the-Plug 測試時，蓄冷槽（TES）設計為滿載支撐 10 分鐘，而承包商提議「斷電 2 分鐘確認發電機併聯正常後就手動恢復市電」。業主方為何應拒絕此作法？
level: 3
- [ ] 因為發電機運轉未滿 10 分鐘會導致柴油引擎永久卡死
- [x] 僅測 2 分鐘無法驗證蓄冷槽真實放冷極限，也無法確認冰水機完成快重啟並 100% 接管冷量，易掩蓋冷量斷層風險
- [ ] 因為 BMS 高頻 Trend Log 需要至少 1 小時才會開始存檔
- [ ] 因為市電恢復開關在斷電後 2 分鐘內無法機械閉合
> **正解 B**：蓄冷槽與冰機快重啟的銜接驗證必須讓蓄冷槽真實放冷，直到冰水機完成步階重啟且 100% 接管冷負載、供水溫度回穩為止，並搭配 10–30 秒高頻波形判讀最大過衝。
> 柴油引擎短時測試不會卡死（A 錯）；BMS 採樣設定即可紀錄，不需等 1 小時（C 錯）；市電開關無 2 分鐘機械閉鎖限制（D 錯）。
> 出處：本系統 L5 Pull-the-Plug 蓄冷放冷驗算提醒。

# /題組

## [維運] 若資料中心在夏季交機完成 L5 IST，為何實務上仍常要求在冬季執行「Seasonal Cx（季節性補測）」？
level: 1
- [ ] 因為夏季電費費率較高，將測試延到冬季執行比較節省電費
- [x] 夏季無法在低外氣濕球溫度下，實測水側自然冷卻（Free Cooling）切換邏輯與冬季低冷卻水溫防凍控制
- [ ] 因為冬季機房 IT 設備發熱量會自動歸零，不需冰水機運轉
- [ ] 因為所有 BMS 溫度感測器在冬季都會自動歸零校準
> **正解 B**：自然冷卻板熱切換的遲滯區間（Deadband）、閥門切換平順度與冬季低溫防凍保護，無法在夏季高濕球環境下真實重現，必須列入 Seasonal Testing 清單並於首個冬季補測。
> A、C、D 皆非季節性補測的物理與工程原因。
> 出處：ASHRAE Guideline 0；ASHRAE Handbook—HVAC Applications「Cx」。

## [維運] 計算題：某資料中心設計 IT 負載為 4,000 kW，Day-1 基準測試測得滿載 PUE = 1.28；營運一年後進行 Ongoing Cx 檢核，發現同 IT 負載下全廠總電表實測為 5,440 kW。請問目前系統相比 Day-1 基準，額外多消耗了多少 kW 的非 IT 電力？
level: 3
answer: 320 ± 5 kW
> **正解**：Day-1 基準總耗電 = IT 負載 × PUE = 4,000 × 1.28 = 5,120 kW。目前實測總耗電為 5,440 kW（實測 PUE = 5,440 / 4,000 = 1.36），額外多消耗之非 IT 電力 = 5,440 - 5,120 = **320 kW**。
> 出處：ISO/IEC 30134-2（PUE 定義）；Ongoing Cx 基準線比對實務。

## [維運] L5 IST 測試完成並移交維運團隊後，若接管初期發現水泵長期全速運轉且部分支管無流量，維運人員最應優先檢查哪兩項 Cx 遺留問題？
level: 2
- [ ] L1 出廠測試台的編號與油漆廠牌
- [x] BMS 是否仍殘留測試期間的手動強制覆寫（Override）未復原，以及假負載臨時盲板是否尚未拆除
- [ ] 假負載設備的租賃合約到期日與發票號碼
- [ ] 機房建築外觀帷幕牆的清潔保養週期
> **正解 B**：L4/L5 測試時工程師常在 BMS 手動鎖定設備頻率或閥位，若未全數 Release to Auto 會導致長期全速耗電；若未依 L5 復原檢查表見證拆除假負載臨時盲板，則會造成局部支管無流量過熱。
> A、C、D 均與系統自動控制失效及支管無流量無關。
> 出處：本系統 Cx 結案接管遺留問題對策表；ASHRAE Guideline 0。
