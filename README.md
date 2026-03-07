# Transformer Atlas

互動式 Transformer 深度學習教學網站

## 🚀 快速開始

### 本地運行

```bash
# 使用 Python 內置服務器
cd transformer-atlas
python3 -m http.server 8000

# 或使用 Node.js
npx serve .
```

然後訪問 http://localhost:8000

### GitHub Pages 部署

此項目已配置自動部署到 GitHub Pages：

1. 推送代碼到 GitHub
2. 進入 Settings → Pages
3. Source 選擇 "Deploy from a branch"
4. Branch 選擇 "gh-pages" / "(root)"
5. 點擊 Save

或使用 GitHub Actions 自動部署（推薦）：

1. 確保 `.github/workflows/deploy.yml` 存在
2. 每次推送到 main 分支會自動部署

## 📚 內容結構

- **第1章**：注意機制 - 數學原理與代碼實現
- **第2章**：多頭注意力 - 信息論視角
- **第3章**：位置編碼 - 絕對與相對
- **第4章**：前饋網絡與激活函數
- **第5章**：歸一化技術
- **第6章**：編碼器與解碼器
- **第7章**：訓練策略
- **第8章**：高效實現與分散式訓練
- **第9章**：預訓練與微調
- **第10章**：評估與可解釋性
- **第11章**：前沿研究（SSM、Ring Attention）
- **第12章**：實戰：Mini GPT 實現

## ✨ 功能特性

- 📱 響應式設計，支持手機/平板/桌面
- 🌙 深色/淺色主題切換
- 🔢 KaTeX 數學公式渲染（無亂碼）
- 💻 語法高亮代碼塊
- 🎮 互動式視覺化演示
- 📊 注意力矩陣熱力圖
- 📈 Softmax 溫度效應演示
- 📐 正弦位置編碼波形圖
- 🔍 搜尋功能
- 📜 發展歷程時間線

## 🛠️ 技術棧

- HTML5 + CSS3 + Vanilla JavaScript
- [KaTeX](https://katex.org/) - 數學公式渲染
- [Prism.js](https://prismjs.com/) - 代碼語法高亮
- [Chart.js](https://www.chartjs.org/) - 數據視覺化
- [Google Fonts](https://fonts.google.com/) - 字體（Inter, JetBrains Mono）

## 📝 許可證

MIT License

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！
