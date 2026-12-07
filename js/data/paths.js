/* 課程學習路線定義：結合角色情境、焦點分頁與學習狀態建議 */
HV.paths=[
  {
    id:'foundation',
    name:'① 空調熱力與水力打底',
    level:'基礎打底',
    dom:'all',
    role:'新進工程師 · 跨專業轉調',
    color:'#7c8cf8',
    desc:'從濕空氣線圖、熱交換盤管到水泵與管路定壓，建立所有空調與液冷系統共通的計算底層。',
    goal:'能獨立判讀空氣線圖狀態點、計算顯熱/潛熱負荷、換算水泵操作點與管路比摩阻。',
    steps:[
      {id:'read',panes:['learn','design'],est:15,why:'掌握 DB / WB / DP / W / h 關係，看懂結露與比容換算'},
      {id:'process',panes:['learn','design'],est:20,why:'理解加熱、冷卻除濕、絕熱加濕與混合過程線方向'},
      {id:'coil',panes:['learn','design','review'],est:20,why:'看懂 SHF、ADP、BF 與盤管排數/面風速選型邏輯'},
      {id:'pump',panes:['learn','design','test'],est:25,why:'掌握 H-Q 與系統曲線交點、相似定律與 NPSHa 防氣蝕'},
      {id:'piping',panes:['learn','design','build'],est:20,why:'建立 Darcy-Weisbach 摩阻選管徑與防結露保溫觀念'},
      {id:'pressur',panes:['learn','design'],est:15,why:'理解密閉水系統零壓點（ZPP）與膨脹水箱定壓位置'},
      {id:'vfd',panes:['learn','design'],est:15,why:'搞懂變頻器降頻節能邊界、諧波與軸電流保護'}
    ]
  },
  {
    id:'dc-liquid',
    name:'② AI 資料中心液冷專攻（Chip → 大氣）',
    level:'進階專攻',
    dom:'dc',
    role:'AIDC 液冷設計 · 送審 · 試車工程師',
    color:'#d0508a',
    desc:'沿著熱量從晶片冷板一路排到大氣的路徑，掌握 TCS 二次側、CDU、自然冷卻與無水耗散熱。',
    goal:'能檢核 CDU 熱交換、PG25 物性修正、二次側清潔度與高溫水自然冷卻切換點。',
    steps:[
      {id:'tcs',panes:['learn','design','build'],est:25,why:'理解機櫃 Manifold、盲插快接頭、冷板壓降與 PG25 清潔度'},
      {id:'cdu',panes:['learn','design','review','test'],est:30,why:'掌握 FWS/TCS 隔離換熱、二次側 ΔP 控制與防結露追蹤'},
      {id:'rdhx',panes:['learn','design'],est:15,why:'了解主動/被動背門熱交換器與氣液混合機房散熱配置'},
      {id:'hex',panes:['learn','design','test'],est:25,why:'掌握板式熱交換器 LMTD、極小 Approach 與 WSE 自然冷卻'},
      {id:'drycooler',panes:['learn','design'],est:20,why:'評估無水耗乾式冷卻器在高溫外氣下的散熱限制'},
      {id:'adiabatic',panes:['learn','design','ops'],est:20,why:'利用濕簾/噴霧預冷壓低夏季峰值出水溫度與節水平衡'},
      {id:'tank',panes:['learn','design'],est:20,why:'設計斷電 Ride-through 蓄冷水槽容量與斜溫層保護'},
      {id:'watertreat',panes:['learn','ops'],est:15,why:'管理 FWS 生物膜、腐蝕防垢與水質電導度基準'}
    ]
  },
  {
    id:'dc-air',
    name:'③ 資料中心氣冷與冰水冷源架構',
    level:'進階專攻',
    dom:'dc',
    role:'AIDC 傳統機房與冷源廠務工程師',
    color:'#4b8fe0',
    desc:'從機房冷熱通道氣流管理出發，串接風牆/CRAH 末端與高效率冰水機、冷卻水塔及 BMS 序控。',
    goal:'能消除冷熱混風與低 ΔT 症候群，並優化冰水機＋冷卻水塔全年綜合能耗。',
    steps:[
      {id:'containment',panes:['learn','design','build'],est:20,why:'封閉冷/熱通道阻斷旁通與回流，拉高送回風 ΔT'},
      {id:'fwu',panes:['learn','design','review'],est:20,why:'掌握大型風牆顯熱高溫冰水設計與 EC 風機陣列'},
      {id:'crah',panes:['learn','design','ops'],est:20,why:'區分 CRAH 冰水與 CRAC 直膨架構及高架地板靜壓管理'},
      {id:'inrow',panes:['learn','design'],est:15,why:'針對局部高熱密度機櫃配置近端列間冷卻'},
      {id:'chiller',panes:['learn','design','review','test'],est:30,why:'掌握離心/磁浮/螺旋選型、AHRI 條件修正與防喘振'},
      {id:'hex',panes:['learn','design'],est:20,why:'配置板熱自然冷卻旁通，壓縮冬季冰機運轉時數'},
      {id:'tower',panes:['learn','design','ops'],est:25,why:'控制 Range/Approach、防熱風再循環與多塔水位平衡'},
      {id:'bms',panes:['learn','design','test'],est:20,why:'設計冰水機加卸載序控、VPF 壓差重設與 PID 穩定度'}
    ]
  },
  {
    id:'cleanroom',
    name:'④ 無塵室潔淨、壓差與排氣專修',
    level:'進階專攻',
    dom:'cr',
    role:'半導體 / 電子廠房潔淨室工程師',
    color:'#8a62d6',
    desc:'完整涵蓋外氣除濕、化學濾網、乾盤管、循環空調、FFU 與酸鹼/VOC 排氣洗滌及 ISO 14644 驗證。',
    goal:'能獨立算清 MAU＋RCU＋DCC＋FFU 分工、空間正壓風量平衡及無塵室三態驗收條件。',
    steps:[
      {id:'mau',panes:['learn','design','review'],est:25,why:'外氣露點控制全廠潛熱、預熱/再熱與斷熱橋箱體'},
      {id:'amc',panes:['learn','design','ops'],est:20,why:'辨識 MA/MB/MC/MD 氣態污染物與 EBCT 化學濾網壽命'},
      {id:'dcc',panes:['learn','design','ops'],est:20,why:'設定高於露點的中溫冰水純顯熱冷卻，嚴防天頂結露'},
      {id:'rcu',panes:['learn','design'],est:20,why:'區分混流（ACH）與垂直單向流（斷面風速）循環系統'},
      {id:'ffu',panes:['learn','design','test'],est:25,why:'計算 FFU 覆蓋率、HEPA/ULPA 掃描檢漏與終壓損補壓'},
      {id:'pressure',panes:['learn','design','test'],est:20,why:'建立跨區壓差梯度與門縫滲漏量平衡計算'},
      {id:'exhaust',panes:['learn','design','build'],est:20,why:'區分 GEX/AEX/BEX/VEX 排氣風管材質與靜壓控制'},
      {id:'scrubber',panes:['learn','design','ops'],est:20,why:'掌握濕式洗滌塔 L/G 液氣比與沸石轉輪＋RTO 濃縮安全'},
      {id:'flowcert',panes:['learn','test'],est:25,why:'熟悉 ISO 14644-1/3 採樣點數、微粒/風速/恢復時間驗收'}
    ]
  },
  {
    id:'owner-review',
    name:'⑤ 業主方送審審查速成路線',
    level:'實戰速成',
    dom:'all',
    role:'業主現場代表 · 設計審查工程師',
    color:'#e3a33b',
    desc:'時間有限、急著上戰場審包？直接聚焦送審流程與核心設備的「送審審查」分頁，抓出廠商常見缺漏。',
    goal:'能對關鍵空調/液冷/無塵室送審包開出精準、有依有據的業主審查意見。',
    steps:[
      {id:'flowsub',panes:['learn','review'],est:15,why:'掌握送審 A/B/C/D 審查等級、長交期追蹤與退件原則'},
      {id:'chiller',panes:['review'],est:15,why:'核對案場 32°C 選型、積垢係數、最小流量與斷電重啟時間'},
      {id:'tower',panes:['review'],est:15,why:'核對進風濕球基準、群塔再循環裕度與 CTI 性能曲線'},
      {id:'pump',panes:['review'],est:15,why:'核對操作點落在 POR（70–110% BEP）與全曲線不過載馬達'},
      {id:'cdu',panes:['review'],est:15,why:'核對 PG25 物性修正、N+1 泵冗餘、過濾精度與熱交換 Approach'},
      {id:'mau',panes:['review'],est:15,why:'核對夏季極端焓值盤管、氣密漏風率與斷熱橋構造'},
      {id:'bms',panes:['review'],est:15,why:'核對點表（AI/AO/DI/DO）、通訊協定與失效安全 Fail-safe 邏輯'}
    ]
  },
  {
    id:'cx-delivery',
    name:'⑥ 現場監造、TAB 與 Cx 一條龍',
    level:'實戰速成',
    dom:'all',
    role:'監造工程師 · 試車（CxA）/ TAB 負責人',
    color:'#3f8f4f',
    desc:'從圖說整合、試壓沖洗一路走到比例法 TAB 平衡、L1–L5 Commissioning 測試與最終交機驗收。',
    goal:'能掌控現場各階段 Hold Point（停檢點）、判讀 TAB 假數據並執行 L4/L5 整合測試。',
    steps:[
      {id:'flowcon',panes:['learn','build'],est:20,why:'掌握 CSD/SEM 整合、試壓沖洗流速與保溫封閉前停檢點'},
      {id:'piping',panes:['build','test'],est:15,why:'落實法蘭無應力對接、水壓試驗 1.5 倍與濾網清洗驗收'},
      {id:'flowtab',panes:['learn','test'],est:20,why:'掌握等面積 Traverse 量測、比例法平衡與識別造假報告'},
      {id:'flowcx',panes:['learn','test'],est:25,why:'嚴格把關 L1 FAT 到 L5 IST 整合測試與假負載演練'},
      {id:'chiller',panes:['test'],est:15,why:'執行冰水機主機與水側連鎖、容許誤差與低載防喘振驗證'},
      {id:'cdu',panes:['test'],est:15,why:'執行 CDU 單泵切換不斷流、壓差控制與洩漏偵測測試'},
      {id:'flowhand',panes:['learn','test','ops'],est:15,why:'完成竣工圖、O&M 手冊、備品清點與保固移交'}
    ]
  }
];
