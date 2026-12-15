/* 共用 SVG 圖解模板 HV.fig：風格統一、CSS 變數配色、響應式 viewBox、無固定寬高 */
HV.fig=(()=>{
  const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const wrap=(w,h,lbl,body,cls)=>`<svg${cls?` class="${cls}"`:""} viewBox="0 0 ${w} ${h}" role="img" aria-label="${E(lbl)}">${body}</svg>`;

  /* 1. 流程圖：steps=[{t,sub,hold}], opts={dir:'h'|'v', label} */
  /* 估計字寬（px，12px 字）：中日文約 12、英數約 7.2；橫式流程框可用寬約 114 px */
  function textW(t){return [...t].reduce((a,c)=>a+(c.charCodeAt(0)>0x2E80?12:7.2),0)}
  /* 副標太長就在「、，＋×=→/· 空白」附近拆兩行，讓兩行長度最接近 */
  function subLines(t){
    if(textW(t)<=118)return [t];
    const cs=[...t];let best=null;
    for(let i=1;i<cs.length;i++){
      if(!/[\s、，,＋+×=→\/·（(＝÷]/.test(cs[i-1])&&!/[\s（(＝=÷×＋+]/.test(cs[i]))continue;
      const a=cs.slice(0,i).join('').trim(),b=cs.slice(i).join('').trim(),m=Math.max(textW(a),textW(b));
      if(a&&b&&(!best||m<best.m))best={a,b,m};
    }
    if(!best){const h=Math.ceil(cs.length/2);best={a:cs.slice(0,h).join(''),b:cs.slice(h).join('')}}
    return [best.a,best.b];
  }
  function flow(steps,o={}){
    const dir=o.dir||'h',n=steps.length,lbl=o.label||'流程圖';
    if(dir==='v'){
      const w=o.narrow?330:560,stepH=58,pad=14,h=pad*2+n*stepH-14;
      let s=`<defs><marker id="fv-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--mute)"/></marker></defs>`;
      steps.forEach((st,i)=>{
        const y=pad+i*stepH,c=st.hold?'var(--warn)':'var(--brand)';
        s+=`<rect x="20" y="${y}" width="${w-40}" height="44" rx="8" fill="var(--bg)" stroke="${c}" stroke-width="${st.hold?2.2:1.6}"/>`;
        s+=`<circle cx="44" cy="${y+22}" r="11" fill="${c}"/><text x="44" y="${y+26}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${i+1}</text>`;
        s+=`<text x="66" y="${y+20}" font-size="13" font-weight="700" fill="var(--ink)">${E(st.t)}</text>`;
        if(st.sub)s+=`<text x="66" y="${y+36}" font-size="12" fill="var(--mute)">${E(st.sub)}</text>`;
        if(st.hold)s+=`<text x="${w-34}" y="${y+26}" text-anchor="end" font-size="12" font-weight="700" fill="var(--warn)">${o.narrow?"HOLD":"HOLD POINT"}</text>`;
        if(i<n-1)s+=`<line x1="${w/2}" y1="${y+44}" x2="${w/2}" y2="${y+stepH}" stroke="var(--mute)" stroke-width="2" marker-end="url(#fv-ar)"/>`;
      });
      return wrap(w,h,lbl,s);
    }
    const bw=126,gap=24,w=Math.max(540,24+n*bw+(n-1)*gap),h=104;
    let s=`<defs><marker id="fh-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--mute)"/></marker></defs>`;
    const ox=(w-(n*bw+(n-1)*gap))/2;
    steps.forEach((st,i)=>{
      const x=ox+i*(bw+gap),c=st.hold?'var(--warn)':'var(--brand)';
      s+=`<rect x="${x}" y="22" width="${bw}" height="62" rx="9" fill="var(--bg)" stroke="${c}" stroke-width="${st.hold?2.2:1.6}"/>`;
      const sl=st.sub?subLines(st.sub):[];
      const tl=(i+1)+". "+st.t,tws=textW(tl)*1.04,tfs=tws*12.5/12<=118?12.5:Math.max(10.5,Math.floor(118*12/tws*10)/10);
      s+=`<text x="${x+bw/2}" y="${sl.length>1?42:46}" text-anchor="middle" font-size="${tfs}" font-weight="700" fill="var(--ink)">${i+1}. ${E(st.t)}</text>`;
      if(sl.length===1)s+=`<text x="${x+bw/2}" y="66" text-anchor="middle" font-size="12" fill="var(--mute)">${E(sl[0])}</text>`;
      if(sl.length>1)s+=`<text x="${x+bw/2}" y="60" text-anchor="middle" font-size="11.5" fill="var(--mute)">${E(sl[0])}</text><text x="${x+bw/2}" y="75" text-anchor="middle" font-size="11.5" fill="var(--mute)">${E(sl[1])}</text>`;
      if(st.hold)s+=`<text x="${x+bw/2}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">Hold Point</text>`;
      if(i<n-1)s+=`<line x1="${x+bw}" y1="53" x2="${x+bw+gap-2}" y2="53" stroke="var(--mute)" stroke-width="2" marker-end="url(#fh-ar)"/>`;
    });
    /* 4 步以上：另附直式版本，窄螢幕（≤ 720 px）改顯示直式，避免字縮太小 */
    return n>=4?wrap(w,h,lbl,s,"ff-h")+flow(steps,{...o,dir:"v",narrow:true}).replace("<svg ","<svg class=\"ff-v\" "):wrap(w,h,lbl,s);
  }

  /* 2. 對比圖：left/right = {ok:true|false|null, title, lines:[...]}（窄螢幕自動上下堆疊） */
  function compare(left,right,o={}){
    const w=360,h=172;
    const card=d=>{
      const c=d.ok===true?'var(--ok)':d.ok===false?'var(--hot)':'var(--brand)';
      const mark=d.ok===true?'✓ ':d.ok===false?'✕ ':'';
      let s=`<rect x="6" y="6" width="348" height="160" rx="10" fill="var(--bg)" stroke="${c}" stroke-width="2"/>`;
      s+=`<text x="20" y="34" font-size="14" font-weight="700" fill="${c}">${mark}${E(d.title)}</text>`;
      (d.lines||[]).slice(0,4).forEach((ln,i)=>{
        s+=`<text x="20" y="${64+i*25}" font-size="12.5" fill="var(--ink)">• ${E(ln)}</text>`;
      });
      return wrap(w,h,(o.label?o.label+'：':'')+d.title,s);
    };
    return `<div class="fig-cmp">${card(left)}${card(right)}</div>`;
  }

  /* 3. 決策樹：node = {q, yes:{t,sub}|node, no:{t,sub}|node}（支援兩層） */
  function tree(root,o={}){
    const w=720,h=235,lbl=o.label||'故障排查決策樹';
    let s='';
    const box=(x,y,bw,bh,t,sub,col)=>{
      s+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="var(--bg)" stroke="${col}" stroke-width="1.8"/>`;
      s+=`<text x="${x+bw/2}" y="${y+(sub?20:28)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${E(t)}</text>`;
      if(sub)s+=`<text x="${x+bw/2}" y="${y+37}" text-anchor="middle" font-size="12" fill="var(--mute)">${E(sub)}</text>`;
    };
    box(220,12,280,44,root.q,null,'var(--brand)');
    // 左分支 (是) / 右分支 (否)
    const branch=(nd,cx,tag,col)=>{
      s+=`<path d="M${cx<360?300:420} 56 L${cx} 92" stroke="${col}" stroke-width="2"/>`;
      s+=`<text x="${(cx+(cx<360?300:420))/2}" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${tag}</text>`;
      if(nd.q){
        box(cx-120,92,240,42,nd.q,null,'var(--brand)');
        if(nd.yes){s+=`<line x1="${cx-50}" y1="134" x2="${cx-85}" y2="168" stroke="var(--ok)" stroke-width="1.8"/><text x="${cx-78}" y="154" font-size="12" fill="var(--ok)">是</text>`;box(cx-165,168,155,48,nd.yes.t,nd.yes.sub,'var(--ok)')}
        if(nd.no){s+=`<line x1="${cx+50}" y1="134" x2="${cx+85}" y2="168" stroke="var(--hot)" stroke-width="1.8"/><text x="${cx+66}" y="154" font-size="12" fill="var(--hot)">否</text>`;box(cx+10,168,155,48,nd.no.t,nd.no.sub,'var(--warn)')}
      }else{
        box(cx-130,92,260,52,nd.t,nd.sub,col);
      }
    };
    if(root.yes)branch(root.yes,180,'是','var(--ok)');
    if(root.no)branch(root.no,540,'否','var(--hot)');
    return wrap(w,h,lbl,s);
  }

  /* 4. 時序 / 階段軸：items=[{t,d}] */
  function timeline(items,o={}){
    const n=items.length,w=720,h=116,lbl=o.label||'階段時序圖';
    let s=`<line x1="56" y1="42" x2="${w-56}" y2="42" stroke="var(--brand)" stroke-width="3"/>`;
    items.forEach((it,i)=>{
      const x=n===1?w/2:56+i*(w-112)/(n-1);
      s+=`<circle cx="${x}" cy="42" r="14" fill="var(--brand)"/><text x="${x}" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${E(it.t)}</text>`;
      s+=`<text x="${x}" y="80" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)">${E(it.d)}</text>`;
    });
    return wrap(w,h,lbl,s);
  }

  /* 5. 長條比較：rows=[[label,val,color?]], opts={unit:'%',label} */
  function bars(rows,o={}){
    const u=o.unit||'',max=Math.max(...rows.map(r=>r[1]),1),w=640,rh=34,h=20+rows.length*rh;
    let s='';
    rows.forEach(([k,v,c],i)=>{
      const y=14+i*rh,bw=Math.max(8,(v/max)*340),col=c||'var(--brand)';
      s+=`<text x="150" y="${y+19}" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--ink)">${E(k)}</text>`;
      s+=`<rect x="164" y="${y+5}" width="340" height="18" rx="5" fill="var(--line)"/>`;
      s+=`<rect x="164" y="${y+5}" width="${bw.toFixed(1)}" height="18" rx="5" fill="${col}"/>`;
      s+=`<text x="516" y="${y+19}" font-size="12.5" font-weight="700" fill="var(--ink)">${v}${u?' '+E(u):''}</text>`;
    });
    return wrap(w,h,o.label||'數值比較圖',s);
  }

  /* 6. 系統分層 / 界面圖：items=[{t,sub,color?}] */
  function layers(items,o={}){
    const n=items.length,w=720,h=118,bw=Math.floor((w-40-(n-1)*24)/n),lbl=o.label||'系統分層界面圖';
    let s=`<defs><marker id="fl-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--brand)"/></marker></defs>`;
    items.forEach((it,i)=>{
      const x=20+i*(bw+24),c=it.color||'var(--brand)';
      s+=`<rect x="${x}" y="22" width="${bw}" height="74" rx="10" fill="var(--bg)" stroke="${c}" stroke-width="2"/>`;
      s+=`<text x="${x+bw/2}" y="52" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">${E(it.t)}</text>`;
      if(it.sub)s+=`<text x="${x+bw/2}" y="74" text-anchor="middle" font-size="12" fill="var(--mute)">${E(it.sub)}</text>`;
      if(i<n-1)s+=`<line x1="${x+bw}" y1="59" x2="${x+bw+22}" y2="59" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#fl-ar)"/>`;
    });
    return wrap(w,h,lbl,s);
  }

  return{flow,compare,tree,timeline,bars,layers};
})();
