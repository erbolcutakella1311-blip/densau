
/* ===== отрисовка ===== */
const IC={pilot:'M4 5h16v14H4zM4 10h16M9 10v9M12 3v2M7 14h0M14 14h4M14 17h3',geo:'M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',gos:'M3 21h18M4 10h16M12 3l9 5H3zM6 10v8M10 10v8M14 10v8M18 10v8',exam:'M9 3h6v3H9zM6 5h12v16H6zM9 11l2 2 4-4M9 17h6',duty:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M7 14h3M14 14h3M7 18h3',swap:'M4 8h14l-3-3M20 16H6l3 3',mentor:'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 3-6 6-6M17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM13 20c0-3 2-5 4-5s4 2 4 5',survey:'M5 3h14v18H5zM8 8h2M8 12h2M8 16h2M13 8h3M13 12h3M13 16h3',rating:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z',orgs:'M3 21h18M5 21V7l7-4 7 4v14M10 10h4M12 8v4M9 21v-4h6v4',acc:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6M16 17h6M19 14v6',hr:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M16 4h5M16 8h5M16 12h3',campus:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',adm:'M4 4h12l4 4v12H4zM8 12h8M8 16h5M8 8h4',law:'M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0zM8 21h8',td:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h4M14 18l2 2 3-4',journal:'M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM5 19a2 2 0 0 1 2-2h12M9 7h6M9 11h4',dm:'M4 4h16v12H8l-4 4zM8 9h8M8 12h5',notif:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',photo:'M3 6h18v14H3zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 16l-5-5-9 9',dash:'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',reestr:'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5',supply:'M4 20V10M10 20V4M16 20v-7M22 20H2',fc:'M3 17l6-6 4 4 8-8M15 7h6v6',vac:'M3 8h18v12H3zM8 8V5h8v3M3 13h18',edu:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',ret:'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',kpi:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z',lic:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',ai:'M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z',rep:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',audit:'M12 8v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',feed:'M4 5h16M4 12h16M4 19h10',comm:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5',people:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',prof:'M4 4h16v16H4zM12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 18c1-2 3-3 5-3s4 1 5 3',art:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',bot:'M4 5h16v11H9l-5 4zM9 10h.01M15 10h.01',cab:'M3 6h18v13H3zM8 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 17c.5-1.5 1.5-2 3-2s2.5.5 3 2M14 10h4M14 14h4',career:'M3 20h5v-5h5v-5h5V5h3'};
const ico=k=>`<svg viewBox="0 0 24 24"><path d="${IC[k]||''}"/></svg>`;
function subMap(){const u=U(),has=k=>(MENUS[u.role]||MENUS[u.lv]).includes(k);if(u.lv==='ind'&&u.role!=='stu')return{career:['td','duty','swap'],cab:['survey'],lic:['exam'],vac:['rating']};if(u.role==='stu')return{vac:['rating']};const r={};const par=has('ret')?'ret':null;if(par)r[par]=['survey','rating'];else if(has('vac'))r.vac=['survey','rating'];else if(has('orgs'))r.orgs=['survey','rating'];return r}
const parentOf=id=>{const s=subMap();for(const p in s)if(s[p].includes(id))return p;return null};
const isSub=id=>{const p=parentOf(id);return!!p&&menu().some(x=>x[0]===p)};
function nav(cur){
 const u=U();
 $('nav').innerHTML=`<div class="logo"><span class="mark"><svg viewBox="0 0 20 20"><path d="M8 3h4v5h5v4h-5v5H8v-5H3V8h5z" fill="#fff"/></svg></span><span>Денсау<small>медики Казахстана</small></span></div><div class="lvl">${esc(ROLE[u.role].split(' · ')[1])}${u.sub?'<br>Роль: '+esc((u.role==='uni'?SUBU:SUBR)[u.sub]):''}</div>`+menu().map(([id,t],i,a)=>{const g=grpOf(id),pg=i?grpOf(a[i-1][0]):'';return(g!==pg?`<div class="grp">${g}</div>`:'')+`<a href="#${id}" class="${id===cur?'cur':''}${isSub(id)?' sub':''}">${ico(id)}<span class="l">${t}</span>${(()=>{const n=id==='ai'?aiRecs(scopeF()).filter(r=>!S.ai[r.id]).length:id==='dm'?unreadDm():id==='notif'?unreadN():id==='people'?S.soc.req.length:0;return n?`<span class="badge">${n}</span>`:''})()}</a>`}).join('')+
 `<div class="me"><b>${esc(u.n)}</b><br>${u.edu?esc(EID[u.edu].n):u.org?esc(OID[u.org].name):u.reg?esc(RID[u.reg].name):'Республиканский уровень'}<br><button id="out">Выйти</button></div>`;
 $('out').addEventListener('click',logout);
 {S.grpOpen??={};const nv=$('nav'),cg=grpOf(cur);let box=null;for(const el of [...nv.children]){if(el.classList.contains('grp')){const g=el.textContent,open=S.grpOpen[g]??(g===cg||g==='Главное');const id='ng-'+GORD.indexOf(g);const btn=document.createElement('button');btn.type='button';btn.className='grp gtg';btn.dataset.gtg=g;btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-controls',id);btn.innerHTML=`<span>${g}</span><svg viewBox="0 0 24 24"><path d="M8 10l4 4 4-4"/></svg>`;el.replaceWith(btn);box=document.createElement('div');box.className='gbox';box.id=id;box.hidden=!open;btn.after(box);if(!open&&g===cg)btn.classList.add('has-cur');continue}if(box&&(el.tagName==='A'||el.classList.contains('nvp')))box.append(el);else if(el.classList.contains('me'))box=null}}

 {const sm=subMap(),pc=parentOf(cur);S.navOpen??={};for(const p in sm){const pa=$('nav').querySelector(`a[href="#${p}"]`);if(!pa)continue;const kids=sm[p].map(k=>$('nav').querySelector(`a[href="#${k}"]`)).filter(Boolean);if(!kids.length)continue;
  const open=S.navOpen[p]??(pc===p);kids.forEach(k=>k.hidden=!open);const ids=kids.map(k=>k.id||(k.id='nv-'+k.getAttribute('href').slice(1)));
  const w=document.createElement('div');w.className='nvp';pa.replaceWith(w);w.append(pa);const t=document.createElement('button');t.type='button';t.className='nvt';t.dataset.nvt=p;t.setAttribute('aria-expanded',open);t.setAttribute('aria-controls',ids.join(' '));t.setAttribute('aria-label',(open?'Свернуть':'Развернуть')+' подразделы: '+MENU[p]);t.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 10l4 4 4-4"/></svg>';w.append(t);
  if(!open&&kids.some(k=>k.classList.contains('cur')))pa.classList.add('cur')}}

 const mm=menu(),bk=[...new Set([mm[0][0],...['cab','dash','adm','campus'].filter(k=>mm.some(x=>x[0]===k)),'feed','dm','prof'])].filter(k=>mm.some(x=>x[0]===k)).slice(0,4);
 const bdg=id=>{const n=id==='dm'?unreadDm():id==='notif'?unreadN():0;return n?`<span class="badge">${n}</span>`:''};
 $('bbar').innerHTML=bk.map(k=>`<a href="#${k}" class="${k===cur?'cur':''}">${ico(k)}${bdg(k)}<span>${({cab:'Кабинет',dash:'Панель',feed:'Лента',dm:'Сообщения',prof:'Профиль',adm:'Поступление',campus:'Вуз',hr:'Персонал',orgs:'Организации'})[k]||MENU[k]}</span></a>`).join('')+`<button type="button" id="bmore" aria-label="Все разделы"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Ещё</span></button>`;
 $('mtitle').textContent=(mm.find(x=>x[0]===cur)||[0,'Денсау'])[1];
 $('mnotif').innerHTML=`<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/></svg>`+bdg('notif');
 $('mnotif').hidden=!mm.some(x=>x[0]==='notif');
}
function drawer(o){$('nav').classList.toggle('open',o);$('scrim').classList.toggle('on',o);$('mburg').setAttribute('aria-expanded',o);if(o)$('nav').querySelector('a.cur,a')?.focus()}
document.addEventListener('click',e=>{const t=e.target.closest('#mburg,#bmore,#scrim,#mnotif,nav a');if(!t)return;if(t.id==='mburg'||t.id==='bmore')drawer(true);else if(t.id==='scrim')drawer(false);else if(t.id==='mnotif'){location.hash='notif'}else drawer(false)});
document.addEventListener('click',e=>{const t=e.target.closest('[data-nvt]');if(t){e.preventDefault();e.stopPropagation();const p=t.dataset.nvt;S.navOpen??={};S.navOpen[p]=t.getAttribute('aria-expanded')!=='true';save();nav(location.hash.slice(1)||menu()[0][0]);$('nav').querySelector(`[data-nvt="${p}"]`)?.focus();return}const a=e.target.closest('nav a');if(a){const p=a.getAttribute('href').slice(1);if(subMap()[p]){S.navOpen??={};S.navOpen[p]=true}}},true);

document.addEventListener('click',e=>{const t=e.target.closest('[data-gtg]');if(!t)return;const g=t.dataset.gtg;S.grpOpen??={};S.grpOpen[g]=t.getAttribute('aria-expanded')!=='true';save();nav(curView());$('nav').querySelector(`[data-gtg="${g}"]`)?.focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){drawer(false);$('mburg').focus()}});
function render(keep){
 if(!S.user)return;
 let cur=location.hash.slice(1);const m=menu();if(!m.some(x=>x[0]===cur))cur=m[0][0];
 const y=scrollY,fid=document.activeElement?.id;
 nav(cur);AFTER.length=0;
 const grpP=parentOf(cur)||cur,kids=(subMap()[grpP]||[]).filter(k=>m.some(x=>x[0]===k));const TL={career:'Карьерный путь',cab:'Личный кабинет',vac:'Вакансии',ret:'Удержание и мотивация',orgs:'Медорганизации',survey:'Опросы персонала',rating:'Рейтинг работодателей'};
 const ctabs=kids.length?`<div class="ctabs" role="tablist" aria-label="${esc(MENU[grpP])}">${[grpP,...kids].map(k=>`<a href="#${k}" role="tab" aria-selected="${k===cur}" class="${k===cur?'on':''}">${TL[k]||MENU[k]}</a>`).join('')}</div>`:'';
 $('main').innerHTML=ctabs+VIEW[cur]()+`<p class="foot">${cur==='pilot'?'Пилотная версия «Денсау». Данные этого раздела хранятся на сервере пилота в Республике Казахстан.':'Пилотная версия «Денсау». В этом разделе пока демонстрационные данные: население регионов приблизительное, остальные показатели сгенерированы. Реальные данные пилота — в разделе «Данные пилота».'}</p>`;
 AFTER.forEach(f=>f());VIEW_AFTER[cur]?.();VA_SOC[cur]?.();
 if(keep){scrollTo(0,y);const e=fid&&$(fid);if(e){e.focus();if(e.setSelectionRange&&e.type==='text')e.setSelectionRange(e.value.length,e.value.length)}}else scrollTo(0,0);
}
const ro=new ResizeObserver(()=>AFTER.forEach(f=>f()));ro.observe($('main'));

/* ===== события ===== */
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset.f){S.F[t.dataset.f]=t.dataset.f==='year'?+t.value:t.value;if(t.dataset.f==='reg')S.F.org='all';save();render(true)}
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset.sc){S.scen[t.dataset.sc]=+t.value;save();render(true)}
 if(t.id==='q'){qq=t.value;render(true)}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,tr.click');if(!b)return;const d=b.dataset;
 if(d.map){if(U().lv==='rep'){S.F.reg=S.F.reg===d.map?'all':d.map;S.F.org='all';save();render(true)}return}
 if(d.h){S.H=+d.h;save();render(true)}
 if(b.id==='sc-reset'){S.scen={edu:0,ret:0,emp:0};save();render(true)}
 if(d.vq){vq=d.vq;render(true)}
 if(d.ap){S.apply.push(+d.ap);log('Отклик на вакансию № '+d.ap);toast('Отклик отправлен в кадровую службу');render(true)}
 if(d.cl){const v=[...S.vac,...V0].find(x=>x.id==d.cl);v.closed=true;v.cd=v.days;const sv=S.vac.find(x=>x.id==d.cl);if(!sv){S.closedV=[...(S.closedV||[]),v.id]}log('Вакансия № '+v.id+' отмечена закрытой');toast('Вакансия закрыта');render(true)}
 if(b.id==='nv-add'){const o=OID[$('nv-org').value];const id=1000+S.vac.length+1;S.vac.unshift({id,rid:o.rid,oid:o.id,sp:+$('nv-sp').value,sal:+$('nv-sal').value||0,days:0,closed:false,cd:0,rural:o.rural,perks:$('nv-perk').value.trim()});log('Опубликована вакансия № '+id+': '+SP[+$('nv-sp').value][0]);toast('Вакансия опубликована');vq='open';render(true)}
 if(d.w){const w=W.find(x=>x.id==d.w),full=U().lv==='org';log('Просмотр записи реестра № '+w.id);
  $('wcard').innerHTML=`<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(w.fio)}</h3><button class="gh sm" id="wclose">Закрыть</button></div>
  <dl style="margin-top:10px"><dt>ИИН</dt><dd>${full?w.iin:mask(w.iin)}</dd><dt>Возраст</dt><dd>${w.age}</dd><dt>Должность</dt><dd>${esc(w.pos)}</dd><dt>Место работы</dt><dd>${esc(OID[w.oid].name)}</dd><dt>Стаж</dt><dd>${w.stage} лет</dd><dt>Категория</dt><dd>${w.cat}</dd><dt>Совместительство</dt><dd>${w.sov?'да':'нет'}</dd><dt>Трудовая история</dt><dd>${w.hist.map(h=>h.y+': '+esc(h.t)).join('<br>')}</dd></dl>
  ${w.dup&&!S.ai['m'+Math.min(w.id,w.dup)]?`<div class="note" style="margin-top:12px">Найдена похожая запись № ${w.dup} с тем же ИИН: ${esc(W.find(x=>x.id===w.dup).fio)}, ${esc(OID[W.find(x=>x.id===w.dup).oid].name)}.</div><button class="btn sm" data-merge="${Math.min(w.id,w.dup)}">Объединить записи</button>`:''}</div>`;
  $('wcard').scrollIntoView({behavior:'smooth',block:'nearest'});save();return}
 if(b.id==='wclose'){$('wcard').innerHTML=''}
 if(d.merge){S.ai['m'+d.merge]={s:'ok',u:U().n,t:Date.now()};log('Объединены дублирующиеся записи реестра (№ '+d.merge+')');toast('Записи объединены');render(true)}
 if(d.ai){if(d.s){S.ai[d.ai]={s:d.s,u:U().n,t:Date.now()};log((d.s==='ok'?'Принята':'Отклонена')+' рекомендация ИИ: '+d.ai)}else{delete S.ai[d.ai];log('Рекомендация возвращена на проверку: '+d.ai)}save();render(true)}
 if(d.rep){curRep=+d.rep;log('Сформирован отчёт: '+REPORTS[curRep][0]);save();$('repout').innerHTML=repHtml(curRep);if(innerWidth<980)$('repout').scrollIntoView({behavior:'smooth'})}
 if(b.id==='rep-copy'){navigator.clipboard.writeText($('rep-txt').textContent).then(()=>toast('Текст отчёта скопирован'),()=>toast('Не удалось скопировать, выделите текст вручную'))}
 if(b.id==='me-save'){const m=S.me,iv=$('me-iin').value.trim();if(iv&&!/^\d{12}$/.test(iv)){toast('ИИН должен состоять из 12 цифр');return}
  Object.assign(m,{fio:$('me-fio').value.trim()||m.fio,iin:iv,sp:+$('me-sp').value,cat:$('me-cat').value,stage:+$('me-stage').value||0,edu:$('me-edu').value.trim(),sov:$('me-sov').checked});S.user.n=m.fio;log('Обновлены сведения в личном кабинете');toast('Сведения сохранены');render(true)}
 if(b.id==='nc-add'){const t=$('nc-t').value.trim(),dd=$('nc-d').value;if(!t||!dd){toast('Укажите название и дату');return}S.me.certs.push({t,d:dd});log('Добавлен сертификат: '+t);toast('Сертификат добавлен');render(true)}
});
addEventListener('hashchange',()=>render());

/* применяем сохранённые закрытия демо-вакансий */
(S.closedV||[]).forEach(id=>{const v=V0.find(x=>x.id===id);if(v){v.closed=true;v.cd=v.days}});

/* мини-схема на экране входа */
$('minimap').innerHTML=Array.from({length:30},(_,k)=>{const x=k%6,y=Math.floor(k/6),r=R.find(r=>r.x===x&&r.y===y);if(!r)return'<i></i>';const t=Math.min(1,Math.max(0,(agg({reg:r.id,org:'all',sp:'all'},2026).def-.05)/.3));return`<i style="background:${color(t)}"></i>`}).join('');

if(S.user)enter();else if(DS.pendingUser){pend=DS.pendingUser;login()}
}
