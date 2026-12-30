'use strict';
const PAUSE='central-pausa';let lastUndo=null;
const paused=()=>{try{return JSON.parse(localStorage.getItem(PAUSE))}catch(e){return null}};
function studyButtons(target){const top=$(target).querySelector('.study-top');if(!top||leveling)return;
const add=(t,fn)=>{const b=document.createElement('button');b.type='button';b.className='study-tool';b.textContent=t;b.onclick=fn;top.append(b)};
if(lastUndo)add('Desfazer',()=>undoLast(target));
add('Pausar',()=>{try{localStorage.setItem(PAUSE,JSON.stringify({ids:session.slice(sessionIndex),mode:sessionMode,track:Tracks.current()}))}catch(e){return alert('Não foi possível pausar.')}closeSession(target);showResume()})}
async function undoLast(target){if(busy||!lastUndo)return;busy=true;try{const u=lastUndo;if(!await getOne(u.id))throw Error('o cartão foi excluído.');await put(u);lastUndo=null;sessionIndex--;sessionRevealed=false;await refresh();renderSession(target)}catch(e){alert('Não foi possível desfazer: '+e.message)}finally{busy=false}}
$('.track-bar').insertAdjacentHTML('beforeend','<button type="button" id="resume">Continuar sessão</button><button type="button" id="move-open">Mover cartões</button>');
function showResume(){$('#resume').hidden=!paused()}showResume();
$('#resume').onclick=async()=>{const p=paused();if(!p)return showResume();if(!Tracks.list().some(t=>t.id===p.track)){localStorage.removeItem(PAUSE);return showResume()}
await Tracks.select(p.track);goto(p.mode==='review'?'revisao':'estudar');localStorage.removeItem(PAUSE);showResume();leveling=null;startSession(p.ids,p.mode)};
document.body.insertAdjacentHTML('beforeend','<dialog id="move-dialog"><form method="dialog"><h3>Mover cartões desta trilha</h3><label>Matéria<select id="move-subject"></select></label><label>Para a trilha<select id="move-to"></select></label><p>O histórico de revisão é mantido.</p><div class="track-actions"><button value="cancel">Cancelar</button><button class="primary" value="ok">Mover</button></div></form></dialog>');
const md=$('#move-dialog');
$('#move-open').onclick=()=>{const others=Tracks.list().filter(t=>t.id!==Tracks.current()&&t.status!=='archived');if(!others.length)return alert('Crie outra trilha primeiro.');
$('#move-to').replaceChildren(...others.map(t=>new Option(t.name,t.id)));$('#move-subject').replaceChildren(new Option('Todas as matérias',''),...[...new Set(cards.map(c=>c.subject))].map(s=>new Option(s,s)));md.returnValue='';md.showModal()};
md.addEventListener('close',async()=>{if(md.returnValue!=='ok')return;const s=$('#move-subject').value,list=cards.filter(c=>!s||c.subject===s),to=$('#move-to').value;if(!list.length||!await ask(`Mover ${list.length} cartão(ões)?`))return;
try{await putMany(list.map(c=>({...c,trackId:to})));await refresh()}catch(e){alert('Nada foi movido: '+e.message)}});
document.addEventListener('keydown',e=>{if(!session.length||/^(BUTTON|SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;const box=$(target_);if(!box||box.classList.contains('hidden'))return;
const q=e.key===' '||e.key==='Enter'?'#reveal-answer, [data-flip]':e.key==='1'?'[data-level="0"]':e.key==='2'?'[data-level="2"]':null;const b=q&&box.querySelector(q);if(b){e.preventDefault();b.click()}});
