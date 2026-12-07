/* 規劃中的章節：做好正式章節後刪掉該行，id 沿用 */
HV.plan({id:'drycooler',name:'乾式冷卻塔',group:'plant',desc:'無水耗、以乾球溫度為極限；液冷高溫水系統常用',links:['tower','cdu','hex'],concepts:['approach']});
HV.plan({id:'adiabatic',name:'絕熱噴霧式冷卻塔',group:'plant',desc:'乾式為主、高溫時噴霧預冷進風',links:['drycooler','tower'],concepts:['adiab','wb']});
HV.plan({id:'hex',name:'熱交換器',group:'plant',desc:'板式熱交換器 LMTD、趨近溫度、免費冷卻',links:['chiller','tower','cdu'],concepts:['approach']});
HV.plan({id:'tank',name:'蓄水罐',group:'plant',desc:'冰水 / 冷卻水蓄能、斜溫層、緩衝容量',links:['chiller','pump'],concepts:['lowdt']});
HV.plan({id:'watertreat',name:'水質處理設備',group:'plant',desc:'濃縮倍數、排放控制、結垢腐蝕與菌類管理',links:['tower'],concepts:['coc']});
HV.plan({id:'fwu',name:'FWU 精密空調',group:'air',desc:'資料中心風牆、高溫冰水、乾盤管顯熱冷卻',links:['coil','chiller'],concepts:['dp','shf']});
HV.plan({id:'cdu',name:'CDU 液冷分配裝置',group:'plant',desc:'TCS / FWS 迴路、熱交換、流量與壓差控制',links:['pump','fwu'],concepts:['approach']});
