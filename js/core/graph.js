/* 關係圖引擎（分層力導向圖，無外部函式庫）
   節點：sys 系統（大節點）→ chapter 章節 / plan 規劃中 → concept 觀念
   預設只顯示系統；點系統展開它的設備，避免 40+ 節點糊成一團 */
HV.graphData=function(){
  const N=new Map(),E=new Map();
  const add=n=>{if(!N.has(n.id))N.set(n.id,n)};
  const S=new Map(HV.systems.map(s=>[s.id,s]));
  HV.systems.forEach(s=>add({id:'s:'+s.id,name:s.name,full:s.name,desc:s.desc,kind:'sys',sys:s.id,color:s.color}));
  const mods=HV.mods.filter(m=>m.sys!=='home');
  mods.forEach(m=>add({id:m.id,name:m.short,full:m.name,desc:m.desc,kind:'chapter',sys:m.sys,dom:m.dom,color:S.get(m.sys)?.color}));
  HV.planned.forEach(p=>add({id:p.id,name:p.name,full:p.name,desc:p.desc,kind:'plan',sys:p.sys,dom:p.dom,color:S.get(p.sys)?.color}));
  HV.concepts.forEach(c=>add({id:'c:'+c.id,name:c.name,full:c.name,desc:c.desc,kind:'concept',home:c.home}));
  const link=(a,b,t)=>{if(!N.has(a)||!N.has(b)||a===b)return;const k=a<b?a+'|'+b:b+'|'+a;if(!E.has(k))E.set(k,{s:a,t:b,type:t})};
  const items=[...mods,...HV.planned.filter(p=>!mods.some(m=>m.id===p.id))];
  items.forEach(m=>{link('s:'+m.sys,m.id,'m');(m.links||[]).forEach(x=>link(m.id,x,'l'));(m.concepts||[]).forEach(c=>link(m.id,'c:'+c,'c'))});
  HV.concepts.forEach(c=>c.home&&link('c:'+c.id,c.home,'c'));
  // 系統之間：由章節的跨系統連結彙整
  items.forEach(m=>(m.links||[]).forEach(x=>{const o=N.get(x);if(o&&o.sys&&o.sys!==m.sys)link('s:'+m.sys,'s:'+o.sys,'s')}));
  const nodes=[...N.values()],edges=[...E.values()];
  nodes.forEach(n=>n.deg=0);edges.forEach(e=>{N.get(e.s).deg++;N.get(e.t).deg++});
  return{nodes,edges,N};
};
/* 一個章節的一跳鄰居（含所屬系統） */
HV.subgraph=function(D,id){
  const keep=new Set([id]);D.edges.forEach(e=>{if(e.s===id)keep.add(e.t);if(e.t===id)keep.add(e.s)});
  return{nodes:D.nodes.filter(n=>keep.has(n.id)),edges:D.edges.filter(e=>keep.has(e.s)&&keep.has(e.t)&&e.type!=='s'),N:D.N};
};
HV.graph=function(box,data,o={}){
  const NS='http://www.w3.org/2000/svg',svg=box.querySelector('svg');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes=data.nodes.map((n,i)=>{const a=i*2.4,r=40+i*9;return{...n,x:o.focus===n.id?0:Math.cos(a)*r,y:o.focus===n.id?0:Math.sin(a)*r,vx:0,vy:0}});
  const idx=new Map(nodes.map(n=>[n.id,n]));
  // 系統節點先排成一圈，章節從所屬系統長出來
  const sysN=nodes.filter(n=>n.kind==='sys');sysN.forEach((n,i)=>{const a=i/sysN.length*Math.PI*2-Math.PI/2;n.x=Math.cos(a)*170;n.y=Math.sin(a)*170});
  nodes.forEach(n=>{if(n.kind!=='sys'&&n.sys&&idx.get('s:'+n.sys)&&o.focus!==n.id){const s=idx.get('s:'+n.sys);n.x=s.x+(Math.random()-.5)*30;n.y=s.y+(Math.random()-.5)*30}});
  const edges=data.edges.filter(e=>idx.has(e.s)&&idx.has(e.t)).map(e=>({s:idx.get(e.s),t:idx.get(e.t),type:e.type}));
  const nb=new Map(nodes.map(n=>[n.id,new Set()]));edges.forEach(e=>{nb.get(e.s.id).add(e.t.id);nb.get(e.t.id).add(e.s.id)});
  const R=n=>n.kind==='sys'?20:n.kind==='concept'?3.5+Math.min(n.deg,6)*.6:n.kind==='plan'?6.5:8+Math.min(n.deg,10)*.8;
  const st={concept:false,plan:true,dom:'all',open:new Set(o.expandAll?HV.systems.map(s=>s.id):[])};
  const vis=n=>{
    if(o.local)return true;
    if(n.kind==='sys')return true;
    if(n.kind==='concept'){if(!st.concept)return false;for(const x of nb.get(n.id)){const m=idx.get(x);if(m.kind==='chapter'&&visC(m))return true}return false}
    return visC(n)};
  const visC=n=>(n.kind!=='plan'||st.plan)&&st.open.has(n.sys)&&(st.dom==='all'||!n.dom||n.dom.includes(st.dom));
  const visE=e=>vis(e.s)&&vis(e.t)&&(e.type!=='s'||o.local||!(st.open.has(e.s.sys)&&st.open.has(e.t.sys)));
  let W=0,H=0,k=1,tx=0,ty=0,alpha=1,alphaT=0,raf=0,fitted=false,sel=null;
  svg.innerHTML='';const root=document.createElementNS(NS,'g'),gE=document.createElementNS(NS,'g'),gN=document.createElementNS(NS,'g');
  root.append(gE,gN);svg.append(root);
  edges.forEach(e=>{e.el=document.createElementNS(NS,'line');e.el.setAttribute('class','ge t-'+e.type);gE.append(e.el)});
  nodes.forEach(n=>{const g=document.createElementNS(NS,'g');g.setAttribute('class',`gn k-${n.kind}${o.focus===n.id?' focus':''}`);
    if(n.color)g.style.setProperty('--c',n.color);
    g.innerHTML=n.kind==='sys'?`<circle r="${R(n)}"/><text class="cnt" dy="4" text-anchor="middle"></text><text y="${R(n)+16}" text-anchor="middle"></text>`:`<circle r="${R(n)}"/><text y="${R(n)+13}" text-anchor="middle"></text>`;
    g.lastChild.textContent=n.name;
    if(n.kind==='sys'){const c=nodes.filter(x=>x.sys===n.sys&&x.kind!=='sys');g.querySelector('.cnt').textContent=c.filter(x=>x.kind==='chapter').length+'/'+c.length}
    g.dataset.id=n.id;n.el=g;gN.append(g)});
  function tick(){
    const vn=nodes.filter(vis);
    for(let i=0;i<vn.length;i++)for(let j=i+1;j<vn.length;j++){const a=vn[i],b=vn[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2<1){dx=Math.random()-.5;dy=Math.random()-.5;d2=1}
      const LM=o.local?2.2:1.35,ch=x=>x.kind==='concept'?110:x.kind==='sys'?900:330,sa=ch(a)*LM,sb=ch(b)*LM,w=alpha/Math.max(d2,30);
      a.vx-=dx*sb*w;a.vy-=dy*sb*w;b.vx+=dx*sa*w;b.vy+=dy*sa*w}
    for(const e of edges){const s=e.s,t=e.t;if(!visE(e))continue;
      let dx=t.x+t.vx-s.x-s.vx,dy=t.y+t.vy-s.y-s.vy,l=Math.hypot(dx,dy)||1;
      const dist=(e.type==='c'?55:e.type==='m'?75:e.type==='s'?230:130)*(o.local?1.6:1),str=e.type==='l'?.12:e.type==='s'?.2:.35;
      const f=(l-dist)/l*alpha*str,bs=s.kind==='sys'?1:t.kind==='sys'?0:nb.get(s.id).size/(nb.get(s.id).size+nb.get(t.id).size);dx*=f;dy*=f;t.vx-=dx*bs;t.vy-=dy*bs;s.vx+=dx*(1-bs);s.vy+=dy*(1-bs)}
    for(const n of vn){n.vx-=n.x*.03*alpha;n.vy-=n.y*.03*alpha;
      if(n.fx!=null){n.x=n.fx;n.y=n.fy;n.vx=n.vy=0}else{n.vx*=.6;n.vy*=.6;n.x+=n.vx;n.y+=n.vy}}
    alpha+=(alphaT-alpha)*.03;
  }
  function draw(){
    root.setAttribute('transform',`translate(${W/2+tx} ${H/2+ty}) scale(${k})`);
    svg.classList.toggle('zin',k>=1.25);
    for(const e of edges){const v=visE(e);e.el.style.display=v?'':'none';if(v){e.el.setAttribute('x1',e.s.x);e.el.setAttribute('y1',e.s.y);e.el.setAttribute('x2',e.t.x);e.el.setAttribute('y2',e.t.y)}}
    for(const n of nodes){const v=vis(n);n.el.style.display=v?'':'none';if(v)n.el.setAttribute('transform',`translate(${n.x} ${n.y})`);
      if(n.kind==='sys')n.el.classList.toggle('open',st.open.has(n.sys))}
  }
  function fit(){const vn=nodes.filter(vis);if(!vn.length||!W)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    vn.forEach(n=>{x0=Math.min(x0,n.x-40);x1=Math.max(x1,n.x+40);y0=Math.min(y0,n.y-25);y1=Math.max(y1,n.y+40)});
    k=Math.min(1.8,Math.max(.3,Math.min(W/(x1-x0),H/(y1-y0))*.92));tx=-(x0+x1)/2*k;ty=-(y0+y1)/2*k;fitted=true;draw()}
  function loop(){raf=0;tick();if(!fitted&&alpha<.12)fit();draw();if(alpha>.004||alphaT>0)raf=requestAnimationFrame(loop);else if(!fitted)fit()}
  function heat(a=.5){alpha=Math.max(alpha,a);if(reduce&&!drag){for(let i=0;i<300;i++)tick();alpha=0;if(!fitted)fit();draw();return}if(!raf)raf=requestAnimationFrame(loop)}
  const ro=new ResizeObserver(()=>{const r=svg.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;if(!fitted&&alpha<.12)fit();draw()});ro.observe(svg);
  const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left-W/2-tx)/k,y:(e.clientY-r.top-H/2-ty)/k}};
  let drag=null,pan=null;
  svg.addEventListener('pointerdown',e=>{const g=e.target.closest('.gn');svg.setPointerCapture(e.pointerId);
    if(g){const n=idx.get(g.dataset.id),p=pt(e);drag={n,ox:n.x-p.x,oy:n.y-p.y,sx:e.clientX,sy:e.clientY,moved:false};n.fx=n.x;n.fy=n.y;alphaT=.25;heat(.25)}
    else pan={sx:e.clientX,sy:e.clientY,tx,ty,moved:false}});
  svg.addEventListener('pointermove',e=>{
    if(drag){const p=pt(e);if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>4)drag.moved=true;drag.n.fx=p.x+drag.ox;drag.n.fy=p.y+drag.oy;if(reduce)draw();return}
    if(pan){tx=pan.tx+e.clientX-pan.sx;ty=pan.ty+e.clientY-pan.sy;if(Math.hypot(e.clientX-pan.sx,e.clientY-pan.sy)>4)pan.moved=true;fitted=true;draw();return}
    const g=e.target.closest('.gn');hover(g?g.dataset.id:null)});
  const up=()=>{if(drag){const n=drag.n;n.fx=n.fy=null;alphaT=0;
      if(!drag.moved){if(o.local)o.onOpen&&o.onOpen(n);else{if(n.kind==='sys')toggle(n.sys);select(n.id)}}drag=null;heat(.05)}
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
    const n=id&&idx.get(id);if(n&&!vis(n)&&n.sys){st.open.add(n.sys);spawn(n.sys);heat(.5)}
    if(n&&center){tx=-n.x*k;ty=-n.y*k;fitted=true;draw()}o.onSelect&&o.onSelect(n||null)}
  function spawn(sys){const s=idx.get('s:'+sys);nodes.forEach(n=>{if(n.sys===sys&&n.kind!=='sys'){n.x=s.x+(Math.random()-.5)*40;n.y=s.y+(Math.random()-.5)*40;n.vx=n.vy=0}})}
  function toggle(sys,on){on=on==null?!st.open.has(sys):on;if(on===st.open.has(sys))return;if(on){st.open.add(sys);spawn(sys)}else st.open.delete(sys);fitted=false;heat(.6)}
  function search(q){svg.classList.toggle('q',!!q);const Q=q.toLowerCase();
    nodes.forEach(n=>{const m=!!q&&(n.name+n.full+(n.desc||'')).toLowerCase().includes(Q);n.el.classList.toggle('qm',m);if(m&&!vis(n)&&n.sys&&n.kind!=='sys'){st.open.add(n.sys);spawn(n.sys)}});if(q){fitted=false;heat(.4)}}
  heat(1);
  return{select,search,toggle,
    show(kind,on){st[kind]=on;fitted=false;heat(.6)},
    domain(d){st.dom=d;fitted=false;heat(.6)},
    all(on){HV.systems.forEach(s=>toggle(s.id,on))},
    reheat(){nodes.forEach((n,i)=>{n.vx=n.vy=0});fitted=false;alpha=1;heat(1)}};
};
