// Настройки берутся из переменных окружения (файл .env на сервере, см. deploy/.env.example)
const env = process.env;
const list = v => (v || '').split(',').map(s => s.trim()).filter(Boolean);

export const config = {
  port: +(env.PORT || 8080),
  databaseUrl: env.DATABASE_URL || 'postgres://densau:densau@localhost:5432/densau',
  publicUrl: env.PUBLIC_URL || 'http://localhost:8080',
  // В разработке код входа печатается в журнал сервера и возвращается в ответе.
  // На боевом сервере ОБЯЗАТЕЛЬНО false.
  devOtp: env.OTP_DEV_ECHO === '1',
  otpTtlMin: +(env.OTP_TTL_MIN || 10),
  sessionDays: +(env.SESSION_DAYS || 14),
  secureCookie: env.COOKIE_SECURE !== '0',
  // Email или телефоны, которые при первом входе становятся администраторами платформы
  adminContacts: list(env.ADMIN_CONTACTS),
  uploadDir: env.UPLOAD_DIR || './uploads',
  maxUploadMb: +(env.MAX_UPLOAD_MB || 5),
  smtp: {
    host: env.SMTP_HOST, port: +(env.SMTP_PORT || 465), user: env.SMTP_USER, pass: env.SMTP_PASS,
    from: env.SMTP_FROM || 'Денсау <no-reply@densau.kz>'
  },
  sms: {
    provider: env.SMS_PROVIDER || '',        // mobizon | smsc | пусто (SMS выключены)
    apiKey: env.SMS_API_KEY || '',
    login: env.SMS_LOGIN || '', password: env.SMS_PASSWORD || '',
    sender: env.SMS_SENDER || ''
  },
  // ЭЦП: проверка подписи через NCANode (https://github.com/malikzh/NCANode), развёрнутый рядом
  ecp: { enabled: env.ECP_ENABLED === '1', ncanodeUrl: env.NCANODE_URL || 'http://ncanode:14579' },
  egov: { enabled: env.EGOV_ENABLED === '1' },
  consentVersion: env.CONSENT_VERSION || '2026-12-pilot-1'
};
