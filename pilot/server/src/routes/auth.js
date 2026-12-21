import express from 'express';
import crypto from 'node:crypto';
import { config } from '../config.js';
import { one, q } from '../db.js';
import { normContact, sha256, token, limited, audit, bad, wrap } from '../util.js';
import { sendCode } from '../notify.js';
import { verifyCms } from '../ecp.js';
import { ROLES, LV, SUBS, needsApproval, publicUser } from '../access.js';

const r = express.Router();
const ID = /^[\w.-]{1,60}$/;

async function startSession(req, res, u, via) {
  const t = token();
  const exp = new Date(Date.now() + config.sessionDays * 864e5);
  await q('INSERT INTO sessions(token_hash,user_id,expires_at,ip,ua) VALUES ($1,$2,$3,$4,$5)',
    [sha256(t), u.id, exp, req.ip, String(req.get('user-agent') || '').slice(0, 300)]);
  await q('UPDATE users SET last_login=now(), auth_via=$2 WHERE id=$1', [u.id, via]);
  res.cookie('sid', t, { httpOnly: true, sameSite: 'lax', secure: config.secureCookie, expires: exp, path: '/' });
  req.user = u;
  await audit(req, 'Вход в систему', null, { via });
}

async function signupTicket(key) {
  const t = token(24);
  await q(`INSERT INTO otp_codes(contact,code_hash,expires_at) VALUES ($1,$2,now()+interval '30 minutes')
    ON CONFLICT (contact) DO UPDATE SET code_hash=$2, expires_at=now()+interval '30 minutes', attempts=0`, [key, sha256('T' + t)]);
  return t;
}

async function finish(req, res, u, via) {
  if (u.status === 'blocked') return bad(res, 403, 'Учётная запись заблокирована. Обратитесь к администратору пилота.');
  await startSession(req, res, u, via);
  const st = await one('SELECT data FROM user_state WHERE user_id=$1', [u.id]);
  res.json({ user: publicUser(u), state: st?.data || null });
}

// 1. Запрос одноразового кода на email или телефон
r.post('/request', wrap(async (req, res) => {
  const c = normContact(req.body?.contact);
  if (!c) return bad(res, 400, 'Введите email или номер телефона в формате +7 7XX XXX XX XX');
  if (limited('ip:' + req.ip, 10, 10 * 60e3) || limited('c:' + c.contact, 1, 55e3))
    return bad(res, 429, 'Код уже отправлен. Повторить можно через минуту.');
  const code = String(crypto.randomInt(0, 1e6)).padStart(6, '0');
  await q(`INSERT INTO otp_codes(contact,code_hash,expires_at) VALUES ($1,$2,now()+make_interval(mins=>$3))
    ON CONFLICT (contact) DO UPDATE SET code_hash=$2, expires_at=now()+make_interval(mins=>$3), attempts=0, sent_at=now()`,
    [c.contact, sha256(c.contact + ':' + code), config.otpTtlMin]);
  try { await sendCode(c.contact, c.type, code); }
  catch (e) { console.error('sendCode', e.message); return bad(res, 503, 'Не удалось отправить код: ' + e.message); }
  res.json({ ok: true, to: c.type, ...(config.devOtp ? { devCode: code } : {}) });
}));

// 2. Проверка кода: вход существующего пользователя или билет на регистрацию
r.post('/verify', wrap(async (req, res) => {
  const c = normContact(req.body?.contact), code = String(req.body?.code || '').trim();
  if (!c || !/^\d{6}$/.test(code)) return bad(res, 400, 'Введите 6-значный код');
  const row = await one('SELECT * FROM otp_codes WHERE contact=$1 AND expires_at>now()', [c.contact]);
  if (!row) return bad(res, 400, 'Код устарел. Запросите новый.');
  if (row.attempts >= 5) return bad(res, 429, 'Слишком много попыток. Запросите новый код.');
  if (row.code_hash !== sha256(c.contact + ':' + code)) {
    await q('UPDATE otp_codes SET attempts=attempts+1 WHERE contact=$1', [c.contact]);
    return bad(res, 400, 'Неверный код');
  }
  await q('DELETE FROM otp_codes WHERE contact=$1', [c.contact]);
  const u = await one('SELECT * FROM users WHERE contact=$1', [c.contact]);
  if (u) return finish(req, res, u, c.type === 'email' ? 'email' : 'SMS');
  res.json({ needProfile: true, key: 'c:' + c.contact, ticket: await signupTicket('c:' + c.contact) });
}));

// 3. Регистрация нового пользователя по билету (после кода или ЭЦП)
r.post('/register', wrap(async (req, res) => {
  const { ticket, key, profile: p = {}, consent } = req.body || {};
  if (!ticket || !/^(c|iin):/.test(key || '')) return bad(res, 400, 'Нет билета регистрации');
  const row = await one('SELECT * FROM otp_codes WHERE contact=$1 AND expires_at>now()', [key]);
  if (!row || row.code_hash !== sha256('T' + ticket)) return bad(res, 400, 'Время регистрации истекло. Войдите заново.');
  if (consent !== true) return bad(res, 400, 'Нужно согласие на обработку персональных данных');
  const name = String(p.n || '').trim().slice(0, 120);
  if (name.length < 3) return bad(res, 400, 'Введите имя и фамилию');
  if (!ROLES.includes(p.role)) return bad(res, 400, 'Неверный тип учётной записи');
  const lv = LV[p.role];
  const sub = SUBS[p.role] ? (SUBS[p.role].includes(p.sub) ? p.sub : null) : null;
  if (SUBS[p.role] && !sub) return bad(res, 400, 'Выберите роль в учётной записи');
  for (const f of ['reg', 'org', 'edu']) if (p[f] != null && !ID.test(String(p[f]))) return bad(res, 400, 'Неверное значение поля ' + f);
  if (['reg', 'org'].includes(lv) && !p.reg) return bad(res, 400, 'Выберите регион');
  if ((p.role === 'org' || p.role === 'ind') && !p.org) return bad(res, 400, 'Выберите организацию');
  const [type, val] = [key.split(':')[0], key.slice(key.indexOf(':') + 1)];
  const c = type === 'c' ? normContact(val) : null;
  const admin = !!c && config.adminContacts.map(x => normContact(x)?.contact).includes(c.contact);
  const status = admin || !needsApproval(p.role) ? 'active' : 'pending';
  const u = await one(`INSERT INTO users(contact,contact_type,iin,name,role,lv,sub,region,org,edu,sp,stu,status,is_admin,consent_at,consent_version)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,now(),$15) RETURNING *`,
    [c?.contact || null, c?.type || null, type === 'iin' ? val : null, name, p.role, lv, sub,
     lv === 'rep' && p.role !== 'uni' ? null : p.reg || null, p.org || null, p.edu || null,
     Number.isInteger(p.sp) ? p.sp : null, Number.isInteger(p.stu) ? p.stu : null, status, admin, config.consentVersion]);
  await q('DELETE FROM otp_codes WHERE contact=$1', [key]);
  req.user = u;
  await audit(req, 'Регистрация', 'users/' + u.id, { role: u.role, sub: u.sub, status, consent: config.consentVersion });
  await finish(req, res, u, type === 'iin' ? 'ЭЦП' : c.type === 'email' ? 'email' : 'SMS');
}));

// Вход по ЭЦП: одноразовый вызов → подпись в NCALayer → проверка в NCANode
r.get('/ecp/challenge', wrap(async (_req, res) => {
  if (!config.ecp.enabled) return bad(res, 501, 'Вход по ЭЦП будет включён после подключения NCANode на сервере');
  const nonce = 'densau-login:' + token(24) + ':' + Date.now();
  await q(`INSERT INTO ecp_challenges(nonce,expires_at) VALUES ($1, now()+interval '5 minutes')`, [nonce]);
  res.json({ nonce, data: Buffer.from(nonce).toString('base64') });
}));
r.post('/ecp/verify', wrap(async (req, res) => {
  if (!config.ecp.enabled) return bad(res, 501, 'Вход по ЭЦП не включён');
  const { nonce, cms } = req.body || {};
  const ch = await one('DELETE FROM ecp_challenges WHERE nonce=$1 AND expires_at>now() RETURNING nonce', [nonce]);
  if (!ch || !cms) return bad(res, 400, 'Вызов устарел, попробуйте ещё раз');
  let info;
  try { info = await verifyCms(cms, Buffer.from(nonce).toString('base64')); }
  catch (e) { return bad(res, 400, e.message); }
  if (info.signedData && Buffer.from(info.signedData, 'base64').toString() !== nonce) return bad(res, 400, 'Подписаны не те данные');
  const u = await one('SELECT * FROM users WHERE iin=$1', [info.iin]);
  if (u) return finish(req, res, u, 'ЭЦП');
  res.json({ needProfile: true, ticket: await signupTicket('iin:' + info.iin), key: 'iin:' + info.iin, name: info.name });
}));

// eGov Mobile (QR): нужен договор с оператором «электронного правительства», см. docs/DEPLOY.md
r.post('/egov', (_req, res) => bad(res, 501, 'Вход через eGov Mobile подключается после договора с оператором ЭП. Пока используйте код по SMS или email.'));

r.get('/methods', (_req, res) => res.json({ ecp: config.ecp.enabled, egov: config.egov.enabled }));

r.post('/logout', wrap(async (req, res) => {
  if (req.cookies?.sid) await q('DELETE FROM sessions WHERE token_hash=$1', [sha256(req.cookies.sid)]);
  if (req.user) await audit(req, 'Выход из системы');
  res.clearCookie('sid', { path: '/' });
  res.json({ ok: true });
}));

export default r;
