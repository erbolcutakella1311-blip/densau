/* ===== тестирование и практические экзамены (ОСКЭ) ===== */
S.exam??={tries:[],book:{},osce:{},done:{}};
let ext='test',exa={},exSub=false,exQ=null,exSt=0,exF='all';
const EQ=[
 ['Соотношение компрессий грудной клетки и искусственных вдохов при СЛР взрослого одним спасателем:',['15:2','30:2','5:1','30:1'],1,'Для взрослых рекомендовано 30 компрессий на 2 вдоха.'],
 ['Рекомендуемая частота компрессий грудной клетки при СЛР взрослого:',['60–80 в минуту','80–100 в минуту','100–120 в минуту','140–160 в минуту'],2,'Компрессии выполняют с частотой 100–120 в минуту.'],
 ['Рекомендуемая глубина компрессий грудной клетки у взрослого:',['2–3 см','3–4 см','5–6 см','7–8 см'],2,'Глубина 5–6 см с полным расправлением грудной клетки.'],
 ['Препарат первой линии при анафилактическом шоке:',['Преднизолон внутривенно','Адреналин внутримышечно','Супрастин внутримышечно','Эуфиллин внутривенно'],1,'Адреналин в/м в переднебоковую поверхность бедра, без промедления.'],
 ['Нормальная частота дыхания у взрослого в покое:',['6–10 в минуту','12–20 в минуту','24–30 в минуту','30–40 в минуту'],1,'Норма для взрослого — 12–20 дыхательных движений в минуту.'],
 ['Сколько длится гигиеническая обработка рук спиртовым антисептиком по рекомендации ВОЗ:',['5 секунд','20–30 секунд','2 минуты','5 минут'],1,'ВОЗ рекомендует 20–30 секунд, пока руки не высохнут.'],
 ['Пациент с гипогликемией в сознании и может глотать. Первое действие:',['Ввести инсулин','Дать 15–20 г быстрых углеводов','Ввести фуросемид','Уложить и наблюдать без вмешательства'],1,'Дают 15–20 г быстроусвояемых углеводов и через 15 минут проверяют глюкозу.'],
 ['Минимальный балл по шкале комы Глазго:',['0','1','3','5'],2,'Минимум 3 балла (по 1 за глаза, речь и движения).'],
 ['Какая шкала используется для быстрого распознавания инсульта на догоспитальном этапе:',['FAST','APGAR','CURB-65','NYHA'],0,'FAST: лицо, рука, речь, время.'],
 ['Постконтактную профилактику ВИЧ после аварийного контакта с кровью желательно начать:',['В течение 2 часов, не позднее 72 часов','Через 7 дней','Только после результата анализа через месяц','Не требуется'],0,'Чем раньше, тем лучше: оптимально в первые 2 часа, не позднее 72 часов.'],
 ['Нормальный уровень сатурации кислорода (SpO2) у здорового взрослого на воздухе:',['80–85%','86–90%','95–100%','Ровно 100%'],2,'Норма 95–100%.'],
 ['Первое действие при обнаружении человека без сознания на улице:',['Начать компрессии','Убедиться в безопасности места','Дать воды','Перевернуть на живот'],1,'Сначала безопасность спасателя и пострадавшего, затем оценка сознания и дыхания.']
];
const OSCE=[
 ['cpr','Базовая сердечно-лёгочная реанимация',['Оценил безопасность места','Проверил сознание и дыхание (не более 10 секунд)','Вызвал помощь, запросил дефибриллятор','Правильно расположил руки','Компрессии 100–120 в минуту, глубина 5–6 см','Соотношение 30:2','Применил АНД по командам','Минимальные перерывы в компрессиях']],
 ['hist','Сбор анамнеза',['Представился, назвал роль','Уточнил ФИО и возраст пациента','Открытый вопрос о жалобах','Детализировал главную жалобу','Собрал анамнез жизни и аллергоанамнез','Подвёл итог и уточнил понимание']],
 ['exam','Физикальное обследование',['Обработал руки','Получил согласие пациента','Осмотр, пальпация, перкуссия, аускультация по порядку','Корректно назвал находки','Обеспечил комфорт пациента']],
 ['inj','Внутривенная инъекция',['Проверил назначение и личность пациента','Гигиена рук, перчатки','Наложил жгут, выбрал вену','Обработал место инъекции','Ввёл иглу под правильным углом, проверил положение','Снял жгут до введения препарата','Утилизировал иглу в контейнер','Задокументировал манипуляцию']],
 ['comm','Коммуникация: сообщение плохих новостей',['Подготовил обстановку, без посторонних','Выяснил, что пациент уже знает','Спросил, сколько информации он хочет получить','Сообщил информацию простыми словами','Отреагировал на эмоции','Обсудил план дальнейших действий']],
 ['ecg','Интерпретация ЭКГ',['Оценил ритм и его регулярность','Посчитал ЧСС','Определил электрическую ось','Оценил интервалы PQ, QRS, QT','Оценил сегмент ST и зубец T','Сформулировал заключение']]
];
const EXC=['Астана','Алматы','Шымкент','Караганда','Актобе','Уральск','Семей','Павлодар','Усть-Каменогорск','Атырау'];
const EXS=(()=>{seed=777;const a=[];for(let i=0;i<14;i++){const d=new Date(2027,0,11+i*3);a.push({id:'ex'+i,city:EXC[i%EXC.length],date:d,type:i%3===2?'osce':i%3===1?'both':'test',seats:20+Math.floor(rnd()*30),reg:Math.floor(rnd()*18)})}return a})();
const exTypeN={test:'Тестирование',osce:'ОСКЭ',both:'Тестирование и ОСКЭ'};
const exDate=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:'short'});
const exPurpose=()=>{const u=U();return u.role==='stu'?'Итоговая аттестация выпускника':'Оценка знаний и навыков для сертификата специалиста и присвоения категории'};
const exPool=()=>{seed=Date.now()%100000;const ix=EQ.map((_,i)=>i);for(let i=ix.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}return ix.slice(0,10)};
const PASS=70;

Object.assign(VIEW,{
exam(){
 const u=U(),pers=u.lv==='ind';
 const tabs=pers?[['test','Пробный тест'],['book','Запись на экзамен'],['osce','ОСКЭ'],['res','Мои результаты']]:[['sched','Расписание'],['prot','Протоколы'],['stat','Статистика сдачи'],['osce','Станции ОСКЭ']];
 if(!tabs.some(t=>t[0]===ext))ext=tabs[0][0];
 const tb=`<div class="row" role="tablist" style="margin-bottom:14px">${tabs.map(([k,t])=>`<button class="${ext===k?'btn':'gh'} sm" role="tab" aria-selected="${ext===k}" data-ext="${k}">${t}</button>`).join('')}</div>`;
 let body='';
 if(ext==='test'){
  exQ??=exPool();
  if(exSub){const ok=exQ.filter(i=>exa[i]===EQ[i][2]).length,pc=Math.round(ok/exQ.length*100);
   body=`<div class="tiles">${tile('Правильных ответов',ok+' из '+exQ.length)}${tile('Результат',pc+'%',pc>=PASS?'тест пройден':'порог '+PASS+'%')}${tile('Попыток всего',S.exam.tries.length)}</div>
   <div class="card">${exQ.map((i,n)=>{const q=EQ[i],my=exa[i],r=my===q[2];return`<div class="rec"><p style="margin:0 0 6px"><b>${n+1}.</b> ${q[0]}</p><p style="margin:0" class="${r?'gd':'wr'}">${r?'✓ Верно':'✗ Неверно. Ваш ответ: '+(my===undefined?'нет ответа':esc(q[1][my]))}</p>${r?'':`<p style="margin:4px 0 0">Правильно: <b>${esc(q[1][q[2]])}</b></p>`}<p class="mu" style="margin:4px 0 0">${q[3]}</p></div>`}).join('')}
   <button class="btn" id="ex-new" style="margin-top:14px">Пройти новый тест</button></div>`}
  else body=`<div class="note">Пробный тест из 10 вопросов по неотложной помощи и общим навыкам. В пробном режиме время не ограничено, результат видите только вы. Порог прохождения в демо: ${PASS}%.</div>
   <div class="card">${exQ.map((i,n)=>{const q=EQ[i];return`<fieldset class="rec" style="border:0;margin:0;padding-inline:0"><legend style="padding:0;margin-bottom:8px"><b>${n+1}.</b> ${q[0]}</legend>${q[1].map((o,k)=>`<label class="key" style="margin:6px 0"><input type="radio" name="q${i}" data-exa="${i}:${k}" ${exa[i]===k?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`}).join('')}
   <p class="mu">Отвечено: <b id="ex-cnt">${Object.keys(exa).length}</b> из ${exQ.length}</p><button class="btn" id="ex-send">Завершить тест</button></div>`;
 }
 if(ext==='book'){const mb=Object.keys(S.exam.book);
  body=`<div class="note">${exPurpose()}. Экзамен состоит из компьютерного тестирования и оценки практических навыков (ОСКЭ). В рабочей версии запись будет через центр независимой экзаменации; здесь показано в демо-режиме.</div>
  <div class="row" style="margin-bottom:12px">${[['all','Все'],['test','Тестирование'],['osce','ОСКЭ'],['both','Тест и ОСКЭ']].map(([k,t])=>`<button class="${exF===k?'btn':'gh'} sm" data-exf="${k}">${t}</button>`).join('')}</div>
  <div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${EXS.filter(s=>exF==='all'||s.type===exF).map(s=>{const b=S.exam.book[s.id],left=s.seats-s.reg-(b?1:0);return`<div class="tile"><small>${exTypeN[s.type]}</small><b style="font-size:20px">${exDate(s.date)}</b><small>${s.city} · экзаменационный центр · 09:00</small><small>Свободно мест: ${left}</small><div style="margin-top:10px">${b?`<span class="pill o">Вы записаны</span> <button class="gh sm" data-exc="${s.id}">Отменить</button>`:mb.length?'':`<button class="btn sm" data-exb="${s.id}" ${left<1?'disabled':''}>Записаться</button>`}</div></div>`}).join('')}</div>
  ${mb.length?'<p class="mu">Записаться можно только на одну дату. Чтобы выбрать другую, отмените текущую запись.</p>':''}`}
 if(ext==='osce'){
  const st=OSCE[exSt],ch=S.exam.osce[st[0]]||{},n=Object.values(ch).filter(Boolean).length;
  body=`<div class="note">ОСКЭ (объективный структурированный клинический экзамен) — практический экзамен по станциям. На каждой станции 10 минут: экзаменатор отмечает выполненные шаги по чек-листу. ${pers?'Здесь можно потренироваться по тем же чек-листам.':'Ниже чек-листы станций, по которым оценивают кандидатов.'}</div>
  <div class="two"><div class="card"><h3 style="margin-top:0">Станции</h3>${OSCE.map((s,i)=>{const c=S.exam.osce[s[0]]||{},k=Object.values(c).filter(Boolean).length;return`<button class="${i===exSt?'btn':'gh'}" style="width:100%;justify-content:space-between;display:flex;margin-bottom:6px" data-exst="${i}"><span>${i+1}. ${s[1]}</span>${pers&&k?`<span>${Math.round(k/s[2].length*100)}%</span>`:''}</button>`}).join('')}</div>
  <div class="card"><h3 style="margin-top:0">Станция ${exSt+1}. ${st[1]}</h3><p class="mu">10 минут · чек-лист из ${st[2].length} пунктов</p>${st[2].map((t,i)=>pers?`<label class="chk" style="margin-top:8px"><input type="checkbox" data-exo="${st[0]}:${i}" ${ch[i]?'checked':''}> ${t}</label>`:`<p style="margin:6px 0">☐ ${t}</p>`).join('')}
  ${pers?`<p style="margin-top:14px">Самооценка: <b>${n} из ${st[2].length}</b> (${Math.round(n/st[2].length*100)}%) ${n/st[2].length>=PASS/100?'<span class="pill o">готов</span>':''}</p><button class="gh sm" id="ex-oreset">Сбросить</button>`:''}</div></div>`}
 if(ext==='res'){const t=S.exam.tries,b=EXS.filter(s=>S.exam.book[s.id]);
  body=`<div class="tiles">${tile('Пробных тестов',t.length)}${tile('Лучший результат',t.length?Math.max(...t.map(x=>x.pc))+'%':'—')}${tile('Станций ОСКЭ отработано',OSCE.filter(s=>Object.values(S.exam.osce[s[0]]||{}).some(Boolean)).length+' из '+OSCE.length)}${tile('Запись на экзамен',b.length?exDate(b[0].date):'нет')}</div>
  <div class="card"><h3 style="margin-top:0">История пробных тестов</h3>${t.length?`<table class="stack"><thead><tr><th>Дата</th><th>Результат</th><th>Итог</th></tr></thead><tbody>${t.slice(0,20).map(x=>`<tr><td>${new Date(x.t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td>${x.ok} из ${x.n} · ${x.pc}%</td><td>${x.pc>=PASS?'<span class="pill o">пройден</span>':'<span class="pill r">не пройден</span>'}</td></tr>`).join('')}</tbody></table>`:'<p class="mu">Вы ещё не проходили пробный тест. <button class="lnk" data-ext="test">Пройти сейчас</button></p>'}</div>
  ${b.length?`<div class="card"><h3 style="margin-top:0">Предстоящий экзамен</h3><p><b>${exTypeN[b[0].type]}</b>, ${exDate(b[0].date)}, ${b[0].city}. Возьмите удостоверение личности. Результат появится здесь в день экзамена.</p></div>`:''}`}
 if(ext==='sched'){const can=['uni','org'].includes(u.role)||u.lv==='rep';
  body=`<div class="tiles">${tile('Экзаменационных дней',EXS.length)}${tile('Мест всего',sum(EXS,s=>s.seats))}${tile('Записано',sum(EXS,s=>s.reg)+Object.keys(S.exam.book).length)}${tile('Заполненность',Math.round(sum(EXS,s=>s.reg)/sum(EXS,s=>s.seats)*100)+'%')}</div>
  <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Дата</th><th>Город</th><th>Вид</th><th class="n">Мест</th><th class="n">Записано</th></tr></thead><tbody>${EXS.map(s=>`<tr><td>${exDate(s.date)}</td><td>${s.city}</td><td>${exTypeN[s.type]}</td><td class="n">${s.seats}</td><td class="n">${s.reg+(S.exam.book[s.id]?1:0)}</td></tr>`).join('')}</tbody></table></div>
  ${can?'<p class="mu" style="margin-top:10px">'+(u.role==='uni'?'Вуз видит даты для своих выпускников и подаёт списки на экзамен.':u.role==='org'?'Больница видит, кому из сотрудников скоро подтверждать сертификат, и может направить их на экзамен.':'Расписание формирует центр независимой экзаменации.')+'</p>':''}</div>`}
 if(ext==='prot'){seed=hsh(u.org||u.edu||u.reg||'kz');const pool=u.org?staffOf(u.org):W.filter(w=>!u.reg||OID[w.oid]?.rid===u.reg).slice(0,60);
  const rows=pool.slice(0,18).map((w,i)=>{const th=55+Math.floor(rnd()*44),os=55+Math.floor(rnd()*44);return{w,th,os,ok:th>=PASS&&os>=PASS,d:EXS[i%EXS.length]}});
  body=`<div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Кандидат</th><th>Специальность</th><th>Дата</th><th class="n">Тест</th><th class="n">ОСКЭ</th><th>Итог</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${u.lv==='org'||u.role==='uni'?esc(r.w.fio):'Кандидат № '+r.w.id}</td><td>${esc(SP[r.w.sp][0])}</td><td>${exDate(r.d.date)}</td><td class="n">${r.th}%</td><td class="n">${r.os}%</td><td>${r.ok?'<span class="pill o">сдал</span>':'<span class="pill r">не сдал</span>'}</td></tr>`).join('')}</tbody></table></div><p class="mu" style="margin-top:10px">Демонстрационные протоколы. Для сдачи нужно набрать не меньше ${PASS}% и в тесте, и на ОСКЭ.${u.lv==='org'||u.role==='uni'?'':' Персональные данные скрыты на вашем уровне доступа.'}</p></div>`}
 if(ext==='stat'){seed=hsh('exst'+(u.reg||''));const it=SP.slice(0,10).map(s=>({l:s[0],v:Math.round(58+rnd()*35)}));
  body=`<div class="tiles">${tile('Сдали с первого раза',Math.round(sum(it,i=>i.v)/it.length)+'%')}${tile('Тест, средний балл',Math.round(70+rnd()*10)+'%')}${tile('ОСКЭ, средний балл',Math.round(66+rnd()*12)+'%')}${tile('Самая сложная станция','Интерпретация ЭКГ')}</div>
  <div class="card"><h3 style="margin-top:0">Доля сдавших по специальностям</h3>${bars(it.sort((a,b)=>b.v-a.v),'',x=>x+'%')}<p class="mu" style="margin-top:10px">Специальности с низкой долей сдачи подсказывают, где усилить обучение в вузах и колледжах и курсы повышения квалификации.</p></div>`}
 return head('Тестирование и экзамены',pers?exPurpose():'Экзамены по оценке знаний и навыков медработников и выпускников')+tb+body;
}
});
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d)return;
 if(d.exa){const[i,k]=d.exa.split(':').map(Number);exa[i]=k;const c=$('ex-cnt');if(c)c.textContent=Object.keys(exa).length}
 if(d.exo){const[s,i]=d.exo.split(':');(S.exam.osce[s]??={})[i]=e.target.checked;save();render(true)}
});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ext){ext=d.ext;render(true)}
 if(b.id==='ex-send'){if(Object.keys(exa).length<exQ.length&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Есть вопросы без ответа. Всё равно завершить';toast('Ответьте на все вопросы или нажмите ещё раз');return}const ok=exQ.filter(i=>exa[i]===EQ[i][2]).length;S.exam.tries.unshift({t:Date.now(),ok,n:exQ.length,pc:Math.round(ok/exQ.length*100)});log('Пройден пробный тест');save();exSub=true;render();scrollTo(0,0)}
 if(b.id==='ex-new'){exSub=false;exa={};exQ=exPool();render();scrollTo(0,0)}
 if(d.exf){exF=d.exf;render(true)}
 if(d.exb){S.exam.book={[d.exb]:Date.now()};const s=EXS.find(x=>x.id===d.exb);log('Запись на экзамен');save();notify('Вы записаны: '+exTypeN[s.type].toLowerCase()+', '+exDate(s.date)+', '+s.city);toast('Вы записаны на экзамен');render(true)}
 if(d.exc){delete S.exam.book[d.exc];save();toast('Запись отменена');render(true)}
 if(d.exst!==undefined){exSt=+d.exst;render(true)}
 if(b.id==='ex-oreset'){delete S.exam.osce[OSCE[exSt][0]];save();render(true)}
});
