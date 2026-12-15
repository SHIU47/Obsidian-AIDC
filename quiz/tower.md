---
title: 冷卻水塔
---

## [原理] 冷卻水塔的「Approach（逼近溫度）」定義為何？
level: 1
- [ ] 進水溫度 − 出水溫度
- [x] 出水溫度 − 進風濕球溫度
- [ ] 出水溫度 − 外氣乾球溫度
- [ ] 進水溫度 − 進風濕球溫度
> **正解 B**：Approach 是冷卻水塔出水溫度與進風濕球溫度之差，代表塔體熱交換能力與尺寸大小，一般設計選 3–5 K。
> 進水溫度 − 出水溫度為 Range（A 錯）；濕式冷卻水塔的理論極限是濕球而非乾球（C 錯）；進水溫度 − 進風濕球溫度為最大理論降溫幅度（Range + Approach），並非 Approach（D 錯）。
> 出處：CTI STD-201；ASHRAE Handbook—HVAC Systems and Equipment「Cooling Towers」。

## [原理] 開放式與密閉式濕式冷卻水塔的出水溫度，其理論極限為下列何者？
level: 1
- [ ] 外氣乾球溫度
- [x] 外氣濕球溫度
- [ ] 外氣露點溫度
- [ ] 0 °C
> **正解 B**：濕式冷卻水塔主要靠水蒸發潛熱帶走熱量，傳熱驅動力為「水膜飽和空氣焓 − 空氣焓」，當空氣達到飽和時即停止蒸發，因此出水溫度只能逼近外氣濕球溫度，永遠無法低於濕球。
> 外氣乾球溫度是純顯熱乾式冷卻器的理論極限（A 錯）；露點溫度低於濕球溫度（未飽和時），蒸發冷卻無法降至露點（C 錯）；0 °C 為水結冰溫度，非熱力學散熱極限（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Cooling Towers」。

## [原理] 下圖為冷卻水塔 Merkel 焓差示意圖（水溫 vs. 空氣焓）。當循環水量 L 不變、但將風扇 VFD 降速使空氣質量流率 G 變小時，操作線（Operation Line）與 Approach 會如何變化？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="冷卻水塔 Merkel 焓差圖操作線變化示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <path d="M70 30V270H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M120 235 Q280 185 450 55" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <text x="455" y="52" font-size="12" font-weight="700" fill="var(--cold)">飽和空氣焓 hs(T)</text>
  <line x1="170" y1="245" x2="380" y2="145" stroke="var(--h)" stroke-width="2.6"/>
  <circle cx="170" cy="245" r="5" fill="var(--h)"/>
  <circle cx="380" cy="145" r="5" fill="var(--h)"/>
  <text x="388" y="149" font-size="12" font-weight="700" fill="var(--h)">原設計操作線 (斜率 L/G·Cpw)</text>
  <line x1="205" y1="245" x2="365" y2="115" stroke="var(--hot)" stroke-width="2.4" stroke-dasharray="6 4"/>
  <circle cx="205" cy="245" r="5" fill="var(--hot)"/>
  <circle cx="365" cy="115" r="5" fill="var(--hot)"/>
  <text x="372" y="115" font-size="12" font-weight="700" fill="var(--hot)">線甲（斜率變陡）</text>
  <line x1="145" y1="245" x2="415" y2="190" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="3 3"/>
  <text x="420" y="194" font-size="12" font-weight="700" fill="var(--ok)">線乙（斜率變緩）</text>
  <line x1="95" y1="245" x2="170" y2="245" stroke="var(--wb)" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="95" cy="245" r="5" fill="var(--wb)"/>
  <text x="95" y="264" text-anchor="middle" font-size="12" fill="var(--wb)">進風 WB</text>
  <text x="170" y="264" text-anchor="middle" font-size="12" fill="var(--h)">原出水</text>
  <text x="295" y="302" text-anchor="middle" font-size="13" fill="var(--ink)">水溫 T (°C)</text>
  <text x="24" y="150" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 150)">空氣焓 (kJ/kg)</text>
</svg>
```
- [ ] 變成線乙（斜率變緩），Approach 變小
- [x] 變成線甲（斜率變陡且向右靠近飽和線），Approach 變大
- [ ] 操作線維持不變，出水溫度不受風量影響
- [ ] Range 必然大幅縮小，使飽和空氣焓下降
> **正解 B**：Merkel 圖上操作線的斜率為 `(L/G) × Cpw`。當風扇降速使空氣流量 G 變小、水量 L 不變時，L/G 變大導致操作線斜率變陡（如圖中線甲），為維持所需傳熱單元數 KaV/L，操作線必須向右移動（出水溫度升高、Approach 變大）。
> 風扇降速不會使 L/G 變小（A 錯）；風量減少會直接降低散熱驅動力而使出水升溫（C 錯）；排熱量與水量不變時 Range 不會縮小（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Cooling Towers」Merkel 理論。

## [原理] 某冷卻水塔排熱量為 4,650 kW，循環水量為 800 m³/h（以純水密度 1,000 kg/m³、比熱 4.186 kJ/kg·K 計），請問冷卻水塔的 Range 約為多少 K？
level: 2
answer: 5.0 ± 0.1 K
> **正解**：依水側熱量公式 `Range = Q / (ṁ · Cp)`。
> 質量流率 `ṁ = 800 × 1,000 / 3,600 ≈ 222.22 kg/s`；代入公式得 `Range = 4,650 / (222.22 × 4.186) ≈ 4.999 K ≈ 5.0 K`（若以 `Q = 1.163 × V × ΔT` 驗算：`4,650 / (1.163 × 800) ≈ 5.0 K`）。
> 出處：ASHRAE Handbook—Fundamentals「Thermodynamics and Refrigeration Cycles」。

## [設計] 某冷卻水塔設計工況為 Range = 5.0 K、Approach = 4.0 K，請問此冷卻水塔在設計點的冷卻有效度（Effectiveness）約為多少？
level: 1
answer: 0.556 ± 0.01
> **正解**：冷卻水塔有效度定義為實際降溫幅度佔理論最大降溫幅度（進水溫度 − 進風濕球溫度）之比例：`ε = Range / (Range + Approach)`。
> 代入數值：`ε = 5.0 / (5.0 + 4.0) = 5 / 9 ≈ 0.556`（即 55.6%）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Cooling Towers」。

## [設計] 運轉冷卻水塔時，將水質濃縮倍數（COC）從 3 倍提高至 5 倍，會產生下列何種效果？
level: 2
- [ ] 補水量增加、結垢風險下降
- [x] 排放量與總補水量減少、水中溶解鹽類結垢風險增加
- [ ] 蒸發量大幅減少，但排放量不變
- [ ] 冷卻水出水溫度明顯下降
> **正解 B**：蒸發量 E 主要由排熱量決定，提高 COC 不會改變蒸發量，但依 `B = E / (COC − 1)`，排放量 B 與總補水量 `M = E + B` 會隨之減少，同時水中溶解固體濃度升高、結垢與腐蝕風險增加。
> 提高 COC 是省水而非增加補水（A 錯）；蒸發量取決於排熱而非 COC（C 錯）；COC 與水塔出水溫度無直接關係（D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications「Water Treatment」。

## [設計] 設計大型資料中心屋頂多座並聯冷卻水塔時，下列哪些是防止「熱風再循環」與「水流異常」的正確設計做法？（複選）
level: 3
- [x] 出風口高度不低於周邊女兒牆頂，必要時加高風筒（fan stack）並做 CFD 檢討
- [x] 設計基準採用「進入塔體的進風濕球」，在氣象站濕球外另加 0.5–1.5 K 再循環裕度
- [x] 停用 cell 的進水電動閥須與風扇連鎖關閉，避免未冷卻熱水混入總出水管
- [ ] 計算冷卻水泵 NPSHa 時，以集水盆「滿水位」為基準最保守安全
- [x] 集水盆自由容積須能容納停泵時的管路回流水量，避免每次停泵溢流
> **正解 A、B、C、E**：加高風筒與 CFD 可降低熱排風被吸回進風口的機率（A 對）；廠商保證的是進入塔體的濕球，屋頂群塔須加再循環裕度（B 對）；停用 cell 若未關進水閥，熱水會未經風扇冷卻直接旁通拉高出水溫度（C 對）；停泵回流若超過集水盆容積會造成水資源浪費與機房淹水（E 對）。
> 計算冷卻水泵 NPSHa 必須使用集水盆「最低運轉水位」並扣除過濾器阻塞損失，用滿水位會高估 NPSHa 導致低水位時泵浦氣蝕（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；ANSI/HI 9.8。

## [送審] 審查多座並聯冷卻水塔送審圖面時，為何必須確認「集水盆均壓管（平衡管）」的管徑與隔離閥配置？
level: 2
- [ ] 為了增加冷卻水塔的蒸發散熱面積
- [x] 避免各塔水阻或風量差異導致水位不均，造成單塔溢流、另一塔低水位吸空使泵浦氣蝕
- [ ] 為了取代冷卻水泵出口的止回閥與伸縮接頭
- [ ] 為了在冬季將熱水直接送往冰水機蒸發器
> **正解 B**：多座並聯水塔若未設足夠管徑的平衡管，各塔進水阻力或布水些微差異即會累積水位差，導致高水位塔持續溢流、低水位塔吸氣造成泵浦氣蝕；且平衡管須設隔離閥以利單塔檢修隔離。
> 平衡管位於水盆下方，不參與空氣蒸發散熱（A 錯）；不能取代止回閥（C 錯）；冷卻水不可送入冰水機蒸發器（D 錯）。
> 出處：原廠冷卻水塔設計與配置指引；業主方審查實務。

## [送審] 下圖為某廠商提送的屋頂雙座並聯冷卻水塔配置與配管送審簡圖，請問業主方審查時應要求退回修正圖中哪幾項明顯設計錯誤？（複選）
level: 3
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="屋頂雙座並聯冷卻水塔配置與配管審查示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <rect x="25" y="130" width="14" height="140" fill="var(--mute)" fill-opacity="0.4" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="32" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">高女兒牆</text>
  <rect x="115" y="160" width="140" height="110" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="150" y="140" width="70" height="20" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="185" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">塔 1 (運轉中)</text>
  <rect x="115" y="238" width="140" height="32" fill="var(--cold)" fill-opacity="0.22"/>
  <line x1="115" y1="238" x2="255" y2="238" stroke="var(--cold)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="185" y="258" text-anchor="middle" font-size="12" fill="var(--cold)">集水盆水位</text>
  <rect x="335" y="160" width="140" height="110" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="370" y="140" width="70" height="20" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="405" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">塔 2 (停機)</text>
  <rect x="335" y="238" width="140" height="32" fill="var(--cold)" fill-opacity="0.22"/>
  <line x1="255" y1="218" x2="335" y2="218" stroke="var(--hot)" stroke-width="3"/>
  <text x="295" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">① 平衡管</text>
  <path d="M185 85H405V160M185 85V160" fill="none" stroke="var(--h)" stroke-width="2.2"/>
  <text x="295" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="var(--h)">熱水進水總管（無進水閥）</text>
  <path d="M295 85V238" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>
  <circle cx="295" cy="248" r="5" fill="var(--ok)"/>
  <text x="295" y="295" text-anchor="middle" font-size="12" fill="var(--ok)">② 冬季旁通入盆底</text>
  <line x1="39" y1="140" x2="150" y2="140" stroke="var(--hot)" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="95" y="134" text-anchor="middle" font-size="12" fill="var(--hot)">③ 出風低於牆</text>
</svg>
```
- [x] ① 平衡管接在集水盆正常運轉水位上方，無法發揮均壓平衡水位功能
- [x] 熱水進水支管未設電動隔離閥與風扇連鎖，塔 2 停機時熱水仍會直接流過
- [ ] ② 冬季低溫旁通管出口直接插入集水盆水面下，會造成冬季運轉結冰
- [x] ③ 塔體出風口低於高女兒牆頂面，極易引發嚴重的熱風再循環
> **正解 A、B、D**：① 平衡管必須接在集水盆最低運轉水位下方才能連通平衡各塔水位，圖中接在水位上方完全無效（A 應修正）；停用 cell 若進水支管無電動閥連鎖關閉，熱水會直接流經停機塔拉高總出水溫度（B 應修正）；③ 出風口低於周邊高女兒牆會使濕熱排氣滯留並被吸回進風口，造成進風濕球大幅上升（D 應修正）。
> ② 冬季低溫旁通管直接插入集水盆水面下才是正確做法，可避免旁通水灑在填料上結冰（C 無誤，不應選）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；冷卻水塔審查實務。

## [送審] 業主方審查冷卻水塔廠商送審文件時，下列哪些情況屬於「必須要求退件或補件」的重大缺漏？（複選）
level: 2
- [x] 選型報告中的進風濕球照抄氣象站數值，未包含設計基準規定的再循環裕度
- [x] 規格要求 CTI STD-201 認證，但送審型號不在認證清單內或填料型式不符
- [x] 未提供設計水量下的「進水所需壓力（Pumping Head）」，導致無法核算水泵揚程
- [ ] 結構耐震錨栓計算書與馬達 VFD 諧波資料分別標註須交由結構與電氣專業另行審查
- [x] 未說明單一 cell 停機隔離時（N+1 情境），其餘 cell 的最大水量與出水溫度變化
> **正解 A、B、C、E**：進風濕球未加再循環裕度會低估塔體容量（A 對）；CTI STD-201 必須核對型號與填料配置一致（B 對）；進水所需壓力（靜揚程＋噴頭背壓）是冷卻水泵揚程計算的必要輸入（C 對）；N+1 情境必須檢核剩餘 cell 水量是否超過噴頭或熱水盆溢流上限（E 對）。
> 結構耐震與電氣諧波本就屬於跨專業分工，由結構與電氣專業另行審查是正確做法，並非廠商缺漏（D 錯）。
> 出處：CTI STD-201；業主方送審審查實務。

## [施工] 施工安裝冷卻水塔時，在塔體鋼構與集水盆就位後的關鍵查驗（Hold Point）不包含下列何者？
level: 1
- [ ] 基礎與鋼梁水平度確認及防震墊／錨栓依圖施工
- [ ] 集水盆清潔並進行 24 小時滿水試漏（含接縫與平衡管接頭）
- [x] 在無水、未確認減速機油位狀態下長時間高速試轉風扇
- [ ] 填料安裝方向與層間密合度，以及除霧器無缺片裝設
> **正解 C**：首次啟動風扇前必須確認減速機油位、手動盤動、LOTO 解除與充水就緒，絕不可在無水或未檢查油位下長時間高速運轉。
> 基礎水平度影響布水均勻（A 必查）；集水盆滿水試漏可及早抓出多 cell 接縫漏水（B 必查）；填料與除霧器密合方向正確可防空氣短路與飄水（D 必查）。
> 出處：原廠冷卻水塔安裝與操作手冊（IOM）；工程施工查驗實務。

## [施工] 現場施工安裝開放式冷卻水塔時，為什麼強烈要求「塔內與塔頂的焊接、切割等動火作業必須在填料安裝前全部完成」？
level: 2
- [ ] 因為填料會阻礙焊機電源線拉設
- [x] 因為乾燥的 PVC 填料與 FRP 板材極易被焊接火星引燃，造成整座冷卻水塔燒毀
- [ ] 因為焊接產生的磁場會使填料失去親水性
- [ ] 因為法規規定填料安裝後不可進入塔內檢修
> **正解 B**：PVC 填料與玻璃纖維強化塑膠（FRP）在乾燥無水狀態下屬於可燃物，冷卻水塔施工與維修期間的重大火災多數由塔內或塔頂動火火星掉落引燃所致；若安裝後非不得已必須動火，須辦動火許可、濕潤填料、鋪設防火毯並派火警監視。
> 電源線拉設、磁場與檢修限制皆非主要原因（A、C、D 錯）。
> 出處：NFPA 214；FM Global Data Sheet 1-6；原廠施工防火指引。

## [施工] 某案場安裝新製鍍鋅鋼板冷卻水塔，試水充水初期必須配合水處理廠商進行「鈍化處理（Passivation）」，其主要目的為何？
level: 2
- [ ] 為了快速溶解鍍鋅層以降低水塔重量
- [x] 初期控制水質 pH 與硬度，在鍍鋅層表面形成穩定保護膜，避免產生「白鏽」腐蝕
- [ ] 為了提高冷卻水塔的濃縮倍數至 15 倍以上
- [ ] 為了取代冷卻水泵進口 Y 型過濾器的過濾功能
> **正解 B**：新鍍鋅鋼表面若在初期直接接觸高鹼度或高 pH 水質，極易發生「白鏽（White Rust）」迅速腐蝕鋅層並產生鹼性碳酸鋅沉澱堵塞換熱器；鈍化處理透過初期控管 pH（約 7.0–8.0）與適量硬度，使鋅層形成緻密保護膜。
> 鈍化是保護鋅層而非溶解（A 錯）；與提高 COC 至 15 倍及取代過濾器無關（C、D 錯）。
> 出處：CTI / ASHRAE Handbook—HVAC Applications「Water Treatment」；原廠 IOM。

## [試車] 下圖為冷卻水塔風扇 VFD 由低頻升速至全頻時的「頻率 vs. 振動量測」掃頻測試圖。請問在 28–32 Hz 區間出現劇烈振動峰值時，試車人員應採取何種處置？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="冷卻水塔風扇 VFD 掃頻振動曲線示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <path d="M70 30V250H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="235" y="35" width="60" height="215" fill="var(--hot)" fill-opacity="0.12"/>
  <line x1="70" y1="115" x2="520" y2="115" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="5 4"/>
  <text x="515" y="108" text-anchor="end" font-size="12" font-weight="700" fill="var(--warn)">振動警報 / 跳脫上限</text>
  <path d="M90 232 Q180 225 235 215 Q255 180 265 65 Q275 180 295 212 Q380 205 495 190" fill="none" stroke="var(--brand)" stroke-width="2.8"/>
  <text x="265" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">共振峰值 (28–32 Hz)</text>
  <text x="115" y="270" text-anchor="middle" font-size="12" fill="var(--mute)">15 Hz</text>
  <text x="265" y="270" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">30 Hz</text>
  <text x="415" y="270" text-anchor="middle" font-size="12" fill="var(--mute)">45 Hz</text>
  <text x="495" y="270" text-anchor="middle" font-size="12" fill="var(--mute)">60 Hz</text>
  <text x="295" y="292" text-anchor="middle" font-size="13" fill="var(--ink)">VFD 運轉頻率 (Hz)</text>
  <text x="24" y="140" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 140)">風扇振動速度 (mm/s)</text>
</svg>
```
- [ ] 將振動開關靈敏度調至最鈍，讓風扇可直接通過該區間運轉
- [x] 於 VFD 設定跳頻帶（Skip Frequency）避開 28–32 Hz 共振區，使轉速快速跨越不停留
- [ ] 將 VFD 最高頻率永久限制在 25 Hz 以下
- [ ] 將風扇電源相序對調，改為反轉運轉即可消除共振
> **正解 B**：冷卻水塔塔體結構與風扇葉片在特定轉速下可能產生自然頻率共振，試車時須從低頻逐步掃頻找出共振區並於 VFD 設定跳頻帶（Skip Frequency），讓控制器自動略過不停留於該頻率區間。
> 調鈍振動開關會喪失斷軸或葉片損壞保護（A 錯）；限制在 25 Hz 以下會導致風量與散熱能力嚴重不足（C 錯）；風扇反轉風量極小且無法正常排熱（D 錯）。
> 出處：原廠冷卻水塔試車程序（Start-up）；CTI 相關振動檢驗實務。

## [試車] 冷卻水塔 L4 系統功能測試時，關於「低溫下限保護」與「風扇轉向確認」的試車做法，下列何者正確？
level: 2
- [ ] 在冷卻水塔進風口感覺有風吹動即可確認風扇正轉，不需確認出風方向
- [x] 點動確認風扇由出風口向上排風，並實測低溫時依「風扇降速 → 停台 → 旁通閥動作」順序維持出水下限
- [ ] 冬季低溫時應直接關閉所有冷卻水泵，讓水塔內自然結冰保冷
- [ ] 停用 cell 的電動進水閥應保持全開，以維持每座塔水壓平衡
> **正解 B**：風扇反轉時仍有微弱氣流極易誤判，必須確認空氣由出風口向上排出；L4 功能測試須驗證冷卻水溫接近冰水機最低進水下限時，依序執行降速、停台與旁通回集水盆，守住冰水機最低冷凝壓力。
> 僅憑進風口感覺氣流容易誤判反轉（A 錯）；停泵結冰會凍裂管路與填料（C 錯）；停用 cell 進水閥未關會造成熱水旁通拉高總出水溫度（D 錯）。
> 出處：ASHRAE Guideline 0 / 1.1；原廠試車程序。

## [維運] 維運人員巡檢發現冷卻水塔出水溫度持續偏高（Approach 變大），但循環水量與進風口實測濕球皆正常，現場應最優先檢查下列哪一項？
level: 1
- [ ] 冰水機蒸發器是否結冰
- [x] 噴嘴／布水盤是否堵塞造成布水不均、填料是否結垢長藻，或風扇皮帶鬆弛／葉片角度異常
- [ ] 冷卻水泵是否揚程過高
- [ ] 冰水系統膨脹水箱壓力是否過低
> **正解 B**：在水量與進風濕球皆正常的情況下，Approach 惡化代表塔體本身熱交換效率下降，最常見原因為水側布水不均（填料乾區旁通）、填料結垢堵塞氣流或風扇皮帶打滑／葉片角度錯誤導致風量不足。
> 蒸發器結冰屬冰水側低溫異常（A 錯）；水泵揚程過高不會使水量正常下的 Approach 變大（C 錯）；冰水膨脹水箱壓力與冷卻水塔散熱無關（D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」；原廠保養手冊。

## [維運] 依 ASHRAE Standard 188 建立冷卻水塔水管理計畫（WMP）以防範退伍軍人菌滋生與傳播時，下列哪一項維運措施最為關鍵？
level: 3
- [ ] 停用的備援 cell 保持滿水靜置數個月不循環，方便隨時備用
- [x] 定期清除集水盆污泥、避免死管段長期停滯水，並每次進塔檢查除霧器是否缺片或裝反
- [ ] 為了節省藥劑費用，停用殺菌劑僅靠自來水補水稀釋
- [ ] 拆掉橫流塔熱水盆的遮光蓋，利用紫外線自然照射殺菌
> **正解 B**：退伍軍人菌易在停滯水、污泥與生物膜中滋生，並透過冷卻水塔「飄水」散播至周邊外氣口與人員區；因此清除污泥、管控死水段（停用 cell 排空或定期循環消毒）及維持除霧器完整無缺片是 WMP 核心。
> 長期靜置滿水是最嚴重的滋生溫床（A 錯）；停用殺菌劑會導致生物膜失控（C 錯）；拆除遮光蓋會使熱水盆因日照大量長藻堵塞噴嘴（D 錯）。
> 出處：ASHRAE Standard 188、Guideline 12；CTI WTB-148。

# 題組：某資料中心屋頂冷卻水塔系統（以下 3 題共用此情境）
某資料中心冰水機房配置總冷量 1,000 RT 之離心式冰水機（1 RT = 3.517 kW），設計滿載 COP = 6.0，搭配屋頂多座並聯開放式冷卻水塔（設計 Range = 5.0 K、Approach = 4.0 K、濃縮倍數 COC = 5）。系統以純水公式 `Q [kW] = 1.163 × V [m³/h] × ΔT [K]` 計算水側熱負荷。

## [設計] 計算題：承上題情境，在滿載設計工況下，冷卻水塔的總設計循環水量約為多少 m³/h？
level: 2
answer: 706 ± 5 m³/h
> **正解**：冷卻水塔總排熱量必須包含「冰水機冷量＋壓縮機輸入功率」，不可只算冷量（否則少估約 15–20%）。
> 冰水機冷量 `Q_evap = 1,000 × 3.517 = 3,517 kW`；壓縮機輸入功率 `W_comp = 3,517 / 6.0 ≈ 586.2 kW`；總排熱量 `Q_rej = 3,517 + 586.2 = 4,103.2 kW`。
> 代入流量公式：`V = Q_rej / (1.163 × Range) = 4,103.2 / (1.163 × 5.0) ≈ 705.6 m³/h ≈ 706 m³/h`。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；CTI STD-201。

## [試車] 計算題：該資料中心冷卻水塔於 L5 階段依 CTI ATC-105 進行現場熱性能驗收測試。實測循環水量為 800 m³/h、實測風扇總功率為 108 kW（設計風扇功率 110 kW）。依原廠性能曲線，在測試當時的進風濕球與 Range 下，塔體應能處理 850 m³/h 水量。請問依風扇功率 1/3 次方修正後，該塔實測能力百分比約為多少 %？
level: 3
answer: 94.7 ± 0.5 %
> **正解**：依 CTI ATC-105 規定，風扇功率修正後水量為 `V_adj = V_meas × (P_design / P_meas)^(1/3)`。
> 代入數值：`V_adj = 800 × (110 / 108)^(1/3) = 800 × 1.006135 ≈ 804.9 m³/h`。
> 能力百分比 `Capability = (804.9 / 850) × 100% ≈ 94.7%`（未達 100% 合格門檻）。
> 出處：CTI ATC-105（Acceptance Test Code for Water Cooling Towers）。

## [維運] 該資料中心於維運期間，發生「每次停泵時集水盆溢流、開泵時又觸發低水位警報」，且各並聯 cell 之間水位高度明顯不一。請問現場維運人員應最優先檢查下列哪一組項目？
level: 3
- [ ] 冰水機冷媒充填量與膨脹閥開度
- [x] 平衡管隔離閥是否誤關／堵塞、停用 cell 進水閥是否未關，以及集水盆正常運轉水位設定是否過高（未留足停泵回流容積）
- [ ] 屋頂女兒牆高度與避雷針接地電阻
- [ ] 冰水二次泵的變頻器載波頻率設定
> **正解 B**：各 cell 水位不一最常見原因是平衡管閥誤關或堵塞、或停用 cell 進水閥未關造成偏流；而「停泵溢流、開泵低水位」則是集水盆正常運轉水位設定過高（自由容積不足以容納停泵管路回流水量）加上補水閥反應過慢所致。
> 冷媒量、避雷針與冰水二次泵載波頻率皆與冷卻水塔集水盆水位平衡及停泵回流無關（A、C、D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications；冷卻水塔現場故障排查實務。

# /題組

## [原理] 某冷卻水塔蒸發量 E ＝ 5.86 t/h，水處理商訂 COC ＝ 5，飄水可忽略。補水量 M 約為多少？
level: 2
- [ ] 5.86 t/h（補水只要補蒸發量）
- [ ] 6.9 t/h（蒸發量加 COC 分之一）
- [x] 7.3 t/h
- [ ] 29.3 t/h（蒸發量乘 COC）
> **正解 C**：鹽分進出平衡，排放 B ＝ E ÷（COC − 1）＝ 5.86 ÷ 4 ≈ 1.47 t/h，M ＝ E ＋ B ≈ 7.3 t/h，也就是 M ＝ E × COC ÷（COC − 1）。
> 只補蒸發量會讓鹽分無限累積（A 錯）；B 不是 E ÷ COC（B 錯）；乘 COC 沒有物理意義（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment（Cooling Towers）水量平衡。

## [設計] 冷卻水塔尖峰補水量 7.32 t/h，業主規範要求補給水箱可供 12 h，且任一格隔離清洗時仍須滿足 12 h；水箱有效容量約占總容積 85%。採一座兩格時，總容積最接近？
level: 3
- [ ] 88 m³
- [ ] 104 m³
- [ ] 176 m³
- [x] 208 m³
> **正解 D**：有效水量 7.32 × 12 ≈ 88 m³，換成總容積 88 ÷ 0.85 ≈ 104 m³；要求任一格隔離仍有 12 h，每格都要 104 m³，兩格約 208 m³。
> 88 m³ 沒扣吸不到的水（A 錯）；104 m³ 只滿足總量、清洗一格時只剩一半（B 錯）；176 m³ 是兩格但沒除有效比例（C 錯）。
> 出處：Uptime Institute Tier Standard: Topology（蒸發式冷卻補水儲量，以最新版原文為準）；儲水時數依業主規範。

## [維運] 市水停水，補給水箱有效水量 88 m³，冷卻水塔尖峰補水 7.32 t/h（其中蒸發 5.86 t/h）。下列哪個做法正確？
level: 2
- [ ] 立即停掉冷卻水塔風扇以減少蒸發，接受冷卻水溫上升
- [x] 依緊急程序暫停排放、只補蒸發，約可由 12 h 延長到 15 h，同時通知備援水源，並監測導電度
- [ ] 把暫停排放後的 15 h 直接當成設計儲水時數
- [ ] 改用消防水池的水補水，不需任何程序
> **正解 B**：暫停排放後每小時只消耗約 5.87 m³，88 ÷ 5.87 ≈ 15 h，可爭取時間，但 COC 會持續升高，要監測導電度並依水處理計畫限定時間。
> 停風扇會讓冷卻水溫上升、冰水機高壓跳機（A 錯）；暫停排放只是緊急程序，不能算進設計儲量（C 錯）；消防水源須依消防法規與業主程序，不可任意挪用（D 錯）。
> 出處：冷卻水塔水量平衡；Uptime Institute Tier Standard: Topology 補水儲量觀念。

