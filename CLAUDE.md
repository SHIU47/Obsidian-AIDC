# CLAUDE.md — 開發規則

給接手這個專案的 AI（Claude、Gemini）看的約定。修改前先讀 README.md 的資料夾結構。

## 原則

- 無建置步驟、無框架：純 HTML + CSS + 原生 JS，`index.html` 依序載入各檔。
- 所有檔案共用全域作用域（classic script），核心工具直接以全域名稱使用，不要改成 ES module。
- 新功能優先放進新檔案，不要把章節程式碼寫進 `app.js` 或 `index.html`。
- 使用者語言：繁體中文（台灣用語），工程術語保留英文（MAU、ADP、COP、NPSH…）。
- 不寫基礎入門說明，直接講技術細節；數值需標示設計值或經驗值來源，示意模型要註明。

## 章節模組介面

```js
HV.mod({
  id:'hex',                 // 唯一、只用英文小寫，不可含 "-"（路由用 #id-quiz）
  group:'plant',            // 'air' 空氣側 或 'plant' 冷熱源與水側
  order:65,                 // 側欄排序
  name:'熱交換器',           // 完整標題
  short:'熱交換器',          // 側欄與關係圖節點名稱
  desc:'一句話說明',
  links:['chiller','cdu'],  // 相關章節或規劃中 id（單向寫即可，自動雙向）
  concepts:['approach'],    // 觀念 id（js/data/concepts.js）
  html:`<div class="band">…</div>`,   // 「學習」分頁內容
  init(){ … }               // 互動邏輯；元素 id 要加章節前綴避免衝突
});
```

## 可直接使用的共用工具

- 濕空氣：`stRH(t,rh)`、`st(t,W)`、`Ws(t)`、`Wtwb(t,wb)`、`H(t,W)`、`tHW(h,W)`、`ps(t)`、`dpW(W)`，W 單位 kg/kg'。
- 線圖：`mkChart(svgId,{tmin,tmax,wmax})`，回傳物件的 `over` 圖層畫 `Pt / Ln / Ar`；`drag(chart,fn)` 拖曳；`adpOn(A,B)` 求 ADP。
- UI：`$(id)`、`out(id,text)`、`f(x,digits)`、`ro([[標籤,值,單位]])` 大字卡、`kv([...])` 條列。
- 樣式元件：`.band .intro .work .chartbox .card .grp .sl .lc .grid3 .alert.ok/.mid/.bad .stack`（表格手機自動直排）。

## 題庫

- 每章 6–10 題，單選與計算題混合；選項中的錯誤答案要是常見誤解，而不是明顯錯誤。
- 計算題答案先用本專案的 `psychro.js` 實算驗證，再寫進 `answer:`。

## 檢查清單

- 每個 `js/**/*.js` 通過 `node --check`。
- 以 `python -m http.server` 開啟，確認主控台無錯誤、各章三個分頁正常、手機寬度（390px）可用。
