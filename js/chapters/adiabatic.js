/* 模組：絕熱冷卻器（Adiabatic Cooler）— 乾式 / 濕簾 / 噴霧預冷、飽和效率、切換點與節水 */
HV.mod({id:'adiabatic',links:['drycooler','tower','cdu','hex'],concepts:['adiab','wb','approach'],sys:'reject',dom:['dc'],order:64,name:'絕熱冷卻器（Adiabatic Cooler）',short:'絕熱冷卻器',desc:'平時乾式零水耗，高溫尖峰才啟動濕簾或噴霧預冷進風，兼顧節水與較低出水溫度',
html:`<div class="band">
<div class="intro">
<div><h2>絕熱冷卻器：平時純乾式零水耗，高溫時用蒸發拉低進風乾球</h2>
<p>乾式冷卻器受限於外氣乾球溫度，夏季往往無法滿足液冷 FWS 或自然冷卻水溫。絕熱冷卻器在盤管進風側加裝<b>濕簾（Adiabatic Pad）</b>或<b>高壓噴霧（Mist / Spray）</b>，外氣低於切換點時純乾式運轉（零水耗）；只有夏季高溫時才通水預冷進風，沿等濕球線把進風乾球拉向濕球溫度。調整下方外氣條件、預冷模式與飽和效率，觀察進風預冷溫降、出水溫度與耗水量變化。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="ad-mode"><button data-m="dry" aria-pressed="false">純乾式 (Dry)</button><button data-m="pad" aria-pressed="true">濕簾預冷 (Pad)</button><button data-m="mist" aria-pressed="false">高壓噴霧 (Mist)</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>平時乾式，熱天才用水</b>外氣不熱時純乾式運轉、零水耗；只有乾球超過切換點，才打開濕簾或噴霧，把進風乾球往濕球拉。</div>
  <div><b>極限是外氣濕球，不是乾球</b>預冷後進風 ＝ 乾球 − η ×（乾球 − 濕球）。氣候越乾，降得越多；台灣夏天又濕又熱，乾濕球差小，效益有限。</div>
  <div><b>選型要看兩種模式</b>選型報告要同時列純乾式和預冷兩組性能，以及什麼時候切換；氣象要用設計乾球配同時發生的濕球。</div>
</div>
<div class="work">
<div>
<div class="chartbox"><div class="scroll"><svg id="ad-pc" class="lad" viewBox="0 0 640 310" role="img" aria-label="純乾式與絕熱預冷出水溫度比較曲線"></svg></div>
<p class="hint">性能曲線：實線為「絕熱預冷後」出水溫度，橘色虛線為「純乾式」出水溫度（同負載、同風量）。外氣濕球固定為目前狀態或隨乾球等比例示意，紅點為目前操作點，綠色虛線為 FWS 供水上限。兩線之間的垂直距離就是預冷帶來的出水降溫效益。</p></div>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg id="ad-xsec" class="lad" viewBox="0 0 640 260" role="img" aria-label="絕熱冷卻器濕簾與噴霧剖面示意"></svg></div>
<p class="hint">構造示意：V 型盤管兩側為進風面，濕簾或噴霧位於外氣進入盤管前。預冷後空氣溫度降低、相對濕度上升，流經盤管時仍靠顯熱帶走流體熱量。</p></div>
</div>
<div class="card">
<div class="grp"><h4>外氣與預冷設定</h4>
<label class="sl"><span class="r"><span>外氣乾球 DB</span><output id="ad-o1"></output></span><input type="range" id="ad-db" min="15" max="45" step="0.5" value="35"></label>
<label class="sl"><span class="r"><span>外氣相對濕度 RH</span><output id="ad-o2"></output></span><input type="range" id="ad-rh" min="15" max="90" step="1" value="50"></label>
<label class="sl"><span class="r"><span>絕熱飽和效率 η（預冷效果）</span><output id="ad-o3"></output></span><input type="range" id="ad-eta" min="30" max="90" step="1" value="80"></label>
</div>
<div class="grp"><h4>負載與設備條件</h4>
<label class="sl"><span class="r"><span>排熱負載 Q</span><output id="ad-o4"></output></span><input type="range" id="ad-q" min="200" max="4000" step="50" value="1500"></label>
<label class="sl"><span class="r"><span>設計 Approach（出水 − 進風乾球）</span><output id="ad-o5"></output></span><input type="range" id="ad-app" min="3" max="12" step="0.5" value="6"></label>
<label class="sl"><span class="r"><span>流體溫差 Range</span><output id="ad-o6"></output></span><input type="range" id="ad-rg" min="4" max="12" step="0.5" value="8"></label>
<label class="sl"><span class="r"><span>FWS 供水溫度上限</span><output id="ad-o7"></output></span><input type="range" id="ad-sp" min="22" max="45" step="0.5" value="32"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-ad="35,50,80,1500,6,8,32">台灣夏季濕熱</button><button class="chip" data-ad="40,20,80,1500,6,8,32">乾燥高溫氣候</button><button class="chip" data-ad="24,60,80,1500,6,8,32">過渡季（可轉乾式）</button><button class="chip" data-ad="35,85,80,1500,6,8,32">高濕暴雨（效益小）</button></div>
</div>
<div class="grp"><h4>計算結果</h4><div id="ad-res"></div></div>
</div>
</div>
<p class="note">模型說明：進風預冷以等濕球過程計算 <code>T<sub>in</sub> = DB − η·(DB − WB)</code>；盤管採固定設計 Approach 與固定設計風量（每 1,000 kW 排熱假設空氣質量流率約 85 kg/s <span class="tag est">⚠ 推測</span>，對應進排風溫差約 11.7 K），蒸發耗水依 <code>ṁ<sub>air</sub> × (W<sub>in</sub> − W<sub>oa</sub>)</code> 計算，僅供趨勢與原理比較，實際性能與耗水依原廠選型軟體為準。</p>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>絕熱預冷</h4><div class="dir">用水蒸發讓進風變涼</div><p>水在進風側蒸發，吸走空氣的熱。空氣變涼、變濕，但濕球溫度不變。盤管還是靠顯熱散熱，流體不碰水。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>飽和效率 η</h4><div class="dir">實際降了最大可能的幾成</div><p>η ＝（外氣乾球 − 預冷後乾球）÷（外氣乾球 − 濕球）。濕簾常見 70–85%，噴霧常見 50–75%。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>同時發生濕球</h4><div class="dir">和設計乾球同一時間的濕球</div><p>Coincident WB。最高乾球和最高濕球通常不在同一天發生，不能拿兩個極值配在一起算。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>切換點</h4><div class="dir">從乾式改成預冷的外氣溫度</div><p>外氣乾球低於切換點就純乾式運轉、不用水。控制上先把風扇升到上限，還不夠才延時開水閥。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>直流排空</h4><div class="dir">水用過就排掉，不留儲水盆</div><p>Once-through。濕簾沒有積水的集水盆，就不容易孳生退伍軍人菌；停用後要用風扇吹乾。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>預冷只能把進風拉到濕球附近；能拉多少，看乾濕球差和飽和效率。</div>
</div>
<div class="sec">
<h3>算一次給你看：1,500 kW、W32、台灣夏季</h3>
<p class="lead">用上方計算機的預設值（台灣夏季濕熱）。</p>
<div class="doc">
<ol class="flow">
<li><b>外氣</b>乾球 35 °C、RH 50%，濕球約 <b>26.1 °C</b>，乾濕球差 8.9 K。</li>
<li><b>預冷</b>濕簾 η 80%：35 − 0.8 × 8.9 ＝ <b>27.9 °C</b>，進風降了 7.1 K，相對濕度升到約 87%。</li>
<li><b>出水</b>27.9 ＋ Approach 6 ＝ <b>33.9 °C</b>。純乾式要 41 °C，預冷已經幫忙降了 7 K。</li>
<li><b>判斷</b>W32 的上限是 32 °C，還差 1.9 K。就算 η 拉到 100%，出水也要約 32.1 °C，所以只能縮小 Approach、補冰水機或提高供水溫度。</li>
<li><b>耗水</b>預冷蒸發約 1,383 kg/h，計算機估比同負載冷卻水塔少用約 27% 的水。</li>
</ol>
<div class="call ok"><b>按「乾燥高溫氣候」看看</b>40 °C、RH 20% 時乾濕球差有 18 K，預冷可降 14.4 K，出水 31.6 °C 就能滿足 W32。絕熱冷卻器在乾燥氣候最有用。</div>
<div class="call warn"><b>按「高濕暴雨」</b>RH 85% 時乾濕球差只剩約 2 K，預冷只降 1.9 K，出水 39.1 °C。台灣的午後雷陣雨和梅雨季，預冷幾乎幫不上忙，設計要以這種時段檢討。</div>
</div>
</div>

<div class="sec">
<h3>濕簾（Adiabatic Pad）與高壓噴霧（Mist / Spray）比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>濕簾式（Adiabatic Pad）</th><th>高壓噴霧式（Mist / Spray）</th></tr></thead>
<tbody>
<tr><td><b>蒸發介質</b></td><td>纖維素或玻璃纖維波紋濕簾（厚度常見 100–200 mm <span class="tag">經驗值</span>）</td><td>高壓泵浦（約 40–70 bar <span class="tag">經驗值</span>）配不鏽鋼微霧噴嘴，直接向進風霧化</td></tr>
<tr><td><b>飽和效率 η</b></td><td>較高且穩定，常見 70–85% <span class="tag">經驗值</span></td><td>受風速、霧滴粒徑與蒸發距離影響，常見 50–75% <span class="tag">經驗值</span></td></tr>
<tr><td><b>水側壓力與管路</b></td><td>低壓供水（自來水壓即可），不需高壓泵</td><td>需高壓泵組、耐壓不鏽鋼管路與多段過濾</td></tr>
<tr><td><b>空氣側壓損</b></td><td>乾式運轉時濕簾仍有額外風阻，增加全年風扇耗電</td><td>無實體介質阻擋，乾式運轉時空氣側壓損最小</td></tr>
<tr><td><b>結垢與漂水風險</b></td><td>水膜留在濕簾上蒸發，水垢易積在濕簾表面（需排污與定期更換）；幾乎無水滴帶入盤管</td><td>若霧滴未完全蒸發就撞上鋁鰭片，極易在鰭片表面結垢或腐蝕；需留足蒸發距離</td></tr>
<tr><td><b>水質要求</b></td><td>建議軟水或 RO 水（降低結垢與清洗頻率），依原廠水質上限</td><td>必須使用 RO 純水 + 精細過濾，否則噴嘴極易堵塞且鰭片結垢</td></tr>
<tr><td><b>菌類（退伍軍人菌）</b></td><td>採直流排空（Once-through）優於循環槽式；停用後濕簾需風乾</td><td>無儲水集水盆、直接霧化，管路停機自動洩水可大幅降低風險</td></tr>
</tbody></table></div>
<p class="note">表中效率、壓力與厚度為業界常見範圍，實際規格以各廠型錄與設計規範為準。</p>
</div>

<div class="sec">
<h3>核心原理：等濕球預冷與切換點控制</h3>
<div class="grid3">
<div class="lc" style="--c:var(--wb)"><h4>絕熱飽和效率 η</h4><div class="dir">實際降溫 / 最大可能降溫</div><p>外氣沿等濕球線（近似等焓）降溫，理論極限是外氣濕球溫度 WB。飽和效率定義為：</p><div class="eq">η = (DB<sub>oa</sub> − DB<sub>in</sub>) / (DB<sub>oa</sub> − WB<sub>oa</sub>)</div><p style="margin-top:6px">氣候越乾燥（DB − WB 越大），預冷溫降越顯著；在濕熱氣候（如高濕午後），預冷幅度有限。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>切換溫度（Switchover）</h4><div class="dir">乾式與絕熱模式的分界</div><p>設定流體目標出水溫度 T<sub>sp</sub> 後，只有當外氣乾球高於「T<sub>sp</sub> − Approach（滿載）」或純乾式風扇已達 100% 仍無法維持水溫時，才開啟預冷水閥。</p><div class="eq">先升風扇轉速 → 達上限再開預冷，確保全年水耗最小化（降低 WUE）。</div></div>
<div class="lc" style="--c:var(--ok)"><h4>耗水量與冷卻水塔的差異</h4><div class="dir">絕熱是「部分時間、部分蒸發」</div><p>開放式冷卻水塔全年 100% 靠蒸發帶走 80–90% 排熱；絕熱冷卻器僅在超過切換溫度的高溫時數啟動，且蒸發量只負責「將進風預冷」，多數年份總耗水量僅為傳統水塔的 10–30% <span class="tag">經驗值</span>（視氣候與水溫而定）。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>用設計乾球配同時發生濕球；選濕簾或噴霧要比風阻和水質；給水儲槽依尖峰日連續時數估；規劃直流排空和防凍排空</td><td><a href="#adiabatic/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>選型報告要有乾式和預冷兩組性能與切換點；進水水質要寫具體上限；排空閥要低於室外管段；單顆風扇故障要有裕度</td><td><a href="#adiabatic/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>預冷水路先沖洗再裝噴嘴；主迴路走臨時旁通保護盤管；濕簾最後裝，注意波紋方向和排水坡度</td><td><a href="#adiabatic/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>試噴前先驗 RO 或軟水水質；實測飽和效率 η；L4 驗風扇先升速、再延時開水閥，以及停預冷後排空</td><td><a href="#adiabatic/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>每天抄補水錶和 RO 導電度；停預冷後風扇低速吹乾濕簾；鰭片只能低壓水洗或氣吹</td><td><a href="#adiabatic/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>外氣 35 °C、濕球 26 °C、濕簾 η 80%，預冷後進風大約幾度？</p><div>35 − 0.8 ×（35 − 26）≈ 27.8 °C，大約降 7 K。</div></div>
<div class="recall"><p>高壓噴霧可以直接接自來水嗎？</p><div>不行。噴嘴孔徑很細，要 RO 純水加精細過濾，否則噴嘴會堵，沒蒸發完的水滴打到鋁鰭片也會結垢。</div></div>
<div class="recall"><p>乾季停用預冷時，為什麼要讓風扇繼續低速轉一段時間？</p><div>把濕簾吹乾，避免發霉和孳生細菌，一般約 15–30 分鐘。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>外氣低於切換點時純乾式運轉，不用水。</li>
<li>預冷後進風 ＝ 乾球 − η ×（乾球 − 濕球）。</li>
<li>氣候越乾，預冷效益越大；台灣高濕時效益很小。</li>
<li>氣象要用設計乾球配同時發生的濕球。</li>
<li>選型報告要列乾式和預冷兩組性能與切換邏輯。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const modeEl=$('ad-mode');
let mode='pad';
const etaInput=$('ad-eta');
function syncMode(){
  if(mode==='dry'){etaInput.disabled=true;}
  else{etaInput.disabled=false;if(mode==='pad'&&+etaInput.value<60)etaInput.value=80;if(mode==='mist'&&+etaInput.value>75)etaInput.value=65;}
  run();
}
function calc(db,rh,eta,q,app,rg,m){
  const oa=stRH(db,rh);
  const eff=(m==='dry')?0:eta/100;
  const tin=db-eff*(db-oa.wb);
  const win=Wtwb(tin,oa.wb);
  const sIn=st(tin,win);
  const toutDry=db+app;
  const toutAd=tin+app;
  const tinFluid=toutAd+rg;
  // 假設每 1000 kW 排熱對應設計風量約 85 kg/s (空氣溫差約 11.7 K)
  const mAir=q/1000*85;
  const evap=m==='dry'?0:Math.max(0,mAir*(sIn.W-oa.W)*3600); // kg/h
  // 對比傳統開放式冷卻水塔約 0.85*Q/2430*3600 kg/h
  const towerEvap=0.85*q/2430*3600;
  return{oa,sIn,tin,toutDry,toutAd,tinFluid,evap,towerEvap,dTpre:db-tin};
}
function run(){
  const db=+$('ad-db').value,rh=+$('ad-rh').value,eta=+$('ad-eta').value,q=+$('ad-q').value,app=+$('ad-app').value,rg=+$('ad-rg').value,sp=+$('ad-sp').value;
  out('ad-o1',f(db)+' °C');out('ad-o2',rh+' %');out('ad-o3',mode==='dry'?'0 % (乾式)':eta+' %');
  out('ad-o4',q.toLocaleString()+' kW');out('ad-o5',f(app)+' K');out('ad-o6',f(rg)+' K');out('ad-o7',f(sp)+' °C');
  const r=calc(db,rh,eta,q,app,rg,mode);
  const savePct=r.towerEvap>0?(1-r.evap/r.towerEvap)*100:0;
  const swTemp=sp-app;
  $('ad-res').innerHTML=ro([['預冷後進風乾球',f(r.tin),'°C'],['預冷流體出水',f(r.toutAd),'°C']])+
    kv([
      ['外氣濕球 WB',f(r.oa.wb),'°C'],
      ['進風預冷溫降',f(r.dTpre),'K'],
      ['預冷後進風 RH',f(r.sIn.rh,0),'%'],
      ['純乾式出水（對比）',f(r.toutDry),'°C'],
      ['流體進水溫度',f(r.tinFluid),'°C'],
      ['切換啟動乾球（估算）',f(swTemp),'°C'],
      ['預冷蒸發耗水',Math.round(r.evap).toLocaleString(),'kg/h'],
      ['較同負載水塔節水',mode==='dry'?'100':f(Math.max(0,savePct),0),'%']
    ])+
    (r.toutAd>sp?`<div class="alert bad">出水 ${f(r.toutAd)} °C 高於 FWS 上限 ${f(sp)} °C！即使啟動絕熱預冷仍不足，需檢討更小的 Approach、補冰水機或提高 FWS 溫度。</div>`:
     mode!=='dry'&&r.toutDry<=sp?`<div class="alert mid">純乾式出水 ${f(r.toutDry)} °C 已低於上限 ${f(sp)} °C，實務上應切換回「純乾式」零水耗運轉！</div>`:
     `<div class="alert ok">滿足供水需求 ${f(sp)} °C${mode==='dry'?'（零水耗乾式運轉中）':'（絕熱預冷有效壓低出水溫度）'}。</div>`);
  drawPc(db,rh,eta,app,sp);
}
function drawPc(dbNow,rhNow,eta,app,sp){
  const x0=58,x1=590,y0=260,y1=20,d0=15,d1=45,T0=15,T1=55;
  const X=d=>x0+(d-d0)/(d1-d0)*(x1-x0),Y=t=>y0-(t-T0)/(T1-T0)*(y0-y1);
  let s='';
  for(let d=d0;d<=d1;d+=5)s+=`<line x1="${X(d)}" x2="${X(d)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(d)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${d}</text>`;
  for(let t=T0;t<=T1;t+=5)s+=`<line x1="${x0}" x2="${x1}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${t}</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">外氣乾球溫度 DB (°C)</text>`;
  s+=`<text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">流體出水溫度 (°C)</text>`;
  const pDry=[],pAd=[],pWb=[];
  for(let d=d0;d<=d1;d+=1){
    const o=stRH(d,rhNow);
    const tin=d-(mode==='dry'?0:eta/100)*(d-o.wb);
    pDry.push([X(d),Y(d+app)]);
    pAd.push([X(d),Y(tin+app)]);
    pWb.push([X(d),Y(o.wb)]);
  }
  s+=`<path d="M${pWb.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--wb)" stroke-dasharray="4 4" stroke-width="1.6"/>`;
  s+=`<text x="${pWb[pWb.length-1][0]-4}" y="${pWb[pWb.length-1][1]-6}" text-anchor="end" font-size="11.5" fill="var(--wb)">外氣濕球 WB (RH ${rhNow}%)</text>`;
  s+=`<path d="M${pDry.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--hot)" stroke-dasharray="6 4" stroke-width="2.2"/>`;
  s+=`<text x="${pDry[pDry.length-1][0]-4}" y="${pDry[pDry.length-1][1]-6}" text-anchor="end" font-size="12" font-weight="600" fill="var(--hot)">純乾式出水</text>`;
  s+=`<path d="M${pAd.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--cold)" stroke-width="2.8"/>`;
  s+=`<text x="${pAd[pAd.length-1][0]-4}" y="${pAd[pAd.length-1][1]+16}" text-anchor="end" font-size="12" font-weight="700" fill="var(--cold)">${mode==='dry'?'目前（乾式）':'絕熱預冷出水'}</text>`;
  s+=`<line x1="${x0}" x2="${x1}" y1="${Y(sp)}" y2="${Y(sp)}" stroke="var(--ok)" stroke-dasharray="3 3" stroke-width="1.8"/>`;
  s+=`<text x="${x0+6}" y="${Y(sp)-6}" font-size="11.5" font-weight="600" fill="var(--ok)">FWS 供水上限 ${f(sp)} °C</text>`;
  const oNow=stRH(dbNow,rhNow);
  const tNow=(mode==='dry'?dbNow:dbNow-(eta/100)*(dbNow-oNow.wb))+app;
  s+=`<circle cx="${X(dbNow)}" cy="${Y(tNow)}" r="6.5" fill="var(--brand)" stroke="var(--bg)" stroke-width="2"/>`;
  $('ad-pc').innerHTML=s;
}
function drawXsec(){
  const s=`
  <rect x="140" y="36" width="360" height="190" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <ellipse cx="320" cy="36" rx="75" ry="10" fill="var(--mute)"/>
  <path d="M295 24l25-16 25 16" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <text x="320" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">熱排風排出</text>
  <path d="M165 65L255 210M475 65L385 210" stroke="var(--cold)" stroke-width="10" stroke-linecap="round" opacity=".85"/>
  <text x="320" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">V 型鰭片盤管（顯熱排熱）</text>
  <rect x="132" y="72" width="12" height="128" rx="3" fill="var(--wb)" fill-opacity=".35" stroke="var(--wb)" stroke-width="1.5"/>
  <rect x="496" y="72" width="12" height="128" rx="3" fill="var(--wb)" fill-opacity=".35" stroke="var(--wb)" stroke-width="1.5"/>
  <text x="138" y="64" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--wb)">濕簾 / 噴霧區</text>
  <text x="502" y="64" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--wb)">濕簾 / 噴霧區</text>
  <path d="M40 136h80" stroke="var(--h)" stroke-width="3"/><path d="M120 136l-10-5v10z" fill="var(--h)"/>
  <text x="36" y="124" font-size="12" font-weight="600" fill="var(--h)">外氣 DB / WB</text>
  <path d="M600 136h-80" stroke="var(--h)" stroke-width="3"/><path d="M520 136l10-5v10z" fill="var(--h)"/>
  <text x="530" y="124" font-size="12" font-weight="600" fill="var(--h)">外氣進風</text>
  <text x="320" y="246" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">流體在封閉管內不接觸空氣；預冷只在進風進入盤管前進行</text>`;
  $('ad-xsec').innerHTML=s;
}
['ad-db','ad-rh','ad-eta','ad-q','ad-app','ad-rg','ad-sp'].forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-ad]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.ad.split(',');
  ['ad-db','ad-rh','ad-eta','ad-q','ad-app','ad-rg','ad-sp'].forEach((id,i)=>$(id).value=v[i]);
  run();
}));
modeEl.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  mode=b.dataset.m;
  modeEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  syncMode();
});
drawXsec();syncMode();
}});