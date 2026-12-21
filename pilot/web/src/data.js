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
