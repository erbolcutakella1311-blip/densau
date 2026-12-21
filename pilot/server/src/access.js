// Сессии и четыре уровня доступа: rep (республика), reg (регион), org (организация), ind (личный)
import { one, q } from './db.js';
import { sha256, bad } from './util.js';

export const ROLES = ['rep', 'edu', 'akim', 'reg', 'fund', 'uni', 'org', 'ind', 'stu'];
export const LV = { rep: 'rep', edu: 'rep', fund: 'rep', akim: 'reg', reg: 'reg', uni: 'reg', org: 'org', ind: 'ind', stu: 'ind' };
export const SUBS = { org: ['head', 'hr', 'law', 'an'], uni: ['head', 'adm', 'car', 'law'] };
['rep', 'edu', 'akim', 'reg', 'fund'].forEach(r => SUBS[r] = SUBS.org);
// Личные учётные записи активируются сразу; учётные записи организаций и госорганов проверяет администратор
export const needsApproval = role => !['ind', 'stu'].includes(role);

export async function loadUser(req, _res, next) {
  const t = req.cookies?.sid;
  if (t) {
    const u = await one(`SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id
      WHERE s.token_hash=$1 AND s.expires_at>now()`, [sha256(t)]).catch(() => null);
    if (u && u.status !== 'blocked') req.user = u;
  }
  next();
}

export const needAuth = (req, res, next) => {
  if (!req.user) return bad(res, 401, 'Нужно войти');
  if (req.user.status !== 'active') return bad(res, 403, 'Учётная запись ожидает подтверждения администратором');
  next();
};
export const needAdmin = (req, res, next) => req.user?.is_admin ? next() : bad(res, 403, 'Только для администратора');

// Кто видит персональные записи реестра (ФИО и т. п.)
export const seesPersonal = u => u.is_admin || ['rep', 'reg', 'org'].includes(u.role);
// Кто видит ИИН целиком
export const seesIin = u => u.is_admin || (u.role === 'org' && ['head', 'hr'].includes(u.sub));
// Кто может менять реестр и вакансии своей организации
export const canEditOrg = u => u.is_admin || (u.role === 'org' && ['head', 'hr'].includes(u.sub));

// SQL-условие области видимости по уровню доступа
export function scopeWhere(u, alias = '', start = 1) {
  const p = alias ? alias + '.' : '';
  if (u.is_admin || u.lv === 'rep') return { sql: 'TRUE', params: [] };
  if (u.lv === 'reg') return { sql: `${p}region=$${start}`, params: [u.region] };
  if (u.lv === 'org') return { sql: `${p}org=$${start}`, params: [u.org] };
  return { sql: 'FALSE', params: [] };
}

export const publicUser = u => u && ({
  id: u.id, n: u.name, role: u.role, lv: u.lv, sub: u.sub, reg: u.region, org: u.org, edu: u.edu,
  sp: u.sp, stu: u.stu, status: u.status, admin: u.is_admin, via: u.auth_via, contact: u.contact,
  iin: u.iin ? u.iin.slice(0, 4) + '••••••' + u.iin.slice(10) : null
});

export async function cleanup() {
  await q('DELETE FROM sessions WHERE expires_at<now()');
  await q('DELETE FROM otp_codes WHERE expires_at<now()');
  await q('DELETE FROM ecp_challenges WHERE expires_at<now()');
}
