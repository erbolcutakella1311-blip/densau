// Вход по ЭЦП НУЦ РК. Браузер подписывает одноразовый вызов через NCALayer (формат CMS),
// сервер проверяет подпись и цепочку сертификатов через NCANode и извлекает ИИН и ФИО.
import { config } from './config.js';

export async function verifyCms(cms, dataB64) {
  const r = await fetch(config.ecp.ncanodeUrl.replace(/\/$/, '') + '/cms/verify', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ cms, data: dataB64, revocationCheck: ['OCSP'] })
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j) throw new Error('NCANode недоступен');
  if (!j.valid) throw new Error('Подпись не прошла проверку');
  const cert = j.signers?.[0]?.certificates?.[0];
  const subj = cert?.subject || {};
  if (!subj.iin) throw new Error('В сертификате нет ИИН');
  if (cert.valid === false) throw new Error('Сертификат недействителен или отозван');
  const name = [subj.surName || subj.surname, subj.commonName?.split(' ')[1] || subj.givenName].filter(Boolean).join(' ') || subj.commonName;
  return { iin: subj.iin, name, signedData: j.signers?.[0]?.data || null };
}
