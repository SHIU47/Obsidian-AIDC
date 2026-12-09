---
title: 定壓補水 · 膨脹 · 脫氣
---

## [原理] 在密閉水系統中，「零壓點（Zero Pressure Point, ZPP）」的定義與工程意義為何？
level: 1
- [ ] 系統中絕對壓力等於 0 kPa 的真空位置
- [x] 膨脹水箱或定壓機組連接管路的位置，無論泵浦啟停該點壓力近似固定不變
- [ ] 系統最高點自動排氣閥的安裝位置
- [ ] 循環泵浦吐出口止回閥的所在位置
> **正解 B**：膨脹水箱接點是密閉水系統的壓力基準點（ZPP），無論循環泵浦啟停或調速，該點壓力近似固定。將 ZPP 接在泵浦吸入口可讓泵浦揚程向上疊加，確保全系統正壓。
> A 錯在絕對壓力 0 kPa 為完全真空，密閉水系統應維持正壓；C、D 並非系統壓力固定基準點。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；密閉水系統定壓原理。

## [原理] 下圖為某密閉冰水系統在不同定壓接點下的迴路表壓分佈示意圖。若施工時誤將膨脹水箱接在循環泵浦「吐出口」，啟動泵浦後系統壓力分佈會對應圖中哪一條曲線？又會引發什麼風險？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="膨脹水箱接於泵浦吸入口與吐出口之迴路壓力分佈圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <line x1="70" y1="250" x2="520" y2="250" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="35" x2="70" y2="250" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="195" x2="520" y2="195" stroke="var(--hot)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="516" y="189" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">0 kPa(g) 負壓警戒線</text>
  <text x="62" y="254" text-anchor="end" font-size="12" fill="var(--mute)">負壓</text>
  <text x="62" y="199" text-anchor="end" font-size="12" fill="var(--hot)">0</text>
  <text x="62" y="120" text-anchor="end" font-size="12" fill="var(--mute)">正壓</text>
  <text x="95" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">泵吸入口</text>
  <text x="195" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">泵吐出口</text>
  <text x="305" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">盤管/主機</text>
  <text x="415" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">系統最高點</text>
  <text x="505" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">回水幹管</text>
  <text x="295" y="295" text-anchor="middle" font-size="13" fill="var(--ink)">系統迴路位置</text>
  <text x="22" y="142" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 142)">系統表壓 kPa(g)</text>
  <path d="M95 140 L195 55 L305 95 L415 155 L505 140" fill="none" stroke="var(--ok)" stroke-width="2.6"/>
  <path d="M95 225 L195 140 L305 180 L415 240 L505 225" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <rect x="330" y="38" width="182" height="48" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="342" y1="54" x2="370" y2="54" stroke="var(--ok)" stroke-width="2.6"/>
  <text x="377" y="58" font-size="12" fill="var(--ink)">曲線 A（全正壓）</text>
  <line x1="342" y1="73" x2="370" y2="73" stroke="var(--hot)" stroke-width="2.6"/>
  <text x="377" y="77" font-size="12" fill="var(--ink)">曲線 B（出現負壓）</text>
</svg>
```
- [ ] 對應曲線 A，全系統壓力均勻上升且泵浦揚程加倍
- [x] 對應曲線 B，吐出口成為零壓點後，泵浦壓差向下扣除，造成泵吸入口與系統高點跌破 0 kPa(g) 而發生氣蝕與負壓吸氣
- [ ] 對應曲線 A，僅系統最高點壓力略微下降但不影響泵浦運轉
- [ ] 對應曲線 B，膨脹水箱氣囊會自動膨脹兩倍使水流瞬間歸零
> **正解 B**：泵浦僅製造壓差而非絕對壓力。當膨脹水箱接在吐出口時，吐出口壓力被鎖定為定壓基準，泵浦產生的壓差 $\Delta P_{\text{pump}}$ 會向下扣除，如圖中曲線 B 所示，泵吸入口與系統高點壓力會跌破 $0\text{ kPa(g)}$，導致泵浦吸入口氣蝕及高點盤管或自動排氣閥反向吸氣。
> A、C 錯在曲線 A 才是接於泵吸入口的正確分佈；D 錯在流體不會因此瞬間歸零且氣囊不會無故膨脹兩倍。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；零壓點（ZPP）壓力分佈原理。

## [原理] 依亨利定律（Henry's Law），氣體在水中的溶解度與水溫、壓力的關係為何？微氣泡脫氣器因此應裝設於何處？
level: 1
- [ ] 溫度越高、壓力越低，溶解度越高；應裝在冰機出口
- [x] 溫度越低、壓力越高，溶解度越高；微氣泡脫氣器應裝在「溫度最高、壓力最低」的位置（如熱源出口或冰機進水前）
- [ ] 只與管內流速有關，與水溫及壓力無關
- [ ] 溫度與壓力同時越高時，溶解度越高；應裝在泵浦吐出口
> **正解 B**：依亨利定律，氣體溶解度與氣體分壓成正比、隨水溫升高而降低。在系統「溫度最高、壓力最低」處（例如冰水回水進主機前或熱源出口），水中溶解氣體最容易析出成為微氣泡，最利於微氣泡脫氣器捕捉排除。
> A、D 敘述的溫壓溶解度方向錯誤；C 錯在氣體溶解度受溫壓主導。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；亨利定律與脫氣原理。

## [原理] 密閉式乙二醇／丙二醇水溶液（如 PG25）系統在計算膨脹水箱容積時，為何不能直接套用純水的膨脹係數？
level: 2
- [ ] 因為二元醇水溶液比純水更黏稠，但熱膨脹率比純水小 50%
- [x] 因為二元醇水溶液的體膨脹係數顯著大於純水，若以純水估算會使水箱容積偏小而造成安全閥頻繁起跳
- [ ] 因為二元醇不會隨溫度升高而熱膨脹，完全不需裝設膨脹水箱
- [ ] 因為乙二醇系統只能採用開式高位膨脹水箱，不可使用囊式水箱
> **正解 B**：PG25 或 EG35 等二元醇水溶液的體膨脹率顯著高於純水（不可用純水物性代替）。若誤用純水密度變化估算，將低估體膨脹量 $V_e$，導致膨脹水箱有效容積不足，停機升溫時安全閥頻繁起跳排水並流失防凍液。
> A 錯在方向相反；C 錯在二元醇熱膨脹更大；D 錯在密閉液冷或乙二醇系統應採密閉囊式水箱或定壓機組以防氧化變質。
> 出處：ASHRAE Handbook—Fundamentals（二元醇水溶液章節）；工程基準。

## [設計] 某密閉純水系統總水容積為 50 m³（50,000 L），水溫由設計運轉 7 °C（ρ = 999.9 kg/m³）升至停機環境溫 35 °C（ρ = 994.03 kg/m³），該系統水體熱膨脹量 $V_e$ 約為多少 L？
level: 2
answer: 295.3 ± 3 L
> **正解 295.3 L**：依水體熱膨脹公式 $V_e = V_s \times (\rho_{\min} / \rho_{\max} - 1)$，代入數值：
> $V_e = 50{,}000 \times (999.9 / 994.03 - 1) = 50{,}000 \times 0.005905 \approx 295.3\text{ L}$。
> 注意計算時不可漏算蓄冷槽與主機水室容積，且最高溫應抓到停機機房室溫（如 35–40 °C）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；密閉系統膨脹量計算。

## [設計] 承閉式膨脹水箱選型公式，若系統熱膨脹量 $V_e = 300\text{ L}$，囊式膨脹水箱預充壓力 $P_0 = 200\text{ kPa(g)}$，系統最高允許工作壓力 $P_{\max} = 500\text{ kPa(g)}$（大氣壓 $P_{\text{atm}} = 101.3\text{ kPa}$），則膨脹水箱最小總容積 $V_t$ 約為多少 L？
level: 2
answer: 601 ± 5 L
> **正解 601.3 L**：先計算接收係數（Acceptance Factor）：
> $D_f = 1 - (P_0 + P_{\text{atm}}) / (P_{\max} + P_{\text{atm}}) = 1 - (200 + 101.3) / (500 + 101.3) = 1 - 301.3 / 601.3 \approx 0.49892$。
> 再求最小總容積 $V_t = V_e / D_f = 300 / 0.49892 \approx 601.3\text{ L}$（實務選型應加計裕度選用 750 L 標準規格）。注意公式必須使用絕對壓力（加 $101.3\text{ kPa}$），不可直接用表壓相除。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；波義耳定律接收係數公式。

## [設計] 某地下室機房裝設囊式膨脹水箱並接於冰水泵吸入口，水箱距離頂樓最高點盤管垂直高差為 28 m（水密度 998 kg/m³，重力加速度 $g = 9.80665\text{ m/s}^2$）。為確保系統最高點維持至少 35 kPa(g) 正壓防止吸氣，水箱預充壓力 $P_0$ 至少應設為多少 kPa(g)？
level: 2
answer: 309 ± 3 kPa
> **正解 309.0 kPa(g)**：先計算靜水壓 $P_{\text{st}} = \rho \cdot g \cdot H_{\text{st}} / 1{,}000 = 998 \times 9.80665 \times 28 / 1{,}000 \approx 274.0\text{ kPa}$。
> 再加上最高點正壓裕度 35 kPa：$P_0 \ge 274.0 + 35 = 309.0\text{ kPa(g)}$。
> 實務設計通常取 $P_0 = P_{\text{st}} + 30\text{–}50\text{ kPa}$。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；定壓預充壓力計算。

## [設計] 關於密閉水系統定壓方式、板式熱交換器隔離與脫氣裝置之設計原則，下列哪些敘述是正確的？（複選）
level: 3
- [x] 若一次側與二次側以板式熱交換器（PHE）隔離，兩側屬於各自獨立的水系統，必須分別設置獨立的定壓裝置與安全閥
- [x] 微氣泡脫氣器主要排除游離微氣泡；若需快速排除水中溶解性氧氣與氮氣（O₂/N₂），應配置旁通式真空脫氣機
- [x] 系統最高工作壓力 $P_{\max}$ 應受限於最低耐壓元件，且一般設定 $P_{\max} \le 0.9 \times P_{\text{sv}}$（安全閥起跳壓力）
- [ ] 高點自動排氣閥只要閥體品質良好，即可安心裝設在可能出現負壓的泵浦吸入口上游，不會吸入空氣
- [ ] 現代資料中心二次側液冷系統（TCS）最推薦採用屋頂開式高位膨脹水箱以節省機房空間
> **正解 A、B、C**：板熱隔離之兩側水路互不相通，各自需要獨立定壓與安全閥（A）；微氣泡脫氣器僅除游離微泡，溶解性氣體須靠真空脫氣機減壓析出排除（B）；$P_{\max} \le 0.9 P_{\text{sv}}$ 可避免熱膨脹達上限即造成安全閥滲漏（C）。
> D 錯在自動排氣閥裝於負壓區會反向吸氣導致嚴重溶氧腐蝕與氣堵；E 錯在開式水箱易溶氧腐蝕且受屋頂高程限制，現代資料中心與液冷系統極少採用。
> 出處：ASHRAE Handbook—Systems & Equipment；ASHRAE TC 9.9 液冷指引。

# 題組：某資料中心冰水定壓補水系統送審審查（以下 3 題共用此情境）
某資料中心新建案冷源系統採密閉式純水冰水迴路，承商提送定壓補水與膨脹水箱設計計算書及 P&ID 送審。文件中列計管路、主機與末端盤管總水容積為 80 m³，但業主方核對流程圖發現系統尚有一座 20 m³ 冰水蓄冷槽未納入水容積明細，且圖面自來水補水管僅繪製球閥與 Y 型過濾器即接至定壓機組。

## [送審] 業主審查自來水自動補水管路 P&ID 時，發現缺少減壓防逆流裝置（RPZ 或空氣間隙），最正確的審查意見為何？
level: 1
- [ ] 同意免設，因為空調冰水系統為密閉正壓迴路，不會發生倒流污染
- [x] 退回補正，請依自來水用戶設備規定補充 RPZ 防逆流器或空氣間隙，並增設補水計量水錶，防止空調藥劑污染飲用水源
- [ ] 要求在自來水補水管上多加裝兩顆手動球閥即可取代防逆流裝置
- [ ] 要求改由冷卻水塔集水盤溢流管直接拉管補入冰水系統
> **正解 B**：密閉空調水含有緩蝕劑或乙二醇等化學藥劑，若自來水停水產生負壓且單純止回閥失效，空調水將倒灌污染自來水管網。因此送審必須要求設置 RPZ 防逆流器（或空氣間隙）及補水水錶。
> A、C 均無法符合給水防逆流法規；D 錯在冷卻水塔屬開式生水含大量細菌雜質，嚴禁補入密閉冰水系統。
> 出處：業主方送審審查實務；自來水用戶用水平衡與防逆流規範。

## [送審] 審查承商所附囊式膨脹水箱設備型錄時，業主審查工程師應特別核對哪兩個核心容積數值？
level: 2
- [ ] 水箱外殼外徑尺寸與支腳總高度
- [x] 水箱「總容積（Total Volume）」與在案場設計 $P_0 / P_{\max}$ 條件下的「有效接收容積（Acceptance Volume）」
- [ ] 水箱空重與油漆塗層乾膜厚度
- [ ] 水箱法蘭厚度與固定錨栓孔徑
> **正解 B**：氣囊拉伸存在物理極限（例如部分水箱最大接收比僅 50%–70%），且實際可接收水量取決於案場預充壓力 $P_0$ 與最高工作壓力 $P_{\max}$；僅核對水箱總容積極易誤選導致有效空間不足。
> A、C、D 屬於外觀或安裝尺寸，非水力膨脹容量審查之核心數值。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；膨脹水箱送審核對實務。

## [送審] 承上情境，業主要求承商將遺漏之 20 m³ 蓄冷槽併入總水容積，並依工程基準加計 10% 總水容積彙整裕度。若純水由 7 °C（ρ = 999.9 kg/m³）升至停機 35 °C（ρ = 994.03 kg/m³），補正後之正確設計熱膨脹量 $V_e$ 約為多少 L？
level: 3
answer: 650 ± 6 L
> **正解 649.6 L**：先彙整並計入 10% 裕度之設計總水容積：
> $V_s = (80 + 20) \times (1 + 0.10) = 110\text{ m}^3 = 110{,}000\text{ L}$。
> 再代入膨脹量公式：$V_e = 110{,}000 \times (999.9 / 994.03 - 1) = 110{,}000 \times 0.005905 \approx 649.6\text{ L}$。
> 漏算蓄冷槽與 10% 裕度時原送審僅算 472.4 L，實際容量短少近 27%，若未在送審退回補正將導致日後安全閥頻繁噴水。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；送審計算書審查實務。

# /題組

## [施工] 現場量測與調整囊式膨脹水箱氣囊預充壓力 $P_0$，下列何者為正確的施工停留點（Hold Point）時機與作法？
level: 1
- [ ] 系統注滿水並啟動循環泵浦運轉時，直接用胎壓錶量測氣嘴
- [x] 必須在系統未注水前（或關閉隔離閥並洩空水箱水側後），於水側完全空載狀態下以乾燥氮氣充氣並量測
- [ ] 待系統升溫至安全閥起跳時同步量測氣嘴壓力
- [ ] 不需量測氣嘴，直接讀取自來水補水減壓閥下游壓力錶即可
> **正解 B**：膨脹水箱一旦水側充水並與系統連通，氣囊受水壓壓縮後，充氣嘴量測到的讀值只是「系統水壓」，完全無法得知氣囊真實預充壓力或是否漏氣。必須在水側空載（未注水、隔離且洩水閥開啟）時以乾燥氮氣（N₂）充氣至設計 $P_0$ 並用肥皂水測漏。
> A、C、D 皆無法取得真實預充壓力 $P_0$。
> 出處：原廠膨脹水箱安裝操作維護手冊（IOM）；施工 Hold Point 查驗規範。

## [施工] 下圖為某機房定壓補水與膨脹水箱配管施工檢查示意圖，圖中標示 ①～④ 四處閥件配置，請問哪一處違反施工規範，可能導致水溫升高時系統急劇超壓爆管？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="膨脹水箱與補水系統配管閥件施工檢查示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="40" y1="220" x2="520" y2="220" stroke="var(--cold)" stroke-width="4"/>
  <text x="85" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">冰水回水總管</text>
  <circle cx="430" cy="220" r="22" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="430" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">泵浦</text>
  <line x1="250" y1="220" x2="250" y2="115" stroke="var(--cold)" stroke-width="3"/>
  <rect x="210" y="35" width="80" height="80" rx="14" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="250" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">膨脹水箱</text>
  <rect x="238" y="138" width="24" height="16" fill="var(--ok)" stroke="var(--ink)"/>
  <text x="200" y="150" text-anchor="end" font-size="12" fill="var(--ink)">常開鎖定隔離閥</text>
  <circle cx="275" cy="146" r="11" fill="var(--brand)"/>
  <text x="275" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <polygon points="240,178 260,178 250,192" fill="var(--hot)" stroke="var(--ink)"/>
  <line x1="238" y1="192" x2="262" y2="192" stroke="var(--hot)" stroke-width="2"/>
  <text x="200" y="189" text-anchor="end" font-size="12" fill="var(--hot)">膨脹管止回閥</text>
  <circle cx="275" cy="185" r="11" fill="var(--brand)"/>
  <text x="275" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <line x1="40" y1="100" x2="145" y2="100" stroke="var(--brand)" stroke-width="2.5"/>
  <line x1="145" y1="100" x2="145" y2="220" stroke="var(--brand)" stroke-width="2.5"/>
  <rect x="70" y="88" width="44" height="24" rx="4" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="92" y="104" text-anchor="middle" font-size="12" fill="var(--ink)">RPZ</text>
  <circle cx="92" cy="70" r="11" fill="var(--brand)"/>
  <text x="92" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <line x1="470" y1="220" x2="470" y2="95" stroke="var(--cold)" stroke-width="2.5"/>
  <rect x="458" y="120" width="24" height="16" fill="var(--ok)" stroke="var(--ink)"/>
  <rect x="456" y="75" width="28" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)"/>
  <text x="470" y="65" text-anchor="middle" font-size="12" fill="var(--ink)">自動排氣閥</text>
  <circle cx="502" cy="128" r="11" fill="var(--brand)"/>
  <text x="502" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
</svg>
```
- [ ] ① 自來水補水管上安裝的 RPZ 防逆流器
- [x] ② 膨脹水箱連接主幹管之「膨脹管」上加裝的止回閥（逆止閥）
- [ ] ③ 膨脹管上安裝的常開鎖定（Lock-open）全通徑隔離閥
- [ ] ④ 高點自動排氣閥下方安裝的手動隔離球閥
> **正解 B**：膨脹管必須維持雙向流通（水溫升高時膨脹水流入水箱、水溫降低時水箱內水回流補充系統）。若如圖中 ② 誤裝止回閥，會阻斷水體進入或回流，導致系統升溫時急劇超壓、安全閥噴水甚至元件爆裂。
> ①、③、④ 皆為正確且必要的施工配置。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；現場施工查驗實務。

## [施工] 關於定壓補水與膨脹水箱之現場施工安裝規範，下列哪些做法是正確的？（複選）
level: 3
- [x] 管路執行高壓水壓試驗（Hydro Test）時，若試驗壓力高於水箱耐壓，須關閉隔離閥保護膨脹水箱與安全閥
- [x] 快速充水旁通閥僅供初期充水使用，試車充水完成後必須關閉並鎖定，防止自來水高壓灌入系統
- [x] 冰水系統膨脹水箱施作防結露保溫時，不得遮蔽設備銘牌、壓力錶及氣囊充氣嘴
- [x] 機房或機櫃上方之高點自動排氣閥出口應加裝小口徑引流管引至排水溝，避免浮球微滲滴水損壞設備
- [ ] 膨脹水箱法蘭可直接承受主幹管重量，不需為膨脹連接管另設獨立管架支撐
> **正解 A、B、C、D**：高壓試壓未隔離會撐破氣囊或損壞安全閥（A）；旁通閥未關會使自來水高壓持續灌入低耐壓盤管（B）；保溫不得遮蔽銘牌、錶計與充氣嘴以便日後檢修測 $P_0$（C）；自動排氣閥引流管可防止滴水傷及電氣或 IT 設備（D）。
> E 錯在膨脹連接管必須設置獨立管架，不可讓水箱法蘭承受管重。
> 出處：原廠安裝操作維護手冊（IOM）；機電工程施工查驗實務。

## [試車] 試車調校時，減壓補水閥（或定壓機組）設定的冷態靜壓基準相對於水箱預充壓力 $P_0$，一般建議如何設定？
level: 2
- [ ] 比預充壓力 $P_0$ 低 50 kPa
- [x] 略高於預充壓力 $P_0$ 約 10–20 kPa，使冷態時膨脹水箱內保有少許水封
- [ ] 直接設定為自來水市政管網原水壓力
- [ ] 必須設定等於安全閥起跳壓力 $P_{\text{sv}}$
> **正解 B**：若補水靜壓基準低於 $P_0$，冷態時氣囊緊貼水箱內壁完全沒有水封，只要水溫略降或微漏壓力便瞬間歸零；設定略高於 $P_0$ 約 10–20 kPa 可讓水箱內保留少許水封作為緩衝。
> A 會造成無水封壓力驟降；C、D 會導致系統超壓或安全閥持續噴水。
> 出處：ASHRAE Guideline 0 / 1.1；原廠定壓設備試車手冊。

## [試車] 某案場於 L4 試車階段進行循環泵啟停與 ZPP 驗證，量測紀錄如下圖所示。針對圖中異常現象，下列哪一項現場原因判斷最為合理？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="L4 試車泵浦啟停時膨脹水箱接點與系統最高點壓力變化紀錄圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="75" y1="245" x2="515" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="35" x2="75" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="195" x2="515" y2="195" stroke="var(--hot)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="512" y="188" text-anchor="end" font-size="12" fill="var(--hot)">0 kPa(g) 警戒線</text>
  <text x="66" y="232" text-anchor="end" font-size="12" fill="var(--hot)">-20</text>
  <text x="66" y="199" text-anchor="end" font-size="12" fill="var(--hot)">0</text>
  <text x="66" y="145" text-anchor="end" font-size="12" fill="var(--mute)">35</text>
  <text x="66" y="90" text-anchor="end" font-size="12" fill="var(--mute)">300</text>
  <text x="150" y="264" text-anchor="middle" font-size="12" fill="var(--ink)">停機靜態</text>
  <text x="360" y="264" text-anchor="middle" font-size="12" fill="var(--ink)">啟泵運轉（50–60 Hz）</text>
  <line x1="255" y1="35" x2="255" y2="245" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="295" y="288" text-anchor="middle" font-size="13" fill="var(--ink)">試車階段</text>
  <text x="22" y="140" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 140)">實測表壓 kPa(g)</text>
  <path d="M95 90 L255 90 L275 88 L495 88" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <path d="M95 142 L255 142 L275 225 L495 225" fill="none" stroke="var(--hot)" stroke-width="2.5"/>
  <rect x="300" y="38" width="208" height="48" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="312" y1="54" x2="340" y2="54" stroke="var(--brand)" stroke-width="2.5"/>
  <text x="347" y="58" font-size="12" fill="var(--ink)">膨脹水箱接點壓力</text>
  <line x1="312" y1="73" x2="340" y2="73" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="347" y="77" font-size="12" fill="var(--ink)">系統最高點壓力</text>
</svg>
```
- [x] 膨脹水箱誤接於循環泵浦「吐出口」側，啟泵後水箱接點雖幾乎不變，但系統高點壓力被向下扣除而跌入負壓
- [ ] 減壓補水閥設定壓力過高，導致啟泵後系統最高點壓力低於零
- [ ] 真空脫氣機已正常運轉 1 週，屬於正常的脫氣降壓現象
- [ ] 系統最高點維持正壓 ≥ 30 kPa(g)，符合正常 ZPP 驗收標準
> **正解 A**：圖中啟泵後膨脹水箱接點壓力幾乎維持不變（代表該接點確實扮演 ZPP），但系統最高點卻從靜態 35 kPa(g) 驟降至 -20 kPa(g) 左右負壓。這是膨脹水箱誤接在泵浦「吐出口」的典型實測特徵，使泵揚程向下扣除造成高點吸氣。
> B 錯在補水壓力過高不會使最高點變負壓；C 錯在脫氣機不應使最高點出現負壓；D 錯在圖中最高點已跌破 0 kPa(g)。
> 出處：ASHRAE Guideline 1.1；TAB 零壓點（ZPP）現場試車驗證實務。

## [試車] 關於真空脫氣機與定壓補水機組在試車階段的操作與功能測試（L4/L5），下列敘述何者正確？
level: 3
- [ ] 試車初期真空脫氣機僅需運轉 10 分鐘即可永久關閉電源
- [x] 試車初期宜讓真空脫氣機連續運轉約 1–2 週排盡溶解氣體，並應實測補水泵連續運轉超時（或無水乾轉）保護警報後恢復原設定
- [ ] 模擬高壓測試時應拆除洩壓電磁閥，改由人工開啟排水閥代替
- [ ] 若為乙二醇（PG25）液冷系統，試車補液可直接接入自來水管自動補水
> **正解 B**：新系統充水後含有大量溶解氧與氮氣，試車初期須讓真空脫氣機連續運轉約 1–2 週，待排氣聲消失且流量平穩後再轉為間歇模式；L4 功能測試必須實測補水超時保護並於測畢恢復原設定值。
> A 錯在 10 分鐘無法排盡溶解氣體；C 錯在高壓洩壓電磁閥本身即為測試對象；D 錯在乙二醇系統嚴禁直接用自來水自動補水稀釋，須以預調配之同濃度溶液補液。
> 出處：ASHRAE Guideline 0 / 1.1；原廠定壓與脫氣設備試車手冊。

## [維運] 每年定期保養檢修囊式膨脹水箱時，若點壓氣囊充氣嘴發現「噴出水而非氣體」，代表什麼故障？
level: 1
- [ ] 系統靜水壓設定過高
- [x] 水箱內部氣囊／隔膜已經破損，水滲入氣室，應隔離洩水更換氣囊
- [ ] 預充氮氣純度不足導致冷凝
- [ ] 這是氣囊正常呼吸排濕的現象
> **正解 B**：囊式膨脹水箱氣室內正常僅含乾燥氮氣；若點壓充氣嘴噴出水而非氣體，即可確診氣囊或隔膜已經破損，水箱失去膨脹緩衝能力，必須關閉隔離閥洩水並更換氣囊。
> A、C、D 皆非氣嘴噴水的正確判讀。
> 出處：ASHRAE/ACCA Standard 180；膨脹水箱 O&M 手冊。

## [維運] 維運人員發現真空脫氣機與高點自動排氣閥持續排出氣體且無法停止，同時密閉冰水系統的「補水水錶」累積量每天持續增加，最應優先排查什麼？
level: 2
- [ ] 膨脹水箱總容積選型過大
- [x] 系統某處（軸封、法蘭、安全閥或負壓區排氣閥）存在滲漏並伴隨大量補入含氧生水
- [ ] 冷卻水塔散熱風扇轉速過快
- [ ] 冰水主機電流低於設計基準
> **正解 B**：密閉式冰水系統在無漏水下幾乎不需補水。補水水錶累積量持續增加代表系統正在漏水（或定壓機組洩壓電磁閥內漏），持續補入含氧生水會把大量溶解氧帶入系統並稀釋緩蝕劑，造成脫氣機不斷排氣與管路加速腐蝕。
> A、C、D 皆不會造成密閉系統每日持續補水。
> 出處：ASHRAE/ACCA Standard 180；密閉水系統日常監測與故障排查實務。

## [維運] 針對寒冷地區冬季停機或長期停機後復機之定壓補水系統維運管理，下列何者敘述正確？
level: 3
- [ ] 只要在系統內裝設手動排氣閥即可防止冬季靜止水體結冰脹裂
- [x] 環境溫度可能低於 0 °C 停機時，水箱與定壓機組須維持防凍循環、伴熱帶或徹底洩空；長期停機復機前須先實測預充壓力 $P_0$ 並完成高點排氣
- [ ] 長期停機重注水復機後不需啟動脫氣機，系統內的空氣會自行消失
- [ ] 為節省保養工時，年度保養可不關閉隔離閥直接對氣嘴充氮氣
> **正解 B**：機房環境低於 0 °C 時靜止水體極易結冰脹裂水箱與閥件，必須採取防凍循環、伴熱或徹底洩空；長期停機重啟前須先在隔離洩水狀態下實測氣囊 $P_0$ 並完成系統排氣與水質確認再啟泵。
> A 錯在排氣閥無法防凍；C 錯在重注水會帶入大量溶解氧須啟動脫氣機；D 錯在未隔離洩水無法測得真實 $P_0$。
> 出處：ASHRAE/ACCA Standard 180；原廠定壓與脫氣設備 O&M 手冊。
