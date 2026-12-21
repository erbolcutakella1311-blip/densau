// Служебные команды: node src/cli.js migrate | admin <email или телефон>
import { migrate, pool, one } from './db.js';
import { normContact } from './util.js';

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'migrate') await migrate();
else if (cmd === 'admin') {
  const c = normContact(arg);
  if (!c) { console.error('Укажите email или телефон'); process.exit(1); }
  const u = await one(`UPDATE users SET is_admin=true, status='active' WHERE contact=$1 RETURNING name`, [c.contact]);
  console.log(u ? `Администратор: ${u.name}` : 'Пользователь не найден. Сначала зарегистрируйтесь на сайте или укажите контакт в ADMIN_CONTACTS.');
} else console.log('Команды: migrate | admin <email или телефон>');
await pool.end();
