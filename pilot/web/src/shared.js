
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
