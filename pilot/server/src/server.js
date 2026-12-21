import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { migrate } from './db.js';
import { loadUser, cleanup } from './access.js';
import { audit } from './util.js';
import auth from './routes/auth.js';
import state from './routes/state.js';
import shared from './routes/shared.js';
import pilot from './routes/pilot.js';
import admin from './routes/admin.js';
import { upload, blob } from './routes/assets.js';

const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

export function createApp() {
  const app = express();
  app.set('trust proxy', 'loopback, uniquelocal');
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      ...(config.secureCookie ? { 'Strict-Transport-Security': 'max-age=31536000' } : {})
    });
    next();
  });
  app.use(cookieParser());
  app.use(loadUser);
  // Защита от подделки запросов: изменяющие запросы только со своего сайта
  app.use('/api', (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const o = req.get('origin');
    if (o && o !== new URL(config.publicUrl).origin && !config.devOtp) return res.status(403).json({ error: 'Чужой источник запроса' });
    next();
  });
  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/auth', express.json({ limit: '64kb' }), auth);
  app.use('/api', state);
  app.use('/api/shared', shared);
  app.use('/api/assets', upload);
  app.use('/_blob', blob);
  app.use('/api/pilot', pilot);
  app.use('/api/admin', admin);
  app.post('/api/log', express.json({ limit: '8kb' }), (req, res) => {
    if (req.user && typeof req.body?.a === 'string') audit(req, req.body.a.slice(0, 200));
    res.json({ ok: true });
  });
  app.use('/api', (_req, res) => res.status(404).json({ error: 'Нет такого адреса' }));
  app.use(express.static(pub, {
    setHeaders(res, f) {
      if (/\.(html|webmanifest)$|sw\.js$/.test(f)) res.set('Cache-Control', 'no-cache');
    }
  }));
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.expose ? err.message : 'Ошибка сервера' });
  });
  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await migrate();
  setInterval(() => cleanup().catch(e => console.error('cleanup', e.message)), 3600e3);
  createApp().listen(config.port, () => console.log(`Денсау: сервер запущен на порту ${config.port}`));
}
