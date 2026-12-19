# 校園載入與漫遊效能追蹤

使用 Apple M3、Chrome 和 Metal。桌機為 960 × 540，手機為 Chrome 觸控模擬 390 × 740。載入從注入本機程式至首次讀回畫面，不包括網路下載。固定視角每次都同步讀回像素，不能直接換算成操作 FPS。

## 第 8 階段　拆分建模程式

入口從 1,923 行縮至 204 行。依原順序建立基本幾何、配置、立面、廊道、校門、操場、圖書館、植栽、通道與視角，最後去重與烘焙接觸陰影。球場與廣場的高度查詢保留延遲呼叫。跑道測試直接讀取新模組。

桌機首次畫面 1,774 ms，手機模擬 1,447 ms。兩者都是 71,116 個實例，重複數為零。詳見 [桌機](8-desktop.json) 和 [手機模擬](8-mobile.json)。

重現時先執行 `npm run build:pages`，接著執行 `npm run bench -- 8` 和 `npm run bench -- 8 --mobile`。執行 `CAMPUS_BASELINE=bc34d2a CAMPUS_SUFFIX=-8 node scripts/visual-regression.cjs` 比對拆分前版本。後續測試替換階段編號即可。

與 bc34d2a 比對 174 個預設視角及兩種鳥瞰，共 176 張，像素差異為零。見 [比對紀錄](visual-8.json)。
