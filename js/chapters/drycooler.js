/* 模組：乾式冷卻器（Dry Cooler）— 顯熱排熱、ITD / Approach、乙二醇防凍、與冷卻水塔比較 */
HV.mod({id:'drycooler',links:['tower','cdu','hex'],concepts:['approach','itd','glycol'],sys:'reject',dom:['dc'],order:62,name:'乾式冷卻器（Dry Cooler）',short:'乾式冷卻器',desc:'只靠顯熱把熱排到大氣，極限是外氣乾球；零水耗、佔地大，適合液冷高溫水',
html:`<div class="band">
<div class="intro">
<div><h2>乾式冷卻器：只有顯熱，極限是外氣乾球</h2>
<p>流體在鰭片盤管內流動，風扇把外氣吹過鰭片，熱量全部以顯熱交給空氣，沒有蒸發、沒有水耗。代價是出水溫度只能逼近<b>外氣乾球</b>，而夏季設計乾球常比設計濕球高 5–10 K（潮濕地區小、乾燥地區大）<span class="tag">經驗值</span>，所以乾式冷卻器只適合供水溫度夠高的系統，例如液冷 FWS（W32–W45）或自然冷卻預冷段。調整外氣、負載、風扇與設計 Approach，看出水溫度能不能滿足供水需求。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="dry-fl"><button data-f="w" aria-pressed="true">以水選型、灌水</button><button data-f="pg" aria-pressed="false">以水選型、改灌 PG25</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>出水只能逼近外氣乾球</b>乾式冷卻器沒有蒸發，出水溫度 ＝ 外氣乾球 ＋ Approach。夏天乾球比濕球高 5–10 K，所以只適合供水溫度夠高的系統，例如液冷 W32–W45。</div>
  <div><b>Approach 越小，設備越大</b>Approach 從 8 K 壓到 5 K，盤管面積約要 1.6 倍。再壓到 4 K 以下就不划算，應改用絕熱預冷或冷卻水塔。</div>
  <div><b>灌乙二醇要用溶液重算</b>PG/EG 比熱較低、黏度較高，換熱能力和泵浦揚程都會變。選型報告一定要用實際溶液和濃度，不能用水的物性。</div>
</div>
<div class="work">
<div>
<div class="chartbox"><div class="scroll"><svg id="dry-pc" class="lad" viewBox="0 0 640 320" role="img" aria-label="乾式冷卻器出水溫度與外氣乾球關係"></svg></div>
<p class="hint">性能曲線：目前負載下，供水（出水）溫度隨外氣乾球變化；三條線為風扇 100 / 60 / 30%。紅點為目前狀態，綠色虛線為供水需求。出水溫度與乾球大致平行上移，所以「出水 − 乾球」就是這台設備在這個負載與風量下的 Approach。</p></div>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg id="dry-ua" class="lad" viewBox="0 0 640 280" role="img" aria-label="設計 Approach 與所需換熱面積"></svg></div>
<p class="hint">設計 Approach 與所需換熱面積（以 Approach 8 K 為 1.0，同 Range、同風量比）。Approach 越小，面積與台數上升越快；這就是乾式冷卻器佔地大的原因。</p></div>
</div>
<div class="card">
<div class="grp"><h4>外氣與負載</h4>
<label class="sl"><span class="r"><span>外氣乾球 DB</span><output id="dry-o1"></output></span><input type="range" id="dry-db" min="-5" max="45" step="0.5" value="35"></label>
<label class="sl"><span class="r"><span>排熱負載（設計 = 100%）</span><output id="dry-o2"></output></span><input type="range" id="dry-ld" min="20" max="120" step="1" value="100"></label>
<label class="sl"><span class="r"><span>風扇轉速（EC / VFD）</span><output id="dry-o3"></output></span><input type="range" id="dry-fan" min="20" max="100" step="1" value="100"></label>
</div>
<div class="grp"><h4>設計條件</h4>
<label class="sl"><span class="r"><span>設計外氣乾球</span><output id="dry-o4"></output></span><input type="range" id="dry-dbd" min="28" max="45" step="0.5" value="35"></label>
<label class="sl"><span class="r"><span>設計 Approach（出水 − 乾球）</span><output id="dry-o5"></output></span><input type="range" id="dry-ad" min="3" max="15" step="0.5" value="5"></label>
<label class="sl"><span class="r"><span>流體溫差 Range</span><output id="dry-o6"></output></span><input type="range" id="dry-rg" min="4" max="15" step="0.5" value="10"></label>
<label class="sl"><span class="r"><span>供水需求（FWS 供水上限）</span><output id="dry-o7"></output></span><input type="range" id="dry-sp" min="20" max="50" step="0.5" value="40"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-dry="35,100,100,35,5,10,40">W40 夏季設計（剛好達標）</button><button class="chip" data-dry="35,100,100,35,5,10,32">W32 夏季（不足）</button><button class="chip" data-dry="24,90,55,35,5,10,40">過渡季降頻</button><button class="chip" data-dry="12,60,30,35,5,10,40">冬季低載</button></div>
</div>
<div class="grp"><h4>計算結果</h4><div id="dry-res"></div></div>
</div>
</div>
<p class="note">模型：交叉流 ε-NTU（兩側不混合），以設計點校正 UA；空氣側主導換熱，UA 以風量的 0.6 次方示意，設計點空氣熱容量流率取流體的 1.25 倍。改灌 PG25 時以 ρ·cp × 0.96、UA × 0.9 示意（<span class="tag est">⚠ 推測</span>，實際降額依型錄以實際流體重新選型）。只用來看趨勢，不能取代原廠選型軟體。</p>

<div class="sec">
<h3>算一次給你看：W40 液冷系統、夏季設計點</h3>
<p class="lead">用上方計算機的預設值（W40 夏季設計）。</p>
<div class="doc">
<ol class="flow">
<li><b>條件</b>設計外氣乾球 35 °C、供水上限 40 °C、流體溫差 Range 10 K。</li>
<li><b>出水</b>出水 ＝ 乾球 35 ＋ Approach 5 ＝ <b>40.0 °C</b>，剛好等於供水上限，餘裕 0 K。</li>
<li><b>進水與 ITD</b>回水 ＝ 40 ＋ 10 ＝ 50 °C；ITD ＝ 50 − 35 ＝ <b>15 K</b>。型錄能力一定要對這個 ITD 看。</li>
<li><b>面積代價</b>Approach 5 K 的盤管面積約是 8 K 的 <b>1.61 倍</b>；如果放寬到 6 K，只要 1.34 倍，但出水會變 41 °C，超過 W40。</li>
<li><b>全速上限</b>滿載全速時，這台設備單獨能撐到乾球約 <b>35 °C</b>；更熱的日子要靠絕熱預冷、補充冷源或多一台。</li>
</ol>
<div class="call warn"><b>按「W32 夏季（不足）」看看</b>同一台設備出水還是 40 °C，比 W32 的上限高 8 K。全速只能撐到乾球約 27 °C，台灣夏天大部分時間都不夠，W32 系統不能只靠乾式冷卻器。</div>
<div class="call ok"><b>按「過渡季降頻」和「冬季低載」</b>乾球 24 °C、風扇 55% 時，出水 33.7 °C，還有 6.3 K 餘裕，風扇耗電只剩約 17%。冬天 12 °C、風扇 30% 就夠，耗電約 3%。乾式冷卻器的省電來自一年大部分時間能降速。</div>
</div>
</div>

<div class="sec">
<h3>構造：V 型與平放型</h3>
<div class="grid2tw">
<div class="chartbox"><svg viewBox="0 0 440 300" class="lad" id="dry-x-v" role="img" aria-label="V 型乾式冷卻器剖面"></svg></div>
<div class="chartbox"><svg viewBox="0 0 440 300" class="lad" id="dry-x-f" role="img" aria-label="平放型乾式冷卻器剖面"></svg></div>
</div>
<div class="scroll" style="margin-top:14px"><table class="stack">
<thead><tr><th>項目</th><th>V 型（V-block）</th><th>平放型（水平盤管、立式出風）</th></tr></thead>
<tbody>
<tr><td><b>盤管配置</b></td><td>兩片盤管斜放成 V 字，空氣從兩側吸入、上方風扇排出</td><td>盤管水平放置，空氣由下往上穿過，風扇在盤管上方</td></tr>
<tr><td><b>單位佔地能力</b></td><td>盤管面積 / 佔地面積較大，同能力佔地較小</td><td>佔地較大，適合屋頂面積充裕的案場</td></tr>
<tr><td><b>高度與載重</b></td><td>較高、單位面積載重較大</td><td>較低矮，載重分散</td></tr>
<tr><td><b>進風條件</b></td><td>側邊進風，機組間距與牆面距離影響大（熱回流）</td><td>底部進風，需要足夠的架高或底部淨空</td></tr>
<tr><td><b>加裝絕熱預冷</b></td><td>濕簾容易掛在兩側進風面，絕熱冷卻器多為此型</td><td>可加噴霧，濕簾配置較困難</td></tr>
<tr><td><b>清洗</b></td><td>兩側進風面可從外側清洗，V 內側較難</td><td>底面清洗需要架高空間</td></tr>
</tbody></table></div>
<p class="note">比較為一般性描述，各廠構造差異大，尺寸、重量、能力以送審型錄為準。</p>
</div>

<div class="sec">
<h3>看懂乾式冷卻器的七個名詞</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>ITD 初始溫差</h4><div class="dir">流體進口溫度 − 進風乾球</div><p>乾式冷卻器能力的驅動力。流量與風量固定時，有效度 ε 不變，能力約與 ITD 成正比：Q ≈ ε · C<sub>min</sub> · ITD。型錄能力一定要寫是在哪個 ITD 下。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>Approach 逼近溫度</h4><div class="dir">流體出口溫度 − 進風乾球</div><p>代表盤管大小。乾式冷卻器常見 5–10 K <span class="tag">經驗值</span>，比冷卻水塔的 3–5 K 大；壓到 3–4 K 需要的面積大約是 8 K 的 2–3 倍（見上方圖）。</p></div>
<div class="lc" style="--c:var(--h)"><h4>Range 流體溫差</h4><div class="dir">進口 − 出口</div><p>由負載與流量決定：Range = Q / (ṁ · cp)。液冷 FWS 常用 8–12 K <span class="tag">依案場</span>；Range 越大，流量越小、泵耗越低，但 ITD 不變時平均溫差下降。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>設計乾球溫度</h4><div class="dir">決定設備大小的外氣條件</div><p>乾式冷卻器只看乾球。ASHRAE 氣象資料的 0.4% 值適合一般空調；關鍵負載常用 n = 20 年極值，再加屋頂熱回流修正。採用哪一個要寫在設計條件。</p></div>
<div class="lc" style="--c:var(--v)"><h4>ε-NTU 有效度</h4><div class="dir">ε = 實際換熱 / 最大可能換熱</div><p>以流體側為 C<sub>min</sub> 時 ε = Range / ITD。NTU = UA / C<sub>min</sub>，盤管排數、鰭片間距與面風速決定 UA；空氣側熱阻佔大部分。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>EC 風扇</h4><div class="dir">電子換相直流無刷馬達</div><p>每顆風扇各自調速，部分負載效率高；風扇功率約與轉速三次方成正比（相似定律），所以「多台低速」比「少台高速」省電。失效時單顆風扇停止，其餘可補償。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>鰭片與管材</h4><div class="dir">銅管鋁鰭片為主</div><p>鰭片間距小、排數多，UA 大但風阻大、易堵；沿海或工業區要考慮鍍膜鰭片或耐蝕材質。鰭片間距與塗層在規格書寫明 <span class="tag">依案場</span>。</p></div>
</div></div>

<div class="sec">
<h3>乙二醇防凍：EG 與 PG 不能用水的物性</h3>
<p>乾式冷卻器盤管放在室外，冬季可能低於 0 °C 的地區、或停機時無法洩空的系統，必須用乙二醇水溶液（或停機自動洩水）。台灣平地多數案場不會結凍，但液冷 TCS 常用 PG25 是為了<b>抑菌與相容性</b>，不完全是防凍。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>乙二醇 EG</th><th>丙二醇 PG</th></tr></thead>
<tbody>
<tr><td><b>凍結點（質量濃度，約）</b></td><td>20%：約 −8 °C；30%：約 −14 °C；40%：約 −23 °C</td><td>20%：約 −7 °C；30%：約 −13 °C；40%：約 −21 °C</td></tr>
<tr><td><b>毒性</b></td><td>有毒，不可用於可能接觸飲用水或食品的系統</td><td>低毒性，液冷 TCS、食品業常用</td></tr>
<tr><td><b>黏度</b></td><td>高於水</td><td>高於 EG，低溫時更明顯</td></tr>
<tr><td><b>換熱</b></td><td colspan="2">比熱與導熱係數低於水、黏度高 → 管內對流係數下降、同負載需要較大流量，乾式冷卻器能力需降額</td></tr>
<tr><td><b>泵耗</b></td><td colspan="2">流量增加加上黏度增加 → 管路與盤管壓降上升；泵浦曲線要用溶液物性修正</td></tr>
<tr><td><b>濃度標示</b></td><td colspan="2">「PG25」要寫清楚是<b>質量</b>還是<b>體積</b>百分比，兩者凍點不同；送審選型報告的濃度需與規格一致</td></tr>
</tbody></table></div>
<p class="note">凍結點為約值 <span class="tag">經驗值</span>，設計時以 ASHRAE Handbook—Fundamentals「Physical Properties of Secondary Coolants (Brines)」表或流體廠商資料查表，並註明溫度與濃度。濃度選擇一般取「最低設計溫度再低約 3–5 K」<span class="tag">經驗值</span>，濃度太高只會增加泵耗與降低換熱。</p>
</div>

<div class="sec">
<h3>與冷卻水塔、絕熱冷卻器比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>乾式冷卻器</th><th>絕熱冷卻器</th><th>冷卻水塔（開放 / 密閉）</th></tr></thead>
<tbody>
<tr><td><b>理論極限</b></td><td>外氣乾球</td><td>濕式運轉時趨近濕球（受飽和效率限制）；乾式運轉時為乾球</td><td>外氣濕球</td></tr>
<tr><td><b>常見 Approach</b></td><td>5–10 K（對乾球）</td><td>濕式時對預冷後溫度約同乾式</td><td>3–5 K（對濕球）</td></tr>
<tr><td><b>水耗</b></td><td>零（只有清洗用水）</td><td>只在高溫時段用水；全年水耗遠低於水塔</td><td>全年蒸發 + 排放，最大</td></tr>
<tr><td><b>風扇耗電</b></td><td>最大（風量大）</td><td>濕式時可降速；乾式時同乾式冷卻器</td><td>最小</td></tr>
<tr><td><b>佔地 / 載重</b></td><td>最大</td><td>大（比乾式小一些）</td><td>最小</td></tr>
<tr><td><b>水質與菌類</b></td><td>無</td><td>濕簾 / 噴霧需管理，退伍軍人菌風險</td><td>需完整水處理與菌類管理</td></tr>
<tr><td><b>適合</b></td><td>液冷高溫水、寒冷或缺水地區</td><td>缺水地區、夏季短暫高溫的液冷系統</td><td>冰水機冷凝、低供水溫度系統</td></tr>
</tbody></table></div>
<p class="note">比較為定性描述；水耗與電耗的取捨要用案場逐時氣象計算全年 WUE 與 PUE，詳見 <a href="#adiabatic">絕熱冷卻器</a>、<a href="#tower">冷卻水塔</a>。</p>
</div>

<div class="sec">
<h3>全年可用時數與控制</h3>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>可單獨運轉的乾球上限</h4><p>在滿載、全速下，出水溫度 ≈ 乾球 + Approach。所以「供水上限 − Approach」就是乾式冷卻器能單獨滿足的最高乾球。拿案場逐時氣象（8,760 小時）去數低於這個溫度的時數，就是全年可用時數；高於的時數要靠絕熱預冷、補充冰水機或冷卻水塔。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>風扇控制</h4><p>以供水溫度為控制目標調整所有風扇同步轉速，不要以台數開關為主。低溫時可降到最低轉速並停部分風扇；外氣很低時流體可能過冷，要有旁通或風扇最低轉速保護，避免供水低於 CDU 的露點下限。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>防凍與低溫</h4><p>可能結凍的地區：乙二醇濃度、停機時的低流量循環或自動洩水二選一。水系統（非溶液）停機時，盤管最先結凍的是迴流彎頭與低流速管排；洩水要能完全排空，不然一個冬天就爆管。</p></div>
</div></div>

<div class="sec">
<h3>配置要點</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>熱風回流</h4><p>乾式冷卻器排風溫度高於外氣（溫升 = 排熱量 / 空氣熱容量流率，依選型而定），被吸回進風口時，等於設計乾球直接被抬高。多台並排、圍牆內、屋頂有機房排風時影響最明顯，大型案場常需 CFD 檢討並在選型時加上進風溫度修正。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>噪音</h4><p>風扇數量多，是屋頂噪音的主要來源。夜間、周界噪音管制要用聲功率位準（依 ISO 3744 / 3746 等方法量測）計算到邊界；低噪音風扇、降速運轉與隔音屏是常見對策，隔音屏要同時檢討對進風的影響。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>佔地與載重</h4><p>同排熱量下，乾式冷卻器佔地遠大於冷卻水塔，屋頂面積常是能否採用的決定因素。結構要檢討運轉重量、風載、耐震與維修通道；機組之間與牆面的最小距離依原廠配置指引。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先定供水上限，再用含熱回流修正的設計乾球算 Approach；Approach 低於 5 K 就評估絕熱預冷或水塔；用實際溶液選型</td><td><a href="#drycooler/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>進風乾球要含熱回流修正；溶液種類濃度和壓降要回饋泵浦；噪音要算全場和夜間；要有部分負載表</td><td><a href="#drycooler/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>用展開梁吊裝、不碰鰭片；保壓歸零先問原廠；管架電纜架不能擋進風面；溶液迴路不用鍍鋅管</td><td><a href="#drycooler/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>逐顆 EC 風扇驗轉向和通訊；各台水量先平衡；實測工況換算回設計點比對選型報告</td><td><a href="#drycooler/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>同工況 Approach 變大或風扇轉速變高就該洗鰭片；逆氣流低壓沖洗；補液量增加要查洩漏</td><td><a href="#drycooler/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>設計乾球 35 °C、供水上限 32 °C，乾式冷卻器能單獨滿足嗎？</p><div>不能。出水最低也要乾球加 Approach，至少約 40 °C；要靠絕熱預冷、冷卻水塔或補充冷源。</div></div>
<div class="recall"><p>選型報告的進風乾球直接用氣象站的 35 °C，有什麼問題？</p><div>屋頂機組之間有熱回流，實際進風會比氣象值高（設計選型分頁的例題加了 +1 K）。沒加修正，夏天就會超溫。</div></div>
<div class="recall"><p>系統灌 PG25，選型卻用水的物性，會發生什麼？</p><div>溶液比熱較低、黏度較高，換熱能力下降、壓降變大。出水會比報告高，泵浦揚程也可能不夠。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>出水 ＝ 外氣乾球 ＋ Approach，沒有濕球可以靠。</li>
<li>能力和 ITD 成正比，型錄要看在哪個 ITD 下。</li>
<li>Approach 壓得越小，盤管面積增加越快。</li>
<li>乙二醇溶液要用實際物性重算換熱和泵浦。</li>
<li>進風乾球要加熱回流修正，噪音要算全場。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const eps=(N,Cr)=>1-Math.exp(Math.pow(N,0.22)/Cr*(Math.exp(-Cr*Math.pow(N,0.78))-1));
const ntuFor=(e,Cr)=>{let lo=1e-4,hi=60;if(eps(hi,Cr)<e)return Infinity;for(let i=0;i<70;i++){const m=(lo+hi)/2;if(eps(m,Cr)<e)lo=m;else hi=m}return (lo+hi)/2};
const AR=1.25,CRd=1/AR,FL={w:{rc:1,ua:1},pg:{rc:.96,ua:.9}};
let fk='w';
const ntuD=(R,A)=>ntuFor(R/(R+A),CRd);
function solve(db,L,fan,R,Ad){ // returns {tin,tout,A,e}；以設計 Range 歸一化：設計 Q = 1、Cf = 1/R
  const fl=FL[fk],Cf=fl.rc/R,Ca=AR/R*fan,UA=ntuD(R,Ad)/R*Math.pow(fan,.6)*fl.ua;
  const Cmin=Math.min(Cf,Ca),Cmax=Math.max(Cf,Ca),e=eps(UA/Cmin,Cmin/Cmax);
  const tin=db+L/(e*Cmin),tout=tin-L/Cf;return{tin,tout,A:tout-db,e,R:L/Cf}}
function run(){
  const db=+$('dry-db').value,ld=+$('dry-ld').value,fan=+$('dry-fan').value,dbd=+$('dry-dbd').value,ad=+$('dry-ad').value,rg=+$('dry-rg').value,sp=+$('dry-sp').value;
  out('dry-o1',f(db)+' °C');out('dry-o2',ld+' %');out('dry-o3',fan+' %');out('dry-o4',f(dbd)+' °C');out('dry-o5',f(ad)+' K');out('dry-o6',f(rg)+' K');out('dry-o7',f(sp)+' °C');
  const L=ld/100,r=solve(db,L,fan/100,rg,ad),full=solve(0,L,1,rg,ad),dbMax=sp-full.A;
  const area=ntuD(rg,ad)/ntuD(rg,8),fanP=(fan/100)**3*100,dsn=solve(dbd,1,1,rg,ad);
  let msg;
  if(r.tout>sp+0.05)msg=`<div class="alert bad">出水 ${f(r.tout)} °C 高於供水上限 ${f(sp)} °C。${fan<100?'先把風扇升到全速；':''}全速下本負載可單獨滿足的乾球上限約 ${f(dbMax)} °C，高於此溫度要靠絕熱預冷、補充冷源或加大設備。</div>`;
  else if(r.tout<sp-8)msg=`<div class="alert mid">出水只有 ${f(r.tout)} °C，遠低於供水需求。應降風扇轉速或旁通，並確認供水不低於 CDU / 盤管的露點與最低溫度限制。</div>`;
  else msg=`<div class="alert ok">出水 ${f(r.tout)} °C 可滿足供水上限 ${f(sp)} °C，餘裕 ${f(sp-r.tout)} K。</div>`;
  $('dry-res').innerHTML=ro([['出水（供水）',f(r.tout),'°C'],['Approach',f(r.A),'K']])+kv([['進水（回水）',f(r.tin),'°C'],['ITD',f(r.tin-db),'K'],['Range',f(r.R),'K'],['有效度 ε',f(r.e,2),''],['設計點出水（設計乾球、滿載、全速）',f(dsn.tout),'°C'],['全速可單獨滿足的乾球上限',f(dbMax),'°C'],['相對換熱面積（Approach 8 K = 1.0）',f(area,2),'×'],['風扇耗電（相對全速）',f(fanP,0),'%']])+
   (fk==='pg'?`<p class="note">以水選型的同一台設備改灌 PG25：流量不變時 ρ·cp 下降、Range 變大，管內換熱變差，Approach 增加約 ${f(solve(dbd,1,1,rg,ad).A-ad)} K（示意）。送審時要求以實際流體與濃度選型。</p>`:'')+msg;
  drawPc(L,rg,ad,db,r.tout,sp);drawUa(rg,ad);
}
function drawPc(L,R,Ad,dbNow,toNow,sp){
  const x0=60,x1=560,y0=270,y1=20,t0=-5,t1=45,T0=0,T1=60,X=t=>x0+(t-t0)/(t1-t0)*(x1-x0),Y=t=>y0-(Math.max(T0,Math.min(T1,t))-T0)/(T1-T0)*(y0-y1);
  let s='';
  for(let t=t0;t<=t1;t+=5)s+=`<line x1="${X(t)}" x2="${X(t)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(t)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${t}</text>`;
  for(let t=T0;t<=T1;t+=10)s+=`<line x1="${x0}" x2="${x1}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${t}</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">外氣乾球 (°C)</text><text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">出水溫度 (°C)</text>`;
  s+=`<path d="M${X(t0)} ${Y(t0)}L${X(t1)} ${Y(t1)}" stroke="var(--h)" stroke-dasharray="5 4" fill="none"/><text x="${X(30)}" y="${Y(30)+20}" font-size="12" fill="var(--h)">出水 = 乾球（不可能達到）</text>`;
  for(const [fn,c,l] of [[1,'var(--brand)','風扇 100%'],[.6,'var(--v)','60%'],[.3,'var(--mix)','30%']]){const p=[];for(let w=t0;w<=t1;w+=1)p.push([X(w),Y(solve(w,L,fn,R,Ad).tout)]);
    const lp=p.find(q=>q[1]<=y1+2)||p[p.length-1];
    s+=`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${fn===1?2.6:1.8}"/><text x="${Math.min(lp[0]+4,x1-40)}" y="${lp[1]+14}" font-size="11.5" font-weight="600" fill="${c}">${l}</text>`}
  const fan=+$('dry-fan').value/100;if(fan!==1&&fan!==.6&&fan!==.3){const p=[];for(let w=t0;w<=t1;w+=1)p.push([X(w),Y(solve(w,L,fan,R,Ad).tout)]);s+=`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--hot)" stroke-width="1.6" stroke-dasharray="4 3"/>`}
  s+=`<line x1="${x0}" x2="${x1}" y1="${Y(sp)}" y2="${Y(sp)}" stroke="var(--ok)" stroke-dasharray="6 4" stroke-width="1.8"/><text x="${x0+6}" y="${Y(sp)-6}" font-size="12" font-weight="600" fill="var(--ok)">供水上限 ${f(sp)} °C</text>`;
  const dbMax=sp-solve(0,L,1,R,Ad).A;if(dbMax>t0&&dbMax<t1)s+=`<line x1="${X(dbMax)}" x2="${X(dbMax)}" y1="${y1}" y2="${y0}" stroke="var(--ok)" stroke-dasharray="2 4"/><text x="${X(dbMax)-4}" y="${y0-8}" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--ok)">全速可單獨運轉 ≤ ${f(dbMax)} °C</text>`;
  s+=`<circle cx="${X(dbNow)}" cy="${Y(toNow)}" r="7" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/>`;
  $('dry-pc').innerHTML=s;
}
function drawUa(R,Ad){
  const x0=60,x1=580,y0=230,y1=20,a0=3,a1=15,v1=3.5,X=a=>x0+(a-a0)/(a1-a0)*(x1-x0),Y=v=>y0-Math.min(v,v1)/v1*(y0-y1);
  let s='';const base=ntuD(R,8);
  for(let a=a0;a<=a1;a+=1)s+=`<line x1="${X(a)}" x2="${X(a)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(a)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${a}</text>`;
  for(let v=0;v<=v1;v+=.5)s+=`<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${f(v)}</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">設計 Approach (K)</text><text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">相對面積</text>`;
  const p=[];for(let a=a0;a<=a1+.01;a+=.25)p.push([X(a),Y(ntuD(R,a)/base)]);
  s+=`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="var(--brand)" stroke-width="2.6"/>`;
  s+=`<rect x="${X(5)}" y="${y1}" width="${X(10)-X(5)}" height="${y0-y1}" fill="var(--ok)" fill-opacity=".08"/><text x="${(X(5)+X(10))/2}" y="${y1+16}" text-anchor="middle" font-size="12" fill="var(--ok)" font-weight="600">常見選型範圍 5–10 K</text>`;
  const v=ntuD(R,Ad)/base;s+=`<circle cx="${X(Ad)}" cy="${Y(v)}" r="7" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/><text x="${X(Ad)+10}" y="${Y(v)-10}" font-size="12.5" font-weight="700" fill="var(--hot)" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${f(Ad)} K → ${f(v,2)}×</text>`;
  $('dry-ua').innerHTML=s;
}
function xsec(){
  const fanTop=(cx)=>`<ellipse cx="${cx}" cy="40" rx="34" ry="8" fill="var(--mute)"/><path d="M${cx-10} 28l10-14 10 14" fill="none" stroke="var(--hot)" stroke-width="3"/>`;
  const V=`<rect x="70" y="40" width="300" height="190" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>${fanTop(150)}${fanTop(290)}
  <text x="250" y="20" font-size="12" fill="var(--hot)" font-weight="600" text-anchor="middle">熱空氣向上排出</text>
  <path d="M90 60L210 210" stroke="var(--hot)" stroke-width="12" stroke-linecap="round" opacity=".55"/><path d="M350 60L230 210" stroke="var(--hot)" stroke-width="12" stroke-linecap="round" opacity=".55"/>
  ${[0,1,2,3,4,5,6].map(i=>`<path d="M${96+i*16} ${66+i*20}l14 -6M${344-i*16} ${66+i*20}l-14 -6" stroke="var(--ink)" stroke-opacity=".5"/>`).join('')}
  <text x="220" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:5px">V 型鰭片盤管</text>
  <path d="M15 150h50M425 150h-50" stroke="var(--cold)" stroke-width="3"/><path d="M65 150l-9-5v10zM375 150l9-5v10z" fill="var(--cold)"/><text x="14" y="140" font-size="12" fill="var(--cold)" font-weight="600">外氣</text><text x="426" y="140" font-size="12" fill="var(--cold)" font-weight="600" text-anchor="end">外氣</text>
  <rect x="80" y="230" width="20" height="30" fill="var(--mute)"/><rect x="340" y="230" width="20" height="30" fill="var(--mute)"/>
  <text x="220" y="285" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">V 型：兩側進風、佔地小</text>`;
  const F=`<rect x="40" y="90" width="360" height="110" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>${[100,220,340].map(x=>`<ellipse cx="${x}" cy="90" rx="34" ry="8" fill="var(--mute)"/><path d="M${x-10} 78l10-14 10 14" fill="none" stroke="var(--hot)" stroke-width="3"/>`).join('')}
  <text x="220" y="52" font-size="12" fill="var(--hot)" font-weight="600" text-anchor="middle">熱空氣向上排出</text>
  ${[0,1,2].map(r=>`<path d="M60 ${130+r*16}H380" stroke="var(--hot)" stroke-width="8" stroke-linecap="round" opacity=".55"/>`).join('')}
  <text x="220" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:5px">水平鰭片盤管</text>
  ${[100,220,340].map(x=>`<path d="M${x} 262v-50" stroke="var(--cold)" stroke-width="3"/><path d="M${x} 210l-5 9h10z" fill="var(--cold)"/>`).join('')}<text x="40" y="250" font-size="12" fill="var(--cold)" font-weight="600">外氣由下方進入（需架高）</text>
  ${[60,200,360].map(x=>`<rect x="${x}" y="200" width="16" height="62" fill="var(--mute)"/>`).join('')}
  <text x="220" y="290" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">平放型：低矮、佔地大</text>`;
  $('dry-x-v').innerHTML=V;$('dry-x-f').innerHTML=F;
}
const ids=['dry-db','dry-ld','dry-fan','dry-dbd','dry-ad','dry-rg','dry-sp'];
ids.forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-dry]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.dry.split(',');ids.forEach((id,i)=>$(id).value=v[i]);run()}));
$('dry-fl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fk=b.dataset.f;$('dry-fl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});
xsec();run();
}});
HV.concept({id:'itd',name:'ITD 初始溫差',home:'drycooler',desc:'流體進口 − 進風乾球；乾式冷卻器能力約與 ITD 成正比'});
HV.concept({id:'glycol',name:'乙二醇水溶液 EG / PG',home:'drycooler',desc:'防凍與抑菌；比熱低、黏度高，換熱降額、泵耗上升，不可用水的物性'});
