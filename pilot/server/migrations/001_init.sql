-- Денсау: схема базы данных пилотной версии (PostgreSQL 14+)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Пользователи. Уровень доступа (lv): rep — республиканский, reg — региональный,
-- org — уровень медицинской организации, ind — личный кабинет.
CREATE TABLE IF NOT EXISTS users (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact         text UNIQUE,                 -- email или телефон +7XXXXXXXXXX (нормализован)
  contact_type    text CHECK (contact_type IN ('email','phone')),
  iin             text UNIQUE,                 -- ИИН (заполняется при входе по ЭЦП)
  name            text NOT NULL,
  role            text NOT NULL CHECK (role IN ('rep','edu','akim','reg','fund','uni','org','ind','stu')),
  lv              text NOT NULL CHECK (lv IN ('rep','reg','org','ind')),
  sub             text,                        -- роль внутри учётной записи: head, hr, law, an, adm, car
  region          text,
  org             text,
  edu             text,
  sp              int,
  stu             int,
  status          text NOT NULL DEFAULT 'active' CHECK (status IN ('active','pending','blocked')),
  is_admin        boolean NOT NULL DEFAULT false,
  auth_via        text,
  consent_at      timestamptz,
  consent_version text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  last_login      timestamptz
);
CREATE INDEX IF NOT EXISTS users_scope ON users (lv, region, org);

-- Одноразовые коды входа (хранится только хэш)
CREATE TABLE IF NOT EXISTS otp_codes (
  contact    text PRIMARY KEY,
  code_hash  text NOT NULL,
  expires_at timestamptz NOT NULL,
  attempts   int NOT NULL DEFAULT 0,
  sent_at    timestamptz NOT NULL DEFAULT now()
);

-- Сессии (в cookie лежит токен, в базе — его хэш)
CREATE TABLE IF NOT EXISTS sessions (
  token_hash text PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  ip         text,
  ua         text
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);

-- Одноразовые вызовы для подписи ЭЦП
CREATE TABLE IF NOT EXISTS ecp_challenges (
  nonce      text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);

-- Личное состояние пользователя (настройки, черновики, личные разделы кабинета)
CREATE TABLE IF NOT EXISTS user_state (
  user_id    uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data       jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Общие записи сообщества: posts, comments, likes, reviews, members
CREATE TABLE IF NOT EXISTS shared_docs (
  coll       text NOT NULL,
  id         text NOT NULL,
  uid        uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  data       jsonb NOT NULL,
  t          bigint NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (coll, id)
);
CREATE INDEX IF NOT EXISTS shared_docs_coll_t ON shared_docs (coll, t DESC);

-- Загруженные файлы (фото к записям). Сами файлы лежат в каталоге UPLOAD_DIR.
CREATE TABLE IF NOT EXISTS assets (
  id         text PRIMARY KEY,
  uid        uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime       text NOT NULL,
  size       int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Кадровый реестр пилота: реальные сотрудники пилотных организаций
CREATE TABLE IF NOT EXISTS employees (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  region      text NOT NULL,
  org         text NOT NULL,
  iin         text,
  fio         text NOT NULL,
  sp          text NOT NULL,                  -- специальность
  position    text,
  rate        numeric(4,2) DEFAULT 1.00,      -- ставка
  category    text,                           -- квалификационная категория
  birth_year  int,
  hire_date   date,
  cert_until  date,                           -- сертификат специалиста действует до
  status      text NOT NULL DEFAULT 'работает',
  created_by  uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (org, iin)
);
CREATE INDEX IF NOT EXISTS employees_scope ON employees (region, org);

-- Вакансии пилотных организаций
CREATE TABLE IF NOT EXISTS vacancies (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  region     text NOT NULL,
  org        text NOT NULL,
  sp         text NOT NULL,
  title      text NOT NULL,
  rate       numeric(4,2) DEFAULT 1.00,
  salary     int,
  note       text,
  status     text NOT NULL DEFAULT 'открыта' CHECK (status IN ('открыта','закрыта')),
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS vacancies_scope ON vacancies (region, org);

-- Отклики на вакансии
CREATE TABLE IF NOT EXISTS applications (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vacancy_id  uuid NOT NULL REFERENCES vacancies(id) ON DELETE CASCADE,
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message     text,
  status      text NOT NULL DEFAULT 'новый',
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (vacancy_id, user_id)
);

-- Журнал аудита: кто, когда и что делал с данными (требование защиты персональных данных)
CREATE TABLE IF NOT EXISTS audit (
  id        bigserial PRIMARY KEY,
  at        timestamptz NOT NULL DEFAULT now(),
  user_id   uuid,
  user_name text,
  action    text NOT NULL,
  object    text,
  details   jsonb,
  ip        text
);
CREATE INDEX IF NOT EXISTS audit_at ON audit (at DESC);

CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
