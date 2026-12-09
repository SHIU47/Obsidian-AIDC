---
title: 冷熱通道封閉 · 旁通與回流
---

## [原理] 在冷熱通道封閉系統中，「旁通（bypass）」與「回流（recirculation）」的核心差別為何？
level: 1
- [ ] 旁通只發生在熱通道，回流只發生在冷通道
- [x] 旁通是冷風未經伺服器直接回到空調；回流是伺服器排出的熱風被吸回進風面
- [ ] 旁通會造成機櫃進風熱點，回流只會增加風扇耗電
- [ ] 兩者只會在沒有高架地板的硬地板機房發生
> **正解 B**：旁通（bypass）是冷風未經 IT 設備就繞回空調，浪費風扇電力並壓低回風溫度；回流（recirculation）則是伺服器排出的熱風繞回機櫃進風面，直接拉高進風溫度形成熱點。
> A 與 D 錯在兩者皆可能發生於冷側或熱側縫隙、且與有無高架地板無關；C 把兩者後果寫反。
> 出處：ASHRAE Datacom Series《Best Practices for Datacom Facility Energy Efficiency》。

## [原理] 比較冷通道封閉（CAC）與熱通道封閉（HAC）對機房環境與空調中斷熱緩衝的影響，下列敘述何者正確？
level: 1
- [ ] CAC 機房人員作業區溫度較低，且冷風緩衝體積較大
- [x] HAC 機房人員區接近供風溫度（較涼爽），且整個機房為冷風庫，斷電緩衝時間較長
- [ ] HAC 不需要任何回風夾層或回風風管路徑
- [ ] CAC 無法用於既有的高架地板機房改造
> **正解 B**：HAC 把熱風封閉在熱通道與回風夾層內，整個機房維持在接近供風溫度的涼爽狀態，大量冷空氣體積也提供較長的空調中斷溫升緩衝時間。
> A 錯在 CAC 機房人員區接近回風溫度（偏熱）且冷風庫體積小；C 錯在 HAC 必須有天花回風夾層或風管回風；D 錯在 CAC 最常用於既有高架地板機房改造。
> 出處：ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。

## [原理] 下圖為某冷通道封閉（CAC）剖面氣流示意圖。圖中虛線路徑 X（由地板下出風口經機櫃空 U 位或縫隙繞回熱區）與虛線路徑 Y（由熱區繞回機櫃進風面）分別代表什麼氣流現象？
level: 2
```svg
<svg viewBox="0 0 560 270" role="img" aria-label="冷通道封閉旁通與回流氣流示意圖">
  <rect x="0" y="0" width="560" height="270" fill="var(--bg)"/>
  <rect x="190" y="40" width="180" height="170" fill="var(--cold)" fill-opacity="0.08" stroke="var(--ink)" stroke-width="2.2"/>
  <text x="280" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">封閉冷通道</text>
  <rect x="125" y="75" width="65" height="135" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="157" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">機櫃 A</text>
  <rect x="370" y="75" width="65" height="135" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="402" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">機櫃 B</text>
  <line x1="30" y1="210" x2="530" y2="210" stroke="var(--ink)" stroke-width="2" stroke-dasharray="8 4"/>
  <path d="M280 245 V165" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <path d="M190 120 H115" fill="none" stroke="var(--cold)" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="82" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">路徑 X</text>
  <path d="M370 92 Q402 68 435 92" fill="none" stroke="var(--hot)" stroke-width="2.2" stroke-dasharray="5 3"/>
  <path d="M435 92 Q402 52 345 88" fill="none" stroke="var(--hot)" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="475" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">路徑 Y</text>
  <text x="280" y="258" text-anchor="middle" font-size="12" fill="var(--mute)">高架地板下送風靜壓箱</text>
</svg>
```
- [ ] 路徑 X 為熱風回流，路徑 Y 為冷風旁通
- [x] 路徑 X 為冷風旁通（未經過 IT 伺服器發熱即回到熱區），路徑 Y 為熱風回流（熱風繞回機櫃進風面）
- [ ] 路徑 X 與路徑 Y 皆為正常伺服器散熱氣流
- [ ] 路徑 X 只會在 HAC 發生，路徑 Y 只會在煙囪式機櫃發生
> **正解 B**：冷風未經伺服器就經空 U 位或縫隙穿到熱區屬於「旁通（路徑 X）」；伺服器排出的熱風經由櫃頂或缺失盲板繞回冷側進風面屬於「回流（路徑 Y）」。
> A 將兩者定義顛倒；C 兩者皆為應消除的異常洩漏；D 兩者在各型通道封閉若封堵不實皆可能發生。
> 出處：ASHRAE Datacom Series《Best Practices for Datacom Facility Energy Efficiency》。

## [原理] 某通道空調供風量為 IT 風量的 120%（風量比 1.2），若僅依風機相似定律（功率 $\propto$ 風量³，未計靜壓變化）估算，空調風扇功率為風量比 100% 時的多少倍？
level: 2
answer: 1.73 ± 0.03 倍
> **正解**：依風機相似定律 $P \propto Q^3$，當風量比由 $1.0$ 提高至 $1.2$ 時，功率比為 $(1.2 / 1.0)^3 = 1.728 \approx 1.73$ 倍。
> 這說明過度供風（過多旁通）雖然表面上能壓住回流，但會使風扇耗電急劇上升 73%。
> 出處：風機相似定律；通道封閉氣流管理實務。

## [設計] 一個封閉熱通道的 IT 風冷負載為 400 kW，伺服器進排風溫差 $\Delta T_{\text{IT}} = 12\text{ K}$，以海平面標準空氣常數 1.21 kW/(m³/s·K) 計算，IT 所需總風量約為多少 m³/h？
level: 1
answer: 99200 ± 1000 m³/h
> **正解**：依空氣顯熱公式 $V_{\text{IT}} = Q / (1.21 \times \Delta T_{\text{IT}})$，代入 $Q = 400\text{ kW}$、$\Delta T_{\text{IT}} = 12\text{ K}$，得 $V_{\text{IT}} = 400 / (1.21 \times 12) \approx 27.548\text{ m}^3/\text{s}$。換算小時風量為 $27.548 \times 3,600 \approx 99,174\text{ m}^3/\text{h}$（約 99,200 m³/h）。
> 實務設計時通常再乘上 1.05–1.2 的設計風量比（不包含備援機台數）。
> 出處：ASHRAE Handbook—Fundamentals；通道封閉設計通則。

## [設計] 設計通道封閉的空調控制邏輯時，為什麼封閉後要改以「通道壓差」控制風扇轉速，而不宜再用回風溫度？
level: 2
- [ ] 因為回風溫度感測器無法傳送類比訊號至 BMS
- [x] 因為封閉後回風溫度由 IT $\Delta T$ 決定，若用回風溫度控風扇，負載變動時風量會跟不上 IT 需求而產生回流或旁通
- [ ] 因為通道壓差控制可以讓冰水盤管自動執行潛熱除濕
- [ ] 因為採用壓差控制後即可完全省略供風溫度感測器
> **正解 B**：通道封閉後，空調冰水閥控制供風溫度，而伺服器風扇會隨進風溫度與晶片負載自行變速，因此空調風扇必須追蹤「冷側對熱側壓差」即時匹配 IT 風量變化，回風溫度只作監視之用。
> A、C、D 皆為錯誤認知，供風溫度仍需由感測器控制冰水閥維持。
> 出處：ASHRAE Datacom Series《Best Practices for Datacom Facility Energy Efficiency》。

## [設計] 設計液冷與風冷混合機櫃（例如直接液冷冷板機櫃）的通道封閉時，計算該通道所需空調風量的正確原則為何？
level: 2
- [ ] 直接以機櫃總 IT 電力功率（含液冷帶走之熱量）計算空調風量
- [x] 僅計算伺服器 BOD 定義的「殘餘風冷負載」（記憶體、電源、網路等），不可用總功率算風量
- [ ] 液冷機櫃完全不需要任何空調送風與通道封閉
- [ ] 不論機櫃型號為何，一律固定假設風冷比例為 50%
> **正解 B**：直接液冷帶走大部分晶片熱量，但電源、記憶體、網路與儲存等元件仍需靠空氣冷卻；計算空調風量應依伺服器 BOD 的殘餘風冷負載估算，若用總功率會導致空調選型過大與嚴重旁通。
> A 會過度放大風量；C 會造成殘餘元件過熱；D 忽略不同世代伺服器 BOD 的顯著差異。
> 出處：ASHRAE TC 9.9 液冷與資料中心設計實務。

## [設計] 關於冷熱通道封閉的壓差控制與消防界面設計原則，下列哪些敘述正確？（複選）
level: 3
- [x] 每個封閉單元至少設兩點取壓，取壓口避開門口與出風口直吹，多台空調共用同一壓差訊號同步調速
- [x] 當提高空調供風溫度設定時，伺服器風扇可能加速使 IT 所需風量變大，須同步檢核空調風量餘裕
- [ ] 封閉頂板框架應直接鎖固於 IT 機櫃頂部，以節省天花吊掛鋼構材料
- [x] 頂板阻擋天花撒水頭時之對策（封閉區內另設撒水或火警釋放頂板），須在設計階段由消防專業定案
- [ ] 通道端門為了氣密，應設計為斷電與火警時皆必須使用實體鑰匙才能由內部開啟
> **正解 A、B、D**：多點取壓與共用訊號可防互搶；提高供風溫度會使伺服器風扇升速增加風量需求；頂板撒水與偵煙相容性須由消防專業定案。
> C 錯在框架應獨立支撐或吊掛，不依附機櫃；E 錯在端門必須能由內部無鑰匙開啟以符合逃生安全。
> 出處：ASHRAE TC 9.9；NFPA 75（僅作消防協調參考，請消防專業另行審查）。

## [送審] 審查通道封閉送審文件時，若發現「封閉頂板框架直接依附固定於 IT 機櫃上，且未附防火性能試驗報告」，業主方應如何提出審查意見？
level: 2
- [ ] 通道封閉屬室內裝修工程，不需審查結構固定與材料防火證明
- [x] 要求修正：指出機櫃異動時將破壞封閉與耐震安全，應改為獨立支撐或說明處理方式，並補送頂板防火性能證明（消防部分請相關專業另行審查）
- [ ] 由空調審查人員直接核定頂板與撒水系統是否符合消防法規
- [ ] 僅確認透明頂板透光率符合照明需求即可核備
> **正解 B**：獨立支撐或吊掛可避免機櫃搬遷異動破壞封閉完整性與耐震傳力路徑；材料防火性能證明須補齊，且撒水與防火合規性須標註「請消防專業另行審查」。
> A 忽略結構與消防風險；C 越權代審消防專業；D 遺漏結構與防火重點。
> 出處：業主方機電送審審查實務。

## [送審] 審查空調與封閉氣流計算書（或 CFD 報告）時，核對該封閉單元的「空調供風量 / IT 風量」風量比，應以何種台數為準？
level: 2
- [ ] 機房內所有安裝的空調總台數（包含備援機）
- [x] 扣除備援機（N+1）後的 N 台運轉台數
- [ ] 僅計算單台最小風量的空調機組
- [ ] 不需考慮備援台數，直接將單台額定風量乘以 2 倍
> **正解 B**：必須確認在單台空調故障或保養（僅餘 N 台運轉）時，總供風量仍能滿足 IT 風量與設計風量比，否則故障發生時通道內會立即產生熱風回流超溫。
> A 是常見踩雷案例，含備援機算出的 CFD 達標會在單台跳機時失守；C 與 D 皆非正確核對基準。
> 出處：業主方機電送審審查實務；ASHRAE TC 9.9。

## [送審] 審查通道封閉送審圖說與構件文件時，下列哪些屬於業主方應要求補正的常見缺漏？（複選）
level: 3
- [x] 風扇控制邏輯仍寫以「回風溫度」控制風扇轉速，未依封閉設計改為通道壓差控制
- [x] 未列出盲板、導軌封條、櫃底封板與毛刷之供應數量及施作分工責任
- [x] 採用液冷機櫃卻以機櫃總電力功率計算空調風量，未依殘餘風冷比例核算
- [ ] 送審文件已附上端門門禁讀卡與火警釋放接點資料，並註明「門禁請弱電專業另行審查」
> **正解 A、B、C**：封閉後風扇須改追通道壓差；機櫃六處封堵之供應與施作責任須明確；液冷機櫃僅計殘餘風冷負載。
> D 為正確的跨專業審查分工做法，不應列為退件缺失。
> 出處：業主方機電送審審查實務。

## [施工] 通道封閉施工時，關於「機櫃盲板（blanking panel）」與「頂板 / 線槽施作順序」的正確做法為何？
level: 1
- [ ] 盲板只需裝在有伺服器的上下兩格；頂板封完後再請弱電廠商開孔穿線槽
- [x] 線槽、母線槽與撒水管應先就位或預留穿越封堵，所有空 U 位（含尚未進駐的空機櫃）皆須全數安裝盲板
- [ ] 盲板僅影響機房美觀，可等 L5 整合測試完成後再補裝
- [ ] 導軌側間隙與櫃底縫隙不需封堵，僅裝設盲板即可完全阻絕洩漏
> **正解 B**：先封頂板後拉線槽會破壞氣密並留下未封開孔；所有空 U 位（含空機櫃）以及導軌、櫃底、櫃間、線孔毛刷皆須逐櫃完成封堵並打勾檢查。
> A、C、D 皆會造成嚴重的冷風旁通與熱風回流。
> 出處：EU Code of Conduct on Data Centre Energy Efficiency；通道封閉施工實務。

## [施工] 關於通道封閉吊桿與獨立框架的施工時機與固定方式，下列何者正確？
level: 2
- [ ] 應等所有 IT 機櫃進駐定位並插滿伺服器後，再於機櫃上方架梯鑽孔鎖固吊桿
- [x] 吊掛與獨立框架應於機櫃進場前先施作，且吊點嚴禁借用撒水管、線槽或風管支架
- [ ] 為節省施工時間，框架吊桿可直接綁紮在既有的消防撒水支管上
- [ ] 透明頂板的防刮保護膜應於進場開箱時立即撕除，以便安裝時檢查透光率
> **正解 B**：先於機櫃進場前施作吊掛與獨立框架，可避免高空作業工具或構件掉落砸傷機櫃，並利於事先協調撒水、線槽與照明；獨立吊點才符合耐震與結構安全。
> A 增加砸傷機櫃風險；C 違反耐震與消防管路載重規範；D 過早撕膜會導致施工期間刮傷頂板，應於竣工清潔時才撕除。
> 出處：資料中心通道封閉施工安裝實務。

## [施工] 下圖為某高架地板冷通道封閉（CAC）機房的施工檢查平面示意圖。現場檢查發現「熱通道區域誤放了一片高架地板開孔出風板」，此缺失將直接導致什麼問題？
level: 3
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="冷通道封閉高架地板開孔配置檢查平面圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <rect x="40" y="25" width="480" height="200" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="110" y="88" width="340" height="74" fill="var(--cold)" fill-opacity="0.14" stroke="var(--cold)" stroke-width="2"/>
  <text x="280" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">封閉冷通道（開孔出風地板）</text>
  <rect x="120" y="56" width="320" height="32" fill="var(--ink)" fill-opacity="0.12" stroke="var(--ink)"/>
  <text x="280" y="77" text-anchor="middle" font-size="12" fill="var(--ink)">機櫃列 A</text>
  <rect x="120" y="162" width="320" height="32" fill="var(--ink)" fill-opacity="0.12" stroke="var(--ink)"/>
  <text x="280" y="183" text-anchor="middle" font-size="12" fill="var(--ink)">機櫃列 B</text>
  <rect x="240" y="200" width="80" height="20" fill="var(--hot)" fill-opacity="0.25" stroke="var(--hot)" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="280" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">誤放開孔板</text>
  <text x="280" y="45" text-anchor="middle" font-size="12" fill="var(--hot)">熱區 / 回風區（應為實心地板）</text>
  <rect x="98" y="92" width="12" height="66" fill="var(--brand)"/>
  <rect x="450" y="92" width="12" height="66" fill="var(--brand)"/>
  <text x="72" y="129" text-anchor="middle" font-size="12" fill="var(--brand)">端門</text>
  <text x="488" y="129" text-anchor="middle" font-size="12" fill="var(--brand)">端門</text>
</svg>
```
- [ ] 熱通道排出的熱風會被逆向吸進高架地板下靜壓箱
- [x] 地板下冷風直接從熱區開孔板排出與熱風混流（嚴重旁通），破壞通道壓差並拉低空氣側 ΔT
- [ ] 會自動降低 CRAH 風扇轉速並節省風機電費
- [ ] 會使冷通道內進風溫度瞬間低於 0 °C 結冰
> **正解 B**：高架地板下為正壓冷風靜壓箱，熱區誤放開孔出風地板會讓冷風未經伺服器直接噴入熱區，造成嚴重旁通、壓差建立不起來、風扇轉速攀升且空調回風 ΔT 縮小。
> A 錯誤，冷側正壓時氣流是由地板下向上噴出；C 反而會增加風扇耗電；D 冰水溫度遠高於 0 °C。
> 出處：通道封閉施工品質檢查實務。

## [試車] 進行通道封閉 L3/L4 煙霧洩漏測試（smoke test）前，最重要的現場協調事項為何？
level: 2
- [ ] 先關閉機房所有空調風扇再釋放煙霧
- [x] 事前通知消防專業與監控中心，協調偵煙與極早期吸氣式偵煙（ASD）的暫時旁路或通報程序，測試後確認恢復
- [ ] 將所有通道端門固定敞開以利快速排煙
- [ ] 將機房露點溫度降至 0 °C 以下避免煙霧凝結
> **正解 B**：煙霧測試極易觸發吸氣式偵煙（ASD）與一般偵煙器引起火警誤報或氣體滅火誤釋放，事前必須由消防專業協調執行暫時旁路與恢復確認。
> A 錯在煙霧測試需在空調建立設計壓差下進行；C 錯在端門必須關閉才能測出真實洩漏；D 與煙霧測試無關。
> 出處：ASHRAE Guideline 0；通道封閉 L3/L4 測試程序。

# 題組：某資料中心冷熱通道封閉 L5 整合系統測試（IST）
某資料中心採熱通道封閉（HAC），於 L5 階段使用發熱量與風量（$\Delta T_{\text{IT}} = 12\text{ K}$）貼近真實伺服器的假負載進行滿載整合測試，空調供風溫度 $T_s = 24\text{ °C}$、回風溫度 $T_r = 34\text{ °C}$。

## [試車] 依上述量測數據（$T_s = 24\text{ °C}$、$T_r = 34\text{ °C}$、$\Delta T_{\text{IT}} = 12\text{ K}$），此通道的回風溫度指數 RTI（Return Temperature Index）為多少 %？
level: 2
answer: 83.3 ± 1 %
> **正解**：依 Herrlin 定義，回風溫度指數 $\text{RTI} = (T_r - T_s) / \Delta T_{\text{IT}} \times 100\%$。代入 $(34 - 24) / 12 \times 100\% = 10 / 12 \times 100\% \approx 83.3\%$。
> RTI 低於 100% 表示空調供風大於 IT 需求風量，存在淨旁通（冷風未經伺服器直接回到空調）。
> 出處：M. K. Herrlin, ASHRAE Transactions 2008（RTI 定義與判讀）。

## [試車] 同一通道 L5 測試時，於各機櫃正面量測上、中、下三個高度共 10 個進風溫度點，以 ASHRAE 建議上限 27 °C、A1 允許上限 32 °C 計算 $\text{RCI}_{\text{HI}}$。若有 2 點超過 27 °C（分別為 29 °C 與 28 °C），其餘 8 點皆 $\le 27\text{ °C}$，則 $\text{RCI}_{\text{HI}}$ 為多少 %？
level: 2
answer: 94 ± 0.5 %
> **正解**：依 Herrlin 定義，$\text{RCI}_{\text{HI}} = \left[1 - \frac{\sum (T_x - T_{\text{max-rec}})_{T_x > T_{\text{max-rec}}}}{(T_{\text{max-all}} - T_{\text{max-rec}}) \times n}\right] \times 100\%$。超標總溫升為 $(29 - 27) + (28 - 27) = 3\text{ K}$，分母為 $(32 - 27) \times 10 = 50\text{ K}$。故 $\text{RCI}_{\text{HI}} = (1 - 3 / 50) \times 100\% = 94\%$。
> 依 Herrlin 分級，91–95% 屬「可接受」，但仍應找出該兩處熱點（如缺盲板或門縫回流）進行改善，以達 $\ge 96\%$ 良好目標。
> 出處：M. K. Herrlin, ASHRAE Transactions 2005（RCI 定義）；ASHRAE TC 9.9。

# /題組

## [維運] 維運期間，若發現某一封閉通道內「單一機櫃最上層」進風溫度明顯高於相鄰機櫃，最應優先檢查哪一項？
level: 1
- [ ] 立即將全機房冰水主機出水溫度調降 3 °C
- [x] 檢查該機櫃空 U 位是否漏裝盲板、導軌側封條是否脫落，以及該櫃 IT 負載是否超出規劃
- [ ] 將通道端門打開並用鐵絲固定敞開
- [ ] 關閉該通道所有空調風扇以減少擾流
> **正解 B**：機櫃內缺少盲板或導軌封條脫落會讓後方熱風倒灌到進風面，且熱空氣上升使最上層進風溫度飆高；應先從盲板、封條與負載著手排查。
> A 會暴增全廠冷源能耗卻未消除回流；C 與 D 會使整條通道氣流與冷卻失控。
> 出處：ASHRAE TC 9.9；通道封閉維運故障排查表。

## [維運] 維運人員執行「拆開通道頂板進行線槽改線」作業時，必須遵守哪項異動管理原則？
level: 2
- [ ] 只要不影響伺服器電源即可隨時拆裝，無需通知任何人
- [x] 拆頂板同時會破壞氣流邊界與消防條件，須申請工作許可、通知消防與監控中心，並於當日恢復與複查
- [ ] 拆完頂板後只需將空調壓差設定調高至最大即可長期維持運轉
- [ ] 改用熱通道端門常開來補償頂板拆除後的氣流變化
> **正解 B**：頂板不僅是氣流封閉邊界，也是消防撒水、偵煙與氣體滅火區劃的一部分；任意拆卸未復原會同時破壞冷卻效率與消防安全，必須納入嚴格工作許可與當日復查管理。
> A、C、D 皆會導致長期氣流旁通與消防失效風險。
> 出處：通道封閉異動管理與消防協調實務。

## [維運] 下圖為某封閉通道的長期維運趨勢監控圖（IT 負載維持穩定，但近三個月 RTI 持續下降至 82%、同時空調風扇轉速攀升至 92%）。維運人員應優先往哪個方向排查？
level: 3
```svg
<svg viewBox="0 0 560 260" role="img" aria-label="封閉通道維運 RTI 下降與風扇轉速上升趨勢圖">
  <rect x="0" y="0" width="560" height="260" fill="var(--bg)"/>
  <line x1="70" y1="30" x2="70" y2="210" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="70" y1="210" x2="490" y2="210" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="70" y1="150" x2="490" y2="150" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="70" y1="90" x2="490" y2="90" stroke="var(--line)" stroke-dasharray="4 4"/>
  <polyline points="90,85 210,92 330,115 460,138" fill="none" stroke="var(--cold)" stroke-width="2.8"/>
  <polyline points="90,145 210,138 330,105 460,65" fill="none" stroke="var(--hot)" stroke-width="2.8"/>
  <text x="465" y="142" font-size="12" font-weight="700" fill="var(--cold)">RTI (82%)</text>
  <text x="465" y="68" font-size="12" font-weight="700" fill="var(--hot)">風扇轉速 (92%)</text>
  <text x="62" y="214" text-anchor="end" font-size="12" fill="var(--mute)">50%</text>
  <text x="62" y="154" text-anchor="end" font-size="12" fill="var(--mute)">75%</text>
  <text x="62" y="94" text-anchor="end" font-size="12" fill="var(--mute)">100%</text>
  <text x="90" y="230" text-anchor="middle" font-size="12" fill="var(--mute)">第 1 月</text>
  <text x="210" y="230" text-anchor="middle" font-size="12" fill="var(--mute)">第 2 月</text>
  <text x="330" y="230" text-anchor="middle" font-size="12" fill="var(--mute)">第 3 月</text>
  <text x="460" y="230" text-anchor="middle" font-size="12" fill="var(--mute)">第 4 月</text>
  <text x="280" y="250" text-anchor="middle" font-size="13" fill="var(--ink)">運轉月份趨勢（IT 負載不變）</text>
</svg>
```
- [ ] 通道內一定發生嚴重熱風回流，應立即調低空調供風溫度 4 °C
- [x] 封閉結構洩漏與旁通變大（如頂板被拆未復、端門常開、新拉線開孔未封或錯放開孔地板），導致壓差難維持而風扇被迫升速
- [ ] 冰水主機冷凝器結垢導致冷凍能力下降
- [ ] 伺服器全部故障停機使 IT 負載歸零
> **正解 B**：RTI 下降（< 100%）代表回風溫度偏低、冷風旁通量增加；同時空調風扇轉速攀升，代表封閉區出現新的漏風缺口使壓差維持不住，壓差迴路驅動風扇升速補償，應巡檢頂板、端門、盲板與新開孔封堵。
> A 錯在 RTI 下降代表旁通而非淨回流，且不應第一步就降供風溫度；C 不會導致 RTI 下降；D 題幹已明述 IT 負載維持穩定。
> 出處：ASHRAE Handbook—HVAC Applications；通道封閉維運趨勢判讀實務。
