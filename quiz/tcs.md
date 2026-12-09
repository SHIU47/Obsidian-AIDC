---
title: TCS 二次側液冷迴路 · Manifold · PG25
---

## [原理] 多片相同晶片冷板採「串聯」流路配置時，關於晶片外殼溫度（Tcase）與冷板熱阻（Rth）的敘述，下列何者正確？
level: 1
- [ ] 所有串聯冷板的入口冷卻液溫度皆等於 CDU 供液溫度
- [ ] 串聯最後一片冷板的水溫最低，因此晶片外殼溫度最安全
- [x] 下游冷板入口溫度等於上游出口溫度，設計供液溫度上限須以「最後一片」晶片外殼溫度往回推算
- [ ] 冷板熱阻 Rth 只與冷板銅底材質有關，與流經的冷卻液流量無關
> **正解 C**：冷板型錄熱阻定義為 $R_{\text{th}} = (T_{\text{case}} - T_{\text{in}}) / P$。串聯配置下，冷卻液流經上游冷板吸熱後溫度升高，成為下一片冷板的入口溫度，因此最後一片冷板的入口溫度最高，設計時必須以最末片的外殼溫度上限往回推算 CDU 供液溫度上限。
> A、B 錯在忽略沿程吸熱升溫；D 錯在冷板對流熱阻隨流量增加而下降（型錄附有熱阻—流量曲線）。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [原理] 單顆晶片功耗 P = 1,200 W，冷板熱阻 Rth = 0.025 K/W（以冷板入口溫度為基準），兩片相同冷板串聯，流經流量為 2.0 L/min。若採用 PG25（取 ρ = 1,012 kg/m³、cp = 3.93 kJ/kg·K），第一片冷板入口溫度為 40.0 °C，請問第二片晶片外殼溫度約為多少 °C？
level: 2
answer: 79.1 ± 0.5 °C
> **正解 79.1 °C**：先求質量流率 $\dot{m} = (2.0 / 60,000) \times 1,012 = 0.03373\text{ kg/s}$。
> 第一片冷板冷卻液溫升 $\Delta T = 1.2\text{ kW} / (0.03373 \times 3.93) \approx 9.05\text{ °C}$，故第二片入口溫度 $T_{\text{in},2} = 40.0 + 9.05 = 49.05\text{ °C}$。
> 第二片晶片外殼溫度 $T_{\text{case},2} = 49.05 + 1,200 \times 0.025 = 49.05 + 30.0 \approx \mathbf{79.05\text{ °C}}$。
> 出處：ASHRAE TC 9.9 液冷指引；PG25 全站統一物性（⚠ 推測）。

## [原理] 相較於去離子水（約 40 °C），PG25 冷卻液對 TCS 系統帶來的工程影響，下列何者正確？
level: 2
- [ ] PG25 比熱較高，同熱量與同 ΔT 下所需體積流量比水更少
- [ ] PG25 黏度較低，冷板微流道壓降比水更小
- [x] PG25 體積熱容較低使同條件流量約增 4%，且黏度約為水的 2 倍，導致層流段（冷板微流道）壓降幾乎成正比上升
- [ ] PG25 導熱係數高於純水，可顯著降低冷板對流熱阻
> **正解 C**：依 ASHRAE 二元醇水溶液物性（40 °C 附近估讀 ⚠ 推測），PG25 的 $\rho \cdot c_p$ 較純水低約 4%，故同熱量與溫升下體積流量約多 4%；黏度約為純水的 2 倍，在層流主導的冷板微通道內，壓降與黏度幾乎成正比上升，且導熱係數較低使對流係數略降。其工程價值在於防凍（冰點約 −10 °C）與內含防蝕/抑菌抑制劑配方。
> A、B、D 均與二元醇水溶液實際物理性質相反。
> 出處：ASHRAE Handbook—Fundamentals（二元醇水溶液章節）。

## [原理] 下圖為 Row manifold 的「直接回水（Direct return）」與「反向回水（Reverse return）」配置示意圖。關於兩者水力分配特性的敘述，下列何者正確？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="Row manifold 直接回水與反向回水配置比較示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="245" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">(甲) 直接回水 Direct Return</text>
  <line x1="35" y1="85" x2="245" y2="85" stroke="var(--cold)" stroke-width="3"/>
  <line x1="35" y1="205" x2="245" y2="205" stroke="var(--hot)" stroke-width="3"/>
  <text x="50" y="75" font-size="12" fill="var(--cold)">供液 →</text>
  <text x="50" y="225" font-size="12" fill="var(--hot)">← 回液</text>
  <rect x="65" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="83" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R1</text>
  <line x1="83" y1="85" x2="83" y2="115" stroke="var(--cold)" stroke-width="2"/>
  <line x1="83" y1="175" x2="83" y2="205" stroke="var(--hot)" stroke-width="2"/>
  <rect x="125" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="143" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R2</text>
  <line x1="143" y1="85" x2="143" y2="115" stroke="var(--cold)" stroke-width="2"/>
  <line x1="143" y1="175" x2="143" y2="205" stroke="var(--hot)" stroke-width="2"/>
  <rect x="185" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="203" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R3</text>
  <line x1="203" y1="85" x2="203" y2="115" stroke="var(--cold)" stroke-width="2"/>
  <line x1="203" y1="175" x2="203" y2="205" stroke="var(--hot)" stroke-width="2"/>
  <text x="142" y="246" text-anchor="middle" font-size="12" fill="var(--mute)">R1 路徑最短、R3 路徑最長</text>

  <rect x="290" y="15" width="255" height="245" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">(乙) 反向回水 Reverse Return</text>
  <line x1="310" y1="85" x2="515" y2="85" stroke="var(--cold)" stroke-width="3"/>
  <polyline points="358,175 358,205 515,205 515,232 310,232" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <line x1="418" y1="175" x2="418" y2="205" stroke="var(--hot)" stroke-width="2"/>
  <line x1="478" y1="175" x2="478" y2="205" stroke="var(--hot)" stroke-width="2"/>
  <text x="325" y="75" font-size="12" fill="var(--cold)">供液 →</text>
  <text x="325" y="248" font-size="12" fill="var(--hot)">← 回液（同程）</text>
  <rect x="340" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="358" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R1</text>
  <line x1="358" y1="85" x2="358" y2="115" stroke="var(--cold)" stroke-width="2"/>
  <rect x="400" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="418" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R2</text>
  <line x1="418" y1="85" x2="418" y2="115" stroke="var(--cold)" stroke-width="2"/>
  <rect x="460" y="115" width="36" height="60" rx="3" fill="var(--bg)" stroke="var(--ink)"/>
  <text x="478" y="149" text-anchor="middle" font-size="12" fill="var(--ink)">R3</text>
  <line x1="478" y1="85" x2="478" y2="115" stroke="var(--cold)" stroke-width="2"/>
</svg>
```
- [ ] 直接回水（甲）的各機櫃路徑總長相等，完全不會有流量偏差
- [ ] 反向回水（乙）一定比直接回水節省管材與機櫃列空間
- [x] 直接回水近端機櫃可用壓差較大、遠端較小；當「機櫃分支壓降遠大於 header 壓降」時，直接回水已足夠均勻
- [ ] 只要採用反向回水，header 管徑即可無限縮小也不影響各櫃流量平衡
> **正解 C**：直接回水中近端 R1 路徑最短、壓差最大，遠端 R3 路徑最長、壓差最小；實務上當機櫃分支（冷板、軟管、快接頭）壓降遠大於 header 總壓降（經驗上 header 壓降小於分支壓降的十分之一）時，直接回水即可滿足分配均勻度。
> A 錯在直接回水路徑不等長；B 錯在反向回水需多拉一段回液管，管材與空間需求較大；D 錯在 header 管徑過小會導致沿程壓損過大，仍會使中間與兩端流量失衡。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；TCS 管網設計實務。

## [設計] 一條 row 共有 10 櫃並聯，每櫃液冷熱負載 120 kW、TCS 溫差 ΔT = 10 K。若採用去離子水（ρ = 990 kg/m³、cp = 4.18 kJ/kg·K），請問整條 row 的總體積流量約為多少 L/min？
level: 1
answer: 1740 ± 15 L/min
> **正解 1,740 L/min**：整條 row 總液冷熱負載 $Q = 10 \times 120 = 1,200\text{ kW}$。代入體積流量公式：
> $\dot{V}\text{ [L/min]} = \frac{Q \times 60,000}{\rho \times c_p \times \Delta T} = \frac{1,200 \times 60,000}{990 \times 4.18 \times 10} = \frac{72,000,000}{41,382} \approx \mathbf{1,739.9\text{ L/min}}$（約 104.4 m³/h）。
> 若採用 PG25（ρ ≈ 1,010、cp ≈ 3.94）同條件則約為 1,809 L/min。
> 出處：ASHRAE Handbook—Fundamentals；工程基準計算式。

## [設計] 某 TCS 迴路採用不鏽鋼 316L Sch 10S DN100 主管（內徑 ID = 108.2 mm），設計總流量為 90.0 m³/h（即 0.025 m³/s）。請問該主管內的冷卻液流速約為多少 m/s？
level: 3
answer: 2.72 ± 0.05 m/s
> **正解 2.72 m/s**：先計算管內截面積 $A = \frac{\pi \times D^2}{4} = \frac{\pi \times 0.1082^2}{4} \approx 0.009195\text{ m}^2$。
> 流速 $v = \frac{\dot{V}}{A} = \frac{90.0 / 3,600}{0.009195} = \frac{0.025}{0.009195} \approx \mathbf{2.72\text{ m/s}}$。
> 此流速已略高於不鏽鋼主管常見參考流速上限（1.5–2.5 m/s 經驗值），設計時宜檢核單位壓降是否超出 100–400 Pa/m 範圍或考慮放大管徑至 DN125。
> 出處：ASTM A312 / ASME B36.19M；ASHRAE Handbook—Fundamentals（管路設計章節）。

## [設計] 設計 TCS 二次側迴路的水力壓降與控制策略時，下列哪些做法是正確的？（複選）
level: 2
- [x] 使用 Darcy-Weisbach 搭配 Colebrook 或 Swamee-Jain 公式計算 PG25 管路壓降
- [x] 將 CDU 定壓差控制感測點設在「最不利機櫃（index rack）或 row manifold 末端」
- [x] 過濾器壓降預算須以「更換前（髒污）壓差」計入 CDU 可用外部壓差需求
- [ ] 為簡化計算，直接採用 Hazen-Williams 公式（取 C = 150）計算 PG25 壓降
- [ ] 將 CDU 壓差控制感測點設在 CDU 出口法蘭處，可確保遠端機櫃永遠不缺水
> **正解 A、B、C**：Darcy-Weisbach 適用於各種流體與黏度（A 對）；壓差感測點放在最不利機櫃才能確保增減機櫃或低流量時末端壓差足夠（B 對）；過濾器須計入髒污壓差才不會因濾網積污而流量不足（C 對）。
> D 錯在 Hazen-Williams 僅適用於常溫純水，嚴禁用于乙二醇/丙二醇溶液；E 錯在感測點設於 CDU 出口無法補償主管沿程壓損，負載變化時遠端機櫃容易缺水。
> 出處：ASHRAE Handbook—Fundamentals；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [設計] 關於 TCS 管路在白區內的高點排氣與管線路由設計，下列哪一項做法最符合規範與防漏安全原則？
level: 1
- [ ] 在 IT 機櫃正上方全面安裝未加隔離閥與承漏盤的自動排氣閥
- [x] 機櫃上方優先採用手動排氣閥加蓋，且主管路由盡量避開機櫃正上方或設置承漏盤
- [ ] 為節省管件成本，僅在 CDU 機台內部設排氣閥，row manifold 頂端不需設排氣點
- [ ] 將 TCS 不鏽鋼主管與碳鋼冰水管共用同一組未絕緣的碳鋼管夾直接接觸固定
> **正解 B**：自動排氣閥老化或雜質卡住時會持續滴水，機櫃上方應優先採用手動排氣閥加蓋（若用自動型必設隔離閥與承漏盤），且主管應避讓機櫃頂部或加設承漏盤。
> A 存在嚴重滴水損毀 IT 風險；C 會導致 row manifold 頂部氣鎖；D 碳鋼直接接觸不鏽鋼會造成表面電化腐蝕與鏽斑。
> 出處：ASHRAE TC 9.9 液冷指引；資料中心白區施工設計實務。

## [送審] 審查 TCS 濕潤材料相容性清單（wetted materials list）時，下列哪一項屬於重大缺失應予退件？
level: 2
- [ ] 主管與 row manifold 採用不鏽鋼 316L，密封件採用與 PG25 相容的 EPDM
- [x] 同一 TCS 迴路中同時出現銅冷板與鋁製散熱元件，或採用碳鋼與鍍鋅鋼管件
- [ ] 軟管內層採用低滲透材質並附冷卻液廠商出具之相容性證明文件
- [ ] 快接頭採用無滴漏型（如 OCP UQD 類規格）並完整標示所有濕潤材料
> **正解 B**：銅與鋁混用在同一液冷迴路中會產生電化腐蝕（銅離子溶解並沉積於鋁表面引起孔蝕）；碳鋼與鍍鋅鋼則會產生鏽皮與鋅溶出，汙染冷卻液並堵塞冷板微流道，均嚴禁使用於 TCS 迴路。
> A、C、D 均為合規的濕潤材料選用與送審文件。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；業主方送審審查實務。

## [送審] 業主方審查 TCS 送審文件時，若發現承包商的「沖洗計畫」僅寫明「以純水循環沖洗 8 小時後排放」，審查意見應如何開立？
level: 2
- [ ] 予以核備，連續沖洗 8 小時已足夠帶走所有管內焊渣與雜質
- [ ] 要求改為「連續沖洗 24 小時後排放」即可核定辦理
- [x] 退回補充：未見取樣點位置、取樣方法、檢驗項目（如顆粒計數與濁度）及連續合格次數之允收標準，請依業主規範補充
- [ ] 要求承包商直接連接 IT 機櫃冷板一起參與 8 小時循環沖洗
> **正解 C**：TCS 管網清潔度驗收是以「穩定循環下連續取樣檢驗合格」（例如依 ISO 4406 顆粒計數碼、目視與濁度）為結案基準，而非固定沖洗時數；送審計畫必須量化取樣點、檢驗項目、合格標準與連續合格次數。
> A、B 僅看沖洗時間無法確認管內無殘留微粒；D 會直接堵塞 IT 機櫃冷板微流道。
> 出處：業主方送審審查實務；ISO 4406。

## [送審] 審查 TCS 管路水力計算書與「試壓計畫、快接頭型錄」時，下列哪些審查查核要點是正確的？（複選）
level: 3
- [x] 試壓計畫須依 ASME B31.9 等採用標準載明試驗壓力、保壓時間、允許壓降及「溫度補償方式」
- [x] 系統設計耐壓須涵蓋「靜水頭 ＋ CDU 泵浦關斷揚程」，並確認未超過快接頭、軟管與冷板的最低額定耐壓
- [x] 快接頭壓降不可僅抄錄型錄公稱標稱值，須依單櫃設計流量與指定冷卻液查取「流量—壓降曲線」
- [ ] 氣壓試壓與水壓試壓風險相同，送審時不需另外檢附分段升壓與警戒安全計畫
- [ ] 為確認快接頭強度，可於 L2 試壓階段直接將全數機櫃冷板與快接頭納入 1.5 倍系統水壓試驗
> **正解 A、B、C**：閉式管網保壓期間受環境溫度變化會造成壓力漂移，必須寫明溫度補償方式（A 對）；末端閥關閉時系統壓力可達靜水頭加泵浦關斷揚程，不得超過末端最低耐壓元件（B 對）；快接頭壓降隨流量平方成長，須依實際單櫃流量查曲線（C 對）。
> D 錯在氣壓試壓儲能風險極高，必須另附嚴格的分段升壓、安全閥與警戒隔離計畫；E 錯在機櫃冷板與部分快接頭耐壓低於幹管試驗壓力，試壓時必須隔離。
> 出處：ASME B31.9（Building Services Piping）；OCP UQD 公開規格；業主方送審審查實務。

## [施工] 下圖為 TCS 不鏽鋼管路 TIG 焊接施工內視鏡抽檢的兩種對比結果。施工規範強制要求管內必須進行「背面充氬（back purge，純度 ≥ 99.99%）」，其最主要的目的為何？
level: 1
```svg
<svg viewBox="0 0 560 220" role="img" aria-label="TCS 不鏽鋼 TIG 焊背面充氬與未充氬內壁對比示意圖">
  <rect x="0" y="0" width="560" height="220" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="190" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：管內背面充氬保護</text>
  <rect x="35" y="70" width="215" height="55" fill="var(--ok)" fill-opacity="0.1" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="42" y="73" width="12" height="49" fill="var(--mute)"/>
  <rect x="231" y="73" width="12" height="49" fill="var(--mute)"/>
  <line x1="142" y1="60" x2="142" y2="72" stroke="var(--brand)" stroke-width="4"/>
  <text x="142" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">Ar 氬氣置換氧氣</text>
  <text x="142" y="155" text-anchor="middle" font-size="12" fill="var(--ink)">焊道內壁平滑光亮</text>
  <text x="142" y="176" text-anchor="middle" font-size="12" fill="var(--mute)">不產生氧化皮與顆粒</text>

  <rect x="290" y="15" width="255" height="190" rx="8" fill="var(--panel)" stroke="var(--hot)" stroke-width="1.8"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">✕ 錯誤：未充氬保護</text>
  <rect x="310" y="70" width="215" height="55" fill="var(--hot)" fill-opacity="0.1" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="M402 70 Q417 88 432 70 Z" fill="var(--hot)"/>
  <path d="M402 125 Q417 107 432 125 Z" fill="var(--hot)"/>
  <text x="417" y="102" text-anchor="middle" font-size="12" fill="var(--mute)">管內殘留空氣（含氧）</text>
  <text x="417" y="155" text-anchor="middle" font-size="12" fill="var(--hot)">內壁氧化發黑（糖化）</text>
  <text x="417" y="176" text-anchor="middle" font-size="12" fill="var(--mute)">通液後剝落恐堵死冷板</text>
</svg>
```
- [ ] 加速焊道冷卻速度以縮短現場施工工期
- [ ] 藉由氬氣滲碳來增加不鏽鋼管壁的機械降伏強度
- [x] 置換管內氧氣避免焊道背面高溫氧化（糖化），防止運轉後氧化皮剝落堵塞冷板並維持耐蝕性
- [ ] 用於吹除管材外表面的防鏽油漆與灰塵
> **正解 C**：TIG 焊接高溫下若管內殘留氧氣，不鏽鋼焊道內面會發生嚴重氧化（俗稱「糖化」Sugaring），不僅破壞鈍化膜降低耐蝕性，運轉通液後脆弱的氧化皮會剝落成硬質顆粒，直接流向冷板微流道造成堵塞。
> A、B、D 均非背面充氬的冶金與潔淨度目的。
> 出處：ASME Section IX；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [施工] TCS 管網完成水壓試驗後，若因工期安排無法立即進行沖洗與充填 PG25 冷卻液，現場應如何處理？
level: 2
- [ ] 將試壓用的水繼續留在管內維持正壓，等待日後接機
- [x] 徹底排空試壓水並以乾燥氣體（如吹氮）吹乾管內，避免殘水滋生細菌與生物膜
- [ ] 直接將防腐蝕劑濃縮液倒入試壓水中混用封存
- [ ] 打開所有末端閥門自然通風乾燥一個月
> **正解 B**：水壓試驗後的殘水若長時間滯留管內形成死水，極易滋生細菌並形成難以清除的生物膜（Biofilm），後續充入 PG25 後會持續污染與堵塞冷板微流道，因此必須排空並吹氮乾燥。
> A 會滋生生物膜；C 無法取代預混配方且未除菌；D 打開閥門會讓白區粉塵與濕氣進入管內。
> 出處：原廠 IOM 通則；ASHRAE TC 9.9 液冷指引。

## [施工] 現場進行 TCS 不鏽鋼管路安裝與壓接密封作業時，下列哪一項做法是正確的？
level: 2
- [ ] 為節省採購成本，將碳鋼管路使用過的砂輪片與鋼刷共用在 316L 不鏽鋼切管上
- [ ] 使用一般礦物黃油潤滑 EPDM O-ring，以減少壓接或快接頭組裝阻力
- [x] 使用不鏽鋼專用冷切機切管、去毛邊並隨時封蓋管口，且採用與 EPDM 及冷卻液相容的專用潤滑劑
- [ ] 若使用砂輪片切割不鏽鋼管，不需清除內部粉屑，待日後靠沖洗帶出即可
> **正解 C**：碳鋼工具共用會將鐵屑嵌入不鏽鋼表面引發鏽蝕；一般礦物油脂會導致 EPDM 密封圈膨潤失效引發慢漏並污染冷卻液。因此必須工具專用、冷切去毛邊封蓋，並使用經認可的相容潤滑劑。
> A、B、D 均為 TCS 施工常見嚴重缺失。
> 出處：ASHRAE TC 9.9 液冷指引；現場潔淨施工規範。

## [試車] L5 系統整合測試時，使用液冷假負載測試單一機櫃，實測流量為 180 L/min（採用 PG25，取 45 °C 物性 ρ = 1,010 kg/m³、cp = 3.94 kJ/kg·K），測得進櫃溫度 38.0 °C、出櫃溫度 47.5 °C。該機櫃實測液冷散熱量約為多少 kW？
level: 2
answer: 113.4 ± 1 kW
> **正解 113.4 kW**：先求質量流率 $\dot{m} = (180 / 60,000) \times 1,010 = 3.03\text{ kg/s}$，溫升 $\Delta T = 47.5 - 38.0 = 9.5\text{ K}$。
> 代入熱量公式 $Q = \dot{m} \times c_p \times \Delta T = 3.03 \times 3.94 \times 9.5 \approx \mathbf{113.41\text{ kW}}$。
> 若誤以純水 $1.163 \times 10.8\text{ m}^3\text{/h} \times 9.5$ 計算會高估熱量約 5%。
> 出處：ASHRAE Guideline 1.1；PG25 溫度物性表（⚠ 推測）。

## [試車] 進行 TCS L4/L5 流量分配與溫升測試時，為什麼不能使用傳統機房「純加熱空氣」的負載組（Air Load Bank）？
level: 2
- [ ] 因為純加熱空氣的負載組電費單價比較高
- [x] 因為空氣負載組無法接入快接頭並把熱量傳給冷卻液，必須使用流阻相近的液冷負載組才能驗證流量分配與 ΔT
- [ ] 因為空氣負載組無法在室內白區環境使用
- [ ] 因為空氣負載組會造成機房露點大幅下降
> **正解 B**：驗證 TCS 迴路必須模擬實際 IT 機櫃的液冷流阻與熱傳路徑，只有可連接快接頭、流阻相近且將熱量直接排入冷卻液的液冷假負載（Liquid Load Bank），才能實測每櫃流量分配（特別是最不利機櫃）與供回液溫升 ΔT。
> A、C、D 均非正確工程原因。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；TCS 試車實務。

## [維運] 維運期間定期取樣檢測 TCS 冷卻液（PG25），若化驗結果顯示「折射計濃度偏低、pH 值下降、且銅/鐵金屬離子上升」，最合理的研判為何？
level: 1
- [ ] 系統雙聯過濾器精度太細，把乙二醇分子過濾掉了
- [x] 曾誤以純水或自來水補液導致濃度與抑制劑被稀釋，並伴隨二醇氧化或抑制劑消耗引起管路腐蝕
- [ ] 系統內殘留過多氮氣導致溶液酸化
- [ ] 機房環境溫度設定過低造成冷卻液析出
> **正解 B**：濃度偏低代表補入了純水或漏液後補錯液；抑制劑遭稀釋或耗盡後，乙二醇氧化產生有機酸使 pH 下降，進而腐蝕金屬並使對應的 Cu、Fe 金屬離子濃度上升。
> A 錯在過濾器僅攔截懸浮微粒無法過濾溶解的乙二醇；C、D 均不會造成濃度下降與金屬離子同步上升。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；冷卻液維護手冊通則。

# 題組：某資料中心 TCS 流量驗證與大量新機櫃上線維運案例
某資料中心採「直接回水」Row manifold 供應 10 台並聯液冷機櫃（R1 近端至 R10 遠端），CDU 壓差感測點依設計設於最不利機櫃 R10 處，且現場已完成 Day-1 清潔度與冷卻液基準建檔。試車與後續機櫃大量上線擴充期間，監測記錄了下列兩項數據變化，如下圖所示。
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="TCS 流量分配校核與新機櫃上線後過濾器壓差趨勢圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="245" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">L4 試車：各櫃實測流量分佈</text>
  <line x1="45" y1="210" x2="255" y2="210" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="45" y1="60" x2="45" y2="210" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="45" y1="115" x2="255" y2="115" stroke="var(--hot)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="252" y="108" text-anchor="end" font-size="12" fill="var(--hot)">IT 最小流量下限</text>
  <rect x="65" y="80" width="24" height="130" fill="var(--brand)"/>
  <rect x="115" y="90" width="24" height="120" fill="var(--brand)"/>
  <rect x="165" y="100" width="24" height="110" fill="var(--brand)"/>
  <rect x="215" y="106" width="24" height="104" fill="var(--ok)"/>
  <text x="77" y="228" text-anchor="middle" font-size="12" fill="var(--ink)">R1</text>
  <text x="127" y="228" text-anchor="middle" font-size="12" fill="var(--ink)">R4</text>
  <text x="177" y="228" text-anchor="middle" font-size="12" fill="var(--ink)">R7</text>
  <text x="227" y="228" text-anchor="middle" font-size="12" fill="var(--ink)">R10</text>
  <text x="142" y="248" text-anchor="middle" font-size="12" fill="var(--mute)">外接超音波流量計實測</text>

  <rect x="290" y="15" width="255" height="245" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">維運：新櫃上線後過濾器壓差</text>
  <line x1="320" y1="210" x2="530" y2="210" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="320" y1="60" x2="320" y2="210" stroke="var(--ink)" stroke-width="1.5"/>
  <line x1="320" y1="90" x2="530" y2="90" stroke="var(--hot)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="526" y="83" text-anchor="end" font-size="12" fill="var(--hot)">更換警戒上限</text>
  <polyline points="335,190 385,186 425,178 465,120 515,82" fill="none" stroke="var(--warn)" stroke-width="2.5"/>
  <line x1="425" y1="65" x2="425" y2="210" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="425" y="228" text-anchor="middle" font-size="12" fill="var(--brand)">大量新櫃接入</text>
  <text x="417" y="248" text-anchor="middle" font-size="12" fill="var(--mute)">過濾器 ΔP 急遽上升</text>
</svg>
```

## [試車] L4 系統功能測試時，工程師使用外接校正超音波流量計量測 R1–R10 各櫃流量（如左圖）並與 CDU 內建流量計比對總流量。關於此測試步驟，下列敘述何者正確？
level: 3
- [ ] 只要 CDU 總流量達標，各櫃流量差異不影響驗收，不需量測最不利機櫃 R10
- [x] 先以外接超音波流量計比對 CDU 總流量確認讀值可信，再檢核最不利機櫃 R10 仍高於 IT 最小流量下限即為合格
- [ ] R1 流量高於 R10 代表直接回水設計失敗，必須拆除重改成反向回水
- [ ] 若要模擬機櫃上線切換，應直接關閉所有 10 櫃分支閥確認 CDU 停機
> **正解 B**：試車規範要求先以外接校正儀器比對 CDU 流量計讀值（消除 PG25 物性與直管段偏差），再逐櫃量測流量分配；在直接回水配置下 R1 略高於 R10 屬正常現象，只要最不利機櫃 R10 仍高於 IT 最小流量下限即符合驗收要求。
> A 錯在總流量達標不代表末端機櫃流量足夠；C 錯在設計階段已容許合理偏差，只要 R10 達標即不需重改管網；D 錯在關閉全數分支閥會讓泵浦進入關斷狀態。
> 出處：ASHRAE Guideline 1.1；TCS 試車程序。

## [維運] 維運階段當「大量新液冷機櫃上線」接入既有 TCS 迴路時，出現如右圖所示的過濾器壓差急遽上升現象，最常見的原因與應採取的對策為何？
level: 3
- [ ] 系統靜壓過高導致濾芯被壓扁，應直接拆除過濾器濾芯運轉
- [x] 新機櫃內部帶入殘留微粒或空氣，上線期間須加密監視過濾器壓差與冷卻液品質，並適時切換清洗或更換濾芯
- [ ] 新機櫃接上後造成 PG25 黏度突然增加十倍，應立即加入大量純水稀釋
- [ ] 應將 CDU 切換至手動全速定流量模式，靠高流速把雜質衝過冷板
> **正解 B**：新液冷機櫃的冷板、軟管與接頭在出廠與搬運過程中常帶入微粒雜質與空氣，大量上線初期是主要污染源。正確對策為上線期間加密監視過濾器壓差與顆粒數，達更換警戒值時切換雙聯濾筒更換濾芯。
> A 拆除濾芯會讓微粒直接堵死冷板；C 不可加純水稀釋；D 高流速定流量會衝高壓差且加速雜質進入冷板。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；原廠保養手冊通則。

## [維運] 承上題情境，若後續在單一機櫃上線操作（接上快接頭與開閥）或發生快接頭慢漏時，下列哪一項現場作業程序是正確的？
level: 3
- [ ] 發現單櫃分支慢漏 PG25 時，直接以清水沖洗地面並排入機房雨水排水溝即可
- [ ] 新機櫃上線時快速全開分支隔離閥，利用水錘衝出管內空氣
- [x] 上線前備妥承漏盤與吸液材，確認快接頭清潔與 O-ring 完整後緩慢開閥排氣；若發生 PG25 漏液須以吸液材回收並依 SDS 處置
- [ ] 若發現冷卻液濃度偏高（水分散失），直接加入自來水調整至目標濃度
> **正解 C**：機櫃上下線必須準備承漏盤與吸液材，依序檢查快接頭、緩開分支閥並排氣檢漏；PG25 屬化學冷卻液，嚴禁排入雨水系統，須依安全資料表（SDS）處置。
> A 違反環保與安全規範；B 快速開閥會產生水錘與氣泡衝擊；D 自來水含離子與微生物，不可直接加入 TCS 系統。
> 出處：ASHRAE TC 9.9 液冷指引；冷卻液 SDS 通則。

# /題組
