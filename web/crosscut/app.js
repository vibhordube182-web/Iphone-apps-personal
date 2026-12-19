'use strict';
/* Crosscut web prototype. Vanilla JS, hash router, state in localStorage.
   Vote rules mirrored from the brief: one vote per user per debate per category,
   aggregates stay hidden until the user has voted, "changed my mind" is public. */

const KEY='crosscut.proto.v3';
const seed=()=>({
  logs:[
    {f:'parasite',rt:5,rw:false,txt:'Watched it knowing the ending and it still landed.',sp:false,d:'2026-12-02'},
    {f:'inception',rt:4.5,rw:true,txt:'',sp:false,d:'2026-12-05'},
    {f:'drive',rt:3.5,rw:false,txt:'The music carries it more than the story does.',sp:false,d:'2026-12-08'},
    {f:'whiplash',rt:4.5,rw:false,txt:'That last scene is a ten minute argument for obsession.',sp:true,d:'2026-12-10'},
    {f:'arrival',rt:4,rw:false,txt:'',sp:false,d:'2026-12-12'},
    {f:'fury',rt:4.5,rw:true,txt:'',sp:false,d:'2026-12-14'},
    {f:'succession',rt:4,rw:false,txt:'',sp:false,d:'2026-12-16'}
  ],
  watch:['dune2','br2049','pastlives'],
  follows:['maya','ines','lena','marc','dev','kofi','june'],
  votes:{'rc-interstellar':{side:'B',cats:{},changed:0}},
  minds:{},joined:{},muted:{},blocked:[],muteU:[],extra:{},react:{},likes:{},rev:{},
  seen:{'rc-interstellar':1},reports:[],removed:{},userDebates:[],userLists:[],chats:{},events:[],rl:[],banner:true,mod:false
});
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.logs)S=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const track=(name,p)=>{S.events.push({e:name,p:p||{},t:Date.now()});if(S.events.length>150)S.events.shift();save();try{console.debug('[crosscut:event]',name,p||{})}catch(e){}};

/* helpers */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n>=1000?(n/(n>=10000?1000:1000)).toFixed(n>=10000?1:1).replace(/\.0$/,'')+'K':String(n);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P={
  home:'M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z',
  films:'M4 5h16v14H4z M8 5v14 M16 5v14 M4 9.5h4 M4 14.5h4 M16 9.5h4 M16 14.5h4',
  debates:'M11 4H5a1 1 0 0 0-1 1v9l3-2.5h4z M13 9h6a1 1 0 0 1 1 1v9l-3-2.5h-4z',
  mine:'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z M5 18a2 2 0 0 1 2-2h12',
  messages:'M4 5h16v11H9l-5 4z',
  profile:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 20c0-4 4-6 8-6s8 2 8 6',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4',
  plus:'M12 5v14 M5 12h14',check:'M5 12l5 5 9-10',x:'M6 6l12 12 M18 6L6 18',
  flag:'M5 21V4 M5 4h11l-2 4 2 4H5',
  mute:'M6 17h12l-2-3V10a4 4 0 0 0-8 0v4z M4 4l16 16',
  block:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M6 6l12 12',
  reply:'M9 7L4 12l5 5 M4 12h10a6 6 0 0 1 6 6v1',
  heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z',
  up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  share:'M12 3v12 M7 8l5-5 5 5 M5 14v6h14v-6',
  dots:'M5 12h.01 M12 12h.01 M19 12h.01',
  badge:'M12 2l2.4 2 3.1-.2 1 3 2.6 1.8-.9 3 .9 3-2.6 1.8-1 3-3.1-.2L12 22l-2.4-2-3.1.2-1-3-2.6-1.8.9-3-.9-3 2.6-1.8 1-3 3.1.2z M8.5 12l2.5 2.5 4.5-5',
  arrow:'M5 12h14 M13 6l6 6-6 6',back:'M19 12H5 M11 6l-6 6 6 6',
  tv:'M3 7h18v12H3z M8 3l4 4 4-4',
  mark:'M6 4h12v17l-6-4-6 4z',
  lock:'M6 11h12v9H6z M8 11V8a4 4 0 0 1 8 0v3',
  quote:'M5 17v-4a5 5 0 0 1 5-5 M14 17v-4a5 5 0 0 1 5-5',
  star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  seam:'M12 3v18 M5 8h5v8H5z M14 6h5v12h-5z'
};
const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const logo=(s=26)=>`<svg width="${s}" height="${s*.86}" viewBox="0 0 28 24" aria-hidden="true"><rect x="1" y="7" width="7" height="14" rx="1.2" fill="#2d6bf0"/><rect x="12.2" y="1" width="3.6" height="22" rx="1" fill="#fff"/><rect x="20" y="4" width="7" height="14" rx="1.2" fill="#d6293f"/></svg>`;
const vb=u=>U[u].role!=='member'?`<span class="vb" title="Verified ${ROLE[U[u].role]}">${ic('badge',14)}<span class="sr">Verified ${ROLE[U[u].role]}</span></span>`:'';
const poster=(id,c='')=>{const f=FILMS[id],has=POSTERS.has(id);return `<div class="poster ${c} ${has?'has':''} ${TITLECARD.has(id)?'tc':''}" style="--h:${f.h}" role="img" aria-label="${esc(f.t)} poster">${has?`<img src="posters/${id}.jpg" alt="" loading="lazy" decoding="async">`:''}${f.type==='tv'?`<span class="tv tag">TV</span>`:''}<b>${esc(f.t)}</b></div>`};
const bd=(id,c='bd')=>POSTERS.has(id)?`<img class="${c}" src="posters/${id}.jpg" alt="" aria-hidden="true">`:`<span class="${c} bdf" style="--h:${FILMS[id].h}"></span>`;
const ava=(u,c='')=>`<span class="ava ${c}" style="--h:${U[u].hue}" aria-hidden="true">${esc(U[u].n.split(' ').map(w=>w[0]).join('').slice(0,2))}</span>`;
const stars=r=>`<span class="rate">${ic('star',12)}${r.toFixed(1)}</span>`;
const fdate=d=>{const t=new Date(d+'T12:00:00');return t.getDate()+' '+t.toLocaleString('en',{month:'short'})};
const mvh=m=>m==='new'?`<span class="mv nw">NEW</span>`:m>0?`<span class="mv up">${ic('up',12)}${m}</span>`:m<0?`<span class="mv dn">${ic('down',12)}${-m}</span>`:`<span class="mv fl">—</span>`;
const dbs=()=>[...S.userDebates,...DB_BASE];
const D=id=>dbs().find(d=>d.id===id);
const typeName={h2h:'Head to head',review:'Review challenge',open:'Open topic',team:'Team debate'};
const sideLabel=(d,k)=>d.type==='h2h'?FILMS[d.films[k==='A'?0:1]].t:d[k].l;

/* tallies. Aggregates are only ever drawn after a vote exists. */
function tally(d){let A=d.base.A,B=d.base.B;const v=S.votes[d.id];if(v){v.side==='A'?A++:B++}const n=A+B;return{A,B,n,pA:n?Math.round(A/n*100):50}}
function catTally(d,c){const b=d.cats[c];const k=(S.votes[d.id]||{cats:{}}).cats[c];let n=b.n,A=Math.round(b.pA/100*b.n);if(k){n++;if(k==='A')A++}return{n,pA:Math.round(A/n*100)}}
const todayTotal=()=>dbs().reduce((a,d)=>a+(d.today||0)+(S.votes[d.id]?1:0),0);
const threadOf=id=>[...(TH[id]||[]),...(S.extra[id]||[])];
const replyCount=id=>threadOf(id).filter(m=>m.id).length;
const unread=id=>{const v=S.votes[id];if(!v||S.muted[id])return 0;const s=S.seen[id];return s===undefined?0:Math.max(0,replyCount(id)-s)};
const loops=()=>dbs().filter(d=>S.votes[d.id]&&!d.ended);

/* animation flags: bars slide from 50 when a vote lands */
const ANIM=new Set();
function splitBar(key,pA,l,{slim=false,sideA='',sideB='',nolabel=false}={}){
  const an=ANIM.has(key)&&!reduce;
  return `<div class="split ${slim?'slim':''}" style="--p:${an?50:pA}" data-p="${pA}" ${an?'data-anim':''} role="img" aria-label="${esc(sideA||'A')} ${pA} percent, ${esc(sideB||'B')} ${100-pA} percent">
    <div class="sa"><span ${an?`data-count="${pA}"`:''}>${an?'50':pA}%</span></div><div class="sb"><span ${an?`data-count="${100-pA}"`:''}>${an?'50':100-pA}%</span></div><i class="seam"></i></div>
    ${nolabel?'':`<div class="sl"><span class="tA">A · ${esc(sideA)}</span><span class="tB">${esc(sideB)} · B</span></div>`}`;
}
const lockedBar=(msg='Pick a side to reveal the split',slim=false)=>`<div class="split locked ${slim?'slim':''}" aria-label="Split hidden until you vote">${slim?'':`<div class="lk">${ic('lock',13)}${msg}</div>`}<i class="seam"></i></div>`;

function picks(d){
  const v=S.votes[d.id];
  const lab=k=>sideLabel(d,k),sub=k=>d.type==='h2h'?'':(d[k].s||'');
  return `<div class="picks ${v?'done':''}" role="group" aria-label="Pick a side">`+['A','B'].map(k=>{
    const on=v&&v.side===k,verb=d.type==='team'&&!v?'Join ':'';
    return `<button class="pick s${k} ${on?'on':''}" ${v?'disabled':''} data-a="vote" data-d="${d.id}" data-s="${k}" aria-label="${verb}${esc(lab(k))}">
      <span class="pk">${k==='A'?'◐ A':'B ◑'}</span>${on?`<span class="yours">${ic('check',11)} Your pick</span>`:''}
      <b>${esc(lab(k))}</b>${sub(k)?`<small>${esc(sub(k))}</small>`:''}</button>`}).join('')+`</div>`;
}
const proof=d=>{const t=tally(d);return `<div class="proof"><b>${fmt(t.n)}</b> picked a side · <b>${fmt((d.today||0)+(S.votes[d.id]?1:0))}</b> votes today${d.type==='team'?` · <b>${d.members.A+d.members.B+(S.joined[d.id]?1:0)}</b> on teams`:''}</div>`};
function resultBlock(d,keyp=''){
  const v=S.votes[d.id];
  if(!v)return lockedBar();
  const t=tally(d);return splitBar(keyp+d.id,t.pA,0,{sideA:sideLabel(d,'A'),sideB:sideLabel(d,'B')});
}

/* debate card (lists) */
function debateCard(d,{hero=false}={}){
  const v=S.votes[d.id];const f=d.film?FILMS[d.film]:null;
  let subj='';
  if(d.type==='h2h'||d.type==='team')subj=`<div class="vs">${poster(d.films[0],'sm w-sm')}<i>vs</i>${poster(d.films[1],'sm w-sm')}</div>`;
  else if(d.type==='review'){const r=REVIEWS.find(x=>x.id===d.rev);subj=r?`<div class="quote"><span class="v-critic">“${esc(r.txt.split('.')[0])}.”</span><div class="meta" style="margin-top:4px">${esc(U[r.u].n)} ${vb(r.u)} · ${esc(U[r.u].outlet)}</div></div>`:''}
  else if(f)subj=`<div class="meta">${esc(f.t)} · ${f.y}</div>`;
  return `<article class="card dcard">
    <div class="row between"><span class="fmt">${typeName[d.type]}</span>${d.ended?'<span class="tag">Ended</span>':v?'<span class="tag a">Joined</span>':`<span class="meta">${d.left||''}</span>`}</div>
    <a class="q" href="#debate-${d.id}">${esc(d.q)}</a>${subj}
    ${v?resultBlock(d):picks(d)}${v?'':lockedBar('Pick a side to reveal the split')}
    <div class="row between" style="margin-top:6px">${proof(d)}<a class="pill-link" href="#debate-${d.id}">${d.ended?'Result':'Open'} ${ic('arrow',14)}</a></div></article>`;
}

/* reviews */
function stance(r){const m=S.logs.find(l=>l.f===r.f);if(!m)return'';const dv=Math.abs(m.rt-r.rt);return dv<=.5?`<span class="stance" style="color:var(--bt)">Agrees with you</span>`:dv>=1.5?`<span class="stance" style="color:var(--rt)">Challenges your take</span>`:''}
function reviewCard(r){
  const u=U[r.u],f=FILMS[r.f],crit=u.role==='critic',key='rv'+r.id,hid=r.sp&&!S.rev[key],liked=S.likes[r.id];
  const challenged=dbs().find(d=>d.rev===r.id);
  return `<article class="card rv">
    <header class="rv-h">${ava(r.u)}<div class="grow ell"><a href="#user-${r.u}"><b>${esc(u.n)}</b></a>${vb(r.u)}<div class="meta ell">${crit?esc(u.outlet):'@'+esc(u.h)}</div></div>${stars(r.rt)}</header>
    <a class="row" href="#film-${r.f}">${poster(r.f,'xs w-xs')}<div class="grow"><div class="ttl">${esc(f.t)} <span class="dim" style="font-weight:400">${f.y}</span></div><div class="row" style="gap:6px;margin-top:3px">${r.rw?'<span class="tag">Rewatch</span>':''}${f.type==='tv'?'<span class="tag">TV</span>':''}${stance(r)}</div></div></a>
    <div class="rv-body ${hid?'blur':''}"><div class="txt ${crit?'v-critic':'v-casual'}" ${hid?'aria-hidden="true"':''}>${esc(r.txt)}</div>${hid?`<button class="reveal" data-a="reveal" data-k="${key}"><span>${ic('eye',14)} Spoiler · tap to reveal</span></button>`:''}</div>
    <div class="rv-foot"><button class="lk-btn" aria-pressed="${!!liked}" data-a="like" data-k="${r.id}">${ic('heart',16)}${liked?'Liked':'Like'}</button>
    <div class="acts"><button class="pill-link" data-a="challengeRev" data-r="${r.id}">${ic('flag',13)} ${challenged?'See challenge':'Challenge this review'}</button></div></div></article>`;
}

/* ---------- views ---------- */
const VIEWS={};
const sec=(h,more='')=>`<div class="sec"><h2>${h}</h2>${more}</div>`;

VIEWS.home=()=>{
  const hero=D('inarritu'),f=FILMS.inarritu,v=S.votes.hero;
  const lp=loops();
  const feed=REVIEWS.filter(r=>S.follows.includes(r.u)&&!S.blocked.includes(r.u)&&!S.muteU.includes(r.u));
  const tr=TREND.map((t,i)=>{const f=FILMS[t.f];return `<a class="trow" href="#film-${t.f}"><span class="rank">${i+1}</span>${poster(t.f,'sm w-sm')}<div class="grow"><div class="ttl ell">${esc(f.t)}</div><div class="meta">${f.y} · ${esc(f.g)}</div></div><div style="text-align:right">${mvh(t.mv)}<div class="meta mono" style="font-size:11px">${fmt(f.w)} watched</div></div></a>`}).join('');
  const t0=TREND[0],f0=FILMS[t0.f];
  const feat=`<a class="feat" href="#film-${t0.f}">${bd(t0.f,'fimg')}<div class="fin"><span class="lab" style="color:var(--tx)">№1 this week</span><div class="t-head" style="font-size:30px;line-height:1;margin:6px 0 4px">${esc(f0.t)}</div><div class="meta" style="color:#c9c9d2">${esc(f0.d)} · ${mvh(t0.mv)} · ${fmt(f0.w)} watched</div></div></a>`;
  const hd=dbs().filter(d=>d.type==='review'&&!d.ended);
  const h2=D('inc-int');
  return `
  <div class="ticker" aria-label="Daily updates"><span class="lab">Cut in · today</span><div class="track">${ticker()}${ticker()}</div></div>
  <div class="page">
    <h1 class="h1">Take a side.</h1><p class="sub">Log it. Argue it. Find out who is wrong.</p>
    ${lp.length?`${sec('Open loops',`<span class="lab">${lp.length} pinned</span>`)}<div class="stack">${lp.map(openLoop).join('')}</div>`:''}
    ${sec('Hot debate',`<span class="live"><i></i>Live</span>`)}
    <div class="hero">${bd("inarritu","hbd")}<span class="glowA"></span><span class="glowB"></span><div class="row between"><span class="fmt">${typeName.open}</span><span class="meta">${hero.left}</span></div>
      <div class="q">${esc(hero.q)}</div>
      <a class="film" href="#film-inarritu">${poster('inarritu','sm w-sm')}<div class="meta">${esc(f.d)}<br>New release · title placeholder</div></a>
      ${S.votes.inarritu?resultBlock(hero):picks(hero)}${S.votes.inarritu?'':lockedBar()}
      <div class="row between" style="margin-top:8px">${proof(hero)}<a class="pill-link" href="#debate-inarritu">Open debate ${ic('arrow',14)}</a></div></div>
    ${sec('Now watching',`<span class="lab">Followed</span>`)}
    <div class="hs">${NOWW.filter(n=>S.follows.includes(n.u)).map(n=>`<a href="#film-${n.f}" style="width:92px">${poster(n.f,'w-md')}<div class="row" style="gap:6px;margin-top:6px">${ava(n.u,'')} <span class="meta ell">${esc(U[n.u].h)}</span></div></a>`).join('')||'<div class="empty" style="width:100%">Follow people to see what they are watching.</div>'}</div>
    ${sec('Trending now','<a href="#films">All films</a>')}
    ${feat}<div class="card" style="padding:4px 14px;margin-top:10px">${tr.split('</a>').slice(1).join('</a>').replace(/^<a class="trow"/,'<a class="trow"')}</div>
    ${sec('Head to head')}${debateCard(h2)}
    ${sec('Hot review challenges','<a href="#debates">All debates</a>')}
    <div class="stack">${hd.map(d=>debateCard(d)).join('')}</div>
    ${sec('Reviews from people you follow',`<span class="lab">${S.follows.length} followed</span>`)}
    <div class="stack">${feed.length?feed.map(reviewCard).join(''):'<div class="empty">Nobody followed yet. Follow a few people from their profile.</div>'}</div>
    ${sec('Themed lists')}
    <div class="hs">${[...S.userLists,...LISTS].map(listTile).join('')}</div>
    ${sec('Recommended by members')}
    <div class="hs">${MEMBER_RECS.map(m=>`<a href="#film-${m.f}" style="width:104px">${poster(m.f,'w-md')}<div class="meta ell" style="margin-top:6px">via @${esc(U[m.u].h)}</div></a>`).join('')}</div>
    ${sec('Recommended by verified creators')}
    <div class="stack">${CREATOR_RECS.map(c=>`<a class="card row top" href="#film-${c.f}">${poster(c.f,'sm w-sm')}<div class="grow"><div class="row" style="gap:6px"><b>${esc(U[c.u].n)}</b>${vb(c.u)}<span class="tag">${ROLE[U[c.u].role]}</span></div><div class="ttl" style="margin:4px 0">${esc(FILMS[c.f].t)}</div><div class="v-critic" style="font-size:14px;color:var(--dim)">“${esc(c.q)}”</div></div></a>`).join('')}</div>
    ${sec('Box office vs artistic cinema')}
    <div class="na"><b>Unavailable in this prototype</b>Box office and critic scores need a licensed data source. The first release leaves this section out or shows it like this.</div>
    ${sec('Trending cast and crew')}
    <div class="hs">${CREW.map(c=>`<div class="card" style="width:128px;padding:12px"><span class="ava lg" style="--h:${(c.n.length*37)%360}">${esc(c.n.split(' ').map(w=>w[0]).join('').slice(0,2))}</span><div class="ttl" style="margin-top:10px;font-size:13.5px">${esc(c.n)}</div><div class="row between" style="margin-top:4px"><span class="meta">${c.r}</span>${mvh(c.mv)}</div></div>`).join('')}</div>
    ${footer()}
  </div>`;
};
function ticker(){
  const a=D('inc-int'),ta=tally(a),items=[
    ['Trending',`${FILMS.inarritu.t} enters at #1`],
    ['Debate moved',`Inception vs Interstellar: ${sideLabel(a,ta.pA>=50?'A':'B')} leads by ${Math.abs(ta.pA*2-100)} points`],
    ['List updated','Films that feel like a game'],
    ['Cast',`Tom Cruise is trending`],
    ['Votes today',`${fmt(todayTotal())} across all debates`],
    ['Ended','Parasite’s ending: Honest wins']
  ];
  return items.map(i=>`<span><em>${i[0]}</em>${esc(i[1])}</span>`).join('');
}
function openLoop(d){
  const v=S.votes[d.id],n=unread(d.id),m=S.muted[d.id];
  return `<a class="card pin ${m?'mutedd':''}" href="#debate-${d.id}">${n?`<span class="nb" aria-label="${n} new replies">${n}</span>`:`<span class="nb" style="background:var(--line2);color:var(--dim)">·</span>`}<div class="grow"><div class="ttl ell">${esc(d.q)}</div><div class="meta">You: <span style="color:var(--${v.side==='A'?'bt':'rt'})">${v.side} · ${esc(sideLabel(d,v.side))}</span> · ${n?`${n} new ${n>1?'replies':'reply'}`:m?'Muted':'No new replies'}</div></div>${ic('arrow',16)}</a>`;
}
function listTile(l){
  return `<div class="card" style="width:190px;padding:12px"><div style="display:flex;gap:4px;height:70px;overflow:hidden;border-radius:6px">${l.films.slice(0,4).map((f,i)=>`<div style="flex:1;min-width:0">${poster(f,'xs')}</div>`).join('')||''}</div><div class="ttl" style="margin-top:10px;font-size:14px;line-height:1.25">${esc(l.n)}</div><div class="meta">by @${esc(U[l.by]?U[l.by].h:'you')} · ${l.films.length} films</div></div>`;
}
const footer=()=>`<div class="foot"><b style="color:var(--tx);font-weight:500">House rule: ${RULES}</b><br>Prototype: titles are real, but every person, outlet, review and count is sample data. The real build pulls film data from TMDB (attribution required) and streaming availability from JustWatch via TMDB.</div>`;

VIEWS.films=()=>{
  const flt=VIEWS._flt||'all';
  const list=Object.entries(FILMS).filter(([id,f])=>flt==='all'||(flt==='tv'?f.type==='tv':flt==='film'?f.type==='film':!!f.ph)).sort((a,b)=>b[1].w-a[1].w);
  return `<div class="page"><h1 class="h1">Films</h1><p class="sub">Real titles, sample numbers. Tap one to see where the argument is.</p>
  <div class="chips" role="group" aria-label="Filter">${[['all','All'],['film','Film'],['tv','TV'],['new','New']].map(c=>`<button class="chip" aria-pressed="${flt===c[0]}" data-a="flt" data-v="${c[0]}">${c[1]}</button>`).join('')}</div>
  <div style="margin-top:12px">${list.map(([id,f])=>{const n=dbs().filter(d=>d.film===id||(d.films||[]).includes(id)).length;return `<div class="trow"><a class="row grow" href="#film-${id}" style="min-width:0">${poster(id,'sm w-sm')}<div class="grow"><div class="ttl ell">${esc(f.t)}</div><div class="meta">${f.y} · ${esc(f.d.replace('Created by ',''))}</div><div class="meta">${f.crowd?`${f.crowd.toFixed(1)} crowd · `:''}${n?`${n} debate${n>1?'s':''}`:'No debates yet'}</div></div></a>
    <button class="ib" aria-pressed="${S.watch.includes(id)}" data-a="watch" data-f="${id}" aria-label="${S.watch.includes(id)?'Remove from':'Add to'} watchlist: ${esc(f.t)}">${ic('mark',16)}</button></div>`}).join('')}</div>${footer()}</div>`;
};

VIEWS.film=id=>{
  const f=FILMS[id];if(!f)return VIEWS.home();
  const log=S.logs.find(l=>l.f===id),ds=dbs().filter(d=>d.film===id||(d.films||[]).includes(id)),rv=REVIEWS.filter(r=>r.f===id);
  return `<div class="page fp"><div class="fbd">${bd(id)}</div><a class="back" href="#films">${ic('back',16)} Films</a>
  <div class="row top" style="gap:16px">${poster(id,'w-lg')}<div class="grow"><div class="row" style="gap:6px;margin-bottom:8px"><span class="tag">${f.type==='tv'?'TV':'Film'}</span>${f.ph?'<span class="tag a">New release</span>':''}</div>
    <h1 class="h1" style="font-size:36px">${esc(f.t)}</h1><div class="meta">${f.y} · ${esc(f.d)}</div><div class="meta">${esc(f.g)}</div>${f.crowd?`<div class="row" style="margin-top:10px;gap:6px"><span class="big mono" style="font-size:22px">${f.crowd.toFixed(1)}</span><span class="meta">crowd, sample</span></div>`:''}</div></div>
  <p style="margin:18px 0 6px;color:#d4d4db">${esc(f.line)}</p>
  <div class="row" style="gap:8px;margin:16px 0 4px;flex-wrap:wrap"><button class="btn pri grow" data-a="logOpen" data-f="${id}">${log?'Log a rewatch':'Cut in · log it'}</button><button class="btn" aria-pressed="${S.watch.includes(id)}" data-a="watch" data-f="${id}">${ic('mark',15)} ${S.watch.includes(id)?'On watchlist':'Watchlist'}</button></div>
  ${log?`<div class="meta" style="margin-top:8px">You logged this ${fdate(log.d)} · ${stars(log.rt)}</div>`:''}
  ${sec('Cast')}<div class="chips">${f.cast.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div>
  ${sec('Where to watch')}<div class="na"><b>Availability by country</b>Comes from TMDB’s JustWatch data in the real build, with attribution.</div>
  ${sec('Debates',`<span class="lab">${ds.length}</span>`)}<div class="stack">${ds.length?ds.map(d=>debateCard(d)).join(''):'<div class="empty">Nobody has started one. Start the first.</div>'}<button class="btn full" data-a="newDebate" data-f="${id}">${ic('plus',15)} Start a debate</button></div>
  ${rv.length?`${sec('Reviews')}<div class="stack">${rv.map(reviewCard).join('')}</div>`:''}${footer()}</div>`;
};

VIEWS.debates=()=>{
  const t=VIEWS._dt||'all';
  const list=dbs().filter(d=>t==='all'||d.type===t);
  const lp=loops();
  return `<div class="page"><div class="row between top"><div><h1 class="h1">Debates</h1><p class="sub">Pick a side first. Then the argument opens.</p></div><button class="btn sm" data-a="newDebate">${ic('plus',14)} New</button></div>
  <div class="hs" style="margin-bottom:6px">${[['all','All'],['h2h','Head to head'],['review','Review challenge'],['open','Open topic'],['team','Team']].map(c=>`<button class="chip" aria-pressed="${t===c[0]}" data-a="dtype" data-v="${c[0]}">${c[1]}</button>`).join('')}</div>
  ${lp.length?`${sec('Open loops',`<span class="lab">${lp.length}</span>`)}<div class="stack">${lp.map(openLoop).join('')}</div>`:''}
  ${sec('Live now')}<div class="stack">${list.filter(d=>!d.ended).map(d=>debateCard(d)).join('')||'<div class="empty">No debates in this format yet.</div>'}</div>
  ${list.some(d=>d.ended)?`${sec('Ended')}<div class="stack">${list.filter(d=>d.ended).map(d=>debateCard(d)).join('')}</div>`:''}${footer()}</div>`;
};

function msgHTML(d,m,v){
  if(m.kind==='mind')return `<div class="mindline">${ic('seam',16)}<span><b>${esc(U[m.u]?U[m.u].n:'Someone')}</b> changed their mind: ${esc(sideLabel(d,m.from))} → ${esc(sideLabel(d,m.to))} · ${m.ago}</span></div>`;
  const u=U[m.u],hide=S.blocked.includes(m.u)||S.muteU.includes(m.u);
  if(S.removed[m.id])return `<div class="msg"><div class="meta">Removed by moderators for breaking the house rule.</div></div>`;
  if(hide&&m.u!=='you')return `<div class="msg"><div class="meta">${S.blocked.includes(m.u)?'Message from a blocked user':'Message from a muted user'} · <button class="link" data-a="unhide" data-u="${m.u}">Undo</button></div></div>`;
  const rx=S.react[m.id]||{},base=m.r||{fair:0,sharp:0};
  const q=m.q?`<div class="qt">${esc(m.q)}</div>`:'';
  return `<div class="msg" id="m-${m.id}"><div class="mh">${ava(m.u)}<a href="#user-${m.u}"><b>${esc(u.n)}</b></a>${vb(m.u)}${u.role==='critic'?`<span class="meta">${esc(u.outlet)}</span>`:''}<span class="sidetag ${m.s}">${m.s} · ${esc(sideLabel(d,m.s))}</span><span class="meta">${m.ago}</span></div>
    ${q}<div class="mt ${u.role==='critic'?'cr':''}">${esc(m.t)}</div>
    <div class="ma"><button class="rx" aria-pressed="${!!rx.fair}" data-a="react" data-m="${m.id}" data-k="fair">Fair point <b>${base.fair+(rx.fair?1:0)}</b></button><button class="rx" aria-pressed="${!!rx.sharp}" data-a="react" data-m="${m.id}" data-k="sharp">Sharp <b>${base.sharp+(rx.sharp?1:0)}</b></button>
    <button class="rx" data-a="quote" data-m="${m.id}" data-d="${d.id}">${ic('quote',13)} Quote</button>${m.u!=='you'?`<button class="ib" style="width:28px;height:28px;border:0" data-a="menu" data-m="${m.id}" data-u="${m.u}" data-d="${d.id}" aria-label="More actions for ${esc(u.n)}">${ic('dots',16)}</button>`:''}</div></div>`;
}
const draft={},quoting={};
VIEWS.debate=id=>{
  const d=D(id);if(!d)return VIEWS.debates();
  const v=S.votes[id],t=tally(d),th=threadOf(id);
  if(v&&S.seen[id]!==replyCount(id)){S.seen[id]=replyCount(id);save()}
  let subj='';
  if(d.type==='h2h'||d.type==='team')subj=`<div class="duel"><a class="dA" href="#film-${d.films[0]}">${poster(d.films[0],'sm')}</a><i class="dseam"></i><a class="dB" href="#film-${d.films[1]}">${poster(d.films[1],'sm')}</a></div>`;
  else if(d.type==='review'){const r=REVIEWS.find(x=>x.id===d.rev);subj=`<div class="card" style="margin-top:14px"><div class="row" style="gap:8px">${ava(r.u)}<div><b>${esc(U[r.u].n)}</b>${vb(r.u)}<div class="meta">${esc(U[r.u].outlet)} on <a href="#film-${r.f}" style="border-bottom:1px solid var(--line2)">${esc(FILMS[r.f].t)}</a></div></div></div><div class="v-critic" style="margin-top:10px">“${esc(r.txt)}”</div></div>`}
  else subj=`<a class="row" href="#film-${d.film}" style="gap:12px;margin:14px 0 2px">${poster(d.film,'sm w-sm')}<div><div class="ttl">${esc(FILMS[d.film].t)}</div><div class="meta">${FILMS[d.film].y} · ${esc(FILMS[d.film].d)}</div></div></a>`;
  const cats=d.type==='h2h'?`${sec('By category',`<span class="lab">${v?'Pick each one':'Locked'}</span>`)}${v?`<div class="cats">${CATS.map(c=>{const k=v.cats[c];return `<div><div class="cat-h"><span style="text-transform:capitalize">${c}</span>${k?`<span class="mono dim" style="font-size:11px">you: ${k}</span>`:'<span class="dim">Choose to reveal</span>'}</div>${k?splitBar(id+c,catTally(d,c).pA,0,{slim:true,nolabel:true,sideA:sideLabel(d,'A'),sideB:sideLabel(d,'B')})+`<div class="sl mono" style="font-size:11px"><span>${catTally(d,c).pA}%</span><span>${100-catTally(d,c).pA}%</span></div>`:lockedBar('',true)+`<div class="cat-pick"><button data-a="cat" data-d="${id}" data-c="${c}" data-s="A"><span>A · ${esc(sideLabel(d,'A'))}</span></button><button data-a="cat" data-d="${id}" data-c="${c}" data-s="B"><span>${esc(sideLabel(d,'B'))} · B</span></button></div>`}</div>`}).join('')}</div>`:`<div class="gate" style="padding:16px">${ic('lock',18)}<div style="margin-top:6px">Vote first. Then break it down by story, visuals, score, performances, rewatchability and emotional punch.</div></div>`}`:'';
  const team=d.type==='team'&&v?`<div class="card" style="margin-top:10px"><div class="row between"><div><b>${S.joined[id]?`You are on ${esc(d[S.joined[id]].l)}`:'Voting only'}</b><div class="meta">${d.members.A+(S.joined[id]==='A'?1:0)} on ${esc(d.A.l)} · ${d.members.B+(S.joined[id]==='B'?1:0)} on ${esc(d.B.l)}</div></div>${S.joined[id]?`<button class="btn sm" data-a="leave" data-d="${id}">Leave team</button>`:`<button class="btn sm pri" data-a="join" data-d="${id}">Join ${esc(d[v.side].l)}</button>`}</div></div>`:'';
  const minds=(S.minds[id]||[]).length;
  return `<div class="page"><div class="row between"><a class="back" href="#debates" style="margin:0">${ic('back',16)} Debates</a><div class="row" style="gap:6px"><button class="ib" aria-pressed="${!!S.muted[id]}" data-a="muteD" data-d="${id}" aria-label="${S.muted[id]?'Unmute':'Mute'} this debate" title="${S.muted[id]?'Unmute':'Mute'} this debate">${ic('mute',16)}</button><button class="ib" data-a="result" data-d="${id}" aria-label="Result card" title="Result card">${ic('share',16)}</button></div></div>
  <div style="height:16px"></div><div class="row" style="gap:10px"><span class="fmt">${typeName[d.type]}</span>${d.ended?'<span class="tag">Ended</span>':`<span class="live"><i></i>Live</span>`}${S.muted[id]?'<span class="tag">Muted</span>':''}</div>
  <h1 class="h1" style="font-size:36px;margin-top:10px;text-wrap:balance">${esc(d.q)}</h1>${subj}
  ${v?resultBlock(d):picks(d)+lockedBar()}${v?picks(d):''}
  <div class="row between" style="margin-top:6px">${proof(d)}${v&&!d.ended?`<button class="mind" data-a="mind" data-d="${id}">${ic('seam',14)} Changed my mind</button>`:''}</div>
  ${v&&v.changed?`<div class="meta" style="margin-top:6px">You changed your mind ${v.changed}× on this debate. It shows in the thread.</div>`:''}${team}${cats}
  ${sec('Thread',`<span class="lab">${replyCount(id)} replies${minds?` · ${minds} changed mind`:''}</span>`)}
  ${v?`<div class="thread">${th.length?th.map(m=>msgHTML(d,m,v)).join(''):'<div class="empty">No replies yet. Make the first argument.</div>'}</div>${composer(d,v)}`:`<div class="gate"><b>Pick a side to read the thread</b>${replyCount(id)} replies are waiting. Reading after you commit keeps the argument honest.</div>`}
  <div class="foot"><span class="rule" style="color:var(--tx)">${ic('flag',13)} House rule: ${RULES}</span><br>Heat is welcome. Harassment is not. Report anything that crosses the line; new accounts have reply limits.</div></div>`;
};
function composer(d,v){
  const q=quoting[d.id];
  return `<div class="comp">${q?`<div class="qt row between" style="gap:8px"><span class="ell">${esc(q.t)}</span><button data-a="unquote" data-d="${d.id}" aria-label="Remove quote">${ic('x',14)}</button></div>`:''}
   <label class="sr" for="cin">Your argument</label><textarea id="cin" maxlength="500" placeholder="Make your case. ${RULES}" data-d="${d.id}">${esc(draft[d.id]||'')}</textarea>
   <div class="cf"><span class="sidetag ${v.side}">Posting as ${v.side} · ${esc(sideLabel(d,v.side))}</span><button class="btn sm pri" data-a="post" data-d="${d.id}">Post</button></div></div>`;
}

VIEWS.mine=()=>{
  const t=VIEWS._mt||'diary',n=S.logs.length,pct=Math.min(n,10);
  let body='';
  if(t==='diary')body=S.logs.slice().sort((a,b)=>b.d.localeCompare(a.d)).map((l,i)=>{const f=FILMS[l.f],hid=l.sp&&!S.rev['lg'+l.f+l.d];return `<article class="trow" style="align-items:flex-start"><a href="#film-${l.f}">${poster(l.f,'sm w-sm')}</a><div class="grow"><div class="row between"><a class="ttl" href="#film-${l.f}">${esc(f.t)}</a>${stars(l.rt)}</div><div class="meta">${fdate(l.d)} · ${l.rw?'Rewatch':'First watch'}${f.type==='tv'?' · TV':''}</div>${l.txt?`<div class="rv-body ${hid?'blur':''}" style="margin:6px 0 0"><div class="txt v-casual">${esc(l.txt)}</div>${hid?`<button class="reveal" data-a="reveal" data-k="lg${l.f}${l.d}"><span>${ic('eye',13)} Spoiler</span></button>`:''}</div>`:''}</div></article>`}).join('');
  else if(t==='watch')body=S.watch.length?S.watch.map(id=>{const f=FILMS[id];return `<div class="trow"><a href="#film-${id}">${poster(id,'sm w-sm')}</a><div class="grow"><a class="ttl" href="#film-${id}">${esc(f.t)}</a><div class="meta">${f.y} · ${esc(f.g)}</div></div><button class="btn sm" data-a="logOpen" data-f="${id}">Watched</button><button class="ib" data-a="watch" data-f="${id}" aria-label="Remove ${esc(f.t)}">${ic('x',14)}</button></div>`}).join('')+`<div class="na" style="margin-top:14px"><b>Streaming by country</b>Shown here in the real build, from TMDB / JustWatch.</div>`:'<div class="empty">Nothing saved. Tap the bookmark on any film.</div>';
  else body=`<div class="stack">${[...S.userLists,...LISTS].map(l=>`<div class="card"><div class="ttl">${esc(l.n)}</div><div class="meta" style="margin-bottom:10px">by @${esc(U[l.by]?U[l.by].h:'you')} · ${l.films.length} films</div><div class="row" style="gap:6px">${l.films.slice(0,5).map(f=>`<a href="#film-${f}" style="flex:1;min-width:0">${poster(f,'sm')}</a>`).join('')}</div></div>`).join('')}<button class="btn full" data-a="newList">${ic('plus',15)} New list</button></div>`;
  return `<div class="page"><div class="row between top"><div><h1 class="h1">My films</h1><p class="sub">Your diary, your queue, your lists.</p></div><button class="btn sm pri" data-a="logOpen">${ic('plus',14)} Log</button></div>
  <div class="card acc" style="--acc:${n>=10?'var(--green)':'var(--tx)'}"><div class="row between"><div><b>${n>=10?'Taste profile unlocked':`${n} of 10 films logged`}</b><div class="meta">${n>=10?'See how you compare with the crowd.':`${10-n} more to unlock taste against the crowd.`}</div></div>${n>=10?`<a class="btn sm" href="#profile">View</a>`:`<span class="big mono">${n}<span class="dim" style="font-size:16px">/10</span></span>`}</div><div class="ticks" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<pct?'on':''}"></i>`).join('')}</div></div>
  <div class="seg" style="margin:18px 0 6px" role="group" aria-label="My films view">${[['diary','Diary'],['watch','Watchlist'],['lists','Lists']].map(c=>`<button aria-pressed="${t===c[0]}" data-a="mtab" data-v="${c[0]}">${c[1]}${c[0]==='watch'?` · ${S.watch.length}`:''}</button>`).join('')}</div>
  <div>${body}</div></div>`;
};

VIEWS.messages=()=>{
  const cs=CHATS.filter(c=>!S.blocked.includes(c.id));
  return `<div class="page"><h1 class="h1">Messages</h1><p class="sub">Direct, private, and blockable.</p>
  <div class="card" style="padding:4px 14px">${cs.map(c=>{const m=[...c.m,...(S.chats[c.id]||[])],last=m[m.length-1],u=U[c.id];return `<a class="trow" href="#chat-${c.id}">${ava(c.id)}<div class="grow"><div class="row between"><b>${esc(u.n)}</b></div><div class="meta ell">${last.me?'You: ':''}${esc(last.t)}</div></div>${!last.me&&!(S.chats[c.id]||[]).length?'<span class="unread" aria-label="Unread"></span>':''}</a>`}).join('')||'<div class="empty" style="border:0">No conversations.</div>'}</div></div>`;
};
VIEWS.chat=id=>{
  const c=CHATS.find(x=>x.id===id);if(!c)return VIEWS.messages();const u=U[id],m=[...c.m,...(S.chats[id]||[])];
  return `<div class="page"><div class="row between"><a class="back" href="#messages" style="margin:0">${ic('back',16)} Messages</a><div class="row" style="gap:6px"><button class="ib" data-a="menu" data-u="${id}" data-m="" data-d="" aria-label="More actions">${ic('dots',16)}</button></div></div>
  <div class="row" style="gap:12px;margin:14px 0 16px">${ava(id)}<div><b>${esc(u.n)}</b><div class="meta">@${esc(u.h)}</div></div></div>
  <div class="chat">${m.map(x=>`<div class="bub ${x.me?'me':''}">${esc(x.t)}</div>`).join('')}</div></div>
  <form class="cbar" data-a="sendchat" data-u="${id}"><label class="sr" for="cm">Message</label><input class="in" id="cm" placeholder="Message @${esc(u.h)}" autocomplete="off" maxlength="300"><button class="btn pri" type="submit">Send</button></form>`;
};

function tasteBlock(){
  const rows=S.logs.map(l=>({l,f:FILMS[l.f]})).filter(x=>x.f.crowd).map(x=>({n:x.f.t,df:x.l.rt-x.f.crowd,me:x.l.rt,cr:x.f.crowd}));
  const avg=rows.reduce((a,r)=>a+Math.abs(r.df),0)/rows.length;
  const match=Math.max(0,Math.round(100-avg*40));
  const ok=S.logs.length>=10;
  const body=`<div class="dvh"><span style="color:var(--bt)">◐ You rate higher</span><span style="color:var(--rt)">You rate lower ◑</span></div><div class="taste">${rows.sort((a,b)=>Math.abs(b.df)-Math.abs(a.df)).slice(0,8).map(r=>{const w=Math.min(50,Math.abs(r.df)/2*50);return `<div class="trow2"><span class="nm">${esc(r.n)}</span><div class="dv"><i class="${r.df>=0?'l':'r'}" style="width:${w}%"></i></div><span class="mono" style="font-size:11px;text-align:right;color:var(--${r.df>=0?'bt':'rt'})">${r.df>0?'+':''}${r.df.toFixed(1)}</span></div>`}).join('')}</div>`;
  return `<div class="card" style="position:relative;overflow:hidden"><div class="row between" style="margin-bottom:12px"><div><b>You vs the crowd</b><div class="meta">Your rating minus the crowd average (sample)</div></div>${ok?`<div style="text-align:right"><div class="big mono">${match}%</div><div class="meta">match</div></div>`:''}</div><div class="${ok?'':'locked-t'}">${body}</div>
  ${ok?'':`<div class="unlock"><b>${S.logs.length} of 10 logged</b><span class="meta">Log ${10-S.logs.length} more to unlock</span><button class="btn sm pri" data-a="logOpen" style="margin-top:8px">Log a film</button></div>`}</div>`;
}
VIEWS.profile=()=>profileView('you');
VIEWS.user=id=>U[id]?profileView(id):VIEWS.profile();
function profileView(uid){
  const me=uid==='you',u=U[uid];
  const votes=Object.entries(S.votes),A=votes.filter(([k,v])=>v.side==='A').length,B=votes.length-A;
  const pa=votes.length?Math.round(A/votes.length*100):50;
  const mine=REVIEWS.filter(r=>r.u===uid);
  const fol=S.follows.includes(uid);
  return `<div class="page"><div class="row" style="gap:16px;align-items:center">${ava(uid,'lg')}<div class="grow"><h1 class="h1" style="font-size:32px;margin:0">${esc(u.n)}${vb(uid)}</h1><div class="meta">@${esc(u.h)}${u.outlet?' · '+esc(u.outlet):''}${u.role!=='member'?' · Verified '+ROLE[u.role].toLowerCase():''}</div></div></div>
  <p style="margin:14px 0">${esc(u.bio)}</p>
  ${me?'':`<button class="btn ${fol?'':'pri'} full" aria-pressed="${fol}" data-a="follow" data-u="${uid}">${fol?'Following · tap to unfollow':'Follow'}</button><div style="height:6px"></div>`}
  ${me?`<div class="stats"><div><span class="big mono">${S.logs.length}</span><span class="lab">Logged</span></div><div><span class="big mono">${S.watch.length}</span><span class="lab">Watchlist</span></div><div><span class="big mono">${S.follows.length}</span><span class="lab">Following</span></div></div>
  ${sec('Taste')}${tasteBlock()}
  ${sec('Debate record')}<div class="card"><div class="row between"><b>${votes.length} debate${votes.length===1?'':'s'} joined</b><span class="meta">${Object.values(S.votes).reduce((a,v)=>a+(v.changed||0),0)} changed mind</span></div>
  ${votes.length?splitBar('rec',pa,0,{sideA:`${A} on side A`,sideB:`${B} on side B`}):'<div class="meta">Pick a side in any debate to start your record.</div>'}
  <div class="meta">Side A is blue, side B is red. Your lean shows which team you gravitate to.</div></div>`:`${sec('Reviews')}<div class="stack">${mine.length?mine.map(reviewCard).join(''):'<div class="empty">Nothing posted yet.</div>'}</div>`}
  ${me?settings():''}${footer()}</div>`;
}
function settings(){
  const q=S.reports.filter(r=>!r.done);
  return `${sec('Safety')}<div class="card stack"><div class="row between"><span>Blocked</span><span class="meta">${S.blocked.length?S.blocked.map(b=>'@'+U[b].h).join(', '):'None'}</span></div><div class="row between"><span>Muted people</span><span class="meta">${S.muteU.length?S.muteU.map(b=>'@'+U[b].h).join(', '):'None'}</span></div><div class="row between"><span>Muted debates</span><span class="meta">${Object.keys(S.muted).filter(k=>S.muted[k]).length}</span></div>
  <div class="rule">${ic('flag',13)} New accounts: 3 replies per 10 minutes. ${RULES}</div></div>
  ${sec('Moderation queue',`<button class="link" aria-pressed="${S.mod}" data-a="modToggle">${S.mod?'Hide':'Show'} mod view</button>`)}
  ${S.mod?`<div class="card stack">${q.length?q.map((r,i)=>`<div><div class="meta">${esc(r.reason)} · @${esc(U[r.u].h)}</div><div style="margin:4px 0 8px">${esc(r.t)}</div><div class="row" style="gap:6px"><button class="btn sm" data-a="modDismiss" data-i="${S.reports.indexOf(r)}">Dismiss</button><button class="btn sm pri" data-a="modRemove" data-i="${S.reports.indexOf(r)}">Remove post</button></div></div>`).join('<div class="hr" style="margin:6px 0"></div>'):'<div class="meta">Queue is empty. Report a reply in a debate to see it here.</div>'}</div>`:`<div class="meta">${q.length} open report${q.length===1?'':'s'}. Moderator view is shown here for the prototype.</div>`}
  ${sec('Test events',`<span class="lab">${S.events.length} logged</span>`)}
  <div class="card"><div class="meta" style="margin-bottom:8px">Every vote, mind change, reveal and report is logged so each behavioral principle can be tested with real users.</div><div class="mono" style="font-size:11px;color:var(--dim);max-height:120px;overflow:auto">${S.events.slice(-12).reverse().map(e=>`${e.e} ${esc(JSON.stringify(e.p))}`).join('<br>')||'none yet'}</div></div>
  <button class="btn full" style="margin-top:12px" data-a="reset">Reset prototype data</button>`;
}

/* ---------- overlays ---------- */
let sheetEl=null,lastFocus=null;
function openSheet(html,full=false){
  closeSheet(true);lastFocus=document.activeElement;
  const w=document.createElement('div');w.innerHTML=`<div class="scrim" data-a="close"></div><div class="sheet ${full?'full':''}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  sheetEl=w;document.body.appendChild(w);const f=$('input,textarea,button.btn',w.querySelector('.sheet'));if(f&&f.tagName!=='BUTTON')f.focus();
}
function closeSheet(q){if(sheetEl){sheetEl.remove();sheetEl=null;if(!q&&lastFocus&&document.contains(lastFocus))lastFocus.focus()}}
let toastT;function toast(m){$$('.toast').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),2600)}

function searchSheet(){
  openSheet(`<h3>Search</h3><label class="sr" for="q">Search films, people and debates</label><input class="in" id="q" placeholder="Films, people, debates" autocomplete="off" style="margin-top:10px"><div id="res" class="found"></div>`,true);
  fillSearch('');
}
function fillSearch(q){
  q=q.trim().toLowerCase();const out=[];
  const films=Object.entries(FILMS).filter(([i,f])=>!q||(f.t+f.d+f.y).toLowerCase().includes(q)).slice(0,q?8:5);
  const ppl=Object.entries(U).filter(([i,u])=>i!=='you'&&(!q||(u.n+u.h+(u.outlet||'')).toLowerCase().includes(q))).slice(0,q?5:3);
  const ds=dbs().filter(d=>!q||d.q.toLowerCase().includes(q)||(sideLabel(d,'A')+sideLabel(d,'B')).toLowerCase().includes(q)).slice(0,q?5:3);
  const g=(h,items)=>items.length?`<div class="lab" style="margin:14px 0 4px">${h}</div>${items.join('')}`:'';
  $('#res').innerHTML=g('Films',films.map(([i,f])=>`<button data-a="go" data-h="film-${i}">${poster(i,'xs w-xs')}<div><div class="ttl">${esc(f.t)}</div><div class="meta">${f.y} · ${esc(f.d)}</div></div></button>`))+
    g('People',ppl.map(([i,u])=>`<button data-a="go" data-h="user-${i}">${ava(i)}<div><div class="ttl">${esc(u.n)}${vb(i)}</div><div class="meta">@${esc(u.h)}</div></div></button>`))+
    g('Debates',ds.map(d=>`<button data-a="go" data-h="debate-${d.id}"><span class="ava" style="--h:220">${ic('debates',15)}</span><div><div class="ttl">${esc(d.q)}</div><div class="meta">${typeName[d.type]}</div></div></button>`))||'';
  if(!$('#res').innerHTML)$('#res').innerHTML='<div class="empty" style="margin-top:14px">Nothing matches. Try a film, a person or a topic.</div>';
}

let logSel=null,logRw=false;
function logSheet(fid){
  logSel=fid||null;logRw=fid?S.logs.some(l=>l.f===fid):false;
  openSheet(`<h3>Cut in</h3><div class="meta">Log a film. It takes ten seconds.</div>
  <div id="lgPick" style="margin-top:12px">${logPick()}</div>
  <label class="fld"><span class="lab">Rating <b class="mono" id="rv" style="color:var(--tx);letter-spacing:0">3.5</b></span><input type="range" id="lr" min="0.5" max="5" step="0.5" value="3.5" aria-label="Rating"></label>
  <div class="fld"><span class="lab">Watch</span><div class="seg" role="group" aria-label="First watch or rewatch"><button aria-pressed="${!logRw}" data-a="lgrw" data-v="0">First watch</button><button aria-pressed="${logRw}" data-a="lgrw" data-v="1">Rewatch</button></div></div>
  <label class="fld"><span class="lab">Review (optional)</span><textarea id="lt" maxlength="500" placeholder="One sharp line beats a long one."></textarea></label>
  <label class="chk"><input type="checkbox" id="ls"> <span>Contains spoilers · blurred until a reader taps</span></label>
  <button class="btn pri full" style="margin-top:18px" data-a="logSave">Save to diary</button>`);
}
function logPick(){
  if(logSel){const f=FILMS[logSel];return `<div class="row" style="gap:12px">${poster(logSel,'sm w-sm')}<div class="grow"><div class="ttl">${esc(f.t)}</div><div class="meta">${f.y} · ${esc(f.d)}</div></div><button class="link" data-a="lgchange">Change</button></div>`}
  return `<label class="sr" for="lq">Find a film</label><input class="in" id="lq" placeholder="Find a film or show" autocomplete="off"><div class="found" id="lres">${Object.entries(FILMS).slice(1,5).map(([i,f])=>`<button data-a="lgsel" data-f="${i}">${poster(i,'xs w-xs')}<div><div class="ttl">${esc(f.t)}</div><div class="meta">${f.y}</div></div></button>`).join('')}</div>`;
}
function newDebateSheet(fid){
  window._nd={type:'open',f:fid||'inarritu'};
  const opts=Object.entries(FILMS).map(([i,f])=>`<option value="${i}" ${i===(fid||'inarritu')?'selected':''}>${esc(f.t)}</option>`).join('');
  openSheet(`<h3>Start a debate</h3><div class="meta">Four formats. ${RULES}</div>
  <div class="opts" style="margin-top:12px" role="group" aria-label="Format">${[['open','Open topic','One film, one director, one performance'],['h2h','Head to head','Two films, one question'],['team','Team debate','Two sides with members'],['review','Review challenge','Start one from Challenge this review']].filter(x=>x[0]!=='review').map(o=>`<button class="opt" aria-pressed="${o[0]==='open'}" data-a="ndtype" data-v="${o[0]}"><div><b>${o[1]}</b><small>${o[2]}</small></div></button>`).join('')}</div>
  <label class="fld"><span class="lab">Question</span><input class="in" id="nq" maxlength="90" placeholder="Make it arguable"></label>
  <div class="fld"><span class="lab" id="nfl">Film</span><div class="row" style="gap:8px"><select class="in" id="nf1" aria-labelledby="nfl">${opts}</select><select class="in" id="nf2" style="display:none" aria-label="Second film">${opts.replace('selected','')}</select></div></div>
  <div class="fld" id="nsd"><span class="lab">Sides</span><div class="row" style="gap:8px"><input class="in" id="na" maxlength="24" value="Yes" aria-label="Side A"><input class="in" id="nb" maxlength="24" value="No" aria-label="Side B"></div></div>
  <div class="rule" style="margin-bottom:14px">${ic('flag',13)} New accounts can start 2 debates a day.</div>
  <button class="btn pri full" data-a="ndsave">Open the debate</button>`);
}

/* ---------- actions ---------- */
const ACT={};
ACT.close=()=>closeSheet();
ACT.go=(d)=>{closeSheet(true);location.hash=d.h};
ACT.vote=d=>{
  const deb=D(d.d);if(!deb||S.votes[d.d])return; // one vote per user per debate (DB unique constraint in the real build)
  S.votes[d.d]={side:d.s,cats:{},changed:0};S.seen[d.d]=replyCount(d.d);ANIM.add(d.d);
  track('vote',{debate:d.d,type:deb.type,side:d.s});save();render();
  if(deb.type==='team')toast(`You joined the vote for ${deb[d.s].l}. Join the team from the debate page.`);
};
ACT.cat=d=>{const v=S.votes[d.d];if(!v||v.cats[d.c])return;v.cats[d.c]=d.s;ANIM.add(d.d+d.c);track('category_vote',{debate:d.d,cat:d.c,side:d.s});save();render()};
ACT.mind=d=>{const v=S.votes[d.d];if(!v)return;const from=v.side,to=from==='A'?'B':'A';v.side=to;v.changed++;(S.minds[d.d]=S.minds[d.d]||[]).push({u:'you',from,to});
  (S.extra[d.d]=S.extra[d.d]||[]).push({kind:'mind',u:'you',from,to,ago:'now'});ANIM.add(d.d);track('changed_mind',{debate:d.d,from,to});save();render();toast('Changed. Everyone can see it in the thread.')};
ACT.join=d=>{const v=S.votes[d.d];S.joined[d.d]=v.side;track('team_join',{debate:d.d,side:v.side});save();render();toast('You joined the team.')};
ACT.leave=d=>{delete S.joined[d.d];track('team_leave',{debate:d.d});save();render()};
ACT.muteD=d=>{S.muted[d.d]=!S.muted[d.d];track('mute_debate',{debate:d.d,on:S.muted[d.d]});save();render();toast(S.muted[d.d]?'Debate muted. No markers, no alerts.':'Debate unmuted.')};
ACT.reveal=(d)=>{S.rev[d.k]=true;track('spoiler_reveal',{k:d.k});save();render()};
ACT.like=d=>{S.likes[d.k]=!S.likes[d.k];track('like',{k:d.k});save();render()};
ACT.watch=d=>{const i=S.watch.indexOf(d.f);i<0?S.watch.push(d.f):S.watch.splice(i,1);track('watchlist',{f:d.f,on:i<0});save();render();toast(i<0?'Saved to watchlist.':'Removed.')};
ACT.follow=d=>{const i=S.follows.indexOf(d.u);i<0?S.follows.push(d.u):S.follows.splice(i,1);track('follow',{u:d.u,on:i<0});save();render();toast(i<0?`Following @${U[d.u].h}. Home feed updated.`:`Unfollowed @${U[d.u].h}.`)};
ACT.flt=d=>{VIEWS._flt=d.v;render()};ACT.dtype=d=>{VIEWS._dt=d.v;render()};ACT.mtab=d=>{VIEWS._mt=d.v;render()};
ACT.react=d=>{const r=S.react[d.m]=S.react[d.m]||{};r[d.k]=!r[d.k];track('reaction',{m:d.m,k:d.k});save();render()};
ACT.quote=d=>{const m=threadOf(d.d).find(x=>x.id===d.m);quoting[d.d]={t:`${U[m.u].n}: ${m.t}`.slice(0,140)};render();setTimeout(()=>{const c=$('#cin');c&&c.focus()},0)};
ACT.unquote=d=>{delete quoting[d.d];render()};
ACT.post=d=>{
  const ta=$('#cin'),t=ta.value.trim(),v=S.votes[d.d];if(!t||!v)return;
  const now=Date.now();S.rl=S.rl.filter(x=>now-x<600000);
  if(S.rl.length>=3){toast('Slow down. New accounts get 3 replies per 10 minutes.');track('rate_limited',{debate:d.d});return}
  if(/\b(idiot|stupid|moron|dumb|shut up|trash person)\b/i.test(t)){toast('Attack the argument, not the person. Reword and post again.');track('nudge_rule',{debate:d.d});return}
  S.rl.push(now);(S.extra[d.d]=S.extra[d.d]||[]).push({id:'u'+now,u:'you',s:v.side,t,q:quoting[d.d]?quoting[d.d].t:'',r:{fair:0,sharp:0},ago:'now'});
  delete quoting[d.d];draft[d.d]='';S.seen[d.d]=replyCount(d.d);track('reply',{debate:d.d,side:v.side,len:t.length});save();render();
};
ACT.menu=d=>{
  const u=U[d.u];
  openSheet(`<h3>@${esc(u.h)}</h3><div class="opts" style="margin-top:12px">${d.m?`<button class="opt" data-a="report" data-m="${d.m}" data-u="${d.u}" data-d="${d.d}">${ic('flag',16)}<div><b>Report this reply</b><small>Goes to the moderation queue</small></div></button>`:''}
  <button class="opt" data-a="muteU" data-u="${d.u}">${ic('mute',16)}<div><b>Mute @${esc(u.h)}</b><small>Hides their replies. They are not told.</small></div></button>
  <button class="opt" data-a="blockU" data-u="${d.u}">${ic('block',16)}<div><b>Block @${esc(u.h)}</b><small>Hides everything, ends messages.</small></div></button></div>`);
};
ACT.report=d=>{
  openSheet(`<h3>Report</h3><div class="meta">What is wrong with this reply?</div><div class="opts" style="margin-top:12px">${['Personal attack','Harassment or threats','Spam','Unflagged spoiler','Something else'].map(r=>`<button class="opt" data-a="reportSend" data-r="${r}" data-m="${d.m}" data-u="${d.u}" data-d="${d.d}"><b>${r}</b></button>`).join('')}</div>`);
};
ACT.reportSend=d=>{const m=threadOf(d.d).find(x=>x.id===d.m);S.reports.push({m:d.m,u:d.u,d:d.d,reason:d.r,t:m?m.t:'',done:false});track('report',{debate:d.d,reason:d.r});save();closeSheet(true);toast('Reported. A moderator will review it.')};
ACT.muteU=d=>{if(!S.muteU.includes(d.u))S.muteU.push(d.u);track('mute_user',{u:d.u});save();closeSheet(true);render();toast(`Muted @${U[d.u].h}.`)};
ACT.blockU=d=>{if(!S.blocked.includes(d.u))S.blocked.push(d.u);const i=S.follows.indexOf(d.u);if(i>=0)S.follows.splice(i,1);track('block_user',{u:d.u});save();closeSheet(true);if(route().v==='chat')location.hash='messages';else render();toast(`Blocked @${U[d.u].h}.`)};
ACT.unhide=d=>{S.blocked=S.blocked.filter(x=>x!==d.u);S.muteU=S.muteU.filter(x=>x!==d.u);save();render()};
ACT.modToggle=()=>{S.mod=!S.mod;save();render()};
ACT.modDismiss=d=>{S.reports[+d.i].done=true;save();render()};
ACT.modRemove=d=>{const r=S.reports[+d.i];r.done=true;S.removed[r.m]=true;track('mod_remove',{m:r.m});save();render();toast('Post removed.')};
ACT.challengeRev=d=>{
  const r=REVIEWS.find(x=>x.id===d.r);let deb=dbs().find(x=>x.rev===r.id);
  if(!deb){const claim=r.claim||r.txt.split(/(?<=[.!?])\s/)[0].replace(/[.!?]+$/,'');deb={id:'ch-'+r.id,type:'review',rev:r.id,film:r.f,q:claim,A:{l:'Agree with the critic',s:''},B:{l:'Challenge the critic',s:''},base:{A:0,B:0},today:0,left:'Just opened'};S.userDebates.unshift(deb);track('challenge_review',{r:r.id});save()}
  location.hash='debate-'+deb.id;
};
ACT.logOpen=d=>logSheet(d.f);
ACT.lgsel=d=>{logSel=d.f;$('#lgPick').innerHTML=logPick()};ACT.lgchange=()=>{logSel=null;$('#lgPick').innerHTML=logPick();$('#lq').focus()};
ACT.lgrw=d=>{logRw=d.v==='1';$$('[data-a=lgrw]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v))};
ACT.logSave=()=>{
  if(!logSel){toast('Pick a film first.');return}
  const was=S.logs.length,e={f:logSel,rt:+$('#lr').value,rw:logRw,txt:$('#lt').value.trim(),sp:$('#ls').checked,d:new Date().toISOString().slice(0,10)};
  S.logs.push(e);S.watch=S.watch.filter(x=>x!==logSel);track('log',{f:logSel,rw:logRw,rt:e.rt,spoiler:e.sp});save();closeSheet(true);render();
  const n=S.logs.length;toast(was<10&&n>=10?'Taste profile unlocked. Check your profile.':n<10?`Cut in. ${n} of 10 logged.`:'Cut in.');
};
ACT.newDebate=d=>newDebateSheet(d.f);
ACT.ndtype=d=>{window._nd.type=d.v;$$('[data-a=ndtype]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v));const two=d.v==='h2h'||d.v==='team';$('#nf2').style.display=two?'':'none';$('#nfl').textContent=two?'Films':'Film';$('#nsd').style.display=d.v==='h2h'?'none':'';
  $('#na').value=d.v==='team'?'Team Blue':'Yes';$('#nb').value=d.v==='team'?'Team Red':'No'};
ACT.ndsave=()=>{
  const type=window._nd.type,q=$('#nq').value.trim();if(q.length<8){toast('Write a real question, at least 8 characters.');return}
  const f1=$('#nf1').value,f2=$('#nf2').value;if((type==='h2h'||type==='team')&&f1===f2){toast('Pick two different films.');return}
  const today=new Date().toISOString().slice(0,10);if(S.userDebates.filter(x=>x.mine&&x.day===today).length>=2){toast('New accounts can start 2 debates a day.');return}
  const id='u-'+Date.now().toString(36);
  const deb={id,mine:true,day:today,type,q,base:{A:0,B:0},today:0,left:'Just opened',A:{l:$('#na').value||'Yes',s:''},B:{l:$('#nb').value||'No',s:''}};
  if(type==='h2h'){deb.films=[f1,f2];deb.A={l:FILMS[f1].t,s:''};deb.B={l:FILMS[f2].t,s:''};deb.cats={};CATS.forEach(c=>deb.cats[c]={pA:50,n:0})}
  else if(type==='team'){deb.films=[f1,f2];deb.members={A:0,B:0}}else deb.film=f1;
  S.userDebates.unshift(deb);track('create_debate',{type});save();closeSheet(true);location.hash='debate-'+id;toast('Debate open. Pick your side first.');
};
ACT.newList=()=>{openSheet(`<h3>New list</h3><label class="fld"><span class="lab">Name</span><input class="in" id="ln" maxlength="50" placeholder="Films that feel like a game"></label><button class="btn pri full" data-a="listSave">Create list</button>`)};
ACT.listSave=()=>{const n=$('#ln').value.trim();if(!n)return;S.userLists.unshift({id:'ul'+Date.now(),n,by:'you',films:S.logs.slice(-3).map(l=>l.f)});track('create_list');save();closeSheet(true);render();toast('List created with your last three logs.')};
ACT.result=d=>{
  const deb=D(d.d),t=tally(deb),th=threadOf(d.d).filter(m=>m.id&&!S.removed[m.id]);
  const best=k=>th.filter(m=>m.s===k).sort((a,b)=>((b.r?b.r.fair+b.r.sharp:0)-(a.r?a.r.fair+a.r.sharp:0)))[0];
  const qa=best('A'),qb=best('B');
  const lead=t.pA>=50?'A':'B';
  if(!S.votes[d.d]){toast('Vote first. The result card shows the split.');return}
  openSheet(`<div class="rescard"><div class="row between"><span class="row" style="gap:8px">${logo(22)}<span class="t-head" style="letter-spacing:.16em">Crosscut</span></span><span class="tag">${deb.ended?'Final':'Live split'}</span></div>
   <div class="q">${esc(deb.q)}</div>${splitBar('res',t.pA,0,{sideA:sideLabel(deb,'A'),sideB:sideLabel(deb,'B')})}
   <div class="meta mono" style="margin:6px 0 16px">${fmt(t.n)} picked a side · ${esc(sideLabel(deb,lead))} leads</div>
   ${qa?`<blockquote style="border-color:var(--blue)">“${esc(qa.t)}”<small>Strongest on A · ${esc(U[qa.u].n)}</small></blockquote><div style="height:12px"></div>`:''}
   ${qb?`<blockquote style="border-color:var(--red)">“${esc(qb.t)}”<small>Strongest on B · ${esc(U[qb.u].n)}</small></blockquote>`:''}</div>
   <div class="row" style="gap:8px;margin-top:14px"><button class="btn pri grow" data-a="copyres" data-d="${d.d}">${ic('share',15)} Copy as text</button><button class="btn" data-a="copylink">Link</button></div>`);
  track('result_card_open',{debate:d.d});
};
ACT.copyres=d=>{const deb=D(d.d),t=tally(deb);const s=`${deb.q}\n${sideLabel(deb,'A')} ${t.pA}% · ${100-t.pA}% ${sideLabel(deb,'B')}\n${fmt(t.n)} picked a side on Crosscut`;
  try{navigator.clipboard.writeText(s).then(()=>toast('Copied.'),()=>toast('Copy blocked here. Select the card text instead.'))}catch(e){toast('Copy blocked here.')}track('result_share',{debate:d.d})};
ACT.copylink=()=>{try{navigator.clipboard.writeText(location.href).then(()=>toast('Link copied.'),()=>toast('Copy blocked here.'))}catch(e){toast('Copy blocked here.')}track('link_copy')};
ACT.reset=()=>{try{localStorage.removeItem(KEY)}catch(e){}S=seed();save();location.hash='home';render();toast('Prototype reset.')};
ACT.sendchat=(d,el,e)=>{};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el||el.tagName==='FORM')return;
  const fn=ACT[el.dataset.a];if(fn){if(el.tagName==='A'&&el.getAttribute('href'))return;fn(el.dataset,el,e)}
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('form[data-a=sendchat]');if(!f)return;e.preventDefault();
  const i=$('#cm'),t=i.value.trim();if(!t)return;const id=f.dataset.u;(S.chats[id]=S.chats[id]||[]).push({t,me:true});track('dm_send',{to:id});save();render();
});
document.addEventListener('input',e=>{
  if(e.target.id==='q')fillSearch(e.target.value);
  else if(e.target.id==='lq'){const q=e.target.value.toLowerCase();$('#lres').innerHTML=Object.entries(FILMS).filter(([i,f])=>f.t.toLowerCase().includes(q)).slice(0,5).map(([i,f])=>`<button data-a="lgsel" data-f="${i}">${poster(i,'xs w-xs')}<div><div class="ttl">${esc(f.t)}</div><div class="meta">${f.y}</div></div></button>`).join('')}
  else if(e.target.id==='lr')$('#rv').textContent=(+e.target.value).toFixed(1);
  else if(e.target.id==='cin')draft[e.target.dataset.d]=e.target.value;
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

/* ---------- shell + router ---------- */
const route=()=>{const h=location.hash.slice(1)||'home',i=h.indexOf('-');return{v:i<0?h:h.slice(0,i),id:i<0?'':h.slice(i+1)}};
const NAV=[['home','Home'],['films','Films'],['debates','Debates'],['mine','My films'],['messages','Messages'],['profile','Profile']];
const TAB={film:'films',debate:'debates',chat:'messages',user:'profile'};
function shell(){
  $('#app').innerHTML=`${S.banner?`<div class="proto"><span>Web prototype · sample data · real titles</span><button data-a="bannerX" aria-label="Dismiss">${ic('x',14)}</button></div>`:''}
  <header class="top"><a class="brand" href="#home" aria-label="Crosscut home">${logo(26)}<span>Crosscut</span></a><button class="search" data-a="search" aria-label="Search films, people and debates">${ic('search',16)}<span>Search films, people, debates</span></button></header>
  <main id="view"></main>
  <nav class="nav" aria-label="Primary">${NAV.map(n=>`<a href="#${n[0]}" data-n="${n[0]}">${ic(n[0],20)}<span>${n[1]}</span></a>`).join('')}</nav>
  <aside class="rail l" aria-hidden="true"><div class="inner" id="railL"></div></aside><aside class="rail r" aria-hidden="true"><div class="inner">
    <h4>Two sides</h4><div class="sw"><i style="background:#2d6bf0"></i><i style="background:#d6293f"></i><i style="background:#3ddc97"></i><i style="background:#fff"></i></div>
    <p>Blue and red are the two sides of every argument. Green means rising or available. The white line is the seam: it cuts every debate in two and moves as votes land.</p>
    <h4>Three voices</h4><div class="pr"><b style="font-family:var(--serif);font-size:15px;font-weight:400">Critics speak in serif.</b>Outlet name and a verified badge.</div><div class="pr"><b style="font-family:var(--mono);font-size:12px;font-weight:400">casual reviewers speak in mono.</b>Short, unfiltered.</div><div class="pr"><b>The interface speaks in sans.</b>Quiet, thin, out of the way.</div></div></aside>`;
}
ACT.bannerX=()=>{S.banner=false;save();shell();render()};
ACT.search=()=>searchSheet();
function render(keepScroll=true){
  const r=route();const fn=VIEWS[r.v]||VIEWS.home;
  const y=scrollY;$('#view').innerHTML=fn(r.id);
  const tab=TAB[r.v]||r.v;$$('.nav a').forEach(a=>{const on=a.dataset.n===tab;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  const lp=loops().filter(d=>unread(d.id)).length;$$('.nav .dot').forEach(x=>x.remove());if(lp&&tab!=='debates'){const a=$('.nav a[data-n=debates]');a.insertAdjacentHTML('beforeend','<i class="dot" role="img" aria-label="New replies in joined debates"></i>')}
  const R=RAIL[r.v]||RAIL.home;let rh=`<div class="row" style="gap:10px;margin-bottom:26px">${logo(30)}<span class="t-head" style="font-size:20px;letter-spacing:.16em">CROSSCUT</span></div><h4>${R[0]} · why it works</h4>`;
  for(let i=1;i<R.length;i+=2)rh+=`<div class="pr"><b>${R[i]}</b><span class="dim">${R[i+1]}</span></div>`;
  $('#railL').innerHTML=rh;
  scrollTo(0,keepScroll?y:0);
  document.title=(r.v==='home'?'':NAV.find(n=>n[0]===tab)?.[1]+' · ')+'Crosscut';
  requestAnimationFrame(()=>requestAnimationFrame(playAnims));
}
function playAnims(){
  $$('.split[data-anim]').forEach(s=>{s.style.setProperty('--p',s.dataset.p);s.removeAttribute('data-anim')});
  $$('[data-count]').forEach(el=>{const to=+el.dataset.count,from=50,t0=performance.now();el.removeAttribute('data-count');
    (function step(t){const k=Math.min(1,(t-t0)/850),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e)+'%';if(k<1)requestAnimationFrame(step)})(t0)});
  ANIM.clear();
}
window.addEventListener('hashchange',()=>{closeSheet(true);render(false)});
shell();render(false);
if(!reduce&&!sessionStorage.getItem('cc_splash')){try{sessionStorage.setItem('cc_splash','1')}catch(e){}const sp=document.createElement('div');sp.className='splash';sp.innerHTML='<div class="sp"><i class="sa"></i><i class="ss"></i><i class="sb"></i></div><span class="t-head">Crosscut</span>';document.body.appendChild(sp);setTimeout(()=>sp.classList.add('out'),1000);setTimeout(()=>sp.remove(),1500)}
if(location.hash==='#search')searchSheet();
