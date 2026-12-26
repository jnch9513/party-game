# 扮嘢大作戰 · Party Game v4 交接

**交接基準**　2026-12-26 香港時間 · [原公開站](https://mimic-madness-hk.satinpetunia128.chatgpt.site/) · Git `main` · `b0866c80b5bd1f361435d338c7e52db56c898cca`

配套檔案為 `PartyGame-v4-Handoff.zip`。解壓後進入 `PartyGame-v4/`。本文件亦放在該目錄，兩份內容相同。以下路徑以此目錄為起點。命令用 Bash，Windows 可用 WSL 或 Git Bash。Python 3.9 以上、Node.js 24 及 Git 用於驗收。只開 LAN 版可用 Node.js 20 以上。

## 1　接手先做甚麼

新對話專案、Git repository 同已部署網站係三件獨立嘅事。將交接包上傳到新對話專案，唔會自動搬走網站、網址、權限或玩家資料。今次交接保留原站，方便新舊版本並行驗收。

```bash
unzip PartyGame-v4-Handoff.zip
cd PartyGame-v4
export KIT="$PWD"
python3 tools/check.py
```

預期最後一行以 `PASS handoff` 開頭。驗收會校驗 SHA-256、在臨時目錄還原 Git、比對 143 個檔案、跑遊戲和資料庫測試、開本機臨時端口測自架版、測新站換址和 LAN 包。無需 npm install 或生產權限。若環境禁止 loopback，可先跑 `python3 tools/prepare.py verify` 及第 7 節三組引擎測試，另在可開本機端口嘅環境跑完整驗收。

| 目標 | 請用 |
| --- | --- |
| 睇原始碼、改遊戲，保留歷史 | 第 3 節 Git 還原 |
| 立即用電腦投影開局 | 第 4 節 LAN |
| 繼續用現有 ChatGPT 託管及原網址 | 第 5A 節，用現有 Site 身份同步最新版本 |
| 搬去另一個獨立 ChatGPT Site | 第 5B 節，新 Site ID、新資料庫、新網址 |
| 冇原平台權限，想自行部署 | 第 6 節，Node.js 24 + SQLite，或 Docker Compose |

**交俾下一個 agent 嘅第一段話**

> 請解壓 PartyGame-v4-Handoff.zip，先讀 HANDOFF.md，再跑 python3 tools/check.py。沿用 v4 神偷爭霸、手機第一身操作同電視匿名俯視。先核對目標係沿用原站、另開新站，定係自架。搬到新站時清除舊 Site 身份，更新 LAN 回網上網址，在獨立環境測試開房、掃碼、兩人對戰、重連、結算同投票。未確定目標前保留原站及原資料庫。交付時列出網址、Git SHA、測試結果、尚未驗證嘅裝置同回復方式。

## 2　包入面有甚麼

| 位置 | 用途 |
| --- | --- |
| `source/` | 直接讀取嘅 v4 Git 工作樹，含隱藏檔、鎖檔、Vite、Worker、D1、所有遊戲程式、測試及素材。原始 `.openai/hosting.json` **仍然指向舊站**。 |
| `history/PartyGame-v4.bundle` | 完整 Git 歷史。含 v1 至 v4 共四個提交。無需原平台憑證就可以 clone。 |
| `history/commits.txt` | 四個完整 SHA 及香港時間。原提交訊息較簡短，實際變更請用 git diff。 |
| `lan/` | 已解開嘅 v4 區域網絡包，和 `source/public/party-kit.zip` 逐檔相符。原包會轉返原公開站。 |
| `artwork/` | 四張夜市背景 PNG 設計稿。遊戲實際讀取 `source/public/market.webp`、`logo.svg`、`favicon.svg`。 |
| `tools/prepare.py` | 校驗原包、匯出無舊站 ID 嘅乾淨模板、改目標網址、打包 JS 同 LAN。只用 Python 標準庫及 Node。 |
| `tools/check.py` | 離線完整驗收，所有改動及測試資料均在臨時目錄。 |
| `selfhost/` | 呢次交接新增嘅獨立 HTTP + SQLite 服務、測試、Dockerfile 及 Compose。原公開站仍用 Worker + D1。 |
| `reference/worker-local-v4.tar.gz` | v4 當時本機編譯輸出，供查問題。內含舊站 ID，封裝雜湊同平台保存嘅 tar 不同。前端八個資源、遷移及 manifest 已逐檔核對。部署請重新從目標原始碼 build。 |
| `SHA256SUMS` | 除校驗表本身外所有交接檔嘅內容摘要。 |

不含生產房間、暱稱紀錄、PIN、瀏覽器儲存、Git 登入憑證、平台權限、node_modules、聊天記錄或第三方遊戲原始檔。保留 `public/QR-LICENSE.txt` 及現有授權文件。備份包含完整原始碼同網站識別資料，交俾接手人私下使用。只公開遊戲服務，唔好將整個交接目錄放入網頁根目錄。

## 3　Git、開發及回復

```bash
cd "$KIT"
git clone history/PartyGame-v4.bundle ../PartyGame-dev
cd ../PartyGame-dev
git bundle verify "$KIT/history/PartyGame-v4.bundle"
git log --oneline -4
git rev-parse HEAD
git switch -c work/next
```

`origin` 此時係本機 bundle。若已獲授權轉到另一個空白 Git repository，先將原 remote 改名，再加入真正嘅新 remote。用接手人自己嘅 Git 認證，網址內唔放 token。

```bash
git remote rename origin offline-backup
git remote add origin "$NEW_GIT_URL"
git push -u origin main
git push -u origin work/next
```

以上推送只適用於獨立 Git 倉庫。託管平台有自己嘅受管 Git 流程，見第 5 節。新站模板唔包含舊 Git metadata，原歷史保存在 bundle；如需完整歷史，另按上面方式保留獨立 Git 主庫。獨立主庫如要移除舊綁定，可以在新分支將 `.openai/hosting.json` 改為 `{"d1":"DB","r2":null}`，再執行換址工具及提交。歷史版本仍有舊 ID。

| 版本 | SHA 縮寫 | 參考 |
| --- | --- | --- |
| v4 | `b0866c8` | 現行基準。NPC 預留工位、開場長按、方向及動態提示 |
| v3 | `dc8ef6e` | 走位流暢度、3D、出局說明、新手練習、聲效、觀戰猜人 |
| v2 | `4681000` | 上一代遊戲邏輯，適合作差異比較 |
| v1 | `f7ed22e` | 首個保留版本 |

**回復方法**　先記錄當前 SHA、站點 ID、版本 ID、資料庫狀態及網址。用 `git worktree add --detach ../PartyGame-restore b0866c8` 取出已知版本，核對目標 ID、域名及 schema，再由正常流程重新發佈。受管站亦可以在確認同一 Site、權限及資料相容後，重新部署對應嘅已保存版本。唔好 force-push 或對現有 D1 重跑初始建表。資料庫變更唔會隨程式回滾；需要時另做向前修復。切換前先等進行中嘅局完結。

## 4　同一個 Wi-Fi 即玩

Windows 可雙擊 `lan/Start.cmd`。macOS、Linux 或 Windows 終端機可直接執行以下指令。

```bash
cd "$KIT"
node lan/server.mjs
```

主持電腦開 [http://localhost:3210](http://localhost:3210)，揀「開房做主持」及「區域網絡」。選正確 Wi-Fi IPv4，投影 QR Code，手機連同一 Wi-Fi 掃碼。主持如想落場，另用一部電話加入。唔使 npm install，離線開局亦得。

- 主持必須由本機 loopback 開房；電話用電腦嘅 LAN IP。路由器裝置隔離、VPN、私人網絡防火牆都可能影響 TCP 3210。
- LAN 版房間存喺記憶體，停止程序即清空。只用於可信內網。端口 3210 係前端識別 LAN 嘅條件。
- 切換網絡要先記低玩家各自嘅暱稱及 6 位回房碼。主持切換後大家重掃新碼，已結算分數可以帶走，進行中嘅局會重開。轉移連結片段包含私密資料，唔好貼入公開記錄。
- 新站要用重建後 `public/party-kit.zip` 解壓開 LAN。舊版 `lan/` 同之前下載嘅包仍然會轉到舊站。

## 5　部署到 ChatGPT Sites

網上版係 **Vinext + Worker + D1**。首頁要同源存取 `POST /api/game`。純靜態部署只夠載入前端，無法提供多人房間。新站使用根路徑，對外使用 HTTPS。以下為接手時可用流程，實際以目標環境提供嘅 Sites 工具為準。

### 5A　只搬對話專案，保留原網址

| 項目 | 交接時記錄 |
| --- | --- |
| Site project_id | `appgprj_6b2e9601a19c81919c6ddb1f914f838b` |
| v4 version_id | `appgprj_6b2e9601a19c81919c6ddb1f914f838b~appgver_ceacf8f92e648191ab7ea85c70f4eb82` |
| v4 deployment_id | `appgdep_6b2ead7ee888819193fd4854130d56bc` |
| 可見度 | public，任何有網址嘅人均可開房 |
| 網址 | https://mimic-madness-hk.satinpetunia128.chatgpt.site |

1. 由有權限嘅帳戶呼叫 `get_site`，確認目標、最新版本同受眾；再用 `get_site_version` 查最新 SHA。如已超過 v4，先用最新受管原始碼，比對差異，唔好用備份直接覆蓋。
2. 用 `create_source_repository_write_credential` 取得臨時存取。以第 5C 節嘅 source helper 開啟原庫，首次只送 credential，省略 archivePath。沿用返回嘅 checkout_path。原專案無需重新 create_site。
3. 在最新 checkout 修改、測試及建置。保持本身嘅 ID、D1 binding 同受眾。新對話專案毋須改原網址。無權限時要由原擁有人授權，或走 5B／6。

### 5B　新建另一個獨立網站

1. 在交接包根目錄匯出乾淨模板。以下命令會拒絕覆蓋現有目錄。未有新網址前，LAN 轉網上暫時指向保留嘅無效域名，防止誤連原站。

```bash
cd "$KIT"
python3 tools/prepare.py new ../PartyGame-template
export TEMPLATE="$(cd ../PartyGame-template && pwd)"
```

2. 用接手環境嘅 Sites 安裝位置設定 `SCRIPTS`，指向包含 `project-setup.mjs` 嘅絕對路徑。設 `CHECKOUT` 為另一個全新空目錄嘅絕對路徑，唔好放喺模板內。模板已保留 D1 綁定 `DB`，移除原站 project_id，無 `.git`、個人憑證或 runtime state。

```bash
mkdir -p "$CHECKOUT"
cd "$CHECKOUT"
node "$SCRIPTS/project-setup.mjs" --template-source "$TEMPLATE"
```

3. 在目標帳戶用 `create_site` 建立獨立 Worker 站點一次，保存返回嘅新 project_id。用 `get_site` 讀取新站 expected_url 或已指定嘅正式 HTTPS origin。用呢兩個真實值設定 `NEW_SITE_ID` 同 `NEW_ORIGIN`。若新 ID 等於 5A 舊 ID，停低核對目標。新站預設私有；要公開請依照用戶對**新站**嘅授權設定受眾，唔好改原站權限。

```bash
cd "$CHECKOUT"
node "$SCRIPTS/set-project-id.mjs" --project-id "$NEW_SITE_ID"
python3 "$KIT/tools/prepare.py" retarget "$CHECKOUT" --url "$NEW_ORIGIN"
node "$SCRIPTS/install-dependencies.mjs"
```

4. 核對 `.openai/hosting.json` 只有新 ID、`"d1":"DB"` 同 `"r2":null` 等需要嘅設定，無 `static`。檢查 `game/ui.js` 中 `const online` 係新站。工具會重建 `public/party.js` 同 `public/party-kit.zip`。QR Code 按主持瀏覽器當前 origin 產生，所以主持要打開正式網址。唔可以將 `configure-your-game.invalid` 當正式網址發佈。
5. 按 5C 測試、發佈及核對。原站嘅 D1 並唔會複製；新站建立空房間表。正式切換前由新站重新下載 LAN 包。

### 5C　測試、建置、保存及發佈

以下 helper 同原生工具要由有權限嘅 agent 執行，普通電腦可改用第 6 節。將 helper 路徑設為目標環境實際位置。新舊站嘅 credential、checkout 同 project_id 必須配對。

- 在目標 checkout 用互動終端執行 `node "$SCRIPTS/site-workflow.mjs" --project-id "$TARGET_ID"`。等候提示後經隱藏 stdin 提交一行 JSON。臨時 credential 只經記憶體同 stdin 傳入，唔寫入檔案、命令列、聊天或 Git。
- 開啟原站時只傳 `credential`。正式打包時傳 `credential`、之前開啟原庫返回嘅完整 `source`（如有）、下列 `commands` 同 checkout 外可寫嘅絕對 `archivePath`。將最後一行嘅示例路徑換成真正絕對路徑。打包 helper 負責按序執行、Git 提交推送同產生部署包。

```json
[
  ["node", "game/test.mjs"],
  ["node", "game/test-motion.mjs"],
  ["node", "game/test-storage.mjs"],
  ["node", "/absolute/path/to/scripts/build-site.mjs"]
]
```

- 核對輸出有 `dist/server/index.js`、`dist/client/party.js`、`dist/.openai/hosting.json` 同遷移。使用 helper 返回嘅 `project_id`、`commit_sha`、`archive` 原樣交畀 `save_site_version`。公開站用返回嘅 version_id 呼叫 `deploy_site_version`。私有站使用對應私有發佈工具。已保存版本唔好重複保存。
- 只喺進行中狀態輪詢 `get_deployment_status`。成功後記錄實際 URL、版本 ID 同 SHA，確認 `get_site` 受眾及第 9 節測試。若平台已啟用自動發佈，先核對該提交嘅部署，再決定需唔需要手動部署。

### 5D　本機測試 Worker 及 D1

在新嘅乾淨模板或工作副本執行。一般電腦用 `npm run install:ci` 同 `npm run build`。受管環境用 5B 嘅安裝 helper 及 `node "$SCRIPTS/build-site.mjs"`。兩種安裝途徑擇一。強制保留 dev dependencies。建置後，**只為全新本機資料庫**執行一次以下建表指令。

```bash
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_cooing_phil_sheldon.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --command "SELECT COUNT(*) AS rooms FROM rooms"
```

預期查到空表。普通電腦可用 `npm start` 本機預覽編譯後嘅 Worker。受管環境按其預覽流程。原平台發佈會處理正式遷移，本機命令唔會幫正式庫建表。已套用嘅 migration、snapshot 同 journal 保持原樣，schema 變更應新增 migration。

## 6　自行架設，毋須 ChatGPT 託管權限

此選項使用原版前端及 `game/engine.mjs`，以獨立 Node.js HTTP 服務接駁 SQLite。適合單機、單個服務實例。唔使用 D1、Vinext 或 npm 依賴。原本 Worker 路由嘅資料庫修改要另外評估係咪需要同步到呢個版本。

**即時本機試用**　由原包根目錄執行以下命令，開 [http://127.0.0.1:8080](http://127.0.0.1:8080)。請喺兩個獨立瀏覽器環境試玩家，避免共用 localStorage。此網址只限本機；手機掃碼需要可達嘅網址。

```bash
cd "$KIT"
node selfhost/test.mjs
node selfhost/server.mjs
```

**部署到自己嘅域名**　先將 `NEW_ORIGIN` 設為自己控制嘅 HTTPS 網址，例如 `https://party.example.org` 只係示例。唔好加子路徑。以下做法會喺交接包外建立工作副本。

```bash
cd "$KIT"
mkdir ../PartyGame-host
python3 tools/prepare.py new ../PartyGame-host/source --url "$NEW_ORIGIN"
mkdir ../PartyGame-host/selfhost
cp selfhost/*.mjs selfhost/compose.yaml selfhost/Dockerfile* selfhost/.gitignore ../PartyGame-host/selfhost/
cd ../PartyGame-host
node selfhost/test.mjs
```

上面只複製程式同配置，唔會帶入試用時產生嘅 `selfhost/data/`。可選以下其中一種啟動方式。

**Node.js 24**

```bash
PARTY_DB="$PWD/selfhost/data/rooms.sqlite" HOST=127.0.0.1 PORT=8080 node selfhost/server.mjs
```

**Docker Compose**

```bash
docker compose -f selfhost/compose.yaml up -d --build
docker compose -f selfhost/compose.yaml ps
curl -fsS http://127.0.0.1:8080/healthz
```

健康檢查應該返回 `{"ok":true}`。Compose 綁定主機 loopback 8080，以 named volume `rooms` 保存房間。更新用同一個 Compose project 名稱及同一個 volume。停止用 `docker compose -f selfhost/compose.yaml down`。需保留資料時唔好加 `-v`。

**入口及資料**

1. DNS 指向自己嘅 HTTPS 入口。將同一個域名嘅根路徑、靜態檔、`/healthz` 同 `/api/game` 一齊轉去同一部主機嘅 `127.0.0.1:8080`。保留 query string 同 POST body，唔好快取 API。反向代理若在另一個容器，要改用同一 Docker 網絡及服務名，唔可以用該容器內嘅 127.0.0.1。
2. 維持單實例，對外唔用 3210。公開前應設流量限制、HTTPS、監控及備份。遊戲會頻密輪詢，唔好將同一 Wi-Fi 後面嘅玩家全部當成一個低頻用戶。唔好記錄遊戲請求正文、玩家 token 或回房碼。
3. 預設資料庫為 `selfhost/data/rooms.sqlite`。Docker 內係 `/app/data/rooms.sqlite`。程式會於空庫建立 v4 表；將來如有新 schema 需自訂遷移。停服務後先備份完整資料目錄，再回復相容版本。房間按時鐘繼續計時，重啟唔會暫停對局。
4. `curl -fsS "$NEW_ORIGIN/healthz"` 通過後，從公開網域開房再掃碼。此健康檢查只用於自架版。原生 Sites 版以首頁及開房測試作準。

## 7　原始碼定位及開發流程

以下相對路徑以 Git 工作副本根目錄為準。

| 路徑 | 責任 |
| --- | --- |
| `app/page.tsx`、`app/layout.tsx` | 首頁殼、繁中 metadata、載入 QR、樣式及遊戲腳本。現有資源版本參數為 v4。 |
| `game/ui.js`、`public/party.css` | 主持、邀請、改名及 3D 預覽、手機控制、聲效、HUD、觀戰、結算、投票、重連及轉網絡。 |
| `game/floor.mjs` | 地圖、物品、障礙物、碰撞、可見性、距離、時限及彈數。 |
| `game/sim.mjs` | 行走路線、工位預留、動作判斷、偷取、射擊、盤點、計分及場景快照。 |
| `game/engine.mjs` | 共用伺服器規則、主持權限、房間上限、投票、狀態輸出、修訂衝突重試。 |
| `game/motion.mjs` | 每幀控制、位置校正、遠端移動平滑、出局原因。 |
| `game/draw.js`、`raster.js`、`mesh.js` | 第一身及電視 3D 場景、WebGL、軟件繪圖、預覽角色幾何。 |
| `game/practice.js` | 單人本機模擬、暫停及同分頁恢復。 |
| `app/api/game/route.ts` | 網上 POST 入口、D1 修訂更新、按玩家保存移動，避免其他人動作覆蓋位移。 |
| `db/schema.ts`、`drizzle/` | rooms 表及遷移。欄位為 code、rev、data、expires。 |
| `game/server.mjs`、`game/index.html` | 獨立區域網絡版 HTTP 服務及入口，限制在主持電腦開房。 |
| `game/RELEASE.md`、`game/README.txt` | 玩法、版本變更、LAN 故障排查。根 README 係框架說明。 |

**每次修改後**　唔好直接修改產物 `public/party.js`。請在工作副本修改來源，再重建前端及 LAN 包。以下二選一。

```bash
# 在工作副本根目錄。原有流程需要 sh、sed 及 zip。
sh game/bundle.sh
# 或者使用交接包內工具，在同一目錄執行
python3 "$KIT/tools/prepare.py" rebuild "$PWD"
```

如改域名，使用 `retarget` 代替 `rebuild`。Python 版按 v4 清單組裝，新增 JS 模組、圖片種類或伺服器依賴時要同步更新 `game/bundle.sh`、`tools/prepare.py`、LAN 靜態檔清單同自架版 Dockerfile。改版後更新 `app/page.tsx` 資源版本參數，檢查生成檔及 Git diff，才提交。

```bash
node game/test.mjs
node game/test-motion.mjs
node game/test-storage.mjs
git diff --check
git status --short
```

三組測試用 Node.js 24，唔需要連正式庫。第一組測規則、回房、轉網絡、投票及單人。第二組測移動、軟件渲染、教學同滿房 NPC。第三組以本機 SQLite 執行真實路由 SQL。單獨喺無 Git metadata 嘅模板目錄可略過最後兩行。Node 顯示 `stripTypeScriptTypes` 實驗功能警告時，以退出碼及斷言作判準。

### 接手時要保留嘅體驗

- 玩家主要用 iPhone Safari。電腦投影做主持，2–12 位朋友各自掃碼。大堂可揀色、服裝及表情，入場後穿場景制服混入 NPC。主持只看匿名全場動態。不要在電視標出仍然隱藏嘅玩家身份。
- 地圖 `map=0/1/2` 依次係辦公室、茶餐廳、博物館。房間上限同實際開局人數可以不同，平衡按實際人數計。
- `kind=1` 神偷爭霸係預設主玩法。一直轉枱偷貨，總件數決勝，擊倒唔加分。每 30 秒盤點，當段零件出局；全部有偷時，唯一最低者出局，最低同分保留。最後一段直接結算。每人 1 發開始，每兩件補 1 發，上限 2。誤射 NPC 曝光及禁射 30 秒，仍然可以偷。2–5 人 90 秒，6–12 人 120 秒。
- `kind=0` 保安捉賊及 `kind=2` 獵人追蹤只有一位持槍。被追人數加 2 發，5 個目標起加 3 發。追捕者輪流做。完整得分及結束條件見 `game/RELEASE.md` 同 `game/sim.mjs`。
- 手機左手行路、右手拖視角、對準黃點企定長按約 1 秒。電腦用 WASD、方向鍵、Space 或 E、F。練習入口 `/#learn`，AI 入口 `/#heist`、`/#guard`、`/#thief`、`/#hunt`、`/#hide`。
- 曾經最困擾玩家嘅問題係行路一格格、無預警跳畫面。保留本機即時移動、按原送出位置校正、倒數、盤點前提示、出局原因、主動觀戰同投票提示。場景內角色係原創程序模型，設計稿只作參考。

## 8　連線及故障排查

客戶端以同源 JSON POST 輪詢，並非 WebSocket。大致狀態為 `lobby → play → result → lobby / play`，主持可關房。常用操作有 `create`、`join`、`watch`、`start`、`sync`、`take`、`fire`、`vote`、`kick`、`lobby`、`end`。重用伺服器發出嘅 code、token 同當前 match。唔好由客戶端自行指定分數、勝者或權限。

| 症狀 | 先檢查 |
| --- | --- |
| 首頁正常，開房失敗 | 是否只部署靜態檔？POST 是否到同源 Worker？DB 綁定同 rooms 表存在嗎？ |
| 手機掃碼後出現另一個站 | 核對主持當前 origin、LAN IP、`game/ui.js` 嘅 online 值及下載嘅包有冇更新。 |
| 玩家重入後好似另一人 | 檢查網址、瀏覽器、私隱模式及網站儲存。sessionStorage 保留當頁座位，localStorage 按房號保留玩家憑證。同一瀏覽器多個分頁可能共享座位。 |
| 開局後卡頓或位置被拉返 | 分開量度渲染幀距、請求 RTT、`sync` 拒絕、D1 衝突重試、手機溫度。檢查動作回覆有無被錯當成當前位置。 |
| 多人狀態不同步 | 確認所有玩家用同一個後端。LAN 同自架 SQLite 請用單實例。Worker 嘅讀寫使用同一個 DB。 |
| 改完玩法單人同多人不同 | 檢查生成嘅 `public/party.js`、LAN ZIP 同伺服器來源是否同一 SHA。 |

## 9　驗收與限制

**此次交接已做**

- 核對受管站 v4 保存記錄、Git SHA、完整四個提交及原始碼，解壓 LAN 包逐檔對照。
- 以全新模板重裝鎖定依賴、建置 Worker，換成示例域名後再建置，核對產物同 LAN ZIP。TypeScript 檢查、本機 D1 初始遷移及空表查詢通過。
- 原有三組測試通過，涵蓋 3 張地圖、3 種模式、3,201 次模擬請求、243,000 個角色位置樣本、練習及重連。靜止角色有分開企位，行路交叉時仍可能短暫重疊。
- 新增自架版測試用本機 HTTP + SQLite 驗證靜態資源、12 個測試座位、開局、服務重啟、重連及關房。呢次無建立新正式站或搬動原站資料。

**下一個 agent 部署後嘅驗收順序**

1. 用外部網絡及未登入瀏覽器開新網址，核對目標受眾。試 `/#learn`，偷兩件、拔槍、開槍、完成教學。
2. 電腦開兩人茶餐廳房，兩部獨立手機掃碼。換暱稱同服裝，試房滿、改人數及踢人。核對電視唔會洩露隱藏身份。
3. 一人偷一件再重新整理，確認未掉分。另一人射空，確認扣彈。等第一段盤點，核對預警、出局原因、排行榜、再戰投票及返大堂。
4. 分別試保安同獵人。再開至少四人神偷局，測誤射 NPC 曝光、補彈、觀戰猜人、重連、切網絡及個人回房碼。
5. 真 iPhone Safari 測直橫屏、雙指、鎖屏、聲音、切背景同 Wi-Fi／流動數據切換。電視實際投影掃碼。實測 12 部裝置、長時間負載、跨區延遲、電池同發熱。
6. 交付新站 URL、正式 Git SHA、部署版本、可見度、回復方案同實測差距。未完成驗收前保留原站。

原版曾用 Chrome 多分頁跑公開雙人局。今次無新域名實測，亦未用真 iPhone、12 部實機、跨區網絡或 Docker 引擎驗收。Compose 僅做 YAML 結構檢查。正式商用前仍需真機性能、負載、權限、防濫用及素材授權檢查。
