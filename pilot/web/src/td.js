
/* ===== Трудовой договор ===== */
S.td??={my:null,new:[],st:{}};
const dd=d=>new Date(d).toLocaleDateString('ru-RU');
const TDT=['Бессрочный','Срочный'];
const TDS={act:['Действует','o'],sign:['На подписании','r'],exp:['Истекает','r'],end:['Расторгнут','']};
const TD0=W.filter(w=>!w.dup||w.id<w.dup).map(w=>{const h=(w.id*7919)%100;const start=new Date(NOW);start.setFullYear(start.getFullYear()-Math.min(w.stage,Math.floor(h/12)));start.setMonth(h%12,1);
 const fix=h<24,end=fix?new Date(NOW.getTime()+((h*11)%400-40)*864e5):null;
 return{id:'ТД-'+String(2000+w.id),wid:w.id,oid:w.oid,rid:w.rid,pos:w.pos,rate:w.sov?.5:1,sal:Math.round((380+h*3.4)/5)*5,type:fix?1:0,start:start.getTime(),end:end?.getTime()||null,trial:w.stage<1?3:0,sov:w.sov,ds:h%3}});
const tdState=c=>{const o=S.td.st[c.id];if(o)return o;if(c.st)return c.st;if(c.end&&c.end<Date.now())return'end';if(c.end&&c.end-Date.now()<60*864e5)return'exp';return'act'};
const tdAll=()=>[...S.td.new,...TD0];
const tdText=(c,fio,org)=>`ТРУДОВОЙ ДОГОВОР № ${c.id}

г. ${RID[c.rid].short}, ${dd(c.start)}

${org}, далее «Работодатель», и ${fio}, далее «Работник», заключили настоящий договор о нижеследующем.

1. Предмет договора. Работник принимается на должность: ${c.pos}${c.sov?' (по совместительству)':''}, ${N(c.rate,2)} ставки.
2. Вид договора: ${TDT[c.type].toLowerCase()}${c.type?`, до ${dd(c.end)}`:', на неопределённый срок'}. Дата начала работы: ${dd(c.start)}.${c.trial?`\n3. Испытательный срок: ${c.trial} месяца.`:'\n3. Испытательный срок не устанавливается.'}
4. Должностной оклад: ${N(c.sal*1000)} тенге в месяц, а также доплаты и стимулирующие выплаты по положению об оплате труда Работодателя.
5. Режим рабочего времени: по графику отделения, продолжительность рабочего времени не более установленной законодательством для медицинских работников.
6. Ежегодный оплачиваемый трудовой отпуск: 24 календарных дня и дополнительный отпуск в соответствии с законодательством и коллективным договором.
7. Работник обязан иметь действующий сертификат специалиста и проходить повышение квалификации.
8. Права, обязанности и ответственность сторон, а также основания расторжения договора определяются Трудовым кодексом Республики Казахстан.
9. Договор подписывается электронной цифровой подписью сторон и регистрируется в системе учёта трудовых договоров.

Работодатель: ${org}
Работник: ${fio}

Образец документа в прототипе. Перед использованием текст проверяет юрист организации.`;
let tdOpen=null,tdq='',tdf='all';
function tdCard(c,fio,org,canEmp,canOrg){const st=tdState(c),s=TDS[st];
 return`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${c.id} · ${esc(fio)}</h3><span class="pill ${s[1]}">${s[0]}</span></div>
 <dl style="margin-top:12px"><dt>Работодатель</dt><dd>${esc(org)}</dd><dt>Должность</dt><dd>${esc(c.pos)}${c.sov?' · совместительство':''}</dd><dt>Вид договора</dt><dd>${TDT[c.type]}${c.type?' до '+dd(c.end):''}</dd><dt>Дата начала</dt><dd>${dd(c.start)}</dd><dt>Ставка</dt><dd>${N(c.rate,2)}</dd><dt>Оклад</dt><dd>${N(c.sal)} тыс. ₸</dd>${c.trial?`<dt>Испытательный срок</dt><dd>${c.trial} мес.</dd>`:''}</dl>
 ${c.ds?`<h3 style="margin-top:16px">Дополнительные соглашения</h3>${['Повышение оклада в связи с присвоением категории','Изменение графика работы','Перевод в другое отделение'].slice(0,c.ds).map((x,i)=>`<div class="rec">№ ${i+1} · ${x}<br><span class="mu">${dd(c.start+(i+1)*200*864e5)}</span></div>`).join('')}`:''}
 <div class="row" style="margin-top:14px"><button class="gh sm" data-tdtx="${c.id}">${tdOpen===c.id?'Скрыть текст':'Текст договора'}</button>
 ${st==='sign'&&canEmp?`<button class="btn sm" data-tdsign="${c.id}">Подписать ЭЦП</button>`:''}
 ${st==='exp'&&canOrg?`<button class="btn sm" data-tdext="${c.id}">Продлить на год</button>`:''}
 ${(st==='act'||st==='exp')&&canOrg?`<button class="gh sm" data-tdend="${c.id}">Расторгнуть</button>`:''}</div>
 ${tdOpen===c.id?`<div class="rep" id="tdtxt" style="margin-top:12px">${esc(tdText(c,fio,org))}</div><button class="gh sm" id="tdcopy" style="margin-top:8px">Копировать текст</button>`:''}</div>`}
const wFio=c=>c.fio||W.find(w=>w.id===c.wid)?.fio||'Сотрудник';

Object.assign(VIEW,{td(){
 const u=U();
 if(u.lv==='ind'){const m=S.me,o=OID[m.oid];
  if(!S.td.my){const st=new Date(NOW);st.setFullYear(st.getFullYear()-Math.min(m.stage,3));S.td.my=[{id:'ТД-'+(5000+Math.floor(Math.random()*900)),oid:m.oid,rid:o.rid,pos:posName(m.sp),rate:1,sal:520,type:0,start:st.getTime(),end:null,trial:0,sov:false,ds:1},{id:'ТД-'+(6000+Math.floor(Math.random()*900)),oid:RID[o.rid].orgs[(RID[o.rid].orgs.indexOf(o)+1)%4].id,rid:o.rid,pos:posName(m.sp),rate:.25,sal:130,type:1,start:Date.now()-3*864e5,end:Date.now()+365*864e5,trial:0,sov:true,ds:0,st:'sign'}];save()}
  return head('Трудовой договор','Ваши договоры с медицинскими организациями')+`<div class="note">Договоры подписываются электронной цифровой подписью. После подписания сведения передаются в систему учёта трудовых договоров, и ваш трудовой стаж обновляется автоматически.</div>`+
  S.td.my.map(c=>tdCard(c,m.fio,OID[c.oid].name,true,false)).join('');}
 const F=scopeF(),list=tdAll().filter(c=>(F.reg==='all'||c.rid===F.reg)&&(F.org==='all'||c.oid===F.org));
 const cnt=k=>list.filter(c=>tdState(c)===k).length,fixed=list.filter(c=>c.type===1).length;
 const shown=list.filter(c=>(tdf==='all'||tdState(c)===tdf)&&(!tdq||(wFio(c)+c.id+c.pos).toLowerCase().includes(tdq.toLowerCase())));const pd=u.lv==='org';
 const form=pd?`<details class="card" ${S.td.new.length?'':'open'}><summary>Оформить новый трудовой договор</summary><div class="filters" style="margin-top:10px;background:none;border:0;box-shadow:none;padding:0">
  <div><label for="tn-fio">ФИО работника</label><input id="tn-fio" placeholder="Например, Асель Нурланова"></div>
  <div><label for="tn-sp">Должность</label><select id="tn-sp">${SP.map((s,i)=>`<option value="${i}">${esc(posName(i))}</option>`).join('')}<option value="n">Медицинская сестра</option></select></div>
  <div><label for="tn-type">Вид договора</label><select id="tn-type"><option value="0">Бессрочный</option><option value="1">Срочный, 1 год</option></select></div>
  <div><label for="tn-rate">Ставка</label><select id="tn-rate"><option>1</option><option>0.75</option><option>0.5</option><option>0.25</option></select></div>
  <div><label for="tn-sal">Оклад, тыс. ₸</label><input id="tn-sal" type="number" value="450" min="0"></div>
  <div><label for="tn-trial">Испытательный срок</label><select id="tn-trial"><option value="0">Без испытательного срока</option><option value="1">1 месяц</option><option value="3">3 месяца</option></select></div></div>
  <label class="chk" for="tn-sov"><input type="checkbox" id="tn-sov"> По совместительству</label><button class="btn" id="tn-add" style="margin-top:12px">Направить работнику на подписание</button></details>`:'';
 return head('Трудовые договоры',scopeName(F))+(u.lv==='rep'?fbar({noYear:true,noSp:true}):'')+
 `<div class="tiles">${tile('Действующих договоров',N(cnt('act')+cnt('exp')))}${tile('Срочных',P(fixed/Math.max(1,list.length),0),N(fixed)+' договоров')}${tile('Истекают в 60 дней',cnt('exp'),'нужно продлить или закрыть',cnt('exp')>0)}${tile('На подписании',cnt('sign'))}${tile('Совместительство',P(list.filter(c=>c.sov).length/Math.max(1,list.length),0))}</div>`+form+
 `<div class="card"><div class="row" style="margin-bottom:12px">${[['all','Все'],['exp','Истекают'],['sign','На подписании'],['act','Действуют'],['end','Расторгнуты']].map(([k,l])=>`<button class="${tdf===k?'btn':'gh'} sm" data-tdf="${k}">${l}</button>`).join('')}</div>
 <input id="tdq" value="${esc(tdq)}" placeholder="Поиск по ФИО, номеру или должности" aria-label="Поиск договоров" style="margin-bottom:10px">
 <div class="scroll"><table class="stack"><thead><tr><th>Номер</th><th>Работник</th><th>Должность</th>${pd?'':'<th>Организация</th>'}<th>Вид</th><th>Срок</th><th class="n">Ставка</th><th>Статус</th></tr></thead><tbody>
 ${shown.slice(0,80).map(c=>{const s=TDS[tdState(c)];return`<tr class="click" data-tdo="${c.id}"><td>${c.id}</td><td>${pd?esc(wFio(c)):'Работник (данные скрыты)'}</td><td>${esc(c.pos)}</td>${pd?'':`<td>${esc(OID[c.oid].name)}</td>`}<td>${TDT[c.type]}</td><td>${c.end?'до '+dd(c.end):'бессрочно'}</td><td class="n">${N(c.rate,2)}</td><td><span class="pill ${s[1]}">${s[0]}</span></td></tr>`}).join('')||'<tr><td colspan="8">Договоров не найдено.</td></tr>'}</tbody></table></div></div>
 <div id="tdsel">${tdOpen&&!pd?'':''}${(()=>{const c=tdAll().find(x=>x.id===tdOpen&&list.includes(x));return c?tdCard(c,pd?wFio(c):'Работник (данные скрыты)',OID[c.oid].name,false,pd):''})()}</div>
 ${pd?'':'<p class="mu">На региональном и республиканском уровнях персональные данные работников в договорах скрыты.</p>'}<p class="mu">Договоры в прототипе сгенерированы для демонстрации.</p>`;
}});
document.addEventListener('input',e=>{if(e.target.id==='tdq'){tdq=e.target.value;render(true)}});
document.addEventListener('click',e=>{const b=e.target.closest('button,tr[data-tdo]');if(!b)return;const d=b.dataset;
 const find=id=>(S.td.my||[]).find(x=>x.id===id)||tdAll().find(x=>x.id===id);
 if(d.tdo){tdOpen=tdOpen===d.tdo?null:d.tdo;render(true);if(tdOpen)$('tdsel')?.scrollIntoView({behavior:'smooth',block:'nearest'});log('Просмотр трудового договора '+d.tdo)}
 if(d.tdtx){tdOpen=tdOpen===d.tdtx?null:d.tdtx;render(true)}
 if(d.tdf){tdf=d.tdf;render(true)}
 if(b.id==='tdcopy'){navigator.clipboard.writeText($('tdtxt').textContent).then(()=>toast('Текст договора скопирован'),()=>toast('Не удалось скопировать'))}
 if(d.tdsign){const c=find(d.tdsign);c.st=null;delete S.td.st[c.id];S.td.st[c.id]='act';log('Подписан трудовой договор '+c.id+' (ЭЦП)');toast('Договор подписан ЭЦП');render(true)}
 if(d.tdext){const c=find(d.tdext);if(c.end){c.end=Math.max(c.end,Date.now())+365*864e5}const n=S.td.new.find(x=>x.id===c.id);if(!n){S.td.ext={...(S.td.ext||{}),[c.id]:c.end}}S.td.st[c.id]='act';log('Продлён трудовой договор '+c.id);toast('Договор продлён до '+dd(c.end));render(true)}
 if(d.tdend){S.td.st[d.tdend]='end';log('Расторгнут трудовой договор '+d.tdend);toast('Договор расторгнут');render(true)}
 if(b.id==='tn-add'){const fio=$('tn-fio').value.trim();if(!fio){toast('Укажите ФИО работника');return}const o=OID[U().org],sp=$('tn-sp').value,type=+$('tn-type').value;
  const c={id:'ТД-'+(7000+S.td.new.length+1),fio,oid:o.id,rid:o.rid,pos:sp==='n'?'Медицинская сестра':posName(+sp),rate:+$('tn-rate').value,sal:+$('tn-sal').value||0,type,start:Date.now(),end:type?Date.now()+365*864e5:null,trial:+$('tn-trial').value,sov:$('tn-sov').checked,ds:0,st:'sign'};
  S.td.new.unshift(c);log('Оформлен трудовой договор '+c.id+' ('+fio+')');toast('Договор направлен работнику на подписание');tdOpen=c.id;render(true)}
});
Object.entries(S.td.ext||{}).forEach(([id,end])=>{const c=TD0.find(x=>x.id===id);if(c)c.end=end});
