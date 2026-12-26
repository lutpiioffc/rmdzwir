const path = require('path');
const express = require('express');
const TelegramBot = require('node-telegram-bot-api');

const app = express();
const PORT = process.env.SERVER_PORT || process.env.PORT || 2820;
const BOT_TOKEN = process.env.BOT_TOKEN || 'TOKEN_BOT_KAMU';
const PUBLIC_URL = process.env.PUBLIC_URL || 'http://yudtrow.kruzzy-google.my.id:2820';

app.use(express.json());

// Header CORS sederhana
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Sajikan file web langsung dari folder utama (root) secara aman
// (hanya file frontend yang diizinkan, agar index.js/.env tidak bisa diakses publik)
app.get('/assets_index-BjqSnEFk.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'assets_index-BjqSnEFk.js'));
});

app.get('/assets_index-YYKBPSn5.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'assets_index-YYKBPSn5.css'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Endpoint status server & API
app.get('/api/status', (req, res) => {
  res.json({
    ok: true,
    api_base: PUBLIC_URL,
    port: Number(PORT),
    uptime_seconds: Math.floor(process.uptime()),
    updated_at: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
  });
});

// Stub endpoint auth (hubungkan ke database/backend kamu jika diperlukan)
app.post('/login', (req, res) => {
  const { key } = req.body || {};
  if (!key) return res.status(400).json({ ok: false, error: 'Key wajib diisi' });
  res.status(501).json({
    ok: false,
    error: 'Backend /login belum terhubung ke database.'
  });
});

app.post('/refresh', (req, res) => {
  res.status(501).json({
    ok: false,
    error: 'Backend /refresh belum terhubung ke database.'
  });
});

app.post('/logout', (req, res) => {
  res.json({ ok: true });
});

// Fallback SPA ke index.html di root
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Web & API berjalan di ${PUBLIC_URL} (port ${PORT})`);
});

// Jalankan Bot Telegram jika BOT_TOKEN sudah diisi
if (BOT_TOKEN && BOT_TOKEN !== 'TOKEN_BOT_KAMU') {
  const bot = new TelegramBot(BOT_TOKEN, { polling: true });

  bot.onText(/\/start/, (msg) => {
    bot.sendMessage(
      msg.chat.id,
      `Bot aktif!\n\nPerintah:\n/web - Link & status web\n/ping - Cek respon bot`
    );
  });

  bot.onText(/\/ping/, (msg) => {
    bot.sendMessage(msg.chat.id, `Pong! Uptime server: ${Math.floor(process.uptime())} detik.`);
  });

  bot.onText(/\/web/, (msg) => {
    bot.sendMessage(
      msg.chat.id,
      `Web & API RMDZ WIRE aktif\nPort: ${PORT}\nURL: ${PUBLIC_URL}\nUptime: ${Math.floor(process.uptime())} detik`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: 'Buka Web', url: PUBLIC_URL }]]
        }
      }
    );
  });

  console.log('Bot Telegram aktif (polling)...');
} else {
  console.log('Peringatan: BOT_TOKEN belum diisi. Web tetap berjalan, bot Telegram dinonaktifkan sementara.');
}
