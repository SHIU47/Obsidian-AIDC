/* 製程排氣：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('exhaust',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>POC 端先嚴格分流</b>GEX、AEX、BEX、VEX 須在機台端分流，酸鹼混排會生成氯化銨結晶堵死管路。</div>
  <div><b>摩阻風速平衡選型</b>支管 8–12 m/s、主管 12–16 m/s、摩阻 100–400 Pa/m，且裕度只在一處計算。</div>
  <div><b>阻燃耐蝕與防逆流</b>塑膠風管須符合 FM 4910/4922，並聯風機須設氣密隔離風門防停機倒灌。</div>
</div>

<div class="nums">
  <div class="num"><b>8–12 m/s</b><span>排氣支管設計風速</span><small>含霧滴粉塵 ≥ 8 m/s 防沉積（經驗值）</small></div>
  <div class="num"><b>12–16 m/s</b><span>排氣主管設計風速</span><small>塑化風管須檢核噪音沖蝕（經驗值）</small></div>
  <div class="num"><b>100–400 Pa/m</b><span>風管摩阻設計基準</span><small>長距離主管取低值省電（ASHRAE Fundamentals）</small></div>
  <div class="num"><b>−250 至 −750 Pa</b><span>主管定靜壓設定</span><small>依最不利機台 POC 反推（依案場）</small></div>
</div>

<section><h3>系統分類與化學相容性分流</h3>
<p class="gist">四類製程排氣必須在機台 POC 端即獨立分流至對應末端設備，嚴禁先混合再處理。</p>
${HV.fig.layers([
  {t:'GEX / HEX', sub:'一般熱氣 · 直排/過濾', color:'var(--ok)'},
  {t:'AEX 酸性', sub:'HF/HCl · 酸性洗滌塔', color:'var(--hot)'},
  {t:'BEX 鹼性', sub:'NH₃/胺 · 鹼性洗滌塔', color:'var(--warn)'},
  {t:'VEX 有機', sub:'VOC · 轉輪+RTO/碳床', color:'var(--dp)'}
],{label:'製程排氣四大系統分流與末端處理架構'})}
<div class="call warn"><b>酸鹼絕對不可混排</b>氨氣（BEX）與氯化氫（AEX）接觸會在風管內壁生成白色氯化銨結晶，短期內即可將支管或洗滌塔填充材完全堵死。</div>
<details class="more"><summary>展開：GEX/AEX/BEX/VEX 系統代號、嚴禁混排對象與末端處理表</summary>
<p>無塵室製程排氣必須在機台端（POC，Point of Connection）即完成分流，不可先混合再處理。錯誤混排會造成結晶堵塞、腐蝕或燃燒爆炸風險。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>系統代號</th><th>氣體性質</th><th>嚴禁混排對象</th><th>末端處理</th></tr></thead>
<tbody>
<tr><td><b>GEX / HEX</b></td><td>一般潔淨熱氣、電氣櫃散熱</td><td>強酸、強鹼、可燃溶劑</td><td>直接排放（必要時加初/中效濾網）</td></tr>
<tr><td><b>AEX</b></td><td>無機酸氣（HF、HCl、H₂SO₄、HNO₃）</td><td>鹼性氣體（生結晶鹽）、高濃度有機物</td><td>酸性濕式洗滌塔（<a href="#scrubber">洗滌塔</a>）</td></tr>
<tr><td><b>BEX</b></td><td>鹼性氣體（NH₃、胺類）</td><td>酸性氣體（NH₄Cl 等鹽類結晶）</td><td>鹼性濕式洗滌塔</td></tr>
<tr><td><b>VEX</b></td><td>揮發性有機溶劑（VOC）</td><td>強氧化性酸氣（HNO₃ 等）</td><td>沸石轉輪＋RTO 或活性碳吸附</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>設計參數：風速、靜壓與風量基準</h3>
<p class="gist">支管 ≥ 8 m/s 防霧滴沉積，裕度只在一處計算，總排風量須回饋 MAU 與壓差平衡。</p>
<div class="call memo"><b>排氣選型口訣</b>「支管八米防沉積、主管摩阻一到四百、終期壓損算進去、裕度一層不疊乘」。</div>
<details class="more"><summary>展開：風速、摩阻、定靜壓與軸功率算式明細</summary>
<dl class="spec">
<dt>支管設計風速</dt><dd>常見 8–12 m/s <span class="tag">經驗值</span>；含霧滴或粉塵時避免低於 8 m/s 以防沉積</dd>
<dt>主管設計風速</dt><dd>常見 12–16 m/s <span class="tag">經驗值</span>；塑化風管（FRP/PP）應檢核噪音與沖蝕上限</dd>
<dt>摩阻設計基準</dt><dd>一般取 100–400 Pa/m（ASHRAE Handbook—Fundamentals），高靜壓長距離主管取較低值以節省風機電耗</dd>
<dt>主管定靜壓設定</dt><dd>依最不利機台 POC 負壓需求加支管損失反推，常見 −250 至 −750 Pa <span class="tag">依案場</span></dd>
<dt>同時使用率與裕度</dt><dd>排氣風量裕度（含未來擴充與洩漏預留）只在一處計算，避免機台、支管、風機三層疊乘</dd>
</dl>
<p>風管斷面尺寸依 <code>Q = A · v</code> 計算，軸功率 <code>P [kW] = Q [m³/s] · ΔPt [Pa] / (1000 · η)</code>。計算總風量時須同步回饋給 <a href="#mau">MAU 外氣空調箱</a> 與 <a href="#pressure">壓差控制</a> 進行全廠風量平衡。</p>
</details>
</section>

<section><h3>風管材質與防火耐蝕選用</h3>
<p class="gist">依氣體腐蝕性與防火等級選用 GI、SUS、ETFE 塗層、FM 4910 PP/PVC 或阻燃 FRP。</p>
${HV.fig.tree({
  q:'排氣含酸鹼腐蝕氣體 (AEX / BEX) 還是 VOC (VEX)？',
  yes:{q:'要求不燃金屬管或大管徑主管？', yes:{t:'ETFE 塗層 SUS 或阻燃 FRP',sub:'確認塗層耐刮與 HF 樹脂耐受'}, no:{t:'FM 4910 認證 PP / PVC',sub:'熱膨脹大須設伸縮補償與密吊架'}},
  no:{q:'含可燃溶劑氣體 (VEX)？', yes:{t:'SUS304 / 316 滿焊管',sub:'法蘭跨接等電位接地防靜電'}, no:{t:'鍍鋅鋼板 GI (GEX/HEX)',sub:'不燃材料，禁接酸鹼濕氣'}}
},{label:'製程排氣風管材質選用決策樹'})}
<details class="more"><summary>展開：五大風管材質適用系統、防火與結構注意表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>材質</th><th>適用系統</th><th>防火與安全要求</th><th>施工與結構注意</th></tr></thead>
<tbody>
<tr><td><b>鍍鋅鋼板（GI）</b></td><td>GEX / HEX</td><td>不燃材料</td><td>成本低、施工快，不可用於酸鹼或高濕腐蝕氣體</td></tr>
<tr><td><b>SUS304 / SUS316</b></td><td>VEX、部分 BEX/HEX</td><td>不燃材料、可連續滿焊氣密</td><td>VEX 須做好等電位接地防靜電；含氯離子酸氣會點蝕 304</td></tr>
<tr><td><b>ETFE / PTFE 塗層 SUS</b></td><td>AEX、複合化學排氣</td><td>符合無塵室不燃或 FM 4910/4922 要求</td><td>內部塗層不可刮傷，法蘭焊接處須有完整防護</td></tr>
<tr><td><b>FM 4910 認證 PP / PVC</b></td><td>AEX、BEX</td><td>低火焰傳播與低發煙特性（FM 4910 無塵室材料燃燒性測試）</td><td>熱膨脹係數大，長直管須設伸縮補償與較密支吊架</td></tr>
<tr><td><b>FRP（耐蝕樹脂）</b></td><td>AEX、BEX 主管</td><td>須選用阻燃型樹脂（如符合 ASTM E84 或 FM 4922）</td><td>大管徑剛性佳、耐蝕強；需確認樹脂對 HF 等特定酸之耐受性</td></tr>
</tbody></table></div>
<p>依據半導體無塵室安全規範（如 NFPA 318、FM Global Property Loss Prevention Data Sheets），可燃性塑膠風管通常須具備認證阻燃等級或於管內加裝自動撒水頭（消防部分請相關專業另行審查）。</p>
</details>
</section>

<section><h3>風機配置、備援與靜壓控制</h3>
<p class="gist">採 N+1 或 2N 備援並設氣密隔離風門防倒灌，以主管多組靜壓傳送器控制 VFD 維持負壓。</p>
<details class="more"><summary>展開：備援切換、防逆流風門、定靜壓控制與耐蝕軸封設計</summary>
<ul>
<li><b>備援等級</b>：製程排氣多採 <b>N+1</b> 或 <b>2N</b> 配置；單台故障時，備援機須在規定時間內啟動並由變頻器（VFD）接手，不可造成機台端排氣負壓喪失而觸發機台當機或氣體外洩警報。</li>
<li><b>防逆流設計</b>：多台並聯風機出口或入口必須設氣密電動隔離風門（Isolation Damper）或低漏風逆止風門，避免待機風機倒轉或毒氣倒灌。</li>
<li><b>定靜壓控制</b>：於主管適當位置（避開彎頭與三通紊流區）裝設多組靜壓傳送器（常見取均值或低值選擇），控制 VFD 轉速維持設定負壓。</li>
<li><b>耐蝕風機結構</b>：AEX/BEX 風機常見 FRP 殼體搭配防腐蝕塗層葉輪（或全 FRP/PP 葉輪），軸封處應設氣密或氮氣/空氣吹掃封（Purge Seal）防止酸氣侵蝕軸承。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">五大設計雷區為酸鹼混排、漏設坡度排液、未計終期壓損、過度風門節流及 VEX 漏防爆接地。</p>
<div class="trap">
  <div><b>錯誤</b>酸鹼支管共用同一主管或洗滌塔，或風機未計入洗滌塔終期壓損。</div>
  <div><b>後果</b>中和生成結晶鹽類堵塞風管、壓損暴增導致機台排氣負壓喪失。</div>
  <div><b>正確</b>AEX 與 BEX 完全分開獨立系統，且阻力計算採末端設備「終期壓損」。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>水平排氣管未留坡度與排液水封，或單靠風門關小節流控制風量。</div>
  <div><b>後果</b>酸液冷凝積聚腐蝕穿孔；風門高節流損失浪費電耗且再生噪音大。</div>
  <div><b>正確</b>設向集液點坡度與水封排液閥，並以 VFD 降頻維持主管定靜壓。</div>
</div>
<details class="more"><summary>展開：完整五大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>酸鹼支管共用同一主管或洗滌塔</td><td>中和結晶鹽類堵塞風管、壓損暴增</td><td>AEX 與 BEX 完全分開獨立風管與洗滌塔</td></tr>
<tr><td>未預留風管坡度與排液點</td><td>酸液或溶劑冷凝積聚於低點，腐蝕穿孔或漏液</td><td>水平管設向末端處理設備或集液瓶之坡度，並設水封排液閥</td></tr>
<tr><td>風機未留高溫或阻塞壓損裕度</td><td>洗滌塔壓降上升或過濾器髒堵時風量不足</td><td>系統阻力計算須納入設備「終期壓損（Dirty Pressure Drop）」</td></tr>
<tr><td>風門開度過小（高節流損失）</td><td>大量能量消耗於風門壓降，再生噪音嚴重</td><td>配合 VFD 降頻維持主管靜壓，避免單純靠風門節流</td></tr>
<tr><td>VEX 未考量防爆分區與接地</td><td>溶劑靜電火花引燃風險</td><td>與製程及電氣專業確認防爆等級（電氣防爆請相關專業另行審查）</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 AEX（無機酸氣）與 BEX（氨氣/胺類）排氣管路絕不能在抵達洗滌塔前先混合？</p><div>氨氣與氯化氫等酸氣會在風管內直接中和生成白色氯化銨結晶鹽，短期內即將風管或填充材完全堵死。</div></div>
<div class="recall"><p>計算製程排氣總風量時，為什麼必須同步回饋給 MAU 與壓差控制系統？</p><div>排氣量等於無塵室須由 MAU 補充的外氣負荷之一，若排氣與 MAU 送風未連動平衡，將導致潔淨室壓差失衡甚至轉為負壓。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>GEX、AEX、BEX、VEX 須在機台 POC 端即嚴格分流，酸鹼混排會結晶堵塞、VEX 禁混強氧化酸。</li>
<li>支管風速常見 8–12 m/s（含霧滴 ≥ 8 m/s）、主管 12–16 m/s、摩阻 100–400 Pa/m，裕度只在一處加。</li>
<li>塑膠風管須具 FM 4910/4922 或 ASTM E84 阻燃認證，VEX 不鏽鋼管須做好等電位接地。</li>
<li>N+1/2N 並聯風機須設氣密隔離風門防倒灌，且軸封設吹掃封保護軸承。</li>
<li>阻力計算須計入洗滌塔等末端設備「終期壓損」，水平管須設坡度與水封排液點。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook；ACGIH《Industrial Ventilation》；NFPA 318；FM 4910/4922。風速靜壓為經驗值，依 POC 與案場規範。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>阻力算到終期壓損</b>氣動計算書須含洗滌塔終期壓損與 POC 負壓，馬達留 10–15% 餘裕。</div>
  <div><b>單機跳脫工況必查</b>須檢核 N+1 運轉中單機跳機時，其餘風機電流不過載且靜壓不超標。</div>
  <div><b>阻燃防爆分界明確</b>查驗 FM 4910/4922 與耐蝕表，撒水頭、電氣防爆標註請相關專業另審。</div>
</div>

<div class="nums">
  <div class="num"><b>10–15 %+</b><span>馬達額定功率餘裕</span><small>含系統波動與冷啟動密度變化（經驗值）</small></div>
  <div class="num"><b>FM 4910 / 4922</b><span>塑化風管阻燃認證</span><small>無塵室低火焰低發煙基準（NFPA 318）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">製程排氣送審須涵蓋風機性能曲線、氣動計算書、材質耐蝕與阻燃報告、防爆及點表。</p>
<ul class="chk">
<li>風機設備型錄與選型報告（含風量、靜壓、全壓、效率、軸功率、葉輪轉速與極限轉速）</li>
<li>風機性能曲線圖（H-Q 曲線、效率曲線、不同轉速曲線及系統操作點標示）</li>
<li>風管材質證明與耐化學腐蝕相容性表（針對設計化學品如 HF、HCl、NH₃、IPA 等）</li>
<li>防火/阻燃測試報告（如 PP/FRP 之 FM 4910、FM 4922 或 ASTM E84 證明）<small>消防撒水需求請相關專業另行審查</small></li>
<li>管路阻力計算書（水力/氣動計算書，含最不利迴路逐段管徑、風速、摩擦損失與局部阻力）</li>
<li>電氣與防爆資料：馬達功率、VFD 規格、VEX 區域防爆等級認證（ATEX / IECEx / UL）<small>電氣及防爆部分請相關專業另行審查</small></li>
<li>設備外型尺寸圖、基礎荷重、避震器計算及維修空間圖（含葉輪抽換或清洗口）</li>
<li>控制說明書與 BMS/FMCS 點表（定靜壓 PID、備援切換邏輯、警報與連鎖）</li>
</ul>
</section>

<section><h3>風機選型與計算書核對</h3>
<p class="gist">核對終期壓損操作點遠離喘振區、馬達留 10–15% 餘裕、單機跳脫不致過載及耐蝕材質。</p>
${HV.fig.flow([
  {t:'終期壓損', sub:'洗滌塔髒堵＋POC'},
  {t:'高效遠喘振', sub:'遠離失速不穩定區'},
  {t:'馬達餘裕', sub:'留 10–15% 以上'},
  {t:'單機跳脫', sub:'其餘機台不過載'},
  {t:'接觸材質', sub:'葉輪軸封耐蝕防爆', hold:true}
],{label:'排氣風機送審五步核對流程'})}
<ul class="chk">
<li>設計風量與總靜壓（含末端洗滌塔/轉輪終期壓損、風管摩阻、過濾器終壓與機台 POC 需求）與計算書一致</li>
<li>風機操作點位於高效區，且遠離風機曲線不穩定區（喘振/失速區）</li>
<li>馬達額定功率具備足夠餘裕（含系統阻力波動與冷啟動空氣密度變化，常見留 10–15% 以上 <span class="tag">經驗值</span>）</li>
<li>多台並聯時須檢核單機跳脫後，其餘機台能否承擔全系統風量而不超過馬達過載極限</li>
<li>風機接觸氣體側材質（葉輪、機殼、緊固件、軸封）符合所屬 AEX/BEX/VEX 腐蝕或防爆要求</li>
<li>噪音值（聲功率與距機 1 m 聲壓）符合廠區環評與職安規範，必要時附消音器計算</li>
</ul>
</section>

<section><h3>圖面與機台界面（POC）檢查</h3>
<p class="gist">檢查分流標示、排液接至對應廢水系統、進出口直管段、靜壓感測點及塑膠伸縮節。</p>
<ul class="chk">
<li>各系統（GEX、AEX、BEX、VEX）管線標示清晰，無跨系統錯誤連接</li>
<li>水平主管與支管標示坡度方向及最低點排液（Drain）接至對應廢水系統（酸/鹼/有機廢水不可混排）</li>
<li>風機進出口直管段長度充足，或已考慮系統效應（System Effect）折減</li>
<li>靜壓感測器安裝位置避開彎頭、三通與風門後方紊流區（一般建議上下游直管段）</li>
<li>機台 POC 接點處備有手動/氣動調節風門、測壓孔與風量量測孔</li>
<li>塑膠風管（PP/FRP）大於一定溫差環境下已標示伸縮節與固定支點位置</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">遇缺終期壓損、缺 FM 4910、漏單機跳脫檢核、VEX 缺接地或排液接錯水溝時立即退件。</p>
${HV.fig.compare(
  {ok:false, title:'送審高頻退件缺漏', lines:['氣動計算書僅採洗滌塔乾淨壓損','PP/FRP 塑膠風管缺 FM 4910 報告','未檢核 N+1 單機跳脫剩餘風機電流','AEX 低點排液誤接一般排水溝']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求改採終期堵塞壓損重核風機餘裕','要求補阻燃報告，撒水請消防另審','要求補單機跳脫時操作點與電流檢核','要求改接酸性廢水系統並設水封']},
  {label:'製程排氣送審常見缺漏與意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查並聯 N+1 風機時，只看正常運轉多台均分負荷時的馬達電流是否合格。</div>
  <div><b>後果</b>現場單台跳機時，其餘風機風量驟增導致馬達過載跳脫，引發全線連鎖停機。</div>
  <div><b>正確</b>要求送審補充「單台跳機工況」下其餘風機之 H-Q 操作點與電流過載檢核。</div>
</div>
<details class="more"><summary>展開：五大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>計算書未含末端設備終期壓損</td><td>請貴公司說明氣動計算書中洗滌塔之壓損是否已採終期堵塞值，並重新確認風機全壓餘裕。</td></tr>
<tr><td>塑膠風管缺防火認證</td><td>未見 AEX/BEX 系統擬採用之 PP 風管阻燃測試報告（如 FM 4910），請補充認證文件；消防撒水介面請相關專業另行審查。</td></tr>
<tr><td>單台故障切換工況未檢核</td><td>請補充 N+1 風機運轉中若單台跳機時，其餘風機之操作點曲線與馬達電流檢核，確認不致過載或造成主管靜壓波動超標。</td></tr>
<tr><td>VEX 風管接地與防爆資料缺</td><td>未見有機排氣系統風管跨接接地詳圖及馬達防爆等級證明，電氣與防爆部分請相關專業另行審查。</td></tr>
<tr><td>排液點接入錯誤廢水系統</td><td>圖面顯示 AEX 管路低點排液直接排入一般排水溝，請依規定修正接入酸性廢水收集系統並設水封。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查氣動計算書時，除了風管摩阻，還必須確認哪兩項關鍵條件已計入風機全壓與功率？</p><div>末端洗滌塔或轉輪的「終期堵塞壓損（Dirty Pressure Drop）」與風機進出口系統效應（System Effect），且馬達須留 10–15% 以上餘裕。</div></div>
<div class="recall"><p>為什麼圖面審查時必須確認 AEX / BEX 低點排液（Drain）不可接入一般排水溝？</p><div>排液含高濃度酸鹼冷凝液，須依酸/鹼/有機分流接入對應廢水收集系統並設水封，否則會腐蝕管溝並造成毒氣逸散。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>氣動計算書須採用洗滌塔/過濾器「終期壓損」，並檢核風機操作點遠離喘振區且留 10–15% 馬達餘裕。</li>
<li>N+1 並聯風機必查「單機跳脫工況」下其餘機台之操作點、電流過載與靜壓波動。</li>
<li>PP/FRP 塑膠風管須檢附 FM 4910/4922 或 ASTM E84 阻燃報告；消防撒水與防爆電氣標註另審。</li>
<li>圖面須核對系統分流標示、低點排液接入對應廢水系統、風機直管段與靜壓感測點位置。</li>
<li>POC 端須預留調節風門、測壓孔與風量孔，長直塑膠管須標示伸縮節與固定支點。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook；AMCA 201；NFPA 318；業主方送審審查實務。馬達餘裕為常見值，依案場規範。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>對接前查內壁塗層</b>ETFE 塗層與 FRP 內襯封閉對接前須檢查無刮傷、氣泡或未固化並拍照存證。</div>
  <div><b>水封高度大於負壓</b>水平管坡度 1/100–1/200，低點設 U 型水封且高度大於最大負壓水柱防抽乾。</div>
  <div><b>禁矽利康補漏風</b>氣密測試採 1.2–1.5 倍設計壓，漏點須焊補或重鎖墊片，嚴禁用矽利康塗抹。</div>
</div>

<div class="nums">
  <div class="num"><b>1/100–1/200</b><span>濕氣管段水平坡度</span><small>流向洗滌塔或集液點（經驗值）</small></div>
  <div class="num"><b>1.2–1.5 倍</b><span>風管洩漏測試壓力</span><small>依 SMACNA 或案場指定壓力（經驗值）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從材料檢驗、放樣預留坡度、焊接積層、分段氣密測試到風機排液與保溫依序施工。</p>
${HV.fig.flow([
  {t:'驗料放樣', sub:'核對材質與預留坡度'},
  {t:'焊接積層', sub:'內壁光滑查塗層', hold:true},
  {t:'氣密測試', sub:'保溫前 1.2–1.5× 壓'},
  {t:'風機配管', sub:'避震軟接頭與接地'},
  {t:'排液儀表', sub:'水封注水與取壓管'}
],{label:'製程排氣五步施工流程'})}
<details class="more"><summary>展開：七步驟施工安裝詳細順序</summary>
<ol class="flow">
<li><b>材料進場檢驗</b>核對風管板厚/樹脂規格、塗層完整性、阻燃標籤及風機銘牌</li>
<li><b>支吊架放樣與安裝</b>確認無塵室高架地板下或技術夾層路徑，預留坡度與熱膨脹空間</li>
<li><b>主管與支管吊裝焊接</b>執行塑膠熱風焊/擠出焊、FRP 手積層或 SUS 氬焊，確保內壁光滑無突刺</li>
<li><b>管段洩漏測試</b>於保溫或包覆前分段進行氣密/壓力衰減或煙霧洩漏測試</li>
<li><b>風機就位與配管</b>安裝避震器、耐蝕可撓軟接頭、氣密隔離風門與接地線</li>
<li><b>排液、儀表與電控</b>接通低點排液水封、靜壓傳送器取壓管與風機連鎖配線（電氣部分請相關專業另行審查）</li>
<li><b>風管保溫（如需要）</b>低溫冷凝或高溫熱排氣管段施作保溫防結露或防燙傷</li>
</ol>
</details>
</section>

<section><h3>風管製作、焊接與法蘭氣密</h3>
<p class="gist">依 SUS 滿焊跨接接地、PP 熱風焊、FRP 耐蝕內襯及 ETFE 禁氣割規範嚴格控管工藝。</p>
<details class="more"><summary>展開：SUS、PP/PVC、FRP 與 ETFE 塗層風管施工要點</summary>
<ul>
<li><b>SUS 滿焊風管（VEX）</b>：焊道須連續無氣孔，內部焊渣須清理乾淨；法蘭墊片選用耐溶劑材質（如 PTFE 或 氟橡膠（FKM）），並於法蘭間加裝銅編織跨接線確保等電位接地。</li>
<li><b>PP / PVC 塑膠風管</b>：採用熱風對焊或擠出焊接，焊條與母材須為同材質；焊前須去毛邊與清潔油污。</li>
<li><b>FRP 風管</b>：現場對接積層（Butt-and-Strap）須由合格技師施作，確保內襯耐蝕層（Resin-rich layer）連續無氣泡與針孔。</li>
<li><b>ETFE / PTFE 塗層風管</b>：嚴禁現場直接氣割或未保護焊接破壞內塗層，需依原廠規定使用專屬法蘭夾具與墊片。</li>
</ul>
</details>
</section>

<section><h3>坡度、排液（Drain）與避震</h3>
<p class="gist">設 1/100–1/200 坡度與足夠高度之 U 型水封，風機配彈簧避震器、限位器與 PTFE 軟接頭。</p>
<div class="call hold"><b>塗層與 FRP 內襯檢查點（Hold Point）</b>風管封閉對接前，須檢查內壁塗層/耐蝕層無刮傷、剝落或樹脂未固化現象，並拍照留存紀錄。</div>
<details class="more"><summary>展開：坡度、U 型水封高度與風機避震安裝明細</summary>
<ul>
<li>濕氣或酸霧含量高之排氣管（AEX、BEX）水平段應維持適當坡度（常見 1/100 至 1/200 <span class="tag">經驗值</span>）流向洗滌塔或集液點。</li>
<li>最低點須裝設耐蝕排液閥及 <b>U 型水封（P-Trap / Loop Seal）</b>，水封高度須大於風管內最大負壓水柱高度（含安全係數），防止大氣空氣被吸入風管或毒氣逸散。</li>
<li>風機底座依核可避震計算安裝彈簧避震器與限位裝置（Snubber），進出風口使用耐蝕彈性軟接頭（如 PTFE 包覆）隔離振動。</li>
</ul>
</details>
</section>

<section><h3>風管洩漏測試（Leak Test）</h3>
<p class="gist">保溫與接機前分段依 SMACNA 進行 1.2–1.5 倍壓力氣密測試，嚴禁用矽利康修補漏點。</p>
<ul class="chk">
<li>依 SMACNA《HVAC Air Duct Leakage Test Manual》或案場規範設定測試壓力（一般正壓或負壓測試，常見取系統設計壓力之 1.2–1.5 倍或指定 Pa 數）</li>
<li>量測單位面積漏風量低於規範允許上限（高危化學或 VEX 風管常要求近乎零洩漏或極嚴格洩漏等級）</li>
<li>針對所有法蘭接縫、焊道、盲板及檢修口進行肥皂水或煙霧（Smoke）輔助檢漏</li>
<li>測試不合格處須洩壓修補後重測，嚴禁用矽利康（Silicone）臨時塗抹充數（會被酸鹼或溶劑腐蝕剝落）</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">用矽利康補漏、水封高度不足、未留伸縮節、VEX 缺跨接線及取壓孔裝在彎頭最常見。</p>
${HV.fig.compare(
  {ok:false, title:'常見施工錯誤做法', lines:['洩漏處塗抹矽利康臨時應付驗收','排液管水封高度小於管內最大負壓','VEX 法蘭墊片隔離未裝銅編織跨接線','取壓孔裝在彎頭內側或風門正後方']},
  {ok:true, title:'正確施工控管做法', lines:['洩壓重新焊接或更換 PTFE/FKM 墊片','U 型水封高度大於最大負壓水柱含係數','法蘭間裝銅編織跨接線維持等電位接地','靜壓取壓孔設於上下游直管段穩流區']},
  {label:'製程排氣現場施工缺失對照'}
)}
<div class="trap">
  <div><b>錯誤</b>氣密測試發現法蘭或焊道漏風時，直接塗抹矽利康（Silicone）封堵重測。</div>
  <div><b>後果</b>矽利康會被酸鹼或溶劑腐蝕剝落，造成日後劇毒氣體外洩與環境污染。</div>
  <div><b>正確</b>洩壓後依母材重新焊接、積層修補或更換耐蝕墊片（PTFE/FKM）後重測。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>用矽利康修補漏風縫隙</td><td>受酸鹼或溶劑侵蝕脫落，造成日後毒氣外洩</td></tr>
<tr><td>排液管未設水封或水封高度不足</td><td>水封被負壓抽乾，空氣倒灌或異味/酸氣外洩</td></tr>
<tr><td>塑膠風管未留伸縮空間或吊架過疏</td><td>熱脹冷縮導致管段變形、法蘭拉裂漏氣</td></tr>
<tr><td>VEX 風管法蘭未裝導電跨接線</td><td>靜電累積產生放電火花風險</td></tr>
<tr><td>取壓孔裝在彎頭內側或風門正後方</td><td>靜壓訊號劇烈震盪，導致 VFD 追逐（Hunting）</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>排氣風管低點排液管安裝的 U 型水封（P-Trap），其水封高度設計基準是什麼？</p><div>水封高度必須大於風管內最大負壓對應的水柱高度（並含安全係數），否則運轉時水封會被負壓抽乾，造成空氣倒灌或毒氣逸散。</div></div>
<div class="recall"><p>為什麼 VEX 有機溶劑不鏽鋼風管的法蘭之間，必須加裝銅編織跨接線？</p><div>法蘭間的 PTFE 或 氟橡膠（FKM） 墊片為絕緣體，若未跨接導體，高速氣流摩擦產生的靜電無法導除，可能累積產生放電火花引燃溶劑。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>ETFE 塗層與 FRP 內襯封閉對接前必做 Hold Point 檢查，確認無刮傷、針孔或未固化並拍照。</li>
<li>濕氣酸霧水平管維持 1/100–1/200 坡度，低點設 U 型水封且高度大於最大負壓水柱高度。</li>
<li>VEX 不鏽鋼管須連續滿焊並於法蘭加裝銅編織跨接線；PP/PVC 須設伸縮節與密支吊架。</li>
<li>保溫前須依 SMACNA 完成 1.2–1.5 倍設計壓力氣密測試，嚴禁以矽利康塗抹修補漏點。</li>
<li>靜壓取壓孔不可設於彎頭內側或風門正後方，避免 VFD 追逐震盪。</li>
</ol>
</section>
<p class="src">出處：SMACNA（PVC / FRP / Leakage Manual）；ACGIH《Industrial Ventilation》。坡度與測試倍數為經驗值，依案場規範。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>禁全閉管路運轉</b>首次送風前須確認至少一路下游或旁通風門開啟，嚴禁 Dead-head 運轉。</div>
  <div><b>先注水封再抽氣</b>試車前低點排液水封須先注水充滿，並確認洗滌塔/RTO 處於可通風狀態。</div>
  <div><b>驗收看雙重指標</b>支管風量 TAB 誤差常見 ±10% 內、穩態靜壓 ±25 Pa 內，且單機切換不掉壓。</div>
</div>

<div class="nums">
  <div class="num"><b>±10 %</b><span>TAB 支管風量容許誤差</span><small>關鍵機台依製程設備規格（常見規格）</small></div>
  <div class="num"><b>±25 Pa</b><span>主管靜壓穩態波動</span><small>單機切換不觸發低壓警報（依案場）</small></div>
</div>

<section><h3>測試階段總覽（L1–L5）</h3>
<p class="gist">從 L1 AMCA 210 性能與動平衡、L2 氣密確認、L3 單機振動、L4 PID 與切換至 L5 聯動驗證。</p>
${HV.fig.timeline([
  {t:'L1', d:'AMCA 210曲線'},
  {t:'L2', d:'材質氣密檢查'},
  {t:'L3', d:'點動振動溫升'},
  {t:'L4', d:'PID與TAB平衡'},
  {t:'L5', d:'斷電壓差聯動'}
],{label:'製程排氣 Commissioning L1–L5 測試階段軸'})}
<details class="more"><summary>展開：L1–L5 測試階段內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能曲線測試（AMCA 210）、動平衡測試、材料耐蝕與阻燃報告核對</td><td>風機廠，業主 / CxA 審查報告或見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>風機轉向、葉輪間隙、風管塗層與材質標籤確認、風管氣密測試</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機點動、轉向、電流、軸承溫度、振動量測、隔離風門開關行程</td><td>承包商 + 廠商技師，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>主管定靜壓 PID 調諧、N+1 備援切換時間與靜壓波動測試、TAB 風量平衡</td><td>TAB 機構 + 自控廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>模擬斷電復電、洗滌塔/RTO 連動跳脫、無塵室排氣與 MAU 壓差聯動測試</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">氣密測試與清理完成、末端可通風、水封注水、盤車無卡阻且靜壓感測器已歸零。</p>
<ul class="chk">
<li>全線風管氣密測試完成，內部雜物、塑膠屑與焊渣已清理乾淨</li>
<li>末端處理設備（洗滌塔、轉輪/RTO）已具備通風條件或處於可安全旁通狀態</li>
<li>低點排液水封已注水充滿（避免抽氣時氣體短路）</li>
<li>風機葉輪手動盤車無卡阻，避震器限位已依規範調整，安全護網安裝完成</li>
<li>馬達絕緣測試與相序確認完成（電氣部分請相關專業另行審查）</li>
<li>主管靜壓感測器已校驗歸零，隔離風門電動執行器行程與反饋訊號正確</li>
</ul>
<div class="call hold"><b>首次送風前</b>確認現場人員淨空，並確認至少有一路下游機台或測試旁通風門開啟，嚴禁在全閉管路（Dead-head）狀態下長期運轉高壓風機。</div>
</section>

<section><h3>單機試車與風量平衡（TAB）</h3>
<p class="gist">依序完成點動轉向、空負載振動電流檢核、主管定靜壓 PID 調諧及皮託管等面積網格平衡。</p>
${HV.fig.flow([
  {t:'點動轉向', sub:'核對殼體旋轉箭頭'},
  {t:'振動溫升', sub:'ISO 10816 / 20816'},
  {t:'PID 調諧', sub:'穩住主管設定負壓'},
  {t:'TAB 平衡', sub:'皮託管網格法調門'},
  {t:'二次復核', sub:'覆核主管總風量'}
],{label:'排氣風機單機試車與 TAB 五步流程'})}
<div class="trap">
  <div><b>錯誤</b>試車前未檢查低點水封是否注水，或未點動確認離心風機轉向就直接滿載運轉。</div>
  <div><b>後果</b>水封未注水造成空氣短路；離心風機反轉雖有部分風量但效率極低且電流異常。</div>
  <div><b>正確</b>Pre-start 確認水封注水充滿，先點動確認旋轉方向與殼體標示一致再升頻。</div>
</div>
<details class="more"><summary>展開：單機試車與 TAB 風量平衡五步驟明細</summary>
<ol class="flow">
<li><b>點動確認</b>短暫啟動馬達確認葉輪旋轉方向與殼體標示一致（離心風機反轉仍有部分風量但效率極低且電流異常）</li>
<li><b>空載至負載運轉</b>逐步開啟風門或升頻至設計轉速，監測三相電流、軸承振動（參考 ISO 10816 / 20816 限值）與軸承溫升</li>
<li><b>主管靜壓設定</b>調整 VFD PID 參數，使主管靜壓在無劇烈震盪下穩定維持設計負壓值</li>
<li><b>支管風量平衡（TAB）</b>依設計風量調整各機台 POC 手動/自動風門，量測方法採皮託管（Pitot Tube）等面積網格法或經校正之流量計</li>
<li><b>二次復核</b>所有支管調好後重新量測主管總風量與風機操作點，記錄於 TAB 報告</li>
</ol>
</details>
</section>

<section><h3>系統功能測試（L4 / L5）</h3>
<p class="gist">實測 N+1 故障切換時間、20–30% 變動負載超調、MAU 壓差連動及緊急排氣連鎖。</p>
<ul class="chk">
<li><b>N+1 自動切換測試</b>：手動模擬運轉中風機跳脫（斷電或故障訊號），驗證備援風機自動啟動、隔離風門連動開啟，且主管靜壓偏離與恢復時間符合規格</li>
<li><b>變動負載測試</b>：快速關閉或開啟 20–30% 模擬機台支管風門，檢核主管靜壓超調（Overshoot）不影響其餘支管穩定</li>
<li><b>與 MAU / 壓差連動</b>：當排氣風量大幅變化或跳機時，確認無塵室 <a href="#pressure">壓差控制</a> 系統能及時調整而不使潔淨室轉負壓</li>
<li><b>緊急排氣（如適用）</b>：接收氣體偵測警報時，排氣系統切至最高風量或緊急模式之連鎖確認</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<p class="gist">TAB 誤差 ±10%、穩態靜壓 ±25 Pa、振動符合 ISO 10816 / AMCA 204 並交付完整報告。</p>
<details class="more"><summary>展開：風量、靜壓穩定度、振動噪音與交付文件明細</summary>
<dl class="spec">
<dt>支管與總風量</dt><dd>一般 TAB 容許誤差常見設計值 ±10% 以內，關鍵機台依製程設備規格 <span class="tag">常見規格</span></dd>
<dt>主管靜壓穩定度</dt><dd>穩態波動常見 ±25 Pa 以內，單機切換時瞬間壓降不可觸發機台低壓警報 <span class="tag">依案場</span></dd>
<dt>風機振動與噪音</dt><dd>振動速率符合 ISO 10816 / AMCA 204 對應等級；噪音符合廠區環境規範</dd>
<dt>交付文件</dt><dd>風管洩漏測試報告、風機試車紀錄、TAB 風量平衡報告書、L4/L5 功能測試簽認表</dd>
</dl>
</details>
</section>

<div class="recall"><p>為什麼排氣風機在點動試車時，不能只看「有吸風」就認定馬達相序正確？</p><div>離心風機反轉時仍會產生部分正向風量，但效率極低且電流異常偏高，必須目視確認葉輪轉向與殼體箭頭完全一致。</div></div>
<div class="recall"><p>L4 系統功能測試中，為什麼要模擬快速關閉或開啟 20–30% 支管風門？</p><div>藉此檢核主管定靜壓 VFD 的 PID 響應速度與超調量（Overshoot），確保產線機台閥門切換時不會造成其餘支管負壓劇烈波動。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>Pre-start 必查風管氣密清理、低點水封注水充滿、靜壓歸零與末端可通風，嚴禁 Dead-head 運轉。</li>
<li>離心風機須點動目視確認轉向與殼體一致，並依 ISO 10816 / 20816 量測軸承振動與溫升。</li>
<li>TAB 平衡採皮託管等面積網格法，全支管調完須二次復核主管總風量，容許誤差常見 ±10% 內。</li>
<li>L4 必測 N+1 切換時間與 20–30% 變動負載，穩態主管靜壓波動常見 ±25 Pa 內。</li>
<li>L5 須驗證排氣大幅變化或跳機時，MAU 與壓差控制能及時連動維持潔淨室正壓。</li>
</ol>
</section>
<p class="src">出處：NEBB TAB 程序標準；AMCA 210 / 204；ASHRAE Guideline 0。誤差與波動值為常見規格，依案場要求。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>頻率電流爬升查堵</b>機台開機數不變卻頻率電流爬升，代表洗滌塔堵塞或風管內部結晶積垢。</div>
  <div><b>葉輪積垢最常振動</b>酸鹼結晶不均勻附著葉輪是排氣風機振動主因；切換掉壓查風門與升頻時序。</div>
  <div><b>開管必做 LOTO 測氣</b>進入或開啟化學管路前必執行 LOTO、通風與 O₂/毒氣/LEL 確認才可動火或清洗。</div>
</div>

<div class="nums">
  <div class="num"><b>0 % LEL</b><span>VEX 動火前安全門檻</span><small>須經氮氣或空氣吹掃置換（職安規範）</small></div>
  <div class="num"><b>每月</b><span>水封與備援輪替週期</span><small>防乾涸與確保無擾動切換（經驗值）</small></div>
</div>

<section><h3>日常運轉監控與趨勢指標</h3>
<p class="gist">透過 VFD 頻率電流趨勢、主管靜壓鋸齒波動與軸承振動基準比對，早期發現堵塞與積垢。</p>
<div class="call memo"><b>趨勢診斷口訣</b>「負荷沒變頻率升＝下游堵塞；靜壓鋸齒＝取壓管積水或 PID 亂；劇烈振動＝葉輪結晶」。</div>
<details class="more"><summary>展開：BMS/FMCS 三大日常監控趨勢指標</summary>
<p>排氣系統一旦停擺將導致全線製程機台停機甚至人員安全風險，日常應透過 BMS/FMCS 持續監看以下趨勢：</p>
<ul>
<li><b>VFD 輸出頻率與電流對比</b>：在機台開機數量未變時，若頻率與電流持續爬升，代表下游洗滌塔堵塞或風管內部結晶積垢。</li>
<li><b>主管靜壓趨勢</b>：觀察不同時間點的主管靜壓曲線，若出現鋸齒狀大幅震盪，可能為 PID 參數失調、取壓管積水或風門故障。</li>
<li><b>風機軸承振動與溫度</b>：定期比對基準值，葉輪積垢（酸鹼結晶）是造成排氣風機不平衡振動的最常見原因。</li>
</ul>
</details>
</section>

<section><h3>定期保養週期表</h3>
<p class="gist">每日看壓差電流，每月查水封與集水杯，每季測試備援輪替，半年每年停機清垢校驗。</p>
${HV.fig.layers([
  {t:'每日', sub:'靜壓、VFD 與異音異味'},
  {t:'每月', sub:'水封水位與取壓管集水杯'},
  {t:'每季', sub:'備援輪替與風門靈敏度'},
  {t:'半年 / 每年', sub:'葉輪清垢與 VEX 接地', color:'var(--warn)'}
],{label:'製程排氣分層定期保養週期'})}
<details class="more"><summary>展開：定期保養週期表與清垢調整原則</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>檢查主管靜壓、VFD 頻率與電流、備援機狀態、風機有無異音或漏氣異味</td></tr>
<tr><td>每月</td><td>檢查低點排液水封水位（防乾涸）、清潔靜壓取壓管濾網/集水杯、確認皮帶張力（如為皮帶傳動）</td></tr>
<tr><td>每季</td><td>手動測試備援風機輪替運轉、檢查隔離風門開閉靈敏度與密封條、量測馬達與軸承振動</td></tr>
<tr><td>半年 / 每年</td><td>停機檢視風機葉輪與殼體腐蝕/結垢並清洗、校驗靜壓傳送器、檢查 VEX 接地跨接線完整性</td></tr>
</tbody></table></div>
<p>以上為一般經驗週期 <span class="tag">經驗值</span>，接觸高結晶或高腐蝕氣體之風機應依實際積垢速度縮短清垢週期。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">依「負壓不足、劇烈振動、靜壓震盪、切換掉壓、機台端異味」五大症狀快速排查。</p>
${HV.fig.tree({
  q:'主管負壓不足或切換時靜壓掉太深？',
  yes:{q:'僅在備援切換瞬間掉壓？', yes:{t:'查風門開啟與 VFD 加速時序',sub:'先開隔離風門再升頻或預轉'}, no:{t:'查洗滌塔堵塞、皮帶或水封乾涸',sub:'核對 VFD 是否頂頻與末端壓降'}},
  no:{q:'風機劇烈振動或靜壓震盪？', yes:{t:'振動查葉輪結垢；震盪查取壓管',sub:'停機 LOTO 清垢或吹掃取壓管積液'}, no:{t:'支管逸散查試紙與偵測器',sub:'巡檢 POC 接頭、法蘭與焊道腐蝕'}}
},{label:'製程排氣故障排查決策樹'})}
<details class="more"><summary>展開：五大故障現象、可能原因與先檢查項目表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>主管負壓不足（偏正）</b></td><td>洗滌塔/過濾器堵塞、風機皮帶打滑或斷裂、大量檢修口/水封漏氣、機台新增超載</td><td>VFD 頻率是否已達上限、末端設備壓降、低點水封有無乾涸</td></tr>
<tr><td><b>風機劇烈振動</b></td><td>葉輪不均勻結垢/結晶、葉輪腐蝕破損、避震器或地腳螺栓鬆動</td><td>停機鎖定後開檢修口檢查葉輪積垢與動平衡</td></tr>
<tr><td><b>靜壓震盪不穩</b></td><td>取壓管積液堵塞、PID 反應過快、某台電動風門卡滯反覆修正</td><td>吹掃或排空取壓管、檢查風門反饋開度與實際位置</td></tr>
<tr><td><b>風機切換時靜壓掉太深</b></td><td>備援風機加速時間過長、隔離風門開啟太慢、逆止風門卡死</td><td>調整風門開啟與 VFD 加速同步時序（先開風門再升頻或預轉）</td></tr>
<tr><td><b>機台端有異味/酸氣逸散</b></td><td>POC 接頭漏氣、排氣支管結晶半堵造成局部正壓、風管焊道腐蝕穿孔</td><td>使用檢漏試紙或氣體偵測器沿支管法蘭與焊道巡檢</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>清洗、安全與備援輪替操作</h3>
<p class="gist">開啟管路必做 LOTO 與氣體檢測，HF 殘液進酸廢、VEX 動火測 LEL=0%，歲修須與 MAU 同步降壓。</p>
<div class="call warn"><b>進入或開啟化學排氣管路前</b>必須執行嚴格的 LOTO（上鎖掛牌）、通風換氣與氣體濃度確認（O₂、毒氣、LEL），並穿戴對應化學防護裝備（耐酸鹼防護服、面罩、呼吸防護）。</div>
<div class="trap">
  <div><b>錯誤</b>產線歲修關閉所有機台排氣後，仍維持原高負壓設定，或直接將含 HF 葉輪清洗水排入雨水溝。</div>
  <div><b>後果</b>風機高壓空轉且潔淨室壓差失衡；HF 殘液嚴重污染環境並違反環保法規。</div>
  <div><b>正確</b>歲修同步調降主管靜壓或開旁通並配合 MAU 調風，HF 清洗殘液排入酸性廢水系統。</div>
</div>
<details class="more"><summary>展開：清洗安全、VEX 動火規範、備援輪替與歲修停機明細</summary>
<ul>
<li>清洗含氟化氫（HF）或強酸之風機葉輪時，殘液須排入對應酸性廢水系統，嚴禁直接沖入一般雨水或生活污水管。</li>
<li>進行 VEX 系統風管焊接或切割修補前，須先以氮氣或大量空氣吹掃置換並檢測 LEL = 0% 後才可動火。</li>
</ul>
<h4>備援輪替與產線停機操作</h4>
<ul>
<li>備援風機不可長期閒置，應定期（如每月）執行無擾動切換輪替，確保軸承潤滑與風門機構正常。</li>
<li>產線歲修停機時，不可任意全關所有製程排氣後仍維持高負壓，應同步調降主管靜壓設定或開啟設計旁通，並同步調整 <a href="#mau">MAU</a> 送風量以維持潔淨室微正壓。</li>
</ul>
</details>
</section>

<div class="recall"><p>並聯備援風機切換時，如果主管靜壓瞬間掉太深觸發機台警報，最常見的調整對策是什麼？</p><div>通常是隔離風門開啟太慢或 VFD 加速時間過長，應調整連動時序為「先開隔離風門再升頻」或讓備援機先低速預轉。</div></div>
<div class="recall"><p>VEX 有機溶劑排氣風管在歲修時若需要焊接或切割修補，動火前必須完成什麼安全程序？</p><div>必須執行 LOTO、以氮氣或大量空氣充分吹掃置換管內殘留溶劑氣體，並實測確認 LEL = 0%（及 O₂ 正常）後方可動火。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>機台開機數未變但 VFD 頻率電流持續爬升，代表洗滌塔堵塞或風管結晶積垢。</li>
<li>每月檢查低點水封水位（防乾涸）、清潔取壓管集水杯，並執行備援風機無擾動輪替。</li>
<li>排氣風機劇烈振動多因葉輪酸鹼結晶不平衡，須停機 LOTO 後開檢修口清洗檢查。</li>
<li>開啟化學排氣管路必做 LOTO 與 O₂/毒氣/LEL 確認；HF 洗水進酸廢、VEX 動火須測 LEL = 0%。</li>
<li>產線歲修停機不可全關排氣仍維持高負壓，須降靜壓設定或開旁通並同步調整 MAU 送風。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook（O&M）；ACGIH《Industrial Ventilation》；職業安全衛生規範。週期為經驗值，依 IOM 與廠規。</p>`
});
