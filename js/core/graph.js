/* HVAC 學習專案 · 關係圖引擎（Obsidian 風格力導向圖，無外部函式庫） */
HV.graphData=function(){
  const N=new Map(),E=new Map();
  const add=n=>{if(!N.has(n.id))N.set(n.id,n)};
  const mods=HV.mods.filter(m=>m.group!=='home');
  mods.forEach(m=>add({id:m.id,name:m.short,full:m.name,desc:m.desc,kind:'chapter',group:m.group}));
  HV.planned.forEach(p=>add({id:p.id,name:p.name,full:p.name,desc:p.desc,kind:'plan',group:p.group}));
  HV.concepts.forEach(c=>add({id:'c:'+c.id,name:c.name,full:c.name,desc:c.desc,kind:'concept',home:c.home}));
  const link=(a,b)=>{if(!N.has(a)||!N.has(b)||a===b)return;const k=a<b?a+'|'+b:b+'|'+a;if(!E.has(k))E.set(k,{s:a,t:b})};
  [...mods,...HV.planned].forEach(m=>{(m.links||[]).forEach(x=>link(m.id,x));(m.concepts||[]).forEach(c=>link(m.id,'c:'+c))});
  HV.concepts.forEach(c=>c.home&&link('c:'+c.id,c.home));
  const nodes=[...N.values()],edges=[...E.values()];
  nodes.forEach(n=>n.deg=0);edges.forEach(e=>{N.get(e.s).deg++;N.get(e.t).deg++});
  return{nodes,edges,N};
};
HV.subgraph=function(D,id){
  const keep=new Set([id]);D.edges.forEach(e=>{if(e.s===id)keep.add(e.t);if(e.t===id)keep.add(e.s)});
  return{nodes:D.nodes.filter(n=>keep.has(n.id)),edges:D.edges.filter(e=>keep.has(e.s)&&keep.has(e.t)),N:D.N};
};
HV.graph=function(box,data,o={}){
  const NS='http://www.w3.org/2000/svg',svg=box.querySelector('svg');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes=data.nodes.map((n,i)=>{const a=i*2.4,r=40+i*9;return{...n,x:o.focus===n.id?0:Math.cos(a)*r,y:o.focus===n.id?0:Math.sin(a)*r,vx:0,vy:0}});
  const idx=new Map(nodes.map(n=>[n.id,n]));
  const edges=data.edges.filter(e=>idx.has(e.s)&&idx.has(e.t)).map(e=>({s:idx.get(e.s),t:idx.get(e.t)}));
  const nb=new Map(nodes.map(n=>[n.id,new Set()]));edges.forEach(e=>{nb.get(e.s.id).add(e.t.id);nb.get(e.t.id).add(e.s.id)});
  const R=n=>n.kind==='concept'?3.5+Math.min(n.deg,6)*.7:(n.kind==='plan'?7:9)+Math.min(n.deg,12)*1.1;
  const hidden={concept:false,plan:false};const vis=n=>!hidden[n.kind];
  let W=0,H=0,k=1,tx=0,ty=0,alpha=1,alphaT=0,raf=0,fitted=false,sel=null;
  svg.innerHTML='';const root=document.createElementNS(NS,'g'),gE=document.createElementNS(NS,'g'),gN=document.createElementNS(NS,'g');
  root.append(gE,gN);svg.append(root);
  edges.forEach(e=>{e.el=document.createElementNS(NS,'line');e.el.setAttribute('class','ge');gE.append(e.el)});
  nodes.forEach(n=>{const g=document.createElementNS(NS,'g');g.setAttribute('class',`gn k-${n.kind} g-${n.group||'none'}${o.focus===n.id?' focus':''}`);
    g.innerHTML=`<circle r="${R(n)}"/><text y="${R(n)+13}" text-anchor="middle"></text>`;g.querySelector('text').textContent=n.name;
    g.dataset.id=n.id;n.el=g;gN.append(g)});
  function tick(){
    const vn=nodes.filter(vis);
    for(let i=0;i<vn.length;i++)for(let j=i+1;j<vn.length;j++){const a=vn[i],b=vn[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
      const LM=o.local?2.2:1.35,sa=(a.kind==='concept'?110:330)*LM,sb=(b.kind==='concept'?110:330)*LM,w=alpha/Math.max(d2,30);
      a.vx-=dx*sb*w;a.vy-=dy*sb*w;b.vx+=dx*sa*w;b.vy+=dy*sa*w}
    for(const e of edges){const s=e.s,t=e.t;if(!vis(s)||!vis(t))continue;
      let dx=t.x+t.vx-s.x-s.vx,dy=t.y+t.vy-s.y-s.vy,l=Math.hypot(dx,dy)||1;const dist=((s.kind==='concept'||t.kind==='concept')?55:110)*(o.local?1.6:1);
      const f=(l-dist)/l*alpha*.35,bs=nb.get(s.id).size/(nb.get(s.id).size+nb.get(t.id).size);dx*=f;dy*=f;t.vx-=dx*bs;t.vy-=dy*bs;s.vx+=dx*(1-bs);s.vy+=dy*(1-bs)}
    for(const n of vn){n.vx-=n.x*.035*alpha;n.vy-=n.y*.035*alpha;
      if(n.fx!=null){n.x=n.fx;n.y=n.fy;n.vx=n.vy=0}else{n.vx*=.6;n.vy*=.6;n.x+=n.vx;n.y+=n.vy}}
    alpha+=(alphaT-alpha)*.03;
  }
  function draw(){
    root.setAttribute('transform',`translate(${W/2+tx} ${H/2+ty}) scale(${k})`);
    svg.classList.toggle('zin',k>=1.25);
    for(const e of edges){const v=vis(e.s)&&vis(e.t);e.el.style.display=v?'':'none';if(v){e.el.setAttribute('x1',e.s.x);e.el.setAttribute('y1',e.s.y);e.el.setAttribute('x2',e.t.x);e.el.setAttribute('y2',e.t.y)}}
    for(const n of nodes){n.el.style.display=vis(n)?'':'none';n.el.setAttribute('transform',`translate(${n.x} ${n.y})`)}
  }
  function fit(){const vn=nodes.filter(vis);if(!vn.length||!W)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    vn.forEach(n=>{x0=Math.min(x0,n.x-30);x1=Math.max(x1,n.x+30);y0=Math.min(y0,n.y-20);y1=Math.max(y1,n.y+30)});
    k=Math.min(2.2,Math.max(.3,Math.min(W/(x1-x0),H/(y1-y0))*.92));tx=-(x0+x1)/2*k;ty=-(y0+y1)/2*k;fitted=true;draw()}
  function loop(){raf=0;tick();if(!fitted&&alpha<.12)fit();draw();if(alpha>.004||alphaT>0)raf=requestAnimationFrame(loop);else if(!fitted)fit()}
  function heat(a=.5){alpha=Math.max(alpha,a);if(reduce&&!drag){for(let i=0;i<300;i++)tick();alpha=0;if(!fitted)fit();draw();return}if(!raf)raf=requestAnimationFrame(loop)}
  const ro=new ResizeObserver(()=>{const r=svg.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;if(!fitted&&alpha<.12)fit();draw()});ro.observe(svg);
  // interaction
  const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left-W/2-tx)/k,y:(e.clientY-r.top-H/2-ty)/k,sx:e.clientX,sy:e.clientY}};
  let drag=null,pan=null;
  svg.addEventListener('pointerdown',e=>{const g=e.target.closest('.gn');svg.setPointerCapture(e.pointerId);
    if(g){const n=idx.get(g.dataset.id),p=pt(e);drag={n,ox:n.x-p.x,oy:n.y-p.y,sx:e.clientX,sy:e.clientY,moved:false};n.fx=n.x;n.fy=n.y;alphaT=.25;heat(.25)}
    else pan={sx:e.clientX,sy:e.clientY,tx,ty,moved:false}});
  svg.addEventListener('pointermove',e=>{
    if(drag){const p=pt(e);if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>4)drag.moved=true;drag.n.fx=p.x+drag.ox;drag.n.fy=p.y+drag.oy;if(reduce)draw();return}
    if(pan){tx=pan.tx+e.clientX-pan.sx;ty=pan.ty+e.clientY-pan.sy;if(Math.hypot(e.clientX-pan.sx,e.clientY-pan.sy)>4)pan.moved=true;fitted=true;draw();return}
    const g=e.target.closest('.gn');hover(g?g.dataset.id:null)});
  const up=e=>{if(drag){const n=drag.n;n.fx=n.fy=null;alphaT=0;if(!drag.moved){o.local?o.onOpen&&o.onOpen(n):select(n.id)}drag=null;heat(.05)}
    else if(pan){if(!pan.moved&&!o.local)select(null);pan=null}};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',()=>{drag=pan=null;alphaT=0});
  svg.addEventListener('pointerleave',()=>{if(!drag)hover(null)});
  svg.addEventListener('dblclick',e=>{const g=e.target.closest('.gn');if(g&&o.onOpen)o.onOpen(idx.get(g.dataset.id))});
  svg.addEventListener('wheel',e=>{if(o.local&&!e.ctrlKey)return;e.preventDefault();const r=svg.getBoundingClientRect(),mx=e.clientX-r.left-W/2,my=e.clientY-r.top-H/2,k2=Math.min(4,Math.max(.25,k*Math.exp(-e.deltaY*.0015)));
    tx=mx-(mx-tx)*k2/k;ty=my-(my-ty)*k2/k;k=k2;fitted=true;draw()},{passive:false});
  function lit(id,cls){svg.classList.toggle(cls,!!id);if(!id){nodes.forEach(n=>n.el.classList.remove(cls+'-on'));edges.forEach(e=>e.el.classList.remove(cls+'-on'));return}
    const s=nb.get(id);nodes.forEach(n=>n.el.classList.toggle(cls+'-on',n.id===id||s.has(n.id)));edges.forEach(e=>e.el.classList.toggle(cls+'-on',e.s.id===id||e.t.id===id))}
  function hover(id){lit(id||sel,'hov')}
  function select(id,center){sel=id;nodes.forEach(n=>n.el.classList.toggle('sel',n.id===id));hover(null);
    const n=id&&idx.get(id);if(n&&center){tx=-n.x*k;ty=-n.y*k;fitted=true;draw()}o.onSelect&&o.onSelect(n||null)}
  function search(q){svg.classList.toggle('q',!!q);const Q=q.toLowerCase();nodes.forEach(n=>n.el.classList.toggle('qm',!!q&&(n.name+n.full+(n.desc||'')).toLowerCase().includes(Q)))}
  heat(1);
  return{select,search,show(kind,on){hidden[kind]=!on;fitted=false;heat(.6)},reheat(){nodes.forEach((n,i)=>{const a=i*2.4,r=40+i*9;n.x=Math.cos(a)*r;n.y=Math.sin(a)*r;n.vx=n.vy=0});fitted=false;alpha=1;heat(1)}};
};
