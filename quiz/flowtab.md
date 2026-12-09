---
title: TAB · 比例法 · Traverse 量測
---

## [原理] 執行比例法（Proportional Balancing）平衡時，應先如何處置最不利支管（Index Terminal）？
level: 1
- [ ] 將最不利支管的平衡閥關小至 50%，方便後續微調
- [x] 保持最不利支管的平衡閥或風門在 100% 全開位置不動
- [ ] 先調高風機 VFD 頻率至 60 Hz，再開始量測
- [ ] 最後才將最不利支管調整至 100% 流量
> **正解 B**：比例法的核心是找出實測設計比例最低的最不利支管（Index Terminal），並讓其平衡元件全程保持 100% 全開，避免系統產生不必要的節流壓損；其餘支管節流對齊其比例後，最後才統一調整總機轉速。
> A 錯：關小 Index 會白白增加全系統阻力與能耗；C 錯：應先對齊比例最後再調 VFD；D 錯：Index 應從頭到尾維持全開當基準。
> 出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》。

## [原理] 標準空氣（ρ = 1.2 kg/m³）下，皮託管測得風管某點動壓 P_v = 60 Pa，該點風速約為多少 m/s？
level: 1
answer: 10.0 ± 0.2 m/s
> **正解**：依柏努利動壓與風速換算公式：
> `v = √(2 × P_v / ρ) = √(2 × 60 / 1.2) = √100 = 10.0 m/s`。
> 若遇高溫熱通道回風（35–45 °C）或高海拔環境，必須以實測空氣密度 ρ 修正。
> 出處：ASHRAE Standard 111；流體力學動壓換算。

## [原理] 下列何者是矩形風管採用 Log-Tchebycheff（靠管壁較密、中央較疏）多點 Traverse 量測的主要原因？
level: 2
- [ ] 為了刻意增加皮託管在風管內的阻力讀值
- [x] 管壁邊界層摩擦與上游管件會造成斷面流速分佈不均，單點量測誤差極大
- [ ] 為了同時量測風管內空氣的相對濕度
- [ ] 因為標準皮託管無法量測超過 5 m/s 的風速
> **正解 B**：管內氣流受管壁邊界層摩擦及彎頭、三通影響，斷面流速分佈極不均勻（中心快、近壁慢）；Log-Tchebycheff 採近壁加密的對數分佈（每邊 5–7 點、共 25–49 點）才能修正邊界層速度梯度誤差。
> A、C 錯：皮託管僅量測動壓換算風速；D 錯：皮託管在高於 3 m/s 表現極佳，反而是低於 3 m/s（Pv < 5.4 Pa）時訊號微弱誤差放大。
> 出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》。

## [原理] 下圖為比例法（Proportional Balancing）執行時的三階段支管流量比例變化。在圖②將支管 A 與 B 對齊最不利支管（Index）後，圖③最後將總風機 VFD 由 50 Hz 調降至 43.5 Hz，使全體同步達 100% 設計流量。請問此步驟帶來的物理節能效益主要源自何處？
level: 2
```svg
<svg viewBox="0 0 640 210" role="img" aria-label="比例法三階段流量對齊與 VFD 降頻圖">
  <rect x="0" y="0" width="640" height="210" fill="var(--bg)"/>
  <rect x="12" y="14" width="196" height="182" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="110" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">① 初始全開（50 Hz）</text>
  <rect x="34" y="64" width="32" height="100" rx="3" fill="var(--hot)"/><text x="50" y="57" text-anchor="middle" font-size="12" fill="var(--hot)">145%</text><text x="50" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">A</text>
  <rect x="94" y="76" width="32" height="88" rx="3" fill="var(--brand)"/><text x="110" y="69" text-anchor="middle" font-size="12" fill="var(--brand)">128%</text><text x="110" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">B</text>
  <rect x="154" y="88" width="32" height="76" rx="3" fill="var(--warn)"/><text x="170" y="81" text-anchor="middle" font-size="12" fill="var(--warn)">115%</text><text x="170" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">Index</text>

  <rect x="222" y="14" width="196" height="182" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="320" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">② 對齊 Index 比例</text>
  <line x1="236" y1="88" x2="404" y2="88" stroke="var(--warn)" stroke-dasharray="4 3"/>
  <rect x="244" y="88" width="32" height="76" rx="3" fill="var(--brand)"/><text x="260" y="81" text-anchor="middle" font-size="12" fill="var(--ink)">115%</text><text x="260" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">調小A</text>
  <rect x="304" y="88" width="32" height="76" rx="3" fill="var(--brand)"/><text x="320" y="81" text-anchor="middle" font-size="12" fill="var(--ink)">115%</text><text x="320" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">調小B</text>
  <rect x="364" y="88" width="32" height="76" rx="3" fill="var(--warn)"/><text x="380" y="81" text-anchor="middle" font-size="12" fill="var(--warn)">115%</text><text x="380" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">全開</text>

  <rect x="432" y="14" width="196" height="182" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="530" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">③ VFD 降頻（43.5 Hz）</text>
  <line x1="446" y1="98" x2="614" y2="98" stroke="var(--ok)" stroke-dasharray="4 3"/>
  <rect x="454" y="98" width="32" height="66" rx="3" fill="var(--ok)"/><text x="470" y="91" text-anchor="middle" font-size="12" fill="var(--ok)">100%</text><text x="470" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">A</text>
  <rect x="514" y="98" width="32" height="66" rx="3" fill="var(--ok)"/><text x="530" y="91" text-anchor="middle" font-size="12" fill="var(--ok)">100%</text><text x="530" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">B</text>
  <rect x="574" y="98" width="32" height="66" rx="3" fill="var(--ok)"/><text x="590" y="91" text-anchor="middle" font-size="12" fill="var(--ok)">100%</text><text x="590" y="182" text-anchor="middle" font-size="12" fill="var(--mute)">Index</text>
</svg>
```
- [ ] 只靠節流風門關小來消耗多餘壓頭，風機維持 50 Hz 運轉
- [x] 維持 Index 全開降低系統阻力，並透過 VFD 降頻使風機軸功率依轉速三次方大幅下降
- [ ] 關閉主幹管電源，改由自然通風取代
- [ ] 強迫所有支管維持 115% 超額流量以延長設備壽命
> **正解 B**：先對齊比例再調降 VFD 頻率，讓 Index 支管維持 100% 全開，避免額外節流壓損；同時依相似定律 `P ∝ N³`，頻率從 50 Hz 降至 43.5 Hz 時軸功率降為 `(43.5 / 50)³ ≈ 65.8%`，直接省下約 34% 電力並消除風口哨音。
> A 錯：靠風門死命節流會浪費大量電力並產生噪音；C、D 錯：與比例法平衡目標完全不符。
> 出處：ASHRAE Standard 111；Hydraulic Institute 相似定律。

## [設計] 某矩形主風管尺寸為 1,000 mm × 600 mm。依經驗建議 Traverse 測孔上游需保留 7.5 倍當量直徑（D_e = 2WH / (W + H)）的平直段，則測孔上游至少需保留多少 m（公尺）直管段？
level: 2
answer: 5.63 ± 0.1 m
> **正解**：先計算矩形風管當量直徑：
> `D_e = 2 × 1.0 × 0.6 / (1.0 + 0.6) = 1.2 / 1.6 = 0.75 m`；
> 再乘以上游建議倍數：`7.5 × 0.75 = 5.625 m ≈ 5.63 m`。若夾層空間不足，應於設計階段改設具整流網格之多點風量站（AFMS）。
> 出處：ASHRAE Standard 111；NEBB 測孔設計實務。

## [設計] 變流量末端設備（如 CRAH、FWU、DCC）在設計選用控制閥時，常採用 PICV 的主要目的為何？
level: 1
- [ ] 取代 Y 型過濾器，免除管路沖洗作業
- [x] 整合壓差調節與比例控制，避免鄰近分支開關閥造成壓差波動與互相搶水
- [ ] 將變流量冰水系統強制轉為定流量運轉
- [ ] 降低一次側冰水主機的供水溫度設定
> **正解 B**：PICV（壓力無關型控制閥）內部整合壓差控制膜片，能吸收系統壓差變動，使閥門開度與流量維持線性關係，徹底解決近端搶水與低 ΔT 症候群。
> A 錯：PICV 內部流道精密，上游反而必須加設細目 Y 型過濾器；C 錯：PICV 專為變流量系統設計；D 錯：不改變供水溫度。
> 出處：ASHRAE Handbook—HVAC Applications「TAB」。

## [設計] 變流量水系統設計時，一般要求控制閥全開時兩端壓降至少占該控制迴路總壓降的 30–50%（即閥權度 β ≥ 0.3），其主要目的為何？
level: 2
- [ ] 故意增加泵浦揚程與耗電量以測試馬達極限
- [x] 確保控制閥在部分負載關閥過程中維持良好的流量線性度，避免溫控震盪（Hunting）
- [ ] 讓手動平衡閥完全失去調節功能
- [ ] 取代膨脹水箱的定壓功能
> **正解 B**：若閥權度過低（β < 0.3），控制閥在 10–90% 行程間流量幾乎沒有變化，接近關閉時才突然劇降（嚴重非線性），導致 TAB 完成後在部分負載運轉時仍會發生溫控震盪。
> A 錯：高閥權度是為了控制穩定，並非刻意浪費揚程；C、D 錯：與平衡閥或定壓功能無關。
> 出處：ASHRAE Handbook—HVAC Applications；控制閥權度設計實務。

## [設計] 設計階段若將主幹管急轉彎頭緊貼風機出口設置，未保留 2.5–3 倍當量直徑直管段或導流葉片，會直接引發哪一種問題（AMCA System Effect）？
level: 2
- [ ] 風機馬達轉速自動加倍
- [x] 實際風機風量較型錄曲線短少 15–25%，且出口氣流紊亂使 Traverse 無法驗收
- [ ] 風管保溫層完全無法施工
- [ ] 風機靜壓自動轉變為純動壓且零損失
> **正解 B**：風機出口緊接急彎頭會破壞葉輪出口速度剖面，產生 AMCA System Effect 額外壓損，造成現場總風量大幅低於曲線預估，且極度紊亂的流場使皮託管讀值劇烈跳動。
> A、D 錯：違反流體力學事實；C 錯：不影響保溫施工。
> 出處：AMCA Publication 201；ASHRAE Standard 111。

## [送審] 業主審查 TAB 送審文件時，若發現案場二次側採用 PG25 丙二醇溶液，審查重點應包含下列何者？
level: 2
- [ ] 要求改用純水進行 TAB 測試後再換液
- [x] 確認外夾式超音波流量計音速設定與平衡閥壓差換算已輸入 PG25 的密度、比熱與黏度修正係數
- [ ] 只要壓差計在校正有效期內即可，流體種類不影響換算
- [ ] 僅需審查風側風罩的背壓校正報告
> **正解 B**：乙二醇／丙二醇水溶液的密度、比熱、黏度與音速皆異於純水，直接套用純水公式或未在超音波流量計設定 PG25 參數，會導致流量與熱量讀值嚴重偏差。
> A 錯：換液會改變系統氣泡與水質狀態，且不符實際運轉條件；C 錯：黏度與密度直接影響 Kv 壓差換算；D 錯：水側液冷管路須審查水側儀器與流體修正。
> 出處：ASHRAE Handbook—Fundamentals；業主方 TAB 送審審查實務。

## [送審] 業主代表審查承商提送的「TAB 執行計畫書與空白紀錄表範本」時，下列哪些做法能有效確保測試獨立性並防範事後造假？（複選）
level: 2
- [x] 審查 TAB 機構與主任技師（NEBB / AABC）資格證明，確認與機電統包商無隸屬關係
- [x] 要求全套量測儀器附 12 個月內有效校正證書，且序號與現場實物一致
- [x] 要求風管 Traverse 空白紀錄表必須包含「逐點原始動壓 P_v 與風速 v_i」，不可只留平均風量欄
- [x] 要求針對低於 3 m/s 的低風速區或 FFU 面風速改採熱線風速計，不可僅用標準皮託管
- [ ] 同意手動平衡閥長期在開度 < 10% 或壓差 < 1 kPa 下量測，以節省調整時間
> **正解 ABCD**：獨立第三方資格、有效校正序號比對、逐點原始數據防造假，以及依風速邊界（< 3 m/s 換熱線風速計）選用儀器，都是 TAB 送審關鍵把關點。
> E 錯：手動平衡閥在開度 < 20% 或壓差 < 3 kPa 時 Kv 曲線誤差極大，應避免在低讀區判讀。
> 出處：ASHRAE Standard 111；NEBB；業主方 TAB 送審審查實務。

## [送審] 審查施工圖的可測試性（Testability）時，下列哪一項缺失最應於送審階段退回要求修正？
level: 1
- [ ] 平衡閥選用與設計流量相符的型號
- [x] 分支手動調節風門與平衡閥設於無檢修孔的密封天花板內且未標示測孔與直管段
- [ ] 風管昇位圖在 Traverse 測孔上游預留了 8 倍當量直徑直管段
- [ ] 冰水機進出口設有獨立測溫套管（Thermowell）與 P/T Port
> **正解 B**：若平衡元件與測點被天花板或保溫層封死、缺乏檢修空間與直管段標示，現場將無法讀數或轉動閥柄，必然成為跳過不測與假報告的溫床。
> A、C、D 錯：均屬符合可測試性設計的優良做法。
> 出處：ASHRAE Standard 111；業主方送審審查實務。

## [施工] 下圖為某機房主幹風管的四個候選 Traverse 測孔位置（A～D）。請問哪一個位置因緊鄰彎頭下游（僅 1 D_e）會產生嚴重逆流渦流，導致算出風量誤差達 30% 以上？
level: 2
```svg
<svg viewBox="0 0 640 220" role="img" aria-label="風管 Traverse 測孔位置與直管段示意圖">
  <rect x="0" y="0" width="640" height="220" fill="var(--bg)"/>
  <path d="M60 190 V90 Q60 50 100 50 H580" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="M120 190 V110 Q120 100 130 100 H580" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="M90 175 V90 Q90 75 110 75 H165" fill="none" stroke="var(--cold)" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="90" y="206" text-anchor="middle" font-size="12" fill="var(--cold)">來流方向 ↑</text>

  <circle cx="170" cy="75" r="13" fill="var(--hot)"/>
  <text x="170" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">A</text>
  <text x="170" y="34" text-anchor="middle" font-size="12" fill="var(--hot)">彎頭後 1 De</text>

  <circle cx="340" cy="75" r="13" fill="var(--brand)"/>
  <text x="340" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">B</text>
  <text x="340" y="34" text-anchor="middle" font-size="12" fill="var(--ink)">上游 6 De</text>

  <circle cx="440" cy="75" r="13" fill="var(--ok)"/>
  <text x="440" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">C</text>
  <text x="440" y="34" text-anchor="middle" font-size="12" fill="var(--ok)">上游 8 De</text>

  <circle cx="520" cy="75" r="13" fill="var(--ok)"/>
  <text x="520" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">D</text>
  <text x="520" y="34" text-anchor="middle" font-size="12" fill="var(--ok)">上游 10 De</text>

  <text x="350" y="155" text-anchor="middle" font-size="12" fill="var(--mute)">彎頭急轉後流場分離形成渦流，須足夠直管段讓速度剖面恢復穩定</text>
</svg>
```
- [x] 位置 A（彎頭下游僅 1 D_e 處）
- [ ] 位置 B（上游 6 D_e 處）
- [ ] 位置 C（上游 8 D_e 處）
- [ ] 位置 D（上游 10 D_e 處）
> **正解 A**：急轉彎頭下游 1 D_e 處氣流尚未恢復穩定，充滿分離渦流甚至負動壓（逆流），在此開孔量測將使風量誤差高達 30% 以上。標準建議上游至少保留 7.5–10 D_e（如位置 C、D）。
> B、C、D 錯：均遠離彎頭渦流區，其中位置 C、D 完全符合 7.5–10 D_e 基準。
> 出處：ASHRAE Standard 111；SMACNA TAB 施工實務。

## [施工] 執行水側 TAB 量測前，施工現場必須先完成下列哪一項 Pre-TAB 停檢點（Hold Point）前置條件？
level: 1
- [ ] 先把所有末端 PICV 與兩通控制閥關閉到 50% 開度
- [x] 管路試壓沖洗完成、現場見證拆洗 Y 型過濾器、高點排盡空氣，且控制閥與平衡閥鎖定於 100% 全開位置
- [ ] 先拆除水泵聯軸器檢查馬達空轉方向
- [ ] 先將冰水機設定為冬季自然冷卻旁通模式
> **正解 B**：若 Y 型過濾器沖洗後未拆洗或管內積氣（氣鎖），水側壓降會虛高且流量極不穩定，清網後流量全數跑掉必須重測；且控制閥處於 Auto 浮動會破壞比例平衡基準，故須強制鎖定 100% 全開。
> A 錯：控制閥半關會誤導最不利支管判定；C 錯：TAB 須在聯軸器正常連接運轉下量測；D 錯：應依設計主要工況測試。
> 出處：SMACNA TAB；ASHRAE Standard 111。

## [施工] 關於風管 Traverse 測孔的施工規範，下列敘述何者正確？
level: 2
- [ ] 測孔鑽完量測後保持開放即可，有助於機房通風散熱
- [x] 測孔應依 Log-Tchebycheff 比例開孔並修整毛邊，量測後加裝氣密塞蓋並恢復可拆式保溫套完整
- [ ] 測孔應開在風管保溫層外側鋁皮即可，不需穿透鐵皮
- [ ] 為了方便施工，測孔可全部集中開在風管同一側邊緣
> **正解 B**：未封蓋的測孔會造成漏風、哨音與結露，保溫風管須作可拆式保溫塞蓋；且開孔位置須依 Log-Tchebycheff 比例分佈並保護皮託管不被毛邊刮傷。
> A 錯：未封蓋屬漏風缺失；C 錯：皮託管必須伸入風管內部斷面量測；D 錯：集中一側無法量測完整斷面。
> 出處：SMACNA TAB；ASHRAE Standard 111。

# 題組：某資料中心風側與水側比例法 TAB 現場調校
某新建資料中心完成 Pre-TAB 查核後，由獨立第三方 TAB 機構進場執行風側 Traverse 與比例法調校，業主代表全程抽測見證。請依序回答以下 3 題：

## [試車] 針對一條尺寸為 1,000 mm × 600 mm 的矩形送風主幹管，TAB 團隊以皮託管執行 Log-Tchebycheff Traverse 多點量測，換算實測平均風速為 8.5 m/s。請問該主幹管總風量為多少 m³/h？
level: 2
answer: 18360 ± 50 m³/h
> **正解**：矩形風管斷面積 `A = 1.0 m × 0.6 m = 0.6 m²`，總風量為：
> `Q = A × v × 3,600 = 0.6 × 8.5 × 3,600 = 18,360 m³/h`。
> 出處：ASHRAE Standard 111。

## [試車] 同一區段四條支管經比例法平衡後，全部支管同時達到設計流量的 80%，此時風機 VFD 頻率為 40 Hz。若要透過調整 VFD 使所有支管同步達到 100% 設計流量，VFD 應調至多少 Hz？
level: 2
answer: 50 ± 0.5 Hz
> **正解**：在所有閥門／風門開度固定不變下，依流體機械相似定律 `Q ∝ N`（VFD 頻率）：
> `f_new = 40 × (100% / 80%) = 50 Hz`。
> 出處：ASHRAE Standard 111；風機相似定律。

## [試車] 業主代表審查承商提送的 TAB 竣工報告時，發現下列哪一種情況屬於高度疑似「100.0% 完美假報告」的破綻，應予以退件並凍結請款？
level: 3
- [ ] 各末端實測值合理分佈在設計值的 96% 至 104% 之間
- [x] 報告中數十個末端實測值全數落在 99.5%–100.5%、最不利支管開度竟僅 60%，且缺少原始逐點動壓數據
- [ ] 最不利支管的平衡閥處於 100% 全開狀態並鎖定 Memory Stop
- [ ] 報告附有 12 個月內有效的第三方儀器校正報告與序號對照
> **正解 B**：現場量測不可能全數末端幾乎無波動地落在 100.0%，且比例法中 Index Terminal 必須 100% 全開、報告必須附原始逐點動壓 `P_v` 與 `v_i`；出現上述破綻屬典型造假或未做比例法，應立即退件重測。
> A、C、D 錯：均為真實合規 TAB 報告的正常特徵。
> 出處：業主方 TAB 驗收與抓假實務。

# /題組

## [維運] 某水側平衡閥在實測流量 12 m³/h 時測得壓差 ΔP 為 25 kPa（如下圖量測示意）。若在該平衡閥開度固定不變下調整上游水泵轉速，欲將該支管流量調整至 15 m³/h，此平衡閥讀到之壓差應為多少 kPa？
level: 3
```svg
<svg viewBox="0 0 560 190" role="img" aria-label="水側手動平衡閥壓差量測示意圖">
  <rect x="0" y="0" width="560" height="190" fill="var(--bg)"/>
  <line x1="40" y1="120" x2="520" y2="120" stroke="var(--cold)" stroke-width="5"/>
  <path d="M55 120 H110" stroke="var(--cold)" stroke-width="5"/>
  <text x="80" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">水流方向 →</text>

  <polygon points="230,96 280,120 230,144" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <polygon points="330,96 280,120 330,144" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <line x1="280" y1="90" x2="280" y2="120" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="255" y="76" width="50" height="14" rx="3" fill="var(--brand)"/>
  <text x="280" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">手動平衡閥（開度固定）</text>

  <line x1="210" y1="120" x2="210" y2="55" stroke="var(--mute)" stroke-width="2"/>
  <line x1="350" y1="120" x2="350" y2="55" stroke="var(--mute)" stroke-width="2"/>
  <line x1="210" y1="55" x2="235" y2="55" stroke="var(--mute)" stroke-width="2"/>
  <line x1="350" y1="55" x2="325" y2="55" stroke="var(--mute)" stroke-width="2"/>
  <rect x="235" y="30" width="90" height="40" rx="6" fill="var(--panel)" stroke="var(--warn)" stroke-width="2"/>
  <text x="280" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">ΔP = ? kPa</text>
</svg>
```
answer: 39.1 ± 1 kPa
> **正解**：在閥門開度固定（Kv 值不變）下，流量與壓差平方根成正比（`Q ∝ √ΔP`，即 `ΔP ∝ Q²`）：
> `ΔP_2 = 25 × (15 / 12)² = 25 × 1.5625 = 39.0625 kPa ≈ 39.1 kPa`。
> 出處：ASHRAE Handbook—HVAC Applications「TAB」；閥件水力關係。

## [維運] 維運期間把竣工 TAB 報告建立為運轉健康基準線（Baseline），並執行異常排查與季後再平衡（Re-TAB），下列哪些敘述正確？（複選）
level: 3
- [x] 同頻率下泵浦進出口壓差升高且流量下降，常見原因為 Y 型過濾器堵塞或閥門誤關
- [x] 同頻率下風機風量不足且運轉電流低於 TAB Baseline，常見原因為皮帶打滑或濾網滿載
- [x] 單排機櫃過熱時，嚴禁直接拉高總泵浦／風機 VFD 頻率掩蓋，應先比對吊牌開度並排查堵塞、氣鎖或盲板缺失
- [x] 當系統換季切換自然冷卻水路、機櫃擴容改液冷或新增製程排氣時，必須觸發局部或全系統 Re-TAB
- [ ] 每次保養拆洗 Y 型過濾器後，為確保流量充足應將平衡閥 Memory Stop 解除並轉至 100% 全開
> **正解 ABCD**：同頻率下的壓差／電流偏移指紋、禁止拉高總壓掩蓋局部堵塞，以及換季與擴容觸發 Re-TAB，皆為 TAB 維運管理核心原則。
> E 錯：維修後擅自將近端平衡閥全開會立即破壞比例平衡造成搶水、遠端欠流與冰水機低 ΔT 症候群，復歸時必須鎖回原 Memory Stop 止擋位置。
> 出處：ASHRAE Handbook—HVAC Applications「O&M Management」、「TAB」；ASHRAE/ACCA Standard 180。

## [維運] 維運期間若發現某區機房天花板或末端風口出現刺耳嘯叫噪音，且總風機靜壓偏高，最可能的改善方向為何？
level: 1
- [ ] 把所有末端風口葉片再關小一點
- [x] 檢查是否因總靜壓過高導致各支管過度節流，並調降風機 VFD 頻率同時等比例放大各支管風門（重做比例平衡）
- [ ] 直接拆掉該區所有手動風門與平衡閥
- [ ] 提高冰水機出水溫度設定值
> **正解 B**：風口嘯叫通常是總風機設定靜壓或 VFD 頻率過高，迫使各支管風門過度節流所致；透過比例法調降總風機轉速並放大風門開度（保持 Index 全開），即可消除噪音並大幅節電。
> A 錯：關小風口葉片會加劇嘯叫；C 錯：拆除平衡元件將使系統徹底失衡搶風；D 錯：冰水溫度與風口節流噪音無關。
> 出處：ASHRAE Handbook—HVAC Applications「TAB」；風系統維運實務。
