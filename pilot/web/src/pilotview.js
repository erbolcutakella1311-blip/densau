
/* ===== Данные пилота: реальный кадровый реестр и вакансии с сервера ===== */
Object.defineProperty(MENU,'pilot',{get(){return S.user&&U().lv==='ind'?'Вакансии пилота':'Данные пилота'},enumerable:true});
const PV={sum:null,emp:null,vac:null,q:'',edit:null,apps:{},err:null,loading:false};
const orgName=id=>OID[id]?.name||id||'—',regName=id=>RID[id]?.name||id||'—';
const dmy=d=>d?new Date(d).toLocaleDateString('ru-RU'):'';
const ST=['работает','декрет','совместитель','уволен'];
async function pvLoad(){
 if(PV.loading)return;PV.loading=true;PV.err=null;const u=U();
 try{
  const jobs=[DS.api('/api/pilot/vacancies').then(v=>PV.vac=v)];
  if(u.lv!=='ind'||u.admin)jobs.push(DS.api('/api/pilot/summary').then(s=>{PV.sum=s;if(s.personal)return DS.api('/api/pilot/employees'+(PV.q?'?q='+encodeURIComponent(PV.q):'')).then(e=>PV.emp=e)}));
  await Promise.all(jobs);
 }catch(e){PV.err=e.message}
 PV.loading=false;if(curView()==='pilot')render(true);
}
function pvEmpForm(e){e=e||{};const sel=(n,opts,v)=>`<select id="pe-${n}">${opts.map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
 return`<form class="card" id="pe-f" data-id="${e.id||''}"><h3>${e.id?'Изменить сотрудника':'Добавить сотрудника'}</h3><div class="fgrid">
 <div><label for="pe-fio">ФИО</label><input id="pe-fio" value="${esc(e.fio)}" required></div>
 <div><label for="pe-iin">ИИН</label><input id="pe-iin" inputmode="numeric" maxlength="12" value="${esc(e.iin)}"></div>
 <div><label for="pe-sp">Специальность</label><input id="pe-sp" list="pe-spl" value="${esc(e.sp)}"><datalist id="pe-spl">${SP.map(s=>`<option value="${esc(s[0])}">`).join('')}</datalist></div>
 <div><label for="pe-position">Должность</label><input id="pe-position" value="${esc(e.position)}"></div>
 <div><label for="pe-rate">Ставка</label><input id="pe-rate" inputmode="decimal" value="${esc(e.rate??'1')}"></div>
 <div><label for="pe-category">Категория</label><input id="pe-category" list="pe-catl" value="${esc(e.category)}"><datalist id="pe-catl"><option value="высшая"><option value="первая"><option value="вторая"><option value="без категории"></datalist></div>
 <div><label for="pe-birth_year">Год рождения</label><input id="pe-birth_year" inputmode="numeric" maxlength="4" value="${esc(e.birth_year)}"></div>
 <div><label for="pe-hire_date">Дата приёма</label><input id="pe-hire_date" type="date" value="${esc(e.hire_date?.slice(0,10))}"></div>
 <div><label for="pe-cert_until">Сертификат специалиста до</label><input id="pe-cert_until" type="date" value="${esc(e.cert_until?.slice(0,10))}"></div>
 <div><label for="pe-status">Статус</label>${sel('status',ST,e.status||'работает')}</div></div>
 <div class="row" style="margin-top:14px"><button class="btn" type="submit">Сохранить</button>${e.id?'<button class="gh" type="button" data-pv="cancel">Отмена</button>':''}</div></form>`}
function pvVacs(){const u=U(),mine=PV.sum?.canEdit,list=PV.vac||[];
 return`<h2>Вакансии пилотных организаций</h2>${mine?`<form class="card" id="pv-vf"><h3>Опубликовать вакансию</h3><div class="fgrid">
 <div><label for="pv-vt">Должность</label><input id="pv-vt" placeholder="Врач-терапевт участковый"></div>
 <div><label for="pv-vs">Специальность</label><input id="pv-vs" list="pe-spl2"><datalist id="pe-spl2">${SP.map(s=>`<option value="${esc(s[0])}">`).join('')}</datalist></div>
 <div><label for="pv-vr">Ставка</label><input id="pv-vr" value="1" inputmode="decimal"></div>
 <div><label for="pv-vz">Зарплата, ₸ в месяц</label><input id="pv-vz" inputmode="numeric"></div></div>
 <label for="pv-vn">Условия (жильё, подъёмные, график)</label><textarea id="pv-vn" rows="2"></textarea>
 <button class="btn" type="submit" style="margin-top:12px">Опубликовать</button></form>`:''}
 ${list.length?`<div class="card scroll"><table><thead><tr><th>Должность</th><th>Организация</th><th>Ставка</th><th>Зарплата</th><th></th></tr></thead><tbody>${list.map(v=>`<tr><td><b>${esc(v.title)}</b><br><span class="mu">${esc(v.sp)}${v.note?' · '+esc(v.note):''}</span></td><td>${esc(orgName(v.org))}<br><span class="mu">${esc(regName(v.region))}</span></td><td>${N(v.rate,2)}</td><td>${v.salary?N(v.salary)+' ₸':'—'}</td><td>${
  v.status!=='открыта'?'<span class="pill">закрыта</span>':(mine&&(u.admin||v.org===u.org))?`<div class="row"><button class="gh sm" data-pv="apps" data-id="${v.id}">Отклики (${v.apps||0})</button><button class="gh sm" data-pv="close" data-id="${v.id}">Закрыть</button></div>`:u.lv==='ind'?(v.applied?'<span class="pill">отклик отправлен</span>':`<button class="btn sm" data-pv="apply" data-id="${v.id}">Откликнуться</button>`):''}</td></tr>${PV.apps[v.id]?`<tr><td colspan="5">${PV.apps[v.id].length?PV.apps[v.id].map(a=>`<div>${esc(a.name)} · ${esc(a.contact||'')} · ${dmy(a.created_at)}${a.message?'<br><span class="mu">'+esc(a.message)+'</span>':''}</div>`).join(''):'<span class="mu">Откликов пока нет</span>'}</td></tr>`:''}`).join('')}</tbody></table></div>`:'<p class="mu">Открытых вакансий пока нет.</p>'}`}
Object.assign(VIEW,{pilot(){
 const u=U(),s=PV.sum;
 if(!PV.vac&&!PV.err){setTimeout(pvLoad);return head(MENU.pilot,'Загрузка…')+'<p class="mu">Загружаем данные с сервера…</p>'}
 const err=PV.err?`<div class="note">${esc(PV.err)} <button class="gh sm" data-pv="reload">Повторить</button></div>`:'';
 const adm=u.admin?'<div class="note ok">Вы администратор пилота. <a href="admin.html">Открыть панель администратора</a>: подтверждение учётных записей и журнал аудита.</div>':'';
 if(u.lv==='ind'&&!u.admin)return head('Вакансии пилота','Реальные вакансии организаций — участников пилота')+err+adm+pvVacs();
 if(!s)return head('Данные пилота','')+err+adm;
 const sc=s.scope==='republic'?'Республика Казахстан':s.scope.region?regName(s.scope.region):orgName(s.scope.org);
 const t=s.total;
 let h=head('Данные пилота',sc+' · реальные данные, внесённые организациями-участниками')+err+adm+
 `<div class="tiles">${tile('Сотрудников в реестре',N(t.n),'без уволенных')}${tile('Занято ставок',N(t.rates,2),'')}${tile('Открытых вакансий',N(s.vacancies.n),N(s.vacancies.rates,2)+' ставки')}
 ${tile('Сертификат истекает за 90 дней',N(s.cert.soon),'нужно продление',s.cert.soon>0)}${tile('Сертификат просрочен',N(s.cert.expired),'',s.cert.expired>0)}${tile('Пенсионного возраста',N(t.pens),t.n?P(t.pens/t.n)+' штата':'',t.n&&t.pens/t.n>.2)}</div>`;
 if(!t.n)h+=`<div class="note">В реестре пока нет сотрудников. ${s.canEdit?'Добавьте их вручную ниже или загрузите таблицей (CSV из Excel).':'Их вносят кадровые службы пилотных организаций.'}</div>`;
 h+=`<div class="two"><div class="card"><h3>По специальностям</h3>${s.bySp.length?`<div class="scroll"><table><thead><tr><th>Специальность</th><th>Человек</th><th>Ставок</th></tr></thead><tbody>${s.bySp.map(r=>`<tr><td>${esc(r.sp)}</td><td>${N(r.n)}</td><td>${N(r.rates,2)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mu">Нет данных</p>'}</div>
 ${s.scope.org?'':`<div class="card"><h3>По организациям</h3>${s.byOrg.length?`<div class="scroll"><table><thead><tr><th>Организация</th><th>Человек</th></tr></thead><tbody>${s.byOrg.map(r=>`<tr><td>${esc(orgName(r.org))}<br><span class="mu">${esc(regName(r.region))}</span></td><td>${N(r.n)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mu">Нет данных</p>'}</div>`}</div>`;
 if(s.canEdit)h+=`<h2>Кадровый реестр организации</h2>${pvEmpForm(PV.edit)}<div class="card"><h3>Загрузить штат таблицей</h3><p class="mu">Сохраните таблицу Excel как «CSV (разделитель — точка с запятой)». Столбцы: ФИО; ИИН; Специальность; Должность; Ставка; Категория; Год рождения; Дата приёма; Сертификат до; Статус. Сотрудники с тем же ИИН обновятся.</p><div class="row"><button class="gh sm" data-pv="tpl">Скачать шаблон</button><label class="gh sm upl" for="pv-csv" style="display:inline-flex;align-items:center">Выбрать файл CSV</label><input type="file" id="pv-csv" accept=".csv,text/csv" hidden></div><div id="pv-imp" class="mu"></div></div>`;
 else if(s.personal)h+=`<h2>Кадровый реестр</h2>`;
 if(s.personal){const E=PV.emp||[];
  h+=`<div class="card"><div class="row" style="justify-content:space-between"><input id="pv-q" placeholder="Поиск по ФИО, специальности, должности" value="${esc(PV.q)}" style="max-width:420px"><div class="row"><button class="gh sm" data-pv="find">Найти</button><button class="gh sm" data-pv="csv">Выгрузить CSV</button></div></div>
  ${E.length?`<div class="scroll" style="margin-top:12px"><table class="stack"><thead><tr><th>ФИО</th><th>ИИН</th><th>Специальность, должность</th><th>Ставка</th><th>Категория</th><th>Сертификат до</th><th>Статус</th>${s.scope.org?'':'<th>Организация</th>'}${s.canEdit?'<th></th>':''}</tr></thead><tbody>${E.map(e=>{const cu=e.cert_until&&new Date(e.cert_until),bad=cu&&cu<new Date(),soon=cu&&!bad&&cu-new Date()<90*864e5;
   return`<tr><td><b>${esc(e.fio)}</b></td><td>${esc(e.iin||'')}</td><td>${esc(e.sp)}${e.position?'<br><span class="mu">'+esc(e.position)+'</span>':''}</td><td>${N(e.rate,2)}</td><td>${esc(e.category||'')}</td><td>${cu?`<span class="${bad||soon?'pill':''}">${dmy(cu)}${bad?' · просрочен':soon?' · скоро':''}</span>`:''}</td><td>${esc(e.status)}</td>${s.scope.org?'':`<td>${esc(orgName(e.org))}</td>`}${s.canEdit?`<td><div class="row"><button class="gh sm" data-pv="edit" data-id="${e.id}">Изменить</button><button class="gh sm" data-pv="del" data-id="${e.id}">Удалить</button></div></td>`:''}</tr>`}).join('')}</tbody></table></div>`:`<p class="mu" style="margin-top:12px">${PV.q?'Ничего не найдено':'Записей нет'}</p>`}</div>`}
 else h+='<div class="note">Персональные записи реестра доступны кадровым службам организаций и органам здравоохранения. Вам показана только сводка.</div>';
 return h+pvVacs();
}});
const dl=(name,text)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/csv;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
const csvCell=v=>{v=String(v??'');return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-pv]');if(!b)return;const k=b.dataset.pv,id=b.dataset.id;
 try{
 if(k==='reload'){PV.vac=null;PV.err=null;render(true)}
 if(k==='find'){PV.q=$('pv-q').value.trim();await pvLoad()}
 if(k==='edit'){PV.edit=PV.emp.find(x=>x.id===id);render(true);$('pe-fio')?.focus();$('pe-f')?.scrollIntoView({block:'center'})}
 if(k==='cancel'){PV.edit=null;render(true)}
 if(k==='del'){const x=PV.emp.find(x=>x.id===id);if(!confirm('Удалить из реестра: '+x.fio+'?'))return;await DS.api('/api/pilot/employees/'+id,{method:'DELETE'});toast('Удалено');await pvLoad()}
 if(k==='tpl')dl('densau-shtat-shablon.csv','ФИО;ИИН;Специальность;Должность;Ставка;Категория;Год рождения;Дата приёма;Сертификат до;Статус\nСапарова Айгуль Кайратовна;;Терапия;Врач-терапевт участковый;1;первая;1988;01.09.2015;15.06.2027;работает\n');
 if(k==='csv'){const E=PV.emp||[];dl('densau-reestr.csv','ФИО;ИИН;Специальность;Должность;Ставка;Категория;Год рождения;Дата приёма;Сертификат до;Статус;Организация\n'+E.map(e=>[e.fio,e.iin,e.sp,e.position,e.rate,e.category,e.birth_year,dmy(e.hire_date),dmy(e.cert_until),e.status,orgName(e.org)].map(csvCell).join(';')).join('\n'));log('Выгрузка кадрового реестра пилота')}
 if(k==='apply'){const m=prompt('Сообщение работодателю (необязательно): опыт, когда готовы выйти');if(m===null)return;await DS.api('/api/pilot/vacancies/'+id+'/apply',{method:'POST',body:{message:m}});toast('Отклик отправлен');await pvLoad()}
 if(k==='close'){if(!confirm('Закрыть вакансию?'))return;await DS.api('/api/pilot/vacancies/'+id+'/close',{method:'POST'});await pvLoad()}
 if(k==='apps'){if(PV.apps[id]){delete PV.apps[id];render(true);return}PV.apps[id]=await DS.api('/api/pilot/vacancies/'+id+'/applications');render(true)}
 }catch(er){toast(er.message)}
});
document.addEventListener('keydown',e=>{if(e.target.id==='pv-q'&&e.key==='Enter'){e.preventDefault();document.querySelector('[data-pv=find]')?.click()}});
document.addEventListener('submit',async e=>{
 if(e.target.id==='pe-f'){e.preventDefault();const f=e.target,v=n=>$('pe-'+n).value;const body={fio:v('fio'),iin:v('iin'),sp:v('sp'),position:v('position'),rate:v('rate'),category:v('category'),birth_year:v('birth_year'),hire_date:v('hire_date'),cert_until:v('cert_until'),status:v('status')};
  try{if(f.dataset.id)await DS.api('/api/pilot/employees/'+f.dataset.id,{method:'PUT',body});else await DS.api('/api/pilot/employees',{method:'POST',body});toast('Сохранено');PV.edit=null;await pvLoad()}catch(er){toast(er.message)}}
 if(e.target.id==='pv-vf'){e.preventDefault();try{await DS.api('/api/pilot/vacancies',{method:'POST',body:{title:$('pv-vt').value,sp:$('pv-vs').value,rate:$('pv-vr').value.replace(',','.'),salary:$('pv-vz').value.replace(/\D/g,''),note:$('pv-vn').value}});toast('Вакансия опубликована');await pvLoad()}catch(er){toast(er.message)}}
});
document.addEventListener('change',async e=>{if(e.target.id!=='pv-csv'||!e.target.files[0])return;const f=e.target.files[0];
 let txt=await f.text();if(txt.includes('\uFFFD')){txt=new TextDecoder('windows-1251').decode(await f.arrayBuffer())}
 try{const r=await DS.api('/api/pilot/employees/import',{method:'POST',body:txt,headers:{'content-type':'text/csv'}});
  await pvLoad();$('pv-imp').innerHTML=`Добавлено: ${r.added}, обновлено: ${r.updated}.${r.errors.length?'<br>Ошибки:<br>'+r.errors.map(esc).join('<br>'):''}`}catch(er){toast(er.message)}});
addEventListener('hashchange',()=>{if(location.hash==='#pilot'){PV.vac=null;PV.sum=null;PV.emp=null}});
