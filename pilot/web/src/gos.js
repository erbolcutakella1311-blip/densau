/* ===== госуслуги в сфере здравоохранения ===== */
S.gos??={apps:[],dec:{}};
let gost='all',gosSel=null,gosq='';
const GOS=[
 // [id, группа, название, кто оказывает, канал, документы, для кого]
 ['s1','med','Выдача сертификата специалиста для допуска к клинической практике','Уполномоченный орган в области здравоохранения','egov.kz',['Удостоверение личности (подтягивается по ИИН)','Диплом о медицинском образовании','Документ об окончании интернатуры или резидентуры','Результат оценки знаний и навыков'],'ind'],
 ['s2','med','Подтверждение действия сертификата специалиста','Уполномоченный орган в области здравоохранения','egov.kz',['Действующий сертификат специалиста','Документы о повышении квалификации','Сведения о стаже работы'],'ind'],
 ['s3','med','Присвоение квалификационной категории','Уполномоченный орган в области здравоохранения','egov.kz',['Сертификат специалиста','Сведения о стаже по специальности','Отчёт о профессиональной деятельности','Документы о повышении квалификации'],'ind'],
 ['s4','med','Допуск к сертификации специалиста с медицинским образованием, полученным за рубежом','Уполномоченный орган в области здравоохранения','egov.kz',['Удостоверение личности','Диплом и приложение к нему с переводом','Документ о признании или нострификации образования'],'ind'],
 ['s5','med','Признание и нострификация документов об образовании','Министерство науки и высшего образования РК','egov.kz',['Удостоверение личности','Документ об образовании с приложением','Нотариально заверенный перевод'],'ind,stu'],
 ['s6','med','Сведения о трудовой деятельности (электронный трудовой договор)','Министерство труда и социальной защиты населения РК','egov.kz',['Удостоверение личности (по ИИН)'],'ind'],
 ['o1','org','Выдача лицензии на медицинскую деятельность','Лицензиар в области здравоохранения','elicense.kz',['Заявление руководителя','Сведения о помещении и оборудовании','Сведения о сертификатах медработников','Квитанция об оплате лицензионного сбора'],'org'],
 ['o2','org','Переоформление лицензии и приложения к лицензии на медицинскую деятельность','Лицензиар в области здравоохранения','elicense.kz',['Действующая лицензия','Документ-основание переоформления (новый адрес, новый вид работ)'],'org'],
 ['o3','org','Выдача лицензии на фармацевтическую деятельность','Лицензиар в области здравоохранения','elicense.kz',['Заявление руководителя','Сведения о помещении','Сведения о фармацевтических работниках'],'org'],
 ['o4','org','Лицензия на деятельность, связанную с оборотом наркотических средств, психотропных веществ и прекурсоров','Лицензиар в области здравоохранения','elicense.kz',['Заявление руководителя','Сведения о помещениях хранения','Сведения об ответственных лицах'],'org'],
 ['o5','org','Аккредитация медицинской организации','Аккредитующий орган в области здравоохранения','egov.kz',['Заявление руководителя','Отчёт о самооценке','Лицензия на медицинскую деятельность'],'org'],
 ['o6','org','Выдача санитарно-эпидемиологического заключения','Органы санитарно-эпидемиологического контроля','egov.kz',['Заявление','Сведения об объекте'],'org'],
 ['c1','doc','Справка из психоневрологической организации','Организация здравоохранения','egov.kz',['Удостоверение личности (по ИИН)'],'all'],
 ['c2','doc','Справка из наркологической организации','Организация здравоохранения','egov.kz',['Удостоверение личности (по ИИН)'],'all'],
 ['c3','doc','Справка из противотуберкулёзной организации','Организация здравоохранения','egov.kz',['Удостоверение личности (по ИИН)'],'all'],
 ['c4','doc','Медицинская справка (форма 075/у) для работы или учёбы','Организация ПМСП','egov.kz',['Удостоверение личности','Результаты обследований и осмотров специалистов'],'all'],
 ['c5','doc','Электронный лист временной нетрудоспособности (больничный)','Медицинская организация','egov.kz',['Оформляется врачом, сотрудник видит его в личном кабинете'],'ind'],
 ['p1','pat','Прикрепление к организации ПМСП','Организация ПМСП','egov.kz',['Удостоверение личности (по ИИН)'],'all'],
 ['p2','pat','Запись на приём к врачу','Организация ПМСП','egov.kz',['Удостоверение личности (по ИИН)'],'all'],
 ['p3','pat','Вызов врача на дом','Организация ПМСП','egov.kz',['Удостоверение личности (по ИИН)','Адрес и жалобы'],'all']
];
const GG={med:'Медработнику',org:'Медорганизации',doc:'Справки для работы и учёбы',pat:'Пациенту'};
const GID=Object.fromEntries(GOS.map(g=>[g[0],g]));
const gosFor=u=>GOS.filter(g=>g[6]==='all'||g[6].split(',').includes(u.role==='stu'?'stu':u.lv==='ind'?'ind':u.role==='org'?'org':'gov'));
const gosSt=a=>{if(S.gos.dec[a.id])return S.gos.dec[a.id];const t=(Date.now()-a.t)/1000;return t<20?'Принято':t<60?'На рассмотрении':'Готово'};
const GIN=(()=>{seed=9090;const a=[];for(let i=0;i<24;i++){const g=pick(GOS.filter(x=>x[1]!=='pat')),w=pick(W);a.push({id:'in'+i,sid:g[0],who:g[1]==='org'?OID[w.oid].name:w.fio,rid:OID[w.oid].rid,t:Date.now()-Math.floor(rnd()*9)*864e5-Math.floor(rnd()*864e5),no:'Д-2026-'+(100000+Math.floor(rnd()*899999))})}return a.sort((a,b)=>b.t-a.t)})();
const gosPill=s=>`<span class="pill ${s==='Готово'||s==='Одобрено'?'o':s==='Отказано'?'r':''}">${s}</span>`;

Object.assign(VIEW,{
gos(){
 const u=U(),gov=['rep','reg'].includes(u.role),list=gosFor(u),my=S.gos.apps;
 const groups=[...new Set(list.map(g=>g[1]))];
 const tb=`<div class="row" role="tablist" style="margin-bottom:12px">${[['all','Все услуги'],...groups.map(g=>[g,GG[g]]),['my','Мои заявления'+(my.length?' ('+my.length+')':'')],...(gov?[['inbox','Обработка заявлений']]:[])].map(([k,t])=>`<button class="${gost===k?'btn':'gh'} sm" role="tab" aria-selected="${gost===k}" data-gost="${k}">${t}</button>`).join('')}</div>`;
 let body='';
 if(gosSel){const g=GID[gosSel],me=S.me,o=me?OID[me.oid]:u.org?OID[u.org]:null;
  body=`<button class="gh sm" data-gosb="1">← Все услуги</button><div class="two" style="margin-top:12px"><div class="card"><h2 style="margin-top:0">${esc(g[2])}</h2><p class="mu">${esc(g[3])} · канал: ${g[4]}</p>
  <label for="gs-fio">Заявитель</label><input id="gs-fio" value="${esc(g[1]==='org'&&o?o.name:u.n)}">
  ${g[1]==='med'&&me?`<label for="gs-sp">Специальность</label><input id="gs-sp" value="${esc(SP[me.sp][0])}">`:''}
  <label for="gs-c">Комментарий (необязательно)</label><textarea id="gs-c" rows="2"></textarea>
  <h3>Документы</h3>${g[5].map((d,i)=>`<label class="chk" style="margin-top:8px"><input type="checkbox" class="gs-doc" ${i===0||/по ИИН|Оформляется/.test(d)?'checked':''}> ${esc(d)}</label>`).join('')}
  <p class="mu" style="margin-top:12px">Документы, которые уже есть в платформе (сертификаты, стаж, результаты экзаменов), подтягиваются автоматически.</p>
  <button class="btn" id="gs-send" style="margin-top:6px">Подписать ЭЦП и отправить</button></div>
  <div class="card"><h3 style="margin-top:0">Как это работает</h3><p>1. Заполните заявление и отметьте приложенные документы.</p><p>2. Подпишите ЭЦП: в демо подпись имитируется.</p><p>3. Следите за статусом в «Мои заявления». Уведомление придёт в платформу.</p><p>4. Результат (сертификат, лицензия, справка) появится в виде электронного документа.</p><div class="note" style="margin-top:12px">Демо-режим: заявление не уходит в государственные системы. В рабочей версии услуга подаётся через интеграцию с ${g[4]}.</div></div></div>`}
 else if(gost==='my')body=my.length?`<div class="card"><div class="scroll"><table class="stack"><thead><tr><th>№ заявления</th><th>Услуга</th><th>Подано</th><th>Статус</th><th></th></tr></thead><tbody>${my.map(a=>{const s=gosSt(a);return`<tr><td>${a.no}</td><td>${esc(GID[a.sid][2])}</td><td>${new Date(a.t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td>${gosPill(s)}</td><td>${s==='Готово'||s==='Одобрено'?`<button class="gh sm" data-gosr="${a.id}">Результат</button>`:''}</td></tr>`}).join('')}</tbody></table></div><p class="mu" style="margin-top:10px">В демо статус меняется примерно за минуту: Принято → На рассмотрении → Готово.</p></div><div id="gos-res"></div>`:`<div class="card"><p class="mu">Заявлений пока нет. Выберите услугу во вкладке «Все услуги».</p></div>`;
 else if(gost==='inbox'){const all=[...my.map(a=>({...a,who:u.n,rid:u.reg})),...GIN].filter(a=>u.lv==='rep'||!u.reg||a.rid===u.reg);const st=a=>S.gos.dec[a.id]||(a.id.startsWith('in')?'На рассмотрении':gosSt(a));
  body=`<div class="tiles">${tile('Заявлений',all.length)}${tile('Ждут решения',all.filter(a=>st(a)==='На рассмотрении'||st(a)==='Принято').length)}${tile('Одобрено',all.filter(a=>['Одобрено','Готово'].includes(st(a))).length)}${tile('Отказано',all.filter(a=>st(a)==='Отказано').length)}</div>
  <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>№</th><th>Услуга</th><th>Заявитель</th><th>Статус</th><th>Решение</th></tr></thead><tbody>${all.slice(0,40).map(a=>{const s=st(a),open=s==='На рассмотрении'||s==='Принято';return`<tr><td>${a.no}</td><td>${esc(GID[a.sid][2])}</td><td>${esc(a.who)}</td><td>${gosPill(s)}</td><td>${open?`<button class="btn sm" data-gosd="${a.id}:Одобрено">Одобрить</button> <button class="gh sm" data-gosd="${a.id}:Отказано">Отказать</button>`:''}</td></tr>`}).join('')}</tbody></table></div><p class="mu" style="margin-top:10px">Решение принимает специалист. Платформа только проверяет комплектность документов.</p></div>`}
 else{const q=gosq.toLowerCase(),sh=list.filter(g=>(gost==='all'||g[1]===gost)&&(!q||g[2].toLowerCase().includes(q)));
  body=`<input id="gosq" placeholder="Поиск услуги, например «сертификат» или «справка»" value="${esc(gosq)}" aria-label="Поиск услуги" style="margin-bottom:14px">
  ${[...new Set(sh.map(g=>g[1]))].map(gr=>`<h3>${GG[gr]}</h3><div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${sh.filter(g=>g[1]===gr).map(g=>`<div class="tile" style="display:flex;flex-direction:column;gap:6px"><b style="font-size:17px;line-height:1.35">${esc(g[2])}</b><small>${esc(g[3])}</small><small>Онлайн · ${g[4]} · ${g[5].length} ${g[5].length===1?'документ':g[5].length<5?'документа':'документов'}</small><div style="margin-top:auto;padding-top:8px"><button class="btn sm" data-gos="${g[0]}">Получить услугу</button></div></div>`).join('')}</div>`).join('')||'<p class="mu">Ничего не найдено.</p>'}
  <p class="mu" style="margin-top:14px">Перечень собран по открытым данным egov.kz и elicense.kz. В рабочей версии он сверяется с Реестром государственных услуг РК и подаётся через интеграцию.</p>`}
 return head('Госуслуги','Услуги в сфере здравоохранения в одном окне: '+list.length+' услуг для вашей учётной записи')+tb+body;
}
});
document.addEventListener('input',e=>{if(e.target.id==='gosq'){gosq=e.target.value;const p=e.target.selectionStart;render(true);const x=$('gosq');x.focus();x.setSelectionRange(p,p)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.gost){gost=d.gost;gosSel=null;render(true)}
 if(d.gos){gosSel=d.gos;render();scrollTo(0,0)}
 if(d.gosb){gosSel=null;render(true)}
 if(b.id==='gs-send'){if(!$('gs-fio').value.trim()){toast('Укажите заявителя');return}const a={id:'ga'+Date.now(),sid:gosSel,t:Date.now(),no:'Д-'+new Date().getFullYear()+'-'+String(Date.now()).slice(-6)};S.gos.apps.unshift(a);log('Подано заявление: '+GID[gosSel][2]);save();notify('Заявление '+a.no+' принято: '+GID[gosSel][2]);
  setTimeout(()=>{notify('Заявление '+a.no+' готово');if(curView()==='gos')render(true)},61000);gosSel=null;gost='my';toast('Заявление подписано и отправлено');render();scrollTo(0,0)}
 if(d.gosr){const a=S.gos.apps.find(x=>x.id===d.gosr),g=GID[a.sid];$('gos-res').innerHTML=`<div class="card"><h3 style="margin-top:0">Результат услуги</h3><div class="rep">${esc(['ЭЛЕКТРОННЫЙ ДОКУМЕНТ (ДЕМО)','Услуга: '+g[2],'Заявление: '+a.no,'Заявитель: '+U().n,'Дата: '+new Date().toLocaleDateString('ru-RU'),'Выдал: '+g[3],'','Документ сформирован в демонстрационном режиме и не имеет юридической силы.'].join('\n'))}</div></div>`;$('gos-res').scrollIntoView({behavior:'smooth'})}
 if(d.gosd){const[id,s]=d.gosd.split(':');S.gos.dec[id]=s;log('Решение по заявлению: '+s);save();toast('Решение сохранено: '+s.toLowerCase());render(true)}
});

/* ===== дополнительные отчёты по ролям ===== */
const REPX=[
 ['Штатное расписание и укомплектованность организации',()=>{const u=U(),o=OID[u.org],F={...scopeF(),org:u.org},a=agg(F);return[`Организация: ${o.name}`,`Штатных ставок: ${N(a.pos)}, занято ${N(a.filled)} (${P(a.staff)}), физических лиц ${N(a.phys)}.`,`Вакантных ставок: ${N(a.pos-a.filled)}. Коэффициент совместительства: ${N(a.k,2)}.`,'',...SP.map((s,k)=>{const x=agg({...F,sp:k});return x.pos?`${s[0]}: ставок ${N(x.pos)}, дефицит ${P(x.def)}`:null}).filter(Boolean)]}],
 ['Табель учёта рабочего времени за месяц',()=>{const u=U(),st=staffOf(u.org);return[`Период: ${MON}`,`Сотрудников: ${st.length}`,'',...st.map(w=>{const t=tally(dutyRow(u.org+':'+w.id,w.id));return`${w.fio} (${SP[w.sp][0]}): ${t.hrs} ч, ночных ${t.night} ч, сверхурочно ${t.over} ч`})]}],
 ['Сотрудники с истекающими сертификатами',()=>{const u=U(),st=staffOf(u.org);seed=hsh(u.org);return['Сертификаты, срок которых истекает в ближайшие 6 месяцев:','',...st.filter(()=>rnd()<.3).map(w=>`${w.fio}, ${SP[w.sp][0]}: до ${new Date(2027,Math.floor(rnd()*6),1+Math.floor(rnd()*27)).toLocaleDateString('ru-RU')}`),'','Рекомендуется заранее записать сотрудников на оценку знаний и навыков.']}],
 ['Результаты экзаменов выпускников',()=>{seed=hsh('grad'+(U().edu||''));return[`Учебное заведение: ${U().edu?EID[U().edu].n:'все'}`,'',...SP.slice(0,8).map(s=>`${s[0]}: сдали с первого раза ${Math.round(60+rnd()*35)}%`)]}],
 ['Госуслуги: поданные заявления и сроки рассмотрения',()=>{const all=[...S.gos.apps,...GIN];const by={};all.forEach(a=>{by[a.sid]=(by[a.sid]||0)+1});return[`Всего заявлений: ${all.length}`,'',...Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${GID[k][2]}: ${n}`)]}],
 ['Личная справка о профессиональной деятельности',()=>{const m=S.me,o=OID[m.oid];return[`ФИО: ${m.fio}`,`Специальность: ${SP[m.sp][0]}`,`Место работы: ${o.name}`,`Категория: ${m.cat}`,`Стаж: ${m.stage} лет`,'','Сертификаты:',...m.certs.map(c=>`  ${c.t}, действует до ${c.d}`),'','Пробные тесты: '+(S.exam.tries.length?S.exam.tries.length+', лучший результат '+Math.max(...S.exam.tries.map(x=>x.pc))+'%':'не проходил')]}],
 ['Мои часы и дежурства за месяц',()=>{const t=tally(dutyRow('me',7));return[`Период: ${MON}`,`Смен: ${t.cnt}`,`Часов: ${t.hrs} при норме ${NORM}`,`Ночных часов: ${t.night}`,`Сверхурочно: ${t.over} ч`]}],
 ['Мои заявления на госуслуги',()=>S.gos.apps.length?S.gos.apps.map(a=>`${a.no}: ${GID[a.sid][2]} — ${gosSt(a)}`):['Заявлений нет.']]
];
REPORTS.push(...REPX.map(r=>[r[0]]));
const repFor=u=>{const b=REPORTS.length-REPX.length,x=i=>b+i;
 if(u.role==='stu')return[x(7)];if(u.lv==='ind')return[x(5),x(6),x(7)];
 if(u.lv==='org')return[x(0),x(1),x(2),2,4,6,7,x(7)];if(u.role==='uni')return[x(3),5,2];if(u.role==='edu')return[5,x(3),3,2];
 if(u.role==='fund')return[0,1,2,8];if(u.role==='akim')return[1,2,4,8,9,x(4)];return[0,1,2,3,4,5,6,7,8,9,x(4),x(3)]};
