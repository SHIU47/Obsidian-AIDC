---
title: RCU 循環空調箱 · 風量 · 靜壓與控制
---

## [原理] 在「MAU + RCU」的無塵室空調架構中，RCU 的主要功能為何？
level: 1
- [ ] 處理 100% 室外新鮮空氣的除濕、加熱與正壓補充
- [x] 提供潔淨度所需的循環風量（ACH / 斷面風速）並移除室內顯熱負荷
- [ ] 專責維持全廠最高正壓，完全取代 MAU 外氣補風
- [ ] 專責抽除並洗滌製程產生的酸鹼與有機廢氣
> **正解 B**：在無塵室系統中，MAU（外氣空調箱）以露點控制包辦外氣與室內潛熱及正壓補風；RCU（循環空調箱）則專責提供大循環風量稀釋微粒（ACH 或斷面風速），並以乾盤管移除室內顯熱。
> A 與 C 為 MAU 的功能；D 為製程排氣與 Scrubber 洗滌塔的功能。
> 出處：ISO 14644-4；ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」。

## [原理] 在大風量、低溫差的無塵室中，為何 RCU 盤管總冷量計算必須加入風機功率（Q_coil = Q_room + P_fan）？
level: 1
- [ ] 因為風機運轉會把技術夾層的室外濕氣帶入室內
- [x] 因為風機消耗的電功率幾乎全數轉為氣流顯熱，在大風量低溫差下佔總顯熱負荷比例顯著
- [ ] 為了提高冰水泵浦吸入口的有效淨正吸頭（NPSHa）
- [ ] 為了避免盤管水側流速過高產生銅管沖蝕
> **正解 B**：無論抽風式或壓風式風機，對空氣作功消耗的電功率最終幾乎全數轉化為熱量進入氣流（Q_coil = Q_room + P_fan）。在溫差僅數 K 的無塵室中，風機發熱常佔總顯熱負荷的 15–35%，漏計將導致夏季滿載時室溫偏高。
> A、C、D 皆非盤管冷量計入風機發熱的物理原因。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」。

## [原理] 某無塵室 RCU 循環風量為 50,000 CMH，已知室內加上風機發熱的總顯熱負荷為 120 kW，以海平面標準空氣常數 1.21 kW/(m³/s·K) 計算，空氣顯熱溫差 ΔT 約為多少 K？
level: 2
answer: 7.14 ± 0.1 K
> **正解**：先將小時風量換算為體積流率 V = 50,000 / 3,600 ≈ 13.889 m³/s。依空氣顯熱公式 Q_s = 1.21 × V × ΔT，得 ΔT = 120 / (1.21 × 13.889) ≈ 7.14 K。
> 無塵室因循環風量由潔淨度決定、遠大於熱負荷需求，常呈現大風量、低溫差（1.5–7 K）的特性。
> 出處：ASHRAE Handbook—Fundamentals；RCU 顯熱平衡計算通則。

## [原理] 某 RCU 循環風量為 36,000 CMH，系統總全壓（含箱內濾網盤管與箱外風管 HEPA 終阻）為 650 Pa。若風機全壓效率 68%、馬達與傳動效率 92%，則風機輸入電功率約為多少 kW？
level: 2
answer: 10.39 ± 0.2 kW
> **正解**：將風量換算為 V = 36,000 / 3,600 = 10 m³/s。依風機輸入電功率公式 P = (V × P_t)/(1,000 × η_fan × η_motor)，代入得 P = (10 × 650)/(1,000 × 0.68 × 0.92) = (6,500)/625.6 ≈ 10.39 kW。
> 此功率亦會轉化為氣流熱負荷，須計入 RCU 盤管總顯熱冷量。
> 出處：ANSI/AMCA Standard 210；RCU 靜壓與功耗計算。

## [設計] 某垂直單向流（層流）潔淨室面積為 400 m²，設計斷面風速為 0.45 m/s，所需的循環總風量為多少 CMH？
level: 1
answer: 648000 ± 1000 CMH
> **正解**：單向流潔淨室循環風量公式為 Q = A_floor × v × 3,600。代入 A_floor = 400 m²、v = 0.45 m/s，得 Q = 400 × 0.45 × 3,600 = 648,000 CMH。
> ISO 5（Class 100）以上單向流常見設計斷面風速為 0.35–0.45 m/s。
> 出處：ISO 14644-4；IEST-RP-CC012。

## [設計] 某非單向流（混流）潔淨室長 20 m、寬 15 m、淨高 3 m，設計換氣次數為 40 ACH，所需循環風量為多少 CMH？
level: 1
answer: 36000 ± 100 CMH
> **正解**：非單向流潔淨室循環風量公式為 Q = V_room × ACH。空間體積 V_room = 20 × 15 × 3 = 900 m³，故所需循環風量 Q = 900 × 40 = 36,000 CMH。
> 非單向流架構常見於 ISO 6–8（Class 1,000–100,000）無塵室。
> 出處：ISO 14644-4；RCU 設計通則。

## [設計] 設計 RCU 顯熱盤管（Dry Coil）時，冰水進水溫度的設定原則為何？
level: 2
- [ ] 越低越好（如 5–7 °C），以大幅縮減盤管排數
- [x] 高於潔淨室設計露點溫度（常見高 2–3 K 以上），避免盤管表面結露
- [ ] 必須低於室外設計濕球溫度
- [ ] 必須與冷卻水塔進水溫度相同（32 °C）
> **正解 B**：RCU 採用乾盤管設計時，冰水進水溫度應高於潔淨室設計露點至少 2–3 K（例如室內 22 °C / 45% RH 露點約 9.6 °C，進水常採 13–15 °C），防止盤管結露滋生黴菌、打亂 MAU 濕度控制，並避免浸濕中效與 HEPA 濾網。
> A 會造成結露與重複除濕再熱；C 與無塵室露點無直接對應；D 水溫過高無法移除室內顯熱。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」。

## [設計] 下圖為無塵室兩種常見循環空調配置示意圖（左：混流 RCU 直送末端 HEPA；右：天井滿布 FFU 搭配夾道 DCC 乾盤管）。當潔淨度要求提升至 ISO 5（Class 100）以上大面積垂直層流區時，實務上為何多改採右圖架構？
level: 3
```svg
<svg viewBox="0 0 560 260" role="img" aria-label="混流 RCU 直送 HEPA 與 FFU 搭配 DCC 夾道配置比較圖">
  <rect x="0" y="0" width="560" height="260" fill="var(--bg)"/>
  <rect x="20" y="20" width="245" height="220" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">左：混流 RCU 直送 HEPA</text>
  <rect x="35" y="75" width="75" height="105" rx="4" fill="var(--brand)" fill-opacity="0.16" stroke="var(--brand)"/>
  <text x="72" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">RCU 箱體</text>
  <path d="M110 95 H175" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <rect x="150" y="95" width="95" height="125" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
  <rect x="175" y="102" width="48" height="16" fill="var(--ok)" fill-opacity="0.25" stroke="var(--ok)"/>
  <text x="199" y="114" text-anchor="middle" font-size="12" fill="var(--ok)">HEPA</text>
  <text x="197" y="165" text-anchor="middle" font-size="12" fill="var(--mute)">ISO 6–8</text>
  <text x="142" y="232" text-anchor="middle" font-size="12" fill="var(--mute)">高靜壓風管 600–1,000 Pa</text>
  <rect x="295" y="20" width="245" height="220" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">右：滿布 FFU + 夾道 DCC</text>
  <rect x="310" y="110" width="42" height="90" rx="3" fill="var(--cold)" fill-opacity="0.18" stroke="var(--cold)"/>
  <text x="331" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)" transform="rotate(-90 331 158)">DCC 乾盤管</text>
  <rect x="372" y="65" width="150" height="32" fill="var(--cold)" fill-opacity="0.08" stroke="var(--brand)" stroke-dasharray="4 2"/>
  <text x="447" y="85" text-anchor="middle" font-size="12" fill="var(--brand)">天井回風靜壓箱</text>
  <rect x="378" y="97" width="138" height="18" fill="var(--ok)" fill-opacity="0.28" stroke="var(--ok)"/>
  <text x="447" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">FFU + ULPA/HEPA</text>
  <path d="M405 122 V175 M447 122 V175 M489 122 V175" stroke="var(--cold)" stroke-width="1.8"/>
  <line x1="372" y1="185" x2="522" y2="185" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="447" y="206" text-anchor="middle" font-size="12" fill="var(--mute)">高架地板回風夾道</text>
  <text x="417" y="232" text-anchor="middle" font-size="12" fill="var(--mute)">ISO 5 層流 · 省風管靜壓</text>
</svg>
```
- [ ] 因為 FFU 不需要過濾微粒，可省略末端高效濾網
- [x] 因為 ISO 5 層流風量極大，改採 FFU 搭配夾道 DCC 可大幅縮減大型送風管空間與高靜壓傳輸損耗
- [ ] 因為 DCC 乾盤管可直接取代 MAU 處理室外新風潛熱
- [ ] 因為滿布 FFU 可以完全免除高架地板與回風夾道
> **正解 B**：ISO 5 以上單向流風量極為龐大，若全靠 RCU 經長距離送風管配送至末端 HEPA，夾層風管斷面與風機靜壓（600–1,000 Pa）會過大；改採天井滿布 FFU 搭配回風夾道 DCC 乾盤管，可大幅縮減風管空間與靜壓損耗。
> A 錯在 FFU 仍配置 HEPA/ULPA 濾網；C 錯在 DCC 僅移除顯熱，潛熱仍由 MAU 負責；D 錯在垂直層流仍需高架地板與回風夾道形成循環氣流。
> 出處：ISO 14644-4；IEST-RP-CC012。

# 題組：某無塵室 RCU 設備送審審查
某 ISO 7（Class 10,000）無塵室採用混流式 RCU 直送末端 HEPA，廠商提送 RCU 選型計算書與構造圖說供業主方審查。

## [送審] 審查該案 RCU 選型報告與風機性能曲線時，若廠商僅以「濾網乾淨初阻」計算風機靜壓，或曲線上僅標示「濾網終阻」單一運轉點，業主方應如何審查？
level: 2
- [ ] 只要新機試車時在乾淨初阻下風量達標即可核可
- [x] 退回要求以初/中效濾網及末端 HEPA 的設計終阻核算靜壓與馬達功率，並於性能曲線同時標出「乾淨初阻」與「濾網終阻」兩點
- [ ] 只要馬達銘牌功率不超過電氣預算即可，不需看風機曲線
- [ ] 要求廠商直接將風機設計轉速調降 20% 以節省電力
> **正解 B**：僅算初阻會導致濾網積塵後風量不足、潔淨度失格；而曲線若只標終阻單點，則容易忽略新濾網剛裝上時阻力低、風量大（尤其前傾葉輪）造成馬達過載跳機的風險，故兩點皆須標示並確認安全不超載。
> A、C、D 皆會造成運轉後期風量不足或初期過電流風險。
> 出處：業主方機電送審審查實務；ASHRAE Handbook。

## [送審] 審查該案 RCU 箱體構造與配置圖面時，下列何者為業主方應核對的重點？
level: 2
- [ ] 確認現場電工施工證照與個人保險資料
- [x] 核對箱體斷熱橋（Thermal Break）與漏風等級（如 EN 1886）、盤管/濾網側向抽換淨空及負壓段 U 型水封高度
- [ ] 僅核對風機馬達廠牌名稱，不需檢討箱體漏風率與抽換淨空
- [ ] 核對無塵室內一般照明燈具的色溫規格
> **正解 B**：技術夾層夏季高溫高濕，斷熱橋（TB）不足會導致箱體外殼結露滴水；負壓段漏風會吸入夾層髒空氣；側向抽換淨空不足則日後無法更換盤管與濾網。
> A、C、D 皆非 RCU 設備箱體送審審查之工程重點。
> 出處：EN 1886；業主方無塵室送審審查實務。

## [送審] 審查該案 RCU 送審文件與水側、電氣界面時，下列哪些屬於業主方應要求補正的缺失？（複選）
level: 3
- [x] 選型冷量僅列出「室內顯熱負荷」，未說明是否已計入風機軸功率換算之發熱量
- [x] 盤管迎面風速高達 3.4 m/s，超出一般乾盤管（≤ 2.5 m/s）設計建議上限
- [x] 未標示冰水管進出方向（左接/右接）與獨立支撐，亦未見盤管凝結水盤排水口 U 型水封高度尺寸
- [ ] 文件中已檢附 EC/VFD 諧波抑制（THDi）與啟動電流資料，並於審查意見註明「電氣部分請相關專業另行審查」
> **正解 A、B、C**：盤管冷量須含風機發熱（15–35%）；面風速應控於 ≤ 2.5 m/s 防高阻與帶水；接管方向與 U 型水封高度為圖面必審項目。
> D 為正確的跨專業審查分工做法，不屬缺失。
> 出處：ASHRAE Handbook；EN 1886；業主方送審審查實務。

# /題組

## [施工] 施工階段中，RCU 風機內置彈簧避震器的「運輸固定螺栓」應於何時拆除？
level: 1
- [ ] 設備尚未吊裝前就在地面先行拆除
- [x] 設備就位且水平調整完成後、試車運轉之前務必拆除
- [ ] 永遠不需拆除，可兼作結構耐震固定螺栓
- [ ] 等設備商保固期滿一年保養時再拆除
> **正解 B**：運輸固定螺栓係為防止搬運吊裝時彈簧受損而鎖固，就位調平後若未拆除，避震器將完全失效，風機振動會直接傳導至建築結構與無塵室天花板。
> A 吊裝時易損壞避震器；C 與 D 會造成嚴重的低頻噪音與微振干擾。
> 出處：原廠安裝維護手冊（IOM）通則；無塵室施工管理實務。

## [施工] 下圖為某 RCU 負壓段凝結水盤排水管的 U 型水封施工示意圖（假設風機運轉時水盤處最大負壓為 500 Pa ≈ 51 mmAq）。若現場施工人員「省略水封直接接往排水溝」或「水封總高遠小於最大負壓水柱」，將會發生什麼問題？
level: 2
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="RCU 負壓段凝結水盤 U 型水封施工示意圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <rect x="40" y="30" width="220" height="160" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="150" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">RCU 盤管負壓段 (-500 Pa)</text>
  <rect x="65" y="75" width="75" height="90" fill="var(--cold)" fill-opacity="0.2" stroke="var(--cold)"/>
  <text x="102" y="125" text-anchor="middle" font-size="12" fill="var(--cold)">盤管段</text>
  <rect x="55" y="168" width="120" height="14" fill="var(--dp)" fill-opacity="0.3" stroke="var(--dp)"/>
  <text x="115" y="162" text-anchor="middle" font-size="12" fill="var(--dp)">凝結水盤</text>
  <path d="M175 178 H300 V218 A16 16 0 0 0 332 218 V186 H440 V228" fill="none" stroke="var(--cold)" stroke-width="4"/>
  <line x1="358" y1="186" x2="358" y2="232" stroke="var(--brand)" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="380" y="212" font-size="12" font-weight="700" fill="var(--brand)">水封高 H ≥ 100 mm</text>
  <path d="M415 170 H355" fill="none" stroke="var(--hot)" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="450" y="174" font-size="12" fill="var(--hot)">無水封時髒空氣倒吸</text>
  <text x="440" y="242" text-anchor="middle" font-size="12" fill="var(--mute)">排往地溝</text>
</svg>
```
- [ ] 會讓負壓段箱體壓力瞬間變成高正壓並吹破風管
- [x] 技術夾層未過濾的髒空氣會被負壓倒吸進入箱內污染潔淨室，同時冷凝水因吸力無法排出而滿溢
- [ ] 會使冰水盤管內的水流自動逆向流回冰水主機
- [ ] 僅在排水管外表產生輕微水滴，不影響箱內氣流品質
> **正解 B**：負壓段排水若無足夠高度的 U 型水封（水封高度須大於最大負壓水柱加安全餘裕，例如 500 Pa 約 51 mmAq，實務常設 100 mm 以上），箱外夾層髒空氣會被吸入箱內污染 HEPA，且凝結水無法克服負壓排出導致水盤溢水。
> A、C、D 皆不符合流體力學與潔淨室污染風險實務。
> 出處：SMACNA HVAC Duct Construction Standards；RCU 施工安裝實務。

## [施工] 關於 RCU 箱體拼裝、冰水盤管配管與正式濾網安裝的施工規範，下列哪些正確？（複選）
level: 2
- [x] 分體箱體現場對接處的 EPDM 氣密墊片須連續無斷點，穿箱控制線管須以氣密填料封堵
- [x] 冰水盤管應設獨立支撐且採「下進上出」逆流接法以利高點排氣，總管沖洗時須走旁通不進盤管
- [ ] 為節省工時，可在風管尚未清潔試吹前先裝入正式中效濾網協助過濾施工粉塵
- [x] 送回風管與 RCU 箱體之間應以防火耐腐蝕帆布軟接頭連接，且不可繃太緊以免傳遞振動或撕裂
> **正解 A、B、D**：EPDM 墊片連續與穿孔封堵可維持箱體氣密；下進上出利於逆流換熱與排氣，旁通沖洗防焊渣堵管；帆布軟接可隔絕振動傳導。
> C 錯誤，試吹前應裝臨時濾網，待風管清潔與試吹合格後才換裝正式中效濾網，否則施工粉塵會瞬間塞滿正式濾材。
> 出處：SMACNA HVAC Duct Construction Standards；原廠安裝手冊（IOM）通則。

## [試車] RCU 單機試車（L3）首次送電點動風機時，最優先確認的項目為何？
level: 2
- [ ] 冰水盤管是否已經達到設計最大水側溫差
- [x] 確認檢修門已鎖緊、運輸螺栓已拆，點動確認葉輪旋轉方向正確且無摩擦異音
- [ ] 立即將風機升速至 100% 並進行 72 小時連續滿載測試
- [ ] 先拆除所有中效濾網再送電以測試最大風量
> **正解 B**：Pre-start 確認鎖緊門扣與拆除螺栓後，首次送電點動必須優先確認葉輪轉向正確（三相風機反轉會導致風量劇減且電流異常）與無機械摩擦異音，方可逐步升速。
> A 應於水側平衡階段檢核；C 未確認轉向即全速長測極具風險；D 無濾網運轉會污染盤管與下游。
> 出處：NEBB Procedural Standards for TAB；ASHRAE Guideline 0。

## [試車] 系統功能測試（L4）中，針對採用多顆 EC 風機並聯（Fan Array）的 RCU，應進行哪項關鍵冗餘測試？
level: 2
- [ ] 同時切斷整座無塵室所有電源以測試潔淨度衰減率
- [x] 運轉中手動模擬單顆 EC 風機故障停機，驗證其餘風機自動升速補償以維持總風量與壓差
- [ ] 將冰水控制閥強制全關，測試風機馬達的耐高溫燒毀極限
- [ ] 把檢修門打開運轉，測試負壓段箱體的吸風聲音大小
> **正解 B**：多顆 EC 風機陣列的核心優勢為單顆風機層級的 N+1 冗餘，L4 試車必須實測手動停一顆風機時，其餘風機是否自動升速補足總風量並維持警報上傳。
> A 屬停電恢復測試而非風機陣列冗餘測試；C 與 D 屬於危險或不當操作。
> 出處：ASHRAE Guideline 0；RCU 系統功能測試程序。

## [試車] 為什麼 RCU 首次換裝乾淨正式濾網啟動時一定要記錄「濾網初始壓差」，且 TAB 總風量平衡通常採用何種方式與容許誤差？
level: 3
- [ ] 記錄初始壓差僅供會計核對濾網數量；總風量可接受設計值 −30% 至 +5%
- [x] 初始壓差作為日後換網的 Day-1 基準（達 2 倍或終阻時更換）；TAB 常以皮托管或風速矩陣量測，設計總風量容許誤差常見 0% 至 +10%（或規範 ±5%）
- [ ] 初始壓差是用來計算冰水流量；總風量只需以馬達電流估算即可
- [ ] 乾淨濾網不需記錄壓差，等到濾網壓破後再記錄即可
> **正解 B**：換裝乾淨正式濾網並鎖緊門扣後的初始壓差是維運排程換網的重要基準；TAB 總風量須以校正過的皮托管或風速矩陣實測，常見驗收誤差為設計值 0% 至 +10%（或依案場規範 ±5%）。
> A、C、D 皆不符 TAB 與無塵室試車標準。
> 出處：ISO 14644-3；NEBB Procedural Standards for TAB。

## [維運] 日常維運中，若發現 RCU 循環風量與濾網壓差均偏低，且 EC/VFD 轉速已達上限，最可能的原因為何？
level: 2
- [ ] 冰水供水溫度設定過低導致盤管結露
- [x] 風機反轉、傳動皮帶打滑斷裂（AC 機），或下游防火 / 調節風門意外關閉
- [ ] 初效濾網剛換新使空氣阻力變小
- [ ] 無塵室內人員減少導致顯熱負荷降低
> **正解 B**：若濾網本身堵塞，濾網前後壓差會「上升」；當濾網壓差反而偏低且風機轉速已達上限、循環風量明顯下降時，代表風機本身無力送風（反轉、皮帶斷裂打滑）或下游風門誤關造成系統無風量通過。
> A 與 D 不會造成風量與濾網壓差驟降；C 初效換新時壓差低但風量會上升而非偏低。
> 出處：ASHRAE/ACCA Standard 180；RCU 故障排查實務。

## [維運] 下圖為某無塵室 RCU 於非生產時段執行降載（Setback）運轉的風機功耗比較示意圖。當經業主與製程確認後將循環風量調降為原本的 80% 時，依風機相似定律（P ∝ N³）估算，風機耗電與發熱約降至原本（100% 風量）的多少 %？
level: 3
```svg
<svg viewBox="0 0 560 220" role="img" aria-label="RCU 非生產時段降載 Setback 風機耗電比較長條圖">
  <rect x="0" y="0" width="560" height="220" fill="var(--bg)"/>
  <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">非生產時段降載（Setback）風機耗電比較（P ∝ N³）</text>
  <line x1="150" y1="55" x2="150" y2="175" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="150" y1="175" x2="500" y2="175" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="140" y="92" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">100% 正常風量</text>
  <rect x="152" y="70" width="320" height="34" rx="3" fill="var(--brand)"/>
  <text x="480" y="92" font-size="13" font-weight="700" fill="var(--brand)">100%</text>
  <text x="140" y="146" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">80% Setback 風量</text>
  <rect x="152" y="124" width="164" height="34" rx="3" fill="var(--ok)"/>
  <text x="326" y="146" font-size="13" font-weight="700" fill="var(--ok)">? %</text>
  <text x="325" y="200" text-anchor="middle" font-size="12" fill="var(--mute)">風機相對耗電功率（% 原功耗）</text>
</svg>
```
answer: 51.2 ± 0.5 %
> **正解**：依風機相似定律，在固定管路阻抗特性下，風機軸功率與轉速（或風量）的三次方成正比（P ∝ N³）。當風量調降為原本的 80%（0.8 倍）時，相對功耗為 0.8³ × 100% = 0.512 × 100% = 51.2%。
> 非生產時段適度降載不僅大幅節省風機電費，也同步減少風機發熱對盤管的額外冷卻負荷。
> 出處：風機相似定律；RCU 節能維運實務。

## [維運] 維運巡檢時發現某台 RCU「盤管後段或箱體外殼結露滴水」，現場應最優先檢查哪一組項目？
level: 3
- [ ] 檢查風機葉輪旋轉方向與中效濾網顏色
- [x] 比對冰水進水溫度與室內露點、檢視排水盤與 U 型水封是否堵死或乾涸，並檢查箱體保溫與斷熱條是否破損
- [ ] 立即將 EC 風扇轉速調升至 120% 把水吹散
- [ ] 將初效濾網全部拆除以降低箱內負壓
> **正解 B**：盤管後段或箱外結露滴水的主要原因為：冰水進水低於室內露點、箱體保溫破損或斷熱橋失效，以及排水水封堵死造成水盤溢水，因此應優先從露點比對、水封疏通與保溫斷熱檢查著手。
> A、C、D 皆無法解決結露或排水溢流問題，且 C 可能將水滴吹入下游 HEPA。
> 出處：ASHRAE/ACCA Standard 180；RCU 故障排查表。

## [設計] 計算題：RCU 系統全壓 950 Pa（全部以濾網終阻計），EC 風機與馬達總效率 0.60、馬達在氣流中。空氣經過風機的溫升約為多少 K？
level: 2
answer: 1.31 ± 0.05 K
> **正解約 1.3 K**：ΔT = ΔP ÷ (η × 1,210) = 950 ÷ (0.60 × 1,210) = 950 ÷ 726 ≈ 1.31 K。1,210 是空氣 ρ × cp（J/m³·K）。
> 由 P = Q × ΔP ÷ η 代入 Q_s = 1.21 × Q × ΔT，風量 Q 相消，所以溫升只和全壓、效率有關。
> 出處：本站 RCU 章設計頁算例。

## [設計] 計算題：ISO 7 製程室循環風量 20 m³/s、室內顯熱 90 kW，RCU 全壓 950 Pa、風機總效率 0.60（馬達在氣流中）。盤管冷量約多少 kW？
level: 3
answer: 121.7 ± 1 kW
> **正解約 121.7 kW**：風機輸入功率 = 20 × 950 ÷ 0.60 = 31.7 kW，全部變成空氣顯熱；盤管冷量 = 90 + 31.7 = 121.7 kW，風機熱約佔 26%。
> 抽風式（風機在盤管後）時，盤管出風要比送風 18.3 °C 再低 1.3 K，約 17.0 °C。
> 出處：本站 RCU 章設計頁算例；ASHRAE Handbook—HVAC Systems and Equipment。
