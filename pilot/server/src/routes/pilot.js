// Данные пилота: кадровый реестр и вакансии пилотных организаций, с учётом уровня доступа
import express from 'express';
import { one, q } from '../db.js';
import { needAuth, scopeWhere, seesPersonal, seesIin, canEditOrg } from '../access.js';
import { audit, bad, wrap, validIin } from '../util.js';

const r = express.Router();
r.use(needAuth);

const EMP_FIELDS = ['fio', 'iin', 'sp', 'position', 'rate', 'category', 'birth_year', 'hire_date', 'cert_until', 'status'];
const STATUSES = ['работает', 'декрет', 'совместитель', 'уволен'];

function cleanEmp(b) {
  const e = {};
  e.fio = String(b.fio || '').trim().slice(0, 150);
  e.iin = String(b.iin || '').replace(/\D/g, '') || null;
  e.sp = String(b.sp || '').trim().slice(0, 100);
  e.position = String(b.position || '').trim().slice(0, 150) || null;
  e.rate = b.rate === '' || b.rate == null ? 1 : Number(String(b.rate).replace(',', '.'));
  e.category = String(b.category || '').trim().slice(0, 40) || null;
  e.birth_year = b.birth_year ? parseInt(b.birth_year, 10) : null;
  const d = v => { const s = String(v || '').trim(); if (!s) return null; const m = s.match(/^(\d{2})\.(\d{2})\.(\d{4})$/); const iso = m ? `${m[3]}-${m[2]}-${m[1]}` : s; return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : 'bad'; };
  e.hire_date = d(b.hire_date); e.cert_until = d(b.cert_until);
  e.status = STATUSES.includes(b.status) ? b.status : 'работает';
  if (e.fio.length < 3) return [null, 'Укажите ФИО'];
  if (!e.sp) return [null, 'Укажите специальность'];
  if (e.iin && !validIin(e.iin)) return [null, 'ИИН не прошёл проверку контрольной суммы'];
  if (!(e.rate > 0 && e.rate <= 2)) return [null, 'Ставка должна быть от 0,25 до 2'];
  if (e.birth_year && (e.birth_year < 1930 || e.birth_year > 2012)) return [null, 'Неверный год рождения'];
  if (e.hire_date === 'bad' || e.cert_until === 'bad') return [null, 'Дата в формате ДД.ММ.ГГГГ'];
  return [e, null];
}

const mask = (u, e) => seesIin(u) ? e : { ...e, iin: e.iin ? e.iin.slice(0, 6) + '••••••' : null };

// Сводка по области видимости — доступна всем уровням, кроме личного
r.get('/summary', wrap(async (req, res) => {
  const u = req.user;
  if (u.lv === 'ind' && !u.is_admin) return bad(res, 403, 'Нет доступа');
  const s = scopeWhere(u);
  const base = `FROM employees WHERE ${s.sql} AND status<>'уволен'`;
  const [tot, bySp, byOrg, cert, vac] = await Promise.all([
    one(`SELECT count(*)::int n, coalesce(sum(rate),0)::float rates, count(*) FILTER (WHERE birth_year<=extract(year from now())-60)::int pens ${base}`, s.params),
    q(`SELECT sp, count(*)::int n, sum(rate)::float rates ${base} GROUP BY sp ORDER BY n DESC`, s.params),
    q(`SELECT region, org, count(*)::int n ${base} GROUP BY region, org ORDER BY n DESC`, s.params),
    one(`SELECT count(*) FILTER (WHERE cert_until < now()::date)::int expired, count(*) FILTER (WHERE cert_until BETWEEN now()::date AND now()::date+90)::int soon ${base}`, s.params),
    one(`SELECT count(*)::int n, coalesce(sum(rate),0)::float rates FROM vacancies WHERE ${s.sql} AND status='открыта'`, s.params)
  ]);
  res.json({ scope: u.is_admin || u.lv === 'rep' ? 'republic' : u.lv === 'reg' ? { region: u.region } : { org: u.org },
    total: tot, bySp: bySp.rows, byOrg: byOrg.rows, cert, vacancies: vac, personal: seesPersonal(u), canEdit: canEditOrg(u) });
}));

// Реестр сотрудников (персональные записи)
r.get('/employees', wrap(async (req, res) => {
  const u = req.user;
  if (!seesPersonal(u)) return bad(res, 403, 'Персональные записи доступны только кадровым службам и органам здравоохранения');
  const s = scopeWhere(u);
  const params = [...s.params]; let extra = '';
  if (req.query.q) { params.push('%' + String(req.query.q).slice(0, 60) + '%'); extra += ` AND (fio ILIKE $${params.length} OR sp ILIKE $${params.length} OR position ILIKE $${params.length})`; }
  if (req.query.org && /^[\w.-]{1,60}$/.test(req.query.org)) { params.push(req.query.org); extra += ` AND org=$${params.length}`; }
  const rows = (await q(`SELECT * FROM employees WHERE ${s.sql}${extra} ORDER BY fio LIMIT 2000`, params)).rows;
  await audit(req, 'Просмотр кадрового реестра', 'employees', { count: rows.length, q: req.query.q || null });
  res.json(rows.map(e => mask(u, e)));
}));

r.post('/employees', express.json(), wrap(async (req, res) => {
  const u = req.user;
  if (!canEditOrg(u)) return bad(res, 403, 'Вносить сотрудников может руководитель или кадровая служба организации');
  const [e, err] = cleanEmp(req.body || {});
  if (err) return bad(res, 400, err);
  const org = u.is_admin && req.body.org ? req.body.org : u.org, region = u.is_admin && req.body.region ? req.body.region : u.region;
  if (!org || !region) return bad(res, 400, 'Не указана организация');
  try {
    const row = await one(`INSERT INTO employees(region,org,${EMP_FIELDS.join(',')},created_by) VALUES ($1,$2,${EMP_FIELDS.map((_, i) => '$' + (i + 3)).join(',')},$${EMP_FIELDS.length + 3}) RETURNING *`,
      [region, org, ...EMP_FIELDS.map(f => e[f]), u.id]);
    await audit(req, 'Добавлен сотрудник', 'employees/' + row.id);
    res.json(mask(u, row));
  } catch (x) { if (x.code === '23505') return bad(res, 409, 'Сотрудник с таким ИИН уже есть в организации'); throw x; }
}));

r.put('/employees/:id', express.json(), wrap(async (req, res) => {
  const u = req.user;
  if (!canEditOrg(u)) return bad(res, 403, 'Нет прав на изменение');
  const cur = await one('SELECT * FROM employees WHERE id=$1', [req.params.id]);
  if (!cur || (!u.is_admin && cur.org !== u.org)) return bad(res, 404, 'Сотрудник не найден');
  const body = { ...cur, ...req.body };
  if (String(body.iin || '').includes('•')) body.iin = cur.iin;
  const [e, err] = cleanEmp(body);
  if (err) return bad(res, 400, err);
  const row = await one(`UPDATE employees SET ${EMP_FIELDS.map((f, i) => f + '=$' + (i + 2)).join(',')}, updated_at=now() WHERE id=$1 RETURNING *`,
    [cur.id, ...EMP_FIELDS.map(f => e[f])]);
  await audit(req, 'Изменён сотрудник', 'employees/' + cur.id);
  res.json(mask(u, row));
}));

r.delete('/employees/:id', wrap(async (req, res) => {
  const u = req.user;
  if (!canEditOrg(u)) return bad(res, 403, 'Нет прав на удаление');
  const cur = await one('SELECT org FROM employees WHERE id=$1', [req.params.id]);
  if (!cur || (!u.is_admin && cur.org !== u.org)) return bad(res, 404, 'Сотрудник не найден');
  await q('DELETE FROM employees WHERE id=$1', [req.params.id]);
  await audit(req, 'Удалён сотрудник', 'employees/' + req.params.id);
  res.json({ ok: true });
}));

// Загрузка штата из CSV (разделитель «;», первая строка — заголовки как в шаблоне)
r.post('/employees/import', express.text({ type: '*/*', limit: '3mb' }), wrap(async (req, res) => {
  const u = req.user;
  if (!canEditOrg(u)) return bad(res, 403, 'Нет прав на загрузку');
  const lines = String(req.body || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
  if (lines.length < 2) return bad(res, 400, 'Файл пустой');
  const sep = lines[0].includes(';') ? ';' : ',';
  const split = l => { const out = []; let cur = '', qt = false; for (const ch of l) { if (ch === '"') qt = !qt; else if (ch === sep && !qt) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(s => s.trim()); };
  const H = { 'фио': 'fio', 'иин': 'iin', 'специальность': 'sp', 'должность': 'position', 'ставка': 'rate', 'категория': 'category', 'год рождения': 'birth_year', 'дата приёма': 'hire_date', 'дата приема': 'hire_date', 'сертификат до': 'cert_until', 'статус': 'status' };
  const head = split(lines[0]).map(h => H[h.toLowerCase()] || h);
  if (!head.includes('fio') || !head.includes('sp')) return bad(res, 400, 'В первой строке нужны столбцы «ФИО» и «Специальность»');
  let added = 0, updated = 0; const errors = [];
  for (let i = 1; i < lines.length && i <= 3000; i++) {
    const v = split(lines[i]), b = Object.fromEntries(head.map((h, j) => [h, v[j] ?? '']));
    const [e, err] = cleanEmp(b);
    if (err) { errors.push(`Строка ${i + 1}: ${err}`); continue; }
    const ex = e.iin ? await one('SELECT id FROM employees WHERE org=$1 AND iin=$2', [u.org, e.iin]) : null;
    if (ex) { await q(`UPDATE employees SET ${EMP_FIELDS.map((f, k) => f + '=$' + (k + 2)).join(',')}, updated_at=now() WHERE id=$1`, [ex.id, ...EMP_FIELDS.map(f => e[f])]); updated++; }
    else { await q(`INSERT INTO employees(region,org,${EMP_FIELDS.join(',')},created_by) VALUES ($1,$2,${EMP_FIELDS.map((_, k) => '$' + (k + 3)).join(',')},$${EMP_FIELDS.length + 3})`, [u.region, u.org, ...EMP_FIELDS.map(f => e[f]), u.id]); added++; }
  }
  await audit(req, 'Загрузка штата из файла', 'employees', { added, updated, errors: errors.length });
  res.json({ added, updated, errors: errors.slice(0, 50) });
}));

// Вакансии: видят все вошедшие; публикуют организации
r.get('/vacancies', wrap(async (req, res) => {
  const rows = (await q(`SELECT v.*, (SELECT count(*)::int FROM applications a WHERE a.vacancy_id=v.id) apps,
    EXISTS(SELECT 1 FROM applications a WHERE a.vacancy_id=v.id AND a.user_id=$1) applied
    FROM vacancies v WHERE status='открыта' OR org=$2 ORDER BY created_at DESC LIMIT 500`, [req.user.id, req.user.org || ''])).rows;
  res.json(rows.map(v => ({ ...v, apps: canEditOrg(req.user) && (req.user.is_admin || v.org === req.user.org) ? v.apps : undefined })));
}));
r.post('/vacancies', express.json(), wrap(async (req, res) => {
  const u = req.user, b = req.body || {};
  if (!canEditOrg(u) || !u.org) return bad(res, 403, 'Публиковать вакансии может руководитель или кадровая служба организации');
  const title = String(b.title || '').trim().slice(0, 150), sp = String(b.sp || '').trim().slice(0, 100);
  if (!title || !sp) return bad(res, 400, 'Укажите должность и специальность');
  const row = await one(`INSERT INTO vacancies(region,org,sp,title,rate,salary,note,created_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [u.region, u.org, sp, title, Number(b.rate) || 1, parseInt(b.salary, 10) || null, String(b.note || '').slice(0, 2000) || null, u.id]);
  await audit(req, 'Опубликована вакансия', 'vacancies/' + row.id);
  res.json(row);
}));
r.post('/vacancies/:id/close', wrap(async (req, res) => {
  const u = req.user, v = await one('SELECT org FROM vacancies WHERE id=$1', [req.params.id]);
  if (!v || !canEditOrg(u) || (!u.is_admin && v.org !== u.org)) return bad(res, 404, 'Вакансия не найдена');
  await q(`UPDATE vacancies SET status='закрыта' WHERE id=$1`, [req.params.id]);
  await audit(req, 'Закрыта вакансия', 'vacancies/' + req.params.id);
  res.json({ ok: true });
}));
r.post('/vacancies/:id/apply', express.json(), wrap(async (req, res) => {
  const v = await one(`SELECT id FROM vacancies WHERE id=$1 AND status='открыта'`, [req.params.id]);
  if (!v) return bad(res, 404, 'Вакансия закрыта');
  await q(`INSERT INTO applications(vacancy_id,user_id,message) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, [v.id, req.user.id, String(req.body?.message || '').slice(0, 2000) || null]);
  await audit(req, 'Отклик на вакансию', 'vacancies/' + v.id);
  res.json({ ok: true });
}));
r.get('/vacancies/:id/applications', wrap(async (req, res) => {
  const u = req.user, v = await one('SELECT org FROM vacancies WHERE id=$1', [req.params.id]);
  if (!v || !canEditOrg(u) || (!u.is_admin && v.org !== u.org)) return bad(res, 404, 'Нет доступа');
  const rows = (await q(`SELECT a.id, a.message, a.status, a.created_at, us.name, us.contact, us.sp FROM applications a JOIN users us ON us.id=a.user_id WHERE a.vacancy_id=$1 ORDER BY a.created_at`, [req.params.id])).rows;
  await audit(req, 'Просмотр откликов', 'vacancies/' + req.params.id);
  res.json(rows);
}));

export default r;
