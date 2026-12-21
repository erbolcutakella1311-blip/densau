// Личное состояние пользователя: всё, что прототип хранил в браузере, теперь хранится на сервере
import express from 'express';
import { one, q } from '../db.js';
import { needAuth, publicUser } from '../access.js';
import { bad, wrap } from '../util.js';

const r = express.Router();

r.get('/me', wrap(async (req, res) => {
  if (!req.user) return res.json({ user: null });
  const st = await one('SELECT data FROM user_state WHERE user_id=$1', [req.user.id]);
  res.json({ user: publicUser(req.user), state: req.user.status === 'active' ? st?.data || null : null });
}));

r.put('/state', needAuth, express.json({ limit: '4mb' }), wrap(async (req, res) => {
  const data = req.body;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return bad(res, 400, 'Неверные данные');
  delete data.user; // профиль и роль задаёт только сервер
  await q(`INSERT INTO user_state(user_id,data,updated_at) VALUES ($1,$2,now())
    ON CONFLICT (user_id) DO UPDATE SET data=$2, updated_at=now()`, [req.user.id, JSON.stringify(data)]);
  res.json({ ok: true });
}));

export default r;
