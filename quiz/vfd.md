---
title: 變頻器與馬達
---

## [原理] 關於水泵／風機變頻節能的「相似定律（P ∝ N³）」，下列何者敘述正確？
level: 1
- [ ] 無論任何管路系統，降頻 20% 都能省電約 50%
- [x] P ∝ N³ 僅在純摩擦系統（靜揚程 Hs = 0）成立；當系統存在靜揚程或定壓差控制時，降頻省電幅度小於立方律
- [ ] 系統存在靜揚程時，降頻省電幅度會大於立方律
- [ ] 相似定律只適用於 6 脈波整流架構的變頻器
> **正解 B**：理想相似定律 $P \propto N^3$ 僅在系統阻力曲線通過原點（純摩擦、$H_s = 0$）時成立。當系統存在靜揚程（如冷卻水塔高差）或末端定壓差控制（$\Delta P_{\text{set}}$）時，系統曲線存在保底壓力，降頻後流量下降比轉速快，省電幅度低於理想立方律。
> A 錯在忽略靜揚程與定壓差影響；C 錯在省電幅度是「小於」而非「大於」立方律；D 錯在相似定律為流體機械水力定律，與變頻器整流脈波數無關。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；水泵變頻相似定律。

## [原理] 下圖為某變頻水泵在不同「靜揚程占比（Hs / Hdesign）」下，相對滿載功率隨 VFD 操作頻率（25–60 Hz）變化的曲線圖。關於圖中曲線 ①、②、③ 的判讀，下列何者最正確？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="不同靜揚程占比下 VFD 操作頻率與相對滿載功率曲線圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <line x1="75" y1="260" x2="515" y2="260" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="35" x2="75" y2="260" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="215" x2="515" y2="215" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="170" x2="515" y2="170" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="125" x2="515" y2="125" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="80" x2="515" y2="80" stroke="var(--grid2)" stroke-width="1"/>
  <text x="66" y="264" text-anchor="end" font-size="12" fill="var(--mute)">0%</text>
  <text x="66" y="219" text-anchor="end" font-size="12" fill="var(--mute)">20%</text>
  <text x="66" y="174" text-anchor="end" font-size="12" fill="var(--mute)">40%</text>
  <text x="66" y="129" text-anchor="end" font-size="12" fill="var(--mute)">60%</text>
  <text x="66" y="84" text-anchor="end" font-size="12" fill="var(--mute)">80%</text>
  <text x="66" y="42" text-anchor="end" font-size="12" fill="var(--mute)">100%</text>
  <text x="95" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">25 Hz</text>
  <text x="215" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">35 Hz</text>
  <text x="335" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">45 Hz</text>
  <text x="455" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">55 Hz</text>
  <text x="505" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">60 Hz</text>
  <text x="295" y="302" text-anchor="middle" font-size="13" fill="var(--ink)">VFD 輸出頻率（Hz）</text>
  <text x="22" y="148" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 148)">相對滿載功率（%）</text>
  <path d="M95 244 Q280 218 505 35" fill="none" stroke="var(--mute)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <path d="M95 232 Q270 198 505 35" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <path d="M95 250 L175 248 Q295 190 505 35" fill="none" stroke="var(--hot)" stroke-width="2.5"/>
  <circle cx="175" cy="248" r="5" fill="var(--hot)"/>
  <text x="165" y="238" font-size="12" font-weight="700" fill="var(--hot)">失速轉折點</text>
  <rect x="92" y="42" width="198" height="68" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="104" y1="58" x2="132" y2="58" stroke="var(--mute)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <text x="138" y="62" font-size="12" fill="var(--ink)">曲線 ①（理想立方律）</text>
  <line x1="104" y1="77" x2="132" y2="77" stroke="var(--brand)" stroke-width="2.5"/>
  <text x="138" y="81" font-size="12" fill="var(--ink)">曲線 ②（中靜揚程）</text>
  <line x1="104" y1="96" x2="132" y2="96" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="138" y="100" font-size="12" fill="var(--ink)">曲線 ③（高靜揚程）</text>
</svg>
```
- [x] 曲線 ③ 因靜揚程占比高，降頻至轉折點以下時泵浦揚程低於靜水頭而無流量空轉（失速），功率僅剩空載機械與電氣損耗
- [ ] 曲線 ② 在 35–55 Hz 區間的功率低於曲線 ①，表示靜揚程越大越省電
- [ ] 曲線 ① 代表無變頻器的定速泵浦以節流閥控制時的功率變化
- [ ] 高靜揚程系統只要將 VFD 最低頻率設為 15 Hz 即可比曲線 ① 更省電
> **正解 A**：高靜揚程系統（曲線 ③）存在較高的靜水頭門檻，當頻率降至轉折點以下時，泵浦建立的截止揚程（$H_0 \cdot n^2$）已無法克服系統靜水頭，流量歸零並進入空轉失速狀態，因此實務上必須設定最低頻率下限（如 25–30 Hz）避免空轉發熱燒毀軸封。
> B 錯在曲線 ② 位於曲線 ① 上方，耗電高於理想立方律；C 錯在曲線 ① 為純摩擦系統的理想 $N^3$ 曲線，而非定速節流曲線；D 錯在降到 15 Hz 只會長期無流量空轉。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；變頻器與水泵系統特性。

## [原理] PWM 變頻器驅動長電纜連接馬達時，為何容易造成馬達線圈絕緣早期擊穿？
level: 2
- [ ] 因為電纜太長導致馬達電流變成純直流電
- [x] 高頻 dv/dt 脈波在電纜阻抗不匹配下發生「反射波疊加」，使馬達端承受高達直流母線 2 倍的尖峰電壓
- [ ] 因為長電纜使馬達轉速突破同步轉速而離心力過大
- [ ] 因為變頻器頻率太低造成繞組線圈磁飽和
> **正解 B**：VFD 輸出為高頻寬調變（PWM）方波，具有極高電壓上升率（$dv/dt$）。當動力電纜超過原廠限值（常見 30–50 m）時，脈波在馬達端因特性阻抗不匹配而反射疊加，產生高達直流母線 2 倍的尖峰電壓，擊穿線圈絕緣。
> A 錯在 VFD 輸出仍為交流合成電流；C 錯在電纜長度不改變輸出頻率與轉速；D 錯在絕緣擊穿主因為高壓尖峰而非低頻磁飽和。
> 出處：NEMA MG 1 Part 31；原廠 VFD 安裝與長線濾波指引。

## [原理] 變頻馬達軸承出現「搓衣板狀（Fluting）」電蝕損壞，最根本的成因與防護對策為何？
level: 2
- [ ] 潤滑油黏度過低，改加高黏度黃油即可消除
- [x] PWM 共模電壓感應軸電壓擊穿油膜放電（EDM），應加裝軸接地碳刷（SGR）及／或非驅動端絕緣軸承
- [ ] 聯軸器未對心引起機械振動，重做雷射對心即可消除
- [ ] 載波頻率太低引起電磁嘯叫，將載波頻率調高至 12 kHz 即可消除
> **正解 B**：PWM 高頻共模電壓透過定子與轉子間的雜散電容耦合至轉軸，當軸電壓超過軸承油膜耐壓時發生電火花放電（EDM），長期在滾道形成搓衣板狀蝕紋（Fluting）。須透過驅動端軸接地碳刷（SGR）提供低阻抗旁路，中大型馬達並搭配非驅動端絕緣軸承阻斷迴路。
> A、C 屬機械潤滑與對心問題，無法消除電氣感應軸電壓；D 錯在調高載波頻率反而增加高頻共模漏電流與軸電流風險。
> 出處：IEEE Std 519 相關應用指引；NEMA MG 1；變頻馬達軸電流防護實務。

## [設計] 比較 6 脈波（含 5% 電抗）、12 脈波、18 脈波與 AFE 主動前端四種 VFD 整流拓撲，何者不需專用移相變壓器即可將 THDi 降至 5% 以下？
level: 1
- [ ] 6 脈波 + 5% 交流電抗器
- [ ] 12 脈波整流
- [ ] 18 脈波整流
- [x] AFE（Active Front End）主動前端
> **正解 D**：AFE 主動前端採用 IGBT 主動整流與 LCL 濾波器，不需笨重的移相變壓器即可將輸入電流總諧波失真（THDi）控制在 3–5% 以下，且功率因數接近 1.0。
> A 的典型 THDi 仍達 30–40%；B（10–15%）與 C（4–7%）皆需配置專用雙繞組或三繞組移相變壓器抵銷低次諧波。
> 出處：IEEE Std 519；VFD 諧波抑制方案比較。

## [設計] 在純摩擦密閉水系統（Hs = 0）中，某冰水泵於 60 Hz 滿載運轉時軸功率為 45 kW。若降頻至 48 Hz（80% 轉速）運轉，依理想相似定律預估軸功率約為多少 kW？
level: 2
answer: 23.04 ± 0.5 kW
> **正解 23.04 kW**：在純摩擦系統（$H_s = 0$）中，軸功率與轉速三次方成正比（$P \propto N^3$）。代入公式：
> $P_2 = P_1 \times (N_2 / N_1)^3 = 45 \times (48 / 60)^3 = 45 \times 0.8^3 = 45 \times 0.512 = 23.04\text{ kW}$。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；泵浦相似定律。

## [設計] 某機房電氣室配置 4 台額定輸出功率（馬達端）均為 75 kW 的 VFD，每台滿載效率為 97.5%。當 4 台 VFD 同時滿載運轉時，VFD 本身散發至電氣室的總顯熱負荷約為多少 kW？
level: 2
answer: 7.69 ± 0.15 kW
> **正解 7.69 kW**：單台輸入功率 $= 75 / 0.975 \approx 76.923\text{ kW}$，單台發熱損耗 $= 76.923 - 75 = 1.923\text{ kW}$。4 台總顯熱負荷 $= 4 \times 75 \times (1 - 0.975) / 0.975 = 7.692\text{ kW} \approx 7.69\text{ kW}$。
> 常見錯誤為漏乘台數 4，或直接用 $75 \times 0.025$ 忽略除數為效率 $\eta$。電氣室空調負荷必須計入所有 VFD 總損耗並設冗餘空調。
> 出處：工程熱負荷計算；VFD 選型與電氣室散熱實務。

## [設計] 針對資料中心大型空調與泵浦系統進行 VFD 與馬達設計選型時，下列哪些設計考量是正確的？（複選）
level: 3
- [x] 標準自冷式（TEFC）馬達若須長時間低於 25–30 Hz 滿轉矩運轉，應選用變頻專用馬達並加裝獨立強制冷卻風扇（IC416）
- [x] 電氣室環境溫度高於額定值（如 40 °C）或調高 PWM 載波頻率時，VFD 輸出電流須依原廠曲線進行降容（Derating）
- [x] 驅動螺旋空壓機或正排量泵等定轉矩負載時，VFD 過載能力應選用 150%（60 秒）規格，不可僅選 110% 變轉矩規格
- [ ] 離心式冰水泵在任何系統條件下皆可不設最低頻率下限，降頻至 10 Hz 仍能正常散熱並建立流量
- [ ] 為降低馬達電磁嘯叫，將 PWM 載波頻率調至最高可同時減少 VFD 發熱損耗與軸電流風險
> **正解 A、B、C**：TEFC 馬達軸尾風扇風量隨轉速下降而銳減，超低頻滿轉矩須採 IC416 強制冷卻（A）；高環境溫與高載波頻率皆會增加 IGBT 溫升，必須降容（B）；定轉矩負載啟動與運轉轉矩需求高，須選 150% 60 秒過載規格（C）。
> D 錯在極低頻會因靜壓或最小流量不足導致空轉發熱燒軸封；E 錯在調高載波頻率會增加 IGBT 切換損耗（發熱上升）及高頻共模軸電流。
> 出處：IEC 60034-30-1；NEMA MG 1 Part 31；VFD 設計選型準則。

# 題組：某資料中心冰水泵 VFD 送審文件審查（以下 3 題共用此情境）
某資料中心新建案進行機電設備送審，承商提送主冰水泵（110 kW、額定電流 FLA = 195 A、380 VAC）之 VFD 暨馬達規格書與電氣室配置資料，並註記 VFD 至馬達動力電纜長度為 80 m、電氣室設計最高環境溫度為 45 °C。

## [送審] 審查此送審文件時，若發現 110 kW 冰水泵動力電纜長達 80 m，但送審資料未見輸出側濾波器與馬達軸電流防護說明，業主方最恰當的審查意見為何？
level: 2
- [ ] 同意核可，80 m 屬於建築常見配線距離，無須加裝任何濾波或軸電流防護
- [x] 退回或要求補充長距離電纜之 dv/dt 反射波保護（輸出電抗或 dv/dt 濾波器）及馬達 NDE 絕緣軸承／DE 軸接地配置，配電細節請電氣專業另行審查
- [ ] 要求廠商將 VFD 載波頻率調高至 16 kHz，即可取代輸出側濾波器
- [ ] 要求廠商改用非變頻專用（General Purpose）馬達以降低線圈對反射波的敏感度
> **正解 B**：80 m 已超過多數 VFD 無濾波器的電纜長度上限（常見 30–50 m），且 110 kW（≥ 75 kW）大馬達極易因高頻共模軸電流發生電蝕損壞。業主方應要求補充 dv/dt 濾波與軸電流防護，並依專業邊界註記配電細節請電氣專業另行審查。
> A 錯在忽略長線反射波與大馬達軸電流風險；C 錯在調高載波頻率反而惡化 dv/dt 與軸電流；D 錯在一般馬達絕緣耐壓更低，應選用符合 NEMA MG 1 Part 31 之變頻專用馬達。
> 出處：業主方送審審查實務；NEMA MG 1 Part 31。

## [送審] 承上題，送審型錄載明該型號 VFD 額定輸出電流為 215 A（基準條件：40 °C、載波頻率 4 kHz）。原廠降容規定為：環境溫度超過 40 °C 每升高 1 °C 降容 1.5%；若將載波頻率調高至 8 kHz 須再降容 10%（兩項降容係數採連乘）。依案場 45 °C 且設定 8 kHz 運轉條件，該 VFD 降容後的可用輸出電流約為多少 A？
level: 3
answer: 179 ± 2 A
> **正解 179.0 A**：溫度降容係數 $= 1 - (45 - 40) \times 1.5\% = 1 - 7.5\% = 0.925$；載波頻率降容係數 $= 1 - 10\% = 0.90$。
> 降容後可用電流 $= 215 \times 0.925 \times 0.90 = 178.99\text{ A} \approx 179.0\text{ A}$。因 179.0 A 小於馬達 FLA（195 A），此選型不敷使用，應退回要求加大 VFD 容量或改善電氣室冷卻／維持 4 kHz 載波。
> 出處：VFD 送審降容核對計算；原廠 VFD 降容規格通則。

## [送審] 審查此資料中心關鍵冰水泵 VFD 與 BMS 的控制界面與復電邏輯時，應特別確認具備哪一項核心功能？
level: 1
- [ ] 必須永久關閉馬達熱過載保護以免誤跳機
- [x] 斷電瞬時復電自動追蹤重啟（Flying Start / Auto-Restart）功能與邏輯設定
- [ ] 必須將加速與減速時間全部設定為 0 秒
- [ ] 取消現場盤面手動／停止／自動（HOA）切換開關
> **正解 B**：資料中心發生電源瞬斷或市電轉發電機切換時，水泵馬達可能仍在惰轉，VFD 必須具備 Flying Start（飛車啟動）自動捕捉轉速並平順重啟，避免硬啟動造成過電流跳脫鎖死而中斷冷卻。
> A、C 會導致馬達燒毀或過流跳機；D 違反現場維修隔離安全規定。
> 出處：資料中心 VFD 送審規範；ASHRAE 機房供電復歸實務。

# /題組

## [施工] 現場使用高阻計（絕緣電阻計，500 V / 1,000 V DC）量測馬達與動力電纜絕緣電阻時，最重要的安全與施工停留點（Hold Point）為何？
level: 1
- [ ] 必須在 VFD 通電低頻運轉時量測，數值最準確
- [x] 必須將動力電纜自 VFD 輸出端子完全拆開隔離，絕不可接在 VFD 上直接搖測絕緣
- [ ] 只需按下 VFD 面板 STOP 鍵即可直接搖測
- [ ] 只能量測 L1 與 L2 相間電阻，不可對地量測
> **正解 B**：高阻計輸出 500 V 或 1,000 V 高壓直流電，若未拆開 VFD 輸出端接線直接搖測，高壓會直接擊穿 VFD 內部的 IGBT 功率元件與偵測電路，造成設備永久損壞。
> A、C 均會直接損壞 VFD 或危及人員安全；D 錯在絕緣測試主要目的是檢查線圈及電纜對地與相間絕緣。
> 出處：IEC 61800-5-1；現場施工絕緣測試 Hold Point 規範。

## [施工] 下圖為某機房 VFD 盤至馬達之現場配線與接地施工示意圖，圖中標示 ①～④ 四處施工細節，請問哪一處明顯違反 EMC 施工規範，最易導致鄰近 BMS 類比訊號劇烈干擾？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="VFD 盤與馬達 EMC 接地及分槽佈線施工檢查示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="30" y="45" width="130" height="190" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="95" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">VFD 控制盤</text>
  <rect x="55" y="195" width="80" height="14" fill="var(--ok)"/>
  <text x="95" y="226" text-anchor="middle" font-size="12" fill="var(--ink)">盤內接地排</text>
  <rect x="395" y="65" width="135" height="145" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="462" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">馬達與接線盒</text>
  <line x1="160" y1="120" x2="395" y2="120" stroke="var(--brand)" stroke-width="4"/>
  <text x="278" y="110" text-anchor="middle" font-size="12" fill="var(--ink)">屏蔽動力電纜（獨立線槽）</text>
  <rect x="154" y="110" width="14" height="20" fill="var(--ok)" stroke="var(--ink)"/>
  <circle cx="161" cy="86" r="11" fill="var(--brand)"/>
  <text x="161" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <path d="M395 120 Q370 155 415 170" fill="none" stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <text x="355" y="168" text-anchor="end" font-size="12" fill="var(--hot)">銅網擰成細長線接地</text>
  <circle cx="385" cy="140" r="11" fill="var(--brand)"/>
  <text x="385" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <line x1="250" y1="50" x2="250" y2="230" stroke="var(--dp)" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="256" y="218" font-size="12" fill="var(--dp)">4–20 mA 訊號管（90° 垂直交叉）</text>
  <circle cx="250" cy="175" r="11" fill="var(--brand)"/>
  <text x="250" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <rect x="495" y="145" width="24" height="28" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="462" y="195" text-anchor="middle" font-size="12" fill="var(--ok)">NDE 絕緣軸承未跨接</text>
  <circle cx="507" cy="130" r="11" fill="var(--brand)"/>
  <text x="507" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
</svg>
```
- [ ] ① VFD 盤出口處採用 EMC 金屬格蘭頭 360° 壓接屏蔽網至接地排
- [x] ② 馬達接線盒端將電纜屏蔽銅網擰成細長「豬尾巴」後鎖在接地螺栓
- [ ] ③ 4–20 mA 低壓訊號管路與動力線分槽敷設，交叉處採 90° 垂直通過
- [ ] ④ 馬達非驅動端（NDE）絕緣軸承保持隔離，未遭溫度計或支架跨接短路
> **正解 B**：高頻共模雜訊與電磁干擾必須依靠低阻抗的 360° 環狀壓接接地導通；標示 ② 將屏蔽銅網擰成細長「豬尾巴」在數十 kHz 至 MHz 頻段下感抗極高，幾乎完全失去屏蔽效果，會向周圍輻射干擾鄰近 BMS 感測器。
> ①、③、④ 皆符合原廠 EMC 接地、強弱電分離與絕緣軸承施工規範。
> 出處：原廠 VFD 安裝 EMC 規範；現場施工防干擾實務。

## [施工] 關於 VFD 輸出動力線與馬達軸電流防護之現場施工查驗，下列哪些做法是正確的？（複選）
level: 3
- [x] 安裝軸接地碳刷（SGR）前，須確認馬達轉軸接觸面無防鏽漆、油污或貼紙阻絕導電
- [x] 對於配置非驅動端（NDE）絕緣軸承的馬達，須檢查溫度感溫線或編碼器支架未意外將絕緣端跨接短路至機殼
- [x] 動力輸入與輸出銅排／端子須依原廠扭力值鎖緊並以油性色筆畫線標記，送電前清除盤內鐵屑與粉塵
- [ ] VFD 與馬達之間若設維修隔離切換開關，可於 VFD 滿載運轉時直接切斷以測試跳脫保護
- [ ] 若 4–20 mA 控制訊號線與 VFD 輸出動力線共槽平行敷設，只要加粗訊號線線徑即可避免干擾
> **正解 A、B、C**：轉軸表面油漆或油污會讓 SGR 失效（A）；NDE 絕緣軸承若被附屬配件跨接會導致軸電流依然流過軸承（B）；端子力矩畫線與清塵可避免接觸過熱與送電短路炸機（C）。
> D 錯在帶載切斷 VFD 輸出開關會產生極大感應過電壓燒毀 IGBT，必須先連鎖停機；E 錯在感應電磁干擾須靠分槽間距與單端屏蔽接地解決，加粗線徑無法消除磁場耦合。
> 出處：IEC 61800-5-1；現場機電施工查驗實務。

## [試車] 某小型循環水泵於 50 Hz 運轉時流量為 180 m³/h，若將 VFD 頻率調升至 60 Hz（系統阻力曲線不變），依理想相似定律預估流量約增為多少 m³/h？
level: 2
answer: 216 ± 2 m³/h
> **正解 216 m³/h**：依水泵相似定律，流量與轉速（頻率）一次方成正比（$Q \propto N$）。代入公式：
> $Q_2 = Q_1 \times (N_2 / N_1) = 180 \times (60 / 50) = 216\text{ m}^3\text{/h}$。
> 注意：頻率升為 1.2 倍時，理想軸功率將增為 $1.2^3 = 1.728$ 倍，試車調高頻率超越銘牌基準時須同步確認馬達電流不超過 FLA。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；泵浦相似定律。

## [試車] VFD 單機試車執行 20–60 Hz 慢速掃頻測試時，發現設備在 34–37 Hz 區間發生明顯結構共振與管路劇烈抖動，調校時應如何處理？
level: 2
- [ ] 拆除避震器將設備剛性鎖死於樓板
- [x] 在 VFD 參數中設定「跳躍頻率（Skip Frequency）」，使 VFD 快速跨過 34–37 Hz 不在此區間停留運轉
- [ ] 將 VFD 最高輸出頻率永久限制在 30 Hz
- [ ] 將馬達電源線任兩相對調以改變共振頻率
> **正解 B**：工業級 VFD 皆內建跳躍頻率（Skip Frequency / Avoidance Band）功能，可在掃頻發現共振頻帶時，設定讓 VFD 快速通過該區間（如 34–37 Hz）不在共振點停留運轉。
> A 錯在拆除避震器會使振動直接傳導至建築結構；C 錯在限頻 30 Hz 會導致設計流量與冷量嚴重不足；D 錯在對調出力兩相僅改變轉向，無法消除結構自然共振。
> 出處：原廠 VFD 調校手冊；ASHRAE Guideline 0 / 1.1。

## [試車] 大型風牆（FWU）高慣量風機於 L3 單機停機測試時，VFD 頻繁跳出「直流母線過壓（OV, Overvoltage）」故障，最可能的原因與正確調整對策為何？
level: 3
- [x] 減速時間（Deceleration Time）設太短，風機慣量反拖馬達發電使直流母線升壓；應延長減速時間或設為自由停車（Coast-to-stop）
- [ ] 加速時間設定太長導致啟動電流累積過高
- [ ] 直接調高 VFD 的過壓跳機門檻以防止跳脫
- [ ] 市電電源電壓太低造成直流母線充飽過慢
> **正解 A**：高慣量大型風機若強迫在過短時間內減速，風機旋轉動能會反拖馬達進入再生發電狀態，將能量灌回 VFD 直流母線電容使電壓飆升觸發 OV 跳機；應延長減速時間或改為自由停車。
> B 與減速過壓無關；C 錯在強行調高保護門檻會燒毀直流電容或 IGBT；D 欠壓會跳 UV 而非 OV。
> 出處：原廠 VFD 調校手冊；高慣量負載煞車與過壓防護。

## [維運] 倉庫長期儲存超過 2 年完全未通電的備品 VFD，在緊急換裝上線直接送入額定三相電源前，最關鍵的維護程序為何？
level: 1
- [ ] 直接全壓送電試轉即可，固態電子元件不會隨時間退化
- [x] 必須依原廠手冊進行「直流電容重新賦能（Capacitor Reforming）」，分階段緩慢升壓恢復電容氧化膜後才可全壓投入
- [ ] 只需用熱風槍吹乾外殼表面濕氣即可送電
- [ ] 拆下所有散熱風扇與軸接地碳刷以降低負載
> **正解 B**：VFD 內部的鋁電解電容長期斷電儲存（逾 1–2 年）會導致介電氧化層退化，若直接送入全額定電壓會產生極大漏電流使電容過熱爆裂；必須使用可調變壓器依手冊分階段緩慢升壓執行 Reforming。
> A、C 均無法恢復氧化膜而有炸機風險；D 會直接破壞散熱與軸承防護。
> 出處：原廠 VFD 維護與電容 Reforming 手冊。

## [維運] 某維運工程師調閱 380 VAC 系統冰水泵 VFD 的 30 天運轉趨勢圖（如下圖），發現散熱片溫度持續攀升逼近跳機警戒，但直流母線電壓穩定在 620 VDC 且同頻率下輸出電流並無異常。下列哪一項排查動作最應優先執行？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="VFD 散熱片溫度、直流母線電壓與輸出電流 30 天趨勢判讀圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="70" y1="245" x2="515" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="35" x2="70" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="195" x2="515" y2="195" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="145" x2="515" y2="145" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="95" x2="515" y2="95" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="60" x2="515" y2="60" stroke="var(--hot)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="512" y="53" text-anchor="end" font-size="12" fill="var(--hot)">OH 跳機警戒線</text>
  <text x="85" y="263" text-anchor="middle" font-size="12" fill="var(--mute)">Day 1</text>
  <text x="225" y="263" text-anchor="middle" font-size="12" fill="var(--mute)">Day 10</text>
  <text x="365" y="263" text-anchor="middle" font-size="12" fill="var(--mute)">Day 20</text>
  <text x="500" y="263" text-anchor="middle" font-size="12" fill="var(--mute)">Day 30</text>
  <text x="292" y="286" text-anchor="middle" font-size="13" fill="var(--ink)">運轉天數</text>
  <text x="24" y="140" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 140)">相對趨勢水準</text>
  <path d="M85 185 Q240 165 365 115 T500 66" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <path d="M85 130 L500 132" fill="none" stroke="var(--cold)" stroke-width="2.2"/>
  <path d="M85 205 L500 203" fill="none" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>
  <rect x="88" y="38" width="225" height="66" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="100" y1="54" x2="128" y2="54" stroke="var(--hot)" stroke-width="2.6"/>
  <text x="135" y="58" font-size="12" fill="var(--ink)">IGBT 散熱片溫度</text>
  <line x1="100" y1="73" x2="128" y2="73" stroke="var(--cold)" stroke-width="2.2"/>
  <text x="135" y="77" font-size="12" fill="var(--ink)">直流母線電壓（620 VDC）</text>
  <line x1="100" y1="92" x2="128" y2="92" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 3"/>
  <text x="135" y="96" font-size="12" fill="var(--ink)">同頻率輸出電流（基準值）</text>
</svg>
```
- [x] 檢查並清潔 VFD 機櫃進風濾網、確認冷卻風扇轉速與電氣室空調進風溫度
- [ ] 延長 VFD 減速時間以抑制再生發電能量回灌
- [ ] 立即拆卸馬達進行軸承更換與葉輪除垢
- [ ] 調低 VFD 直流母線欠壓（UV）保護門檻
> **正解 A**：圖中電流與直流母線（620 VDC 屬 380–480 VAC 系統正常範圍）皆穩定無異狀，唯獨散熱片溫度逐日爬升逼近 OH 跳機線，這是機櫃進風濾網積塵堵塞、內部冷卻風扇衰退或電氣室空調異常的典型前兆，應優先清潔濾網並檢查風扇與室溫。
> B 針對再生過壓（OV），與本圖穩定的直流母線無關；C 針對同頻率下電流升高之機械阻力異常；D 與散熱片過溫無關。
> 出處：ASHRAE/ACCA Standard 180；VFD 日常監測與異常診斷實務。

## [維運] 年度停機保養打開 VFD 機櫃清潔內部散熱鰭片與複緊動力端子前，必須執行的關鍵安全程序為何？
level: 3
- [ ] 只要將 BMS 控制畫面切換至「停止」狀態即可立刻開蓋作業
- [x] 切斷上游主電源後，依手冊等待直流母線電容放電（約 5–15 分鐘）並以電錶實測直流母線電壓確實歸零
- [ ] 先以高壓水柱沖洗散熱鰭片降溫後再斷電
- [ ] 將直流母線正負極直接用螺絲起子短接放電以節省時間
> **正解 B**：VFD 內部直流母線電解電容在斷電後仍保有致命高壓（約 540–680 VDC），開蓋作業前必須先斷電並依手冊等待 5–15 分鐘，且以經檢驗之電錶實測確認直流電壓歸零後方可碰觸內部元件。
> A 錯在主迴路仍帶電；C 會造成短路與人身感電；D 直接短接電容會產生劇烈電弧爆炸並損壞電容。
> 出處：IEC 61800-5-1；原廠 VFD 維護安全手冊。
