---
title: 無塵室驗證 ISO 14644
---

## [原理] 關於 ISO 14644-1:2015 與 1999 舊版在分級驗證上的最大差異，下列何者正確？
level: 1
- [ ] 2015 版改為一律以 √A 計算最小採樣點數
- [x] 2015 版改用面積查表法決定採樣點數（>1,000 m² 才用公式），且取消 95% UCL 計算，改為每一點皆須合格
- [ ] 2015 版不再規定單點最小採樣體積 V_s 與採樣時間下限
- [ ] 2015 版取消了 As-Built、At-Rest、Operational 三態分類
> **正解 B**：ISO 14644-1:2015 針對 A ≤ 1,000 m² 採 Table A.1 查表法（A > 1,000 m² 採 ⌈27×(A/1,000)⌉），並取消舊版 95% 上信賴限（UCL），強制規定「每一個採樣點」平均值皆不可超過等級上限。
> √A 是 1999 舊版做法（A 錯）；2015 版仍嚴格規定 V_s 公式與 ≥ 2 L / ≥ 1 分鐘下限（C 錯）；三態佔用狀態分類仍保留於標準中（D 錯）。
> 出處：ISO 14644-1:2015。

## [原理] 無塵室三態（Occupancy States）中，若「製程機台已安裝就位且依合約運轉（含局部排氣），但無操作人員在場」，稱為哪一態？
level: 1
- [ ] As-Built（空態）
- [x] At-Rest（靜態）
- [ ] Operational（動態）
- [ ] Pre-Cleaning（預清潔態）
> **正解 B**：As-Built（空態）無機台無人員，多用於 MEP 統包完工驗收；**At-Rest（靜態）** 有機台與局部排氣待機運轉但無人員，是業主廠務接管最關鍵基準；Operational（動態）則有機台且有人員依 SOP 量產作業。
> A、C 定義與題意不符；D 並非 ISO 14644-1 定義之佔用狀態。
> 出處：ISO 14644-1:2015；本系統無塵室三態權責切分。

## [原理] 下圖為 ISO 14644-1:2015 與 1999 舊版在不同無塵室面積下之最小採樣點數 N_L 比較圖。當面積為 400 m² 時，依 2015 現行版與 1999 舊版比較，下列敘述何者正確？
level: 2
```svg
<svg viewBox="0 0 600 260" role="img" aria-label="ISO 14644-1 2015版與1999版最小採樣點數對比示意圖">
  <rect x="0" y="0" width="600" height="260" fill="var(--bg)"/>
  <path d="M70 30V205H560" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <!-- 橫軸刻度 -->
  <text x="120" y="224" text-anchor="middle" font-size="12" fill="var(--mute)">120 m²</text>
  <text x="240" y="224" text-anchor="middle" font-size="12" fill="var(--mute)">400 m²</text>
  <text x="380" y="224" text-anchor="middle" font-size="12" fill="var(--mute)">1,000 m²</text>
  <text x="510" y="224" text-anchor="middle" font-size="12" fill="var(--mute)">1,500 m²</text>
  <text x="315" y="246" text-anchor="middle" font-size="12" fill="var(--ink)">無塵室獨立分區面積 A (m²)</text>
  <text x="22" y="118" text-anchor="middle" font-size="12" fill="var(--ink)" transform="rotate(-90 22 118)">最小採樣點數 NL</text>

  <!-- 2015 版曲線 (高) -->
  <polyline points="120,140 240,120 380,113 510,65" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <circle cx="120" cy="140" r="4.5" fill="var(--hot)"/>
  <circle cx="240" cy="120" r="4.5" fill="var(--hot)"/>
  <circle cx="380" cy="113" r="4.5" fill="var(--hot)"/>
  <circle cx="510" cy="65" r="4.5" fill="var(--hot)"/>
  <text x="516" y="60" font-size="12" font-weight="700" fill="var(--hot)">2015 版 (Table A.1 / 公式)</text>

  <!-- 1999 版曲線 (低) -->
  <polyline points="120,168 240,137 380,96 510,72" fill="none" stroke="var(--cold)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <circle cx="120" cy="168" r="4.5" fill="var(--cold)"/>
  <circle cx="240" cy="137" r="4.5" fill="var(--cold)"/>
  <circle cx="380" cy="96" r="4.5" fill="var(--cold)"/>
  <circle cx="510" cy="72" r="4.5" fill="var(--cold)"/>
  <text x="516" y="88" font-size="12" font-weight="700" fill="var(--cold)">1999 版 (⌈√A⌉)</text>

  <text x="240" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">400 m² 區間</text>
</svg>
```
- [ ] 兩版在 400 m² 時所需採樣點數完全相同，皆為 20 點
- [x] 2015 版查 Table A.1 所需點數多於 1999 版（25 點 vs. 20 點），且不可再用 95% UCL 統計放水
- [ ] 2015 版點數少於 1999 版，以降低驗證時間與費用
- [ ] 1999 版在 120 m² 至 400 m² 區間均採用 27 點固定值
> **正解 B**：依 ISO 14644-1:2015 Table A.1，面積落在 352 < A ≤ 436 m² 時最小採樣點數 N_L = 25 點；而 1999 舊版採 ⌈√400⌉ = 20 點，且 2015 版全面取消 95% UCL。
> 兩版點數並不相同（A 錯）；2015 版在 100–900 m² 區間多半高於舊版而非減少（C 錯）；27 點是 2015 版 1,000 m² 的對應值，非 1999 版（D 錯）。
> 出處：ISO 14644-1:2015 Table A.1 與 1999 版對照。

## [原理] 依 ISO 14644-1:2015 Table 1 分級標準，若某潔淨室定為「ISO 5」且僅依常規分級粒徑進行驗證，下列哪一項粒徑並未列於 Table 1 之常規濃度上限表中？
level: 1
- [ ] ≥ 0.1 μm（上限 100,000 particles/m³）
- [ ] ≥ 0.3 μm（上限 10,200 particles/m³）
- [ ] ≥ 0.5 μm（上限 3,520 particles/m³）
- [x] ≥ 5.0 μm（Table 1 未列常規上限，若有需求須另行指定 M 描述符）
> **正解 D**：ISO 14644-1:2015 Table 1 中，ISO 3–5 僅規範 ≥ 0.1 至 ≥ 1.0 μm，未對 ≥ 5.0 μm 訂定常規濃度上限（因濃度極低不易採集具統計意義之樣本），若有大微粒管控需求可另行指定巨微粒描述符（M descriptor）。
> A、B、C 均為 ISO 5 在 Table 1 中明確列出的常規分級粒徑與上限值。
> 出處：ISO 14644-1:2015 Table 1。

## [設計] 計算題：依 ISO 14644-1:2015，某單一分區無塵室面積為 1,500 m²，其最小採樣點數 N_L 應為多少點？
level: 2
answer: 41 ± 0 點
> **正解**：當單一分區面積 A > 1,000 m² 時，ISO 14644-1:2015 規定採大面積公式計算（無條件進位）：N_L = ⌈27 × (A / 1,000)⌉ = ⌈27 × (1,500 / 1,000)⌉ = ⌈40.5⌉ = **41 點**。
> 出處：ISO 14644-1:2015 Annex A。

## [設計] 計算題：某 ISO 5 無塵室進行驗證，目標最大考量粒徑為 ≥ 0.5 μm（上限 C_{n,m} = 3,520 particles/m³），依公式 V_s = (20 / C_{n,m}) × 1,000 計算，單點最小採樣體積 V_s 理論值約為多少公升（L）？
level: 2
answer: 5.68 ± 0.1 L
> **正解**：依公式 V_s = (20 / C_{n,m}) × 1,000 [L]，代入 C_{n,m} = 3,520 particles/m³：V_s = (20 / 3,520) × 1,000 ≈ **5.68 L**（已大於標準下限 2 L；若使用 1 CFM = 28.3 L/min 計數器，單點仍須採樣至少 1 分鐘）。
> 出處：ISO 14644-1:2015；本系統單點最小採樣體積檢核。

## [設計] 設計階段規劃 FFU 滿佈天花板系統的 HEPA/ULPA 洩漏測試時，下列哪項預留最重要？
level: 2
- [ ] 取消所有微壓差計與測壓孔以節省天花板空間
- [x] 預留 Plenum 上游氣膠發煙口與均勻混合之上游濃度取樣口（C_up Sampling Port），且高階 ULPA 案場改用 DEHS 或 DPC 法
- [ ] 在每片 HEPA 下方永久裝設固定式粒子計數器
- [ ] 將高架地板開孔率全面降為 0% 以提高正壓
> **正解 B**：執行氣膠光度計掃描必須量測穩定的上游 100% 基準濃度 C_up（均勻度 ±15% 內），未預留發煙口與 C_up 取樣口將迫使現場拆盲板破壞氣密；另 ULPA 案場禁用油性 PAO 以防污染晶圓或鏡片。
> 取消壓差計會無法確認壓差梯度（A 錯）；每片 HEPA 裝 OPC 不切實際（C 錯）；高架地板開孔率為 0% 將阻斷回風路徑（D 錯）。
> 出處：ISO 14644-3:2019；本系統無塵室設計規劃實務。

## [送審] 業主審查第三方驗證機構提送的「無塵室驗證計畫書（Validation Protocol）」時，下列哪些情形應立即退回補正？（複選）
level: 3
- [x] 計畫書將同一相連潔淨區人為拆分成多個小分區，或引用 1999 版 95% UCL 計算合格與否
- [x] 粒子計數器（OPC）校正證書已過期，或未附現場零計數（Zero Count）測試程序
- [ ] 規定高階無塵室使用 1 CFM 計數器且採樣軟管長度限制在 ≤ 1.0–1.5 m
- [x] 僅寫「HEPA 洩漏以矽利康修補」，未載明單片總修補面積上限（如 ≤ 3% 或零修補）
- [ ] 明確將 ISO 14644-3 測試順序排在微粒計數之前完成 TAB 與 HEPA 掃描
> **正解 A、B、D**：嚴禁人為拆小分區減點數或沿用 1999 版 95% UCL（A 應退）；過期校正儀器數據無效且須測 Zero Count（B 應退）；未訂 HEPA 修補面積上限會導致整片破損濾網被大量塗膠蒙混過關（D 應退）。
> 限制軟管 ≤ 1–1.5 m 可防大微粒沉降（C 正確）；先 TAB 與 HEPA 掃描再測微粒為法定正確順序（E 正確）。
> 出處：ISO 14644-1:2015；ISO 14644-3:2019；業主方驗證計畫審查實務。

## [送審] 審查驗證計畫書時，發現廠商採用 1999 版公式 N_L = √A 計算一座 400 m² 無塵室（得 20 點），業主應如何提出審查意見？
level: 2
- [ ] 同意採用，因兩版在 400 m² 的計算點數相同
- [x] 退回修正，請依 ISO 14644-1:2015 Table A.1 重新查表核計（400 m² 對應為 25 點）並改採單點不超標判定
- [ ] 要求廠商改為只要測 10 點即可，以縮短第三方計費時數
- [ ] 同意維持 20 點，但要求在報告中補列 95% UCL 計算表
> **正解 B**：2015 版 Table A.1 中，面積 352 < A ≤ 436 m² 對應 N_L = 25 點，明顯多於 1999 版 √400 = 20 點，且 2015 版已廢除 95% UCL，不得沿用舊版減少點數。
> A、C、D 皆違反 ISO 14644-1:2015 現行規範。
> 出處：ISO 14644-1:2015 Table A.1；本系統業主審查意見範例。

## [送審] 審查無塵室驗證計畫書之「粒子計數器（OPC）採樣軟管」規定時，為何通常要求軟管長度限制在 ≤ 1–1.5 m 且避免急彎？
level: 2
- [ ] 因為軟管越長購買成本越高
- [x] 避免 ≥ 5.0 μm 等較大粒徑微粒在長管或急彎處因重力沉降與靜電吸附而損失，造成下游讀值假性偏低
- [ ] 因為軟管超過 1.5 m 會導致粒子計數器雷射光源熄滅
- [ ] 為了強迫測試人員必須攀爬到天花板 Plenum 上方採樣
> **正解 B**：大微粒（如 ≥ 5.0 μm）質量較重且易受靜電影響，若 OPC 採樣軟管過長或急彎，微粒會在抵達感測腔前沉降於管壁，導致實際環境超標卻測出「假性合格」的失真數據。
> A、C、D 均非技術原因。
> 出處：ISO 14644-1:2015；NEBB《Certified Testing of Cleanrooms》。

## [施工] 施工階段關於終端 HEPA/ULPA 濾網拆封與安裝時機的管控，下列何者正確？
level: 1
- [ ] 土建地坪打磨與風管安裝前就先裝上 HEPA，以保護風管內部不被灰塵污染
- [x] 須待土建濕式作業退場、風管與 Plenum 吹淨並以臨時中效濾網保護運轉、且氣密封堵簽認後，才拆封安裝 HEPA
- [ ] 只要戴上棉紗手套即可直接推壓 HEPA 濾紙表面協助塞入框架
- [ ] 施工粉塵會被 HEPA 直接過濾掉，完全不影響壓損與後續測試壽命
> **正解 B**：八成驗證失敗源自施工期未清潔。過早安裝 HEPA 會使施工粉塵與金屬屑堵塞昂貴的終端濾網、初壓損暴增甚至破損；必須先吹淨並以中效預濾保護，過 Hold Point 後才在潔淨環境拆封安裝，且嚴禁觸碰濾紙。
> A、C、D 皆會直接損毀濾網並導致驗證失敗。
> 出處：IEST-RP-CC006；無塵室潔淨施工分級管制流程。

## [施工] 第三方驗證機構進場前，業主須執行「預測（Pre-test Readiness）」確認以免人員到場乾等空轉。下列哪些屬於必須確認完成的現場條件？（複選）
level: 3
- [x] TAB 風量平衡初版已完成，且 MAU、RCU、FFU 與排氣系統已連續自淨運轉達標（常見 ≥ 24 小時）
- [x] 高架地板下（Sub-fab）已於封板前徹底吸塵濕擦，且庫板穿牆套管與橋架已完成雙面氣密封堵
- [x] 所有 Plenum 氣膠發煙口、上游 C_up 取樣口與壓差測壓接頭皆可順利開啟操作
- [ ] 所有製程機台已完成晶圓試產並達到全廠滿載發熱量
- [ ] 驗證分區內允許其他土建與電氣包商同時進行切割與拉線作業以節省工期
> **正解 A、B、C**：Pre-test Readiness 須確認 TAB 初版與連續自淨 ≥ 24 小時（A 對）、Sub-fab 清潔與雙面氣密封堵（B 對）、發煙與 C_up 介面就緒（C 對），並鎖定門禁清場。
> As-Built/At-Rest 驗證不需等待量產試產（D 錯）；驗證期間嚴禁任何無關人員與發塵作業在場（E 錯）。
> 出處：NEBB《Procedural Standards for Certified Testing of Cleanrooms》；無塵室預測條件確認。

## [施工] 施工完成後發現電氣橋架穿牆處內部未確實填塞氣密，且高架地板下遺留電線剪屑與灰塵，對後續無塵室驗證最直接的影響為何？
level: 2
- [ ] 僅影響美觀，完全不影響微粒與壓差測試
- [x] 壓差梯度無法建立且氣流自孔洞倒灌，同時 FFU 循環氣流捲起底層積塵造成 ≥ 5.0 μm 大微粒超標
- [ ] 會使 HEPA 濾網使用壽命自動延長一倍
- [ ] 會使 100:1 自淨恢復時間縮短一半
> **正解 B**：穿牆橋架未雙面填實是最大漏風源，將破壞 10–15 Pa 壓差梯度並使非潔淨區空氣倒灌；Sub-fab 遺留剪屑與積塵則會在 FFU 啟動後被捲入循環，導致微粒計數忽高忽低不通過。
> A、C、D 皆與物理現象相反。
> 出處：本系統五大施工缺失與致命影響表。

# 題組：某無塵室 ISO 14644-3 現場實測與判讀（以下 4 題共用此情境）
某半導體廠 ISO 5 單向流核心潔淨區（相鄰 ISO 6–7 製程區與氣閘室）完成施工清潔與自淨運轉，進入 ISO 14644-3 現場實測。下圖為該區現場「壓差階梯設計」與「HEPA PAO 掃描檢漏」測試架構示意。
```svg
<svg viewBox="0 0 640 210" role="img" aria-label="某無塵室壓差階梯與 HEPA PAO 掃描檢漏示意圖">
  <rect x="0" y="0" width="640" height="210" fill="var(--bg)"/>
  <!-- 左半：壓差階梯 -->
  <rect x="12" y="14" width="300" height="182" rx="8" fill="none" stroke="var(--line)"/>
  <text x="24" y="36" font-size="13" font-weight="700" fill="var(--ink)">壓差階梯監測架構</text>
  <rect x="24" y="58" width="76" height="96" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="62" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">核心區</text>
  <text x="62" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">+45 Pa</text>
  <text x="62" y="132" text-anchor="middle" font-size="12" fill="var(--mute)">ISO 5</text>

  <line x1="100" y1="106" x2="124" y2="106" stroke="var(--ok)" stroke-width="2.5"/>
  <rect x="124" y="70" width="76" height="84" rx="6" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="162" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">製程區</text>
  <text x="162" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">+30 Pa</text>
  <text x="162" y="138" text-anchor="middle" font-size="12" fill="var(--mute)">ISO 6-7</text>

  <line x1="200" y1="112" x2="224" y2="112" stroke="var(--ok)" stroke-width="2.5"/>
  <rect x="224" y="84" width="76" height="70" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>
  <text x="262" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">氣閘室</text>
  <text x="262" y="132" text-anchor="middle" font-size="12" fill="var(--mute)">+15 Pa</text>
  <text x="162" y="180" text-anchor="middle" font-size="12" fill="var(--mute)">相鄰區域維持正壓梯度</text>

  <!-- 右半：PAO 掃描 -->
  <rect x="328" y="14" width="300" height="182" rx="8" fill="none" stroke="var(--line)"/>
  <text x="340" y="36" font-size="13" font-weight="700" fill="var(--ink)">PAO / DOP HEPA 掃描檢漏</text>
  <rect x="348" y="54" width="260" height="34" rx="4" fill="var(--panel)" stroke="var(--line)"/>
  <text x="478" y="76" text-anchor="middle" font-size="12" fill="var(--ink)">Plenum 上游（Cup 均勻注入 ＝ 100%）</text>
  <rect x="348" y="88" width="260" height="22" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="478" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">HEPA / ULPA 濾網與密封框</text>
  <line x1="368" y1="136" x2="588" y2="136" stroke="var(--hot)" stroke-width="2" stroke-dasharray="5 3"/>
  <rect x="428" y="124" width="100" height="24" rx="4" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="478" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">光度計探頭</text>
  <text x="478" y="176" text-anchor="middle" font-size="12" fill="var(--mute)">完整重疊掃描濾紙與邊框膠條</text>
</svg>
```

## [試車] 依 ISO 14644-3 現場執行各項實測時，下列哪一個測試順序才正確？
level: 2
- [ ] 先做微粒計數分級 → 再調風速平衡 → 最後做 HEPA 洩漏掃描
- [x] 先完成氣流風速/風量與壓差梯度 → 再做 HEPA 洩漏掃描與流線 → 最後執行微粒計數分級驗證
- [ ] 先做煙霧流線測試 → 再拆封安裝 HEPA → 最後做風管吹淨
- [ ] 任何順序皆可，只要在同一週內全部測完即可
> **正解 B**：ISO 14644-3 實測具嚴格物理因果順序：若先測微粒再修補 HEPA 洩漏或調整風量壓差，會改變室內稀釋與壓差邊界，導致先前微粒數據全部失效必須重測。
> A、C、D 順序倒置或違反前提，皆會造成重工或數據無效。
> 出處：ISO 14644-3:2019；本系統六項核心實測順序。

## [試車] 依上圖右半部「PAO/DOP HEPA 掃描檢漏」規範，若上游 C_up 均勻度已確認在 ±15% 內，現場見證時探頭距離濾網表面、掃描速度與一般穿透率洩漏限值分別應為多少？
level: 2
- [ ] 距離 300 mm、速度 30 cm/s、限值 ≤ 5%
- [x] 距離約 25 mm（1 inch）、掃描速度 ≤ 5 cm/s、洩漏限值 ≤ 0.01%
- [ ] 探頭緊貼濾紙表面摩擦移動、掃速 15 cm/s、限值 ≤ 1%
- [ ] 距離 150 mm、僅掃描鋁框四個角落、限值 ≤ 0.1%
> **正解 B**：光度計探頭須距濾面約 25 mm 以 ≤ 5 cm/s 速度重疊掃描濾紙、邊框密封膠條與靜壓箱接縫，讀值超過 0.01%（依規格限值）即判洩漏並停留確認峰值。
> 過遠或過快會漏抓微小針孔，緊貼會刮傷濾紙，只掃四角會漏掉濾面破損（A、C、D 錯）。
> 出處：ISO 14644-3:2019；本系統 HEPA 掃描檢漏規範。

## [試車] 計算題：同一廠房另有一座 ISO 7 非單向流潔淨室，面積 200 m²、天花板高 3.0 m，實測總送風量為 24,000 CMH（m³/h），請問其實際換氣次數（ACH）為多少次/小時？
level: 2
answer: 40 ± 0.5 次/h
> **正解**：空間體積 V = 200 m² × 3.0 m = 600 m³；換氣次數 ACH = 總送風量 / 空間體積 = 24,000 / 600 = **40 次/h**。
> 出處：ISO 14644-3:2019；ASHRAE Handbook—HVAC Applications「Clean Spaces」。

## [試車] 業主代表現場見證左圖壓差階梯與微粒計數時，若發現測試人員「用膠帶貼住氣閘室門縫」或「針對單一超標點未查因即重複採樣洗掉數據」，應如何處置？
level: 3
- [ ] 只要最終平均數據好看，可默許測試人員彈性調整門縫與刪點
- [x] 當場判定該筆數據無效，要求拆除門縫膠帶檢查門底密封條，並規定 OPC 原始電子檔不可事後刪減點位
- [ ] 要求測試人員將採樣軟管加長至 5 m 以降低超標點讀值
- [ ] 改用 100:1 自淨時間測試直接取代微粒計數分級
> **正解 B**：測試前用膠帶封門縫會製造假正壓，交機後門縫壓差將無法維持；重複採樣洗掉超標點更是嚴重違規，業主須當場作廢數據並要求留存原始不可刪改電子檔，查明根因改善後重測。
> A、C 屬於現場作弊行為；D 兩項測試物理意義不同，不可互相取代。
> 出處：本系統六大測試常見作弊手法與業主抓漏表。

# /題組

## [維運] 下圖為某無塵室維運期微粒異常排查樹。若某 ISO 6 無塵室突發「單點微粒數異常暴增」，但全室壓差梯度與其餘區域皆正常，且以攜帶式 OPC 交叉比對後確認讀值確實偏高，最優先的排查動作是？
level: 1
```svg
<svg viewBox="0 0 600 220" role="img" aria-label="無塵室維運期微粒與壓差異常排查樹">
  <rect x="0" y="0" width="600" height="220" fill="var(--bg)"/>
  <rect x="170" y="14" width="260" height="36" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="300" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">微粒濃度異常升高：全室 or 單點？</text>

  <!-- 左支：全室 -->
  <path d="M235 50 V74 H145 V90" fill="none" stroke="var(--mute)" stroke-width="1.8"/>
  <text x="185" y="68" text-anchor="middle" font-size="12" fill="var(--mute)">全室同步</text>
  <rect x="30" y="90" width="230" height="34" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="145" y="112" text-anchor="middle" font-size="12" fill="var(--ink)">是否伴隨正壓壓差下降？</text>
  <path d="M90 124 V152" fill="none" stroke="var(--hot)" stroke-width="1.8"/>
  <path d="M200 124 V152" fill="none" stroke="var(--warn)" stroke-width="1.8"/>
  <rect x="16" y="152" width="126" height="46" rx="6" fill="var(--panel)" stroke="var(--hot)"/>
  <text x="79" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">是：查 MAU / 門封</text>
  <text x="79" y="189" text-anchor="middle" font-size="12" fill="var(--mute)">查排氣閥與氣閘</text>
  <rect x="150" y="152" width="126" height="46" rx="6" fill="var(--panel)" stroke="var(--warn)"/>
  <text x="213" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">否：查人員 / 發塵</text>
  <text x="213" y="189" text-anchor="middle" font-size="12" fill="var(--mute)">查氣流與 ACH</text>

  <!-- 右支：單點 -->
  <path d="M365 50 V74 H455 V90" fill="none" stroke="var(--mute)" stroke-width="1.8"/>
  <text x="415" y="68" text-anchor="middle" font-size="12" fill="var(--mute)">單點突升</text>
  <rect x="340" y="90" width="230" height="34" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="455" y="112" text-anchor="middle" font-size="12" fill="var(--ink)">攜帶式 OPC 比對仍偏高？</text>
  <path d="M400 124 V152" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
  <path d="M510 124 V152" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <rect x="326" y="152" width="132" height="46" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="392" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">分支 A（局部檢漏）</text>
  <text x="392" y="189" text-anchor="middle" font-size="12" fill="var(--mute)">濾網／邊框／機台</text>
  <rect x="466" y="152" width="120" height="46" rx="6" fill="var(--panel)" stroke="var(--ok)"/>
  <text x="526" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">分支 B（儀器端）</text>
  <text x="526" y="189" text-anchor="middle" font-size="12" fill="var(--mute)">送校與清採樣管</text>
</svg>
```
- [ ] 立即調降所有 MAU 外氣送風量以減少進氣微粒
- [x] 依分支 A 對該測點上方 HEPA/ULPA 執行局部 PAO 掃描，並排查濾網邊框或鄰近機台漏氣
- [ ] 立即更換全廠所有 FFU 馬達與變頻器
- [ ] 關閉製程局部排氣系統以提升室內正壓
> **正解 B**：全室壓差正常代表整體氣流與 MAU 正壓未喪失，單點突升通常是該區 FMS 探頭異常、局部 HEPA 破損/邊框漏膠或鄰近機台排氣漏氣所致，應先交叉比對再局部檢漏。
> 調降 MAU 或關閉排氣會破壞全室壓差與潔淨度（A、D 錯）；全面更換 FFU 馬達無針對性且耗時耗費（C 錯）。
> 出處：ISO 14644-2:2015；本系統無塵室維運期異常排查樹。

## [維運] 計算題：某 ISO 6 無塵室同時考量 ≥ 5.0 μm 粒徑（Table 1 上限 C_{n,m} = 293 particles/m³），依單點最小採樣體積公式 V_s = (20 / C_{n,m}) × 1,000 [L]，其理論最小採樣體積 V_s 約為多少公升（L）？（若使用 1 CFM = 28.3 L/min 儀器，1 分鐘採樣體積將明顯不足）
level: 3
answer: 68.3 ± 0.5 L
> **正解**：依公式 V_s = (20 / C_{n,m}) × 1,000 [L]，代入 ISO 6 於 ≥ 5.0 μm 之上限 C_{n,m} = 293 particles/m³：V_s = (20 / 293) × 1,000 ≈ **68.26 L**（約 68.3 L）。若使用 1 CFM（28.3 L/min）計數器，至少須採樣 68.26 / 28.3 = 2.41 分鐘（實務取 3 分鐘/點），只測 1 分鐘即屬違規。
> 出處：ISO 14644-1:2015；本系統單點最小採樣體積算例。

## [維運] 關於固定式連續微粒監測系統（FMS）維護與非計畫性再驗證觸發條件，下列敘述何者正確？
level: 3
- [ ] FMS 採樣管路只要沒有破裂，接頭漏氣或急彎積塵不會影響長期趨勢判讀
- [x] 更換終端 HEPA 濾網、大型製程機台 Move-in/out 改變排氣量，或年度歲修全面斷電停機重啟，皆須執行局部或復歸再驗證
- [ ] 更換辦公區照明燈管與走廊清潔地板，每次皆須執行全廠 ISO 14644-1 再驗證
- [ ] 線上粒子計數器只要安裝完成後，終生不需輪替送校
> **正解 B**：動到終端過濾器本體或框架氣密（須重掃 PAO 與鄰點微粒）、機台移入/移出改變排氣平衡與地板開孔率、或歲修停機重啟（須自淨 24 小時以上並復歸驗證），皆會觸發非計畫性再驗證。
> FMS 採樣管漏氣或急彎沉降會造成長期假性低值（A 錯）；非潔淨區作業不觸發無塵室再驗證（C 錯）；線上 OPC 須保留 10–20% 備品輪替送校（D 錯）。
> 出處：ISO 14644-2:2015；本系統非計畫性再驗證觸發條件。
