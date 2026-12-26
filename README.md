# 東京 ＆ 富士山跨年 7 天 6 夜｜Nicole ♥ Marco 旅遊手冊（公開安全版）

專為手機與電腦設計的 **玉桂狗（Cinnamoroll）粉嫩水彩風** 互動旅遊網頁，無需密碼、零個人敏感憑證、Day 2 晚上驚喜完全保密。

🌐 **線上網址**：`https://marcowongtc.github.io/tokyo-fuji-2026/`

---

## 📁 檔案分類結構

```text
tokyo-fuji-2026/
├── index.html                  # 主網頁（首頁、Day 1–7 行程、My Maps、天氣、清單、美食）
├── .nojekyll                   # 停用 GitHub Jekyll 編譯，確保所有靜態資源正常載入
├── README.md                   # 專案說明與上傳指引
└── assets/
    ├── css/
    │   └── style.css           # 玉桂狗粉嫩水彩樣式與手機優先響應式排版
    ├── js/
    │   └── app.js              # 頁面切換、縮圖展開、路線放大、清單儲存、JMA 即時天氣
    └── images/
        ├── banners/            # 12 張專屬大耳狗無字水彩橫幅（首頁、Day 1–7、地圖、天氣、清單、美食）
        ├── maps/               # 7 天路線全景圖 ＋ 東京區／富士山區放大圖
        └── photos/             # Day 1–7 各時段實景與美食照片（全數公開安全，不含任何憑證）
```

## ✨ 主要功能

- **手機優先導覽**：頂部「📅 行程表 ▾」下拉選單、首頁快速捷徑、每日頁尾「上一日／回首頁／下一日」及手機底部快捷列。
- **逐個地點 Google Maps 導航**：Day 1–7 每個多地點時段與後備餐廳均設有獨立「📍 地點名」按鈕（共 84 個直接連結），一按即開啟 Google Maps。
- **時段細縮圖即時展開（方案 B）**：每個時段下方附圓角縮圖與展開按鈕，點圖可放大檢視，亦可一鍵展開／收起全日相片。
- **7 天路線圖（方案 A＋C）**：支援「全景／東京市區／富士山區」三頁切換，點圖後支援雙指與按鈕縮放（100%–300%）。
- **Google My Maps 互動地圖**：內嵌專屬 My Maps 並附一鍵開啟 Google Maps App 按鈕。
- **日本官方天氣與富士山能見度（1–10 指標）**：自動連線日本氣象廳（JMA）與 Open-Meteo `jma_seamless` 同步 7 日預報與當日富士山能見度，並附 `fuji-san.info`、`tenki.jp`、`weathernews.jp` 及河口湖實況鏡頭直連。
- **7 天美食總覽與出發清單**：支援美食分類篩選、日文實用短句一鍵複製，以及手機本地自動儲存進度的出發前打勾清單。

## 🚀 上傳至 GitHub Pages 步驟

### 方法一：直接用瀏覽器上傳（最簡單，不需指令）
1. 解壓縮 `Tokyo_MtFuji_2026_GitHub_Pages_v2.zip`，打開入面的 `tokyo-fuji-2026` 資料夾。
2. 前往你的 GitHub Repository：`https://github.com/marcowongtc/tokyo-fuji-2026`
3. 點選右上角 **Add file** → **Upload files**。
4. 將 `tokyo-fuji-2026` 資料夾內的 **全部項目**（`index.html`、`.nojekyll`、`README.md` 及整個 `assets` 資料夾）一次過拖進網頁上傳區（取代舊版 `index.html`）。
5. 等待檔案上傳完成後，在底部按綠色按鈕 **Commit changes**。
6. 前往 **Settings** → **Pages**，確認 **Source** 為 `Deploy from a branch`，Branch 為 `main` / `/ (root)`。
7. 等待約 1–2 分鐘，開啟 `https://marcowongtc.github.io/tokyo-fuji-2026/` 即可瀏覽最新版本（如看到舊畫面請強制重新整理）。

### 方法二：用 Git 指令推送（適合已有本機 Repo）
```bash
# 1. 複製或進入本機 repo 資料夾
git clone https://github.com/marcowongtc/tokyo-fuji-2026.git
cd tokyo-fuji-2026

# 2. 將解壓後的 tokyo-fuji-2026/ 內全部檔案覆蓋到本機 repo（保留 .git）
# 3. 提交並推送
git add -A
git commit -m "Update Tokyo & Mt. Fuji 2026 v2 interactive site"
git push origin main
```
