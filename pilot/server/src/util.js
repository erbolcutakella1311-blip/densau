import crypto from 'node:crypto';
import { q } from './db.js';

export const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');
export const token = (n = 32) => crypto.randomBytes(n).toString('base64url');

// Email → нижний регистр; телефон → +7XXXXXXXXXX
export function normContact(raw) {
  const s = String(raw || '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return { contact: s.toLowerCase(), type: 'email' };
  let d = s.replace(/\D/g, '');
  if (d.length === 11 && (d[0] === '8' || d[0] === '7')) d = '7' + d.slice(1);
  else if (d.length === 10) d = '7' + d;
  if (/^7\d{10}$/.test(d)) return { contact: '+' + d, type: 'phone' };
  return null;
}

export const validIin = iin => {
  if (!/^\d{12}$/.test(iin || '')) return false;
  const a = [...iin].map(Number);
  let s = a.slice(0, 11).reduce((t, x, i) => t + x * (i + 1), 0) % 11;
  if (s === 10) { s = a.slice(0, 11).reduce((t, x, i) => t + x * (((i + 2) % 11) + 1), 0) % 11; if (s === 10) return false; }
  return s === a[11];
};

// Простое ограничение частоты запросов в памяти процесса
const buckets = new Map();
export function limited(key, max, windowMs) {
  const now = Date.now();
  const b = buckets.get(key) || [];
  const fresh = b.filter(t => now - t < windowMs);
  if (fresh.length >= max) { buckets.set(key, fresh); return true; }
  fresh.push(now); buckets.set(key, fresh);
  if (buckets.size > 50000) buckets.clear();
  return false;
}

export async function audit(req, action, object = null, details = null) {
  const u = req.user;
  try {
    await q('INSERT INTO audit(user_id,user_name,action,object,details,ip) VALUES ($1,$2,$3,$4,$5,$6)',
      [u?.id || null, u?.name || null, action, object, details ? JSON.stringify(details) : null, req.ip]);
  } catch (e) { console.error('audit', e.message); }
}

export const bad = (res, code, msg) => res.status(code).json({ error: msg });
export const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
