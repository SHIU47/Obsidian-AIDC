/* 濕空氣性質（ASHRAE Hyland-Wexler）與共用小工具 */
const S={P:101.325};
const NS='http://www.w3.org/2000/svg';
const ps=t=>{const T=t+273.15;let l;if(t>=0)l=-5800.2206/T+1.3914993-0.048640239*T+4.1764768e-5*T*T-1.4452093e-8*T**3+6.5459673*Math.log(T);else l=-5674.5359/T+6.3925247-0.009677843*T+6.2215701e-7*T*T+2.0747825e-9*T**3-9.484024e-13*T**4+4.1635019*Math.log(T);return Math.exp(l)/1000};
const Wpw=pw=>0.621945*pw/(S.P-pw);
const pwW=W=>W*S.P/(0.621945+W);
const Ws=t=>Wpw(ps(t));
const H=(t,W)=>1.006*t+W*(2501+1.86*t);
const tHW=(h,W)=>(h-2501*W)/(1.006+1.86*W);
const V=(t,W)=>0.287042*(t+273.15)*(1+1.607858*W)/S.P;
const Wtwb=(t,b)=>{const w=Ws(b);return b>=0?((2501-2.326*b)*w-1.006*(t-b))/(2501+1.86*t-4.186*b):((2830-0.24*b)*w-1.006*(t-b))/(2830+1.86*t-2.1*b)};
function bis(f,a,b,n=60){let fa=f(a);for(let i=0;i<n;i++){const m=(a+b)/2,fm=f(m);if((fm>0)===(fa>0)){a=m;fa=fm}else b=m}return (a+b)/2}
const dpW=W=>{const pw=pwW(Math.max(W,1e-7));return bis(t=>ps(t)-pw,-70,90)};
const wbTW=(t,W)=>bis(b=>Wtwb(t,b)-W,-50,t);
function st(t,W){W=Math.max(W,0);const pw=pwW(W);return{t,W,rh:pw/ps(t)*100,h:H(t,W),v:V(t,W),dp:dpW(W),wb:wbTW(t,W),pw}}
const stRH=(t,rh)=>st(t,Wpw(rh/100*ps(t)));
const f=(x,d=1)=>(Number.isFinite(x)?x:0).toFixed(d);
const g=W=>W*1000;
const $=id=>document.getElementById(id);

