// Отправка кодов входа: email (SMTP) или SMS (Mobizon / SMSC.kz)
import nodemailer from 'nodemailer';
import { config } from './config.js';

let mailer = null;
function getMailer() {
  if (!config.smtp.host) return null;
  mailer ||= nodemailer.createTransport({
    host: config.smtp.host, port: config.smtp.port, secure: config.smtp.port === 465,
    auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined
  });
  return mailer;
}

async function sendSms(phone, text) {
  const s = config.sms, num = phone.replace('+', '');
  if (s.provider === 'mobizon') {
    const u = new URL('https://api.mobizon.kz/service/message/sendsmsmessage');
    u.search = new URLSearchParams({ recipient: num, text, apiKey: s.apiKey, ...(s.sender ? { from: s.sender } : {}) });
    const r = await fetch(u, { method: 'POST' });
    const j = await r.json().catch(() => ({}));
    if (j.code !== 0) throw new Error('Mobizon: ' + (j.message || r.status));
    return;
  }
  if (s.provider === 'smsc') {
    const u = new URL('https://smsc.kz/sys/send.php');
    u.search = new URLSearchParams({ login: s.login, psw: s.password, phones: num, mes: text, fmt: '3', charset: 'utf-8', ...(s.sender ? { sender: s.sender } : {}) });
    const j = await (await fetch(u)).json();
    if (j.error) throw new Error('SMSC: ' + j.error);
    return;
  }
  throw new Error('SMS-провайдер не настроен (SMS_PROVIDER)');
}

export const channelReady = type => type === 'email' ? !!config.smtp.host : !!config.sms.provider;

export async function sendCode(contact, type, code) {
  const text = `Денсау: код входа ${code}. Никому не сообщайте его. Действует ${config.otpTtlMin} мин.`;
  if (config.devOtp) console.log(`[DEV] код для ${contact}: ${code}`);
  if (!channelReady(type)) {
    if (config.devOtp) return;
    throw new Error(type === 'email' ? 'Отправка email не настроена' : 'Отправка SMS не настроена');
  }
  if (type === 'email') {
    await getMailer().sendMail({ from: config.smtp.from, to: contact, subject: 'Код входа в Денсау', text });
  } else await sendSms(contact, text);
}
