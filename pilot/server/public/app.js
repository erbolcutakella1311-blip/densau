{
/* ===== утилиты ===== */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=(x,d=0)=>Number(x).toLocaleString('ru-RU',{maximumFractionDigits:d,minimumFractionDigits:d});
const P=(x,d=1)=>N(x*100,d)+'%';
let seed=20261220;
const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+(b-a)*rnd();
const pick=a=>a[Math.floor(rnd()*a.length)];
const sum=(a,f=x=>x)=>a.reduce((s,x)=>s+f(x),0);
const NOW=new Date();
const dstr=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
const tstr=d=>d.toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const YEARS=[2022,2023,2024,2025,2026];

/* ===== справочники (население — приблизительное, тыс. чел.) ===== */
const REG=[
 ['zko','Западно-Казахстанская обл.','ЗКО',690,0,0,0,.004],['kos','Костанайская обл.','Костанай',830,2,0,0,-.004],['sko','Северо-Казахстанская обл.','СКО',530,3,0,0,-.008],['pav','Павлодарская обл.','Павлодар',750,4,0,0,-.002],
 ['atr','Атырауская обл.','Атырау',700,0,1,0,.017],['akt','Актюбинская обл.','Актобе',930,1,1,0,.012],['ulu','область Улытау','Улытау',220,2,1,0,.002],['akm','Акмолинская обл.','Акмола',790,3,1,0,.001],['ast','г. Астана','Астана',1430,4,1,1,.04],['vko','Восточно-Казахстанская обл.','ВКО',720,5,1,0,-.003],
 ['man','Мангистауская обл.','Мангистау',760,0,2,0,.025],['kzo','Кызылординская обл.','Кызылорда',830,1,2,0,.012],['kar','Карагандинская обл.','Караганда',1130,3,2,0,-.001],['aba','область Абай','Абай',600,5,2,0,.002],
 ['tur','Туркестанская обл.','Туркестан',2150,2,3,0,.018],['zha','Жамбылская обл.','Жамбыл',1220,3,3,0,.011],['alr','Алматинская обл.','Алм. обл.',1520,4,3,0,.022],['zht','область Жетісу','Жетісу',690,5,3,0,.006],
 ['shy','г. Шымкент','Шымкент',1250,2,4,1,.03],['alm','г. Алматы','Алматы',2280,4,4,1,.025]];
const SP=[['Врач общей практики, терапевт',9],['Педиатр',4.5],['Акушер-гинеколог',3],['Хирург',3],['Анестезиолог-реаниматолог',2],['Кардиолог',1.2],['Невролог',1.3],['Психиатр',.9],['Онколог',.6],['Рентгенолог',1.1],['Фтизиатр',.5],['Врач скорой помощи',2.2]];
const HARD=new Set([4,7,8,10]);
const ORGT=[
 ['Областная многопрофильная больница','Городская многопрофильная больница',1.03,[.10,.05,.15,.40,.35,.35,.35,0,.10,.30,0,.05],'Стационар'],
 ['Городская поликлиника № 1','Городская поликлиника № 1',1,[.30,.25,.20,.08,0,.20,.20,.05,.05,.20,.05,0],'ПМСП'],
 ['Районная больница','Городская поликлиника № 4',.86,[.35,.25,.20,.20,.15,.10,.10,.05,0,.15,.05,.08],'ПМСП и стационар'],
 ['Станция скорой медицинской помощи','Станция скорой медицинской помощи',.97,[0,0,0,0,.05,0,0,0,0,0,0,.85],'Скорая помощь'],
 ['Областной перинатальный центр','Городской перинатальный центр',1,[0,.15,.45,0,.15,0,0,0,0,.05,0,0],'Родовспоможение'],
 ['Областная детская больница','Городская детская больница',1,[0,.30,0,.10,.15,.05,.05,0,0,.05,0,0],'Стационар'],
 ['Онкологический центр','Онкологический центр',.95,[0,0,0,.08,.05,0,0,0,.85,.10,0,0],'Специализированная помощь'],
 ['Центр психического здоровья','Центр психического здоровья',.9,[0,0,0,0,0,0,.05,.90,0,0,0,0],'Специализированная помощь'],
 ['Противотуберкулёзный диспансер','Противотуберкулёзный диспансер',.85,[0,0,0,0,0,0,0,0,0,.05,.95,0],'Специализированная помощь'],
 ['Частная многопрофильная клиника','Частная многопрофильная клиника',1.08,[.25,.10,.15,.14,.10,.30,.25,0,0,.15,0,.02],'Частная']];
const WSUM=SP.map((s,si)=>ORGT.reduce((a,t)=>a+t[3][si],0));
const share=(o,s)=>ORGT[o][3][s]/WSUM[s];
/* вузы и колледжи */
const UNIS=[['ksmu','НАО «Казахский национальный медицинский университет им. С. Д. Асфендиярова»','alm'],['amu','НАО «Медицинский университет Астана»','ast'],['qmu','НАО «Медицинский университет Караганды»','kar'],['zkmu','НАО «Западно-Казахстанский медицинский университет им. М. Оспанова»','akt'],['smu','НАО «Медицинский университет Семей»','aba'],['skma','АО «Южно-Казахстанская медицинская академия»','shy']].map(([id,n,rid])=>({id,n,rid,kind:'Университет'}));
/* ===== генерация демо-данных ===== */
const R=REG.map(([id,name,short,pop,x,y,city,gr])=>{
 const f=city?rr(.94,.98):rr(.85,.94);
 const r={id,name,short,pop,x,y,city,gr,f,k:1+(1-f)*.9+rr(0,.04),rural:city?0:rr(.3,.62),pre:rr(.17,.3),young:rr(.17,.31),turn:rr(.06,.15),vdays:Math.round(rr(35,140)),sat:rr(2.9,4.1),sal:Math.round(rr(390,640)),nr:rr(1.9,2.7),emp:rr(.68,.93),rurDoc:rr(.42,.62),
  house:Math.round(rr(40,420)),stim:rr(.35,.9),rprog:Math.round(rr(30,260)),rstay:rr(.45,.85)};
 r.orgs=ORGT.map((t,o)=>{
  const fac=r.city&&o===2?1:t[2];
  const org={id:r.id+o,name:(r.city?t[1]:t[0])+', '+short,rid:id,rural:!r.city&&o===2,type:t[4],own:o===9?'Частная':'Государственная',sp:[],nu:[]};
  org.sp=SP.map((s,si)=>{
   const base=pop*s[1]*1.6/10*(city?1.15:1)*share(o,si)*rr(.92,1.08);if(!base)return YEARS.map(()=>({pos:0,filled:0,phys:0}));
   const f0=Math.min(.99,f*fac*(HARD.has(si)?.9:1)*rr(.95,1.04)),tr=rr(-.012,.004);
   return YEARS.map((y,yi)=>{const pos=Math.round(base*(1+gr)**(yi-4));const ff=Math.min(.99,f0-tr*(4-yi));const filled=Math.round(pos*ff);return{pos,filled,phys:Math.round(filled/r.k)}});
  });
  org.nu=YEARS.map((y,yi)=>{const pos=Math.round(sum(org.sp,a=>a[yi].pos)*r.nr);const filled=Math.round(pos*Math.min(.99,f*fac+.04));return{pos,filled,phys:Math.round(filled/(1+(r.k-1)*.7))}});
  return org;
 });
 return r;
});
const RID=Object.fromEntries(R.map(r=>[r.id,r]));
const ORGS=R.flatMap(r=>r.orgs);const OID=Object.fromEntries(ORGS.map(o=>[o.id,o]));

/* реестр: демо-выборка записей */
const FN=['Айгерим','Дина','Асель','Жанна','Гульнара','Ольга','Мадина','Елена','Сауле','Алия','Ерлан','Марат','Нурлан','Сергей','Тимур','Даурен','Арман','Бауыржан','Олжас','Дмитрий'];
const LN=['Ахметов','Сейткали','Нурланов','Беков','Ким','Омаров','Абенов','Жумабаев','Исаев','Петров','Сапаров','Касымов','Тулегенов','Мусин','Иванов','Есенов','Байжанов','Куанышев','Смагулов','Ли'];
const CAT=['высшая','первая','вторая','без категории'];
const posName=si=>{const n=SP[si][0];return/^врач/i.test(n)?n:'Врач — '+n.toLowerCase()};
const iin=()=>Array.from({length:12},()=>Math.floor(rnd()*10)).join('');
const W=[];
let i=-1;for(const r0 of R)for(const o0 of r0.orgs)for(let k=0,nk=6+Math.floor(rnd()*7);k<nk;k++){i++;
 const r=r0,o=o0,cand=SP.map((s,k)=>k).filter(k=>o.sp[k][4].pos>0),si=pick(cand);
 const f=FN[Math.floor(rnd()*FN.length)],fem=FN.indexOf(f)<10;let ln=pick(LN);if(fem&&!/(Ли|Ким)$/.test(ln))ln=ln.replace(/(ов|ев|ин)$/,'$1а').replace(/кали$/,'кали');
 const age=Math.round(rr(24,68)),stage=Math.max(0,Math.min(age-24,Math.round(rr(0,age-23))));
 const exp=new Date(NOW);exp.setDate(exp.getDate()+Math.round(rr(-40,1100)));
 W.push({id:i+1,iin:iin(),fio:ln+' '+f,age,sp:si,rid:r.id,oid:o.id,stage,cat:stage<3?'без категории':pick(CAT),pos:posName(si),sov:rnd()<.3,cert:exp,
  mis:rnd()<.05,hist:[{y:2026-stage,t:'Начало работы, '+pick(R).short},{y:2026-Math.min(stage,Math.round(rr(0,6))),t:o.name}]});
}
for(const k of [5,40,77]){const a=W[k],o=pick(RID[a.rid].orgs);W.push({...a,id:W.length+1,fio:a.fio.replace('е','ё'),oid:o.id,sov:true,dup:a.id});a.dup=W.length}

/* вакансии */
const V0=[];
for(let i=0;i<48;i++){const r=pick(R),o=pick(r.orgs),si=pick(SP.map((s,k)=>k).filter(k=>o.sp[k][4].pos>0)),days=Math.round(rr(2,220)),closed=rnd()<.3;
 V0.push({id:i+1,rid:r.id,oid:o.id,sp:si,sal:Math.round(rr(350,800)),days,closed,cd:closed?Math.round(rr(14,days)):0,rural:o.rural,perks:o.rural&&rnd()<.7?'Подъёмные и служебное жильё':(rnd()<.3?'Стимулирующие выплаты':'')});}
const FLOWS=[];for(let i=0;i<6;i++){const a=pick(R.filter(r=>!r.city)),b=pick(R.filter(r=>r.city));FLOWS.push({a:a.id,b:b.id,n:Math.round(rr(40,320))})}
FLOWS.sort((x,y)=>y.n-x.n);
const REASONS=[['Уровень заработной платы',31],['Высокая нагрузка',22],['Переезд в город или другой регион',15],['Выход на пенсию',12],['Жилищные условия',11],['Уход из профессии',9]];

const COLLS=R.map(r=>({id:'col-'+r.id,n:(r.city?'Высший медицинский колледж, ':'Высший медицинский колледж, ')+r.short,rid:r.id,kind:'Колледж'}));
const EDUS=[...UNIS,...COLLS];const EID=Object.fromEntries(EDUS.map(e=>[e.id,e]));


/* ===== состояние ===== */
const KEY='suchr-hhrm-v1';
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.v)S={v:1,user:null,F:{reg:'all',org:'all',sp:'all',year:2026,metric:'def'},H:5,scen:{edu:0,ret:0,emp:0},vac:[],apply:[],ai:{},log:[],me:null};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}DS.sync(S)};
const log=a=>{S.log.unshift({t:Date.now(),u:S.user?.n||'—',r:S.user?.role||'',a});S.log=S.log.slice(0,200);save();DS.log(a)};
let tt;const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)};
const ROLE={rep:'Госорган · Министерство здравоохранения РК',edu:'Госорган · Министерство науки и высшего образования РК',akim:'Госорган · Местный исполнительный орган',reg:'Госорган · Управление здравоохранения',fund:'Квазигоссектор · Фонд социального медицинского страхования',uni:'Образование · Медицинский вуз или колледж',org:'Организация · Медицинская организация',ind:'Личный кабинет · Медицинский работник',stu:'Личный кабинет · Абитуриент или студент'};
const LV={rep:'rep',edu:'rep',fund:'rep',akim:'reg',reg:'reg',uni:'reg',org:'org',ind:'ind',stu:'ind'};
const SUBR={head:'Руководитель',hr:'Кадровая служба',law:'Юрист',an:'Аналитик'};
const SUBU={head:'Ректор или директор',adm:'Приёмная комиссия',car:'Центр карьеры и трудоустройства',law:'Юрист'};
const STU=['Абитуриент','Студент','Интерн','Резидент'];
if(S.user&&!S.user.lv)S.user.lv=LV[S.user.role]||S.user.role;

/* ===== вход ===== */
$('rreg').innerHTML=R.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('');
$('rsp').innerHTML=SP.map((s,i)=>`<option value="${i}">${esc(s[0])}</option>`).join('');
$('redu').innerHTML=`<optgroup label="Университеты">${UNIS.map(u=>`<option value="${u.id}">${esc(u.n)}</option>`).join('')}</optgroup><optgroup label="Колледжи">${COLLS.map(u=>`<option value="${u.id}">${esc(u.n)}</option>`).join('')}</optgroup>`;
$('rstu').innerHTML=STU.map((s,i)=>`<option value="${i}">${s}</option>`).join('');
const fillOrg=()=>{$('rorg').innerHTML=RID[$('rreg').value].orgs.map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join('')};
const fillSub=()=>{const m=$('rrole').value==='uni'?SUBU:SUBR;$('rsub').innerHTML=Object.entries(m).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')};
const regUi=()=>{const r=$('rrole').value;$('rregw').hidden=!['akim','reg','org','ind'].includes(r);$('rorgw').hidden=!(r==='org'||r==='ind');$('rspw').hidden=r!=='ind';$('reduw').hidden=r!=='uni';$('rstuw').hidden=r!=='stu';$('rsubw').hidden=['ind','stu'].includes(r);
 $('rgo').textContent=['ind','stu'].includes(r)?'Регистрация':'Продолжить'};
fillOrg();fillSub();regUi();
$('rreg').addEventListener('change',()=>{fillOrg()});
$('rrole').addEventListener('change',fillSub);
for(const i of['rname','ragree','rrole'])$(i).addEventListener(i==='rname'?'input':'change',regUi);
let pend=null,tk=null,cont='';
const step=n=>{for(const k of[0,1,2,3])$('step'+k).hidden=k!==n;const f={0:'rcontact',1:'rname',2:'rcode',3:'recpok'}[n];setTimeout(()=>$(f)?.focus(),30)};
const busyB=(id,on)=>{const b=$(id);if(b){b.disabled=on;b.setAttribute('aria-busy',on)}};
function canGo(){if($('rname').value.trim().length<3){toast('Введите фамилию и имя');$('rname').focus();return false}if(!$('ragree').checked){toast('Отметьте согласие на обработку персональных данных');$('ragree').focus();return false}return true}
function mkPend(){const role=$('rrole').value,lv=LV[role];const eo=role==='uni'?EID[$('redu').value]:null;
 pend={n:$('rname').value.trim(),role,lv,reg:eo?eo.rid:(lv==='rep'?null:$('rreg').value),org:(role==='org'||role==='ind')?$('rorg').value:null,sp:+$('rsp').value,sub:['ind','stu'].includes(role)?null:$('rsub').value,edu:eo?eo.id:null,stu:role==='stu'?+$('rstu').value:null};return pend}
// Ответ сервера после кода или ЭЦП: либо вход, либо регистрация нового пользователя
function afterAuth(j){if(j.needProfile){tk={ticket:j.ticket,key:j.key};if(j.name)$('rname').value=j.name;regUi();step(1);return}location.reload()}
$('regf').addEventListener('submit',async e=>{e.preventDefault();if(!$('step0').hidden)return sendCode()});
async function sendCode(){cont=$('rcontact').value.trim();if(!cont){toast('Введите email или телефон');$('rcontact').focus();return}
 busyB('rsend',true);try{const j=await DS.api('/api/auth/request',{method:'POST',body:{contact:cont}});
  $('rsent').textContent=(j.to==='email'?'Мы отправили 6-значный код на почту ':'Мы отправили 6-значный код по SMS на номер ')+cont+'. Он действует 10 минут.';
  $('rdev').hidden=!j.devCode;$('rdev').textContent=j.devCode?'Тестовый режим сервера: код '+j.devCode:'';$('rcode').value='';step(2)}
 catch(er){toast(er.message)}finally{busyB('rsend',false)}}
$('rgo2').addEventListener('click',async()=>{const code=$('rcode').value.replace(/\D/g,'');if(code.length!==6){toast('Введите 6 цифр из сообщения');return}
 busyB('rgo2',true);try{afterAuth(await DS.api('/api/auth/verify',{method:'POST',body:{contact:cont,code}}))}catch(er){toast(er.message)}finally{busyB('rgo2',false)}});
$('rcode').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('rgo2').click()}});
$('rgo').addEventListener('click',async()=>{if(!canGo()||!tk)return;mkPend();busyB('rgo',true);
 try{await DS.api('/api/auth/register',{method:'POST',body:{...tk,profile:pend,consent:true}});location.reload()}catch(er){toast(er.message);if(/истекло/.test(er.message))step(0)}finally{busyB('rgo',false)}});
$('rback').addEventListener('click',()=>step(0));$('rback1').addEventListener('click',()=>{tk=null;step(0)});$('rback3').addEventListener('click',()=>step(0));
$('regov').addEventListener('click',async()=>{try{await DS.api('/api/auth/egov',{method:'POST',body:{}})}catch(er){toast(er.message)}});
$('recp').addEventListener('click',()=>{if(!DS.methods.ecp){toast('Вход по ЭЦП включится после подключения сервера проверки подписи. Пока войдите по коду.');return}$('recpmsg').textContent='';step(3)});
// Подпись через NCALayer (wss://127.0.0.1:13579), проверка подписи — на сервере
function ncaSign(b64){return new Promise((ok,no)=>{let ws;try{ws=new WebSocket('wss://127.0.0.1:13579/')}catch(e){return no(new Error('NCALayer не запущен'))}
 const t=setTimeout(()=>{ws.close();no(new Error('NCALayer не ответил'))},120000);
 ws.onerror=()=>{clearTimeout(t);no(new Error('NCALayer не запущен. Запустите его и повторите.'))};
 ws.onopen=()=>ws.send(JSON.stringify({module:'kz.gov.pki.knca.basics',method:'sign',args:{allowedStorages:null,format:'cms',data:b64,signingParams:{decode:true,encapsulate:true,digested:false,tsaProfile:{}},signerParams:{extKeyUsageOids:['1.3.6.1.5.5.7.3.2'],chain:[]},locale:'ru'}}));
 ws.onmessage=m=>{let j;try{j=JSON.parse(m.data)}catch(e){return}if(j.result&&j.result.version)return;clearTimeout(t);ws.close();
  if(j.status===true){const r=j.body?.result;ok(Array.isArray(r)?r[0]:r)}else no(new Error(j.code==='500'&&/cancel/i.test(j.message||'')?'Подписание отменено':'NCALayer: '+(j.message||'ошибка подписи')))}})}
$('recpok').addEventListener('click',async()=>{busyB('recpok',true);$('recpmsg').textContent='Ожидаем подпись в NCALayer…';
 try{const ch=await DS.api('/api/auth/ecp/challenge');const cms=await ncaSign(ch.data);afterAuth(await DS.api('/api/auth/ecp/verify',{method:'POST',body:{nonce:ch.nonce,cms}}))}
 catch(er){$('recpmsg').textContent=er.message}finally{busyB('recpok',false)}});
$('rinstall').addEventListener('click',async()=>{if(!await DS.install())toast('На iPhone: «Поделиться» → «На экран Домой». На Android: меню браузера → «Установить приложение».')});
$('rinstall').hidden=false;
if(DS.waiting){$('rwait').hidden=false;$('rwait').innerHTML=`<b>${esc(DS.waiting.n)}</b>, ваша учётная запись (${esc(ROLE[DS.waiting.role])}) ожидает подтверждения администратором пилота. Мы включим доступ после проверки. <button type="button" class="gh sm" id="rwout">Выйти</button>`;$('rwout').addEventListener('click',()=>DS.logout())}
// Первое открытие кабинета после регистрации: создаём начальное состояние из профиля сервера
function login(){
 S.user=pend;S.F={reg:'all',org:'all',sp:'all',year:2026,metric:'def'};
 if(pend.role==='ind'){const o=OID[pend.org]||ORGS[0];
  S.me={fio:pend.n,iin:'',sp:pend.sp,oid:o.id,cat:'',stage:0,sov:false,edu:'',certs:[],hist:[]}}
 else S.me=null;
 if(pend.role==='stu')S.stu={stage:pend.stu??0,sp:0,rid:'alm',ent:'',uni:'ksmu',plan:[]};
 log('Первый вход в кабинет ('+ROLE[pend.role]+(pend.sub?', роль: '+(pend.role==='uni'?SUBU:SUBR)[pend.sub]:'')+')');save();enter();
}
function enter(){$('reg').style.display='none';$('app').classList.add('on');const m=menu();if(!m.some(x=>x[0]===location.hash.slice(1)))location.hash=m[0][0];render()}
function logout(){log('Выход из системы');DS.logout()}

/* ===== области видимости ===== */
const U=()=>S.user;
const scopeF=()=>{const F={...S.F},u=U();if(u.lv==='reg'||u.lv==='org'){F.reg=u.reg}if(u.lv==='org'){F.org=u.org}if(F.reg==='all')F.org='all';return F};
const regsOf=F=>F.reg==='all'?R:[RID[F.reg]];
const orgsOf=F=>F.org!=='all'?[OID[F.org]]:regsOf(F).flatMap(r=>r.orgs);
const yi=y=>YEARS.indexOf(+y);
function agg(F,year=F.year){
 const i=yi(year),os=orgsOf(F),sps=F.sp==='all'?SP.map((s,k)=>k):[+F.sp];let pos=0,filled=0,phys=0,np=0,nf=0,nph=0;
 for(const o of os){for(const s of sps){const d=o.sp[s][i];pos+=d.pos;filled+=d.filled;phys+=d.phys}const n=o.nu[i];np+=n.pos;nf+=n.filled;nph+=n.phys}
 const rs=regsOf(F),pop=F.org==='all'?sum(rs,r=>r.pop/(1+r.gr)**(2026-year)):0;
 const w=(k)=>sum(rs,r=>r[k]*r.pop)/sum(rs,r=>r.pop);
 return{pos,filled,phys,vac:pos-filled,def:pos?1-phys/pos:0,gap:pos-phys,staff:pos?filled/pos:0,k:phys?filled/phys:0,pop,d10:pop?phys*10/pop:0,n10:pop&&F.sp==='all'?nph*10/pop:0,np,nph,ndef:np?1-nph/np:0,
  pre:w('pre'),young:w('young'),turn:w('turn'),vdays:w('vdays'),sat:w('sat'),sal:w('sal'),rural:w('rural'),rurDoc:w('rurDoc'),gr:w('gr')};
}
function forecast(F,H,sc=S.scen){
 const a=agg(F,2026);let need=a.pos,sup=a.phys;const inflow=a.phys*.05*(1+sc.edu/100)*Math.min(1,.72+sc.emp/100);
 const out=a.pre/8+a.turn*.2*(1-sc.ret/100),gN=[need],gS=[sup];
 for(let t=1;t<=H;t++){need*=1+a.gr+.004;sup=sup*(1-out)+inflow;gN.push(need);gS.push(sup)}
 return{need:gN,sup:gS,def:1-sup/need,gap:need-sup,a,inflow,out};
}
const MET={
 def:['Дефицит специалистов',F=>agg(F).def,P,1],
 d10:['Врачей на 10 000 населения',F=>agg(F).d10,x=>N(x,1),-1],
 n10:['Средний медперсонал на 10 000',F=>agg(F).n10,x=>N(x,1),-1],
 k:['Коэффициент совместительства',F=>agg(F).k,x=>N(x,2),1],
 turn:['Текучесть кадров',F=>agg(F).turn,P,1],
 f5:['Прогноз дефицита через 5 лет',F=>forecast(F,5).def,P,1],
};
const regF=(r,F)=>({...F,reg:r.id,org:'all'});
function color(t){/* t 0..1, 1 = плохо */const a=[226,240,231],b=[20,83,45];const c=a.map((v,i)=>Math.round(v+(b[i]-v)*t));return`rgb(${c})`}
const ink=t=>t>.55?'#fff':'#111417';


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


/* ===== соцсеть: лента, сообщества, профили ===== */
S.soc??={posts:[],likes:[],com:{},follow:['p2','p5'],joined:['c1','c7'],bio:''};
{const o=S.soc;o.friends??=['p2','p5','p6','p10'];o.req??=['p3','p8'];o.out??=[];o.photos??=[];o.notif??=[{id:1,t:Date.now()-2*36e5,x:'Дина Ахметова оценила вашу запись',k:'prof',v:'me'},{id:2,t:Date.now()-5*36e5,x:'Марат Сейткали пригласил вас в сообщество «Молодые специалисты»',k:'comm',v:'c7'},{id:3,t:Date.now()-26*36e5,x:'Айгерим Бекова и Нурлан Касымов хотят добавить вас в друзья',k:'people',v:''}];o.nread??=0;o.dm??={p2:[['p2','Привет! Видел твой вопрос в сообществе молодых специалистов. Если нужна помощь с наставником, пиши.',Date.now()-30*36e5],['me','Спасибо, обязательно напишу!',Date.now()-29*36e5],['p2','Кстати, в январе вебинар по неотложной педиатрии, присоединяйся.',Date.now()-3*36e5]],p6:[['p6','Добрый день! Собираем тренеров для симуляционного курса по районам. Интересно?',Date.now()-8*36e5]],p5:[['me','Ольга, пришлите, пожалуйста, ваш шаблон записи хронических пациентов.',Date.now()-50*36e5],['p5','Отправила на почту, посмотрите.',Date.now()-48*36e5]]};o.seen??={p5:Date.now()-40*36e5};o.info??={city:'',edu:'',about:''};}
const PEOPLE=[
 ['p1','Дина Ахметова',5,'alm','Кардиолог, 12 лет в профессии. Веду разборы ЭКГ по пятницам.'],
 ['p2','Марат Сейткали',1,'ast','Педиатр, наставник для молодых врачей.'],
 ['p3','Айгерим Бекова',6,'kar','Невролог. Интересуюсь реабилитацией после инсульта.'],
 ['p4','Ержан Нурланов',3,'shy','Хирург, районная больница. Пишу о работе в регионах.'],
 ['p5','Ольга Ли',0,'alm','Врач общей практики, заведующая отделением ПМСП.'],
 ['p6','Тимур Абенов',4,'akt','Анестезиолог-реаниматолог. Дежурства, симуляционное обучение.'],
 ['p7','Жанна Омарова',null,'tur','Старшая медсестра. За сильный сестринский персонал.'],
 ['p8','Нурлан Касымов',11,'zha','Врач скорой помощи, 8 лет на линии.'],
 ['p9','Асель Жумабаева',2,'kzo','Акушер-гинеколог, перинатальный центр.'],
 ['p10','Сергей Ким',9,'pav','Рентгенолог, телемедицина и описание снимков для районов.'],
 ['p11','Мадина Исаева',0,'sko','Молодой специалист, первый год в сельской амбулатории.'],
 ['p12','Даурен Есенов',7,'vko','Психиатр. Психическое здоровье медиков.']
].map(([id,n,sp,rid,bio])=>({id,n,sp,rid,bio,role:sp===null?'Медицинская сестра':SP[sp][0]}));
const PID=Object.fromEntries(PEOPLE.map(p=>[p.id,p]));
const COMMS=[
 ['c1','Врачи общей практики','Практика ПМСП, клинические протоколы, работа на участке',4120,[0]],
 ['c2','Кардиологи Казахстана','Разборы ЭКГ, сложные случаи, новые рекомендации',1380,[5]],
 ['c3','Педиатрия','Всё о здоровье детей: от участка до реанимации',2210,[1]],
 ['c4','Анестезиология и реанимация','Дежурства, протоколы, симуляционное обучение',890,[4]],
 ['c5','Хирурги','Операции, осложнения, обмен опытом между регионами',1540,[3]],
 ['c6','Сестринское дело','Для медсестёр и медбратьев: обучение, карьера, условия работы',5300,[]],
 ['c7','Молодые специалисты','Первые годы после вуза, наставничество, распределение',3060,[]],
 ['c8','Сельская медицина','Работа в районах и сёлах: жильё, подъёмные, телемедицина',1970,[]],
 ['c9','Руководители медорганизаций','Кадры, KPI, управление отделением',640,[]],
 ['c10','Скорая помощь','Вызовы, эвакуация, нагрузка на бригады',1120,[11]]
].map(([id,n,d,mem,sp])=>({id,n,d,mem,sp}));
const CID=Object.fromEntries(COMMS.map(c=>[c.id,c]));
const H=h=>Date.now()-h*36e5;
const POSTS0=[
 {id:'s1',a:'p1',c:'c2',h:3,t:'Пациент 58 лет, впервые выявленная фибрилляция предсердий, CHA₂DS₂-VASc 3, клиренс креатинина 42 мл/мин. Какой антикоагулянт и в какой дозе вы бы выбрали? Интересно сравнить практику в разных регионах.',l:14,cm:[['p5','Я бы смотрела на апиксабан со снижением дозы только при наличии двух критериев. Здесь критерий один.'],['p10','Согласен, и обязательно контроль функции почек через 3 месяца.']]},
 {id:'s2',a:'p11',c:'c7',h:6,t:'Полгода работаю в сельской амбулатории. Самое сложное оказалось не медицина, а то, что не с кем посоветоваться. Кто как решал этот вопрос в первый год?',l:31,cm:[['p2','Пишите мне в любое время. И попросите в управлении закрепить наставника, это теперь можно оформить официально.'],['p4','Телемедицинские консультации с областной больницей очень выручают, узнайте у главврача.']]},
 {id:'s3',a:'p2',c:'c3',h:20,t:'Делюсь чек-листом осмотра ребёнка с лихорадкой без очага для приёмного отделения. Буду рад правкам от коллег.',l:22,cm:[]},
 {id:'s4',a:'p6',c:'c4',h:26,t:'Провели в отделении симуляционный тренинг по трудным дыхательным путям. Хотим сделать его регулярным для всех районных больниц области. Кто готов присоединиться как тренер?',l:18,cm:[['p8','Скорая готова, нам это очень нужно.']]},
 {id:'s5',a:'p7',c:'c6',h:30,t:'Нагрузка на медсестру в стационаре у нас выросла почти вдвое за три года. Давайте соберём цифры по вашим отделениям, чтобы показать их руководству и в управлении.',l:47,cm:[['p5','В нашем отделении ПМСП одна медсестра на два участка. Цифры пришлю.']]},
 {id:'s6',a:'p4',c:'c8',h:44,t:'В районе открыли две вакансии хирурга с жильём и подъёмными. Если кто-то думает о переезде, напишите, расскажу честно про условия.',l:12,cm:[]},
 {id:'s7',a:'p12',c:null,h:52,t:'Напоминание коллегам: выгорание у медиков не слабость. Если чувствуете, что перестали сочувствовать пациентам и устаёте даже после отпуска, поговорите с кем-то. Я на связи.',l:63,cm:[['p3','Спасибо, очень важно.']]},
 {id:'s8',a:'p10',c:'c8',h:70,t:'Запустили описание рентгеновских снимков для трёх районных больниц по телемедицине. Среднее время ответа 40 минут. Если вашей больнице нужно так же, пишите.',l:25,cm:[]},
 {id:'s9',a:'p9',c:null,h:96,t:'Перинатальный центр ищет неонатолога и двух акушерок. Вакансии уже в разделе «Вакансии».',l:9,cm:[]},
 {id:'s10',a:'p5',c:'c1',h:120,t:'Как вы организуете приём хронических пациентов, чтобы не терять время на очереди? У нас помогла запись на конкретный час через электронную очередь.',l:16,cm:[['p11','А как вы обучали пожилых пациентов записываться?']]}
];


/* ===== общая лента: общее хранилище ===== */
const SH={on:false,uid:null,posts:[],com:[],likes:[],mem:{},assets:null,db:null};
const shId=id=>'u:'+id;
async function shInit(){
 try{
  const db=await window.claude?.use?.('db');if(!db){SH.fail=true;rr2();return}
  const user=await window.claude.use('user');SH.uid=user?await user.id():null;if(!SH.uid){SH.fail=true;rr2();return}
  SH.db=db;SH.on=true;SH.assets=await window.claude.use('assets').catch(()=>null);
  db.collection('posts').orderBy('t','desc').limit(200).onSnapshot(s=>{SH.posts=s.docs.map(d=>({...d.data(),_id:d.id}));rr2()},()=>{});
  db.collection('comments').orderBy('t','asc').limit(1500).onSnapshot(s=>{SH.com=s.docs.map(d=>({...d.data(),_id:d.id}));checkNew();rr2()},()=>{});
  db.collection('likes').limit(3000).onSnapshot(s=>{SH.likes=s.docs.map(d=>({...d.data(),_id:d.id}));rr2()},()=>{});
  db.collection('reviews').limit(1000).onSnapshot(s=>{SH.revs=s.docs.map(d=>({...d.data(),_id:d.id}));rr2()},()=>{});
  db.collection('members').limit(500).onSnapshot(s=>{SH.mem=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));rr2()},()=>{});
  if(S.user)shMe();
 }catch(e){SH.fail=true;rr2()}
}
let rrT=null;
function rr2(){clearTimeout(rrT);rrT=setTimeout(()=>{if(!S.user)return;const v=curView();if(['feed','prof','people','comm','notif'].includes(v)){const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)&&a.value)return;render(true)}else nav(v)},150)}
function shMe(){if(!SH.on||!S.user)return;const p=meP();SH.db.doc('members/'+SH.uid).set({nm:S.user.n,role:p.role,rid:p.rid||'',bio:S.soc.bio||'',t:Date.now()}).catch(()=>{})}
function checkNew(){if(!SH.uid)return;const mine=new Set(SH.posts.filter(p=>p.uid===SH.uid).map(p=>p._id));const last=S.soc.cseen||0;let mx=last;
 for(const c of SH.com){if(c.t>last&&c.uid!==SH.uid&&(mine.has(c.p))){S.soc.notif.unshift({id:c.t,t:c.t,x:(SH.mem[c.uid]?.nm||'Коллега')+' прокомментировал(а) вашу запись: «'+String(c.x).slice(0,60)+'»',k:'prof',v:'me'})}mx=Math.max(mx,c.t)}
 if(mx>last){if(last===0){S.soc.notif=S.soc.notif.filter(n=>!(n.t<=mx&&n.x.includes('прокомментировал(а) вашу запись')&&n.t>0&&false))}S.soc.cseen=mx;save()}}
const shPosts=()=>SH.posts.map(p=>({id:'db:'+p._id,_id:p._id,a:p.uid===SH.uid?'me':shId(p.uid),c:p.c||null,w:p.w?(p.w===SH.uid?'me':shId(p.w)):null,d:p.t,t:String(p.x||''),img:p.img?'/_blob/'+p.img:null,rp:p.rp||null,l:0,cm:[],sh:0}));
const shLikes=pid=>SH.likes.filter(l=>l.p===pid);
const shCom=pid=>SH.com.filter(c=>c.p===pid).map(c=>[c.uid===SH.uid?'me':shId(c.uid),String(c.x||'')]);
async function dataUrlBlob(u){const[h,b]=u.split(',');const bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:h.slice(5,h.indexOf(';'))})}
shInit();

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


/* ===== Журнал ККСОН ===== */
S.jr??=[];
let jtab='issue',jopen=null;
const JST=['Подана','Проверка на заимствования','Рецензирование','Доработка автором','Принята к публикации','Опубликована'];
const JSEC=['Организация здравоохранения','Кадровые ресурсы здравоохранения','Клиническая медицина','Общественное здоровье','Медицинское образование'];
const JART=[
 {id:'j1',s:1,t:'Кадровая обеспеченность врачами первичного звена в сельских районах: анализ региональных различий',a:'Авторский коллектив платформы',k:'кадровая обеспеченность, ПМСП, сельское здравоохранение',ab:'В работе сопоставлены показатели обеспеченности врачами общей практики в городских и сельских районах. Показано, что разрыв сохраняется даже при росте общего числа врачей, а ключевую роль играет закрепление молодых специалистов в первые три года работы.'},
 {id:'j2',s:1,t:'Коэффициент совместительства как индикатор скрытого кадрового дефицита',a:'Авторский коллектив платформы',k:'совместительство, кадровый дефицит, штатное расписание',ab:'Предложена методика оценки скрытого дефицита на основе отношения занятых ставок к числу физических лиц. Методика позволяет выявлять организации с высокой нагрузкой на персонал до роста официальных вакансий.'},
 {id:'j3',s:0,t:'Прогнозирование потребности в медицинских кадрах: сравнение сценарного и трендового подходов',a:'Авторский коллектив платформы',k:'прогнозирование, кадровое планирование, сценарии',ab:'Сравниваются два подхода к прогнозу потребности на горизонтах 3, 5 и 10 лет. Сценарный подход точнее отражает влияние управленческих решений: изменения госзаказа и мер удержания.'},
 {id:'j4',s:4,t:'Наставничество в первые два года работы и удержание молодых врачей',a:'Авторский коллектив платформы',k:'наставничество, молодые специалисты, текучесть',ab:'Рассмотрены модели наставничества и их связь с текучестью среди молодых специалистов. Обсуждаются условия, при которых программа даёт устойчивый эффект.'},
 {id:'j5',s:2,t:'Профессиональное выгорание медицинских сестёр стационаров: распространённость и факторы риска',a:'Авторский коллектив платформы',k:'выгорание, сестринский персонал, нагрузка',ab:'Обзор факторов выгорания среди медицинских сестёр. Наибольшее значение имеют нагрузка на одну сестру, сменный график и отсутствие карьерной перспективы.'}
];
Object.assign(VIEW,{journal(){
 const tabs=[['issue','Текущий выпуск'],['about','О журнале'],['arch','Архив'],['sub','Подать рукопись'+(S.jr.length?' · '+S.jr.length:'')],['req','Требования к авторам']];
 let body='';
 if(jtab==='issue'){const a=jopen&&JART.find(x=>x.id===jopen);
  body=a?`<button class="gh sm" data-jo="">Ко всем статьям</button><article class="card" style="margin-top:12px;max-width:820px"><span class="pill">${JSEC[a.s]}</span><h2>${esc(a.t)}</h2><p class="mu">${esc(a.a)} · Том 1, № 1 (2026) · DOI будет присвоен после регистрации журнала</p><h3>Аннотация</h3><p>${esc(a.ab)}</p><p><b>Ключевые слова:</b> ${esc(a.k)}</p><p class="mu">Полный текст статьи будет доступен после выхода выпуска.</p></article>`:
  `<div class="card cover" style="padding:28px"><div class="mu" style="color:#b9c2ca">Том 1 · № 1 · декабрь 2026</div><h2 style="margin:6px 0">Первый выпуск: кадровые ресурсы здравоохранения</h2><p style="color:#dfe5ea;max-width:60ch">Статьи о кадровой обеспеченности, прогнозировании потребности и удержании медицинских работников, подготовленные на данных платформы.</p></div>
  ${JART.map(a=>`<div class="card"><span class="pill">${JSEC[a.s]}</span><h3 style="margin:10px 0 4px"><button class="lnk" data-jo="${a.id}">${esc(a.t)}</button></h3><p class="mu" style="margin:0 0 6px">${esc(a.a)}</p><p style="margin:0">${esc(a.ab.slice(0,180))}…</p></div>`).join('')}<p class="mu">Статьи первого выпуска в прототипе являются примерами.</p>`}
 if(jtab==='about')body=`<div class="two"><div class="card"><h3>Научно-практический журнал платформы «Денсау»</h3><p>Рецензируемый журнал о кадровых ресурсах и организации здравоохранения Казахстана. Публикует оригинальные исследования, обзоры и аналитические материалы, в том числе подготовленные на обезличенных данных платформы.</p>
  <dl><dt>Периодичность</dt><dd>4 выпуска в год</dd><dt>Языки</dt><dd>казахский, русский, английский</dd><dt>Рецензирование</dt><dd>двойное слепое, не менее двух рецензентов</dd><dt>Доступ</dt><dd>открытый</dd><dt>ISSN</dt><dd>будет присвоен при регистрации</dd><dt>DOI</dt><dd>будет присваиваться каждой статье после регистрации</dd></dl></div>
  <div class="card"><h3>Путь к перечню ККСОН</h3><p class="mu">Чтобы журнал рекомендовали для публикации результатов научной деятельности, ему нужно выполнить требования Комитета. Статус журнала сейчас: подготовка.</p>${[['Регистрация СМИ и получение ISSN',0],['Редколлегия с учёными степенями, в том числе зарубежными',0],['Сайт журнала, архив, правила для авторов',1],['Двойное слепое рецензирование и проверка на заимствования',1],['Регулярный выход выпусков не менее 2 лет',0],['Присвоение DOI и индексация в базах данных',0],['Подача заявки на включение в перечень',0]].map(([l,d])=>`<div class="rec row" style="justify-content:space-between;flex-wrap:nowrap"><span>${l}</span><span class="pill ${d?'o':''}">${d?'готово':'впереди'}</span></div>`).join('')}<p class="mu" style="margin-top:10px">Точный перечень требований нужно сверить с действующими правилами Комитета.</p></div></div>
  <div class="card"><h3>Редакционная коллегия</h3><div class="tiles" style="margin:0">${['Главный редактор','Заместитель главного редактора','Ответственный секретарь','Члены редколлегии из Казахстана','Зарубежные члены редколлегии','Научные рецензенты по разделам'].map(r=>`<div class="tile"><b style="font-size:17px">${r}</b><small>формируется</small></div>`).join('')}</div></div>`;
 if(jtab==='arch')body=`<div class="card"><h3>Архив выпусков</h3><div class="rec row" style="justify-content:space-between"><span><b>Том 1, № 1 (2026)</b><br><span class="mu">Кадровые ресурсы здравоохранения · ${JART.length} статей</span></span><button class="gh sm" data-jt="issue">Открыть</button></div><div class="rec"><b>Том 2, № 1 (2027)</b><br><span class="mu">Приём рукописей открыт до 1 марта 2027</span></div></div>`;
 if(jtab==='sub')body=`<div class="two"><div class="card"><h3>Новая рукопись</h3>
  <label for="j-t">Название статьи</label><input id="j-t"><label for="j-a">Авторы и аффилиации</label><input id="j-a" value="${esc(U().n)}">
  <label for="j-s">Раздел</label><select id="j-s">${JSEC.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select>
  <label for="j-ab">Аннотация</label><textarea id="j-ab" rows="4" placeholder="150–300 слов: цель, методы, результаты, выводы"></textarea><label for="j-k">Ключевые слова</label><input id="j-k" placeholder="3–7 слов через запятую">
  <label for="j-f">Файл рукописи</label><input id="j-f" type="file" accept=".doc,.docx,.pdf">
  <label class="chk" for="j-ok"><input type="checkbox" id="j-ok"> Подтверждаю, что рукопись оригинальна, не опубликована и не направлена в другой журнал</label>
  <button class="btn" id="j-send" style="margin-top:14px">Отправить в редакцию</button><p class="mu" style="margin-top:8px">В прототипе файл не отправляется, сохраняется только название.</p></div>
  <div><h3 style="margin:4px 4px 10px">Мои рукописи</h3>${S.jr.map(m=>`<div class="card"><span class="pill">${JSEC[m.s]}</span> <span class="mu">№ ${m.id} от ${new Date(m.d).toLocaleDateString('ru-RU')}</span><h3 style="margin:8px 0">${esc(m.t)}</h3><div class="bars">${JST.map((x,i)=>`<div class="bar ${i<m.st?'cool':i===m.st?'hot':''}"><span>${x}</span><span class="t"><i style="width:${i<=m.st?100:0}%"></i></span><span class="v">${i<m.st?'✓':i===m.st?'сейчас':''}</span></div>`).join('')}</div>${m.st===2&&m.rv?`<p class="note" style="margin-top:10px">${esc(m.rv)}</p>`:''}${m.st<5?`<button class="gh sm" data-jadv="${m.id}" style="margin-top:10px">Следующий этап (демо)</button>`:''}</div>`).join('')||'<div class="card"><p class="mu">Рукописей пока нет.</p></div>'}</div></div>`;
 if(jtab==='req')body=`<div class="card" style="max-width:820px"><h3>Требования к рукописям</h3><ul>${['Оригинальность текста по системе проверки на заимствования не ниже 75%.','Объём оригинальной статьи 3 000–5 000 слов, обзора до 7 000 слов.','Структура IMRAD: введение, методы, результаты, обсуждение, выводы.','Аннотация и ключевые слова на казахском, русском и английском языках.','Список литературы не менее 15 источников, из них не менее половины за последние 5 лет.','Сведения о конфликте интересов, финансировании и вкладе авторов.','Для исследований с участием людей указывается одобрение этической комиссии.','Персональные данные пациентов и медицинских работников не публикуются.'].map(x=>`<li>${x}</li>`).join('')}</ul><p class="mu">Требования в прототипе ориентировочные, их утверждает редакционная коллегия.</p></div>`;
 return`<div class="card cover" style="padding:26px 28px"><div class="row" style="gap:14px"><span class="mark" style="width:52px;height:52px;border-radius:14px"><svg viewBox="0 0 24 24" style="width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.8"><path d="${IC.art}"/></svg></span><div><h1 style="margin:0">Журнал ККСОН</h1><div style="color:#b9c2ca">Научно-практический журнал о кадровых ресурсах и организации здравоохранения</div></div></div></div>
 <div class="row" style="margin:0 0 16px">${tabs.map(([k,l])=>`<button class="${jtab===k?'btn':'gh'} sm" data-jt="${k}">${l}</button>`).join('')}</div>${body}`;
}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.jt){jtab=d.jt;jopen=null;render(true)}
 if(d.jo!==undefined){jopen=d.jo||null;render()}
 if(b.id==='j-send'){const t=$('j-t').value.trim(),ab=$('j-ab').value.trim();if(!t||!ab){toast('Укажите название и аннотацию');return}if(!$('j-ok').checked){toast('Подтвердите оригинальность рукописи');return}
  const id=100+S.jr.length+1;S.jr.unshift({id,t,a:$('j-a').value.trim(),s:+$('j-s').value,ab,k:$('j-k').value.trim(),f:$('j-f').files[0]?.name||'',d:Date.now(),st:0});log('Рукопись № '+id+' отправлена в журнал');toast('Рукопись отправлена в редакцию');render(true)}
 if(d.jadv){const m=S.jr.find(x=>x.id==d.jadv);m.st++;if(m.st===2)m.rv='Рукопись передана двум независимым рецензентам. Средний срок рецензирования 4 недели.';if(m.st===3)m.rv='';log('Рукопись № '+m.id+': этап «'+JST[m.st]+'»');render(true)}
});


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


/* ===== реестр медорганизаций, учётные записи, управление персоналом, вузы, поступление, юрпомощь ===== */
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%100003;return h};
S.acc??={};S.hr??={orders:[],vac:{},add:{}};S.law??={req:[],ans:{}};S.admApps??={};
let oq='',ot='all',hrt='staff',lawt='faq',adt='plan';

Object.assign(VIEW,{
orgs(){
 const F=scopeF(),os=regsOf(F).flatMap(r=>r.orgs).filter(o=>(ot==='all'||o.type===ot||o.own===ot)&&(!oq||o.name.toLowerCase().includes(oq.toLowerCase())));
 const rows=os.map(o=>({o,a:agg({...F,reg:o.rid,org:o.id,sp:'all',year:2026})}));const types=[...new Set(ORGT.map(t=>t[4]))];
 return head('Медицинские организации',scopeName({...F,org:'all'})+' · все типы организаций подключены к платформе')+(U().lv==='rep'?fbar({noYear:true,noSp:true}):'')+
 `<div class="tiles">${tile('Организаций',N(rows.length))}${tile('Частных',N(rows.filter(x=>x.o.own==='Частная').length))}${tile('Врачей (физ. лица)',N(sum(rows,x=>x.a.phys)))}${tile('С критическим дефицитом',rows.filter(x=>x.a.def>.25).length,'дефицит выше 25%',true)}</div>
 <div class="card"><div class="row" style="margin-bottom:10px">${[['all','Все'],...types.map(t=>[t,t]),['Государственная','Государственные']].map(([k,l])=>`<button class="${ot===k?'btn':'gh'} sm" data-ot="${esc(k)}">${esc(l)}</button>`).join('')}</div>
 <input id="oq" value="${esc(oq)}" placeholder="Поиск по названию" aria-label="Поиск организаций" style="margin-bottom:10px">
 <div class="scroll"><table class="stack"><thead><tr><th>Организация</th><th>Профиль</th><th>Форма собственности</th><th class="n">Штат врачей</th><th class="n">Физ. лица</th><th class="n">Дефицит</th><th>Статус</th></tr></thead><tbody>
 ${rows.sort((a,b)=>b.a.def-a.a.def).slice(0,120).map(x=>`<tr><td>${esc(x.o.name)}</td><td>${esc(x.o.type)}</td><td>${x.o.own}</td><td class="n">${N(x.a.pos)}</td><td class="n">${N(x.a.phys)}</td><td class="n ${x.a.def>.25?'bd':''}">${P(x.a.def)}</td><td><span class="pill o">Подключена</span></td></tr>`).join('')}</tbody></table></div>${rows.length>120?`<p class="mu">Показаны 120 из ${rows.length}. Уточните регион или поиск.</p>`:''}</div>`;
},
acc(){
 const u=U(),key=u.role+':'+(u.org||u.edu||u.reg||'rk'),subs=u.role==='uni'?SUBU:SUBR;
 const ent=u.org?OID[u.org]:u.edu?EID[u.edu]:null;const name=ent?(ent.n||ent.name):ROLE[u.role].split(' · ')[1]+(u.reg&&u.lv==='reg'?', '+RID[u.reg].name:'');
 if(!S.acc[key]){const ks=Object.keys(subs);S.acc[key]=[{n:u.n,r:u.sub||ks[0],me:1,on:1},{n:'Гульнара Касымова',r:ks[1],on:1},{n:'Арман Тулегенов',r:ks[2]||ks[1],on:1},{n:'Дмитрий Иванов',r:ks[3]||ks[0],on:0}];save()}
 const us=S.acc[key],isHead=u.sub==='head';const lic=u.org?orgLic(OID[u.org]):null;
 const mods=MENUS[u.role].filter(x=>!SOC.includes(x)&&x!=='journal');
 return head('Учётная запись организации',name)+`<div class="two"><div class="card cover" style="padding:24px"><h2 style="margin:0 0 8px">${esc(name)}</h2><dl style="color:#eef1f3"><dt style="color:#b9c2ca">Тип</dt><dd>${esc(ROLE[u.role].split(' · ')[0])}${ent?.type?' · '+esc(ent.type):ent?.kind?' · '+esc(ent.kind):''}</dd>${ent?.own?`<dt style="color:#b9c2ca">Собственность</dt><dd>${ent.own}</dd>`:''}<dt style="color:#b9c2ca">Регион</dt><dd>${u.reg?esc(RID[u.reg].name):'Республика Казахстан'}</dd><dt style="color:#b9c2ca">БИН</dt><dd>указывается при подключении</dd>${lic?`<dt style="color:#b9c2ca">Лицензия</dt><dd>${lic.n}</dd>`:''}<dt style="color:#b9c2ca">Вход</dt><dd>ЭЦП организации и двухфакторная аутентификация</dd></dl></div>
 <div class="card"><h3>Пригласить сотрудника в учётную запись</h3>${isHead?`<label for="ai-n">ФИО</label><input id="ai-n"><label for="ai-r">Роль</label><select id="ai-r">${Object.entries(subs).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><button class="btn" id="ai-add" style="margin-top:12px">Отправить приглашение</button>`:'<p class="mu">Приглашать пользователей и менять роли может только руководитель учётной записи.</p>'}</div></div>
 <div class="card"><h3>Пользователи и роли</h3><div class="scroll"><table class="stack"><thead><tr><th>Сотрудник</th><th>Роль</th><th>Статус</th><th></th></tr></thead><tbody>${us.map((x,i)=>`<tr><td>${esc(x.n)}${x.me?' <span class="pill">это вы</span>':''}</td><td>${isHead&&!x.me?`<select data-accr="${i}" aria-label="Роль">${Object.entries(subs).map(([k,v])=>`<option value="${k}" ${k===x.r?'selected':''}>${v}</option>`).join('')}</select>`:subs[x.r]}</td><td><span class="pill ${x.on?'o':''}">${x.on?'Активен':x.inv?'Приглашён':'Отключён'}</span></td><td>${isHead&&!x.me?`<button class="gh sm" data-acco="${i}">${x.on?'Отключить':'Включить'}</button>`:''}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="card"><h3>Права ролей</h3><div class="scroll"><table><thead><tr><th>Раздел</th>${Object.values(subs).map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>${mods.map(m=>`<tr><td>${MENU[m]}</td>${Object.keys(subs).map(k=>`<td>${k==='head'||(SUBK[k]||[]).includes(m)||m==='law'?'<span class="gd">✓</span>':'<span class="mu">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
},
hr(){
 const u=U(),o=OID[u.org],i=4;const tabs=[['staff','Штатное расписание'],['ord','Кадровые приказы'],['vac','График отпусков'],['att','Аттестация и обучение']];
 const staff=W.filter(w=>w.oid===o.id&&!(w.dup&&w.id>w.dup));let body='';
 if(hrt==='staff'){const rows=SP.map((s,k)=>({n:s[0],d:o.sp[k][i]})).filter(x=>x.d.pos>0);const nu=o.nu[i];
  body=`<div class="card"><div class="scroll"><table><thead><tr><th>Подразделение и должность</th><th class="n">Штатные ставки</th><th class="n">Занято</th><th class="n">Вакантно</th><th class="n">Физ. лица</th><th></th></tr></thead><tbody>
  ${rows.map(x=>{const add=S.hr.add[o.id+x.n]||0;return`<tr><td>${esc(x.n)}</td><td class="n">${N(x.d.pos+add)}</td><td class="n">${N(x.d.filled)}</td><td class="n ${x.d.pos+add-x.d.filled>0?'bd':''}">${N(x.d.pos+add-x.d.filled)}</td><td class="n">${N(x.d.phys)}</td><td><button class="gh sm" data-hradd="${esc(x.n)}">+ ставка</button></td></tr>`}).join('')}
  <tr><td><b>Средний медицинский персонал</b></td><td class="n">${N(nu.pos)}</td><td class="n">${N(nu.filled)}</td><td class="n">${N(nu.pos-nu.filled)}</td><td class="n">${N(nu.phys)}</td><td></td></tr></tbody></table></div><p class="mu">Изменения штатного расписания утверждаются приказом руководителя.</p></div>`}
 if(hrt==='ord'){const demo=staff.slice(0,4).map((w,k)=>({no:(120-k)+'-К',t:['Приём на работу','Перевод','Предоставление отпуска','Поощрение'][k],w:w.fio,d:Date.now()-(k+1)*5*864e5,st:'Подписан'}));const all=[...S.hr.orders,...demo];
  body=`<div class="two"><div class="card"><h3>Новый приказ</h3><label for="ho-t">Вид приказа</label><select id="ho-t">${['Приём на работу','Перевод','Предоставление отпуска','Командировка','Поощрение','Дисциплинарное взыскание','Увольнение'].map(x=>`<option>${x}</option>`).join('')}</select>
  <label for="ho-w">Сотрудник</label><select id="ho-w">${staff.map(w=>`<option>${esc(w.fio)}</option>`).join('')}<option>Новый сотрудник</option></select><label for="ho-n">Основание и комментарий</label><input id="ho-n" placeholder="Например, заявление работника"><button class="btn" id="ho-add" style="margin-top:12px">${u.sub==='head'?'Подписать приказ ЭЦП':'Направить на подпись руководителю'}</button></div>
  <div class="card"><h3>Приказы</h3>${all.map(x=>`<div class="rec row" style="justify-content:space-between;flex-wrap:nowrap"><span><b>№ ${x.no}</b> · ${esc(x.t)}<br><span class="mu">${esc(x.w)} · ${dd(x.d)}</span></span><span class="row"><span class="pill ${x.st==='Подписан'?'o':'r'}">${x.st}</span>${x.st!=='Подписан'&&u.sub==='head'?`<button class="btn sm" data-hosign="${x.no}">Подписать</button>`:''}</span></div>`).join('')}</div></div>`}
 if(hrt==='vac'){const M=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  body=`<div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Сотрудник</th><th>Должность</th><th>Месяц отпуска</th><th class="n">Дней</th><th>Статус</th></tr></thead><tbody>${staff.map(w=>{const ok=S.hr.vac[w.id];return`<tr><td>${esc(w.fio)}</td><td>${esc(w.pos)}</td><td>${M[w.id%12]} 2027</td><td class="n">${24+(w.stage>5?6:0)}</td><td>${ok?'<span class="pill o">Согласован</span>':`<button class="gh sm" data-hvac="${w.id}">Согласовать</button>`}</td></tr>`}).join('')||'<tr><td colspan="5">Нет сотрудников в выборке.</td></tr>'}</tbody></table></div><p class="mu">График составлен по демо-выборке сотрудников. Продолжительность отпуска показана условно.</p></div>`}
 if(hrt==='att'){const due=staff.filter(w=>(w.cert-NOW)/864e5<180).sort((a,b)=>a.cert-b.cert);
  body=`<div class="two"><div class="card"><h3>Сертификаты истекают в 6 месяцев</h3>${due.map(w=>`<div class="rec">${esc(w.fio)} · ${esc(SP[w.sp][0])}<br><span class="${(w.cert-NOW)<0?'bd':'mu'}">${w.cert<NOW?'истёк':'до '+w.cert.toLocaleDateString('ru-RU')}</span></div>`).join('')||'<p>Нет.</p>'}</div>
  <div class="card"><h3>Категории сотрудников</h3>${bars(CAT.map(c=>({l:c,v:staff.filter(w=>w.cat===c).length,c:'cool'})))}<p class="mu" style="margin-top:10px">Без категории со стажем от 3 лет: ${staff.filter(w=>w.cat==='без категории'&&w.stage>=3).length}. Их стоит направить на аттестацию.</p></div></div>`}
 return head('Управление персоналом',o.name)+`<div class="tiles">${tile('Сотрудников в выборке',staff.length)}${tile('Вакантных ставок врачей',N(sum(o.sp,x=>x[i].pos-x[i].filled)),'',true)}${tile('Приказов за месяц',4+S.hr.orders.length)}${tile('Отпусков согласовано',Object.keys(S.hr.vac).filter(k=>staff.some(w=>w.id==k)).length)}</div><div class="row" style="margin-bottom:14px">${tabs.map(([k,l])=>`<button class="${hrt===k?'btn':'gh'} sm" data-hrt="${k}">${l}</button>`).join('')}</div>`+body;
},
campus(){
 const u=U(),list=u.role==='uni'?[EID[u.edu]]:EDUS;
 const st=e=>{const h=hsh(e.id),uni=e.kind==='Университет';return{stud:uni?6000+h%9000:900+h%1600,gr:uni?900+h%1400:250+h%450,emp:.72+(h%22)/100,tgt:uni?120+h%300:40+h%120,res:uni?150+h%450:0}};
 if(u.role==='uni'){const e=list[0],s=st(e),uni=e.kind==='Университет';const progs=uni?['Общая медицина','Педиатрия','Стоматология','Фармация','Общественное здравоохранение','Сестринское дело (прикладной бакалавриат)']:['Сестринское дело','Лечебное дело (фельдшер)','Акушерское дело','Лабораторная диагностика'];
  return head(e.n,e.kind+' · '+RID[e.rid].name)+`<div class="tiles">${tile('Обучающихся',N(s.stud))}${tile('Выпуск 2026',N(s.gr))}${tile('Трудоустроены',P(s.emp,0),'выпускники 2025 года')}${tile('Целевые гранты',N(s.tgt),'с обязательством отработки')}${uni?tile('Места в резидентуре',N(s.res)):''}</div>
  <div class="two"><div class="card"><h3>Образовательные программы</h3><table class="stack"><thead><tr><th>Программа</th><th class="n">Обучающихся</th><th class="n">Выпуск 2026</th></tr></thead><tbody>${progs.map((p,i)=>{const w=[.35,.18,.12,.1,.08,.17][i]||.25;return`<tr><td>${p}</td><td class="n">${N(s.stud*w)}</td><td class="n">${N(s.gr*w)}</td></tr>`}).join('')}</tbody></table></div>
  <div class="card"><h3>Куда идут выпускники</h3>${bars([['Медорганизации своего региона',.46],['Другие регионы',.21],['Сельская местность по целевому гранту',.13],['Продолжают обучение',.12],['Не трудоустроены',.08]].map(([l,v])=>({l,v,c:l.startsWith('Не')?'hot':'cool'})),'',P)}<p class="mu" style="margin-top:10px">Трудоустройство отслеживается по договорам выпускников в платформе.</p></div></div>
  <div class="card"><h3>Потребность регионов в выпускниках</h3><p class="mu">Прогнозный дефицит через 5 лет по специальностям, на которые учит ваш вуз: по ним стоит планировать набор.</p>${bars(SP.slice(0,uni?11:4).map((x,i)=>({l:x[0],v:forecast({reg:'all',org:'all',sp:i},5).gap,c:'hot'})).sort((a,b)=>b.v-a.v).slice(0,6),'',x=>N(x)+' чел.')}</div><p class="mu">Показатели учебного заведения в прототипе являются примерами.</p>`}
 return head('Медицинские вузы и колледжи','Подготовка кадров по республике')+`<div class="tiles">${tile('Университетов',UNIS.length)}${tile('Колледжей',COLLS.length)}${tile('Обучающихся',N(sum(list,e=>st(e).stud)))}${tile('Выпуск 2026',N(sum(list,e=>st(e).gr)))}${tile('Целевых грантов',N(sum(list,e=>st(e).tgt)))}</div>
 <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Учебное заведение</th><th>Регион</th><th class="n">Обучающихся</th><th class="n">Выпуск 2026</th><th class="n">Трудоустройство</th><th class="n">Целевые гранты</th></tr></thead><tbody>${list.map(e=>{const s=st(e);return`<tr><td>${esc(e.n)}</td><td>${esc(RID[e.rid].short)}</td><td class="n">${N(s.stud)}</td><td class="n">${N(s.gr)}</td><td class="n ${s.emp<.8?'bd':''}">${P(s.emp,0)}</td><td class="n">${N(s.tgt)}</td></tr>`}).join('')}</tbody></table></div><p class="mu">Названия университетов настоящие, показатели в прототипе являются примерами.</p></div>`;
},
adm(){
 const u=U();
 if(u.role==='stu'){const s=S.stu;const f=forecast({reg:s.rid,org:'all',sp:+s.sp},10);const top=SP.map((x,i)=>({l:x[0],v:forecast({reg:s.rid,org:'all',sp:i},10).def,c:'hot'})).sort((a,b)=>b.v-a.v).slice(0,5);
  return head('Поступление','Путь в медицину начинается здесь')+`<div class="card cover" style="padding:24px"><h2 style="margin:0 0 10px">Ваш путь</h2><div class="row" style="gap:6px">${['Абитуриент','Бакалавриат или интегрированная программа','Интернатура','Резидентура','Врач'].map((x,i)=>`<span class="pill ${i<=s.stage?'o':''}" style="${i<=s.stage?'':'background:#ffffff22;color:#fff'}">${i+1}. ${x}</span>`).join('')}</div></div>
  <div class="two"><div class="card"><h3>Мой план поступления</h3><label for="st-sp">Кем хочу стать</label><select id="st-sp">${SP.map((x,i)=>`<option value="${i}" ${i==s.sp?'selected':''}>${esc(x[0])}</option>`).join('')}</select>
  <label for="st-rid">Мой регион</label><select id="st-rid">${R.map(r=>`<option value="${r.id}" ${r.id===s.rid?'selected':''}>${esc(r.name)}</option>`).join('')}</select>
  <label for="st-uni">Учебное заведение</label><select id="st-uni">${EDUS.map(e=>`<option value="${e.id}" ${e.id===s.uni?'selected':''}>${esc(e.n)}</option>`).join('')}</select>
  <label for="st-ent">Мой балл ЕНТ (если уже сдавал)</label><input id="st-ent" type="number" min="0" max="140" value="${esc(s.ent)}"><button class="btn" id="st-save" style="margin-top:12px">Сохранить план</button>
  ${S.admApps.me?`<p style="margin-top:12px"><span class="pill o">Заявление подано</span> в ${esc(EID[S.admApps.me.uni].n)}, статус: ${S.admApps.me.st}</p>`:`<button class="gh" id="st-apply" style="margin-top:10px;width:100%">Подать заявление в выбранное учебное заведение</button>`}</div>
  <div class="card"><h3>Где вас будут ждать</h3><p>Через 10 лет в регионе «${esc(RID[s.rid].short)}» по специальности «${esc(SP[s.sp][0].toLowerCase())}» прогнозный дефицит составит <b class="bd">${P(f.def)}</b>.</p><p class="mu">Самые дефицитные специальности в вашем регионе через 10 лет:</p>${bars(top,'hot',P)}
  <p class="note" style="margin-top:12px">Целевой грант даёт обучение за счёт государства с обязательством отработать в медорганизации региона, чаще всего в сельской местности. Условия уточняйте в правилах приёма текущего года.</p></div></div>
  <div class="card"><h3>Шаги поступления</h3>${['Сдать ЕНТ с профильными предметами для медицинских специальностей','Выбрать до четырёх вузов и программ, подать заявку на грант','Пройти дополнительные испытания, если они предусмотрены правилами приёма','Подать документы в приёмную комиссию: удостоверение, аттестат, сертификат ЕНТ, медицинскую справку','Дождаться результатов конкурса и зачисления','После вуза: интернатура или резидентура, затем сертификат специалиста и работа'].map((x,i)=>`<div class="rec row" style="flex-wrap:nowrap"><span class="av" style="width:32px;height:32px;font-size:14px;background:var(--pri)">${i+1}</span><span>${x}</span></div>`).join('')}<p class="mu">Перечень предметов, пороги и сроки определяются правилами приёма текущего года.</p></div>`}
 const e=u.edu?EID[u.edu]:null,apps=[...(S.admApps.me&&(!e||S.admApps.me.uni===e.id)?[{...S.admApps.me,n:U().n+' (вы)'}]:[]),...FN.slice(0,14).map((f,i)=>({id:'a'+i,n:LN[(i*7)%LN.length]+' '+f,ent:70+((i*37)%60),p:SP[(i*5)%11][0],g:i%3?'Грант':'Целевой грант',st:S.admApps[e?.id+'a'+i]||['Подано','Подано','Допущен к конкурсу','Зачислен'][i%4]}))];
 return head('Приёмная кампания',e?e.n:'Все медицинские вузы и колледжи')+`<div class="tiles">${tile('Заявлений',apps.length*(e?1:EDUS.length))}${tile('Целевые гранты',P(apps.filter(a=>a.g==='Целевой грант').length/apps.length,0),'от заявлений')}${tile('Средний балл ЕНТ',N(sum(apps,a=>a.ent||0)/apps.length))}${tile('Зачислено',apps.filter(a=>a.st==='Зачислен').length*(e?1:EDUS.length))}</div>
 <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Абитуриент</th><th class="n">ЕНТ</th><th>Программа</th><th>Основа</th><th>Статус</th><th></th></tr></thead><tbody>${apps.map(a=>`<tr><td>${esc(a.n)}</td><td class="n">${a.ent||'—'}</td><td>${esc(a.p||SP[a.sp]?.[0]||'')}</td><td>${a.g||'Грант'}</td><td><span class="pill ${a.st==='Зачислен'?'o':''}">${a.st}</span></td><td>${e&&a.st!=='Зачислен'&&a.id?`<button class="gh sm" data-admn="${a.id}">${a.st==='Подано'?'Допустить':'Зачислить'}</button>`:''}</td></tr>`).join('')}</tbody></table></div><p class="mu">Абитуриенты в прототипе являются примерами.</p></div>`;
},
law(){
 const u=U(),isLaw=u.sub==='law';const tabs=[['faq','Вопросы и ответы'],['ask',isLaw?'Обращения сотрудников':'Задать вопрос юристу'],['ai','ИИ-юрист'],['tpl','Шаблоны документов']];
 const FAQ=[['Можно ли работать без трудового договора?','Нет. Трудовые отношения оформляются письменным трудовым договором до начала работы. В платформе договор подписывается ЭЦП и попадает в систему учёта трудовых договоров, а ваш стаж учитывается автоматически.'],['Сколько длится ежегодный отпуск медработника?','Основной оплачиваемый отпуск составляет не менее 24 календарных дней. Для отдельных категорий медицинских работников предусмотрены дополнительные отпуска, их условия закрепляются законодательством, коллективным и трудовым договором.'],['Обязан ли я выходить на дежурства сверх графика?','Работа сверх нормы рабочего времени допускается только в случаях и порядке, установленных Трудовым кодексом, с учётом ограничений и с повышенной оплатой. Если вас привлекают регулярно без оформления, обратитесь к юристу через платформу.'],['Что делать, если на меня подали жалобу пациенты?','Не удаляйте записи медицинской документации и не давайте письменных объяснений без консультации. Запросите копию жалобы, подготовьте объяснительную по фактам и обратитесь к юристу организации или через платформу.'],['Как защищены мои персональные данные?','Полные данные видят только вы и кадровая служба вашей организации. Региональный и республиканский уровни получают обезличенные сводные данные, а все просмотры фиксируются в журнале аудита.'],['Можно ли уволиться по собственному желанию до конца отработки по целевому гранту?','Досрочное прекращение отработки обычно влечёт обязанность возместить затраты на обучение. Условия зависят от вашего договора о целевом обучении, поэтому прочитайте его и проконсультируйтесь с юристом.'],['Как обжаловать дисциплинарное взыскание?','Взыскание можно обжаловать в согласительной комиссии организации, в государственной инспекции труда или в суде в установленные сроки. Сохраните приказ и подготовьте письменные возражения.']];
 const TPL=[['Заявление на ежегодный отпуск',`Руководителю\n${u.org?OID[u.org].name:'медицинской организации'}\nот ${u.n}\n\nЗАЯВЛЕНИЕ\n\nПрошу предоставить мне ежегодный оплачиваемый трудовой отпуск с «__» ________ 20__ г. продолжительностью ___ календарных дней.\n\nДата _________   Подпись _________`],['Заявление об увольнении по собственному желанию',`Руководителю\n${u.org?OID[u.org].name:'медицинской организации'}\nот ${u.n}\n\nЗАЯВЛЕНИЕ\n\nПрошу расторгнуть со мной трудовой договор по моей инициативе с «__» ________ 20__ г.\n\nДата _________   Подпись _________`],['Объяснительная записка',`Руководителю\nот ${u.n}\n\nОБЪЯСНИТЕЛЬНАЯ ЗАПИСКА\n\nПо факту ____________________ сообщаю следующее: ____________________.\n\nДата _________   Подпись _________`],['Заявление о выдаче справки с места работы',`В кадровую службу\nот ${u.n}\n\nЗАЯВЛЕНИЕ\n\nПрошу выдать справку с места работы с указанием должности и стажа для предоставления по месту требования.\n\nДата _________   Подпись _________`]];
 let body='';
 if(lawt==='faq')body=`<div class="card" style="max-width:860px">${FAQ.map(([q,a])=>`<details class="rec"><summary>${q}</summary><p style="margin-top:8px">${a}</p></details>`).join('')}<p class="mu" style="margin-top:12px">Ответы носят общий характер и не заменяют консультацию юриста. Основные акты: Трудовой кодекс РК и Кодекс РК «О здоровье народа и системе здравоохранения».</p></div>`;
 if(lawt==='ask'){const demo=isLaw?[{id:'L-1',t:'Трудовой договор',q:'Почему в моём договоре не указана доплата за вредность?',who:'Сотрудник отделения реанимации',d:Date.now()-2*864e5,st:'Новое'},{id:'L-2',t:'Отпуск',q:'Можно ли разделить отпуск на две части?',who:'Медицинская сестра',d:Date.now()-4*864e5,st:'Новое'}]:[];const all=[...S.law.req,...demo];
  body=`<div class="two">${isLaw?'':`<div class="card"><h3>Новое обращение</h3><label for="lq-t">Тема</label><select id="lq-t">${['Трудовой договор','Отпуск и график','Оплата труда','Жалоба пациента','Дисциплинарное взыскание','Целевой грант и отработка','Другое'].map(x=>`<option>${x}</option>`).join('')}</select><label for="lq-q">Ваш вопрос</label><textarea id="lq-q" rows="5" placeholder="Опишите ситуацию. Не указывайте данные пациентов."></textarea><label class="chk" for="lq-anon"><input type="checkbox" id="lq-anon"> Не показывать моё имя работодателю</label><button class="btn" id="lq-add" style="margin-top:12px">Отправить юристу</button></div>`}
  <div style="${isLaw?'grid-column:1/-1':''}"><h3 style="margin:4px 4px 10px">${isLaw?'Входящие обращения':'Мои обращения'}</h3>${all.map(r=>{const a=S.law.ans[r.id];return`<div class="card"><div class="row" style="justify-content:space-between"><b>${esc(r.t)}</b><span class="pill ${a?'o':'r'}">${a?'Ответ готов':r.st||'В работе'}</span></div><p style="margin:8px 0">${esc(r.q)}</p><p class="mu">${r.who?esc(r.who)+' · ':''}${dd(r.d)}</p>${a?`<div class="note ok" style="margin:8px 0 0">${esc(a)}</div>`:isLaw?`<label for="la-${r.id}">Ответ</label><textarea id="la-${r.id}" rows="3"></textarea><button class="btn sm" data-lans="${r.id}" style="margin-top:8px">Отправить ответ</button>`:`<button class="gh sm" data-lchk="${r.id}">Проверить ответ (демо)</button>`}</div>`}).join('')||'<div class="card"><p class="mu">Обращений пока нет.</p></div>'}</div></div>`}
 if(lawt==='ai')body=`<div class="card" style="max-width:900px"><div class="note">ИИ-юрист даёт общую справку по трудовому праву и правам медработников Казахстана. Это не юридическая консультация: в сложных случаях обратитесь к юристу.</div><div id="lchat" style="display:grid;gap:10px;margin-bottom:12px"></div><form id="law-f" class="row" style="flex-wrap:nowrap"><textarea id="law-q" rows="2" placeholder="Например: может ли работодатель перевести меня в другое отделение без согласия?" style="flex:1"></textarea><button class="btn" type="submit" id="law-go">Спросить</button></form></div>`;
 if(lawt==='tpl')body=TPL.map(([t,x],i)=>`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${t}</h3><button class="gh sm" data-tplc="${i}">Копировать</button></div><div class="rep" id="tpl-${i}" style="margin-top:10px">${esc(x)}</div></div>`).join('')+'<p class="mu">Шаблоны являются образцами. Перед подачей проверьте текст с кадровой службой.</p>';
 return head('Юридическая помощь',isLaw?'Кабинет юриста организации':'Права и защита медицинских работников')+`<div class="row" style="margin-bottom:14px">${tabs.map(([k,l])=>`<button class="${lawt===k?'btn':'gh'} sm" data-lawt="${k}">${l}</button>`).join('')}</div>`+body;
}
});
let lchat=[];
const drawL=()=>{const c=$('lchat');if(!c)return;c.innerHTML='';for(const m of lchat){const d=document.createElement('div');d.style.cssText=m.r==='user'?'justify-self:end;background:var(--pri);color:#fff;padding:9px 13px;border-radius:14px;max-width:85%;white-space:pre-wrap':'white-space:pre-wrap;background:var(--panel);padding:10px 14px;border-radius:14px';d.textContent=m.t;c.appendChild(d)}};
VA_SOC.law=()=>drawL();
document.addEventListener('submit',async e=>{if(e.target.id!=='law-f')return;e.preventDefault();const q=$('law-q').value.trim();if(!q)return;const s=await SAMPLE;if(!s){toast('ИИ-помощник в пилотной версии выключен');return}
 lchat.push({r:'user',t:q},{r:'a',t:'Думаю…'});drawL();$('law-q').value='';const last=lchat.at(-1);
 const sys='Ты юридический помощник платформы для медицинских работников Казахстана. Отвечай по-русски, коротко и понятно, опираясь на Трудовой кодекс РК и Кодекс РК «О здоровье народа и системе здравоохранения». Не выдумывай номера статей, если не уверен. В конце одной фразой советуй обратиться к юристу при споре. Не проси персональные данные.';
 const hist=lchat.slice(0,-1).map(m=>({role:m.r==='user'?'user':'assistant',content:m.t}));hist[0]={role:'user',content:sys+'\n\nВопрос: '+hist[0].content};
 try{const r=await s(hist,{cache:false,onText:({text})=>{last.t=text||'Думаю…';drawL()}});last.t=r.text}catch(er){last.t=er?.code==='not_granted'?'Доступ к ИИ не разрешён.':'Не удалось получить ответ.'}drawL();log('Вопрос ИИ-юристу')});
document.addEventListener('input',e=>{if(e.target.id==='oq'){oq=e.target.value;render(true)}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.accr!==undefined){const u=U(),key=u.role+':'+(u.org||u.edu||u.reg||'rk');S.acc[key][+t.dataset.accr].r=t.value;log('Изменена роль пользователя учётной записи');save();toast('Роль изменена')}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;const u=U();
 if(d.ot!==undefined){ot=d.ot;render(true)}
 if(d.hrt){hrt=d.hrt;render(true)} if(d.lawt){lawt=d.lawt;render(true)}
 if(d.acco!==undefined){const key=u.role+':'+(u.org||u.edu||u.reg||'rk'),x=S.acc[key][+d.acco];x.on=x.on?0:1;x.inv=0;log((x.on?'Включён':'Отключён')+' пользователь учётной записи: '+x.n);save();render(true)}
 if(b.id==='ai-add'){const n=$('ai-n').value.trim();if(!n){toast('Укажите ФИО');return}const key=u.role+':'+(u.org||u.edu||u.reg||'rk');S.acc[key].push({n,r:$('ai-r').value,on:0,inv:1});log('Приглашён пользователь: '+n);save();toast('Приглашение отправлено');render(true)}
 if(d.hradd){const k=u.org+d.hradd;S.hr.add[k]=(S.hr.add[k]||0)+1;log('Добавлена штатная ставка: '+d.hradd);save();render(true)}
 if(b.id==='ho-add'){const no=(121+S.hr.orders.length)+'-К';S.hr.orders.unshift({no,t:$('ho-t').value,w:$('ho-w').value,d:Date.now(),st:u.sub==='head'?'Подписан':'На подписи'});log('Кадровый приказ № '+no+': '+$('ho-t').value);save();toast(u.sub==='head'?'Приказ подписан':'Приказ направлен руководителю');render(true)}
 if(d.hosign){const o=S.hr.orders.find(x=>x.no===d.hosign);if(o){o.st='Подписан';log('Подписан приказ № '+o.no);save();render(true)}}
 if(d.hvac){S.hr.vac[d.hvac]=1;log('Согласован отпуск сотрудника № '+d.hvac);save();render(true)}
 if(b.id==='st-save'){Object.assign(S.stu,{sp:+$('st-sp').value,rid:$('st-rid').value,uni:$('st-uni').value,ent:$('st-ent').value});save();toast('План сохранён');render(true)}
 if(b.id==='st-apply'){Object.assign(S.stu,{sp:+$('st-sp').value,rid:$('st-rid').value,uni:$('st-uni').value,ent:$('st-ent').value});S.admApps.me={uni:S.stu.uni,sp:S.stu.sp,ent:+S.stu.ent||0,g:'Грант',st:'Подано',id:'me'};log('Подано заявление на поступление');save();toast('Заявление подано');render(true)}
 if(d.admn){const e2=u.edu;const k=d.admn==='me'?null:e2+d.admn;if(k){const cur=S.admApps[k]||'Подано';S.admApps[k]=cur==='Подано'?'Допущен к конкурсу':'Зачислен'}else{S.admApps.me.st=S.admApps.me.st==='Подано'?'Допущен к конкурсу':'Зачислен'}log('Изменён статус абитуриента');save();render(true)}
 if(b.id==='lq-add'){const q=$('lq-q').value.trim();if(!q){toast('Опишите вопрос');return}S.law.req.unshift({id:'R-'+(100+S.law.req.length),t:$('lq-t').value,q,d:Date.now(),st:'В работе'});log('Обращение к юристу');save();toast('Обращение отправлено');render(true)}
 if(d.lchk){S.law.ans[d.lchk]='Юрист изучил ваш вопрос. Рекомендуем подготовить копии трудового договора и приказов и обратиться в кадровую службу с письменным заявлением. Если вопрос не решится, юрист поможет составить обращение в инспекцию труда. (демо-ответ)';save();render(true)}
 if(d.lans){const t=$('la-'+d.lans).value.trim();if(!t){toast('Напишите ответ');return}S.law.ans[d.lans]=t;log('Юрист ответил на обращение '+d.lans);save();render(true)}
 if(d.tplc!==undefined){navigator.clipboard.writeText($('tpl-'+d.tplc).textContent).then(()=>toast('Шаблон скопирован'),()=>toast('Не удалось скопировать'))}
});


/* ===== дежурства, биржа замен, наставничество, опросы, рейтинг работодателей ===== */
S.duty??={};S.swap??={posts:[],taken:{},conf:{}};S.ment??={req:{},me:false};S.surv??={my:null};S.rev??={my:[],rep:{}};
const MON='январь 2027',MD=31,MS=5;/* 1 января 2027 — пятница: индекс 4 от понедельника */
const SH_H={'Д':8,'Н':12,'С':24,'':0},NORM=160;
let dutyOrg=null,swf='all',rvf='all',rvq='';
function dutyRow(key,seedN){if(!S.duty[key]){const a=[];for(let d=0;d<MD;d++){const wd=(d+4)%7,h=(seedN*13+d*7)%11;a.push(wd>4?(h<2?'С':''):h<6?'Д':h<8?'Н':h===8?'С':'')}S.duty[key]=a}return S.duty[key]}
const tally=a=>{const hrs=a.reduce((s,c)=>s+SH_H[c],0),night=a.filter(c=>c==='Н'||c==='С').length*8;return{hrs,night,over:Math.max(0,hrs-NORM),cnt:a.filter(Boolean).length}};
const staffOf=oid=>W.filter(w=>w.oid===oid&&!(w.dup&&w.id>w.dup));
const SW0=(()=>{seed=4242;const a=[];for(let i=0;i<26;i++){const r=pick(R),o=pick(r.orgs),cand=SP.map((s,k)=>k).filter(k=>o.sp[k][4].pos>0),sp=pick(cand),day=1+Math.floor(rnd()*30),t=pick(['Д','Н','С']);a.push({id:'sw'+i,oid:o.id,rid:r.id,sp,day,t,pay:Math.round((t==='С'?60:t==='Н'?35:25)*rr(.9,1.4)),resp:Math.floor(rnd()*4)})}return a})();
const MENT=PEOPLE.filter(p=>p.sp!==null&&['p1','p2','p5','p6','p10','p12','p4','p3'].includes(p.id)).map(p=>({...p,yrs:8+p.id.charCodeAt(1)%15,mentees:p.id.charCodeAt(1)%4}));
const SQ=[['load','Нагрузка на работе приемлемая'],['pay','Зарплата соответствует моему труду'],['team','В коллективе хорошая атмосфера'],['boss','Руководство поддерживает сотрудников'],['grow','Есть возможности для развития'],['cond','Условия труда и оснащение достаточные'],['safe','Я чувствую себя защищённым от агрессии пациентов']];
const survBase=key=>Object.fromEntries(SQ.map(([k],i)=>[k,2.6+((hsh(key+k))%170)/100]));
const orgRating=o=>{const h=hsh(o.id);const base=3+(h%190)/100,my=S.rev.my.filter(r=>r.oid===o.id),sh=(typeof SH!=='undefined'?SH.revs||[]:[]).filter(r=>r.oid===o.id);const all=[...my,...sh];const n=12+h%60;return{avg:(base*n+sum(all,r=>r.st))/(n+all.length),n:n+all.length}};
const REVT=[['Сильный коллектив, есть у кого учиться','Много бумажной работы'],['Стабильная зарплата и соцпакет','Высокая нагрузка в отделении'],['Руководство идёт навстречу с графиком','Старое оборудование'],['Хорошие условия для молодых специалистов, дают жильё','Далеко от города'],['Современное оборудование','Много переработок без оплаты']];
const stars=v=>'★★★★★'.slice(0,Math.round(v))+'☆☆☆☆☆'.slice(0,5-Math.round(v));

Object.assign(VIEW,{
duty(){
 const u=U();
 if(u.lv==='ind'){const a=dutyRow('me',7),t=tally(a);const cells=[...Array(4).fill('<span></span>'),...a.map((c,d)=>`<button class="dc ${c?'s'+c:''}" data-mday="${d}" aria-label="${d+1} число: ${c||'выходной'}"><b>${d+1}</b>${c||'·'}</button>`)];
  return head('Мой график дежурств',MON+' · '+OID[S.me.oid].name)+`<div class="tiles">${tile('Смен',t.cnt)}${tile('Часов',t.hrs,'норма '+NORM)}${tile('Ночных часов',t.night)}${tile('Переработка',t.over+' ч',t.over?'оплачивается в повышенном размере':'нет',t.over>0)}</div>
  <div class="card"><div class="cal">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<span class="mu">${x}</span>`).join('')}${cells.join('')}</div><p class="mu" style="margin-top:10px">Д — дневная смена 8 ч, Н — ночная 12 ч, С — сутки 24 ч. Нажмите на смену, чтобы отдать её на <a href="#swap">биржу замен</a>.</p></div>`}
 const F=scopeF(),os=u.lv==='org'?[OID[u.org]]:orgsOf(F).slice(0,40);const o=u.lv==='org'?os[0]:OID[dutyOrg]||os[0];const st=staffOf(o.id);const rows=st.map(w=>({w,a:dutyRow(o.id+':'+w.id,w.id)}));
 const tot={hrs:sum(rows,r=>tally(r.a).hrs),over:sum(rows,r=>tally(r.a).over)};const edit=u.lv==='org'&&['head','hr'].includes(u.sub);
 return head('График дежурств и табель',o.name+' · '+MON)+(u.lv!=='org'?`<div class="filters"><div><label for="du-o">Организация</label><select id="du-o">${os.map(x=>`<option value="${x.id}" ${x.id===o.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div></div>`:'')+
 `<div class="tiles">${tile('Сотрудников в графике',rows.length)}${tile('Часов за месяц',N(tot.hrs))}${tile('Переработка',N(tot.over)+' ч',rows.filter(r=>tally(r.a).over>0).length+' сотрудников',tot.over>0)}${tile('Норма на сотрудника',NORM+' ч')}</div>
 <div class="card"><div class="scroll"><table class="duty"><thead><tr><th>Сотрудник</th>${Array.from({length:MD},(_,d)=>`<th class="${(d+4)%7>4?'we':''}">${d+1}</th>`).join('')}<th class="n">Часы</th><th class="n">Ночь</th><th class="n">Сверх</th></tr></thead><tbody>
 ${rows.map(({w,a})=>{const t=tally(a);return`<tr><td style="white-space:nowrap">${u.lv==='org'?esc(w.fio):'Сотрудник № '+w.id}<br><span class="mu">${esc(SP[w.sp][0])}</span></td>${a.map((c,d)=>`<td class="${(d+4)%7>4?'we':''}">${edit?`<button class="dg ${c?'s'+c:''}" data-dg="${w.id}:${d}">${c||'·'}</button>`:`<span class="dg ${c?'s'+c:''}">${c||'·'}</span>`}</td>`).join('')}<td class="n"><b>${t.hrs}</b></td><td class="n">${t.night}</td><td class="n ${t.over?'bd':''}">${t.over||''}</td></tr>`}).join('')}</tbody></table></div>
 <p class="mu" style="margin-top:10px">${edit?'Нажимайте на клетку, чтобы сменить: выходной → Д → Н → С. ':''}Табель формируется из графика автоматически; переработка сверх ${NORM} ч подсвечена.</p></div>`;
},
swap(){
 const u=U(),mine=u.lv==='ind';const all=[...S.swap.posts,...SW0].filter(s=>(swf==='all'||(swf==='sp'&&S.me&&s.sp===+S.me.sp)||(swf==='reg'&&S.me&&s.rid===OID[S.me.oid].rid)||(swf==='own'&&u.org&&s.oid===u.org))&&(u.lv!=='org'||s.oid===u.org||swf==='all'));
 const form=`<details class="card" ${u.lv==='org'?'open':''}><summary>${mine?'Отдать свою смену':'Разместить свободную смену'}</summary><div class="filters" style="margin-top:10px;background:none;border:0;box-shadow:none;padding:0"><div><label for="sw-sp">Специальность</label><select id="sw-sp">${SP.map((s,i)=>`<option value="${i}" ${S.me&&i===+S.me.sp?'selected':''}>${esc(s[0])}</option>`).join('')}</select></div><div><label for="sw-d">Число января</label><input id="sw-d" type="number" min="1" max="31" value="15"></div><div><label for="sw-t">Смена</label><select id="sw-t"><option value="Д">Дневная, 8 ч</option><option value="Н">Ночная, 12 ч</option><option value="С">Сутки, 24 ч</option></select></div><div><label for="sw-p">Оплата, тыс. ₸</label><input id="sw-p" type="number" value="35"></div></div><button class="btn" id="sw-add" style="margin-top:12px">Разместить</button></details>`;
 return head('Биржа замен','Свободные смены в медорганизациях')+`<div class="note">Взять смену можно только по своей специальности и при действующем сертификате. Смена оформляется договором совместительства или приказом и попадает в ваш табель.</div>`+(u.lv==='org'||mine?form:'')+
 `<div class="row" style="margin-bottom:12px">${[['all','Все смены'],...(S.me?[['sp','Моя специальность'],['reg','Мой регион']]:[]),...(u.org&&u.lv==='org'?[['own','Наши смены']]:[])].map(([k,l])=>`<button class="${swf===k?'btn':'gh'} sm" data-swf="${k}">${l}</button>`).join('')}</div>
 <div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${all.slice(0,40).map(s=>{const tk=S.swap.taken[s.id],cf=S.swap.conf[s.id];return`<div class="tile"><small>${s.day} января · ${{'Д':'дневная смена 8 ч','Н':'ночная смена 12 ч','С':'сутки 24 ч'}[s.t]}</small><h3 style="margin:6px 0 2px">${esc(SP[s.sp][0])}</h3><div class="mu">${esc(OID[s.oid].name)}</div><b style="font-size:22px;margin:8px 0">${N(s.pay)} тыс. ₸</b>
 ${s.mine?'<span class="pill">Ваша смена</span>':mine?(tk?`<span class="pill ${tk==='Подтверждено'?'o':'r'}">${tk}</span>`:`<button class="btn sm" data-swt="${s.id}">Взять смену</button>`):u.lv==='org'&&s.oid===u.org?(cf?'<span class="pill o">Замена найдена</span>':`<div class="row"><span class="mu">${s.resp||0} откликов</span>${s.resp?`<button class="btn sm" data-swc="${s.id}">Подтвердить</button>`:''}</div>`):`<span class="mu">${s.resp||0} откликов</span>`}</div>`}).join('')||'<p>Свободных смен нет.</p>'}</div>`;
},
mentor(){
 const u=U();
 if(u.lv==='ind'){const young=!S.me||S.me.stage<3;const m=MENT.filter(x=>!S.me||x.sp===+S.me.sp||x.rid===OID[S.me.oid].rid).concat(MENT).filter((x,i,a)=>a.indexOf(x)===i).slice(0,6);
  return head('Наставничество',young?'Найдите опытного коллегу, который поможет в первые годы':'Помогайте молодым коллегам')+
  `<div class="card cover" style="padding:22px"><h3 style="margin:0 0 6px">${S.ment.me?'Вы наставник':'Станьте наставником'}</h3><p style="color:#dfe5ea;margin:0 0 10px">Наставник встречается с подопечным раз в неделю, разбирает сложные случаи и помогает с карьерой. Наставничество учитывается при аттестации.</p>${S.me&&S.me.stage>=3?`<button class="${S.ment.me?'gh':'btn'} sm" id="mt-me">${S.ment.me?'Перестать быть наставником':'Я готов быть наставником'}</button>`:''}</div>
  <h3 style="margin:16px 4px 10px">Подходящие наставники</h3><div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${m.map(x=>{const st=S.ment.req[x.id];return`<div class="tile"><div class="row" style="flex-wrap:nowrap">${av(x.id,48)}<div>${linkP(x.id)}<div class="mu">${esc(x.role)} · ${esc(RID[x.rid].short)}</div></div></div><p class="mu" style="margin:8px 0">${x.yrs} лет опыта · подопечных: ${x.mentees}</p>${st?`<span class="pill ${st==='Принята'?'o':'r'}">${st==='Принята'?'Наставник согласился':'Заявка отправлена'}</span>${st==='Принята'?` <button class="gh sm" data-dm="${x.id}">Написать</button>`:''}`:`<button class="btn sm" data-mreq="${x.id}">Попросить о наставничестве</button>`}</div>`}).join('')}</div>`}
 const F=scopeF(),st=u.lv==='org'?staffOf(u.org):W.filter(w=>F.reg==='all'||w.rid===F.reg);const young=st.filter(w=>w.stage<3),pairs=young.slice(0,12).map((w,i)=>({w,m:st.filter(x=>x.stage>=8&&x.sp===w.sp)[0]}));
 return head('Наставничество',scopeName(F))+`<div class="tiles">${tile('Молодых специалистов',young.length,'стаж до 3 лет')}${tile('С наставником',pairs.filter(p=>p.m).length)}${tile('Без наставника',pairs.filter(p=>!p.m).length,'',pairs.some(p=>!p.m))}</div>
 <div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Молодой специалист</th><th>Специальность</th><th>Наставник</th></tr></thead><tbody>${pairs.map(p=>`<tr><td>${u.lv==='org'?esc(p.w.fio):'Специалист № '+p.w.id}</td><td>${esc(SP[p.w.sp][0])}</td><td>${p.m?(u.lv==='org'?esc(p.m.fio):'назначен'):'<span class="bd">не назначен</span>'}</td></tr>`).join('')}</tbody></table></div></div>`;
},
survey(){
 const u=U();
 if(u.lv==='ind'){const my=S.surv.my;
  return head('Опрос удовлетворённости','Анонимно · результаты видны только в обезличенном виде')+(my?`<div class="card"><h3>Спасибо! Ваши ответы учтены</h3><p class="mu">Отправлено ${dd(my.t)}. Результаты по организации появятся у руководства, когда ответят не менее 5 сотрудников.</p><button class="gh sm" id="sv-re">Пройти заново</button></div>`:
  `<div class="card" style="max-width:820px">${SQ.map(([k,q])=>`<div class="rec"><p style="margin:0 0 8px">${q}</p><div class="stars" role="radiogroup" aria-label="${q}">${[1,2,3,4,5].map(n=>`<button class="gh sm" data-sq="${k}:${n}">${n}</button>`).join('')}</div></div>`).join('')}
  <div class="rec"><p style="margin:0 0 8px">Насколько вероятно, что вы уйдёте из организации в ближайший год?</p><select id="sv-leave"><option value="0">Точно не уйду</option><option value="1">Скорее нет</option><option value="2">Не знаю</option><option value="3">Скорее да</option><option value="4">Уже ищу работу</option></select></div>
  <label for="sv-c">Что изменить в первую очередь?</label><textarea id="sv-c" rows="3"></textarea><button class="btn" id="sv-send" style="margin-top:12px">Отправить анонимно</button></div>`)}
 const F=scopeF(),key=u.org||F.reg||'rk',b=survBase(key);if(S.surv.my&&(!u.org||S.me?.oid===u.org))SQ.forEach(([k])=>{b[k]=(b[k]*30+S.surv.my.a[k])/31});
 const resp=20+hsh(key)%140,risk=.08+(hsh(key+'r')%14)/100;
 return head('Результаты опросов персонала',scopeName(F)+' · анонимно')+`<div class="tiles">${tile('Ответили',resp,'сотрудников за квартал')}${tile('Средняя оценка',N(sum(SQ,([k])=>b[k])/SQ.length,1)+' из 5')}${tile('Планируют уйти',P(risk,0),'в течение года',risk>.15)}${tile('Слабое место',SQ.slice().sort((x,y)=>b[x[0]]-b[y[0]])[0][1].split(' ').slice(0,2).join(' '),'',true)}</div>
 <div class="two"><div class="card"><h3>Оценки по вопросам</h3>${bars(SQ.map(([k,q])=>({l:q,v:b[k],c:b[k]<3.2?'hot':'cool'})),'',x=>N(x,1))}</div><div class="card"><h3>Что изменить в первую очередь</h3>${bars([['Повысить зарплату',.34],['Снизить нагрузку и переработки',.27],['Улучшить оснащение',.14],['Жильё и соцпакет',.13],['Обучение и карьера',.12]].map(([l,v])=>({l,v,c:'hot'})),'',x=>P(x,0))}<p class="mu" style="margin-top:10px">Результаты связаны с разделом <a href="#ret">Удержание и мотивация</a>. Ответы отдельных сотрудников не показываются.</p></div></div>`;
},
rating(){
 const u=U(),os=R.flatMap(r=>r.orgs).filter(o=>(rvf==='all'||o.type===rvf)&&(!rvq||(o.name+RID[o.rid].name).toLowerCase().includes(rvq.toLowerCase())));
 const list=os.map(o=>({o,r:orgRating(o)})).sort((a,b)=>b.r.avg-a.r.avg);const own=u.org&&u.lv==='org'?OID[u.org]:null;const myOrg=S.me?OID[S.me.oid]:null;
 const revs=o=>{const h=hsh(o.id);const d=REVT.slice(h%3,h%3+3).map((t,i)=>({id:o.id+'d'+i,st:3+((h+i)%3),p:t[0],c:t[1],a:1,t:Date.now()-(i+1)*9*864e5,oid:o.id}));return[...S.rev.my.filter(r=>r.oid===o.id),...((typeof SH!=='undefined'&&SH.revs)||[]).filter(r=>r.oid===o.id),...d]};
 const revHtml=r=>`<div class="rec"><b style="color:#1f7a3f">${stars(r.st)}</b> <span class="mu">${r.a?'Анонимно':'Сотрудник'} · ${dd(r.t)}</span><p style="margin:6px 0"><b>Плюсы:</b> ${esc(r.p)}</p><p style="margin:0"><b>Минусы:</b> ${esc(r.c)}</p>${S.rev.rep[r.id]?`<div class="note ok" style="margin:8px 0 0"><b>Ответ работодателя:</b> ${esc(S.rev.rep[r.id])}</div>`:own&&r.oid===own.id&&u.sub==='head'?`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="rr-${r.id}" placeholder="Ответить на отзыв" aria-label="Ответ"><button class="gh sm" data-rrep="${r.id}">Ответить</button></div>`:''}</div>`;
 if(own){const r=orgRating(own),rk=list.findIndex(x=>x.o.id===own.id)+1;return head('Отзывы о нас',own.name)+`<div class="tiles">${tile('Рейтинг',N(r.avg,1)+' из 5',stars(r.avg))}${tile('Отзывов',r.n)}${tile('Место среди всех',rk+' из '+list.length)}</div><div class="card">${revs(own).map(revHtml).join('')}</div>`}
 return head('Рейтинг работодателей','Отзывы медицинских работников о медорганизациях')+(myOrg?`<details class="card"><summary>Оставить отзыв о своём работодателе</summary><p class="mu">${esc(myOrg.name)}</p><label>Оценка</label><div class="stars">${[1,2,3,4,5].map(n=>`<button class="gh sm" data-rst="${n}">${n} ★</button>`).join('')}</div><label for="rv-p">Плюсы</label><input id="rv-p"><label for="rv-c">Минусы</label><input id="rv-c"><label class="chk" for="rv-a"><input type="checkbox" id="rv-a" checked> Анонимно</label><button class="btn" id="rv-add" style="margin-top:12px">Опубликовать отзыв</button></details>`:'')+
 `<input id="rvq" value="${esc(rvq)}" placeholder="Поиск по названию или региону" aria-label="Поиск работодателей" style="margin-bottom:10px"><div class="row" style="margin-bottom:12px">${['all',...new Set(ORGT.map(t=>t[4]))].map(k=>`<button class="${rvf===k?'btn':'gh'} sm" data-rvf="${esc(k)}">${k==='all'?'Все':esc(k)}</button>`).join('')}</div>
 ${list.slice(0,25).map((x,i)=>`<details class="card"><summary class="row" style="justify-content:space-between;flex-wrap:wrap;gap:4px 12px"><span><b>${i+1}. ${esc(x.o.name)}</b><br><span class="mu">${esc(x.o.type)} · ${plural(x.r.n,'отзыв','отзыва','отзывов')}</span></span><span style="color:#1f7a3f;font-weight:700;white-space:nowrap">${N(x.r.avg,1)} ${stars(x.r.avg)}</span></summary>${revs(x.o).map(revHtml).join('')}</details>`).join('')}<p class="mu">Рейтинг и отзывы в прототипе частично сгенерированы для примера.</p>`;
}
});
let rst=0;const sva={};
document.addEventListener('change',e=>{if(e.target.id==='du-o'){dutyOrg=e.target.value;render(true)}});
document.addEventListener('input',e=>{if(e.target.id==='rvq'){rvq=e.target.value;render(true)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,u=U();
 if(d.dg){const[wid,day]=d.dg.split(':'),k=u.org+':'+wid,a=S.duty[k],nx={'':'Д','Д':'Н','Н':'С','С':''};a[+day]=nx[a[+day]];save();render(true)}
 if(d.mday!==undefined){const a=S.duty.me,day=+d.mday;if(!a[day]){toast('В этот день у вас выходной');return}S.swap.posts.unshift({id:'my'+Date.now(),oid:S.me.oid,rid:OID[S.me.oid].rid,sp:+S.me.sp,day:day+1,t:a[day],pay:a[day]==='С'?60:a[day]==='Н'?35:25,resp:0,mine:1});log('Смена '+(day+1)+' января отдана на биржу замен');save();toast('Смена размещена на бирже замен');}
 if(d.swf){swf=d.swf;render(true)}
 if(d.swt){S.swap.taken[d.swt]='Ожидает подтверждения';save();render(true);const id=d.swt;setTimeout(()=>{S.swap.taken[id]='Подтверждено';const s=[...S.swap.posts,...SW0].find(x=>x.id===id);notify('Смена '+s.day+' января в «'+OID[s.oid].name+'» подтверждена','swap','');if(curView()==='swap')render(true)},4000)}
 if(d.swc){S.swap.conf[d.swc]=1;log('Подтверждена замена смены');save();toast('Замена подтверждена');render(true)}
 if(b.id==='sw-add'){const o=u.org?OID[u.org]:OID[S.me.oid];S.swap.posts.unshift({id:'my'+Date.now(),oid:o.id,rid:o.rid,sp:+$('sw-sp').value,day:Math.min(31,Math.max(1,+$('sw-d').value||1)),t:$('sw-t').value,pay:+$('sw-p').value||0,resp:u.lv==='org'?2:0,mine:u.lv==='ind'?1:0});log('Размещена смена на бирже замен');save();toast('Смена размещена');render(true)}
 if(d.mreq){S.ment.req[d.mreq]='Отправлена';save();render(true);const id=d.mreq;setTimeout(()=>{S.ment.req[id]='Принята';(S.soc.dm[id]??=[]).push([id,'Здравствуйте! С радостью буду вашим наставником. Давайте созвонимся на этой неделе.',Date.now()]);notify(person(id).n+' согласился(ась) стать вашим наставником','dm',id);if(curView()==='mentor')render(true)},4000)}
 if(b.id==='mt-me'){S.ment.me=!S.ment.me;save();toast(S.ment.me?'Вы в списке наставников':'Вы вышли из списка наставников');render(true)}
 if(d.sq){const[k,n]=d.sq.split(':');sva[k]=+n;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.sq.split(':')[1]<=+n))}
 if(b.id==='sv-send'){if(Object.keys(sva).length<SQ.length){toast('Ответьте на все вопросы');return}S.surv.my={a:{...sva},leave:+$('sv-leave').value,c:$('sv-c').value.trim(),t:Date.now()};log('Пройден анонимный опрос');save();toast('Спасибо, ответы учтены');render(true)}
 if(b.id==='sv-re'){S.surv.my=null;Object.keys(sva).forEach(k=>delete sva[k]);save();render(true)}
 if(d.rvf!==undefined){rvf=d.rvf;render(true)}
 if(d.rst){rst=+d.rst;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.rst<=rst))}
 if(b.id==='rv-add'){if(!rst){toast('Поставьте оценку');return}const p=$('rv-p').value.trim(),c=$('rv-c').value.trim();if(!p&&!c){toast('Напишите плюсы или минусы');return}const r={id:'rv'+Date.now(),oid:S.me.oid,st:rst,p:p||'—',c:c||'—',a:$('rv-a').checked?1:0,t:Date.now()};
  if(SH.on){SH.db.collection('reviews').doc(SH.uid.slice(0,12)+'_'+Date.now()).set({...r,uid:SH.uid}).then(()=>toast('Отзыв опубликован для всех'),()=>{S.rev.my.unshift(r);save();toast('Отзыв сохранён у вас')})}else{S.rev.my.unshift(r);save();toast('Отзыв опубликован')}rst=0;render(true)}
 if(d.rrep){const t=$('rr-'+d.rrep).value.trim();if(!t)return;S.rev.rep[d.rrep]=t;log('Ответ на отзыв');save();render(true)}
});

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

/* ===== картограмма: РК → область → район → населённый пункт → медорганизация ===== */
const KZO=[[70.96,42.27],[70.39,42.08],[69.07,41.38],[68.63,40.67],[68.26,40.66],[67.99,41.14],[66.71,41.17],[66.51,41.99],[66.02,41.99],[66.1,43.0],[64.9,43.73],[63.19,43.65],[62.01,43.5],[61.06,44.41],[60.24,44.78],[58.69,45.5],[58.5,45.59],[55.93,45.0],[55.97,41.31],[55.46,41.26],[54.76,42.04],[54.08,42.32],[52.94,42.12],[52.5,41.78],[52.45,42.03],[52.69,42.44],[52.5,42.79],[51.34,43.13],[50.89,44.03],[50.34,44.28],[50.31,44.61],[51.28,44.51],[51.32,45.25],[52.17,45.41],[53.04,45.26],[53.22,46.23],[53.04,46.85],[52.04,46.8],[51.19,47.05],[50.03,46.61],[49.1,46.4],[48.59,46.56],[48.69,47.08],[48.06,47.74],[47.32,47.72],[46.47,48.39],[47.04,49.15],[46.75,49.36],[47.55,50.45],[48.58,49.87],[48.7,50.61],[50.77,51.69],[52.33,51.72],[54.53,51.03],[55.72,50.62],[56.78,51.04],[58.36,51.06],[59.64,50.55],[59.93,50.84],[61.34,50.8],[61.59,51.27],[59.97,51.96],[60.93,52.45],[60.74,52.72],[61.7,52.98],[60.98,53.66],[61.44,54.01],[65.18,54.35],[65.67,54.6],[68.17,54.97],[69.07,55.39],[70.87,55.17],[71.18,54.13],[72.22,54.38],[73.51,54.04],[73.43,53.49],[74.38,53.55],[76.89,54.49],[76.53,54.18],[77.8,53.4],[80.04,50.86],[80.57,51.39],[81.95,50.81],[83.38,51.07],[83.94,50.89],[84.42,50.31],[85.12,50.12],[85.54,49.69],[86.83,49.83],[87.36,49.21],[86.6,48.55],[85.77,48.46],[85.72,47.45],[85.16,47.0],[83.18,47.33],[82.46,45.54],[81.95,45.32],[79.97,44.92],[80.87,43.18],[80.18,42.92],[80.26,42.35],[79.64,42.5],[79.14,42.86],[77.66,42.96],[76.0,42.99],[75.64,42.88],[74.21,43.3],[73.65,43.09],[73.49,42.5],[71.84,42.85],[71.19,42.7],[70.96,42.27]];
const KXY=([lon,lat])=>[(lon-46)*10*.67,(56-lat)*10];
const RSEED={zko:[50.6,50.8],atr:[47.2,52.6],man:[44.2,53.6],akt:[48.6,58.6],kos:[51.6,63.6],kzo:[45.0,64.2],ulu:[47.6,66.8],sko:[54.3,70.0],akm:[52.0,69.8],kar:[48.6,73.6],tur:[43.4,68.4],zha:[44.2,72.4],pav:[52.0,76.6],aba:[48.4,79.6],vko:[49.2,84.6],alr:[44.0,76.4],zht:[45.4,79.4]};
const RCAP={zko:['Уральск',51.23,51.37],atr:['Атырау',47.11,51.92],man:['Актау',43.65,51.17],akt:['Актобе',50.28,57.17],kos:['Костанай',53.21,63.62],kzo:['Кызылорда',44.85,65.51],ulu:['Жезказган',47.8,67.71],sko:['Петропавловск',54.87,69.15],akm:['Кокшетау',53.28,69.39],kar:['Караганда',49.81,73.09],tur:['Туркестан',43.3,68.25],zha:['Тараз',42.9,71.37],pav:['Павлодар',52.29,76.97],aba:['Семей',50.41,80.25],vko:['Усть-Каменогорск',49.95,82.61],alr:['Конаев',43.87,77.07],zht:['Талдыкорган',45.02,78.37],ast:['Астана',51.17,71.43],alm:['Алматы',43.24,76.89],shy:['Шымкент',42.32,69.59]};
const CDIST={ast:['Алматы','Байконыр','Есиль','Сарыарка','Нура'],alm:['Алатауский','Алмалинский','Ауэзовский','Бостандыкский','Жетысуский','Медеуский','Наурызбайский','Турксибский'],shy:['Абайский','Аль-Фарабийский','Енбекшинский','Каратауский','Туран']};
const VNAMES=['Акжар','Жанатурмыс','Кызылжар','Береке','Бирлик','Достык','Енбек','Жаналык','Карасу','Акбулак','Шолаккорган','Талапты','Каракемер','Аксай','Жетиген','Байтерек','Коктобе','Саумалколь','Тасты','Октябрь','Жибек жолы','Кайнар','Амангельды','Шалкар','Есет','Нура','Бесагаш','Каракол','Сарыбулак','Ынтымак'];
const clipHalf=(poly,a,b)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=[b[0]-a[0],b[1]-a[1]];const ins=p=>(p[0]-m[0])*n[0]+(p[1]-m[1])*n[1]<=0;const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],ip=ins(p),iq=ins(q);if(ip)out.push(p);if(ip!==iq){const dp=(p[0]-m[0])*n[0]+(p[1]-m[1])*n[1],dq=(q[0]-m[0])*n[0]+(q[1]-m[1])*n[1],t=dp/(dp-dq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}return out};
const vor=(outline,seeds)=>seeds.map((s,i)=>seeds.reduce((poly,o,j)=>j===i||poly.length<3?poly:clipHalf(poly,s,o),outline));
const pip=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const bbox=poly=>{const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);return[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
const ppath=poly=>'M'+poly.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L')+'Z';
const circ=(c,r,n=28)=>Array.from({length:n},(_,i)=>[c[0]+r*Math.cos(i/n*2*Math.PI),c[1]+r*Math.sin(i/n*2*Math.PI)]);
const rinP=(poly,rng)=>{const b=bbox(poly);for(let k=0;k<200;k++){const p=[b[0]+rng()*(b[2]-b[0]),b[1]+rng()*(b[3]-b[1])];if(pip(p,poly))return p}const s=poly.reduce((a,p)=>[a[0]+p[0],a[1]+p[1]],[0,0]);return[s[0]/poly.length,s[1]/poly.length]};
let GEO=null;
function geo(){if(GEO)return GEO;let s=2027;const rng=()=>(s=(s*16807)%2147483647)/2147483647;
 const out=KZO.map(KXY),obl=R.filter(r=>!r.city),seeds=obl.map(r=>KXY([RSEED[r.id][1],RSEED[r.id][0]])),polys=vor(out,seeds);const G={regs:{},orgAt:{},all:[]};let vn=0;
 R.forEach(r=>{const cap=RCAP[r.id],cp=KXY([cap[2],cap[1]]);let poly,isC=!!r.city;
  if(isC)poly=circ(cp,r.id==='alm'?3.2:2.6);else{poly=polys[obl.indexOf(r)]}
  const cpIn=isC||pip(cp,poly)?cp:KXY([RSEED[r.id][1],RSEED[r.id][0]]);
  const nd=isC?CDIST[r.id].length:5+Math.floor(rng()*4);const ds=isC?CDIST[r.id].map((_,i)=>[cp[0]+2*Math.cos(i/CDIST[r.id].length*6.28),cp[1]+2*Math.sin(i/CDIST[r.id].length*6.28)]):[cpIn,...Array.from({length:nd-1},()=>rinP(poly,rng))];
  const dp=vor(poly,ds);
  const dists=ds.map((c,i)=>{const id=r.id+'-d'+i,name=isC?CDIST[r.id][i]+' район':i===0?'г. '+cap[0]+' (областной центр)':'Район № '+i+' (демо)';
   const st=[];const ns=isC?0:3+Math.floor(rng()*4);
   st.push({id:id+'-s0',name:isC?CDIST[r.id][i]+' р-н, г. '+cap[0]:i===0?'г. '+cap[0]:'райцентр '+VNAMES[(vn++)%VNAMES.length],x:c[0],y:c[1],city:i===0||isC,orgs:[],faps:[]});
   for(let k=0;k<ns;k++){const p=rinP(dp[i],rng);st.push({id:id+'-s'+(k+1),name:'с. '+VNAMES[(vn++)%VNAMES.length],x:p[0],y:p[1],city:false,orgs:[],faps:[]})}
   return{id,name,poly:dp[i],c,st}});
  r.orgs.forEach((o,k)=>{let d,sx;if(isC){d=dists[k%dists.length];sx=d.st[0]}else if(o.rural){d=dists[1+Math.floor(rng()*(dists.length-1))];sx=d.st[1]||d.st[0]}else if(k===2){d=dists[1+(k%(dists.length-1))];sx=d.st[0]}else{d=dists[0];sx=d.st[0]}
   sx.orgs.push(o.id);G.orgAt[o.id]={r:r.id,d:d.id,s:sx.id};G.all.push({id:o.id,name:o.name,r:r.id,kind:'org'})});
  dists.forEach(d=>d.st.forEach((x,k)=>{if(!x.city){const n=1+Math.floor(rng()*2);for(let j=0;j<n;j++){const fid=x.id+'-f'+j,t=j===0&&k===1?'Врачебная амбулатория':j===0?'Фельдшерско-акушерский пункт':'Медицинский пункт';const f={id:fid,name:t+', '+x.name,type:t,staff:2+Math.floor(rng()*(t[0]==='В'?14:5)),vac:Math.floor(rng()*3),pop:300+Math.floor(rng()*(t[0]==='В'?4000:1500))};x.faps.push(f);G.orgAt[fid]={r:r.id,d:d.id,s:x.id,f};G.all.push({id:fid,name:f.name,r:r.id,kind:'fap'})}}}));
  G.regs[r.id]={r,poly,c:cp,cap:cap[0],isC,dists}});
 return GEO=G}
let gl={r:null,d:null,s:null,o:null},gm='def',gq='';
const orgDef=id=>agg({...scopeF(),reg:OID[id].rid,org:id,sp:'all',year:2026});
const regDef=rid=>agg({...scopeF(),reg:rid,org:'all',sp:'all',year:2026});
const mval=a=>gm==='def'?a.def:gm==='vac'?(a.pos-a.filled)/a.pos:gm==='d10'?Math.max(0,1-(a.d10||0)/60):a.def;
const mtxt=a=>gm==='def'?P(a.def):gm==='vac'?N(a.pos-a.filled)+' ставок':gm==='d10'?(a.d10?N(a.d10,1)+' на 10 000':'—'):P(a.def);
const distAgg=d=>{const ids=d.st.flatMap(x=>x.orgs);if(!ids.length){const rid=d.id.split('-')[0],a=regDef(rid),f=.75+(hsh(d.id)%60)/100;return{pos:a.pos,filled:a.filled,def:Math.min(.6,a.def*f),gap:a.gap*f,d10:a.d10?a.d10/f:0}}const as=ids.map(orgDef);const pos=sum(as,a=>a.pos),filled=sum(as,a=>a.filled);return{pos,filled,def:sum(as,a=>a.gap)/Math.max(1,pos),gap:sum(as,a=>a.gap)}};
const gk=(e,k,lbl,extra='')=>`role="button" tabindex="0" data-gl="${e}:${k}" aria-label="${esc(lbl)}" ${extra}`;

Object.assign(VIEW,{
geo(){
 const G=geo(),R0=gl.r&&G.regs[gl.r],D0=R0&&gl.d&&R0.dists.find(d=>d.id===gl.d),S0=D0&&gl.s&&D0.st.find(x=>x.id===gl.s);
 let vb,shapes='',labels='',marks='',side='';const mx=[];
 const OUT=KZO.map(KXY),ob=bbox(OUT);
 if(!R0){vb=[ob[0]-1,ob[1]-1,ob[2]-ob[0]+2,ob[3]-ob[1]+2];
  shapes=`<path d="${ppath(OUT)}" class="g-out"/>`+Object.values(G.regs).filter(x=>!x.isC).map(x=>{const a=regDef(x.r.id);return`<path d="${ppath(x.poly)}" fill="${color(Math.min(1,mval(a)/(gm==='vac'?.25:.3)))}" class="g-reg" ${gk('r',x.r.id,x.r.name+': '+mtxt(a))}><title>${esc(x.r.name)}: ${mtxt(a)}</title></path>`}).join('');
  labels=Object.values(G.regs).map(x=>{const a=regDef(x.r.id);const c=x.isC?x.c:(()=>{const b=bbox(x.poly);let p=KXY([RSEED[x.r.id][1],RSEED[x.r.id][0]]);return p})();return x.isC?`<g ${gk('r',x.r.id,x.r.name+': '+mtxt(a))} class="g-city"><circle cx="${x.c[0]}" cy="${x.c[1]}" r="2.6" fill="${color(Math.min(1,mval(a)/.3))}"/><text x="${x.c[0]+3.4}" y="${x.c[1]+1.6}" class="g-t">${esc(x.r.short)}</text></g>`:`<text x="${c[0]}" y="${c[1]}" class="g-t g-c" pointer-events="none">${esc(x.r.short)}</text><text x="${c[0]}" y="${c[1]+6}" class="g-t g-c g-v" pointer-events="none">${mtxt(a)}</text>`}).join('');
  side=`<h3 style="margin-top:0">Республика Казахстан</h3><p class="mu">${R.length} регионов · ${G.all.filter(x=>x.kind==='org').length} медорганизаций · ${G.all.filter(x=>x.kind==='fap').length} ФАП, амбулаторий и медпунктов</p>`+R.map(r=>{const a=regDef(r.id);return`<button class="g-li" data-gl="r:${r.id}"><span>${esc(r.name)}</span><b>${mtxt(a)}</b></button>`}).join('')}
 else{const pb=bbox(R0.poly),pad=R0.isC?1:1.5;
  if(!D0){vb=[pb[0]-pad,pb[1]-pad,pb[2]-pb[0]+2*pad,pb[3]-pb[1]+2*pad];
   shapes=`<path d="${ppath(R0.poly)}" class="g-out"/>`+R0.dists.map(d=>{const a=distAgg(d);return`<path d="${ppath(d.poly)}" fill="${a?color(Math.min(1,mval(a)/.3)):'#eef6f0'}" class="g-reg" ${gk('d',d.id,d.name+(a?': '+mtxt(a):''))}><title>${esc(d.name)}</title></path>`}).join('');
   marks=R0.dists.flatMap(d=>d.st).map(x=>`<circle cx="${x.x}" cy="${x.y}" r="${(vb[2]/(x.city?90:150)).toFixed(3)}" class="g-st${x.orgs.length?' has':''}"/>`).join('');
   labels=R0.dists.map(d=>`<text x="${d.c[0]}" y="${d.c[1]-.6}" class="g-t g-c g-sm" pointer-events="none">${esc(d.name.replace(' (областной центр)','').replace(' (демо)',''))}</text>`).join('');
   side=`<h3 style="margin-top:0">${esc(R0.r.name)}</h3><p class="mu">${R0.dists.length} ${R0.isC?'районов города':'районов и областной центр'} · ${R0.r.orgs.length} медорганизаций</p>`+R0.dists.map(d=>{const a=distAgg(d),n=d.st.reduce((s,x)=>s+x.orgs.length+x.faps.length,0);return`<button class="g-li" data-gl="d:${d.id}"><span>${esc(d.name)}<br><small class="mu">${d.st.length} нас. пунктов · ${n} объектов</small></span><b>${a?mtxt(a):''}</b></button>`}).join('')}
  else{const db=bbox(D0.poly),p2=R0.isC?.4:.8;vb=[db[0]-p2,db[1]-p2,db[2]-db[0]+2*p2,db[3]-db[1]+2*p2];
   shapes=R0.dists.map(d=>`<path d="${ppath(d.poly)}" class="${d===D0?'g-dsel':'g-dim'}"/>`).join('');
   const sc=vb[2]/60;
   marks=D0.st.map(x=>`<g ${gk('s',x.id,x.name)} class="g-stg${S0===x?' sel':''}"><circle cx="${x.x}" cy="${x.y}" r="${(x.city?.7:.5)*sc}" class="g-st${x.orgs.length?' has':''}"/><text x="${x.x+1.3*sc}" y="${x.y+.4*sc}" class="g-t" style="font-size:${1.6*sc}px">${esc(x.name)} · ${x.orgs.length+x.faps.length}</text></g>`).join('');
   const lst=(S0?[S0]:D0.st);
   side=`<h3 style="margin-top:0">${esc(S0?S0.name:D0.name)}</h3>`+(S0?'':`<p class="mu">${D0.st.length} населённых пунктов</p>`)+lst.map(x=>`${S0?'':`<p style="margin:12px 0 4px"><button class="lnk" data-gl="s:${x.id}">${esc(x.name)}</button></p>`}${[...x.orgs.map(id=>[id,OID[id].name,OID[id].type,mtxt(orgDef(id))]),...x.faps.map(f=>[f.id,f.name,'Первичная помощь на селе',f.staff+' сотр.'])].map(o=>`<button class="g-li" data-gl="o:${o[0]}"><span>${esc(o[1])}<br><small class="mu">${esc(o[2])}</small></span><b>${o[3]}</b></button>`).join('')||'<p class="mu">Медорганизаций нет.</p>'}`).join('')}}
 const crumbs=[['top','Казахстан'],...(R0?[['r:'+R0.r.id,R0.r.short]]:[]),...(D0?[['d:'+D0.id,D0.name.replace(' (демо)','')]]:[]),...(S0?[['s:'+S0.id,S0.name]]:[])];
 const card=gl.o?orgCard(gl.o):'';
 return head('Картограмма','Медорганизации Казахстана: от республики до населённого пункта')+
 `<div class="filters" style="grid-template-columns:2fr 1fr"><div style="position:relative"><label for="gq">Найти любую медорганизацию</label><input id="gq" placeholder="Название, город или село" value="${esc(gq)}" autocomplete="off">${gq.length>1?`<div class="g-sug">${G.all.filter(x=>x.name.toLowerCase().includes(gq.toLowerCase())).slice(0,8).map(x=>`<button data-gl="o:${x.id}">${esc(x.name)}<small class="mu"> · ${esc(RID[x.r].short)}</small></button>`).join('')||'<p class="mu" style="padding:8px">Не найдено</p>'}</div>`:''}</div><div><label for="gm">Показатель</label><select id="gm"><option value="def" ${gm==='def'?'selected':''}>Дефицит специалистов</option><option value="vac" ${gm==='vac'?'selected':''}>Вакантные ставки</option><option value="d10" ${gm==='d10'?'selected':''}>Врачей на 10 000 (меньше — темнее)</option></select></div></div>
 <div class="g-crumbs" role="navigation" aria-label="Уровень карты">${crumbs.map(([k,t],i)=>i<crumbs.length-1||gl.o?`<button class="lnk" data-gl="${k}">${esc(t)}</button>`:`<b>${esc(t)}</b>`).join(' <span class="mu">›</span> ')}${gl.o?' <span class="mu">›</span> <b>Организация</b>':''}</div>
 ${card}
 <div class="g-wrap"><div class="card g-map"><svg viewBox="${vb.map(v=>v.toFixed(2)).join(' ')}" style="font-size:${(vb[2]/42).toFixed(3)}px" role="img" aria-label="Карта: ${esc(crumbs.map(c=>c[1]).join(', '))}" preserveAspectRatio="xMidYMid meet">${shapes}${marks}${labels}</svg>
 <div class="row" style="justify-content:space-between;margin-top:8px"><span class="mu" style="font-size:13px">${R0?'Нажмите на '+(D0?'населённый пункт':'район'):'Нажмите на область или город'}, чтобы провалиться глубже. Границы районов и названия сёл условные (демо).</span><span class="mu" style="font-size:13px"><span class="g-lg"></span> лучше → хуже</span></div></div>
 <div class="card g-side">${side}</div></div>`;
}
});
function orgCard(id){const at=geo().orgAt[id];if(!at)return'';const r=RID[at.r];
 if(at.f){const f=at.f;return`<div class="card cover" style="padding:22px"><h2 style="margin:0 0 4px">${esc(f.name)}</h2><p style="margin:0">${esc(r.name)} · первичная медико-санитарная помощь на селе</p></div><div class="tiles">${tile('Сотрудников',f.staff)}${tile('Вакансий',f.vac)}${tile('Прикреплённое население',N(f.pop))}${tile('Подчинение','Районная больница')}</div>`}
 const o=OID[id],a=orgDef(id),st=staffOf(id),vac=(typeof V0!=='undefined'?V0:[]).filter(v=>v.oid===id),rt=typeof orgRating==='function'?orgRating(o):null;
 const sps=SP.map((s,k)=>{const x=agg({...scopeF(),reg:o.rid,org:id,sp:k,year:2026});return{s:s[0],x}}).filter(z=>z.x.pos>0).sort((p,q)=>q.x.def-p.x.def);
 return`<div class="card cover" style="padding:22px"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0 0 4px">${esc(o.name)}</h2><p style="margin:0">${esc(o.type)} · ${esc(o.own)} · ${esc(r.name)}</p></div><button class="gh sm" data-gl="close">Закрыть карточку</button></div></div>
 <div class="tiles">${tile('Штатных ставок',N(a.pos))}${tile('Занято',N(a.filled),P(a.staff))}${tile('Дефицит',P(a.def),N(a.gap)+' специалистов',a.def>.25)}${tile('Совместительство',N(a.k,2))}${tile('Вакансий',vac.length)}${rt?tile('Рейтинг работодателя',N(rt.avg,1)+' ★',rt.n+' отзывов'):''}</div>
 <div class="two"><div class="card"><h3 style="margin-top:0">Кадры по специальностям</h3><div class="scroll"><table class="stack"><thead><tr><th>Специальность</th><th class="n">Ставок</th><th class="n">Занято</th><th class="n">Дефицит</th></tr></thead><tbody>${sps.map(z=>`<tr><td>${esc(z.s)}</td><td class="n">${N(z.x.pos)}</td><td class="n">${N(z.x.filled)}</td><td class="n">${P(z.x.def)}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="card"><h3 style="margin-top:0">Сведения</h3><dl class="g-dl"><dt>Лицензия на медицинскую деятельность</dt><dd>действует (демо)</dd><dt>Аккредитация</dt><dd>${hsh(id)%3?'аккредитована (демо)':'на переаккредитации (демо)'}</dd><dt>Расположение</dt><dd>${esc(geo().regs[at.r].dists.find(d=>d.id===at.d).st.find(x=>x.id===at.s).name)}</dd><dt>Сотрудники в выборке</dt><dd>${st.length}: ${st.slice(0,4).map(w=>esc(w.fio)).join(', ')}${st.length>4?'…':''}</dd></dl>
 <h3>Открытые вакансии</h3>${vac.length?vac.slice(0,5).map(v=>`<p style="margin:4px 0">• ${esc(SP[v.sp][0])}</p>`).join(''):'<p class="mu">Нет открытых вакансий.</p>'}</div></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-gl]');if(!t)return;glGo(t.dataset.gl)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g[data-gl],path[data-gl]')){e.preventDefault();glGo(e.target.dataset.gl)}});
function glGo(v){const[k,id]=v.split(/:(.*)/);const G=geo();
 if(k==='top')gl={r:null,d:null,s:null,o:null};else if(k==='close')gl.o=null;else if(k==='r')gl={r:id,d:null,s:null,o:null};else if(k==='d')gl={...gl,d:id,s:null,o:null};else if(k==='s')gl={...gl,s:id,o:null};
 else if(k==='o'){const at=G.orgAt[id];gl={r:at.r,d:at.d,s:at.s,o:id};gq=''}
 render(true);if(k==='o')$('main').scrollIntoView({behavior:'smooth'})}
document.addEventListener('input',e=>{if(e.target.id==='gq'){gq=e.target.value;const p=e.target.selectionStart;render(true);const x=$('gq');x.focus();x.setSelectionRange(p,p)}});
document.addEventListener('change',e=>{if(e.target.id==='gm'){gm=e.target.value;render(true)}});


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
