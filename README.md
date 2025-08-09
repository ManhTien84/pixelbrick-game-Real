# PixelBrick Game

Trò chơi xếp Lego Pixel Art dành cho trẻ từ 3–10 tuổi.

## 🎮 Chơi thử
- Kéo thả khối Lego vào vị trí đúng.
- Nhấn `R` để xoay khối.
- Khi khớp đúng, khối sẽ nhảy nhẹ và phát âm thanh "pop".
- Hoàn thành level sẽ phát âm thanh chiến thắng.

## 📦 Cài đặt
Clone repo:
```bash
git clone https://github.com/<tên của bạn>/pixelbrick-game.git
cd pixelbrick-game
```
Mở file:
```
index.html
```
Hoặc bật live server:
```bash
npx serve
```

## 🚀 Triển khai GitHub Pages
```bash
git init
git add .
git commit -m "First commit"
git branch -M main
git remote add origin https://github.com/<tên của bạn>/pixelbrick-game.git
git push -u origin main
```
Sau đó vào **Settings → Pages** chọn branch `main` và folder `/root`.

## 📂 Cấu trúc repo
```
index.html
style.css
levels.js
main.js
assets/
  ├── pop.mp3
  └── win.mp3
```
