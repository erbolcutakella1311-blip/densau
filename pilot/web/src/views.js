
/* ===== общие элементы ===== */
const MENU={geo:'Картограмма',gos:'Госуслуги',dash:'Аналитическая панель',reestr:'Кадровый реестр',supply:'Кадровая обеспеченность',fc:'Прогноз потребности',vac:'Вакансии и трудоустройство',edu:'Образование и развитие',ret:'Удержание и мотивация',kpi:'KPI управления',ai:'ИИ-рекомендации',rep:'Отчёты',audit:'Журнал аудита',cab:'Личный кабинет',career:'Моя карьера',lic:'Лицензирование',art:'Статьи',bot:'ИИ-ассистент',feed:'Лента',comm:'Сообщества',people:'Друзья',prof:'Моя страница',dm:'Сообщения',notif:'Уведомления',photo:'Фотографии',journal:'Журнал ККСОН',td:'Трудовой договор',orgs:'Медорганизации',acc:'Учётная запись',hr:'Управление персоналом',campus:'Вуз и колледж',adm:'Поступление',law:'Юридическая помощь',duty:'График дежурств',swap:'Биржа замен',mentor:'Наставничество',survey:'Опросы персонала',rating:'Рейтинг работодателей',exam:'Тестирование и экзамены'};
const GRP={campus:'Образование',adm:'Образование',acc:'Учётная запись',journal:'Наука',dm:'Сообщество',notif:'Сообщество',photo:'Сообщество',feed:'Сообщество',comm:'Сообщество',people:'Сообщество',prof:'Сообщество',art:'Сообщество',bot:'Сообщество',cab:'Моя работа',career:'Моя работа'};
const SOC=['prof','feed','dm','people','comm','photo','notif','art','bot'];
const MENUS={rep:['pilot','dash','geo','gos','rep','reestr','supply','fc','orgs','vac','ret','survey','rating','edu','exam','kpi','ai','lic','td','duty','mentor','audit','acc','law',...SOC,'journal'],edu:['pilot','dash','geo','gos','rep','campus','adm','exam','edu','fc','acc','law',...SOC,'journal'],akim:['pilot','dash','geo','gos','rep','supply','orgs','vac','ret','survey','rating','kpi','acc','law',...SOC],reg:['pilot','dash','geo','gos','rep','reestr','supply','fc','orgs','vac','ret','survey','rating','edu','exam','kpi','ai','lic','td','duty','mentor','audit','acc','law',...SOC,'journal'],fund:['pilot','dash','geo','gos','rep','supply','orgs','rating','kpi','acc','law',...SOC],uni:['pilot','campus','geo','gos','rep','adm','exam','vac','edu','mentor','rating','acc','law',...SOC,'journal'],org:['pilot','dash','geo','gos','hr','duty','swap','rep','reestr','supply','vac','ret','survey','rating','fc','edu','exam','kpi','td','lic','mentor','acc','law',...SOC,'journal'],ind:['cab','pilot','survey','gos','geo','career','td','duty','swap','lic','exam','rep','vac','rating','mentor','law',...SOC,'journal'],stu:['adm','pilot','gos','geo','career','exam','rep','vac','rating','mentor','law',...SOC,'journal']};
const SUBK={hr:['pilot','geo','gos','rep','exam','dash','hr','duty','swap','mentor','survey','reestr','supply','vac','edu','ret','td','lic','acc','campus','orgs'],law:['pilot','gos','td','lic','law','acc','reestr','hr'],an:['pilot','geo','gos','rep','exam','dash','survey','rating','supply','fc','orgs','edu','ret','kpi','rep','ai','campus','acc'],adm:['pilot','gos','rep','exam','campus','adm','acc','edu'],car:['pilot','gos','rep','exam','campus','vac','mentor','rating','edu','acc','adm']};
const GORD=['Главное','Работа и карьера','Кадры','Аналитика','Образование','Сообщество','Наука','Помощь и настройки'];
const grpOf=id=>{const u=U(),pers=u.lv==='ind';const p=(typeof parentOf==='function')&&parentOf(id);if(p&&(MENUS[u.role]||MENUS[u.lv]).includes(p))id=p;
 if(['cab','pilot','dash','geo','gos','rep'].includes(id)||(id==='campus'&&u.role==='uni')||(id==='adm'&&['stu','uni'].includes(u.role)))return'Главное';
 if(SOC.includes(id))return'Сообщество';if(id==='journal')return'Наука';if(['acc','law'].includes(id))return'Помощь и настройки';
 if(pers)return'Работа и карьера';
 if(['supply','fc','orgs','kpi','ai','audit'].includes(id))return'Аналитика';
 if(['edu','exam','campus','adm','mentor'].includes(id))return'Образование';
 return'Кадры'};

const menu=()=>{const u=U();let k=MENUS[u.role]||MENUS[u.lv];if(u.sub&&SUBK[u.sub])k=k.filter(x=>SUBK[u.sub].includes(x)||SOC.includes(x)||x==='journal'||x==='law');{const sm=subMap(),kids=Object.values(sm).flat(),out=[];for(const x of k){if(kids.includes(x)&&k.includes(Object.keys(sm).find(p=>sm[p].includes(x))))continue;out.push(x);if(sm[x])for(const c of sm[x])if(k.includes(c))out.push(c)}k=out;const sm2=subMap(),par=x=>Object.keys(sm2).find(p=>sm2[p].includes(x)&&k.includes(p));const gi=x=>GORD.indexOf(grpOf(par(x)||x));k=k.map((x,i)=>[x,i]).sort((a,b)=>gi(a[0])-gi(b[0])||a[1]-b[1]).map(x=>x[0])}return k.map(x=>[x,x==='campus'&&u.role==='edu'?'Вузы и колледжи':x==='campus'?'Моё учебное заведение':MENU[x]])};
const scopeName=F=>F.org!=='all'?OID[F.org].name:F.reg!=='all'?RID[F.reg].name:'Республика Казахстан';
function fbar(o={}){
 const u=U(),F=scopeF();
 const reg=`<div><label for="f-reg">Регион</label><select id="f-reg" data-f="reg" ${u.lv!=='rep'?'disabled':''}><option value="all">Вся республика</option>${R.map(r=>`<option value="${r.id}" ${F.reg===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}</select></div>`;
 const org=`<div><label for="f-org">Медицинская организация</label><select id="f-org" data-f="org" ${u.lv==='org'||F.reg==='all'?'disabled':''}><option value="all">Все организации</option>${F.reg!=='all'?RID[F.reg].orgs.map(x=>`<option value="${x.id}" ${F.org===x.id?'selected':''}>${esc(x.name)}</option>`).join(''):''}</select></div>`;
 const sp=`<div><label for="f-sp">Специальность</label><select id="f-sp" data-f="sp"><option value="all">Все специальности</option>${SP.map((s,i)=>`<option value="${i}" ${String(F.sp)===String(i)?'selected':''}>${esc(s[0])}</option>`).join('')}</select></div>`;
 const yr=o.noYear?'':`<div><label for="f-year">Период</label><select id="f-year" data-f="year">${YEARS.map(y=>`<option ${+F.year===y?'selected':''}>${y}</option>`).join('')}</select></div>`;
 const met=o.metric?`<div><label for="f-metric">Показатель на карте</label><select id="f-metric" data-f="metric">${Object.entries(MET).map(([k,m])=>`<option value="${k}" ${F.metric===k?'selected':''}>${m[0]}</option>`).join('')}</select></div>`:'';
 return`<div class="filters">${reg}${org}${o.noSp?'':sp}${yr}${met}</div>`;
}
const head=(t,sub)=>`<div class="top"><div><h1>${t}</h1><div class="mu">${esc(sub)}</div></div></div>`;
const tile=(l,v,s='',bad=false)=>`<div class="tile ${bad?'bad':''}"><small>${l}</small><b>${v}</b><small>${s}</small></div>`;
const bars=(items,cls='',fmt=x=>N(x))=>{const mx=Math.max(...items.map(i=>i.v),1e-9);return`<div class="bars">${items.map(i=>`<div class="bar ${i.c||cls}"><span>${esc(i.l)}</span><span class="t"><i style="width:${Math.max(0,i.v/mx*100)}%"></i></span><span class="v">${fmt(i.v)}</span></div>`).join('')}</div>`};
const chg=(a,b,good=-1,f=P)=>{const d=a-b;if(Math.abs(d)<1e-9)return'без изменений к 2022';const bad=(d>0)===(good<0);return`<span class="${bad?'up':'dn'}">${d>0?'+':'−'}${f(Math.abs(d))}</span> к 2022`};
const ageRows=a=>{const mid=1-a.young-a.pre;return[{l:'до 35 лет',v:a.young},{l:'35–44',v:mid*.52},{l:'45–54',v:mid*.48},{l:'55–62, предпенсионный',v:a.pre*.68,c:'hot'},{l:'63 и старше',v:a.pre*.32,c:'hot'}]};
const crit=F=>orgsOf(F).map(o=>({o,a:agg({...F,reg:o.rid,org:o.id})})).filter(x=>x.a.def>.25).sort((x,y)=>y.a.def-x.a.def);
const mask=s=>s?s.slice(0,4)+'••••••'+s.slice(10):'—';
const AFTER=[];

function mapHtml(F,metric,valF){
 const m=MET[metric],vals=R.map(r=>valF?valF(r):m[1](regF(r,F))),lo=Math.min(...vals),hi=Math.max(...vals);
 const cells=R.map((r,i)=>{let t=(vals[i]-lo)/((hi-lo)||1);if(m[3]<0)t=1-t;const sel=F.reg===r.id;return`<button style="grid-column:${r.x+1};grid-row:${r.y+1};background:${color(t)};color:${ink(t)}" class="${sel?'sel':''}" data-map="${r.id}" aria-label="${esc(r.name)}: ${m[2](vals[i])}">${esc(r.short)}<b>${m[2](vals[i])}</b></button>`}).join('');
 return`<div class="scroll"><div class="map">${cells}</div></div><div class="scale"><span>${m[3]<0?'выше':'ниже'}</span><i style="background:linear-gradient(90deg,${color(0)},${color(1)})"></i><span>${m[3]<0?'ниже':'выше'}: ${esc(m[0].toLowerCase())}</span></div><p class="mu">Схема регионов (не в масштабе). ${U().lv==='rep'?'Нажмите на регион, чтобы выбрать его.':''}</p>`;
}
function lineChart(id,xs,series,fy){
 AFTER.push(()=>{const el=$(id);if(!el)return;const W=el.clientWidth||600,H=250,pl=58,pr=14,pt=26,pb=28;
  const all=series.flatMap(s=>s.v);let lo=Math.min(...all),hi=Math.max(...all);const pd=(hi-lo)*.15||1;lo-=pd;hi+=pd;
  const X=i=>pl+(W-pl-pr)*i/(xs.length-1),Y=v=>pt+(H-pt-pb)*(1-(v-lo)/(hi-lo));
  let s=`<svg width="${W}" height="${H}" role="img" aria-label="${esc(series.map(x=>x.n).join(', '))}">`;
  for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3;s+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end">${fy(v)}</text>`}
  const step=Math.ceil(xs.length/Math.max(2,Math.floor((W-pl)/56)));
  xs.forEach((x,i)=>{if(i%step===0||i===xs.length-1)s+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${x}</text>`});
  const ends=series.map(se=>Y(se.v[se.v.length-1]));
  series.forEach((se,j)=>{const l=se.v.length-1,y=ends[j],other=ends[1-j],dy=series.length>1&&other!==undefined?(y<=other?-10:20):-10;
   s+=`<polyline fill="none" stroke="${se.c}" stroke-width="2.5" ${se.d?'stroke-dasharray="6 5"':''} points="${se.v.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/><circle cx="${X(l)}" cy="${y}" r="4" fill="${se.c}"/><text class="lb" x="${X(l)-4}" y="${y+dy}" text-anchor="end" style="fill:${se.c}">${esc(se.n)}: ${fy(se.v[l])}</text>`});
  el.innerHTML=s+'</svg>'});
 return`<div class="chart" id="${id}"></div>`;
}

/* ===== разделы ===== */
const VIEW={
dash(){
 const F=scopeF(),a=agg(F),b=agg(F,2022),cr=crit(F);
 const spRows=SP.map((s,i)=>({l:s[0],v:agg({...F,sp:i}).def,c:'hot'})).sort((x,y)=>y.v-x.v);
 const dyn=YEARS.map(y=>agg(F,y));
 const rank=R.map(r=>({l:r.short,v:MET[F.metric][1](regF(r,F))})).sort((x,y)=>MET[F.metric][3]<0?x.v-y.v:y.v-x.v);
 return head('Аналитическая панель',scopeName(F)+' · '+F.year)+fbar({metric:true})+
 `<div class="tiles">${tile('Врачей на 10 000 населения',a.pop?N(a.d10,1):'—',a.pop?chg(a.d10,b.d10,1,x=>N(x,1)):'на уровне организации не считается')}
 ${tile('Средний медперсонал на 10 000',a.n10?N(a.n10,1):'—',F.sp!=='all'?'только по всем специальностям':a.pop?chg(a.n10,b.n10,1,x=>N(x,1)):'')}
 ${tile('Дефицит специалистов',N(a.gap),P(a.def)+' от штата · '+chg(a.def,b.def),a.def>.2)}
 ${tile('Вакантные ставки',N(a.vac),'укомплектованность '+P(a.staff))}
 ${tile('Коэффициент совместительства',N(a.k,2),a.k>1.15?'признак скрытого дефицита':'в пределах нормы',a.k>1.15)}
 ${tile('Организации с критическим дефицитом',cr.length,'дефицит выше 25%',cr.length>0)}</div>
 <div class="two"><div class="card"><h3>${esc(MET[F.metric][0])} по регионам</h3>${mapHtml(F,F.metric)}</div>
 <div class="card"><h3>Рейтинг регионов</h3>${bars(rank.slice(0,20),'hot',MET[F.metric][2])}</div></div>
 <div class="two"><div class="card"><h3>Динамика: штат и физические лица</h3>${lineChart('ch-dyn',YEARS,[{n:'Штатные ставки',v:dyn.map(d=>d.pos),c:'var(--soft)'},{n:'Физические лица',v:dyn.map(d=>d.phys),c:'var(--acc)'}],x=>N(x))}</div>
 <div class="card"><h3>Возрастная структура</h3>${bars(ageRows(a),'',P)}<p class="mu" style="margin-top:10px">Предпенсионный и пенсионный возраст: ${P(a.pre)} работников.</p></div></div>
 <div class="two"><div class="card"><h3>Дефицит по специальностям</h3>${bars(spRows,'hot',P)}</div>
 <div class="card"><h3>Критический дефицит</h3>${cr.length?`<table class="stack"><thead><tr><th>Организация</th><th class="n">Дефицит</th><th class="n">Вакансий</th></tr></thead><tbody>${cr.slice(0,8).map(x=>`<tr><td>${esc(x.o.name)}</td><td class="n bd">${P(x.a.def)}</td><td class="n">${N(x.a.vac)}</td></tr>`).join('')}</tbody></table>${cr.length>8?`<p class="mu">И ещё ${cr.length-8}.</p>`:''}`:'<p>Организаций с дефицитом выше 25% нет.</p>'}</div></div>`;
},
reestr(){
 const u=U(),F=scopeF();
 if(u.lv==='rep'){
  const a=agg(F),sp=SP.map((s,i)=>({l:s[0],v:agg({...F,sp:i}).phys})).sort((x,y)=>y.v-x.v),dups=W.filter(w=>w.dup&&w.id<w.dup&&!S.ai['m'+w.id]);
  const cats=CAT.map(c=>({l:c,v:W.filter(w=>w.cat===c).length/W.length}));
  return head('Кадровый реестр','Агрегированные сведения · '+scopeName(F))+`<div class="note">На республиканском уровне персональные данные скрыты: доступны только обезличенные сводные показатели.</div>`+fbar()+
  `<div class="tiles">${tile('Врачей в реестре (физ. лица)',N(a.phys))}${tile('Средний медицинский персонал',N(a.nph))}${tile('Работают по совместительству',P(W.filter(w=>w.sov).length/W.length,0),'по выборке записей')}${tile('Возможные дубли записей',dups.length,'проверяются регионами',dups.length>0)}</div>
  <div class="two"><div class="card"><h3>Врачи по специальностям</h3>${bars(sp)}</div><div class="card"><h3>Возрастная структура</h3>${bars(ageRows(a),'',P)}<h3 style="margin-top:20px">Квалификационные категории</h3>${bars(cats,'cool',P)}</div></div>`;
 }
 const list=W.filter(w=>w.rid===F.reg&&(u.lv!=='org'||w.oid===F.org)&&(F.sp==='all'||w.sp==+F.sp)&&(!qq||(w.fio+w.iin+SP[w.sp][0]).toLowerCase().includes(qq.toLowerCase())));
 const full=u.lv==='org';
 return head('Кадровый реестр',scopeName(F))+`<div class="note">${full?'Кадровая служба видит полные данные сотрудников своей организации.':'На региональном уровне ИИН маскируется. Полные данные доступны кадровой службе организации.'} Все просмотры записей фиксируются в журнале аудита.</div>`+fbar({noYear:true})+
 `<label for="q">Поиск по ФИО, ИИН или специальности</label><input id="q" value="${esc(qq)}" style="margin-bottom:14px">
 <div class="scroll"><table class="stack"><thead><tr><th>ФИО</th><th>ИИН</th><th>Специальность</th><th>Место работы</th><th class="n">Стаж</th><th>Категория</th><th>Сертификат до</th><th>Отметки</th></tr></thead><tbody>
 ${list.map(w=>{const exp=(w.cert-NOW)/864e5;return`<tr class="click" data-w="${w.id}"><td>${esc(w.fio)}</td><td>${full?w.iin:mask(w.iin)}</td><td>${esc(SP[w.sp][0])}</td><td>${esc(OID[w.oid].name)}</td><td class="n">${w.stage}</td><td>${w.cat}</td><td class="${exp<0?'bd':exp<90?'bd':''}">${w.cert.toLocaleDateString('ru-RU')}</td><td>${w.dup&&!S.ai['m'+Math.min(w.id,w.dup)]?'<span class="pill r">Возможный дубль</span> ':''}${w.sov?'<span class="pill">Совместитель</span> ':''}${w.mis?'<span class="pill r">Несоответствие должности</span>':''}</td></tr>`}).join('')||'<tr><td colspan="8">Записей не найдено.</td></tr>'}
 </tbody></table></div><div id="wcard"></div><p class="mu">Показана демо-выборка записей реестра.</p>`;
},
supply(){
 const u=U(),F=scopeF(),a=agg(F);
 const units=F.reg==='all'?R.map(r=>({n:r.name,a:agg(regF(r,F))})):(F.org==='all'?RID[F.reg].orgs:[OID[F.org]]).map(o=>({n:o.name,a:agg({...F,org:o.id}),rural:o.rural}));
 const rs=regsOf(F).filter(r=>!r.city);const rurD=rs.length?sum(rs,r=>agg(regF(r,F)).d10*r.rurDoc*r.pop)/sum(rs,r=>r.pop):0;
 return head('Кадровая обеспеченность',scopeName(F)+' · '+F.year)+fbar()+
 `<div class="tiles">${tile('Штатные ставки',N(a.pos))}${tile('Занятые ставки',N(a.filled),'укомплектованность '+P(a.staff))}${tile('Вакантные ставки',N(a.vac),'',a.vac/a.pos>.15)}${tile('Физические лица',N(a.phys))}${tile('Коэффициент совместительства',N(a.k,2),'',a.k>1.15)}${tile('Дефицит',N(a.gap),P(a.def),a.def>.2)}</div>
 <div class="card"><h3>${F.reg==='all'?'По регионам':'По медицинским организациям'}</h3><div class="scroll"><table><thead><tr><th>${F.reg==='all'?'Регион':'Организация'}</th><th class="n">Штат</th><th class="n">Занято</th><th class="n">Вакантно</th><th class="n">Физ. лица</th><th class="n">Совмест.</th><th class="n">Врачей на 10 тыс.</th><th class="n">СМП на 10 тыс.</th><th class="n">Дефицит</th></tr></thead><tbody>
 ${units.sort((x,y)=>y.a.def-x.a.def).map(x=>`<tr><td>${esc(x.n)}${x.a.def>.25?' <span class="pill r">Критический</span>':''}${x.rural?' <span class="pill">Село</span>':''}</td><td class="n">${N(x.a.pos)}</td><td class="n">${N(x.a.filled)}</td><td class="n">${N(x.a.vac)}</td><td class="n">${N(x.a.phys)}</td><td class="n ${x.a.k>1.15?'bd':''}">${N(x.a.k,2)}</td><td class="n">${x.a.pop?N(x.a.d10,1):'—'}</td><td class="n">${x.a.n10?N(x.a.n10,1):'—'}</td><td class="n ${x.a.def>.25?'bd':''}">${P(x.a.def)}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="two"><div class="card"><h3>Обеспеченность по специальностям, врачей на 10 000</h3>${a.pop?bars(SP.map((s,i)=>({l:s[0],v:agg({...F,sp:i}).d10,c:'cool'})),'',x=>N(x,2)):'<p>На уровне организации показатель на 10 000 населения не рассчитывается.</p>'}</div>
 <div class="card"><h3>Сельская местность</h3>${rs.length&&a.pop?`<dl><dt>Доля сельского населения</dt><dd>${P(sum(rs,r=>r.rural*r.pop)/sum(regsOf(F),r=>r.pop))}</dd><dt>Врачей на 10 000, село</dt><dd class="bd">${N(rurD,1)}</dd><dt>Врачей на 10 000, в среднем</dt><dd>${N(a.d10,1)}</dd></dl><p class="mu" style="margin-top:10px">Сельская обеспеченность в ${N(a.d10/rurD,1)} раза ниже средней.</p>`:'<p>В выбранной территории нет сельских районов.</p>'}</div></div>
 <details class="card"><summary>Методика расчёта</summary><p>Дефицит = штатные ставки − физические лица. Укомплектованность = занятые ставки / штатные ставки. Коэффициент совместительства = занятые ставки / физические лица; значение выше 1,15 указывает на скрытый дефицит. Обеспеченность = физические лица × 10 000 / население. Критический дефицит: более 25% штата не закрыто физическими лицами.</p></details>`;
},
fc(){
 const F=scopeF(),H=S.H,f=forecast(F,H),sc=S.scen,xs=Array.from({length:H+1},(_,i)=>2026+i);
 const spF=SP.map((s,i)=>({l:s[0],v:forecast({...F,sp:i},H).def,c:'hot'})).sort((x,y)=>y.v-x.v);
 const retire=f.a.phys*f.a.pre*Math.min(1,H/8);
 return head('Прогноз кадровой потребности',scopeName(F)+' · горизонт '+H+' лет')+fbar({noYear:true})+
 `<div class="row" style="margin-bottom:16px">${[3,5,10].map(h=>`<button class="${h===H?'btn':'gh'}" data-h="${h}">${h} лет</button>`).join('')}</div>
 <div class="tiles">${tile('Потребность в '+(2026+H),N(f.need[H]),'штатных единиц, +'+P(f.need[H]/f.need[0]-1)+' к 2026')}${tile('Ожидаемое число специалистов',N(f.sup[H]),'физических лиц')}${tile('Прогнозный дефицит',N(f.gap),P(f.def)+' от потребности',f.def>.2)}${tile('Выход на пенсию за период',N(retire),'из предпенсионной группы',true)}</div>
 <div class="two"><div class="card"><h3>Потребность и наличие специалистов</h3>${lineChart('ch-fc',xs,[{n:'Потребность',v:f.need,c:'var(--ink)'},{n:'Специалисты',v:f.sup,c:'var(--acc)'}],x=>N(x))}</div>
 <div class="card"><h3>Сценарное моделирование</h3>
 <label for="sc-edu">Увеличение госзаказа на подготовку</label><div class="sl"><input type="range" id="sc-edu" data-sc="edu" min="0" max="60" step="5" value="${sc.edu}"><output>+${sc.edu}%</output></div>
 <label for="sc-ret">Снижение текучести за счёт мер удержания</label><div class="sl"><input type="range" id="sc-ret" data-sc="ret" min="0" max="60" step="5" value="${sc.ret}"><output>−${sc.ret}%</output></div>
 <label for="sc-emp">Рост трудоустройства выпускников</label><div class="sl"><input type="range" id="sc-emp" data-sc="emp" min="0" max="25" step="5" value="${sc.emp}"><output>+${sc.emp} п.</output></div>
 <p class="mu" style="margin-top:12px">Без мер дефицит в ${2026+H} году: ${P(forecast(F,H,{edu:0,ret:0,emp:0}).def)}. С выбранными мерами: <b>${P(f.def)}</b>.</p><button class="gh sm" id="sc-reset">Сбросить сценарий</button></div></div>
 <div class="two"><div class="card"><h3>Прогнозная карта дефицита, ${2026+H}</h3>${mapHtml(F,'f5',r=>forecast(regF(r,F),H).def).replace('прогноз дефицита через 5 лет','прогнозный дефицит')}</div>
 <div class="card"><h3>Специальности с наибольшим риском дефицита</h3>${bars(spF,'hot',P)}</div></div>
 <details class="card"><summary>Модель прогноза (воспроизводимая)</summary><p>Потребность(t+1) = потребность(t) × (1 + рост населения ${P(f.a.gr,2)} + рост нагрузки 0,4%). Специалисты(t+1) = специалисты(t) × (1 − выбытие ${P(f.out,2)}) + приток ${N(f.inflow)} в год. Выбытие = доля предпенсионного возраста / 8 + текучесть × 0,2 × (1 − эффект мер удержания). Приток = 5% текущей численности × (1 + рост госзаказа) × доля трудоустройства. Базовый год: 2026. Параметры взвешены по численности населения регионов.</p></details>`;
},
vac(){
 const u=U(),F=u.lv==='ind'?{reg:'all',org:'all',sp:'all'}:scopeF();
 const all=[...S.vac,...V0].filter(v=>(F.reg==='all'||v.rid===F.reg)&&(F.org==='all'||v.oid===F.org)&&(F.sp==='all'||v.sp==+F.sp)&&(vq==='all'||(vq==='rural'?v.rural:vq==='long'?!v.closed&&v.days>90:!v.closed)));
 const base=[...S.vac,...V0].filter(v=>(F.reg==='all'||v.rid===F.reg)&&(F.org==='all'||v.oid===F.org));
 const open=base.filter(v=>!v.closed),cl=base.filter(v=>v.closed);
 const form=(u.lv==='org'||u.lv==='reg')?`<details class="card"><summary>Опубликовать вакансию</summary><div class="filters" style="margin-top:10px;background:none;padding:0">
  <div><label for="nv-org">Организация</label><select id="nv-org">${(u.lv==='org'?[OID[u.org]]:RID[u.reg].orgs).map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join('')}</select></div>
  <div><label for="nv-sp">Специальность</label><select id="nv-sp">${SP.map((s,i)=>`<option value="${i}">${esc(s[0])}</option>`).join('')}</select></div>
  <div><label for="nv-sal">Зарплата, тыс. ₸</label><input id="nv-sal" type="number" value="450" min="0"></div>
  <div><label for="nv-perk">Меры поддержки</label><input id="nv-perk" placeholder="Например, служебное жильё"></div></div><button class="btn" id="nv-add">Опубликовать</button></details>`:'';
 const emp=(F.reg==='all'?R:[RID[F.reg]]).map(r=>({l:r.short,v:r.emp,c:r.emp<.75?'hot':'cool'})).sort((x,y)=>x.v-y.v);
 return head('Вакансии и трудоустройство',u.lv==='ind'?'Единая база вакансий':scopeName(F))+(u.lv==='ind'?'':fbar({noYear:true}))+
 (u.lv==='ind'?'':`<div class="tiles">${tile('Открытых вакансий',open.length)}${tile('Средний срок открытой вакансии',N(open.length?sum(open,v=>v.days)/open.length:0)+' дн.')}${tile('Не закрыты более 90 дней',open.filter(v=>v.days>90).length,'',open.some(v=>v.days>90))}${tile('Средний срок закрытия',N(cl.length?sum(cl,v=>v.cd)/cl.length:0)+' дн.',cl.length+' закрыто')}</div>`)+form+
 `<div class="row" style="margin-bottom:12px">${[['open','Открытые'],['long','Более 90 дней'],['rural','Село'],['all','Все']].map(([k,l])=>`<button class="${vq===k?'btn':'gh'} sm" data-vq="${k}">${l}</button>`).join('')}</div>
 <div class="scroll"><table class="stack"><thead><tr><th>Специальность</th><th>Организация</th><th class="n">Зарплата, тыс. ₸</th><th>Меры поддержки</th><th class="n">Открыта, дн.</th><th>Статус</th></tr></thead><tbody>
 ${all.slice(0,60).map(v=>`<tr><td>${esc(SP[v.sp][0])}${v.rural?' <span class="pill">Село</span>':''}</td><td>${esc(OID[v.oid].name)}</td><td class="n">${N(v.sal)}</td><td>${esc(v.perks)||'—'}</td><td class="n ${!v.closed&&v.days>90?'bd':''}">${v.closed?'—':v.days}</td><td>${v.closed?'<span class="pill o">Закрыта за '+v.cd+' дн.</span>':u.lv==='ind'?(S.apply.includes(v.id)?'<span class="pill o">Отклик отправлен</span>':`<button class="btn sm" data-ap="${v.id}">Откликнуться</button>`):(u.lv!=='rep'&&(u.lv==='org'?v.oid===u.org:true)?`<button class="gh sm" data-cl="${v.id}">Отметить закрытой</button>`:'<span class="pill">Открыта</span>')}</td></tr>`).join('')||'<tr><td colspan="6">Вакансий не найдено.</td></tr>'}</tbody></table></div>`+
 (u.lv==='ind'?'':`<div class="two" style="margin-top:18px"><div class="card"><h3>Трудоустройство выпускников и молодых специалистов</h3>${bars(emp,'',P)}</div><div class="card"><h3>Кадровая мобильность между регионами</h3>${bars(FLOWS.map(x=>({l:RID[x.a].short+' → '+RID[x.b].short,v:x.n})),'',x=>N(x)+' чел.')}<p class="mu" style="margin-top:10px">Основной поток: из сельских регионов в крупные города.</p></div></div>`);
},
edu(){
 const F=scopeF(),rows=SP.map((s,i)=>{const a=agg({...F,sp:i,year:2026});const need=Math.round(a.pos*(a.pre/8+a.turn*.2)+(a.pos-a.phys)/5);const gz=Math.round(need*(.55+((i*37)%70)/100));return{l:s[0],need,gz}}).sort((x,y)=>(x.gz/x.need)-(y.gz/y.need));
 const sc=W.filter(w=>(F.reg==='all'||w.rid===F.reg)&&(F.org==='all'||w.oid===F.org));
 const exp=sc.filter(w=>(w.cert-NOW)/864e5<90).sort((a,b)=>a.cert-b.cert),mis=sc.filter(w=>w.mis);const pd=U().lv!=='rep';
 const a=agg(F,2026),gr=YEARS.map((y,i)=>Math.round(a.phys*.05*(.9+i*.03)));
 return head('Образование и профессиональное развитие',scopeName(F))+fbar({noYear:true,noSp:true})+
 `<div class="tiles">${tile('Выпускников в 2026',N(gr[4]),'вузы и колледжи, медицинские специальности')}${tile('Госзаказ покрывает потребность',P(sum(rows,r=>Math.min(r.gz,r.need))/sum(rows,r=>r.need),0),'в среднем по специальностям')}${tile('Сертификаты истекают в 90 дней',exp.length,'по выборке реестра',exp.length>0)}${tile('Несоответствие квалификации',mis.length,'по выборке реестра',mis.length>0)}</div>
 <div class="card"><h3>Госзаказ и потребность в подготовке, мест в год</h3><p class="mu">Полоса показывает госзаказ, красная отметка показывает потребность.</p><div class="bars">${(()=>{const mx=Math.max(...rows.flatMap(r=>[r.need,r.gz]));return rows.map(r=>`<div class="bar bar2 ${r.gz<r.need?'hot':'cool'}"><span>${esc(r.l)}</span><span class="t"><i style="width:${r.gz/mx*100}%"></i><em style="left:${r.need/mx*100}%"></em></span><span class="v">${N(r.gz)} / ${N(r.need)}</span></div>`).join('')})()}</div></div>
 <div class="two"><div class="card"><h3>Выпускники по годам</h3>${lineChart('ch-gr',YEARS,[{n:'Выпускники',v:gr,c:'var(--ok)'}],x=>N(x))}
 <dl style="margin-top:10px"><dt>Повышение квалификации за год</dt><dd>${N(a.phys*.31)} чел.</dd><dt>Профессиональная переподготовка</dt><dd>${N(a.phys*.024)} чел.</dd><dt>Охват НПР за 5 лет</dt><dd>${P(.86,0)}</dd></dl></div>
 <div class="card"><h3>Сертификаты с истекающим сроком</h3>${exp.length?`<table class="stack"><thead><tr><th>Специалист</th><th>Специальность</th><th>Срок</th></tr></thead><tbody>${exp.slice(0,10).map(w=>`<tr><td>${pd?esc(w.fio):'Запись № '+w.id}</td><td>${esc(SP[w.sp][0])}</td><td class="bd">${w.cert<NOW?'истёк':w.cert.toLocaleDateString('ru-RU')}</td></tr>`).join('')}</tbody></table>`:'<p>Нет сертификатов с истекающим сроком.</p>'}
 ${mis.length?`<h3 style="margin-top:18px">Несоответствие квалификации должности</h3><p>${mis.slice(0,5).map(w=>pd?esc(w.fio):'Запись № '+w.id).join(', ')}${mis.length>5?' и другие':''}</p>`:''}</div></div>`;
},
ret(){
 const F=scopeF(),a=agg(F),rs=F.reg==='all'?R:[RID[F.reg]];
 return head('Удержание и мотивация',scopeName(F))+fbar({noYear:true,noSp:true})+
 `<div class="tiles">${tile('Текучесть кадров',P(a.turn),'за год',a.turn>.1)}${tile('Средняя зарплата врача',N(a.sal)+' тыс. ₸')}${tile('Удовлетворённость работой',N(a.sat,1)+' из 5','опрос персонала',a.sat<3.3)}${tile('Охват стимулирующими выплатами',P(sum(rs,r=>r.stim*r.pop)/sum(rs,r=>r.pop),0))}${tile('Жильё по программам',N(sum(rs,r=>r.house))+' семей','за год')}${tile('Остались в селе через 3 года',P(sum(rs,r=>r.rstay*r.rprog)/sum(rs,r=>r.rprog),0),N(sum(rs,r=>r.rprog))+' участников программы привлечения')}</div>
 <div class="two"><div class="card"><h3>Причины увольнений</h3>${bars(REASONS.map(([l,v])=>({l,v:v/100})),'hot',x=>P(x,0))}</div>
 <div class="card"><h3>Текучесть по регионам</h3>${bars(rs.map(r=>({l:r.short,v:r.turn,c:r.turn>.1?'hot':''})).sort((x,y)=>y.v-x.v),'',P)}</div></div>
 <div class="two"><div class="card"><h3>Заработная плата врачей, тыс. ₸</h3>${bars(rs.map(r=>({l:r.short,v:r.sal,c:'cool'})).sort((x,y)=>y.v-x.v))}</div>
 <div class="card"><h3>Эффективность программы привлечения в село</h3>${bars(rs.filter(r=>!r.city).map(r=>({l:r.short,v:r.rstay,c:r.rstay<.6?'hot':'cool'})).sort((x,y)=>x.v-y.v),'',x=>P(x,0))}<p class="mu" style="margin-top:10px">Доля специалистов, оставшихся в сельской организации через 3 года.</p></div></div>`;
},
kpi(){
 const u=U(),F=scopeF();const byOrg=F.reg!=='all';
 const units=byOrg?(F.org==='all'?RID[F.reg].orgs:[OID[F.org]]).map(o=>({n:o.name,a:agg({...F,org:o.id}),r:RID[o.rid]})):R.map(r=>({n:r.name,a:agg(regF(r,F)),r}));
 const K=[['Укомплектованность',x=>x.a.staff,P,v=>v>=.9],['Дефицит',x=>x.a.def,P,v=>v<=.15],['Текучесть',x=>x.r.turn,P,v=>v<=.1],['Срок закрытия вакансии, дн.',x=>x.r.vdays,N,v=>v<=60],['Врачей на 10 тыс.',x=>x.a.d10,v=>N(v,1),v=>v>=30,1],['Молодые специалисты',x=>x.r.young,P,v=>v>=.25],['Предпенсионный возраст',x=>x.r.pre,P,v=>v<=.2],['Удержание',x=>1-x.r.turn,P,v=>v>=.9]];
 const cols=K.filter(k=>!(k[4]&&byOrg));
 const score=x=>cols.filter(k=>k[3](k[1](x))).length;
 return head('KPI управления кадрами',scopeName(F)+' · '+F.year)+fbar({noSp:true})+
 `<p class="mu">Целевые значения: укомплектованность от 90%, дефицит до 15%, текучесть до 10%, срок закрытия вакансии до 60 дней, врачей от 30 на 10 000, молодых специалистов от 25%, предпенсионного возраста до 20%. Красным отмечены показатели вне цели.</p>
 <div class="scroll card" style="padding:0"><table><thead><tr><th>${byOrg?'Организация':'Регион'}</th>${cols.map(k=>`<th class="n">${k[0]}</th>`).join('')}<th class="n">В норме</th></tr></thead><tbody>
 ${units.sort((x,y)=>score(y)-score(x)).map(x=>`<tr><td>${esc(x.n)}</td>${cols.map(k=>{const v=k[1](x);return`<td class="n ${k[3](v)?'':'bd'}">${k[2](v)}</td>`}).join('')}<td class="n"><b>${score(x)} из ${cols.length}</b></td></tr>`).join('')}</tbody></table></div>`;
},
ai(){
 const F=scopeF(),rs=regsOf(F),recs=aiRecs(F);
 return head('ИИ-рекомендации','Поддержка управленческих решений · '+scopeName(F))+
 `<div class="note">ИИ не принимает кадровые решения. Каждая рекомендация проходит проверку уполномоченным специалистом, решение и его автор фиксируются в журнале аудита. Прогноз рисков строится только на обезличенных агрегированных данных.</div>`+fbar({noYear:true,noSp:true})+
 `<div class="tiles">${tile('Рекомендаций',recs.length)}${tile('Ожидают проверки',recs.filter(r=>!S.ai[r.id]).length,'',true)}${tile('Приняты в работу',recs.filter(r=>S.ai[r.id]?.s==='ok').length)}${tile('Отклонены',recs.filter(r=>S.ai[r.id]?.s==='no').length)}</div>
 <div class="card">${recs.map(r=>{const st=S.ai[r.id];return`<div class="rec"><div class="row"><span class="pill ${r.k==='Риск'?'r':''}">${r.k}</span><span class="mu">Уверенность модели: ${P(r.p,0)}</span></div><h3 style="margin:8px 0 4px">${esc(r.t)}</h3><p>${esc(r.d)}</p><p class="mu">Основание: ${esc(r.b)}</p>
 ${st?`<p><span class="pill ${st.s==='ok'?'o':''}">${st.s==='ok'?'Принята в работу':'Отклонена'}</span> <span class="mu">${esc(st.u)}, ${tstr(new Date(st.t))}</span> <button class="gh sm" data-ai="${r.id}" data-s="">Вернуть на проверку</button></p>`:`<div class="row"><button class="btn sm" data-ai="${r.id}" data-s="ok">Принять в работу</button><button class="gh sm" data-ai="${r.id}" data-s="no">Отклонить</button></div>`}</div>`}).join('')}</div>
 <p class="mu">Чтобы смоделировать последствия решений, откройте <a href="#fc">прогноз потребности</a> и настройте сценарий.</p>`;
},
rep(){
 return head(U().lv==='ind'?'Мои отчёты и справки':'Отчёты',U().lv==='ind'?'Формируются автоматически из ваших данных в платформе':'Формируются автоматически по текущему уровню доступа: '+scopeName(scopeF()))+(curRep!==null&&!repFor(U()).includes(curRep)?(curRep=null,''):'')+
 `<div class="two"><div class="card">${repFor(U()).map((i,n)=>`<div class="rec row" style="justify-content:space-between;flex-wrap:nowrap;gap:10px"><span>${n+1}. ${esc(REPORTS[i][0])}</span><button class="${curRep===i?'btn':'gh'} sm" data-rep="${i}" style="flex:none">Сформировать</button></div>`).join('')}</div>
 <div class="card" id="repout">${curRep!==null?repHtml(curRep):'<p class="mu">Выберите отчёт слева.</p>'}</div></div>`;
},
audit(){
 return head('Журнал аудита','Регистрация действий пользователей')+`<div class="note">Журнал хранит вход и выход, просмотр персональных данных, публикацию вакансий, решения по рекомендациям и формирование отчётов. В прототипе журнал ведётся в этом браузере.</div>
 <div class="scroll"><table class="stack"><thead><tr><th>Время</th><th>Пользователь</th><th>Уровень</th><th>Действие</th></tr></thead><tbody>${S.log.map(l=>`<tr><td>${tstr(new Date(l.t))}</td><td>${esc(l.u)}</td><td>${esc({rep:'Республиканский',reg:'Региональный',org:'Организационный',ind:'Индивидуальный'}[l.r]||'')}</td><td>${esc(l.a)}</td></tr>`).join('')}</tbody></table></div>`;
},
cab(){
 const m=S.me,o=OID[m.oid];
 return head('Личный кабинет',m.fio+' · '+SP[m.sp][0])+
 `<div class="two"><div class="card"><h3>Профессиональные сведения</h3>
 <label for="me-fio">ФИО</label><input id="me-fio" value="${esc(m.fio)}">
 <label for="me-iin">ИИН</label><input id="me-iin" value="${esc(m.iin)}" inputmode="numeric" maxlength="12" placeholder="12 цифр">
 <label for="me-sp">Специальность</label><select id="me-sp">${SP.map((s,i)=>`<option value="${i}" ${i===+m.sp?'selected':''}>${esc(s[0])}</option>`).join('')}</select>
 <label for="me-cat">Квалификационная категория</label><select id="me-cat">${CAT.map(c=>`<option ${c===m.cat?'selected':''}>${c}</option>`).join('')}</select>
 <label for="me-stage">Стаж, лет</label><input id="me-stage" type="number" min="0" value="${m.stage}">
 <label for="me-edu">Образование</label><input id="me-edu" value="${esc(m.edu)}">
 <label class="chk" for="me-sov"><input type="checkbox" id="me-sov" ${m.sov?'checked':''}> Работаю по совместительству</label>
 <button class="btn" id="me-save" style="margin-top:16px">Сохранить</button></div>
 <div><div class="card"><h3>Место работы</h3><p>${esc(o.name)}<br><span class="mu">${esc(RID[o.rid].name)}</span></p></div>
 <div class="card"><h3>Сертификаты</h3>${m.certs.map((c,i)=>{const d=(new Date(c.d)-NOW)/864e5;return`<div class="rec"><b>${esc(c.t)}</b><br>${d<0?'<span class="pill r">Истёк</span>':d<90?'<span class="pill r">Истекает через '+Math.ceil(d)+' дн.</span>':'<span class="pill o">Действует</span>'} <span class="mu">до ${new Date(c.d).toLocaleDateString('ru-RU')}</span></div>`}).join('')}
 <label for="nc-t">Добавить сертификат или курс</label><input id="nc-t" placeholder="Название"><label for="nc-d">Действует до</label><input id="nc-d" type="date"><button class="gh" id="nc-add" style="margin-top:10px">Добавить</button></div>
 <div class="card"><h3>Трудовая история</h3>${m.hist.map(h=>`<div class="rec"><b>${h.y}</b> · ${esc(h.t)}</div>`).join('')}</div></div></div>
 <p class="mu">Ваши данные видят только вы и кадровая служба вашей организации. Региональный и республиканский уровни получают обезличенные сводные данные.</p>`;
}
};
let qq='',vq='open',curRep=null;

/* ===== ИИ ===== */
function aiRecs(F){
 const rs=regsOf(F),out=[];
 const cand=[];for(const r of rs)SP.forEach((s,i)=>{if(i===11)return;const f=forecast({reg:r.id,org:'all',sp:i},5);cand.push({r,i,f})});
 cand.sort((a,b)=>b.f.def-a.f.def).slice(0,3).forEach(({r,i,f})=>out.push({id:'fc-'+r.id+i,k:'Прогноз',p:.78,t:`Увеличить подготовку: ${s0(i)}, ${r.short}`,d:`Через 5 лет дефицит составит ${P(f.def)} (${N(f.gap)} специалистов). Рекомендуется увеличить целевой госзаказ на ${N(Math.max(2,f.gap/5))} мест в год и включить специальность в программу привлечения.`,b:'модуль прогнозирования, горизонт 5 лет'}));
 rs.filter(r=>r.k>1.13).sort((a,b)=>b.k-a.k).slice(0,2).forEach(r=>{const a=agg(regF(r,{sp:'all',year:2026}));out.push({id:'hid-'+r.id,k:'Скрытый дефицит',p:.82,t:`Скрытый дефицит в регионе ${r.short}`,d:`Коэффициент совместительства ${N(a.k,2)}: занятые ставки закрыты меньшим числом людей. Фактически не хватает около ${N(a.filled-a.phys)} физических лиц сверх официальных вакансий.`,b:'кадровый реестр и штатные расписания'})});
 const sp=4,lst=R.map(r=>({r,d:agg({reg:r.id,org:'all',sp,year:2026}).def})).sort((a,b)=>a.d-b.d);const lo=lst[0],hi=lst[lst.length-1];
 if(F.reg==='all'||F.reg===hi.r.id)out.push({id:'mob-'+hi.r.id,k:'Распределение',p:.64,t:`Мобильность: ${s0(sp).toLowerCase()} для региона ${hi.r.short}`,d:`Дефицит в регионе ${hi.r.short} ${P(hi.d)}, в регионе ${lo.r.short} ${P(lo.d)}. Рекомендуется направлять выпускников резидентуры по целевым договорам и предложить временные командировки.`,b:'мониторинг обеспеченности, сравнение регионов'});
 rs.filter(r=>r.turn>.115&&r.sat<3.5).slice(0,2).forEach(r=>out.push({id:'risk-'+r.id,k:'Риск',p:.71,t:`Высокий риск оттока кадров: ${r.short}`,d:`Текучесть ${P(r.turn)} при удовлетворённости ${N(r.sat,1)} из 5. Основные причины по региону: зарплата и нагрузка. Рекомендуется пересмотреть стимулирующие выплаты и нагрузку на участок.`,b:'обезличенные данные о текучести и опросы персонала'}));
 rs.filter(r=>!r.city&&r.rstay<.6).slice(0,2).forEach(r=>out.push({id:'prog-'+r.id,k:'Оценка программы',p:.69,t:`Низкая эффективность программы привлечения в село: ${r.short}`,d:`Через 3 года в селе остаются ${P(r.rstay,0)} участников. Рекомендуется добавить жилищный компонент и наставничество в первые 2 года.`,b:'мониторинг мер социальной поддержки'}));
 return out;
}
const s0=i=>SP[i][0];

/* ===== отчёты ===== */
const REPORTS=[['Национальный отчёт о кадровых ресурсах здравоохранения'],['Региональный отчёт о кадровой обеспеченности'],['Отчёт по дефицитным медицинским специальностям'],['Прогноз потребности в медицинских кадрах'],['Отчёт о движении и текучести кадров'],['Отчёт о трудоустройстве выпускников'],['Отчёт о возрастной структуре персонала'],['Отчёт об эффективности кадровых программ'],['Кадровая обеспеченность сельских медицинских организаций'],['Аналитическая записка для принятия управленческих решений']];
function repText(i){
 if(i>=REPORTS.length-REPX.length){const k=i-(REPORTS.length-REPX.length);return[REPX[k][0].toUpperCase(),'Дата формирования: '+dstr(NOW),'Источник: данные платформы (демо)','',...REPX[k][1]()].join('\n')}
 const F={...scopeF(),sp:'all',year:2026},a=agg(F),f5=forecast(F,5),f10=forecast(F,10),rs=regsOf(F);
 const L=[REPORTS[i][0].toUpperCase(),'Территория: '+scopeName(F),'Дата формирования: '+dstr(NOW),'Источник: демонстрационные данные прототипа',''];
 const top=SP.map((s,k)=>({s:s[0],d:agg({...F,sp:k}).def})).sort((x,y)=>y.d-x.d);
 const worst=R.map(r=>({r,d:agg(regF(r,F)).def})).sort((x,y)=>y.d-x.d);
 const base=[`Штатные ставки: ${N(a.pos)}; занято: ${N(a.filled)} (${P(a.staff)}); физических лиц: ${N(a.phys)}.`,`Дефицит: ${N(a.gap)} специалистов (${P(a.def)}). Коэффициент совместительства: ${N(a.k,2)}.`,a.pop?`Обеспеченность врачами: ${N(a.d10,1)} на 10 000 населения; средним медперсоналом: ${N(a.n10,1)}.`:''];
 const body=[
  ()=>[...base,'',`Регионы с наибольшим дефицитом: ${worst.slice(0,3).map(x=>x.r.short+' ('+P(x.d.valueOf())+')').join(', ')}.`,`Прогноз дефицита: через 5 лет ${P(f5.def)}, через 10 лет ${P(f10.def)}.`],
  ()=>[...base,'',...(F.reg==='all'?worst.map(x=>`${x.r.name}: дефицит ${P(x.d)}`):RID[F.reg].orgs.map(o=>`${o.name}: дефицит ${P(agg({...F,org:o.id}).def)}`))],
  ()=>top.map((x,k)=>`${k+1}. ${x.s}: дефицит ${P(x.d)}`),
  ()=>[3,5,10].map(h=>{const f=forecast(F,h);return`Горизонт ${h} лет (${2026+h}): потребность ${N(f.need[h])}, специалисты ${N(f.sup[h])}, дефицит ${N(f.gap)} (${P(f.def)}).`}).concat(['','Сценарий: госзаказ +'+S.scen.edu+'%, снижение текучести '+S.scen.ret+'%, трудоустройство +'+S.scen.emp+' п.']),
  ()=>[`Текучесть кадров: ${P(a.turn)} в год.`,'Причины увольнений:',...REASONS.map(([l,v])=>`  ${l}: ${v}%`),'',`Межрегиональная мобильность: ${FLOWS.slice(0,3).map(x=>RID[x.a].short+' → '+RID[x.b].short+' ('+x.n+')').join(', ')}.`],
  ()=>rs.map(r=>`${r.name}: трудоустроено ${P(r.emp)} выпускников`),
  ()=>[...ageRows(a).map(r=>`${r.l}: ${P(r.v)}`),'',`Работники предпенсионного и пенсионного возраста: ${P(a.pre)}. Ожидаемый выход на пенсию за 5 лет: ${N(a.phys*a.pre*5/8)} человек.`],
  ()=>[`Стимулирующими выплатами охвачено ${P(sum(rs,r=>r.stim*r.pop)/sum(rs,r=>r.pop),0)} работников.`,`Жильё по программам получили ${N(sum(rs,r=>r.house))} семей.`,`Программа привлечения в село: ${N(sum(rs,r=>r.rprog))} участников, через 3 года остаются ${P(sum(rs,r=>r.rstay*r.rprog)/sum(rs,r=>r.rprog),0)}.`],
  ()=>rs.filter(r=>!r.city).map(r=>`${r.name}: сельское население ${P(r.rural,0)}, врачей на 10 000 на селе ${N(agg(regF(r,F)).d10*r.rurDoc,1)}`).concat(rs.some(r=>!r.city)?[]:['В выбранной территории нет сельских районов.']),
  ()=>{const rec=aiRecs(F);return['Ситуация.',...base,'','Прогноз.',`Без дополнительных мер дефицит через 5 лет составит ${P(forecast(F,5,{edu:0,ret:0,emp:0}).def)}, через 10 лет ${P(forecast(F,10,{edu:0,ret:0,emp:0}).def)}.`,'','Предлагаемые решения (требуют проверки специалистом):',...rec.slice(0,5).map((r,k)=>`${k+1}. ${r.t}. ${r.d}`)]}
 ];
 return L.concat(body[i]().filter(x=>x!==undefined)).join('\n');
}
const repHtml=i=>`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h3 style="margin:0">${esc(REPORTS[i][0])}</h3><button class="gh sm" id="rep-copy">Копировать текст</button></div><div class="rep" id="rep-txt">${esc(repText(i))}</div>`;
