let prof=null,comm=null,ftab='all',dmWith=null,ptab='friends',cq='',pq='',lb=null;
S.soc.nseen??=0;
const meId='me';
const ONLINE=new Set(['p1','p2','p6','p11','p5']);
const PH={p1:[['Разбор ЭКГ с ординаторами',0],['Конгресс кардиологов',1]],p2:[['Школа молодого педиатра',2],['Наши выпускники',3],['Дежурство',4]],p4:[['Районная больница после ремонта',5]],p6:[['Симуляционный тренинг',6],['Команда реанимации',1]],p10:[['Телемедицинский центр',3]],p11:[['Моя амбулатория',4],['Первый день',2]]};
const GR=['linear-gradient(135deg,#1f7a3f,#14532d)','linear-gradient(135deg,#2f8f55,#166534)','linear-gradient(135deg,#3f9e63,#1f6b3b)','linear-gradient(135deg,#15803d,#0f4a26)','linear-gradient(135deg,#4caf6e,#1f7a3f)','linear-gradient(135deg,#2a7a4f,#123f27)','linear-gradient(135deg,#5aa977,#226b42)'];
const meP=()=>{const u=U();return{id:meId,n:u.n,role:S.me?SP[S.me.sp][0]:ROLE[u.role].split(' · ')[1]||ROLE[u.role],rid:u.reg||(S.me?OID[S.me.oid].rid:null),org:u.org||(S.me?S.me.oid:null),bio:S.soc.bio||'Расскажите коллегам о себе.'}};
const person=id=>id===meId?meP():id&&id.startsWith('u:')?(m=>({id,n:m?.nm||'Участник',role:m?.role||'Участник платформы',rid:m?.rid&&RID[m.rid]?m.rid:null,bio:m?.bio||'',real:1}))(SH.mem[id.slice(2)]):PID[id];
const allPosts=()=>[...shPosts(),...S.soc.posts,...POSTS0.map(p=>({...p,d:H(p.h)}))].sort((a,b)=>b.d-a.d);
const postById=id=>allPosts().find(p=>p.id===id);
const AVC=['#1f7a3f','#166534','#2f8f55','#15803d','#3f9e63','#226b42','#4a9a68'];
const av=(id,size=40)=>{const p=person(id)||{n:'?'};const on=id!==meId&&ONLINE.has(id);const st=`width:${size}px;height:${size}px;font-size:${Math.round(size*.36)}px`;
 const inner=id===meId&&S.soc.ava?`<img src="${S.soc.ava}" alt="">`:esc(p.n.split(/\s+/).map(w=>w[0]||'').join('').slice(0,2).toUpperCase());
 return`<span class="av" style="${st};background:${AVC[[...p.n].reduce((a,c)=>a+c.charCodeAt(0),0)%AVC.length]}">${inner}${on?'<i class="on"></i>':''}</span>`};
const ago=d=>{const m=(Date.now()-d)/6e4;return m<1?'только что':m<60?Math.round(m)+' мин назад':m<1440?Math.round(m/60)+' ч назад':Math.round(m/1440)+' дн. назад'};
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return n+' '+(m===1&&h!==11?a:m>=2&&m<=4&&(h<10||h>20)?b:c)};
const isFr=id=>S.soc.friends.includes(id);
const frOf=id=>id===meId?S.soc.friends:id.startsWith('u:')?[]:PEOPLE.filter(p=>p.id!==id&&((p.id.charCodeAt(1)+id.charCodeAt(1)+p.id.length+id.length)%3===0||(isFr(id)&&p.id===meId))).map(p=>p.id).concat(isFr(id)?[meId]:[]);
const memb=c=>c.mem+(S.soc.joined.includes(c.id)?1:0);
const unreadDm=()=>Object.entries(S.soc.dm).filter(([k,v])=>v.length&&v[v.length-1][0]!==meId&&v[v.length-1][2]>(S.soc.seen[k]||0)).length;
const unreadN=()=>S.soc.notif.filter(n=>n.t>S.soc.nseen).length;
const notify=(x,k,v)=>{S.soc.notif.unshift({id:Date.now(),t:Date.now(),x,k,v});S.soc.notif=S.soc.notif.slice(0,50);save();if(S.user)nav(curView());toast(x)};
const curView=()=>{const c=location.hash.slice(1);return menu().some(m=>m[0]===c)?c:menu()[0][0]};
const linkP=id=>{const p=person(id);return`<button class="lnk" data-prof="${id}">${esc(p.n)}</button>`};

function postHtml(p,inner){
 const a=person(p.a),lk=shLikes(p.id),liked=SH.on?lk.some(l=>l.uid===SH.uid):S.soc.likes.includes(p.id),cm=[...(p.cm||[]),...(S.soc.com[p.id]||[]),...shCom(p.id)];const lcount=(p.l||0)+(SH.on?lk.length:(liked?1:0));
 const orig=p.rp?postById(p.rp):null,shares=allPosts().filter(x=>x.rp===p.id).length;
 const where=p.w&&p.w!==p.a?` → на стене ${linkP(p.w)}`:p.c?` · <button class="lnk mu" data-comm="${p.c}">${esc(CID[p.c].n)}</button>`:'';
 if(inner)return`<div class="rp"><div class="row" style="flex-wrap:nowrap">${av(p.a,32)}<div>${linkP(p.a)}<div class="mu">${ago(p.d)}</div></div></div><p style="margin:8px 0 0;white-space:pre-wrap">${esc(p.t)}</p></div>`;
 return`<div class="card post"><div class="row" style="flex-wrap:nowrap">${av(p.a)}<div style="flex:1">${linkP(p.a)}${where}<div class="mu">${esc(a.role)} · ${ago(p.d)}</div></div></div>
 ${p.t?`<p style="margin:10px 0;white-space:pre-wrap">${esc(p.t)}</p>`:''}${p.img?`<img class="pimg" src="${p.img}" alt="Фото к записи" data-lb="${p.id}">`:''}${orig?postHtml(orig,true):''}
 <div class="acts"><button class="gh sm ${liked?'on':''}" data-like="${p.id}" aria-label="Нравится"><svg class="ic" viewBox="0 0 24 24" style="${liked?'fill:var(--acc);stroke:var(--acc)':''}"><path d="${IC.ret}"/></svg>${lcount}</button>
 <button class="gh sm" data-fcm="${p.id}" aria-label="Комментировать"><svg class="ic" viewBox="0 0 24 24"><path d="${IC.bot}"/></svg>${cm.length}</button>
 ${p.a!==meId&&!p.rp&&!p.local?`<button class="gh sm" data-share="${p.id}" aria-label="Поделиться"><svg class="ic" viewBox="0 0 24 24"><path d="M17 4l4 4-4 4M21 8H9a5 5 0 0 0-5 5v6"/></svg>${shares}</button>`:''}
 ${p.a===meId||p.w===meId?`<button class="gh sm" data-del="${p.id}" style="margin-inline-start:auto">Удалить</button>`:''}</div>
 ${cm.length?`<div class="cms">${cm.map(([who,t])=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${av(who,32)}<div>${linkP(who)}<div>${esc(t)}</div></div></div>`).join('')}</div>`:''}
 <form class="row cmf" data-cf="${p.id}" style="flex-wrap:nowrap;margin-top:10px">${av(meId,32)}<input id="cm-${p.id}" placeholder="Написать комментарий" aria-label="Комментарий"><button class="gh sm" type="submit">Отправить</button></form></div>`;
}
const composer=(o={})=>`<div class="card"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${av(meId)}<textarea id="np-t" rows="2" placeholder="${o.w&&o.w!==meId?'Напишите что-нибудь на стене':'Что у вас нового?'}" style="flex:1"></textarea></div>
 <div class="row" style="margin-top:10px;justify-content:flex-end">${o.c?`<input type="hidden" id="np-c" value="${o.c}">`:o.w?`<input type="hidden" id="np-c" value=""><input type="hidden" id="np-w" value="${o.w}">`:`<select id="np-c" style="width:auto" aria-label="Куда"><option value="">На мою стену</option>${COMMS.filter(c=>S.soc.joined.includes(c.id)).map(c=>`<option value="${c.id}">${esc(c.n)}</option>`).join('')}</select>`}
 <label class="gh sm upl" for="np-img">Фото</label><input type="file" id="np-img" accept="image/*" hidden><span class="mu" id="np-imgn"></span><button class="btn" id="np-add">Опубликовать</button></div></div>`;
const photosOf=id=>id===meId?S.soc.photos.map((p,i)=>({src:p.src,cap:p.cap,i})):(PH[id]||[]).map(([cap,g],i)=>({g:GR[g],cap,i}));
const phTile=(p,id)=>p.src?`<button class="ph" data-ph="${id}:${p.i}" style="background-image:url(${p.src})" aria-label="${esc(p.cap||'Фото')}"></button>`:`<button class="ph" data-ph="${id}:${p.i}" style="background:${p.g}" aria-label="${esc(p.cap)}"><span>${esc(p.cap)}</span></button>`;
const pplRow=(ids,btn)=>ids.map(id=>{const p=person(id);return`<div class="rec row" style="flex-wrap:nowrap">${av(id,48)}<div style="flex:1">${linkP(id)}<div class="mu">${esc(p.role)}${p.rid?', '+esc(RID[p.rid].short):''}${id!==meId&&ONLINE.has(id)?' · онлайн':''}</div></div>${btn(id)}</div>`}).join('');
const frBtn=id=>id===meId?'':id.startsWith('u:')?`<button class="gh sm" data-prof="${id}">Открыть страницу</button>`:isFr(id)?`<button class="gh sm" data-dm="${id}">Написать</button>`:S.soc.req.includes(id)?`<button class="btn sm" data-acc="${id}">Принять заявку</button>`:S.soc.out.includes(id)?'<span class="pill">Заявка отправлена</span>':`<button class="btn sm" data-add="${id}">Добавить в друзья</button>`;

Object.assign(VIEW,{
feed(){
 const ps=allPosts().filter(p=>ftab==='all'?true:ftab==='fr'?(isFr(p.a)||p.a===meId):(p.c&&S.soc.joined.includes(p.c)));
 return`${SH.on?'<div class="note ok">Общая лента включена: ваши записи, комментарии и отметки видят все участники платформы.</div>':SH.fail?'<div class="note">Общая лента недоступна в этом окне просмотра: записи видны только вам. Откройте платформу на claude.ai, войдя в аккаунт.</div>':''}<div class="two"><div>${composer()}
 <div class="row" style="margin-bottom:12px">${[['all','Новости'],['fr','Друзья'],['cm','Сообщества']].map(([k,l])=>`<button class="${ftab===k?'btn':'gh'} sm" data-ft="${k}">${l}</button>`).join('')}</div>
 ${ps.map(p=>postHtml(p)).join('')||'<p>Пока пусто. Добавьте коллег в друзья или вступите в сообщества.</p>'}</div>
 <div>${S.soc.req.length?`<div class="card"><h3>Заявки в друзья · ${S.soc.req.length}</h3>${pplRow(S.soc.req,id=>`<button class="btn sm" data-acc="${id}">Принять</button>`)}</div>`:''}
 <div class="card"><h3>Возможные друзья</h3>${pplRow(PEOPLE.filter(p=>!isFr(p.id)&&!S.soc.req.includes(p.id)).slice(0,4).map(p=>p.id),frBtn)}<a href="#people">Все люди</a></div>
 <div class="card"><h3>Мои сообщества</h3>${COMMS.filter(c=>S.soc.joined.includes(c.id)).map(c=>`<div class="rec"><button class="lnk" data-comm="${c.id}">${esc(c.n)}</button><div class="mu">${plural(memb(c),'участник','участника','участников')}</div></div>`).join('')||'<p class="mu">Нет сообществ.</p>'}<a href="#comm">Все сообщества</a></div></div></div>
 <p class="mu">Коллеги, записи и сообщества в прототипе являются примерами.</p>`;
},
prof(){
 const id=prof||meId,p=person(id),mine=id===meId,real=!!p.real,ps=allPosts().filter(x=>(x.a===id&&!x.c&&(!x.w||x.w===id))||x.w===id),fr=frOf(id),ph=photosOf(id);
 const cs=mine?COMMS.filter(c=>S.soc.joined.includes(c.id)):COMMS.filter(c=>c.sp.includes(p.sp)||allPosts().some(x=>x.a===id&&x.c===c.id));
 const org=mine?(p.org?OID[p.org].name:''):p.real?'':RID[p.rid].orgs[p.id.charCodeAt(1)%4].name;const inf=S.soc.info;
 return`<div class="cover card pcov"></div><div class="pgrid"><div>
 <div class="card" style="text-align:center">${av(id,140)}<div class="mu" style="margin-top:10px">${mine?'':real?'участник платформы':ONLINE.has(id)?'онлайн':'был(а) недавно'}</div>
 ${mine?`<label class="gh sm upl" for="ava-f" style="margin-top:12px">Изменить фото</label><input type="file" id="ava-f" accept="image/*" hidden>`:real?'':`<div style="display:grid;gap:8px;margin-top:12px"><button class="btn" data-dm="${id}">Написать сообщение</button>${isFr(id)?`<button class="gh" data-unf="${id}">Убрать из друзей</button>`:S.soc.req.includes(id)?`<button class="gh" data-acc="${id}">Принять заявку</button>`:S.soc.out.includes(id)?'<span class="pill">Заявка отправлена</span>':`<button class="gh" data-add="${id}">Добавить в друзья</button>`}</div>`}</div>
 <div class="card"><h3>Друзья · ${fr.length}</h3><div class="fgrid">${fr.slice(0,6).map(f=>`<button class="lnk fcell" data-prof="${f}">${av(f,52)}<span>${esc(person(f).n.split(' ')[1]||person(f).n)}</span></button>`).join('')||'<p class="mu">Пока нет друзей.</p>'}</div></div>
 <div class="card"><h3>Сообщества</h3>${cs.map(c=>`<div class="rec"><button class="lnk" data-comm="${c.id}">${esc(c.n)}</button></div>`).join('')||'<p class="mu">Нет сообществ.</p>'}</div></div>
 <div><div class="card"><h1 style="margin-bottom:6px">${esc(p.n)}</h1><p>${esc(p.bio)}</p>
 <dl><dt>Специальность</dt><dd>${esc(p.role)}</dd>${p.rid?`<dt>Регион</dt><dd>${esc(RID[p.rid].name)}</dd>`:''}${org?`<dt>Место работы</dt><dd>${esc(org)}</dd>`:''}${mine&&inf.edu?`<dt>Образование</dt><dd>${esc(inf.edu)}</dd>`:mine&&S.me?`<dt>Образование</dt><dd>${esc(S.me.edu)}</dd>`:''}</dl>
 ${mine?`<details style="margin-top:10px"><summary>Редактировать информацию</summary><label for="bio">О себе</label><textarea id="bio" rows="2">${esc(S.soc.bio)}</textarea><label for="inf-edu">Образование</label><input id="inf-edu" value="${esc(inf.edu||(S.me?S.me.edu:''))}"><button class="btn sm" id="bio-save" style="margin-top:10px">Сохранить</button></details>`:''}
 <div class="row stats"><span><b>${fr.length}</b> друзей</span><span><b>${ps.length}</b> записей</span><span><b>${ph.length}</b> фото</span></div></div>
 <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Фотографии · ${ph.length}</h3>${mine?'<a href="#photo">Все фото</a>':''}</div><div class="phgrid" style="margin-top:12px">${ph.slice(0,4).map(x=>phTile(x,id)).join('')||'<p class="mu">Фотографий пока нет.</p>'}</div></div>
 <h3 style="margin:18px 4px 10px">${mine?'Моя стена':'Стена'}</h3>${mine||isFr(id)||real?composer({w:id}):''}${ps.map(x=>postHtml(x)).join('')||'<div class="card"><p class="mu">На стене пока нет записей.</p></div>'}</div></div>`;
},
people(){
 const q=pq.toLowerCase(),f=p=>!q||(p.n+p.role+(RID[p.rid]?.name||'')).toLowerCase().includes(q);
 const ids=ptab==='friends'?S.soc.friends.filter(id=>f(PID[id])):ptab==='online'?S.soc.friends.filter(id=>ONLINE.has(id)&&f(PID[id])):ptab==='req'?S.soc.req:ptab==='mem'?Object.keys(SH.mem).filter(k=>k!==SH.uid).map(shId).filter(id=>{const p=person(id);return!q||(p.n+p.role).toLowerCase().includes(q)}):PEOPLE.filter(f).map(p=>p.id);
 return`<div class="card"><div class="row" style="margin-bottom:12px">${[['friends','Все друзья · '+S.soc.friends.length],['online','Онлайн'],['req','Заявки'+(S.soc.req.length?' · '+S.soc.req.length:'')],['mem','Участники платформы'+(SH.on?' · '+Math.max(0,Object.keys(SH.mem).length-1):'')],['all','Поиск людей']].map(([k,l])=>`<button class="${ptab===k?'btn':'gh'} sm" data-pt="${k}">${l}</button>`).join('')}</div>
 ${ptab!=='req'?`<input id="pq" value="${esc(pq)}" placeholder="Поиск по имени, специальности или региону" aria-label="Поиск людей" style="margin-bottom:8px">`:''}
 ${pplRow(ids,id=>ptab==='req'?`<div class="row"><button class="btn sm" data-acc="${id}">Принять</button><button class="gh sm" data-dec="${id}">Отклонить</button></div>`:frBtn(id))||'<p class="mu">Никого нет.</p>'}</div>`;
},
dm(){
 const ids=[...new Set([...Object.keys(S.soc.dm).filter(k=>S.soc.dm[k].length),...(dmWith?[dmWith]:[])])].sort((a,b)=>((S.soc.dm[b]||[]).at(-1)?.[2]||Date.now())-((S.soc.dm[a]||[]).at(-1)?.[2]||Date.now()));
 const list=ids.map(id=>{const m=(S.soc.dm[id]||[]).at(-1),un=m&&m[0]!==meId&&m[2]>(S.soc.seen[id]||0);return`<button class="dlg ${id===dmWith?'cur':''}" data-dm="${id}">${av(id,44)}<span style="flex:1;min-width:0"><b>${esc(person(id).n)}</b><span class="mu one">${m?(m[0]===meId?'Вы: ':'')+esc(m[1]):'Новый диалог'}</span></span>${un?'<span class="badge">1</span>':''}</button>`}).join('');
 let conv='<div class="empty mu">Выберите диалог или напишите коллеге из его профиля.</div>';
 if(dmWith){S.soc.seen[dmWith]=Date.now();save();const ms=S.soc.dm[dmWith]||[];
  conv=`<div class="chd"><button class="gh sm back" data-dm="">Назад</button>${av(dmWith,36)}<div>${linkP(dmWith)}<div class="mu">${ONLINE.has(dmWith)?'онлайн':'был(а) недавно'}</div></div></div><div class="msgs" id="msgs">${ms.map(m=>`<div class="msg ${m[0]===meId?'me':''}">${esc(m[1])}<small>${new Date(m[2]).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||'<p class="mu">Сообщений пока нет.</p>'}${typing===dmWith?'<div class="mu">печатает…</div>':''}</div>
  <form id="dm-f" class="row" style="flex-wrap:nowrap"><input id="dm-t" placeholder="Напишите сообщение" aria-label="Сообщение"><button class="btn" type="submit">Отправить</button></form>`}
 return`<div class="card dmw ${dmWith?'open':''}"><div class="dlist"><h3>Сообщения</h3>${list||'<p class="mu">Диалогов нет.</p>'}</div><div class="conv">${conv}</div></div>`;
},
notif(){
 const ns=S.soc.notif,seen=S.soc.nseen;S.soc.nseen=Date.now();save();setTimeout(()=>nav('notif'));
 return`<div class="card" style="max-width:760px"><h2 style="margin-top:0">Уведомления</h2>${ns.map(n=>`<div class="rec row" style="flex-wrap:nowrap">${n.t>seen?'<span class="dot"></span>':''}<span style="flex:1">${esc(n.x)}<br><span class="mu">${ago(n.t)}</span></span><button class="gh sm" data-go="${n.k}:${n.v}">Открыть</button></div>`).join('')||'<p class="mu">Уведомлений нет.</p>'}</div>`;
},
photo(){
 const ph=photosOf(meId);
 return`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Мои фотографии · ${ph.length}</h2><label class="btn upl" for="ph-f">Загрузить фото</label><input type="file" id="ph-f" accept="image/*" multiple hidden></div>
 <div class="phgrid big" style="margin-top:16px">${ph.map(x=>phTile(x,meId)).join('')||'<p class="mu">Загрузите первые фотографии: с работы, конференций, обучения.</p>'}</div><p class="mu" style="margin-top:12px">Фото хранятся в этом браузере, не больше 12.</p></div>
 <h3>Фото коллег</h3><div class="phgrid big">${S.soc.friends.flatMap(id=>photosOf(id).map(x=>phTile(x,id))).join('')}</div>`;
},
comm(){
 if(comm){const c=CID[comm],ps=allPosts().filter(p=>p.c===c.id),j=S.soc.joined.includes(c.id),mem=PEOPLE.filter(p=>c.sp.includes(p.sp)||ps.some(x=>x.a===p.id)).map(p=>p.id);
  return`<button class="gh sm" data-comm="">Все сообщества</button><div class="card cover" style="margin-top:14px;padding:28px"><h1 style="margin:0 0 6px">${esc(c.n)}</h1><p style="color:#b9c2ca">${esc(c.d)}</p><div class="row"><span>${plural(memb(c),'участник','участника','участников')}</span><button class="${j?'gh':'btn'} sm" data-join="${c.id}">${j?'Вы участник · выйти':'Вступить'}</button></div></div>
  <div class="two"><div>${j?composer({c:c.id}):'<p class="note">Вступите в сообщество, чтобы публиковать.</p>'}${ps.map(p=>postHtml(p)).join('')||'<div class="card"><p>Публикаций пока нет. Станьте первым.</p></div>'}</div>
  <div class="card"><h3>Участники</h3>${pplRow(mem,frBtn)||'<p class="mu">Список скрыт.</p>'}</div></div>`}
 const q=cq.toLowerCase(),list=COMMS.filter(c=>!q||(c.n+c.d).toLowerCase().includes(q));
 return`<div class="card"><h2 style="margin-top:0">Сообщества</h2><input id="cq" value="${esc(cq)}" placeholder="Поиск сообществ" aria-label="Поиск сообществ">
 ${list.map(c=>{const j=S.soc.joined.includes(c.id);return`<div class="rec row" style="flex-wrap:nowrap"><span class="av" style="width:56px;height:56px;border-radius:14px;background:${GR[c.n.length%GR.length]}">${esc(c.n[0])}</span><div style="flex:1"><button class="lnk" data-comm="${c.id}">${esc(c.n)}</button><div class="mu">${esc(c.d)}</div><div class="mu">${plural(memb(c),'участник','участника','участников')}</div></div><button class="${j?'gh':'btn'} sm" data-join="${c.id}">${j?'Вы участник':'Вступить'}</button></div>`}).join('')}</div>
 <details class="card"><summary>Создать сообщество</summary><label for="nc-n">Название</label><input id="nc-n"><label for="nc-dd">Описание</label><input id="nc-dd"><button class="btn" id="nc-make" style="margin-top:12px">Создать</button></details>`;
}
});
let typing=null;
const REPL=['Спасибо, посмотрю!','Отличная идея, давайте обсудим подробнее.','Да, конечно. Напишу вечером после смены.','Согласен. Можем созвониться завтра?','Принято, передам коллегам в отделении.'];
const goProf=id=>{prof=id&&id!==meId?id:null;if(location.hash!=='#prof')location.hash='prof';else render()};
const goComm=id=>{comm=id||null;if(location.hash!=='#comm')location.hash='comm';else render()};
const goDm=id=>{dmWith=id||null;if(location.hash!=='#dm')location.hash='dm';else render(true)};
function shrink(file,max=900){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.72))};im.onerror=no;im.src=r.result};r.onerror=no;r.readAsDataURL(file)})}
const trySave=()=>{DS.sync(S);try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){toast('Не хватает места в браузере для фото');return false}};
let npImg=null;
function lightbox(src,bg,cap){const d=document.createElement('div');d.className='lbx';d.innerHTML=`<div class="lbi" style="${src?`background-image:url(${src})`:`background:${bg}`}"></div><p>${esc(cap||'')}</p><button class="gh">Закрыть</button>`;d.addEventListener('click',()=>d.remove());document.body.appendChild(d);d.querySelector('button').focus()}
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.lbx')?.remove()});

document.addEventListener('change',async e=>{const t=e.target;
 if(t.id==='ava-f'&&t.files[0]){S.soc.ava=await shrink(t.files[0],400);if(trySave()){toast('Фото профиля обновлено');render(true)}}
 if(t.id==='ph-f'){for(const f of [...t.files].slice(0,12-S.soc.photos.length)){S.soc.photos.unshift({src:await shrink(f),cap:f.name.replace(/\.[^.]+$/,'')})}if(!trySave())S.soc.photos.shift();render(true)}
 if(t.id==='np-img'&&t.files[0]){npImg=await shrink(t.files[0]);$('np-imgn').textContent=t.files[0].name}
});
document.addEventListener('submit',e=>{const f=e.target;
 if(f.dataset.cf){e.preventDefault();const i=$('cm-'+f.dataset.cf),t=i.value.trim();if(!t)return;if(SH.on){i.value='';SH.db.collection('comments').doc(SH.uid.slice(0,12)+'_'+Date.now()).set({p:f.dataset.cf,uid:SH.uid,x:t.slice(0,2000),t:Date.now()}).catch(()=>toast('Не удалось отправить комментарий'));if(!f.dataset.cf.startsWith('s'))return}else{(S.soc.com[f.dataset.cf]??=[]).push([meId,t]);save();render(true)}
  const p=postById(f.dataset.cf);if(p&&p.a!==meId)setTimeout(()=>{(S.soc.com[p.id]??=[]).push([p.a,'Спасибо за комментарий!']);notify(person(p.a).n+' ответил(а) на ваш комментарий','post',p.id);if(curView()==='feed'||curView()==='prof'||curView()==='comm')render(true)},4000)}
 if(f.id==='dm-f'){e.preventDefault();const t=$('dm-t').value.trim();if(!t||!dmWith)return;const w=dmWith;(S.soc.dm[w]??=[]).push([meId,t,Date.now()]);save();render(true);$('dm-t').focus();
  setTimeout(()=>{typing=w;if(dmWith===w&&curView()==='dm')render(true)},1200);
  setTimeout(()=>{typing=null;S.soc.dm[w].push([w,REPL[Math.floor(Math.random()*REPL.length)],Date.now()]);save();if(dmWith===w&&curView()==='dm'){render(true);$('dm-t')?.focus()}else notify('Новое сообщение от '+person(w).n,'dm',w)},3200)}
});
document.addEventListener('input',e=>{if(e.target.id==='cq'){cq=e.target.value;render(true)}if(e.target.id==='pq'){pq=e.target.value;render(true)}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,img[data-lb]');if(!b)return;const d=b.dataset;
 if(d.prof!==undefined){goProf(d.prof);return}
 if(d.comm!==undefined){goComm(d.comm);return}
 if(d.dm!==undefined){goDm(d.dm);return}
 if(d.ft){ftab=d.ft;render(true)}
 if(d.pt){ptab=d.pt;render(true)}
 if(d.fcm){$('cm-'+d.fcm)?.focus()}
 if(d.like){if(SH.on){const ref=SH.db.doc('likes/'+(d.like.replace(/[^\w-]/g,'_'))+'__'+SH.uid);const on=shLikes(d.like).some(l=>l.uid===SH.uid);(on?ref.delete():ref.set({p:d.like,uid:SH.uid,t:Date.now()})).catch(()=>toast('Не удалось сохранить отметку'));return}const on=S.soc.likes.includes(d.like);S.soc.likes=on?S.soc.likes.filter(x=>x!==d.like):[...S.soc.likes,d.like];save();render(true)}
 if(d.share){if(SH.on){SH.db.collection('posts').doc(SH.uid.slice(0,12)+'_'+Date.now()).set({uid:SH.uid,x:'',rp:d.share,t:Date.now()}).then(()=>toast('Запись появилась на вашей стене'),()=>toast('Не удалось поделиться'));return}S.soc.posts.unshift({id:'u'+Date.now(),a:meId,c:null,d:Date.now(),t:'',rp:d.share,l:0});save();toast('Запись появилась на вашей стене');render(true)}
 if(d.del){if(d.del.startsWith('db:')){SH.db.doc('posts/'+d.del.slice(3)).delete().then(()=>toast('Запись удалена'),()=>toast('Не удалось удалить'));return}S.soc.posts=S.soc.posts.filter(x=>x.id!==d.del);save();toast('Запись удалена');render(true)}
 if(d.add){S.soc.out.push(d.add);save();toast('Заявка отправлена');render(true);const id=d.add;setTimeout(()=>{S.soc.out=S.soc.out.filter(x=>x!==id);if(!isFr(id))S.soc.friends.push(id);notify(person(id).n+' принял(а) вашу заявку в друзья','prof',id);render(true)},5000)}
 if(d.acc){S.soc.req=S.soc.req.filter(x=>x!==d.acc);if(!isFr(d.acc))S.soc.friends.push(d.acc);save();toast(person(d.acc).n+' теперь у вас в друзьях');render(true)}
 if(d.dec){S.soc.req=S.soc.req.filter(x=>x!==d.dec);save();render(true)}
 if(d.unf){S.soc.friends=S.soc.friends.filter(x=>x!==d.unf);save();toast('Удалено из друзей');render(true)}
 if(d.join){const j=S.soc.joined.includes(d.join);S.soc.joined=j?S.soc.joined.filter(x=>x!==d.join):[...S.soc.joined,d.join];save();toast(j?'Вы вышли из сообщества':'Вы вступили в сообщество');render(true)}
 if(d.go){const[k,v]=d.go.split(':');if(k==='prof')goProf(v);else if(k==='comm')goComm(v);else if(k==='dm')goDm(v);else if(k==='post'){location.hash='feed'}else location.hash=k}
 if(d.ph){const[id,i]=d.ph.split(':'),x=photosOf(id).find(p=>p.i==i);if(x)lightbox(x.src,x.g,x.cap)}
 if(d.lb){lightbox(b.getAttribute('src'),'','')}
 if(b.id==='np-add'){const t=$('np-t').value.trim();if(!t&&!npImg){toast('Напишите текст или добавьте фото');return}const w=$('np-w')?.value||null;if(SH.on){const btn=b;btn.disabled=true;(async()=>{let img=null;if(npImg){if(!SH.assets){toast('Фото в общей ленте может добавлять только редактор платформы');btn.disabled=false;return}try{img=(await SH.assets.upload(await dataUrlBlob(npImg))).id}catch(er){toast('Не удалось загрузить фото');btn.disabled=false;return}}
  const ww=w&&w!==meId?(w.startsWith('u:')?w.slice(2):w):null;await SH.db.collection('posts').doc(SH.uid.slice(0,12)+'_'+Date.now()).set({uid:SH.uid,x:t.slice(0,5000),c:$('np-c')?.value||null,w:ww,img,t:Date.now()});npImg=null;$('np-t').value='';toast('Опубликовано в общей ленте');render(true)})().catch(()=>{toast('Не удалось опубликовать');btn.disabled=false});return}
  S.soc.posts.unshift({id:'u'+Date.now(),a:meId,c:$('np-c')?.value||null,w:w&&w!==meId?w:null,d:Date.now(),t,img:npImg,l:0,cm:[]});npImg=null;if(!trySave()){S.soc.posts[0].img=null;save()}toast('Опубликовано');render(true);
  const fr=S.soc.friends[Math.floor(Math.random()*S.soc.friends.length)];if(fr)setTimeout(()=>notify(person(fr).n+' оценил(а) вашу запись','prof','me'),6000)}
 if(b.id==='bio-save'){S.soc.bio=$('bio').value.trim();S.soc.info.edu=$('inf-edu').value.trim();save();shMe();toast('Информация обновлена');render(true)}
 if(b.id==='nc-make'){const n=$('nc-n').value.trim();if(!n){toast('Укажите название');return}const c={id:'c'+Date.now(),n,d:$('nc-dd').value.trim()||'Новое сообщество',mem:0,sp:[]};COMMS.unshift(c);CID[c.id]=c;S.soc.mine=[...(S.soc.mine||[]),c];S.soc.joined.push(c.id);save();toast('Сообщество создано');goComm(c.id)}
});
(S.soc.mine||[]).forEach(c=>{COMMS.unshift(c);CID[c.id]=c});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!=='prof')prof=null;if(h!=='comm')comm=null;if(h!=='dm')dmWith=null});
const VA_SOC={dm(){const m=$('msgs');if(m)m.scrollTop=m.scrollHeight}};
