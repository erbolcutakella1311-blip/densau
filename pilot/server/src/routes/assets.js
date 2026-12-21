// Фото к записям: загрузка и выдача только вошедшим пользователям
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config.js';
import { one, q } from '../db.js';
import { needAuth } from '../access.js';
import { token, bad, wrap, limited } from '../util.js';

export const upload = express.Router();
export const blob = express.Router();
const TYPES = { 'image/jpeg': 1, 'image/png': 1, 'image/webp': 1, 'image/gif': 1 };
fs.mkdirSync(config.uploadDir, { recursive: true });

upload.post('/', needAuth, express.raw({ type: Object.keys(TYPES), limit: config.maxUploadMb + 'mb' }), wrap(async (req, res) => {
  const mime = req.get('content-type')?.split(';')[0];
  if (!TYPES[mime] || !Buffer.isBuffer(req.body) || !req.body.length) return bad(res, 400, 'Можно загрузить только изображение');
  if (limited('up:' + req.user.id, 20, 3600e3)) return bad(res, 429, 'Слишком много загрузок');
  const id = token(18);
  fs.writeFileSync(path.join(config.uploadDir, id), req.body);
  await q('INSERT INTO assets(id,uid,mime,size) VALUES ($1,$2,$3,$4)', [id, req.user.id, mime, req.body.length]);
  res.json({ id });
}));

blob.get('/:id', needAuth, wrap(async (req, res) => {
  const a = /^[\w-]{10,40}$/.test(req.params.id) && await one('SELECT mime FROM assets WHERE id=$1', [req.params.id]);
  if (!a) return res.status(404).end();
  res.set({ 'Content-Type': a.mime, 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff' });
  res.sendFile(path.resolve(config.uploadDir, req.params.id));
}));
