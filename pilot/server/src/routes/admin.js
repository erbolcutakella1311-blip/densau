// Администратор пилота: подтверждение учётных записей, блокировка, журнал аудита
import express from 'express';
import { one, q } from '../db.js';
import { needAuth, needAdmin } from '../access.js';
import { audit, bad, wrap } from '../util.js';

const r = express.Router();
r.use(needAuth, needAdmin);

r.get('/users', wrap(async (req, res) => {
  const st = ['pending', 'active', 'blocked'].includes(req.query.status) ? req.query.status : null;
  const rows = (await q(`SELECT id,name,contact,iin,role,lv,sub,region,org,edu,status,is_admin,auth_via,created_at,last_login,consent_at,consent_version
    FROM users ${st ? 'WHERE status=$1' : ''} ORDER BY (status='pending') DESC, created_at DESC LIMIT 2000`, st ? [st] : [])).rows;
  res.json(rows);
}));

r.post('/users/:id', express.json(), wrap(async (req, res) => {
  const { status, is_admin } = req.body || {};
  const u = await one('SELECT * FROM users WHERE id=$1', [req.params.id]);
  if (!u) return bad(res, 404, 'Нет пользователя');
  if (u.id === req.user.id && (status === 'blocked' || is_admin === false)) return bad(res, 400, 'Нельзя заблокировать себя');
  if (status && ['active', 'blocked', 'pending'].includes(status)) await q('UPDATE users SET status=$2 WHERE id=$1', [u.id, status]);
  if (typeof is_admin === 'boolean') await q('UPDATE users SET is_admin=$2 WHERE id=$1', [u.id, is_admin]);
  if (status === 'blocked') await q('DELETE FROM sessions WHERE user_id=$1', [u.id]);
  await audit(req, 'Администратор изменил учётную запись', 'users/' + u.id, { status, is_admin });
  res.json({ ok: true });
}));

// Удаление пользователя и его данных (отзыв согласия на обработку персональных данных)
r.delete('/users/:id', wrap(async (req, res) => {
  if (req.params.id === req.user.id) return bad(res, 400, 'Нельзя удалить себя');
  const u = await one('DELETE FROM users WHERE id=$1 RETURNING name', [req.params.id]);
  if (!u) return bad(res, 404, 'Нет пользователя');
  await audit(req, 'Удалена учётная запись и данные пользователя', 'users/' + req.params.id);
  res.json({ ok: true });
}));

r.get('/audit', wrap(async (req, res) => {
  const before = parseInt(req.query.before, 10) || null;
  const rows = (await q(`SELECT * FROM audit ${before ? 'WHERE id<$1' : ''} ORDER BY id DESC LIMIT 300`, before ? [before] : [])).rows;
  res.json(rows);
}));

r.get('/stats', wrap(async (_req, res) => {
  const [u, e, v, p] = await Promise.all([
    q(`SELECT role, status, count(*)::int n FROM users GROUP BY role, status`),
    one(`SELECT count(*)::int n, count(DISTINCT org)::int orgs FROM employees`),
    one(`SELECT count(*)::int n FROM vacancies WHERE status='открыта'`),
    one(`SELECT count(*)::int n FROM shared_docs WHERE coll='posts'`)
  ]);
  res.json({ users: u.rows, employees: e, vacancies: v, posts: p });
}));

export default r;
