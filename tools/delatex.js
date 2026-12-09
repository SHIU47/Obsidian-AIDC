/* 把題庫（quiz/*.md）與工程分頁（js/eng/*.js）中的 LaTeX 行內公式 $...$ 轉成一般文字。
   網站沒有數學排版引擎，$\Delta T$ 這類寫法會原樣露出。
   用法：node tools/delatex.js [--dry]
   quiz：轉成 Unicode 純文字（選項用 esc 輸出，不能含 HTML）
   eng ：轉成 HTML（<sub>/<sup>） */
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const BS='\\';
const SYM={times:'×',Delta:'Δ',eta:'η',approx:'≈',rho:'ρ',propto:'∝',cdot:'·',le:'≤',leq:'≤',ge:'≥',geq:'≥',circ:'°',pi:'π',mu:'μ',varepsilon:'ε',epsilon:'ε',sum:'Σ',lceil:'⌈',rceil:'⌉',beta:'β',alpha:'α',gamma:'γ',lambda:'λ',sigma:'σ',theta:'θ',omega:'ω',phi:'φ',Rightarrow:'⇒',rightarrow:'→',to:'→',pm:'±',infty:'∞',neq:'≠',degree:'°',min:'min',max:'max',ln:'ln',log:'log',quad:' ',qquad:'  '};
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺','n':'ⁿ'};
const SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','-':'₋','+':'₊'};

function group(s,i){ // s[i]==='{' → [content, nextIndex]
  let d=0,j=i;
  for(;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'){d--;if(d===0)break}}
  return [s.slice(i+1,j),j+1];
}
function arg(s,i){ // 取一個參數：{...} 或單一字元
  while(s[i]===' ')i++;
  if(s[i]==='{')return group(s,i);
  if(s[i]===BS){const m=/^\\([a-zA-Z]+)/.exec(s.slice(i));if(m)return [s.slice(i,i+m[0].length),i+m[0].length]}
  return [s[i]||'',i+1];
}
const simple=t=>/^[\wΔηρπμα-ω.·°%²³⁻]+$/u.test(t.trim());
function conv(s,html){
  let o='',i=0;
  while(i<s.length){
    const c=s[i];
    if(c===BS){
      const m=/^\\([a-zA-Z]+|.)/.exec(s.slice(i));const cmd=m[1];i+=m[0].length;
      if(cmd==='text'||cmd==='mathrm'||cmd==='mathbf'||cmd==='operatorname'||cmd==='textbf'){const [a,n]=arg(s,i);i=n;o+=conv(a,html);continue}
      if(cmd==='frac'||cmd==='dfrac'||cmd==='tfrac'){const [a,n]=arg(s,i);const [b,n2]=arg(s,n);i=n2;const A=conv(a,html),B=conv(b,html);o+=(simple(A)?A:'('+A+')')+'/'+(simple(B)?B:'('+B+')');continue}
      if(cmd==='sqrt'){const [a,n]=arg(s,i);i=n;const A=conv(a,html);o+='√'+(simple(A)?A:'('+A+')');continue}
      if(cmd==='dot'){const [a,n]=arg(s,i);i=n;o+=conv(a,html)+'̇';continue}
      if(cmd==='bar'||cmd==='overline'){const [a,n]=arg(s,i);i=n;o+=conv(a,html)+'̄';continue}
      if(cmd==='left'||cmd==='right'||cmd==='displaystyle'||cmd==='limits')continue;
      if(cmd===','||cmd===';'||cmd===' '||cmd==='!'){o+=cmd==='!'?'':' ';continue}
      if(cmd==='%'||cmd==='{'||cmd==='}'||cmd==='_'||cmd==='$'||cmd==='#'){o+=cmd;continue}
      if(SYM[cmd]!=null){o+=SYM[cmd];if(/^[A-Za-z]/.test(cmd)&&/[Ͱ-Ͽ]/.test(SYM[cmd])){let j=i;while(s[j]===' ')j++;if(/[A-Za-z\\]/.test(s[j]||''))i=j}continue}
      o+=cmd;continue; // 未知指令：保留名稱、去掉反斜線
    }
    if(c==='^'||c==='_'){
      i++;let [a,n]=arg(s,i);i=n;
      if(a===BS+'circ'){o+='°';continue}
      const A=conv(a,html);
      if(html){o+=(c==='^'?'<sup>':'<sub>')+A+(c==='^'?'</sup>':'</sub>');continue}
      const map=c==='^'?SUP:SUB;
      if([...A].every(ch=>map[ch]))o+=[...A].map(ch=>map[ch]).join('');
      else o+=(c==='^'?'^':'_')+(A.length>1&&c==='^'?'('+A+')':A);
      continue;
    }
    if(c==='{'||c==='}'){i++;continue}
    o+=c;i++;
  }
  return o.replace(/ {2,}/g,' ');
}
function fixText(text,html){
  // 跳過 ```svg 區塊
  return text.split(/(```svg[\s\S]*?```)/).map((part,k)=>k%2?part:part.replace(/\$([^$\n]+?)\$/g,(m,inner)=>{
    return conv(inner,html).trim();
  })).join('');
}
const dry=process.argv.includes('--dry');
let total=0;
for(const f of fs.readdirSync(path.join(ROOT,'quiz')).filter(f=>f.endsWith('.md'))){
  const p=path.join(ROOT,'quiz',f),s=fs.readFileSync(p,'utf8'),t=fixText(s,false);
  if(s!==t){const n=(s.match(/\$[^$\n]+?\$/g)||[]).length;total+=n;console.log(f,n);if(!dry)fs.writeFileSync(p,t)}
}
for(const f of fs.readdirSync(path.join(ROOT,'js/eng')).filter(f=>f.endsWith('.js'))){
  const p=path.join(ROOT,'js/eng',f),s=fs.readFileSync(p,'utf8');
  // 模板字串內反斜線是雙寫的：先還原成單一再轉換
  const t=s.replace(/\$(?!\{)([^$\n`]{1,200}?)\$(?!\{)/g,(m,inner)=>conv(inner.replace(/\\\\/g,BS),true).trim().replace(/<(?!\/?su[bp]>)/g,'&lt;'));
  if(s!==t){console.log(f,'(eng)');if(!dry)fs.writeFileSync(p,t)}
}
console.log('total quiz spans',total,dry?'(dry run)':'');
