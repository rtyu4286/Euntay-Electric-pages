# 運泰電機 EUNTAY Electric｜官方數位入口

運泰電機有限公司（EUNTAY Electric Co., Ltd.）官方數位連結入口頁，專為名片、展場、型錄 QR Code 與社群簡介導流打造，整合官網、3D 電子型錄、LINE 詢價、社群頻道、地圖導航與雙語業務聯絡方式。

## 線上網址

- **正式網址（Cloudflare Pages）**：https://links.euntayelectric.com/
- **英文版直連**：https://links.euntayelectric.com/?lang=en
- **舊網址（GitHub Pages，已設定自動跳轉至正式網址）**：https://rtyu4286.github.io/Euntay-Electric-pages/

## 功能特色

- **中／英雙語切換**：自動偵測瀏覽器語系，支援網址參數 `?lang=zh` / `?lang=en` 並記憶偏好（與 `ecatalog.euntayelectric.com` 共用 `euntay.lang`）。
  - 中文版：指向中文官網（`www.euntay.com.tw`）、中文 3D 電子型錄、LINE 官方詢價與國內聯絡資訊（`03-2181266` / `yunntay@ms15.hinet.net`）。
  - 英文版：指向英文官網（`www.euntay.tw`）、英文 3D 電子型錄（`?lang=en`）、自動隱藏 LINE，並切換國際業務聯絡資訊（`+886-3-2181266` / `inter-sales@euntay.tw`）。
- **一頁完整響應式版面**：電腦、筆電、平板與手機皆可單頁完整檢視免滑動（極小螢幕自動保留捲動，且不鎖定使用者縮放）。
- **品牌視覺一致性**：沿用 `euntay-ecatalog` 同套品牌色（運泰綠 `#2A8068`、運泰洋紅 `#C72F86`）與字型（`Noto Sans TC`、`Saira Semi Condensed`、`JetBrains Mono`）。
- **SEO、社群分享與 PWA**：內建 Open Graph / Twitter Card 分享卡片、JSON-LD `Organization` 結構化資料、Favicon、WebP 背景圖預載與 `manifest.json`。
- **Cloudflare 安全與快取標頭**：透過 `public/_headers` 設定 HSTS、CSP、nosniff、Referrer-Policy 及靜態資源快取策略。
- **GA4 事件追蹤**：追蹤所有外部連結、電話、Email 點擊與語系切換事件。

## 技術棧

- **前端框架**：React 19 + TypeScript
- **建置工具**：Vite 6（Node.js 22）
- **樣式與動畫**：Tailwind CSS v4 + Motion (`motion/react`) + Lucide React
- **託管平台**：Cloudflare Pages（主站）＋ GitHub Pages（舊網址自動跳轉）

## 專案結構

```text
.
├── .github/
│   ├── pages-redirect/index.html   # 舊 GitHub Pages 自動跳轉頁
│   └── workflows/deploy.yml        # 僅於跳轉頁異動或手動觸發時部署 GitHub Pages
├── public/
│   ├── _headers                    # Cloudflare Pages 安全標頭與快取規則
│   ├── background.webp             # 主背景圖（WebP 最佳化）
│   ├── brand/                      # Favicon、PWA 圖示與 OG 分享圖（1200×630）
│   ├── fonts/                      # 自託管 Saira Semi Condensed / JetBrains Mono
│   ├── manifest.json               # PWA 設定
│   └── robots.txt                  # 搜尋引擎索引設定
├── src/
│   ├── App.tsx                     # 主介面、雙語切換與連結設定
│   ├── index.css                   # 全域樣式與玻璃卡片樣式
│   ├── main.tsx                    # React 掛載入口
│   └── vite-env.d.ts               # Vite 型別宣告
├── index.html                      # HTML 入口、SEO/OG Meta、JSON-LD 與 GA4
├── .node-version                   # Cloudflare Pages 建置用 Node 版本（22）
├── package.json
└── vite.config.ts
```

## 本地開發

**環境需求**：Node.js 20+（建議 Node.js 22）

```bash
# 安裝依賴
npm install

# 啟動本地開發伺服器（預設 http://localhost:3000/）
npm run dev

# TypeScript 型別檢查
npm run lint

# 正式環境建置（輸出至 dist/）
npm run build

# 預覽建置結果
npm run preview
```

## 部署與維護

1. **主站更新（Cloudflare Pages）**
   - 直接將修改 commit 並 `git push` 至 `main` 分支，Cloudflare Pages 會自動執行 `npm run build` 並發布 `dist/` 至 `https://links.euntayelectric.com/`。
   - **建置設定**：Build command 為 `npm run build`、Build output directory 為 `dist`。
2. **舊網址跳轉（GitHub Pages）**
   - 由 `.github/workflows/deploy.yml` 負責部署 `.github/pages-redirect/index.html` 至 GitHub Pages。
   - 已設定 `paths` 過濾條件，平常更新網站內容不會重複觸發 GitHub Actions；僅在修改跳轉頁或手動執行時才會重新部署。
