/* 建置：node tools/build.js
   1. 依 js/chapters、js/eng、js/pages 的檔案，重寫 index.html 內 <!-- AUTO:BEGIN --> … <!-- AUTO:END --> 的 <script> 清單
   2. 把 quiz/*.md 內嵌成 js/data/quiz_builtin.js（雙擊 index.html 就能用，不需要 fetch）
   新增或刪除章節檔、改題庫後都要執行一次。 */
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const rd=p=>fs.readFileSync(path.join(root,p),'utf8');
const ls=(d,ext)=>fs.existsSync(path.join(root,d))?fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith(ext)).sort():[];

// 1. 題庫內嵌
const bank={};
for(const f of ls('quiz','.md'))bank[f.replace(/\.md$/,'')]=rd('quiz/'+f).replace(/\r/g,'');
fs.writeFileSync(path.join(root,'js/data/quiz_builtin.js'),
  '/* 自動產生：node tools/build.js。請改 quiz/*.md，不要直接改這個檔 */\nHV.quizRaw='+JSON.stringify(bank,null,0).replace(/","/g,'",\n"')+';\n');

// 2. index.html script 清單
const pages=ls('js/pages','.js'),chapters=ls('js/chapters','.js'),eng=ls('js/eng','.js');
const tag=p=>`<script src="${p}"></script>`;
const block=['<!-- AUTO:BEGIN 由 tools/build.js 產生，請勿手改 -->',
  ...pages.map(f=>tag('js/pages/'+f)),
  ...chapters.map(f=>tag('js/chapters/'+f)),
  ...eng.map(f=>tag('js/eng/'+f)),
  '<!-- AUTO:END -->'].join('\n');
let html=rd('index.html');
if(!/<!-- AUTO:BEGIN[\s\S]*?<!-- AUTO:END -->/.test(html)){console.error('index.html 找不到 AUTO 標記');process.exit(1)}
html=html.replace(/<!-- AUTO:BEGIN[\s\S]*?<!-- AUTO:END -->/,block);
fs.writeFileSync(path.join(root,'index.html'),html);
console.log(`build 完成：${chapters.length} 章、${eng.length} 個工程分頁檔、${Object.keys(bank).length} 份題庫`);
