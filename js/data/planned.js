/* 系統分類與規劃中的章節
   - 系統（sys）：側欄分組、關係圖的大節點。順序 = 熱量流向（散熱 → 冷源 → 水 → 末端）
   - 規劃中：章節做好後不用刪這裡，registry 會自動以正式章節取代同 id 的規劃項目
   dom：'dc' 資料中心、'cr' 無塵室；兩者都有 = 共通 */
[
 ['basic','空調基礎','#7c8cf8','空氣線圖、過程線等所有設備共用的觀念'],
 ['reject','散熱設備','#e0794a','把熱排到大氣：冷卻水塔、乾式冷卻器、絕熱冷卻器'],
 ['source','冷源設備','#e3a33b','產生冰水：冰水機、熱交換器自然冷卻'],
 ['water','水系統','#2f9e8f','泵浦、水槽、定壓補水、水處理、製程冷卻水'],
 ['liquid','液冷系統','#d0508a','CDU、二次側 TCS 迴路、背門熱交換器'],
 ['air','空氣側設備','#4b8fe0','盤管、MAU、FWU、CRAH、列間空調、乾盤管、循環空調'],
 ['clean','潔淨與排氣','#8a62d6','FFU、壓差控制、製程排氣、洗滌塔、化學濾網'],
 ['mep','管路與電控','#6b7f90','管材閥件保溫、變頻器馬達、BMS 控制'],
 ['flow','工程流程','#3f8f4f','送審、施工、TAB、Commissioning、無塵室驗證、交機'],
].forEach(([id,name,color,desc])=>HV.sys({id,name,color,desc}));

[
 /* 共通 */
 ['hex','板式熱交換器 · 自然冷卻','source',['dc','cr'],'LMTD、趨近溫度、Water-side economizer 切換',['chiller','tower','cdu','drycooler'],['approach']],
 ['tank','蓄冷 / 緩衝水槽','water',['dc','cr'],'斷電持續冷卻時間、斜溫層、緩衝容量',['chiller','pump','cdu'],['lowdt']],
 ['watertreat','水質處理','water',['dc','cr'],'濃縮倍數、排放控制、結垢腐蝕、菌類管理',['tower','pressur'],['coc']],
 ['pressur','定壓補水 · 膨脹 · 脫氣','water',['dc','cr'],'閉式系統壓力基準點、膨脹量、微氣泡脫氣',['pump','cdu','tcs'],[]],
 ['piping','管材 · 閥件 · 保溫','mep',['dc','cr'],'管材選用、閥件、保溫防結露、避震與支撐',['pump','tcs','pcw'],[]],
 ['vfd','變頻器與馬達','mep',['dc','cr'],'VFD 控制、諧波、馬達效率等級、旁路',['pump','fwu','tower'],['affinity']],
 ['bms','BMS / DDC 控制','mep',['dc','cr'],'序控、PID 迴路、點表、警報與趨勢',['chiller','cdu','pressure'],[]],
 /* 資料中心 */
 ['drycooler','乾式冷卻器','reject',['dc'],'無水耗、以乾球溫度為極限；液冷高溫水系統常用',['tower','cdu','hex'],['approach']],
 ['adiabatic','絕熱冷卻器','reject',['dc'],'乾式為主、高溫時噴霧 / 濕簾預冷進風',['drycooler','tower'],['adiab','wb']],
 ['fwu','FWU 風牆','air',['dc'],'資料中心風牆、高溫冰水、乾盤管顯熱冷卻',['coil','chiller','containment'],['dp','shf']],
 ['crah','CRAH / CRAC 機房空調','air',['dc'],'冰水式與直膨式機房空調、回風控制',['coil','chiller','containment'],['shf']],
 ['inrow','列間空調','air',['dc'],'In-Row 冰水 / 直膨、近端冷卻',['crah','containment'],[]],
 ['containment','冷熱通道封閉','air',['dc'],'冷 / 熱通道封閉、旁通與回流、ΔT 管理',['fwu','crah','inrow'],[]],
 ['cdu','CDU 液冷分配單元','liquid',['dc'],'TCS / FWS 迴路、熱交換、流量與壓差控制',['pump','hex','tcs','tank'],['approach']],
 ['tcs','TCS 二次側液冷迴路','liquid',['dc'],'Manifold、快接頭、冷板、PG25 冷卻液、清潔度',['cdu','piping','pressur'],[]],
 ['rdhx','RDHx 背門熱交換器','liquid',['dc'],'被動 / 主動背門、露點控制、與液冷混合',['cdu','containment'],['dp']],
 /* 無塵室 */
 ['ffu','FFU 與 HEPA / ULPA','clean',['cr'],'風機濾網機組、過濾效率、覆蓋率、氣流均勻度',['dcc','pressure','rcu'],[]],
 ['dcc','DCC 乾盤管','air',['cr'],'只處理顯熱、進水溫度高於露點、防結露',['ffu','mau','coil'],['dp','shf']],
 ['rcu','RCU 循環空調箱','air',['cr'],'循環風處理、垂直層流與混流式',['ffu','dcc','mau'],[]],
 ['pressure','潔淨室壓差與氣流控制','clean',['cr'],'壓差梯度、正壓維持、VAV / CAV 排氣補償',['mau','exhaust','ffu'],[]],
 ['exhaust','製程排氣','clean',['cr'],'一般 / 酸 / 鹼 / 有機排氣、風管材質、靜壓控制',['scrubber','pressure','mau'],[]],
 ['scrubber','洗滌塔與 VOC 處理','clean',['cr'],'濕式洗滌塔、沸石轉輪、RTO',['exhaust','watertreat'],[]],
 ['amc','化學濾網 AMC','clean',['cr'],'氣態分子污染物、化學濾網選用與壽命',['mau','ffu'],[]],
 ['pcw','PCW 製程冷卻水','water',['cr'],'製程設備冷卻水、水溫水壓穩定、水質',['hex','pump','chiller'],[]],
 /* 工程流程 */
 ['flowsub','送審流程','flow',['dc','cr'],'送審文件種類、審查重點、意見與回覆',['flowcon','flowcx'],[]],
 ['flowcon','機電施工總流程','flow',['dc','cr'],'施工順序、試壓、沖洗、保溫、界面管理',['flowsub','flowtab','piping'],[]],
 ['flowtab','TAB 測試調整平衡','flow',['dc','cr'],'風量 / 水量平衡、儀器、報告格式',['flowcon','flowcx','pump'],[]],
 ['flowcx','Commissioning L1–L5','flow',['dc','cr'],'L1 工廠測試到 L5 整合系統測試',['flowtab','flowhand','bms'],[]],
 ['flowcert','無塵室驗證 ISO 14644','flow',['cr'],'潔淨度、風速風量、HEPA 洩漏、壓差、恢復時間',['ffu','pressure','flowcx'],[]],
 ['flowhand','交機與維運文件','flow',['dc','cr'],'竣工圖、O&M 手冊、教育訓練、保固',['flowcx'],[]],
].forEach(([id,name,sys,dom,desc,links,concepts])=>HV.plan({id,name,sys,dom,desc,links,concepts}));
