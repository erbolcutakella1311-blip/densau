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
