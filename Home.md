---
type: index
---

# Home

AIDC 空調／液冷知識庫總入口。

| 區塊 | 入口 | 內容 |
|:--|:--|:--|
| 工程知識庫 | [[wiki/index\|工程知識庫索引]] | 學習模組、概念（9 類）、比較、廠商 |
| NVIDIA DSX | [[DSX/DSX總覽\|DSX 總覽]] | DSX 設計指引與參考設計研究 |
| 氣象 | [[天氣統計/10年天氣統計\|10年天氣統計]] | 全球資料中心城市 10 年氣象統計（自動產生） |

## 網頁工具（GitHub Pages）

- [AIDC Engineer 測驗遊戲](https://shiu47.github.io/Obsidian-AIDC/game/)
- [10年天氣統計](https://shiu47.github.io/Obsidian-AIDC/Tools/Weather-Stats/)

## 資料夾規則

| 資料夾 | 用途 | Obsidian 顯示 |
|:--|:--|:--|
| `wiki/` | 工程知識頁（game 出題腳本讀這個路徑，不要改名） | ✅ |
| `DSX/` | NVIDIA DSX 研究筆記 | ✅ |
| `天氣統計/` | 由 `Tools/Weather-Stats/pipeline/fetch-weather.js` 自動產生，請勿手動編輯城市頁 | ✅（關聯圖預設篩掉） |
| `game/`、`Tools/` | 網頁程式碼（路徑等於網址，不要搬動） | ❌ 已排除 |
| `_export/` | NotebookLM 用的合併檔（`wiki/fix_encoding_and_consolidate.ps1` 產生） | ❌ 已排除 |
