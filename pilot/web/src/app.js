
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
