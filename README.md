# RMDZ WIRE + API Base + Telegram Bot (Root HTML - Pterodactyl)

File `index.html`, JS, dan CSS berada langsung di folder utama (tanpa folder `public/`).
API base URL di `assets_index-BjqSnEFk.js` sudah diarahkan ke `http://yudtrow.kruzzy-google.my.id:2820`.

## Isi File
- `index.html` — Halaman utama web (di root).
- `assets_index-BjqSnEFk.js` — Script frontend (API base sudah diubah ke `http://yudtrow.kruzzy-google.my.id:2820`).
- `assets_index-YYKBPSn5.css` — Style frontend.
- `package.json` — Konfigurasi project (`express`, `node-telegram-bot-api`).
- `index.js` — Server Express (hanya menyajikan file frontend yang diizinkan agar file server tetap aman) + bot Telegram.
- `.env.example` — Contoh variabel lingkungan.

## Cara Pasang di Pterodactyl
1. Hapus file lama di tab **Files**.
2. Upload dan **Unarchive** `rmdz-tele-web-ptero-2820-root.zip` di folder utama (`/home/container`).
3. Isi `BOT_TOKEN` dari `@BotFather` di `index.js` atau di tab **Startup**.
4. Di tab **Startup**:
   - Docker Image: `nodejs_20` atau `nodejs_22`.
   - Main file: `index.js`.
   - Kosongkan **Additional Node Packages** (`NODE_PACKAGES`).
5. Klik **Start** di tab **Console**.
6. Akses web & API di `http://yudtrow.kruzzy-google.my.id:2820`.
