/* 模組：RDHx 背門熱交換器 */
HV.mod({id:'rdhx',links:['cdu','containment','tcs','crah','inrow','chiller','read'],concepts:['dp','dewmargin','roomneutral','backpress'],sys:'liquid',dom:['dc'],order:30,name:'RDHx 背門熱交換器',short:'RDHx',desc:'被動 / 主動背門、露點餘裕、背壓、與 DLC 混合部署的殘熱',
html:`<div class="band">
<div class="intro">
<div><h2>RDHx：把機櫃排氣在門上就冷掉，讓機房「看不到」這櫃的熱</h2>
<p>背門熱交換器（Rear Door Heat Exchanger）把一片水冷盤管裝在機櫃後門，伺服器排出的熱風穿過盤管後直接降溫回到機房。設計目標通常是<b>出風溫度接近機房溫度（室溫中性）</b>；前提是盤管進水溫度一定要高於機房露點，門上不可以結露。</p></div>
<div class="key">Q [kW] = 1.163 × V<sub>水</sub> [m³/h] × ΔT [K]</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>RDHx 是裝在機櫃後面的冷水盤管</b>伺服器排出的熱風先穿過背門的盤管被冷卻，再回到機房。目標是讓出風溫度接近室溫，機房空調幾乎不用再處理這櫃的熱。</div>
  <div><b>水溫是在能力和結露之間取捨</b>進水越冷，排熱越多；但盤管表面低於機房露點就會滴水。所以進水溫度要跟著露點走，並留安全餘裕。</div>
  <div><b>被動門靠伺服器自己的風扇</b>被動門沒有風扇，風量全靠伺服器；型錄能力是在特定風量下測的，一定要用伺服器廠的實際風量重查。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="rd-svg" viewBox="0 0 640 400" role="img" aria-label="RDHx 機櫃側視與溫度"></svg></div>
<p class="hint">機櫃側視圖：左邊機房空氣被伺服器風扇吸入、加熱成熱排氣，穿過後門盤管降溫後回到機房。下方長條是門排走的熱與殘留給機房空調的熱。模型為示意（交叉流 ε-NTU，盤管 UA 與阻力為假設值），實際能力依型錄性能表。</p>
</div>
<div class="card">
<div class="grp"><h4>背門型式</h4>
<div class="seg" id="rd-type"><button data-t="p" aria-pressed="true">被動式（靠伺服器風扇）</button><button data-t="a" aria-pressed="false">主動式（門上風扇）</button></div></div>
<div class="grp"><h4>機櫃與機房</h4>
<label class="sl"><span class="r"><span>機櫃空氣側熱負載</span><output id="rd-o1"></output></span><input type="range" id="rd-q" min="5" max="80" step="1" value="30"></label>
<label class="sl"><span class="r"><span>伺服器總風量</span><output id="rd-o2"></output></span><input type="range" id="rd-va" min="1500" max="14000" step="100" value="6000"></label>
<label class="sl"><span class="r"><span>機房 / 進風溫度</span><output id="rd-o3"></output></span><input type="range" id="rd-tin" min="18" max="32" step="0.5" value="24"></label>
<label class="sl"><span class="r"><span>機房相對濕度</span><output id="rd-o4"></output></span><input type="range" id="rd-rh" min="20" max="75" step="1" value="50"></label></div>
<div class="grp"><h4>水側</h4>
<label class="sl"><span class="r"><span>盤管進水溫度</span><output id="rd-o5"></output></span><input type="range" id="rd-tw" min="8" max="30" step="0.5" value="18"></label>
<label class="sl"><span class="r"><span>每門水流量</span><output id="rd-o6"></output></span><input type="range" id="rd-fw" min="0.5" max="14" step="0.1" value="5"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-rd="p,20,4000,24,50,18,4">被動 20 kW</button><button class="chip" data-rd="a,45,8000,24,50,18,8">主動 45 kW</button><button class="chip" data-rd="p,30,6000,26,60,13,5">進水太冷（結露）</button><button class="chip" data-rd="p,30,6000,24,50,18,1.5">水量不足</button><button class="chip" data-rd="a,20,4500,25,45,20,4">DLC 殘熱 20 kW</button>
</div></div>
<div class="grp"><h4>計算結果</h4><div id="rd-res"></div></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：被動門、每櫃 30 kW</h3>
<p class="lead">用上方計算機的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>伺服器排氣多熱</b>機房進風 24 °C、伺服器風量 6,000 CMH → 排氣約 <b>38.9 °C</b>（溫升 14.9 K，約 118 CFM/kW）。</li>
<li><b>背門能吸走多少</b>進水 18 °C、5 m³/h，盤管效能 ε 約 0.52 → 吸走約 <b>21.8 kW（73%）</b>，門出風約 28.1 °C。</li>
<li><b>剩下的熱去哪</b>還有約 8.2 kW 回到機房，要由 CRAH 或其他空調處理。</li>
<li><b>水側</b>出水 21.7 °C，水側 ΔT 3.7 K。</li>
<li><b>會不會結露</b>機房露點約 12.9 °C，進水比露點高 <b>5.1 K</b>，有足夠餘裕。</li>
<li><b>背壓</b>被動門約 22 Pa，要請伺服器廠確認風扇推得動。</li>
</ol>
<div class="call warn"><b>按「進水太冷」看看</b>進水降到 13 °C、機房 26 °C / 60% 時露點約 17.6 °C，進水比露點低 4.6 K，盤管會滴水。這就是為什麼要用 CDU 做露點追蹤，進水溫度跟著機房露點往上調。</div>
<div class="call tip"><b>按「水量不足」和「主動 45 kW」比較</b>水量只剩 1.5 m³/h 時，只吸走 53%，水側 ΔT 拉到 9.1 K、出風 31 °C；主動門有自己的風扇，45 kW 仍能吸走 98%，出風回到 24 °C 左右。</div>
</div>
</div>

<div class="sec">
<h3>被動式與主動式</h3>
<p class="lead">兩者的盤管原理一樣，差別在<b>誰負責推動空氣穿過盤管</b>。這決定了單門能力上限、伺服器風扇的負擔，以及門本身是否需要電源與控制。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>被動式 Passive</th><th>主動式 Active</th></tr></thead>
<tbody>
<tr><td><b>推動空氣</b></td><td>只靠伺服器自身風扇</td><td>門上 EC 風扇補足盤管阻力，可依門前後壓差或出風溫度調速</td></tr>
<tr><td><b>單門能力</b></td><td>較低，常見約 20–35 kW / 櫃 <span class="tag">依型錄</span></td><td>較高，常見約 40–75 kW / 櫃 <span class="tag">依型錄</span></td></tr>
<tr><td><b>盤管阻力</b></td><td>必須很低，伺服器風扇才推得過；盤管排數與鰭片密度受限</td><td>可用較深盤管，阻力由門風扇承擔</td></tr>
<tr><td><b>對伺服器影響</b></td><td>增加伺服器出口背壓，風扇轉速略升；高密度、風量小的伺服器影響較大</td><td>控制良好時門前後近零壓差，伺服器幾乎不受影響</td></tr>
<tr><td><b>電源與控制</b></td><td>不需電源（可只有溫度 / 漏水感測）</td><td>需電源、風扇備援、控制器與 BMS 通訊；風扇故障時要有安全模式</td></tr>
<tr><td><b>適用</b></td><td>中密度機櫃、改造既有機房</td><td>高密度機櫃、DLC 混合部署後的殘熱、冷量要求接近 100% 室溫中性</td></tr>
</tbody></table></div>
<p class="note">能力範圍為一般市售產品的概略區間，實際依進水溫度、水量、伺服器風量與排氣溫度，以送審型錄性能表為準。</p>
</div>

<div class="sec">
<h3>露點：RDHx 設計的第一條紅線</h3>
<div class="grid3">
<div class="lc" style="--c:var(--dp)"><h4>為什麼不能結露</h4><div class="dir">盤管就在伺服器正後方</div>
<p>RDHx 是<b>只做顯熱</b>的乾盤管，沒有像 CRAH 那樣的集水盤與排水設計（多數只有少量凝水承接或沒有）。盤管表面一旦低於空氣露點，凝結水會沿門板流下，直接威脅機櫃內的電源與網路設備。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>露點餘裕</h4><div class="dir">進水溫度 − 機房露點 ≥ 餘裕</div>
<p>盤管最冷的位置是進水端，所以比的是<b>進水溫度</b>，不是平均水溫。設計上讓進水溫度高於機房最高可能露點，並保留約 1–2 K 的控制餘裕 <span class="tag">經驗值</span>。</p>
<div class="eq">ASHRAE TC 9.9 建議環境的露點上限為 15 °C；若機房濕度依此控制，進水約 17 °C 以上即可避免結露。機房濕度控制失效時，露點可能更高。</div></div>
<div class="lc" style="--c:var(--cold)"><h4>怎麼控制</h4><div class="dir">露點追蹤 + 進水溫度下限</div>
<p>專用 CDU（或混水站）量測機房溫濕度，算出露點後把二次側供水溫度設定在「露點 + 餘裕」以上，並設絕對下限。冰水直接進門的系統沒有這層保護，冰水溫度一降就結露。</p></div>
</div></div>

<div class="sec">
<h3>與 CDU / 冰水的連接方式</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>方式</th><th>做法</th><th>優點</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>經 CDU（液對液）</b></td><td>冰水 / 設施水進 CDU 板式熱交換器，二次側獨立迴路供給一排 RDHx</td><td>二次側水溫可依露點控制、迴路水量小（洩漏量有限）、水質獨立；可做負壓或低壓迴路</td><td>多一級趨近溫度（二次側供水比一次側高約 2–4 K <span class="tag">經驗值</span>）；CDU 本身要有備援</td></tr>
<tr><td><b>冰水直接接入</b></td><td>冰水主管分歧管直接接到每扇門，以閥調整流量</td><td>系統簡單、沒有 CDU 的趨近溫度損失</td><td>冰水溫度必須整年高於機房露點；洩漏時水量大；冰水水質與壓力直接進入機櫃區</td></tr>
<tr><td><b>混水 / 回水再利用</b></td><td>冰水回水或與供水混合提升溫度後供門</td><td>可利用 CRAH 回水的冷量、提高系統 ΔT</td><td>溫度控制與水力平衡較複雜，要確認混水閥失效時的安全狀態</td></tr>
</tbody></table></div>
<p>CDU 的熱交換與控制細節見 <a href="#cdu">CDU 液冷分配單元</a>；二次側管路、快接頭與清潔度見 <a href="#tcs">TCS 二次側液冷迴路</a>。</p>
</div>

<div class="sec">
<h3>背壓：被動門的隱形成本</h3>
<p class="lead">被動門的盤管阻力全部由伺服器風扇承擔。伺服器風扇感測到排氣溫度或元件溫度上升時會自動加速，<b>IT 耗電小幅增加</b>，這部分會算進 IT 負載而不是空調耗電，容易被忽略。</p>
<ul>
<li><b>風量越大、阻力越高</b>：盤管阻力約與風量的 1.5–2 次方成正比 <span class="tag">經驗值</span>，高密度伺服器滿載時影響最明顯。</li>
<li><b>不同伺服器反應不同</b>：風扇曲線陡的 1U 高密度伺服器、網路交換器對背壓較敏感；混合部署時要看最敏感的設備。</li>
<li><b>機櫃內旁通</b>：背壓會讓熱風從機櫃縫隙、未封的 U 位回流到前方進風側，造成伺服器進風溫度上升。盲板與機櫃側封是 RDHx 能否發揮能力的前提。</li>
<li><b>主動門的對策</b>：以門前後壓差（或排氣溫度）控制門風扇，讓伺服器看到接近零的背壓；風扇故障時，盤管變成阻力，要確認剩餘風扇能否撐住。</li>
</ul>
</div>

<div class="sec">
<h3>與 DLC 混合部署：處理殘熱</h3>
<p class="lead">冷板式液冷（DLC）只帶走 CPU / GPU 等主要晶片的熱，記憶體、電源、網卡、硬碟仍要靠空氣冷卻。液冷捕捉比例依伺服器設計而不同，常見約 70–90% <span class="tag">依型錄</span>，剩下的空氣側熱量就是 RDHx 的設計負載。</p>
<div class="grid3">
<div class="lc" style="--c:var(--mix)"><h4>殘熱怎麼算</h4><div class="dir">空氣側負載 = IT 功率 × (1 − 液冷捕捉比例)</div>
<p>例：每櫃 120 kW、液冷捕捉 80% → 空氣側 24 kW。捕捉比例要用<b>伺服器廠商在案場水溫下的資料</b>，因為 TCS 水溫越高，晶片往空氣散的熱越多。</p></div>
<div class="lc" style="--c:var(--h)"><h4>兩套水溫</h4><div class="dir">DLC 要高溫、RDHx 要低於室溫</div>
<p>DLC 的 TCS 供水可以很高（依 BOD），但 RDHx 進水要低於機房溫度才能把出風拉回室溫。兩者常由不同 CDU 或不同水溫等級的設施水供應，規劃時就要分開。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>好處</h4><div class="dir">機房不再需要大量 CRAH</div>
<p>RDHx 把殘熱在機櫃就處理掉，機房只需少量空調處理外殼得熱、照明與濕度控制，可省下 CRAH / 風牆的空間與風機耗電。</p></div>
</div></div>

<div class="sec">
<h3>洩漏、凝水與監控</h3>
<ul>
<li><b>洩漏</b>：門上的軟管與快接頭是主要洩漏點（門每次開關都會彎折軟管）。要求軟管彎曲半徑、快接頭防滴型式、機櫃底部漏水偵測線，以及每扇門的隔離閥。</li>
<li><b>凝水</b>：正常運轉不應有凝水；有凝水代表露點控制失效。部分機型有凝水盤或感測器，作為最後一道防線而不是正常排水設計。</li>
<li><b>空氣</b>：盤管在機櫃頂端，是系統高點之一，要有自動或手動排氣，否則上排管路氣鎖，能力大減。</li>
<li><b>監控點</b>：每門進出水溫度、出風溫度、（主動門）風扇狀態與轉速、漏水偵測；CDU 側供水溫度、露點、流量與壓差。</li>
</ul>
</div>
</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>關鍵公式</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>伺服器排氣溫度</h4><div class="eq">T<sub>排氣</sub> = T<sub>進風</sub> + Q / (ρ · cp · V)<br>ρ · cp ≈ 1.21 kJ/m³·K</div><p style="margin-top:8px">30 kW、6,000 m³/h → 溫升約 14.9 K。伺服器風量通常以 CFM/kW 表示，高密度 GPU 伺服器的溫升可達 15–20 K 以上 <span class="tag">經驗值</span>。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>門的排熱量</h4><div class="eq">Q<sub>門</sub> = ε · C<sub>min</sub> · (T<sub>排氣</sub> − T<sub>進水</sub>)<br>T<sub>出風</sub> = T<sub>排氣</sub> − Q<sub>門</sub> / C<sub>空氣</sub></div><p style="margin-top:8px">驅動力是排氣溫度與進水溫度的差。提高進水溫度（為了露點）會降低能力，要靠加大水量或盤管補回。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>水量</h4><div class="eq">V<sub>水</sub> [m³/h] = Q<sub>門</sub> / (1.163 × ΔT<sub>水</sub>)</div><p style="margin-top:8px">例：30 kW、水 ΔT 5 K → 約 5.2 m³/h（約 86 LPM）。水量太小時出水溫度逼近排氣溫度，盤管後段沒有作用。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先定空氣側負載和機房露點；用伺服器實際風量查型錄；決定被動或主動；進水用 CDU 露點追蹤</td><td><a href="#rdhx/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>選型報告要用案場風量；要有露點控制邏輯和感測器故障時的動作；被動門背壓要伺服器廠確認</td><td><a href="#rdhx/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>機櫃盲板和側封先做；門不參與沖洗；裝好後全行程開關門檢查軟管</td><td><a href="#rdhx/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>用水側流量和進出水溫差算實際能力；量門出風上中下三點；模擬露點上升</td><td><a href="#rdhx/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>看水側 ΔT 和出風溫度分辨水量不足或髒污氣鎖；換伺服器要重算風量背壓</td><td><a href="#rdhx/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>被動門的型錄能力為什麼不能直接用？</p><div>型錄是在特定風量下測的。被動門沒有風扇，實際風量由伺服器決定，要用伺服器廠的風量重查。</div></div>
<div class="recall"><p>背門出風上段比較熱，最可能是什麼原因？</p><div>盤管上段氣鎖或水量不足。先檢查頂部排氣，再核對水量。</div></div>
<div class="recall"><p>水側 ΔT 很小但出風還是很熱，代表什麼？</p><div>水有流過但沒帶走熱，通常是盤管鰭片髒污或氣鎖，不是水量不足。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>RDHx 讓伺服器熱風在背門就被冷卻，出風接近室溫。</li>
<li>進水溫度越冷排熱越多，但要高於機房露點並留餘裕。</li>
<li>被動門風量看伺服器，型錄能力要用實際風量重查。</li>
<li>機櫃盲板和側封沒做好，熱風會繞過盤管。</li>
<li>實際能力用水側流量和溫差算，不是看出風溫度。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const rdP={p:{UA:1.7,dp:22,name:'被動式'},a:{UA:3.4,dp:0,name:'主動式'}};
let rdT='p';
function rdRun(){
  const q=+$('rd-q').value,va=+$('rd-va').value,tin=+$('rd-tin').value,rh=+$('rd-rh').value,tw=+$('rd-tw').value,fw=+$('rd-fw').value;
  out('rd-o1',q+' kW');out('rd-o2',va.toLocaleString()+' m³/h');out('rd-o3',f(tin)+' °C');out('rd-o4',rh+' %');out('rd-o5',f(tw)+' °C');out('rd-o6',f(fw)+' m³/h');
  const P=rdP[rdT],ca=1.2*1.006*va/3600,cw=1.163*fw,th=tin+q/ca;
  const UA=P.UA*Math.sqrt(va/6000)*Math.pow(fw/5,0.15);
  const cmin=Math.min(ca,cw),cr=cmin/Math.max(ca,cw),ntu=UA/cmin;
  const e=1-Math.exp(Math.pow(ntu,0.22)/cr*(Math.exp(-cr*Math.pow(ntu,0.78))-1));
  const qd=Math.max(0,e*cmin*(th-tw)),to=th-qd/ca,twl=tw+qd/cw,res=q-qd,pct=qd/q*100;
  const room=stRH(tin,rh),dp=room.dp,mg=tw-dp,bp=P.dp*Math.pow(va/6000,1.8);
  const cfmkw=va/1.699/q;
  let a='';
  if(mg<0)a+=`<div class="alert bad"><b>會結露：</b>進水 ${f(tw)} °C 低於機房露點 ${f(dp)} °C。盤管表面凝水會滴入機櫃。請提高進水溫度（露點 + 餘裕）或降低機房濕度。</div>`;
  else if(mg<2)a+=`<div class="alert mid"><b>露點餘裕不足：</b>只有 ${f(mg)} K。機房濕度稍升或感測誤差就可能結露，建議至少 1–2 K 餘裕並設進水溫度下限。</div>`;
  else a+=`<div class="alert ok">露點餘裕 ${f(mg)} K，正常運轉不會結露。</div>`;
  if(pct<90)a+=`<div class="alert mid"><b>出風高於室溫 ${f(to-tin)} K：</b>還有 ${f(res)} kW 留給機房空調。可加大水量、降低進水溫度（注意露點）或改主動式。</div>`;
  else if(to<tin-1)a+=`<div class="alert ok"><b>出風低於室溫 ${f(tin-to)} K：</b>門反過來幫機房降溫（多帶走 ${f(-res)} kW）。可適度減少水量以提高水側 ΔT。</div>`;
  else a+=`<div class="alert ok">出風接近室溫（室溫中性），機房空調只需處理其他得熱。</div>`;
  if(twl>th-1)a+=`<div class="alert mid">出水溫度已逼近排氣溫度：水量太小，盤管後段沒有作用。</div>`;
  $('rd-res').innerHTML=ro([['門排熱量',f(qd),'kW'],['排熱比例',f(pct,0),'%'],['門出風溫度',f(to),'°C'],['露點餘裕',f(mg),'K']])+
    kv([['伺服器排氣溫度',f(th),'°C'],['伺服器溫升 / 風量指標',`${f(th-tin)} K / ${f(cfmkw,0)}`,'CFM/kW'],['出水溫度 / 水側 ΔT',`${f(twl)} / ${f(twl-tw)}`,'°C / K'],['盤管效能 ε',f(e,2),''],['機房露點',f(dp),'°C'],['殘熱給機房空調',f(res),'kW'],[rdT==='p'?'伺服器額外背壓（示意）':'門風扇補償後背壓',rdT==='p'?f(bp,0):'≈ 0','Pa']])+a;
  // SVG
  const x0=110,x1=430,y0=60,y1=330;
  const col=t=>{const r=Math.max(0,Math.min(1,(t-15)/30));return `hsl(${(1-r)*215} 70% ${50}%)`};
  let s=`<defs><marker id="rd-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--ink)"/></marker></defs>`;
  s+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let i=0;i<8;i++){const y=y0+18+i*31;s+=`<rect x="${x0+20}" y="${y}" width="${x1-x0-60}" height="24" rx="3" fill="var(--bg)" stroke="var(--line)"/><circle cx="${x1-52}" cy="${y+12}" r="7" fill="none" stroke="var(--mute)"/>`}
  s+=`<text class="tk" x="${(x0+x1)/2-20}" y="${y0-10}" text-anchor="middle">機櫃（伺服器 ${q} kW）</text>`;
  s+=`<rect x="${x1+6}" y="${y0}" width="26" height="${y1-y0}" rx="3" fill="${col((th+to)/2)}" fill-opacity=".35" stroke="var(--cold)" stroke-width="2"/>`;
  for(let y=y0+8;y<y1;y+=10)s+=`<line x1="${x1+8}" y1="${y}" x2="${x1+30}" y2="${y}" stroke="var(--cold)" stroke-width=".8" opacity=".6"/>`;
  if(rdT==='a')for(let i=0;i<3;i++){const cy=y0+45+i*90;s+=`<circle cx="${x1+48}" cy="${cy}" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4"/><path d="M${x1+48} ${cy-10}Q${x1+56} ${cy} ${x1+48} ${cy}Q${x1+40} ${cy} ${x1+48} ${cy+10}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`}
  s+=`<text class="tk" x="${x1+19}" y="${y0-10}" text-anchor="middle">背門盤管</text>`;
  [[30,0],[30,1],[30,2]].forEach(([,i])=>{const y=y0+60+i*90;
    s+=`<line x1="20" y1="${y}" x2="${x0-6}" y2="${y}" stroke="${col(tin)}" stroke-width="5" marker-end="url(#rd-ar)"/>`;
    s+=`<line x1="${x1-30}" y1="${y}" x2="${x1+2}" y2="${y}" stroke="${col(th)}" stroke-width="5"/>`;
    s+=`<line x1="${x1+(rdT==='a'?66:36)}" y1="${y}" x2="${620}" y2="${y}" stroke="${col(to)}" stroke-width="5" marker-end="url(#rd-ar)"/>`});
  s+=`<g class="k-cold"><text class="o-pl" x="20" y="${y0+40}">進風 ${f(tin)}°C</text></g>`;
  s+=`<g class="k-hot"><text class="o-sm" x="${x1-34}" y="${y0+120}" text-anchor="end">排氣 ${f(th)}°C</text></g>`;
  s+=`<g class="${to>tin+1?'k-warn':'k-wb'}"><text class="o-pl" x="620" y="${y0+40}" text-anchor="end">出風 ${f(to)}°C</text></g>`;
  s+=`<g class="k-dp"><text class="o-sm" x="${x1+19}" y="${y1+22}" text-anchor="middle">進水 ${f(tw)}°C → 出水 ${f(twl)}°C</text><text class="o-sm" x="${x1+19}" y="${y1+40}" text-anchor="middle">機房露點 ${f(dp)}°C</text></g>`;
  const bw=380,bx=20,by=372,w1=Math.min(1,qd/q)*bw;
  s+=`<rect x="${bx}" y="${by}" width="${bw}" height="14" rx="3" fill="var(--hot)" fill-opacity=".25"/><rect x="${bx}" y="${by}" width="${w1}" height="14" rx="3" fill="var(--cold)" fill-opacity=".7"/>`;
  s+=`<text class="tk" x="${bx}" y="${by-6}">門排走 ${f(Math.min(pct,100),0)}%　殘熱 ${f(Math.max(0,res))} kW</text>`;
  $('rd-svg').innerHTML=s;
}
['rd-q','rd-va','rd-tin','rd-rh','rd-tw','rd-fw'].forEach(id=>$(id).addEventListener('input',rdRun));
const rdSet=t=>{rdT=t;$('rd-type').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===t))};
$('rd-type').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rdSet(b.dataset.t);rdRun()});
document.querySelectorAll("[data-rd]").forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.rd.split(',');rdSet(v[0]);['rd-q','rd-va','rd-tin','rd-rh','rd-tw','rd-fw'].forEach((id,i)=>$(id).value=v[i+1]);rdRun()}));
renders.push(rdRun);
rdRun();
}});
HV.concept({id:'dewmargin',name:'露點餘裕',home:'rdhx',desc:'盤管進水溫度 − 室內露點；不足就結露'});
HV.concept({id:'roomneutral',name:'室溫中性',home:'rdhx',desc:'背門出風溫度 ≈ 機房溫度，機櫃熱不進入機房'});
HV.concept({id:'backpress',name:'背壓',home:'rdhx',desc:'機櫃出口阻力，伺服器風扇需加速克服'});
