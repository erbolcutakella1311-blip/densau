
/* ===== новые разделы: лицензирование, карьера, статьи, ИИ-ассистент ===== */
S.apps??=null;S.arts??=[];S.saved??=[];S.chat??=[];S.done??=[];
const LT=['Сертификат специалиста','Присвоение квалификационной категории','Подтверждение категории','Лицензия на медицинскую деятельность','Приложение к лицензии (подвид)'];
const LS=['Подано','Проверка документов','Оценка знаний и навыков','Решение принято'];
if(!S.apps){seed=777;S.apps=[];for(let i=0;i<28;i++){const t=Math.floor(rnd()*LT.length),r=pick(R),o=pick(r.orgs),w=pick(W.filter(x=>x.rid===r.id).concat(W[0]));const st=Math.floor(rnd()*4);
 S.apps.push({id:5000+i,t,who:t>=3?o.name:w.fio,rid:r.id,oid:o.id,sp:w.sp,d:Date.now()-Math.round(rr(1,60))*864e5,st,res:st===3?(rnd()<.85?'Выдано':'Отказ: неполный пакет документов'):''})}}
const orgLic=o=>{let h=0;for(const c of o.id)h=h*31+c.charCodeAt(0)|0;h=Math.abs(h);return{n:'KZ'+String(h).padStart(10,'7').slice(0,10)+'VEG',d:new Date(2009+h%13,h%12,1+h%27),sub:o.id.endsWith('3')?['Скорая медицинская помощь','Медицинская эвакуация']:o.id.endsWith('1')||o.rural&&false?['ПМСП','Диагностика','Профилактика']:['Стационарная помощь','Специализированная помощь','Анестезиология и реанимация','Лабораторная диагностика']}};
const stepper=a=>`<div class="row" style="gap:4px;margin:8px 0">${LS.map((s,i)=>`<span class="pill ${i<a.st||a.st===3?'o':i===a.st?'r':''}">${i+1}. ${s}</span>`).join('')}</div>`;

const ARTS0=[
 {id:'a1',c:'Кадровая политика',t:'Как работает прогноз кадровой потребности',m:4,b:['Прогноз на платформе строится по двум линиям: потребность в специалистах и ожидаемое число работающих. Потребность растёт вместе с населением и нагрузкой, а число специалистов уменьшается из-за выхода на пенсию и текучести и пополняется выпускниками.','Разница между линиями и есть будущий дефицит. Сценарии позволяют проверить, что даст увеличение госзаказа, снижение текучести или рост трудоустройства выпускников, ещё до того как решение принято.','Все параметры модели открыты в разделе «Прогноз потребности», поэтому расчёт можно воспроизвести и проверить.']},
 {id:'a2',c:'Кадровая политика',t:'Скрытый дефицит: что показывает коэффициент совместительства',m:3,b:['Официально вакантных ставок может быть немного, но если одну ставку закрывает человек, который уже работает на другой, фактический дефицит людей больше.','Коэффициент совместительства показывает, сколько занятых ставок приходится на одного физического работника. Значение выше 1,15 на платформе отмечается как признак скрытого дефицита.','Такие регионы и организации нужно проверять первыми: нагрузка на персонал там выше, а риск выгорания и увольнений растёт.']},
 {id:'a3',c:'Карьера',t:'Пять шагов к присвоению квалификационной категории',m:5,b:['Проверьте стаж по специальности и баллы непрерывного профессионального развития в разделе «Моя карьера».','Соберите документы: сертификат специалиста, сведения о повышении квалификации, отчёт о работе.','Подайте заявление в разделе «Лицензирование» и следите за этапами: проверка документов, оценка знаний и навыков, решение.','Сроки и точный перечень документов определяются действующими правилами; в прототипе этапы показаны условно.']},
 {id:'a4',c:'Удержание',t:'Молодые специалисты в селе: что помогает остаться',m:6,b:['Подъёмные помогают приехать, но решение остаться через три года зависит от жилья, наставника и понятной карьерной перспективы.','На платформе видно, в каких регионах доля оставшихся участников программы привлечения ниже 60%. Именно там стоит в первую очередь добавить жилищный компонент и наставничество.']},
 {id:'a5',c:'Клиническая практика',t:'Наставничество в первые два года работы',m:4,b:['Первые два года самые уязвимые: молодой врач сталкивается с нагрузкой и ответственностью без привычной поддержки.','Закреплённый наставник, разбор сложных случаев раз в неделю и понятный план развития снижают текучесть среди молодых специалистов.']},
 {id:'a6',c:'Клиническая практика',t:'Профессиональное выгорание: признаки и профилактика',m:5,b:['Хроническая усталость, отстранённость от пациентов и ощущение бессмысленности работы являются ранними признаками выгорания.','Руководителю важно следить за нагрузкой и совместительством, а сотруднику не откладывать отпуск и обращаться за поддержкой.']},
 {id:'a7',c:'Новости платформы',t:'Новые разделы: лицензирование, карьера, статьи и ИИ-ассистент',m:2,b:['Медицинские работники теперь могут подавать заявления на сертификаты и категории и отслеживать их этапы, видеть свой карьерный путь и подходящие вакансии.','ИИ-ассистент отвечает на вопросы по данным платформы. Он только подсказывает: решения принимают уполномоченные специалисты.']},
 {id:'a8',c:'Кадровая политика',t:'Единый кадровый реестр: как исключаются дубли',m:3,b:['Один специалист может работать в нескольких организациях, и каждая подаёт о нём сведения. Реестр сверяет записи по ИИН и помечает возможные дубли.','Объединяет записи уполномоченный сотрудник, и каждое объединение фиксируется в журнале аудита.']}
];
const ARTDATE={a1:'15 декабря 2026',a2:'10 декабря 2026',a3:'5 декабря 2026',a4:'28 ноября 2026',a5:'20 ноября 2026',a6:'12 ноября 2026',a7:'21 декабря 2026',a8:'2 декабря 2026'};
let aq='',ac='Все',openArt=null;
const COURSES=[['Неотложные состояния в практике врача',36,'онлайн'],['Доказательная медицина и клинические протоколы',24,'онлайн'],['Коммуникация с пациентом',18,'очно'],['Управление отделением: основы',48,'смешанный']];
const CATS=['без категории','вторая','первая','высшая'];
const CATREQ={'вторая':3,'первая':5,'высшая':7};

Object.assign(VIEW,{
lic(){
 const u=U();
 if(u.lv==='ind'){const m=S.me,my=S.apps.filter(a=>a.mine);
  return head('Лицензирование','Сертификаты специалиста и квалификационные категории')+
  `<div class="two"><div class="card"><h3>Подать заявление</h3>
  <label for="la-t">Вид заявления</label><select id="la-t">${LT.slice(0,3).map((t,i)=>`<option value="${i}">${t}</option>`).join('')}</select>
  <label for="la-sp">Специальность</label><select id="la-sp">${SP.map((s,i)=>`<option value="${i}" ${i===+m.sp?'selected':''}>${esc(s[0])}</option>`).join('')}</select>
  <label for="la-f">Документы</label><input id="la-f" type="file" multiple>
  <button class="btn" id="la-add" style="margin-top:14px">Подать заявление</button><p class="mu" style="margin-top:8px">Файлы в прототипе не отправляются, сохраняются только их названия.</p></div>
  <div class="card"><h3>Мои документы</h3>${m.certs.map(c=>{const d=(new Date(c.d)-NOW)/864e5;return`<div class="rec"><b>${esc(c.t)}</b><br>${d<0?'<span class="pill r">Истёк</span>':d<90?'<span class="pill r">Истекает через '+Math.ceil(d)+' дн.</span>':'<span class="pill o">Действует</span>'} <span class="mu">до ${new Date(c.d).toLocaleDateString('ru-RU')}</span></div>`}).join('')}<p>Квалификационная категория: <b>${esc(m.cat)}</b></p></div></div>
  <h2>Мои заявления</h2>${my.length?my.map(a=>`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${LT[a.t]}: ${esc(SP[a.sp][0].toLowerCase())}</h3><span class="mu">№ ${a.id} от ${new Date(a.d).toLocaleDateString('ru-RU')}</span></div>${stepper(a)}${a.res?`<p><b>${esc(a.res)}</b></p>`:`<button class="gh sm" data-adv="${a.id}">Обновить статус (демо)</button>`}${a.files?`<p class="mu">Документы: ${esc(a.files)}</p>`:''}</div>`).join(''):'<p class="mu">Заявлений пока нет.</p>'}`;}
 const F=scopeF(),list=S.apps.filter(a=>(F.reg==='all'||a.rid===F.reg)&&(F.org==='all'||a.oid===F.org));
 const orgs=u.lv==='org'?[OID[u.org]]:orgsOf(F).slice(0,u.lv==='reg'?8:0);const canAct=u.lv!=='org';
 const pend=list.filter(a=>a.st<3),late=pend.filter(a=>(Date.now()-a.d)/864e5>30);
 return head('Лицензирование',scopeName(F))+(u.lv==='rep'?fbar({noYear:true,noSp:true}):'')+
 `<div class="tiles">${tile('Заявлений в работе',pend.length)}${tile('Дольше 30 дней',late.length,'',late.length>0)}${tile('Выдано',list.filter(a=>a.res==='Выдано').length)}${tile('Отказов',list.filter(a=>a.res.startsWith('Отказ')).length)}${tile('Сертификаты истекают в 90 дней',W.filter(w=>(F.reg==='all'||w.rid===F.reg)&&(F.org==='all'||w.oid===F.org)&&(w.cert-NOW)/864e5<90).length,'по выборке реестра',true)}</div>
 ${orgs.length?`<div class="card"><h3>Лицензии медицинских организаций</h3><div class="scroll"><table class="stack"><thead><tr><th>Организация</th><th>Номер лицензии</th><th>Выдана</th><th>Подвиды деятельности</th><th>Статус</th></tr></thead><tbody>${orgs.map(o=>{const l=orgLic(o);return`<tr><td>${esc(o.name)}</td><td>${l.n}</td><td>${l.d.toLocaleDateString('ru-RU')}</td><td>${l.sub.join(', ')}</td><td><span class="pill o">Действует</span></td></tr>`}).join('')}</tbody></table></div></div>`:''}
 <div class="card"><h3>Заявления</h3><div class="scroll"><table class="stack"><thead><tr><th>№</th><th>Вид</th><th>Заявитель</th><th>Регион</th><th class="n">В работе, дн.</th><th>Этап</th><th></th></tr></thead><tbody>
 ${list.sort((a,b)=>a.st-b.st||a.d-b.d).map(a=>{const dd=Math.round((Date.now()-a.d)/864e5);return`<tr><td>${a.id}</td><td>${LT[a.t]}</td><td>${u.lv==='rep'&&a.t<3?'Специалист, '+esc(SP[a.sp][0].toLowerCase()):esc(a.who)}</td><td>${esc(RID[a.rid].short)}</td><td class="n ${a.st<3&&dd>30?'bd':''}">${a.st<3?dd:'—'}</td><td>${a.st<3?LS[a.st]:esc(a.res)}</td><td>${a.st<3&&canAct?`<div class="row"><button class="btn sm" data-adv="${a.id}">${a.st===2?'Выдать':'Следующий этап'}</button><button class="gh sm" data-rej="${a.id}">Отказать</button></div>`:''}</td></tr>`}).join('')||'<tr><td colspan="7">Заявлений нет.</td></tr>'}</tbody></table></div></div>`;
},
career(){
 const TR=['Абитуриент','Студент медицинского вуза','Интернатура','Резидентура','Врач без категории','Вторая категория','Первая категория','Высшая категория','Заведующий отделением','Руководитель медорганизации'];
 if(!S.me){const st=S.stu||{stage:0,sp:0};const cur=st.stage;const nx=[['Поступить в медицинский вуз','Выберите вуз и программу в разделе <a href="#adm">Поступление</a>, рассмотрите целевой грант.'],['Закончить обучение','Средний балл и практика в медорганизациях влияют на распределение и поступление в резидентуру.'],['Пройти интернатуру','После интернатуры можно работать врачом общей практики или идти в резидентуру.'],['Окончить резидентуру и получить сертификат','Сертификат специалиста оформляется в разделе «Лицензирование» после выхода на работу.']][cur];
  return head('Моя карьера','Путь от абитуриента до руководителя')+`<div class="card"><h3>Карьерный путь</h3><div class="bars">${TR.map((t,i)=>`<div class="bar ${i<cur?'cool':i===cur?'hot':''}"><span>${t}</span><span class="t"><i style="width:${i<=cur?100:0}%"></i></span><span class="v">${i<cur?'пройдено':i===cur?'сейчас':''}</span></div>`).join('')}</div><p style="margin-top:14px">Следующий шаг: <b>${nx[0]}</b>. ${nx[1]}</p></div>
  <div class="card"><h3>Вакансии и стажировки для молодых специалистов</h3>${V0.filter(v=>!v.closed&&v.perks).slice(0,4).map(v=>`<div class="rec"><b>${esc(SP[v.sp][0])}</b> · ${esc(OID[v.oid].name)}<br><span class="mu">${N(v.sal)} тыс. ₸ · ${esc(v.perks)}</span></div>`).join('')}</div>`}
 const m=S.me,ci=CATS.indexOf(m.cat),next=CATS[ci+1],need=CATREQ[next],cpd=m.cpd??64;
 const vac=V0.concat(S.vac).filter(v=>!v.closed&&v.sp==+m.sp).sort((a,b)=>b.sal-a.sal).slice(0,5);
 const track=TR;const cur=ci+4;
 return head('Моя карьера',m.fio+' · '+SP[m.sp][0])+
 `<div class="tiles">${tile('Стаж по специальности',m.stage+' лет')}${tile('Категория',m.cat)}${tile('Баллы НПР за 5 лет',cpd+' из 100',cpd<100?'нужно ещё '+(100-cpd):'норма выполнена',cpd<50)}${tile('Подходящих вакансий',vac.length)}</div>
 <div class="card"><h3>Карьерный путь</h3><div class="bars">${track.map((t,i)=>`<div class="bar ${i<cur?'cool':i===cur?'hot':''}"><span>${t}</span><span class="t"><i style="width:${i<=cur?100:0}%"></i></span><span class="v">${i<cur?'пройдено':i===cur?'сейчас':''}</span></div>`).join('')}</div>
 ${next?`<p style="margin-top:14px">Следующий шаг: <b>${next} категория</b>. Нужно: стаж от ${need} лет (у вас ${m.stage}) и 100 баллов НПР (у вас ${cpd}). ${m.stage>=need&&cpd>=100?'Вы можете подать заявление в разделе <a href="#lic">Лицензирование</a>.':'Пройдите курсы ниже, чтобы набрать баллы.'}</p><p class="mu">Требования в прототипе условные.</p>`:'<p style="margin-top:14px">У вас высшая категория. Следующий шаг: руководящая должность.</p>'}</div>
 <div class="two"><div class="card"><h3>Рекомендованные курсы</h3>${COURSES.map((c,i)=>`<div class="rec row" style="justify-content:space-between"><span><b>${c[0]}</b><br><span class="mu">${c[1]} баллов · ${c[2]}</span></span>${S.done.includes(i)?'<span class="pill o">Пройден</span>':`<button class="gh sm" data-crs="${i}">Отметить пройденным</button>`}</div>`).join('')}</div>
 <div class="card"><h3>Вакансии по вашей специальности</h3>${vac.map(v=>`<div class="rec"><b>${esc(OID[v.oid].name)}</b><br><span class="mu">${N(v.sal)} тыс. ₸${v.perks?' · '+esc(v.perks):''}</span><br>${S.apply.includes(v.id)?'<span class="pill o">Отклик отправлен</span>':`<button class="btn sm" data-ap="${v.id}" style="margin-top:6px">Откликнуться</button>`}</div>`).join('')||'<p>Сейчас подходящих вакансий нет.</p>'}</div></div>`;
},
art(){
 const u=U(),all=[...S.arts,...ARTS0],cats=['Все','Сохранённые',...new Set(ARTS0.map(a=>a.c))];
 if(openArt){const a=all.find(x=>x.id===openArt);if(a)return`<button class="gh sm" id="art-back">Ко всем статьям</button><article style="max-width:720px;margin-top:16px"><span class="pill">${esc(a.c)}</span> <span class="mu">${esc(ARTDATE[a.id]||a.date)} · ${a.m} мин чтения</span><h1 style="margin-top:12px">${esc(a.t)}</h1>${a.b.map(p=>`<p>${esc(p)}</p>`).join('')}<button class="${S.saved.includes(a.id)?'btn':'gh'} sm" data-sv="${a.id}">${S.saved.includes(a.id)?'Сохранено':'Сохранить'}</button></article>`}
 const list=all.filter(a=>(ac==='Все'||(ac==='Сохранённые'?S.saved.includes(a.id):a.c===ac))&&(!aq||(a.t+a.b.join(' ')).toLowerCase().includes(aq.toLowerCase())));
 return head('Статьи','Материалы для руководителей и медицинских работников')+
 `<label for="aq">Поиск по статьям</label><input id="aq" value="${esc(aq)}" style="margin-bottom:12px"><div class="row" style="margin-bottom:16px">${cats.map(c=>`<button class="${c===ac?'btn':'gh'} sm" data-ac="${esc(c)}">${esc(c)}</button>`).join('')}</div>
 <div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${list.map(a=>`<div class="tile" style="display:flex;flex-direction:column;gap:6px"><small>${esc(a.c)} · ${esc(ARTDATE[a.id]||a.date)}</small><h3 style="margin:0">${esc(a.t)}</h3><p class="mu" style="margin:0">${esc(a.b[0].slice(0,120))}…</p><div class="row" style="margin-top:auto">${a.mod?'<span class="pill r">На модерации</span>':''}<button class="gh sm" data-art="${a.id}">Читать</button></div></div>`).join('')||'<p>Ничего не найдено.</p>'}</div>
 <details class="card"><summary>Написать статью</summary><label for="na-t">Заголовок</label><input id="na-t"><label for="na-c">Рубрика</label><select id="na-c">${cats.slice(2).map(c=>`<option>${c}</option>`).join('')}</select><label for="na-b">Текст</label><textarea id="na-b" rows="6"></textarea><button class="btn" id="na-add" style="margin-top:12px">Отправить на модерацию</button></details>
 <p class="mu">Статьи в прототипе написаны для примера.</p>`;
},
bot(){
 const u=U(),ex=u.lv==='ind'?['Какие вакансии по моей специальности самые выгодные?','Что нужно для следующей категории?','Где в стране больше всего не хватает моих коллег?']:['В каких регионах самый большой дефицит врачей?','Какой будет дефицит анестезиологов через 10 лет?','Что даст увеличение госзаказа на 30%?','Подготовь краткую справку по моему региону'];
 return head('ИИ-ассистент','Отвечает на вопросы по данным платформы')+`<div class="note">Ассистент только подсказывает и не принимает кадровых решений. Он видит обезличенные сводные данные платформы и не получает персональных данных из реестра.</div>
 <div class="card" style="max-width:900px"><div id="chat" style="display:grid;gap:12px;margin-bottom:14px">${S.chat.length?'':'<p class="mu">Задайте вопрос или выберите пример ниже.</p>'}</div>
 <div class="row" style="margin-bottom:12px">${ex.map(q=>`<button class="gh sm" data-ex="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <div id="bot-off" class="note" hidden>В пилотной версии ИИ-ассистент выключен: персональные данные не передаются внешним сервисам. Подключим после согласования с оператором данных.</div>
 <form id="bot-f" class="row" style="flex-wrap:nowrap"><textarea id="bot-q" rows="2" placeholder="Например: сравни Туркестанскую и Жамбылскую области" style="flex:1"></textarea><button class="btn" id="bot-go" type="submit">Спросить</button></form>
 <div class="row" style="margin-top:8px"><button class="gh sm" id="bot-clear" type="button">Очистить диалог</button></div></div>`;
}
});
const VIEW_AFTER={bot(){drawChat();SAMPLE.then(s=>{if(!s&&$('bot-off')){$('bot-off').hidden=false;$('bot-go').disabled=true}})}};

/* ===== ИИ-ассистент ===== */
const SAMPLE=(async()=>{try{return await window.claude?.use?.('sample')||null}catch(e){return null}})();
let busy=false,ctrl=null;
function drawChat(){const c=$('chat');if(!c)return;if(!S.chat.length)return;c.innerHTML='';for(const m of S.chat){const d=document.createElement('div');d.className=m.role==='user'?'':'tile';d.style.cssText=m.role==='user'?'justify-self:end;background:var(--ink);color:var(--bg);padding:10px 14px;border-radius:12px;max-width:85%;white-space:pre-wrap':'white-space:pre-wrap;max-width:95%';d.textContent=m.content;c.appendChild(d)}}
const findReg=n=>{if(!n)return null;n=String(n).toLowerCase();return R.find(r=>r.id===n||r.name.toLowerCase().includes(n)||n.includes(r.short.toLowerCase().slice(0,5)))||null};
const findSp=n=>{if(n===undefined||n===null||n==='')return null;n=String(n).toLowerCase().slice(0,6);const i=SP.findIndex(s=>s[0].toLowerCase().includes(n));return i<0?null:i};
function botScope(reg){const u=U();if(u.lv==='reg'||u.lv==='org')return{reg:u.reg,org:u.lv==='org'?u.org:'all'};const r=findReg(reg);return{reg:r?r.id:'all',org:'all'}}
const TOOLS=[
 {name:'overview',description:'Сводные кадровые показатели 2026 года: по стране или по региону. region: название региона, пусто = вся страна.',inputSchema:{type:'object',properties:{region:{type:'string'}}},execute:({region})=>{const s=botScope(region),a=agg({...s,sp:'all',year:2026});return{territory:scopeName({...s}),staff_positions:a.pos,filled:a.filled,physical_persons:a.phys,deficit:a.gap,deficit_pct:+(a.def*100).toFixed(1),doctors_per_10k:+a.d10.toFixed(1),nurses_per_10k:+a.n10.toFixed(1),combination_ratio:+a.k.toFixed(2),turnover_pct:+(a.turn*100).toFixed(1),pre_retirement_pct:+(a.pre*100).toFixed(1)}}},
 {name:'regions_ranking',description:'Рейтинг всех регионов по дефициту специалистов в 2026 году, можно по одной специальности.',inputSchema:{type:'object',properties:{specialty:{type:'string'}}},execute:({specialty})=>{const sp=findSp(specialty);return R.map(r=>({region:r.name,deficit_pct:+(agg({reg:r.id,org:'all',sp:sp??'all',year:2026}).def*100).toFixed(1)})).sort((a,b)=>b.deficit_pct-a.deficit_pct)}},
 {name:'specialties',description:'Дефицит по специальностям в 2026 году для страны или региона.',inputSchema:{type:'object',properties:{region:{type:'string'}}},execute:({region})=>{const s=botScope(region);return SP.map((x,i)=>{const a=agg({...s,sp:i,year:2026});return{specialty:x[0],deficit:a.gap,deficit_pct:+(a.def*100).toFixed(1)}})}},
 {name:'forecast',description:'Прогноз потребности и дефицита на 3, 5 или 10 лет. Сценарий: edu = рост госзаказа в %, ret = снижение текучести в %, emp = рост трудоустройства выпускников в п.п.',inputSchema:{type:'object',properties:{region:{type:'string'},specialty:{type:'string'},years:{type:'number'},edu:{type:'number'},ret:{type:'number'},emp:{type:'number'}},required:['years']},execute:({region,specialty,years,edu=0,ret=0,emp=0})=>{const s=botScope(region),sp=findSp(specialty),h=[3,5,10].includes(+years)?+years:5,f=forecast({...s,sp:sp??'all'},h,{edu,ret,emp}),f0=forecast({...s,sp:sp??'all'},h,{edu:0,ret:0,emp:0});return{territory:scopeName(s),specialty:sp===null?'все':SP[sp][0],year:2026+h,need:Math.round(f.need[h]),specialists:Math.round(f.sup[h]),deficit:Math.round(f.gap),deficit_pct:+(f.def*100).toFixed(1),deficit_pct_without_measures:+(f0.def*100).toFixed(1)}}},
 {name:'vacancies',description:'Открытые вакансии, можно отфильтровать по специальности и региону. Возвращает до 8 с наибольшей зарплатой.',inputSchema:{type:'object',properties:{specialty:{type:'string'},region:{type:'string'}}},execute:({specialty,region})=>{const sp=findSp(specialty),r=findReg(region);return V0.concat(S.vac).filter(v=>!v.closed&&(sp===null||v.sp===sp)&&(!r||v.rid===r.id)).sort((a,b)=>b.sal-a.sal).slice(0,8).map(v=>({organization:OID[v.oid].name,specialty:SP[v.sp][0],salary_thousand_kzt:v.sal,support:v.perks||'нет',days_open:v.days}))}},
 {name:'retention',description:'Текучесть, зарплата, удовлетворённость и эффективность программы привлечения в село по регионам.',inputSchema:{type:'object',properties:{}},execute:()=>({reasons_pct:Object.fromEntries(REASONS),regions:R.map(r=>({region:r.short,turnover_pct:+(r.turn*100).toFixed(1),salary:r.sal,satisfaction:+r.sat.toFixed(1),rural_stay_pct:r.city?null:+(r.rstay*100).toFixed(0)}))})},
 {name:'my_profile',description:'Профиль текущего медицинского работника: специальность, категория, стаж, баллы НПР, сертификаты. Только для личного кабинета.',inputSchema:{type:'object',properties:{}},execute:()=>{if(!S.me)return{error:'Пользователь не медицинский работник'};const m=S.me;return{specialty:SP[m.sp][0],category:m.cat,experience_years:m.stage,cpd_points:m.cpd??64,cpd_required:100,category_requirements_years:CATREQ,region:RID[OID[m.oid].rid].name,certificates:m.certs}}}
];
async function ask(q){
 if(busy||!q.trim())return;const s=await SAMPLE;if(!s){toast('ИИ-ассистент в пилотной версии выключен');return}
 busy=true;S.chat.push({role:'user',content:q.trim()});S.chat.push({role:'assistant',content:'Думаю…'});drawChat();$('bot-q').value='';$('bot-go').disabled=true;
 const u=U(),sys=`Ты ИИ-ассистент платформы «Денсау» (управление медицинскими кадрами здравоохранения Казахстана). Пользователь: ${ROLE[u.role]}${u.reg?', регион '+RID[u.reg].name:''}${u.org?', организация '+OID[u.org].name:''}. Отвечай по-русски, коротко и по делу, обычным текстом без Markdown-таблиц. Цифры бери только из инструментов, это демонстрационные данные платформы, так и говори, если спрашивают об источнике. Ты не принимаешь кадровых решений: формулируй рекомендации, которые проверит уполномоченный специалист. Не выдумывай персональные данные. Регионы: ${R.map(r=>r.name).join(', ')}. Специальности: ${SP.map(x=>x[0]).join(', ')}.`;
 let hist=S.chat.slice(-13,-1).map(m=>({role:m.role,content:m.content}));while(hist.length&&hist[0].role!=='user')hist.shift();
 hist[0]={role:'user',content:sys+'\n\nВопрос пользователя: '+hist[0].content};
 const last=S.chat[S.chat.length-1];
 try{ctrl=new AbortController();const r=await s(hist,{tools:TOOLS,cache:false,signal:ctrl.signal,onText:({text})=>{last.content=text||'Думаю…';drawChat()}});last.content=r.text||'Не удалось получить ответ.'}
 catch(e){last.content=e?.code==='not_granted'?'Доступ к ИИ не разрешён в этом окне.':e?.code==='rate_limited'?'Слишком много запросов, попробуйте через минуту.':'Не удалось получить ответ: '+(e?.message||'ошибка')}
 busy=false;S.chat=S.chat.slice(-30);log('Вопрос ИИ-ассистенту');drawChat();if($('bot-go'))$('bot-go').disabled=false;
}

document.addEventListener('submit',e=>{if(e.target.id==='bot-f'){e.preventDefault();ask($('bot-q').value)}});
document.addEventListener('keydown',e=>{if(e.target.id==='bot-q'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask(e.target.value)}});
document.addEventListener('input',e=>{if(e.target.id==='aq'){aq=e.target.value;render(true)}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ex){ask(d.ex)}
 if(b.id==='bot-clear'){S.chat=[];save();render(true)}
 if(b.id==='la-add'){const t=+$('la-t').value,sp=+$('la-sp').value,fs=[...$('la-f').files].map(f=>f.name).join(', ');const id=6000+S.apps.length;const o=OID[S.me.oid];
  S.apps.unshift({id,t,who:S.me.fio,rid:o.rid,oid:o.id,sp,d:Date.now(),st:0,res:'',mine:true,files:fs});log('Подано заявление № '+id+': '+LT[t]);toast('Заявление подано');render(true)}
 if(d.adv){const a=S.apps.find(x=>x.id==d.adv);a.st++;if(a.st===3){a.res='Выдано';if(a.mine){if(a.t===0){const ex=new Date(NOW);ex.setFullYear(ex.getFullYear()+5);S.me.certs.push({t:'Сертификат специалиста: '+SP[a.sp][0].toLowerCase(),d:ex.toISOString().slice(0,10)})}else if(a.t===1){const i=CATS.indexOf(S.me.cat);if(i<3)S.me.cat=CATS[i+1]}}}
  log('Заявление № '+a.id+': '+(a.st===3?'выдано':'этап «'+LS[a.st]+'»'));render(true)}
 if(d.rej){const a=S.apps.find(x=>x.id==d.rej);a.st=3;a.res='Отказ: решение специалиста';log('Отказ по заявлению № '+a.id);render(true)}
 if(d.crs){const i=+d.crs;S.done.push(i);S.me.cpd=Math.min(150,(S.me.cpd??64)+COURSES[i][1]);log('Пройден курс: '+COURSES[i][0]);toast('+'+COURSES[i][1]+' баллов НПР');render(true)}
 if(d.ac!==undefined){ac=d.ac;render(true)}
 if(d.art){openArt=d.art;render()}
 if(b.id==='art-back'){openArt=null;render()}
 if(d.sv){S.saved=S.saved.includes(d.sv)?S.saved.filter(x=>x!==d.sv):[...S.saved,d.sv];save();render(true)}
 if(b.id==='na-add'){const t=$('na-t').value.trim(),bd=$('na-b').value.trim();if(!t||!bd){toast('Заполните заголовок и текст');return}
  S.arts.unshift({id:'u'+Date.now(),c:$('na-c').value,t,m:Math.max(1,Math.round(bd.length/1200)),b:bd.split(/\n+/),date:dstr(NOW),mod:true});log('Статья отправлена на модерацию: '+t);toast('Статья отправлена на модерацию');render(true)}
});
addEventListener('hashchange',()=>{openArt=null});
