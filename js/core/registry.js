/* 註冊中心：章節、工程分頁、觀念、規劃中章節、系統分類、題庫
   載入順序：registry → 資料 → 章節 → app.js；app.js 啟動時才整合，所以各檔可任意順序呼叫 */
const HV={mods:[],planned:[],concepts:[],quizBank:{},engTabs:{},systems:[],
  mod(m){if(this.mods.some(x=>x.id===m.id)){console.warn('重複章節 id：'+m.id);return}this.mods.push(m)},
  /* 工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障），寫在 js/eng/<id>.js */
  eng(id,tabs){this.engTabs[id]=Object.assign(this.engTabs[id]||{},tabs)},
  plan(p){this.planned.push(p)},
  concept(c){if(this.concepts.some(x=>x.id===c.id)){console.warn('重複觀念 id：'+c.id);return}this.concepts.push(c)},
  sys(s){this.systems.push(s)}};
/* 領域 */
HV.DOMAINS={dc:'資料中心',cr:'無塵室'};
/* 章節分頁：key、標籤、簡稱（搜尋篩選用） */
HV.PANES=[
  ['learn','原理'],['design','設計選型'],['review','送審審查'],['build','施工安裝'],['test','測試試車'],['ops','維運故障'],
  ['quiz','測驗'],['links','關聯']];
HV.ENG_PANES=['design','review','build','test','ops'];
