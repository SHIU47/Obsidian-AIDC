---
title: 製程排氣 · 分流 · 靜壓與風量計算
---

## [原理] 無塵室中酸性排氣（AEX）與鹼性排氣（BEX）為何嚴禁在機台端（POC）或主管內混排？
level: 1
- [ ] 會導致排氣溫度急遽升高超過 200 °C
- [x] 酸鹼氣體接觸會反應生成白色結晶鹽類（如氯化銨 NH₄Cl），短時間內堵塞風管與洗滌塔
- [ ] 會使排氣風機葉輪轉速自動下降
- [ ] 會造成鍍鋅風管表面產生靜電火花
> **正解 B**：無機酸氣（如 HCl）與鹼性氣體（如 NH₃）接觸會迅速發生氣相酸鹼中和反應，生成固體白色結晶鹽（如 NH₄Cl）沉積在管壁、風門與洗滌塔填充材上，短時間內造成壓損暴增甚至完全堵死管路。
> 酸鹼混排主要危害為固體結晶堵塞與腐蝕，而非溫度升至 200 °C（A 錯）；風機轉速由 VFD 控制不會自行下降（C 錯）；靜電火花屬 VEX 有機溶劑未接地風險（D 錯）。
> 出處：NFPA 318；ACGIH《Industrial Ventilation》；製程排氣設計基準。

## [原理] 排氣風管內設計風速為 14 m/s（空氣密度取 1.2 kg/m³），管內氣流動壓 P_v 約為多少 Pa？
level: 1
answer: 117.6 ± 1.5 Pa
> **正解 117.6 Pa**：依氣流動壓公式 P_v = 1/2 ρv²，代入 ρ = 1.2 kg/m³、v = 14 m/s，得 P_v = 0.5 × 1.2 × 14² = 0.6 × 196 = 117.6 Pa。風速越高，動壓以速度平方倍上升，彎頭、三通等局部阻力損失（ΔP = C · P_v）也會等比例放大。
> 出處：ASHRAE Handbook—Fundamentals「Duct Design」。

## [原理] 下圖為無塵室製程排氣四大系統（GEX / AEX / BEX / VEX）於機台 POC 端之分流與末端處理架構示意圖，關於各系統嚴禁混排與材質選用原則，下列何者正確？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="製程排氣四大系統分流與末端處理架構示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="25" y="45" width="95" height="210" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="72" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">製程機台</text>
  <text x="72" y="165" text-anchor="middle" font-size="12" fill="var(--mute)">(POC 接點)</text>
  <!-- 4 lines -->
  <line x1="120" y1="70" x2="295" y2="70" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="208" y="60" text-anchor="middle" font-size="12" fill="var(--ok)">GEX/HEX（一般熱氣）</text>
  <rect x="295" y="50" width="235" height="40" rx="4" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="412" y="75" text-anchor="middle" font-size="12" fill="var(--ink)">GI 鍍鋅鋼板 → 直排或濾網</text>

  <line x1="120" y1="125" x2="295" y2="125" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="208" y="115" text-anchor="middle" font-size="12" fill="var(--hot)">AEX（HF/HCl 酸氣）</text>
  <rect x="295" y="105" width="235" height="40" rx="4" fill="var(--panel)" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="412" y="130" text-anchor="middle" font-size="12" fill="var(--ink)">FM 4910 PP/FRP → 鹼洗塔</text>

  <line x1="120" y1="180" x2="295" y2="180" stroke="var(--warn)" stroke-width="2.5"/>
  <text x="208" y="170" text-anchor="middle" font-size="12" fill="var(--warn)">BEX（NH₃/胺 鹼氣）</text>
  <rect x="295" y="160" width="235" height="40" rx="4" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="412" y="185" text-anchor="middle" font-size="12" fill="var(--ink)">PP/FRP/SUS → 酸洗塔</text>

  <line x1="120" y1="235" x2="295" y2="235" stroke="var(--dp)" stroke-width="2.5"/>
  <text x="208" y="225" text-anchor="middle" font-size="12" fill="var(--dp)">VEX（VOC 有機溶劑）</text>
  <rect x="295" y="215" width="235" height="40" rx="4" fill="var(--panel)" stroke="var(--dp)" stroke-width="1.6"/>
  <text x="412" y="240" text-anchor="middle" font-size="12" fill="var(--ink)">SUS 滿焊接地 → 轉輪+RTO</text>
</svg>
```
- [ ] GEX 鍍鋅鋼板風管可兼接少量 HF 酸氣，以節省管路空間
- [ ] VEX 有機溶劑可與強氧化性酸氣（如濃硝酸 HNO₃）合併排入同一支管
- [x] 四類系統須於機台 POC 端即獨立分流；VEX 採不燃金屬滿焊管並做好等電位接地，且禁混強氧化性酸氣
- [ ] 若廠房空間不足，AEX 與 BEX 可先於支管混合，進入洗滌塔前再分開處理
> **正解 C**：GEX、AEX、BEX、VEX 必須在機台端（POC）嚴格分流至對應處理設備；其中 VEX 含可燃有機溶劑，須採連續滿焊不鏽鋼管並設法蘭等電位接地防靜電火花，且嚴禁混入強氧化性酸氣（如 HNO₃）以免發生氧化放熱或燃爆風險。
> 鍍鋅鋼板（GI）不可用於酸鹼或高濕腐蝕氣體（A 錯）；VEX 嚴禁混入強氧化酸（B 錯）；AEX 與 BEX 若先混合會在支管內立即生成氯化銨結晶堵死管路（D 錯）。
> 出處：NFPA 318；ACGIH《Industrial Ventilation》。

## [原理] 製程排氣系統採用「主管定靜壓控制（搭配 VFD 變頻器）」的主要目的為何？
level: 1
- [ ] 讓排氣風機永遠以 100% 額定轉速全速運轉
- [x] 當部分機台啟停或風門動作時，維持主管負壓穩定，避免各支管風量互相干擾並節省電耗
- [ ] 完全消除風管內部的酸霧冷凝水，不需設置低點排液
- [ ] 取代末端濕式洗滌塔與 RTO 的廢氣處理功能
> **正解 B**：製程機台端要求穩定的 POC 接點負壓。當部分機台切換待機或關小風門時，主管多組靜壓傳送器回授給 VFD 即時調降轉速，既可維持主管負壓穩定（避免其餘支管負壓飆高或波動），又可大幅降低風機軸功率（依相似定律 P ∝ N³）。
> 並非永遠滿載運轉（A 錯）；定靜壓控制無法消除管內冷凝（C 錯）；亦不能取代末端尾氣處理設備（D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications；ACGIH《Industrial Ventilation》。

## [設計] 某酸性排氣（AEX）支管設計風量為 5,400 CMH，若設計管內風速為 10 m/s，所需的圓形風管內徑約為多少 mm？
level: 1
answer: 437 ± 5 mm
> **正解 437 mm**：先將風量換算為 m³/s：Q = 5,400 / 3,600 = 1.5 m³/s。所需風管斷面積 A = Q / v = 1.5 / 10 = 0.15 m²。由圓面積公式 A = πD² / 4 反推內徑：D = √(4A / π) = √(0.6 / π) ≈ 0.4370 m = 437 mm。支管風速常見設計於 8–12 m/s，含霧滴或粉塵時須 ≥ 8 m/s 防沉積。
> 出處：ASHRAE Handbook—Fundamentals；製程排氣設計基準。

## [設計] 若受限於技術夾層淨高，將圓形排氣風管改為寬 800 mm、高 400 mm 的矩形風管，依 Huebscher 等摩擦公式換算圓形當量直徑 D_e 約為多少 mm？
level: 2
answer: 609 ± 5 mm
> **正解 609 mm**：依 Huebscher 等摩擦當量直徑公式 D_e = 1.30 × ((a × b)^(0.625))/((a + b)^(0.25))，代入 a = 800 mm、b = 400 mm：(800 × 400)^(0.625) = 320,000^(0.625) ≈ 2,758.9；(800 + 400)^(0.25) = 1,200^(0.25) ≈ 5.8857。故 D_e = 1.30 × 2,758.9 / 5.8857 ≈ 609.4 mm。矩形風管應避免過大高寬比，否則摩阻與表面積均顯著增加。
> 出處：ASHRAE Handbook—Fundamentals「Duct Design」。

## [設計] 設計製程排氣管路與風機選型時，下列哪一項做法最容易導致「系統阻力算不準」或「裕度重複疊乘浪費電耗」？
level: 2
- [ ] 摩阻設計基準取 100–400 Pa/m，長距離高靜壓主管取較低值以節省風機電耗
- [ ] 阻力計算明確納入末端洗滌塔與過濾器的「終期壓損（Dirty Pressure Drop）」
- [x] 在機台需求、支管同時使用率、主管風量及風機揚程四個層級分別各乘 1.15 倍安全係數
- [ ] 並聯排氣風機出入口配置氣密電動隔離風門，防止待機風機倒轉或毒氣倒灌
> **正解 C**：安全裕度（含未來擴充與洩漏預留）只應在一個明確層級套用，不可在機台、支管、主管與風機揚程四處重複疊乘（否則總倍率達 1.15⁴ ≈ 1.75 倍），導致風機與管徑嚴重過大、長期低載高耗電且易造成控制追逐。
> A、B、D 均為符合 ASHRAE 與 ACGIH 規範之正確設計原則。
> 出處：ASHRAE Handbook；工程計算裕度原則。

## [送審] 業主方審查酸性排氣（AEX）塑膠風管（如 PP / FRP）送審文件時，除耐化學腐蝕相容性表外，最應額外要求哪一項關鍵安全證明？
level: 1
- [ ] AHRI 550/590 性能認證
- [x] 無塵室阻燃測試報告（如 FM 4910 / FM 4922 或 ASTM E84 阻燃等級證明）
- [ ] CTI STD-201 熱力性能認證
- [ ] ASHRAE 34 冷媒安全分類報告
> **正解 B**：可燃性塑膠風管（PP / PVC / FRP）若無認證阻燃特性，火災時火焰與濃煙會沿排氣管迅速蔓延至全廠無塵室；半導體與無塵室通常強制要求 FM 4910（PP/PVC）或 FM 4922 / ASTM E84（FRP）阻燃材料證明（管內撒水介面請消防專業另行審查）。
> AHRI 550/590 屬冰水機（A 錯）；CTI STD-201 屬冷卻水塔（C 錯）；ASHRAE 34 屬冷媒分類（D 錯）。
> 出處：NFPA 318；FM 4910 / 4922；業主方送審審查實務。

## [送審] 審查 N+1 備援排氣風機選型計算書時，業主方應特別核對哪一項關鍵工況，以避免現場發生連鎖跳機？
level: 2
- [ ] 僅確認所有風機同時運轉在 50% 部分負載時的靜壓效率
- [x] 當其中一台風機故障跳脫時，其餘在線風機承擔全系統風量時的操作點是否遠離喘振區且馬達不致過載
- [ ] 核對風機外殼油漆顏色與無塵室牆面是否一致
- [ ] 確認排氣風管保溫厚度是否與冰水管保溫厚度完全相同
> **正解 B**：N+1 備援系統的成敗在於「單機跳脫瞬間」，在線風機必須立即補上全系統風量；若計算書只核對正常均分負載工況，單台跳機後其餘風機風量驟增，極易因馬達過載跳脫引發全線連鎖停機。此外，風機設計應納入終期壓損且馬達留 10–15% 以上餘裕。
> 只看 50% 均分負載無法驗證備援切換極端工況（A 錯）；油漆顏色（C）與冰水保溫厚度（D）均非備援選型關鍵。
> 出處：AMCA 201；業主方送審審查實務。

## [送審] 業主方審查製程排氣送審文件與圖面時，下列哪些情況屬於應退回要求補正的常見重大缺漏？（複選）
level: 3
- [x] 氣動阻力計算書中，末端洗滌塔僅採「乾淨狀態壓損」計算，未採「終期堵塞壓損」
- [x] 圖面顯示 AEX 排氣水平管低點排液（Drain）直接排入一般雨水或生活排水溝
- [x] 風機進出口未預留直管段，且計算書未計入系統效應（System Effect）壓損折減
- [ ] 送審文件已附 VEX 風管跨接接地詳圖與防爆等級證明，並標註「電氣及防爆部分請相關專業另行審查」
- [ ] PP/FRP 塑膠風管長直管段已於圖面標示伸縮節與固定支點位置
> **正解 A、B、C**：末端洗滌塔積垢堵塞後壓損會顯著升高，未採終期壓損會導致後期風量不足（A）；AEX 排液含強酸冷凝液，不可接入一般排水溝，必須依分流接入酸性廢水收集系統並設水封（B）；風機進出口直管段不足且未計入 System Effect 會使實測全壓大幅低於曲線值（C）。
> D（明確分界電氣防爆由相關專業另審）與 E（標示塑膠管伸縮補償）均為合格送審應具備的內容。
> 出處：AMCA 201；SMACNA；業主方送審審查實務。

## [施工] 在無塵室有機溶劑排氣（VEX）SUS 滿焊風管的法蘭連接處加裝「銅編織跨接線」，其主要功能為何？
level: 1
- [ ] 增加不鏽鋼法蘭螺栓的抗拉強度
- [x] 確保風管全線等電位接地，防止溶劑氣流摩擦產生的靜電累積放電火花
- [ ] 吸收風管因室溫變化產生的軸向熱脹冷縮
- [ ] 作為日後法蘭拆卸維修時的吊掛施力點
> **正解 B**：VEX 法蘭間使用的 PTFE 或氟橡膠（FKM）墊片多為電氣絕緣體，若未於法蘭間加裝銅編織跨接線導通，個別管段會成為孤立導體而蓄積氣流摩擦靜電，對易燃有機溶劑氣體構成火花引燃爆炸風險。
> 銅編織線無結構抗拉功能（A 錯）；亦非熱膨脹伸縮接頭（C 錯）或吊掛點（D 錯）。
> 出處：NFPA 318；SMACNA；無塵室排氣施工規範。

## [施工] 下圖為某無塵室酸性（AEX）與有機（VEX）排氣風管現場施工查驗示意圖，圖中標示 ①～④ 四處施工細節，請問哪兩處已違反施工規範？（複選）
level: 2
```svg
<svg viewBox="0 0 560 310" role="img" aria-label="製程排氣風管施工安裝查驗示意圖">
  <rect x="0" y="0" width="560" height="310" fill="var(--bg)"/>
  <!-- Horizontal duct with slope -->
  <polyline points="40,95 270,110 270,150 40,135" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="155" y="82" text-anchor="middle" font-size="12" fill="var(--ok)">水平坡度 1/150 流向集液點</text>
  <!-- U-trap at 220 -->
  <polyline points="220,147 220,210 245,210 245,190 270,190" fill="none" stroke="var(--cold)" stroke-width="2.5"/>
  <circle cx="195" cy="185" r="11" fill="var(--brand)"/>
  <text x="195" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="145" y="232" text-anchor="middle" font-size="12" fill="var(--ink)">U 型水封高度 &gt; 最大負壓</text>
  <!-- Elbow & Pitot/Static tap 2 -->
  <path d="M270 110 Q320 110 320 160 L320 220" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <path d="M270 150 Q282 150 282 162 L282 220" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="290" cy="145" r="5" fill="var(--hot)"/>
  <circle cx="338" cy="145" r="11" fill="var(--brand)"/>
  <text x="338" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="355" y="149" font-size="12" fill="var(--hot)">取壓孔裝在彎頭內側</text>
  <!-- Flange with silicone 3 -->
  <line x1="360" y1="95" x2="360" y2="155" stroke="var(--ink)" stroke-width="3"/>
  <line x1="368" y1="95" x2="368" y2="155" stroke="var(--ink)" stroke-width="3"/>
  <rect x="360" y="95" width="160" height="60" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <circle cx="400" cy="70" r="11" fill="var(--brand)"/>
  <text x="400" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="435" y="60" text-anchor="middle" font-size="12" fill="var(--hot)">漏風處塗抹矽利康修補</text>
  <!-- Flange bonding 4 -->
  <line x1="455" y1="90" x2="455" y2="160" stroke="var(--ink)" stroke-width="3"/>
  <line x1="463" y1="90" x2="463" y2="160" stroke="var(--ink)" stroke-width="3"/>
  <path d="M448 162 Q459 175 470 162" fill="none" stroke="var(--warn)" stroke-width="2.5"/>
  <circle cx="459" cy="195" r="11" fill="var(--brand)"/>
  <text x="459" y="199" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="459" y="222" text-anchor="middle" font-size="12" fill="var(--ok)">法蘭加裝銅編織跨接線</text>
</svg>
```
- [ ] ① 含酸霧水平風管維持 1/150 坡度流向集液點，低點設高度大於最大負壓水柱之 U 型水封
- [x] ② 主管靜壓傳送器取壓孔安裝於 90° 彎頭內側紊流區
- [x] ③ 氣密測試發現法蘭接縫漏風時，直接在表面塗抹一般矽利康（Silicone）封堵重測
- [ ] ④ VEX 不鏽鋼風管法蘭間加裝銅編織跨接線維持等電位接地
> **正解 B、C**：② 處將靜壓取壓孔設在彎頭內側（或風門正後方）紊流區，會使靜壓訊號劇烈震盪，導致 VFD 追逐（Hunting）；③ 處在洩漏測試不合格時嚴禁用矽利康臨時塗抹充數，因矽利康會被酸鹼或溶劑腐蝕剝落導致毒氣外洩，必須洩壓後重新焊接、積層修補或更換耐蝕墊片（PTFE / FKM）後重測。
> ① 設坡度與足夠高度的 U 型水封（A）、④ VEX 法蘭設銅編織跨接線（D）均為正確施工做法。
> 出處：SMACNA（Leakage Manual）；ACGIH《Industrial Ventilation》；排氣施工查驗實務。

## [施工] 針對塗層風管（如 ETFE / PTFE 塗層 SUS）與 FRP 風管施工階段的內部檢查點（Hold Point），下列敘述何者正確？
level: 2
- [ ] 塗層風管可直接在現場以氧乙炔氣割開孔再補漆即可
- [x] 風管封閉對接前必須檢查內壁塗層或耐蝕層（Resin-rich layer）無刮傷、氣泡或未固化並拍照存證
- [ ] FRP 對接積層（Butt-and-Strap）只要外層包覆玻璃纖維即可，內襯層有無針孔不影響使用
- [ ] 塑膠風管氣密測試應安排在全線保溫包覆完成之後進行，以節省測試時間
> **正解 B**：ETFE 內塗層與 FRP 內襯耐蝕層一旦在封閉對接前受損、留有氣泡或未固化，酸氣會直接滲透基材造成腐蝕穿孔且封閉後無法目視檢查，因此必須設為施工 Hold Point 檢查並拍照存證。
> 現場氣割會嚴重破壞 ETFE 內塗層（A 錯）；FRP 內襯層出現針孔會導致酸液滲入結構層分層破損（C 錯）；氣密測試必須在保溫或包覆前分段執行（D 錯）。
> 出處：SMACNA（FRP / PVC Construction）；無塵室排氣施工品質規範。

## [試車] 風管系統試車（L3）進行第一次送風點動與啟動前，下列哪一項 Pre-start 檢查最為關鍵？
level: 1
- [ ] 確認風管外部保溫與油漆識別色帶已全部完工
- [x] 確認葉輪轉向與殼體箭頭一致、下游至少有支管或旁通開啟（禁 Dead-head），且低點排液水封已注水充滿
- [ ] 確認洗滌塔循環槽內的酸鹼藥劑濃度已調至 100% 原液
- [ ] 確認無塵室生產機台已全部開始進行晶圓蝕刻
> **正解 B**：首次啟動前，必須手動盤車確認無卡阻、點動目視確認葉輪轉向與殼體箭頭一致（離心風機反轉仍有部分風量但效率極差且電流異常）、確認至少一路下游或測試旁通開啟（嚴禁全閉 Dead-head 運轉），並確認低點 U 型水封已注水充滿以防空氣短路吸入。
> 保溫油漆（A）非開機安全必要條件；藥劑不可加至 100% 原液（C 錯）；製程機台不可能在排氣尚未試車完成前就投產（D 錯）。
> 出處：ASHRAE Guideline 0；NEBB TAB 程序標準；排氣試車規範。

## [試車] 排氣系統進行 TAB 風量平衡與 L4 變動負載測試時，下列哪一項驗收做法與指標符合規範？
level: 2
- [ ] 支管風量平衡完成後，無需再覆核主管總風量與風機操作點
- [x] 採皮託管等面積網格法調平衡使支管誤差在 ±10% 內，並快速關閉/開啟 20–30% 支管風門測試主管靜壓超調與穩態波動（±25 Pa 內）
- [ ] 只要在風機出口量測電流即可，不需逐一量測各機台 POC 支管風量
- [ ] 模擬斷電時應關閉全部隔離風門，讓主管靜壓瞬間掉至 0 Pa 以保護機台
> **正解 B**：TAB 風量平衡須採皮託管（Pitot Tube）等面積網格法或經校正流量計調整各 POC 支管（誤差常見 ±10% 內），並二次覆核主管總風量；L4 系統功能測試須快速切換 20–30% 模擬支管風門，檢核定靜壓 PID 響應速度與超調量（穩態波動常見 ±25 Pa 內）。
> 調完支管必須二次覆核總風量（A 錯）；只測風機電流無法確認各機台 POC 風量達標（C 錯）；主管靜壓歸零會觸發全線機台低壓警報停機（D 錯）。
> 出處：NEBB TAB 程序標準；AMCA 210 / 204；排氣試車驗收實務。

## [維運] 日常維運紀錄中，發現排氣機台開機數量未變，但排氣風機 VFD 輸出頻率與馬達電流卻逐月持續爬升，最可能的原因為何？
level: 1
- [ ] 大氣氣壓逐月微幅下降
- [x] 下游洗滌塔填充材或風管內部發生酸鹼結晶積垢堵塞，導致系統阻力上升
- [ ] 風管外部保溫棉吸水變重
- [ ] 無塵室正壓設定值被調高了 5 Pa
> **正解 B**：系統阻力係數上升時，定靜壓控制的 VFD 必須提高風機轉速以克服額外的下游阻力來維持主管負壓與排氣風量，直接反映在輸出頻率與電流雙雙爬升；常見主因為洗滌塔結晶堵塞或風管內壁積垢。
> 大氣壓微幅變化不會造成逐月單向爬升（A 錯）；保溫棉吸水不影響管內氣流阻力（C 錯）；室壓微調 5 Pa 不會使排氣壓損逐月持續攀升（D 錯）。
> 出處：ASHRAE Handbook（O&M）；排氣維運趨勢診斷實務。

## [維運] 關於製程排氣系統的日常故障排查與歲修安全維護操作，下列哪些做法是正確的？（複選）
level: 3
- [x] 當排氣風機發生劇烈異常振動時，應先切換至備援機並執行 LOTO 鎖定與通風後，開檢修口檢查葉輪是否因酸鹼結晶積垢導致動平衡失衡
- [x] VEX 有機溶劑風管歲修需焊接或切割修補前，須先以氮氣或大量空氣吹掃置換並實測 LEL = 0% 後才可動火
- [x] 清洗含氟化氫（HF）之葉輪時，清洗殘液須排入對應酸性廢水系統，嚴禁沖入一般雨水或生活污水管
- [ ] 產線歲修停機關閉所有機台排氣後，應維持原主管高負壓設定並關閉 MAU 送風，以利節能
- [ ] 若發現靜壓曲線出現鋸齒狀大幅震盪，可直接將主管靜壓傳送器拆除並改為手動固定 VFD 頻率
> **正解 A、B、C**：酸鹼排氣風機劇烈振動最常見原因是葉輪不均勻結晶積垢，須切換備援並 LOTO 後清理檢查（A）；VEX 動火前必須吹掃置換並確認 LEL = 0%（B）；HF 清洗殘液須入酸性廢水系統（C）。
> 產線歲修停機時不可全關排氣仍維持高負壓，應調降主管靜壓設定或開旁通並同步調整 MAU 送風維持室壓平衡（D 錯）；靜壓鋸齒震盪應先吹掃取壓管積液或調整 PID / 查風門卡滯，不可拆除靜壓控制（E 錯）。
> 出處：ASHRAE Handbook（O&M）；職業安全衛生規範；排氣維運實務。

# 題組：某無塵室有機與酸性排氣系統（VEX / AEX）設計與試車案例
某無塵室分別設置有機排氣系統（VEX，N+1 並聯變頻離心風機）與酸性排氣系統（AEX）。其中 VEX 單台風機設計風量為 18,000 CMH、全壓為 1,800 Pa、風機全壓效率為 72%；AEX 水平主管最大設計負壓為 −600 Pa（水密度取 1,000 kg/m³、重力加速度 g ≈ 9.81 m/s²）。下圖為 VEX 系統並聯風機與主管定靜壓控制架構示意圖。
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="VEX 並聯 N+1 排氣風機與主管定靜壓控制示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <line x1="35" y1="140" x2="185" y2="140" stroke="var(--ink)" stroke-width="3"/>
  <text x="105" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">排氣主管（定靜壓控制）</text>
  <circle cx="115" cy="140" r="6" fill="var(--brand)"/>
  <line x1="115" y1="140" x2="115" y2="195" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/>
  <rect x="65" y="195" width="100" height="32" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="115" y="216" text-anchor="middle" font-size="12" fill="var(--brand)">PT 靜壓傳送器</text>
  <!-- Branch to 2 fans -->
  <polyline points="185,140 225,80 280,80" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
  <polyline points="185,140 225,200 280,200" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
  <!-- Isolation dampers -->
  <rect x="242" y="68" width="22" height="24" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="253" y="58" text-anchor="middle" font-size="12" fill="var(--warn)">隔離風門</text>
  <rect x="242" y="188" width="22" height="24" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.6"/>
  <!-- Fans -->
  <rect x="280" y="55" width="135" height="50" rx="5" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="347" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">風機 1（運轉）</text>
  <text x="347" y="95" text-anchor="middle" font-size="12" fill="var(--ok)">18,000 CMH / VFD</text>
  <rect x="280" y="175" width="135" height="50" rx="5" fill="var(--panel)" stroke="var(--mute)" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="347" y="197" text-anchor="middle" font-size="12" font-weight="700" fill="var(--mute)">風機 2（備援）</text>
  <text x="347" y="215" text-anchor="middle" font-size="12" fill="var(--mute)">1,800 Pa / η=72%</text>
  <!-- Outlet to RTO -->
  <polyline points="415,80 465,80 465,140 520,140" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
  <polyline points="415,200 465,200 465,140" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
  <text x="492" y="125" text-anchor="middle" font-size="12" fill="var(--dp)">往 RTO</text>
  <text x="280" y="262" text-anchor="middle" font-size="12" fill="var(--mute)">AEX 側主管最大設計負壓：−600 Pa（水封安全係數 1.5 倍）</text>
</svg>
```

## [設計] 依題組條件，本案 VEX 單台排氣風機在設計點（18,000 CMH、全壓 1,800 Pa、全壓效率 72%）下，其風機軸功率約為多少 kW？
level: 2
answer: 12.5 ± 0.2 kW
> **正解 12.5 kW**：先將風量換算為 m³/s：Q = 18,000 / 3,600 = 5.0 m³/s。依風機軸功率公式 P [kW] = (Q × ΔP_t) / (1,000 × η)，代入數據得 P = (5.0 × 1,800) / (1,000 × 0.72) = 9,000 / 720 = 12.5 kW。選配馬達額定功率時須再保留 10–15% 以上餘裕（含系統波動與冷啟動密度變化）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；排氣設計基準。

## [施工] 依題組條件，本案 AEX 水平排氣主管最大設計負壓為 −600 Pa（取 g = 9.81 m/s²、水密度 ρ = 1,000 kg/m³）。若考量 1.5 倍安全係數，低點排液管之 U 型水封（P-Trap）最小有效水封高度約需多少 mm？
level: 3
answer: 92 ± 3 mm
> **正解 92 mm**：先將負壓換算為對應水柱高度：h₀ = (|ΔP|)/ρg = 600/(1,000 × 9.81) ≈ 0.06116 m = 61.16 mm。乘以 1.5 倍安全係數：h_min = 61.16 × 1.5 ≈ 91.7 mm（約 92 mm）。若水封高度小於管內最大負壓水柱，水封會被抽乾導致外部空氣倒灌或酸氣逸散。
> 出處：SMACNA；ACGIH《Industrial Ventilation》；排氣水封設計實務。

## [試車] 本案 VEX 並聯 N+1 排氣風機進行 L3 點動試車與 L4 備援切換測試時，下列哪兩項現場判斷與調整做法正確？（複選）
level: 3
- [x] 點動試車時必須目視確認葉輪轉向與殼體箭頭完全一致，不可僅憑「風口有吸風」就認定馬達相序正確
- [x] 若 L4 模擬運轉機跳脫時主管靜壓瞬間掉太深觸發警報，可調整連動時序為「先開隔離風門再升頻」或讓備援機低速預轉
- [ ] 離心風機反轉時風量會完全歸零且電流為零，因此只要有吸風就代表轉向正確
- [ ] N+1 備援切換時，為加快切換速度，應讓故障機的隔離風門保持全開不關閉
> **正解 A、B**：離心風機即使反轉仍會產生部分正向吸風量，但效率極低且電流異常偏高，因此點動試車必須目視確認葉輪轉向與殼體箭頭一致（A）；備援切換瞬間掉壓過深常因隔離風門開啟太慢或 VFD 加速過長，調整為「先開風門再升頻」或低速預轉可大幅改善（B）。
> 反轉並非風量歸零（C 錯）；故障機隔離風門若不關閉會造成氣流短路倒灌（D 錯）。
> 出處：NEBB TAB 程序標準；排氣試車與故障排查實務。

# /題組

## [設計] 某 AEX 系統最不利路徑：POC 需求 250 Pa、支管 110 Pa、次主管 144 Pa、主管 260 Pa、洗滌塔終期 1,300 Pa、煙囪含出口 170 Pa。風機選型時在全壓加一層 10% 裕度，選型全壓約為多少 Pa？
level: 2
answer: 2460 ± 20 Pa
> **正解約 2,460 Pa**：系統全壓 = 250 + 110 + 144 + 260 + 1,300 + 170 = 2,234 Pa（約 2,235 Pa）；只在風機選型處加 10%：2,235 × 1.10 ≈ 2,460 Pa。
> 洗滌塔一項就佔約 58%，風管全部加起來約 685 Pa；機台風量、管長與洗滌塔壓損已用設計值，不要每層再各加一次裕度。
> 出處：ASHRAE Handbook—Fundamentals（風管設計章）；本站製程排氣章設計頁算例。

## [設計] 3 台並聯 N+1（N = 2）的排氣風機，系統總風量 60,000 CMH。下列敘述哪一項正確？
level: 3
- [ ] 平時 3 台低速運轉，總軸功率約只有 2 台全速的一半
- [ ] 每台額定風量取 20,000 CMH 即可，因為平時就是 3 台分攤
- [x] 每台額定應為 30,000 CMH、系統全壓；跳一台瞬間總風量會先下降，由靜壓控制把剩下 2 台升速追回
- [ ] 跳機後停機那台的隔離風門應保持全開，讓氣流有更多通道
> **正解 C**：N+1 要用「少一台」選型，每台 = 總風量 ÷ N。跳機瞬間剩下 2 台仍在原轉速（本例約 93%），總風量約掉到 93%，靜壓控制把它們升到 100% 才追回 60,000 CMH。
> A 錯：總風量和全壓不變，3 台低速的總軸功率和 2 台全速差不多，只差效率；B 錯：跳一台就撐不住；D 錯：停機那台風門不關會被倒抽，送到機台端的風量更少。
> 出處：本站製程排氣章設計頁算例；AMCA 201。
