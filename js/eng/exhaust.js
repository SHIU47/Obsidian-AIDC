/* 製程排氣：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('exhaust',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>系統分類與化學相容性分流</h3>
<p>無塵室製程排氣必須在機台端（POC，Point of Connection）即完成分流，不可先混合再處理。錯誤混排會造成結晶堵塞、腐蝕或燃燒爆炸風險。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>系統代號</th><th>氣體性質</th><th>嚴禁混排對象</th><th>末端處理</th></tr></thead>
<tbody>
<tr><td><b>GEX / HEX</b></td><td>一般潔淨熱氣、電氣櫃散熱</td><td>強酸、強鹼、可燃溶劑</td><td>直接排放（必要時加初/中效濾網）</td></tr>
<tr><td><b>AEX</b></td><td>無機酸氣（HF、HCl、H₂SO₄、HNO₃）</td><td>鹼性氣體（生結晶鹽）、高濃度有機物</td><td>酸性濕式洗滌塔（<a href="#scrubber">洗滌塔</a>）</td></tr>
<tr><td><b>BEX</b></td><td>鹼性氣體（NH₃、胺類）</td><td>酸性氣體（NH₄Cl 等鹽類結晶）</td><td>鹼性濕式洗滌塔</td></tr>
<tr><td><b>VEX</b></td><td>揮發性有機溶劑（VOC）</td><td>強氧化性酸氣（HNO₃ 等）</td><td>沸石轉輪＋RTO 或活性碳吸附</td></tr>
</tbody></table></div>
<div class="call warn"><b>酸鹼絕對不可混排</b>氨氣（BEX）與氯化氫（AEX）接觸會在風管內壁生成白色氯化銨結晶，短期內即可將支管或洗滌塔填充材完全堵死。</div>
</section>

<section><h3>設計參數：風速、靜壓與風量基準</h3>
<dl class="spec">
<dt>支管設計風速</dt><dd>常見 8–12 m/s <span class="tag">經驗值</span>；含霧滴或粉塵時避免低於 8 m/s 以防沉積</dd>
<dt>主管設計風速</dt><dd>常見 12–16 m/s <span class="tag">經驗值</span>；塑化風管（FRP/PP）應檢核噪音與沖蝕上限</dd>
<dt>摩阻設計基準</dt><dd>一般取 100–400 Pa/m（ASHRAE Handbook—Fundamentals），高靜壓長距離主管取較低值以節省風機電耗</dd>
<dt>主管定靜壓設定</dt><dd>依最不利機台 POC 負壓需求加支管損失反推，常見 −250 至 −750 Pa <span class="tag">依案場</span></dd>
<dt>同時使用率與裕度</dt><dd>排氣風量裕度（含未來擴充與洩漏預留）只在一處計算，避免機台、支管、風機三層疊乘</dd>
</dl>
<p>風管斷面尺寸依 <code>Q = A · v</code> 計算，軸功率 <code>P [kW] = Q [m³/s] · ΔPt [Pa] / (1000 · η)</code>。計算總風量時須同步回饋給 <a href="#mau">MAU 外氣空調箱</a> 與 <a href="#pressure">壓差控制</a> 進行全廠風量平衡。</p>
</section>

<section><h3>風管材質與防火耐蝕選用</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>材質</th><th>適用系統</th><th>防火與安全要求</th><th>施工與結構注意</th></tr></thead>
<tbody>
<tr><td><b>鍍鋅鋼板（GI）</b></td><td>GEX / HEX</td><td>不燃材料</td><td>成本低、施工快，不可用於酸鹼或高濕腐蝕氣體</td></tr>
<tr><td><b>SUS304 / SUS316</b></td><td>VEX、部分 BEX/HEX</td><td>不燃材料、可連續滿焊氣密</td><td>VEX 須做好等電位接地防靜電；含氯離子酸氣會點蝕 304</td></tr>
<tr><td><b>ETFE / PTFE 塗層 SUS</b></td><td>AEX、複合化學排氣</td><td>符合無塵室不燃或 FM 4910/4922 要求</td><td>內部塗層不可刮傷，法蘭焊接處須有完整防護</td></tr>
<tr><td><b>FM 4910 認證 PP / PVC</b></td><td>AEX、BEX</td><td>低火焰傳播與低發煙特性（Cleanroom Materials）</td><td>熱膨脹係數大，長直管須設伸縮補償與較密支吊架</td></tr>
<tr><td><b>FRP（耐蝕樹脂）</b></td><td>AEX、BEX 主管</td><td>須選用阻燃型樹脂（如符合 ASTM E84 或 FM 4922）</td><td>大管徑剛性佳、耐蝕強；需確認樹脂對 HF 等特定酸之耐受性</td></tr>
</tbody></table></div>
<p>依據半導體無塵室安全規範（如 NFPA 318、FM Global Property Loss Prevention Data Sheets），可燃性塑膠風管通常須具備認證阻燃等級或於管內加裝自動撒水頭（消防部分請相關專業另行審查）。</p>
</section>

<section><h3>風機配置、備援與靜壓控制</h3>
<ul>
<li><b>備援等級</b>：製程排氣多採 <b>N+1</b> 或 <b>2N</b> 配置；單台故障時，備援機須在規定時間內啟動並由變頻器（VFD）接手，不可造成機台端排氣負壓喪失而觸發機台當機或氣體外洩警報。</li>
<li><b>防逆流設計</b>：多台並聯風機出口或入口必須設氣密電動隔離風門（Isolation Damper）或低漏風逆止風門，避免待機風機倒轉或毒氣倒灌。</li>
<li><b>定靜壓控制</b>：於主管適當位置（避開彎頭與三通紊流區）裝設多組靜壓傳送器（常見取均值或低值選擇），控制 VFD 轉速維持設定負壓。</li>
<li><b>耐蝕風機結構</b>：AEX/BEX 風機常見 FRP 殼體搭配防腐蝕塗層葉輪（或全 FRP/PP 葉輪），軸封處應設氣密或氮氣/空氣吹掃封（Purge Seal）防止酸氣侵蝕軸承。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>酸鹼支管共用同一主管或洗滌塔</td><td>中和結晶鹽類堵塞風管、壓損暴增</td><td>AEX 與 BEX 完全分開獨立風管與洗滌塔</td></tr>
<tr><td>未預留風管坡度與排液點</td><td>酸液或溶劑冷凝積聚於低點，腐蝕穿孔或漏液</td><td>水平管設向末端處理設備或集液瓶之坡度，並設水封排液閥</td></tr>
<tr><td>風機未留高溫或阻塞壓損裕度</td><td>洗滌塔壓降上升或過濾器髒堵時風量不足</td><td>系統阻力計算須納入設備「終期壓損（Dirty Pressure Drop）」</td></tr>
<tr><td>風門開度過小（高節流損失）</td><td>大量能量消耗於風門壓降，再生噪音嚴重</td><td>配合 VFD 降頻維持主管靜壓，避免單純靠風門節流</td></tr>
<tr><td>VEX 未考量防爆分區與接地</td><td>溶劑靜電火花引燃風險</td><td>與製程及電氣專業確認防爆等級（電氣防爆請相關專業另行審查）</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—HVAC Applications「Clean Spaces」與「Industrial Local Exhaust Systems」；ACGIH《Industrial Ventilation》；NFPA 318（Standard for the Protection of Semiconductor Fabrication Facilities）；FM 4910 / 4922。風速與靜壓為無塵室工程經驗值，依機台 POC 規格與業主規範為準。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>製程排氣系統送審應包含風管材料與風機設備兩大部分，缺任一項不得核可施工或採購。</p>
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
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>計算書未含末端設備終期壓損</td><td>請貴公司說明氣動計算書中洗滌塔之壓損是否已採終期堵塞值，並重新確認風機全壓餘裕。</td></tr>
<tr><td>塑膠風管缺防火認證</td><td>未見 AEX/BEX 系統擬採用之 PP 風管阻燃測試報告（如 FM 4910），請補充認證文件；消防撒水介面請相關專業另行審查。</td></tr>
<tr><td>單台故障切換工況未檢核</td><td>請補充 N+1 風機運轉中若單台跳機時，其餘風機之操作點曲線與馬達電流檢核，確認不致過載或造成主管靜壓波動超標。</td></tr>
<tr><td>VEX 風管接地與防爆資料缺</td><td>未見有機排氣系統風管跨接接地詳圖及馬達防爆等級證明，電氣與防爆部分請相關專業另行審查。</td></tr>
<tr><td>排液點接入錯誤廢水系統</td><td>圖面顯示 AEX 管路低點排液直接排入一般排水溝，請依規定修正接入酸性廢水收集系統並設水封。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Duct Design」；AMCA Publication 201（Fans and Systems）；NFPA 318；業主方送審審查實務。馬達餘裕為業界常見值，依案場規範。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>材料進場檢驗</b>核對風管板厚/樹脂規格、塗層完整性、阻燃標籤及風機銘牌</li>
<li><b>支吊架放樣與安裝</b>確認無塵室高架地板下或技術夾層路徑，預留坡度與熱膨脹空間</li>
<li><b>主管與支管吊裝焊接</b>執行塑膠熱風焊/擠出焊、FRP 手積層或 SUS 氬焊，確保內壁光滑無突刺</li>
<li><b>管段洩漏測試</b>於保溫或包覆前分段進行氣密/壓力衰減或煙霧洩漏測試</li>
<li><b>風機就位與配管</b>安裝避震器、耐蝕可撓軟接頭、氣密隔離風門與接地線</li>
<li><b>排液、儀表與電控</b>接通低點排液水封、靜壓傳送器取壓管與風機連鎖配線（電氣部分請相關專業另行審查）</li>
<li><b>風管保溫（如需要）</b>低溫冷凝或高溫熱排氣管段施作保溫防結露或防燙傷</li>
</ol>
</section>

<section><h3>風管製作、焊接與法蘭氣密</h3>
<ul>
<li><b>SUS 滿焊風管（VEX）</b>：焊道須連續無氣孔，內部焊渣須清理乾淨；法蘭墊片選用耐溶劑材質（如 PTFE 或 Viton），並於法蘭間加裝銅編織跨接線確保等電位接地。</li>
<li><b>PP / PVC 塑膠風管</b>：採用熱風對焊或擠出焊接，焊條與母材須為同材質；焊前須去毛邊與清潔油污。</li>
<li><b>FRP 風管</b>：現場對接積層（Butt-and-Strap）須由合格技師施作，確保內襯耐蝕層（Resin-rich layer）連續無氣泡與針孔。</li>
<li><b>ETFE / PTFE 塗層風管</b>：嚴禁現場直接氣割或未保護焊接破壞內塗層，需依原廠規定使用專屬法蘭夾具與墊片。</li>
</ul>
</section>

<section><h3>坡度、排液（Drain）與避震</h3>
<ul>
<li>濕氣或酸霧含量高之排氣管（AEX、BEX）水平段應維持適當坡度（常見 1/100 至 1/200 <span class="tag">經驗值</span>）流向洗滌塔或集液點。</li>
<li>最低點須裝設耐蝕排液閥及 <b>U 型水封（P-Trap / Loop Seal）</b>，水封高度須大於風管內最大負壓水柱高度（含安全係數），防止大氣空氣被吸入風管或毒氣逸散。</li>
<li>風機底座依核可避震計算安裝彈簧避震器與限位裝置（Snubber），進出風口使用耐蝕彈性軟接頭（如 PTFE 包覆）隔離振動。</li>
</ul>
<div class="call hold"><b>塗層與 FRP 內襯檢查點（Hold Point）</b>風管封閉對接前，須檢查內壁塗層/耐蝕層無刮傷、剝落或樹脂未固化現象，並拍照留存紀錄。</div>
</section>

<section><h3>風管洩漏測試（Leak Test）</h3>
<p>有毒、腐蝕性或 VOC 排氣風管在接通機台及進行保溫前，必須完成分段氣密洩漏測試。</p>
<ul class="chk">
<li>依 SMACNA《HVAC Air Duct Leakage Test Manual》或案場規範設定測試壓力（一般正壓或負壓測試，常見取系統設計壓力之 1.2–1.5 倍或指定 Pa 數）</li>
<li>量測單位面積漏風量低於規範允許上限（高危化學或 VEX 風管常要求近乎零洩漏或極嚴格洩漏等級）</li>
<li>針對所有法蘭接縫、焊道、盲板及檢修口進行肥皂水或煙霧（Smoke）輔助檢漏</li>
<li>測試不合格處須洩壓修補後重測，嚴禁用矽利康（Silicone）臨時塗抹充數（會被酸鹼或溶劑腐蝕剝落）</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>用矽利康修補漏風縫隙</td><td>受酸鹼或溶劑侵蝕脫落，造成日後毒氣外洩</td></tr>
<tr><td>排液管未設水封或水封高度不足</td><td>水封被負壓抽乾，空氣倒灌或異味/酸氣外洩</td></tr>
<tr><td>塑膠風管未留伸縮空間或吊架過疏</td><td>熱脹冷縮導致管段變形、法蘭拉裂漏氣</td></tr>
<tr><td>VEX 風管法蘭未裝導電跨接線</td><td>靜電累積產生放電火花風險</td></tr>
<tr><td>取壓孔裝在彎頭內側或風門正後方</td><td>靜壓訊號劇烈震盪，導致 VFD 追逐（Hunting）</td></tr>
</tbody></table></div>
<p class="src">出處：SMACNA《Thermoplastic Duct (PVC) Construction Manual》、《Thermoset FRP Duct Construction Manual》與《HVAC Air Duct Leakage Test Manual》；ACGIH《Industrial Ventilation》。坡度與測試倍數為工程經驗值，依案場規範。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能曲線測試（AMCA 210）、動平衡測試、材料耐蝕與阻燃報告核對</td><td>風機廠，業主 / CxA 審查報告或見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>風機轉向、葉輪間隙、風管塗層與材質標籤確認、風管氣密測試</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機點動、轉向、電流、軸承溫度、振動量測、隔離風門開關行程</td><td>承包商 + 廠商技師，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>主管定靜壓 PID 調諧、N+1 備援切換時間與靜壓波動測試、TAB 風量平衡</td><td>TAB 機構 + 自控廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>模擬斷電復電、洗滌塔/RTO 連動跳脫、無塵室排氣與 MAU 壓差聯動測試</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>試車前條件（Pre-start）</h3>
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
<ol class="flow">
<li><b>點動確認</b>短暫啟動馬達確認葉輪旋轉方向與殼體標示一致（離心風機反轉仍有部分風量但效率極低且電流異常）</li>
<li><b>空載至負載運轉</b>逐步開啟風門或升頻至設計轉速，監測三相電流、軸承振動（參考 ISO 10816 / 20816 限值）與軸承溫升</li>
<li><b>主管靜壓設定</b>調整 VFD PID 參數，使主管靜壓在無劇烈震盪下穩定維持設計負壓值</li>
<li><b>支管風量平衡（TAB）</b>依設計風量調整各機台 POC 手動/自動風門，量測方法採皮託管（Pitot Tube）等面積網格法或經校正之流量計</li>
<li><b>二次復核</b>所有支管調好後重新量測主管總風量與風機操作點，記錄於 TAB 報告</li>
</ol>
</section>

<section><h3>系統功能測試（L4 / L5）</h3>
<ul class="chk">
<li><b>N+1 自動切換測試</b>：手動模擬運轉中風機跳脫（斷電或故障訊號），驗證備援風機自動啟動、隔離風門連動開啟，且主管靜壓偏離與恢復時間符合規格</li>
<li><b>變動負載測試</b>：快速關閉或開啟 20–30% 模擬機台支管風門，檢核主管靜壓超調（Overshoot）不影響其餘支管穩定</li>
<li><b>與 MAU / 壓差連動</b>：當排氣風量大幅變化或跳機時，確認無塵室 <a href="#pressure">壓差控制</a> 系統能及時調整而不使潔淨室轉負壓</li>
<li><b>緊急排氣（如適用）</b>：接收氣體偵測警報時，排氣系統切至最高風量或緊急模式之連鎖確認</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>支管與總風量</dt><dd>一般 TAB 容許誤差常見設計值 ±10% 以內，關鍵機台依製程設備規格 <span class="tag">常見規格</span></dd>
<dt>主管靜壓穩定度</dt><dd>穩態波動常見 ±25 Pa 以內，單機切換時瞬間壓降不可觸發機台低壓警報 <span class="tag">依案場</span></dd>
<dt>風機振動與噪音</dt><dd>振動速率符合 ISO 10816 / AMCA 204 對應等級；噪音符合廠區環境規範</dd>
<dt>交付文件</dt><dd>風管洩漏測試報告、風機試車紀錄、TAB 風量平衡報告書、L4/L5 功能測試簽認表</dd>
</dl>
<p class="src">出處：NEBB《Procedural Standards for Testing, Adjusting, and Balancing of Environmental Systems》；AMCA 210 / 204；ASHRAE Guideline 0。誤差與波動值為常見規格，依案場要求為準。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常運轉監控與趨勢指標</h3>
<p>排氣系統一旦停擺將導致全線製程機台停機甚至人員安全風險，日常應透過 BMS/FMCS 持續監看以下趨勢：</p>
<ul>
<li><b>VFD 輸出頻率與電流對比</b>：在機台開機數量未變時，若頻率與電流持續爬升，代表下游洗滌塔堵塞或風管內部結晶積垢。</li>
<li><b>主管靜壓趨勢</b>：觀察不同時間點的主管靜壓曲線，若出現鋸齒狀大幅震盪，可能為 PID 參數失調、取壓管積水或風門故障。</li>
<li><b>風機軸承振動與溫度</b>：定期比對基準值，葉輪積垢（酸鹼結晶）是造成排氣風機不平衡振動的最常見原因。</li>
</ul>
</section>

<section><h3>定期保養週期表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>檢查主管靜壓、VFD 頻率與電流、備援機狀態、風機有無異音或漏氣異味</td></tr>
<tr><td>每月</td><td>檢查低點排液水封水位（防乾涸）、清潔靜壓取壓管濾網/集水杯、確認皮帶張力（如為皮帶傳動）</td></tr>
<tr><td>每季</td><td>手動測試備援風機輪替運轉、檢查隔離風門開閉靈敏度與密封條、量測馬達與軸承振動</td></tr>
<tr><td>半年 / 每年</td><td>停機檢視風機葉輪與殼體腐蝕/結垢並清洗、校驗靜壓傳送器、檢查 VEX 接地跨接線完整性</td></tr>
</tbody></table></div>
<p>以上為一般經驗週期 <span class="tag">經驗值</span>，接觸高結晶或高腐蝕氣體之風機應依實際積垢速度縮短清垢週期。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>主管負壓不足（偏正）</b></td><td>洗滌塔/過濾器堵塞、風機皮帶打滑或斷裂、大量檢修口/水封漏氣、機台新增超載</td><td>VFD 頻率是否已達上限、末端設備壓降、低點水封有無乾涸</td></tr>
<tr><td><b>風機劇烈振動</b></td><td>葉輪不均勻結垢/結晶、葉輪腐蝕破損、避震器或地腳螺栓鬆動</td><td>停機鎖定後開檢修口檢查葉輪積垢與動平衡</td></tr>
<tr><td><b>靜壓震盪不穩</b></td><td>取壓管積液堵塞、PID 反應過快、某台電動風門卡滯反覆修正</td><td>吹掃或排空取壓管、檢查風門反饋開度與實際位置</td></tr>
<tr><td><b>風機切換時靜壓掉太深</b></td><td>備援風機加速時間過長、隔離風門開啟太慢、逆止風門卡死</td><td>調整風門開啟與 VFD 加速同步時序（先開風門再升頻或預轉）</td></tr>
<tr><td><b>機台端有異味/酸氣逸散</b></td><td>POC 接頭漏氣、排氣支管結晶半堵造成局部正壓、風管焊道腐蝕穿孔</td><td>使用檢漏試紙或氣體偵測器沿支管法蘭與焊道巡檢</td></tr>
</tbody></table></div>
</section>

<section><h3>清洗與維修安全注意事項</h3>
<div class="call warn"><b>進入或開啟化學排氣管路前</b>必須執行嚴格的 LOTO（上鎖掛牌）、通風換氣與氣體濃度確認（O₂、毒氣、LEL），並穿戴對應化學防護裝備（耐酸鹼防護服、面罩、呼吸防護）。</div>
<ul>
<li>清洗含氟化氫（HF）或強酸之風機葉輪時，殘液須排入對應酸性廢水系統，嚴禁直接沖入一般雨水或生活污水管。</li>
<li>進行 VEX 系統風管焊接或切割修補前，須先以氮氣或大量空氣吹掃置換並檢測 LEL = 0% 後才可動火。</li>
</ul>
</section>

<section><h3>備援輪替與產線停機操作</h3>
<ul>
<li>備援風機不可長期閒置，應定期（如每月）執行無擾動切換輪替，確保軸承潤滑與風門機構正常。</li>
<li>產線歲修停機時，不可任意全關所有製程排氣後仍維持高負壓，應同步調降主管靜壓設定或開啟設計旁通，並同步調整 <a href="#mau">MAU</a> 送風量以維持潔淨室微正壓。</li>
</ul>
<p class="src">出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」；ACGIH《Industrial Ventilation》；職業安全衛生相關通風與局限空間作業規範通則。保養週期為工程經驗值，依原廠 IOM 與廠務規定為準。</p>
</section>`
});
