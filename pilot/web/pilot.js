/* Денсау, пилотная версия: связь интерфейса с сервером.
   Загружается раньше основного кода: проверяет вход, подтягивает данные пользователя с сервера,
   подменяет хранилище прототипа на серверное и регистрирует офлайн-режим (PWA). */
(() => {
  const KEY = 'suchr-hhrm-v1';

  async function api(path, opt = {}) {
    const isJson = opt.body && typeof opt.body === 'object' && !(opt.body instanceof Blob);
    const r = await fetch(path, {
      credentials: 'same-origin', ...opt,
      headers: { ...(isJson ? { 'content-type': 'application/json' } : {}), ...(opt.headers || {}) },
      body: isJson ? JSON.stringify(opt.body) : opt.body
    });
    if (r.status === 304) return null;
    let j = null; try { j = await r.json(); } catch (e) {}
    if (!r.ok) { const e = new Error(j?.error || 'Ошибка сервера (' + r.status + ')'); e.status = r.status; e.data = j; throw e; }
    return j;
  }

  // Профиль с сервера → формат, который ожидает интерфейс
  const toUser = u => ({ id: u.id, n: u.n, role: u.role, lv: u.lv, reg: u.reg, org: u.org, sp: u.sp ?? 0, sub: u.sub,
    edu: u.edu, stu: u.stu, via: u.via, admin: u.admin, contact: u.contact });

  /* --- сохранение личного состояния на сервере --- */
  let syncT = null, last = null;
  function push(keepalive) {
    if (!last || !DS.me) return;
    const body = last; last = null;
    fetch('/api/state', { method: 'PUT', credentials: 'same-origin', keepalive: !!keepalive && body.length < 60000,
      headers: { 'content-type': 'application/json' }, body }).catch(() => { last ||= body; });
  }
  function sync(S) {
    if (!DS.me) return;
    try { const { user, ...rest } = S; last = JSON.stringify(rest); } catch (e) { return; }
    clearTimeout(syncT); syncT = setTimeout(push, 1200);
  }
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { clearTimeout(syncT); push(true); } });
  addEventListener('pagehide', () => push(true));

  /* --- общие записи сообщества: та же программа, что в прототипе, но на своём сервере --- */
  const subs = {};
  function poll(coll) {
    const s = subs[coll]; if (!s) return;
    clearTimeout(s.t);
    fetch('/api/shared/' + coll, { credentials: 'same-origin', headers: s.etag ? { 'if-none-match': s.etag } : {} })
      .then(async r => {
        if (r.status === 304) return;
        if (!r.ok) throw new Error(r.status);
        s.etag = r.headers.get('etag');
        s.rows = await r.json();
        emit(coll);
      }).catch(e => s.ls.forEach(l => l.err?.(e)))
      .finally(() => { s.t = setTimeout(() => poll(coll), document.visibilityState === 'visible' ? 5000 : 30000); });
  }
  function emit(coll) {
    const s = subs[coll];
    for (const l of s.ls) {
      let rows = s.rows.slice();
      if (l.ord) rows.sort((a, b) => { const x = a.data[l.ord[0]], y = b.data[l.ord[0]]; return (x > y ? 1 : x < y ? -1 : 0) * (l.ord[1] === 'desc' ? -1 : 1); });
      if (l.lim) rows = rows.slice(0, l.lim);
      l.cb({ docs: rows.map(r => ({ id: r.id, data: () => r.data })) });
    }
  }
  const ref = (coll, id) => ({
    set: data => api(`/api/shared/${coll}/${encodeURIComponent(id)}`, { method: 'PUT', body: data }).then(() => poll(coll)),
    delete: () => api(`/api/shared/${coll}/${encodeURIComponent(id)}`, { method: 'DELETE' }).then(() => { poll(coll); if (coll === 'posts') { poll('comments'); poll('likes'); } })
  });
  function query(coll, o = {}) {
    return {
      orderBy: (f, d = 'asc') => query(coll, { ...o, ord: [f, d] }),
      limit: n => query(coll, { ...o, lim: n }),
      doc: id => ref(coll, id),
      onSnapshot(cb, err) {
        const s = subs[coll] ||= { ls: [], rows: null, etag: null, t: null };
        const l = { ...o, cb, err }; s.ls.push(l);
        if (s.rows) emit(coll); else if (s.ls.length === 1) poll(coll);
        return () => { s.ls = s.ls.filter(x => x !== l); };
      }
    };
  }
  const db = { collection: c => query(c), doc: p => { const [c, ...id] = p.split('/'); return ref(c, id.join('/')); } };
  const assets = { upload: blob => api('/api/assets', { method: 'POST', body: blob, headers: { 'content-type': blob.type || 'image/jpeg' } }) };

  // Прототип обращался к общему хранилищу через window.claude.use(...) — отвечаем своим сервером.
  // ИИ-модуль в пилоте выключен: персональные данные не передаются внешним сервисам.
  window.claude = {
    use: async name => {
      if (!DS.me) return null;
      if (name === 'db') return db;
      if (name === 'user') return { id: async () => DS.me.id };
      if (name === 'assets') return assets;
      return null;
    }
  };

  const DS = window.DS = { api, sync, me: null, pendingUser: null, toUser, methods: { ecp: false, egov: false },
    log: a => { if (DS.me) fetch('/api/log', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ a }) }).catch(() => {}); },
    async logout() { try { await api('/api/auth/logout', { method: 'POST' }); } catch (e) {} localStorage.removeItem(KEY); location.replace(location.pathname); }
  };

  /* --- запуск --- */
  async function boot() {
    let me = { user: null };
    try { me = await api('/api/me'); } catch (e) { DS.offline = true; }
    DS.methods = await api('/api/auth/methods').catch(() => DS.methods);
    if (DS.offline) {
      // Нет связи: показываем то, что сохранилось в телефоне, без изменений на сервере
    } else if (me.user && me.user.status === 'active') {
      DS.me = me.user;
      if (me.state && me.state.v) localStorage.setItem(KEY, JSON.stringify({ ...me.state, user: toUser(me.user) }));
      else { localStorage.removeItem(KEY); DS.pendingUser = toUser(me.user); }
    } else {
      localStorage.removeItem(KEY);
      DS.waiting = me.user && me.user.status === 'pending' ? me.user : null;
    }
    const s = document.createElement('script');
    s.src = 'app.js?v=' + (window.DENSAU_BUILD || '');
    document.body.append(s);
  }
  boot();

  if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost')
    navigator.serviceWorker?.register('sw.js').catch(() => {});
  let deferred = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; document.documentElement.classList.add('can-install'); });
  DS.install = async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; document.documentElement.classList.remove('can-install'); return true; }
    return false;
  };
})();
