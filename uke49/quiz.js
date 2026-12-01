// Quiz-motor. Spørsmål ligger i questions.js.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sh=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ALL=QUIZ.flatMap(g=>g.q.map(([q,c,...w])=>({t:g.t,q,c,o:[c,...w]})));
let S;
function home(){S=null;app.innerHTML=`<h1>Quiz: teoriprøve uke 49</h1><p class="mu">${ALL.length} spørsmål om sanser, kostråd, hevemidler, oppvask, fisk og sjømat, korn, melk og næringsstoffer. Rekkefølgen og svaralternativene blandes hver gang. Velg et tema eller ta alle.</p><div class="cards"><button class="qb" data-t="">Alle ${ALL.length} spørsmål</button>${QUIZ.map(g=>`<button class="g card qb" data-t="${esc(g.t)}">${esc(g.t)}<br><small class="mu">${g.q.length} spørsmål</small></button>`).join('')}</div>`}
function start(pool){S={qs:sh(pool),i:0,ok:0,wrong:[],done:0};ask()}
function ask(){const q=S.qs[S.i];S.cur=q;S.o=sh(q.o);S.done=0;scrollTo(0,0);
 app.innerHTML=`<div class="top"><span>${S.i+1} / ${S.qs.length}</span><span class="badge">${esc(q.t)}</span><span>Riktige: ${S.ok}</span></div><div class="prog"><i style="width:${S.i/S.qs.length*100}%"></i></div><h2>${esc(q.q)}</h2><div id="opts">${S.o.map((o,i)=>`<button class="g opt" data-i="${i}"><b>${i+1}</b><span>${esc(o)}</span></button>`).join('')}</div><div id="fb"></div>`}
function pick(i){if(S.done)return;S.done=1;const ok=S.o[i]===S.cur.c;ok?S.ok++:S.wrong.push(S.cur);
 $$('.opt').forEach((b,j)=>{b.disabled=true;if(S.o[j]===S.cur.c)b.classList.add('ok');else if(j==i)b.classList.add('no')});
 $('#fb').innerHTML=`<p class="${ok?'yes':'nope'}">${ok?'Riktig!':'Feil. Riktig svar: '+esc(S.cur.c)}</p><button id="nx">${S.i+1<S.qs.length?'Neste':'Se resultat'}</button>`;$('#nx').focus()}
function end(){const n=S.qs.length,p=Math.round(S.ok/n*100);scrollTo(0,0);
 app.innerHTML=`<h1>${S.ok} av ${n} riktige</h1><div class="m">${p} %</div><p class="mu">${p>=90?'Fantastisk!':p>=70?'Bra jobbet!':p>=50?'Du er på god vei. Øv litt mer.':'Les gjennom stoffet og prøv igjen.'}</p><div class="row2">${S.wrong.length?`<button id="rw">Øv på feil (${S.wrong.length})</button>`:''}<button class="g" id="ag">Tilbake til start</button></div>${S.wrong.length?'<h3>Dette bommet du på</h3>'+S.wrong.map(q=>`<div class="card"><b>${esc(q.q)}</b><p class="mu">Riktig svar: ${esc(q.c)}</p></div>`).join(''):''}`}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.t!==undefined)start(ALL.filter(q=>!b.dataset.t||q.t==b.dataset.t));
 else if(b.classList.contains('opt'))pick(+b.dataset.i);
 else if(b.id=='nx'){S.i++;S.i<S.qs.length?ask():end()}
 else if(b.id=='rw')start(S.wrong);else if(b.id=='ag')home()});
document.addEventListener('keydown',e=>{if(S&&S.cur&&$('#opts')&&!S.done&&/^[1-4]$/.test(e.key))pick(+e.key-1)});
home();
