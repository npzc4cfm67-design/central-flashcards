'use strict';
const current=()=>cards.find(c=>c.id===session[sessionIndex]);let shown='',target_='';const sig=c=>JSON.stringify([c.front,c.back,c.subject,c.img?.size,c.type,c.data,c.template]);
function startSession(ids,mode){session=ids.filter(id=>cards.some(c=>c.id===id));if(!session.length){alert('Selecione pelo menos um flashcard.');return}sessionIndex=0;sessionRevealed=false;sessionMode=mode;lastUndo=null;target_=mode==='review'?'#review-session':'#study-session';$('#study-session').classList.toggle('hidden',mode!=='study');$('#review-session').classList.toggle('hidden',mode!=='review');renderSession(target_)}
function syncSession(){if(!target_||sessionIndex>=session.length)return;const before=session[sessionIndex];session=session.filter((id,i)=>i<sessionIndex||cards.some(c=>c.id===id));if(sessionIndex>=session.length){$(target_).classList.add('hidden');session=[];return}const c=current();if(c.id!==before||sig(c)!==shown){sessionRevealed=false;renderSession(target_)}}
let busy=false;
const dots=(n,fresh)=>`<div class="dots" role="img" aria-label="${Math.min(n,7)} de 7 etapas">${intervals.map((_,i)=>`<i class="${i<n?'done':''}${fresh&&i===n-1?' new':''}"></i>`).join('')}</div>`;
function renderSession(target){let c=current();shown=sig(c);const n=sessionIndex+1,mark=`<b>${n}</b><img src="${Picker.mark()}" alt="">`;
const face=(cls,hidden,body)=>`<div class="face face-${cls}"${hidden?' aria-hidden="true"':''}><span class="corner top" aria-hidden="true">${mark}</span><div class="face-body" tabindex="0"><div>${body}</div></div><span class="corner bottom" aria-hidden="true">${mark}</span></div>`;
$(target).innerHTML=`<div class="study-top"><button class="study-close" aria-label="Fechar sessão">✕</button><span>${n} de ${session.length} · ${esc(c.subject)}</span></div><div class="progress"><i style="transform:scaleX(${sessionIndex/session.length})"></i></div><div class="card-stage"><div class="flip"><div class="flip-inner" aria-live="polite">${face('front',false,`<small>PERGUNTA</small><p>${esc(c.front)}</p>`)}${face('back',true,`<p class="asked">${esc(c.front)}</p><hr><small>RESPOSTA</small><p>${esc(c.back)}</p>`)}</div></div></div><div class="session-controls"><button id="reveal-answer">Ver resposta</button></div>`;
Img.mount($(target),c);Types.mount($(target),c);Models.mount($(target),c);studyButtons(target);
$(target).querySelector('.study-close').onclick=()=>closeSession(target);
let box=$(target),card=box.querySelector('.flip'),controls=box.querySelector('.session-controls');
requestAnimationFrame(()=>requestAnimationFrame(()=>{let bar=box.querySelector('.progress i');if(bar)bar.style.transform=`scaleX(${(sessionIndex+1)/session.length})`}));
const flip=()=>{if(busy)return;let on=card.classList.toggle('on');card.classList.remove('turning');void card.offsetWidth;card.classList.add('turning');card.querySelector('.face-front').setAttribute('aria-hidden',on);card.querySelector('.face-back').setAttribute('aria-hidden',!on);if(sessionRevealed)return;sessionRevealed=true;controls.innerHTML=`<div class="answers"><button class="again" data-level="0">${ic('redo')} Revisar</button><button class="know" data-level="2">${ic('check')} Já sei</button></div><button class="text-button" data-flip>Virar cartão</button>`;controls.querySelector('[data-flip]').onclick=flip;controls.querySelector('[data-level]').focus({preventScroll:true});box.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>finishReview(c,+b.dataset.level,target)))};
card.onclick=flip;$('#reveal-answer').onclick=flip}
async function leave(target,level,stage){let st=$(target).querySelector('.card-stage');if(!st)return;st.insertAdjacentHTML('beforeend',`<span class="check${level>=2?'':' again'}">${ic(level>=2?'check':'redo')}</span>`);await Motion.wait(480);st.classList.add('leaving');await Motion.wait(260)}
async function finishReview(c,level,target){if(busy)return;busy=true;try{
c=await getOne(c.id);if(!c){busy=false;await refresh();return}
if(leveling){const s=leveling[c.subject]=leveling[c.subject]||[0,0];s[1]++;if(level>=2)s[0]++;sessionIndex++;sessionRevealed=false;
if(sessionIndex<session.length)renderSession(target);else{const box=$(target),rows=Object.entries(leveling).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);box.innerHTML=`<h3>Nivelamento concluído</h3><p>Comece por: ${esc(rows[0][0])}</p>${rows.map(([m,[a,t]])=>`<p>${esc(m)}: ${a} de ${t}</p>`).join('')}<button class="secondary" id="close-session">Fechar</button>`;box.querySelector('#close-session').onclick=()=>box.classList.add('hidden');leveling=null;session=[]}return}
lastUndo={...c};let p=plan(c,level,today());await leave(target,level,p.stage);
c.reviewStage=p.stage;if(p.days!=null)c.nextReview=addDays(p.days);
c.lastReviewed=today();c.lastLevel=level;c.reviewHistory=[...(c.reviewHistory||[]),{date:today(),level,known:level>=2,stage:c.reviewStage}];
await put(c);await refresh();Motion.toast(p.days==null?'Resposta registrada':`${LEVELS[level]} · próxima revisão: ${br(c.nextReview)}`);
sessionIndex++;sessionRevealed=false;
if(sessionIndex>=session.length){let box=$(target);box.innerHTML=`<h3>${sessionMode==='review'?'Revisão':'Sessão'} concluída</h3><p class="muted">Seu progresso foi atualizado.</p><button class="secondary" id="undo-last">Desfazer última</button><button class="secondary" id="close-session">Fechar</button>`;box.querySelector('#undo-last').onclick=()=>undoLast(target);box.querySelector('#close-session').onclick=()=>box.classList.add('hidden')}else renderSession(target)
}catch(e){alert('Não foi possível salvar a resposta: '+e.message)}finally{busy=false}}
function closeSession(target){if(busy)return;$(target).classList.add('hidden');session=[];sessionIndex=0;leveling=null}
document.body.append($('#study-session'),$('#review-session'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&session.length&&!$('#card-dialog').open)closeSession(target_)});
