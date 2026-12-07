/* 模組：盤管 SHF · ADP · BF */
HV.mod({id:'coil',links:['read','process','mau','chiller'],concepts:['shf','adp','bf','dp'],sys:'air',dom:['dc','cr'],order:30,name:'盤管 SHF · ADP · BF',short:'盤管',desc:'室內負荷推回盤管：RSHF 線、送風點、ADP 與旁通因數',
html:`<div class="band">
<div class="intro">
<div><h2>從室內負荷推回盤管：RSHF 線、送風點、ADP 與 BF</h2>
<p>先由室內顯熱 / 潛熱決定 RSHF 線，再以送風溫差定出送風點 S；外氣與回風混合成 M，盤管過程線 M→S 延伸交飽和線就是 ADP。這是冷卻盤管選機的標準手算流程。</p></div>
<div class="key"><span><i style="background:var(--dp)"></i>RSHF 線</span><span><i style="background:var(--mix)"></i>混合線</span><span><i style="background:var(--cold)"></i>盤管過程 M→S</span></div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-coil" class="chart quiet" role="img" aria-label="盤管過程與 ADP"></svg></div>
<p class="hint">R 室內狀態、O 外氣、M 混合點、S 送風點、ADP 盤管裝置露點。若 RSHF 線碰不到飽和線，代表必須再熱才能同時滿足溫濕度。</p></div>
<div class="card"><div class="grp"><h4>室內與外氣條件</h4>
<div class="ro" style="margin-top:0;grid-template-columns:1fr 1fr;gap:4px 18px">
<label class="sl" style="margin:0"><span class="r"><span>室內 DB</span><output id="co-rt"></output></span><input type="range" id="cc-rt" min="18" max="28" step="0.5" value="24"></label>
<label class="sl" style="margin:0"><span class="r"><span>室內 RH</span><output id="co-rr"></output></span><input type="range" id="cc-rr" min="30" max="65" step="1" value="50"></label>
<label class="sl" style="margin:0"><span class="r"><span>外氣 DB</span><output id="co-ot"></output></span><input type="range" id="cc-ot" min="24" max="38" step="0.5" value="34"></label>
<label class="sl" style="margin:0"><span class="r"><span>外氣 RH</span><output id="co-or"></output></span><input type="range" id="cc-or" min="40" max="90" step="1" value="65"></label>
</div>
</div><div class="grp"><h4>負荷與送風</h4><label class="sl"><span class="r"><span>外氣比例（質量）</span><output id="co-x"></output></span><input type="range" id="cc-x" min="0" max="1" step="0.05" value="0.2"></label>
<label class="sl"><span class="r"><span>室內顯熱 RSH</span><output id="co-qs"></output></span><input type="range" id="cc-qs" min="5" max="300" step="5" value="80"></label>
<label class="sl"><span class="r"><span>室內潛熱 RLH</span><output id="co-ql"></output></span><input type="range" id="cc-ql" min="0" max="120" step="1" value="12"></label>
<label class="sl"><span class="r"><span>送風溫差 ΔT = Tr − Ts</span><output id="co-dt"></output></span><input type="range" id="cc-dt" min="5" max="14" step="0.5" value="11"></label></div>
<div id="cc-res"></div>
</div>
</div>
<div class="sec">
<h3>盤管選機的五個比值</h3>
<div class="grid3">
<div class="lc" style="--c:var(--dp)"><h4>RSHF 室內顯熱比</h4><div class="dir">過室內點 R 的斜線</div><p>RSHF = RSH / (RSH + RLH)。送風點 S 必須落在這條線上，送進去的空氣才能同時吸收室內的顯熱與潛熱。辦公室約 0.75–0.85，機房與無塵室循環系統接近 0.95–1.0。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>GSHF 總顯熱比</h4><div class="dir">盤管過程線 M→S 的斜率</div><p>GSHF = 盤管顯熱 / 盤管總熱，含外氣負荷。外氣比例越高、外氣越濕，GSHF 越低，ADP 越低，所需冰水溫度越低。</p><div class="eq">ESHF（有效顯熱比）把旁通外氣也算進室內負荷，以 ADP 與 R 連線表示，Carrier 手算法常用。</div></div>
<div class="lc" style="--c:var(--brand)"><h4>ADP 裝置露點</h4><div class="dir">M→S 延伸交飽和線</div><p>盤管外表面的有效平均溫度。冰水供水溫度通常要比 ADP 低約 2–4°C 才能做出來。7°C 冰水一般對應 ADP 9–11°C。</p></div>
<div class="lc" style="--c:var(--v)"><h4>BF 旁通因數 / CF 接觸因數</h4><div class="dir">S 在 M→ADP 線段上的位置</div><p>BF = (Ts − Tadp) / (Tm − Tadp)，CF = 1 − BF。排數越多、鰭片越密、面風速越低，BF 越小。</p><div class="eq">典型值（2.5 m/s 面風速）：4 排 0.10–0.20；6 排 0.03–0.10；8 排 0.01–0.05。實際以廠商選機軟體為準。</div></div>
<div class="lc" style="--c:var(--hot)"><h4>再熱的判斷</h4><div class="dir">RSHF 線不交飽和線</div><p>RSHF 很低（潛熱大，如游泳池、人多的會議室）或要求低濕時，RSHF 線過陡，任何盤管都做不出 S 點，只能先過冷除濕再再熱，或改用轉輪除濕。</p></div>
<div class="lc" style="--c:var(--h)"><h4>手算速查（標準空氣 ρ=1.2）</h4><div class="dir">CMH 為單位</div><p style="font-size:14px">Qs [kW] = 0.000335 × CMH × ΔT<br>Ql [kW] = 0.000834 × CMH × ΔW [g/kg]<br>Qt [kW] = 0.000333 × CMH × Δh [kJ/kg]</p><div class="eq">高海拔或高溫空氣需以實際比容 v 換算質量流率，本頁計算皆用實際 v。</div></div>
</div></div>
</div>`,
init(){
/* ================= VIEW 3 COIL ================= */
const cc=mkChart('c-coil');
function coRun(){
  const R=stRH(+$('cc-rt').value,+$('cc-rr').value),O=stRH(+$('cc-ot').value,+$('cc-or').value),x=+$('cc-x').value,rsh=+$('cc-qs').value,rlh=+$('cc-ql').value,dT=+$('cc-dt').value;
  out('co-rt',f(R.t)+'°C');out('co-rr',f(R.rh,0)+'%');out('co-ot',f(O.t)+'°C');out('co-or',f(O.rh,0)+'%');out('co-x',f(x*100,0)+' %');out('co-qs',rsh+' kW');out('co-ql',rlh+' kW');out('co-dt',f(dT)+' °C');
  const Mw=x*O.W+(1-x)*R.W,Mh=x*O.h+(1-x)*R.h,M=st(tHW(Mh,Mw),Mw);
  const rshf=rsh/(rsh+rlh),m=rsh/((1.006+1.86*R.W)*dT),S=st(R.t-dT,R.W-rlh/(m*2501));
  const A=adpOn(M,S),Ar2=adpOn(R,S);
  const Qt=m*(M.h-S.h),Ql=m*(M.W-S.W)*2501,Qs=Qt-Ql,cmh=m*S.v*3600;
  let o='';const c=cc;
  o+=Ln(c,O,R,'k-mix');
  if(Ar2)o+=Ln(c,R,Ar2,'k-dp')+Pt(c,Ar2,'k-dp','室內 ADP',-8,-8,'end',4);else{const far={t:R.t+(S.t-R.t)*3,W:R.W+(S.W-R.W)*3};o+=Ln(c,R,far,'k-dp')}
  if(A)o+=Ln(c,S,A,'k-cold')+Pt(c,A,'k-brand','ADP '+f(A.t),-8,16,'end',5.5);
  o+=Ar(c,M,S,'k-cold');
  o+=Pt(c,O,'k-mix','O 外氣',10,-10)+Pt(c,R,'k-hot','R 室內',10,-10)+Pt(c,M,'k-mix','M',10,16)+Pt(c,S,'k-cold','S 送風',10,18);
  c.over.innerHTML=o;
  let msg='';
  if(S.rh>=98)msg=`<div class="alert bad">送風點 S 已達飽和（RH ${f(S.rh,0)}%）：RSHF ${f(rshf,2)} 太低或送風溫差太大，盤管做不出來。請減小送風溫差，或改「過冷除濕 + 再熱」。</div>`;
  else if(!A)msg=`<div class="alert bad">盤管過程線 M→S 延伸後不交飽和線，無法求得 ADP，需再熱。</div>`;
  else{const bf=(S.t-A.t)/(M.t-A.t);msg=ro([['ADP',f(A.t),'°C'],['旁通因數 BF',f(bf,3),''],['建議冰水供水',`${f(A.t-4,0)}–${f(A.t-2,0)}`,'°C']]);
    msg+=`<div class="alert ${bf<.03?'mid':'ok'}">${bf<.03?'BF 極小，需 8 排以上密鰭盤管、空氣側壓損大；可縮小送風溫差或降低外氣比例後再檢討。':bf>.25?'BF 偏大，3–4 排盤管即可達成。':'BF 落在 4–6 排盤管的合理範圍。'}</div>`}
  $('cc-res').innerHTML='<div class="grp"><h4>計算結果</h4>'+ro([['盤管總冷量 Qt',f(Qt),'kW'],['送風量',Math.round(cmh).toLocaleString(),'CMH']])+kv([['冷凍噸',f(Qt/3.517),'RT'],['RSHF（室內）',f(rshf,2),''],['GSHF（盤管）',f(Qs/Qt,2),''],['送風點 S',`${f(S.t)}°C / ${f(S.rh,0)}%`,''],['混合點 M',`${f(M.t)}°C / ${f(M.rh,0)}%`,''],['外氣負荷占比',f((Qt-(rsh+rlh))/Qt*100,0),'%'],['冷凝水',f(m*(M.W-S.W)*3600),'kg/h']])+'</div><div class="grp"><h4>盤管 ADP / BF</h4>'+msg+'</div>';
}
['cc-rt','cc-rr','cc-ot','cc-or','cc-x','cc-qs','cc-ql','cc-dt'].forEach(id=>$(id).addEventListener('input',coRun));
renders.push(coRun);

coRun();
}});
