// Общие записи сообщества (лента, комментарии, отметки, отзывы о работодателях, участники)
import express from 'express';
import { one, q } from '../db.js';
import { needAuth } from '../access.js';
import { audit, bad, wrap, limited } from '../util.js';

const r = express.Router();
const COLLS = { posts: 300, comments: 2000, likes: 5000, reviews: 1500, members: 2000 };
const MAXLEN = { posts: 5000, comments: 2000, reviews: 3000 };
const ID = /^[\w.-]{1,120}$/;

r.use(needAuth);

r.get('/:coll', wrap(async (req, res) => {
  const lim = COLLS[req.params.coll];
  if (!lim) return bad(res, 404, 'Нет такой коллекции');
  const ver = await one('SELECT count(*)::int n, coalesce(max(extract(epoch from updated_at)),0)::text m FROM shared_docs WHERE coll=$1', [req.params.coll]);
  const etag = `"${ver.n}-${ver.m}"`;
  if (req.get('if-none-match') === etag) return res.status(304).end();
  const rows = (await q(`SELECT id, uid, data FROM shared_docs WHERE coll=$1 ORDER BY t DESC LIMIT ${lim}`, [req.params.coll])).rows;
  res.set('ETag', etag).json(rows.map(x => ({ id: x.id, data: { ...x.data, uid: req.params.coll === 'members' ? undefined : x.uid } })));
}));

r.put('/:coll/:id', express.json({ limit: '64kb' }), wrap(async (req, res) => {
  const { coll, id } = req.params, me = req.user.id;
  if (!COLLS[coll] || !ID.test(id)) return bad(res, 400, 'Неверный адрес записи');
  if (limited('w:' + me, 60, 60e3)) return bad(res, 429, 'Слишком часто');
  if (coll === 'members' && id !== me) return bad(res, 403, 'Можно менять только свою карточку');
  const data = { ...(req.body || {}) };
  if ('uid' in data) data.uid = me; // автор — всегда текущий пользователь
  for (const k of ['x']) if (typeof data[k] === 'string' && MAXLEN[coll]) data[k] = data[k].slice(0, MAXLEN[coll]);
  if (coll === 'members') { data.nm = req.user.name; data.role = req.user.role; }
  if (JSON.stringify(data).length > 20000) return bad(res, 413, 'Слишком большая запись');
  const ex = await one('SELECT uid FROM shared_docs WHERE coll=$1 AND id=$2', [coll, id]);
  if (ex && ex.uid !== me) return bad(res, 403, 'Это чужая запись');
  await q(`INSERT INTO shared_docs(coll,id,uid,data,t) VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (coll,id) DO UPDATE SET data=$4, t=$5, updated_at=now()`, [coll, id, me, JSON.stringify(data), Date.now()]);
  if (coll === 'posts' || coll === 'reviews') await audit(req, coll === 'posts' ? 'Публикация в ленте' : 'Отзыв о работодателе', coll + '/' + id);
  res.json({ ok: true });
}));

r.delete('/:coll/:id', wrap(async (req, res) => {
  const { coll, id } = req.params;
  const ex = await one('SELECT uid FROM shared_docs WHERE coll=$1 AND id=$2', [coll, id]);
  if (!ex) return res.json({ ok: true });
  if (ex.uid !== req.user.id && !req.user.is_admin) return bad(res, 403, 'Это чужая запись');
  await q('DELETE FROM shared_docs WHERE coll=$1 AND id=$2', [coll, id]);
  if (coll === 'posts') await q(`DELETE FROM shared_docs WHERE coll IN ('comments','likes') AND data->>'p'=$1`, ['db:' + id]);
  if (ex.uid !== req.user.id) await audit(req, 'Модерация: удалена запись', coll + '/' + id);
  res.json({ ok: true });
}));

export default r;
