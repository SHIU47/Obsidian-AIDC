/* 空氣線圖 SVG 引擎、拖曳、結果卡片 ro / kv、ADP 求解 */
const charts=[];
function mkChart(id,o={}){
  const svg=$(id);
  const c={svg,id,tmin:o.tmin??0,tmax:o.tmax??50,wmax:o.wmax??30,x0:46,x1:690,y0:468,y1:14,hl:null};
  c.X=t=>c.x0+(t-c.tmin)/(c.tmax-c.tmin)*(c.x1-c.x0);
  c.Y=W=>c.y0-(W*1000)/c.wmax*(c.y0-c.y1);
  c.T=x=>c.tmin+(x-c.x0)/(c.x1-c.x0)*(c.tmax-c.tmin);
  c.Wv=y=>(c.y0-y)/(c.y0-c.y1)*c.wmax/1000;
  svg.setAttribute('viewBox','0 0 760 512');
  svg.innerHTML='<g class="base"></g><g class="over"></g>';
  c.base=svg.querySelector('.base');c.over=svg.querySelector('.over');
  charts.push(c);drawBase(c);rsz.observe(svg);return c;
}
const pth=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
function drawBase(c){
  const {X,Y,x0,x1,y0,y1,tmin,tmax,wmax}=c, cp=c.id+'-cp', s=[];
  s.push(`<defs><clipPath id="${cp}"><rect x="${x0}" y="${y1}" width="${x1-x0}" height="${y0-y1}"/></clipPath></defs>`);
  // grid
  let gr='';
  for(let t=Math.ceil(tmin);t<=tmax;t++)gr+=`<line class="${t%5?'g1':'g2'}" x1="${X(t)}" x2="${X(t)}" y1="${y1}" y2="${y0}"/>`;
  for(let w=0;w<=wmax;w++)gr+=`<line class="${w%2?'g1':'g2'}" x1="${x0}" x2="${x1}" y1="${Y(w/1000)}" y2="${Y(w/1000)}"/>`;
  s.push(`<g class="ly ly-db ly-w">${gr}</g>`);
  // v lines
  let lv='';
  for(let k=78;k<=95;k++){const v=k/100,tB=v*S.P/0.287042-273.15;
    const Wv=t=>(v*S.P/(0.287042*(t+273.15))-1)/1.607858;
    const tT=bis(t=>Wv(t)-Ws(t),tB-45,tB);
    if(tB<tmin-5||tT>tmax)continue;
    lv+=`<line class="l-v" x1="${X(tB)}" y1="${Y(0)}" x2="${X(tT)}" y2="${Y(Wv(tT))}"/>`;
    if(k%2===0&&tB>tmin+1&&tB<tmax-1)lv+=`<text class="t-v" x="${X(tB)+3}" y="${y0-5}">${v.toFixed(2)}</text>`;}
  s.push(`<g class="ly ly-v" clip-path="url(#${cp})">${lv}</g>`);
  // enthalpy lines
  let lh='';const hlab=[];
  for(let h=0;h<=130;h+=10){const tS=bis(t=>H(t,Ws(t))-h,-30,60);const tE=h/1.006;const pts=[];
    for(let i=0;i<=10;i++){const t=tS+(tE-tS)*i/10;pts.push([X(t),Y((h-1.006*t)/(2501+1.86*t))])}
    lh+=`<path class="l-h" d="${pth(pts)}"/>`;
    const a=pts[0],b=pts[1],dx=a[0]-b[0],dy=a[1]-b[1],L=Math.hypot(dx,dy),ex=a[0]+dx/L*16,ey=a[1]+dy/L*16;
    if(a[0]>x0+6&&a[1]>y1+6&&a[0]<x1)hlab.push(`<line class="l-h" style="stroke-dasharray:none" x1="${a[0]}" y1="${a[1]}" x2="${ex}" y2="${ey}"/><text class="t-h" x="${ex-2}" y="${ey-2}" text-anchor="end">${h}</text>`);}
  s.push(`<g class="ly ly-h" clip-path="url(#${cp})">${lh}</g>`);
  // wet bulb
  let lw='';
  for(let b=0;b<=34;b+=2){const w0=Ws(b);if(g(w0)>wmax+2)continue;const tE=b+(2501-2.326*b)*w0/1.006,pts=[];
    for(let i=0;i<=8;i++){const t=b+(tE-b)*i/8;pts.push([X(t),Y(Math.max(0,Wtwb(t,b)))])}
    lw+=`<path class="l-wb" d="${pth(pts)}"/>`;
    if(b%4===0&&b>tmin&&g(w0)<wmax-1){const t=b+3;lw+=`<text class="t-wb" x="${X(t)+2}" y="${Y(Wtwb(t,b))+12}">${b}</text>`}}
  s.push(`<g class="ly ly-wb" clip-path="url(#${cp})">${lw}</g>`);
  // RH
  let lr='';
  for(let rh=10;rh<=90;rh+=10){const pts=[];let last=null;
    for(let t=tmin;t<=tmax+.01;t+=.5){const W=Wpw(rh/100*ps(t));pts.push([X(t),Y(W)]);if(g(W)>wmax)break}
    lr+=`<path class="l-rh${rh===50?' m':''}" d="${pth(pts)}"/>`;
    let tl=rh>=50?27:tmax-3;
    const Wl=Wpw(rh/100*ps(tl));lr+=`<text class="t-rh" x="${X(tl)+3}" y="${Y(Wl)+12}">${rh}%</text>`;}
  s.push(`<g class="ly ly-rh" clip-path="url(#${cp})">${lr}</g>`);
  // mask + saturation
  const tW=Math.min(tmax,bis(t=>g(Ws(t))-wmax,tmin,tmax+20));const sp=[];
  for(let t=tmin;t<tW;t+=.25)sp.push([X(t),Y(Ws(t))]);sp.push([X(tW),Y(Ws(tW))]);
  s.push(`<path class="mask" d="M${x0} ${y1-2}L${X(tW)} ${y1-2}L${sp.slice().reverse().map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}L${x0} ${y1-2}Z"/>`);
  s.push(`<g class="ly ly-h">${hlab.join('')}<text class="t-h" x="${x0+8}" y="${y1+32}">外側斜尺：比焓 h (kJ/kg')</text></g>`);
  s.push(`<g class="ly ly-sat"><path class="l-sat" d="${pth(sp)}"/>`);
  for(let t=Math.ceil(tmin/5)*5;t<tW;t+=5){if(t<=tmin)continue;s.push(`<circle cx="${X(t)}" cy="${Y(Ws(t))}" r="2.4" fill="var(--brand)"/><text class="t-sat" x="${X(t)-5}" y="${Y(Ws(t))-4}" text-anchor="end">${t}°</text>`)}
  s.push(`<text class="t-sat" x="${x0+8}" y="${y1+16}">飽和線上 DB = WB = DP</text></g>`);
  // axes
  s.push(`<path class="ax" d="M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}"/>`);
  for(let t=Math.ceil(tmin/5)*5;t<=tmax;t+=5)s.push(`<text class="tk" x="${X(t)}" y="${y0+16}" text-anchor="middle">${t}</text>`);
  for(let w=0;w<=wmax;w+=2)s.push(`<text class="tk" x="${x1+6}" y="${Y(w/1000)+4}">${w}</text>`);
  s.push(`<text class="at" x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle">乾球溫度 DB (°C)</text>`);
  s.push(`<text class="at" x="${x1+54}" y="${(y0+y1)/2}" text-anchor="middle" transform="rotate(90 ${x1+54} ${(y0+y1)/2})">絕對濕度 W (g/kg')</text>`);
  s.push(`<text class="t-v" x="${x0+4}" y="${y0-18}">比容 v (m³/kg')</text>`);
  c.base.innerHTML=s.join('');
}
const rsz=new ResizeObserver(es=>{for(const e of es)e.target.classList.toggle('sm',e.contentRect.width>0&&e.contentRect.width<560)});
function redrawAll(){charts.forEach(drawBase);renders.forEach(fn=>fn())}
const renders=[];
/* overlay helpers: a,b = {t,W} */
const Pt=(c,a,k,lab,dx=10,dy=-10,anc='start',r=6)=>`<g class="${k}"><circle class="o-pt" cx="${c.X(a.t)}" cy="${c.Y(a.W)}" r="${r}"/>${lab?`<text class="o-pl" x="${c.X(a.t)+dx}" y="${c.Y(a.W)+dy}" text-anchor="${anc}">${lab}</text>`:''}</g>`;
const Ln=(c,a,b,k)=>`<line class="o-ln ${k}" x1="${c.X(a.t)}" y1="${c.Y(a.W)}" x2="${c.X(b.t)}" y2="${c.Y(b.W)}"/>`;
const LnXY=(x1,y1,x2,y2,k)=>`<line class="o-ln ${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
function Ar(c,a,b,k,lab,lpos=1){const x1=c.X(a.t),y1=c.Y(a.W),x2=c.X(b.t),y2=c.Y(b.W),dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);
  if(L<4)return '';const ux=dx/L,uy=dy/L,hx=x2-ux*13,hy=y2-uy*13,px=-uy*6,py=ux*6;
  let s=`<g class="${k}"><line class="o-ar" x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}"/><path class="o-hd" d="M${x2} ${y2}L${hx+px} ${hy+py}L${hx-px} ${hy-py}Z"/>`;
  if(lab){const lx=x1+dx*lpos+ux*8,ly=y1+dy*lpos+uy*8;s+=`<text class="o-sm" x="${lx}" y="${ly+4}" text-anchor="${ux<-0.3?'end':ux>0.3?'start':'middle'}">${lab}</text>`}
  return s+'</g>';}
function svgPt(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):null}
function drag(c,fn){let on=false;const mv=e=>{const p=svgPt(c.svg,e);if(!p)return;let t=Math.max(c.tmin+.5,Math.min(c.tmax-1,c.T(p.x)));let W=Math.max(.0005,Math.min(c.Wv(p.y),Ws(t)*.999,c.wmax/1000*.98));fn(t,W)};
  c.svg.addEventListener('pointerdown',e=>{on=true;c.svg.setPointerCapture(e.pointerId);mv(e)});
  c.svg.addEventListener('pointermove',e=>{if(on)mv(e)});
  c.svg.addEventListener('pointerup',()=>on=false);c.svg.addEventListener('pointercancel',()=>on=false);
  c.svg.classList.add('drag');}
const out=(id,v)=>{$(id).textContent=v};
const kv=items=>'<dl class="kv">'+items.map(([l,v,u])=>`<dt>${l}</dt><dd>${v}${u?`<small>${u}</small>`:''}</dd>`).join('')+'</dl>';
const ro=items=>'<div class="ro">'+items.map(([l,v,u,w])=>`<div${w?' class="w"':''}><span>${l}</span><b>${v}${u?`<small>${u}</small>`:''}</b></div>`).join('')+'</div>';

const HG=2676; // 100°C 飽和蒸汽焓
function adpOn(A,B){ // extend A->B beyond B to saturation
  const fn=s=>{const t=A.t+s*(B.t-A.t),W=A.W+s*(B.W-A.W);return W-Ws(t)};
  if(fn(1)>=0)return null;let hi=1;while(hi<40&&fn(hi)<0)hi*=1.5;if(fn(hi)<0)return null;
  const s=bis(fn,1,hi),t=A.t+s*(B.t-A.t);if(t<-5)return null;return st(t,Ws(t))}


