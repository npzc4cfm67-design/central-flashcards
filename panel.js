'use strict';
const Panel=(()=>{let data=[];
$('#page-inicio').insertAdjacentHTML('beforeend','<div id="panel"></div>');
$('#page-importar').insertAdjacentHTML('beforeend','<button type="button" id="wipe" class="panel-danger">Excluir todos os meus dados</button>');
const of=id=>data.filter(c=>(c.trackId||'enem')===id);
function stats(t){const a=of(t.id),lim=addDays(-30),h=a.flatMap(c=>c.reviewHistory||[]).filter(x=>x.date>=lim);
return{total:a.length,done:a.filter(c=>c.reviewStage>=7).length,learn:a.filter(c=>c.reviewStage>0&&c.reviewStage<7).length,
pend:t.status==='paused'?0:a.filter(c=>c.reviewStage>0&&c.nextReview&&c.nextReview<=today()).length,
prog:a.length?Math.round(a.reduce((s,c)=>s+Math.min(c.reviewStage,7),0)/a.length/7*100):0,
hit:h.length?`${Math.round(h.filter(x=>x.level>=2).length/h.length*100)}% de acertos em ${h.length} resposta(s), 30 dias`:'Sem respostas nos últimos 30 dias',
last:a.map(c=>c.lastReviewed||'').sort().pop(),undo:a.some(c=>c.prev&&c.reviewStage===0)}}
function render(all){data=all;const list=Tracks.list(),on=list.filter(t=>t.status!=='archived').sort((a,b)=>(b.id===Tracks.current())-(a.id===Tracks.current())),off=list.filter(t=>t.status==='archived'),S=on.map(t=>[t,stats(t)]),sum=k=>S.reduce((n,x)=>n+x[1][k],0);
const btn=(a,id,label)=>`<button type="button" data-a="${a}" data-id="${id}">${label}</button>`;
$('#panel').innerHTML=`<h3>Minhas trilhas</h3><p>Todas: ${sum('total')} cartões · ${sum('done')} dominados · ${sum('learn')} em aprendizagem · ${sum('pend')} pendentes</p><div class="track-grid">${S.map(([t,s])=>`<article class="${t.id===Tracks.current()?'sel':''}"><h4>${esc(t.name)}</h4><p>${SEG[t.seg][0]}${t.status==='paused'?' · pausada':''}</p><p><b>${s.prog}%</b> de progresso · ${s.total} cartões · ${s.pend} pendentes</p><p>${s.done} dominados · ${s.learn} em aprendizagem</p><p>${s.hit}</p><p>Última atividade: ${s.last?br(s.last):'nenhuma'}</p><div>${btn('open',t.id,'Abrir')}${btn('pause',t.id,t.status==='paused'?'Retomar':'Pausar')}${on.length>1?btn('archive',t.id,'Arquivar'):''}${btn('reset',t.id,'Reiniciar progresso')}${s.undo?btn('undo',t.id,'Desfazer reinício'):''}</div></article>`).join('')}</div>${off.length?`<details><summary>Arquivadas (${off.length})</summary>${off.map(t=>`<p>${esc(t.name)} ${btn('restore',t.id,'Restaurar')}</p>`).join('')}</details>`:''}`}
$('#panel').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const {a,id}=b.dataset,t=Tracks.list().find(x=>x.id===id);try{
if(a==='open')return await Tracks.select(id);
if(a==='pause')t.status=t.status==='paused'?'active':'paused';
if(a==='restore')t.status='active';
if(a==='archive'){t.status='archived';if(Tracks.current()===id)return await Tracks.select(Tracks.list().find(x=>x.status!=='archived').id)}
if(a==='reset'){const cs=of(id).filter(c=>c.reviewStage>0);if(!cs.length)return alert('Não há progresso para reiniciar.');if(!await ask(`Reiniciar o progresso de ${cs.length} cartão(ões) de "${t.name}"? Os cartões não serão apagados.`))return;
await putMany(cs.map(c=>({...c,trackId:id,prev:{reviewStage:c.reviewStage,nextReview:c.nextReview,lastLevel:c.lastLevel??null},reviewStage:0,nextReview:'',lastLevel:null})))}
if(a==='undo')await putMany(of(id).filter(c=>c.prev&&c.reviewStage===0).map(c=>{const {prev,...rest}=c,v={...rest,trackId:id,reviewStage:prev.reviewStage,nextReview:prev.nextReview,lastLevel:prev.lastLevel};return checkBackup(v)?rest:v}));
await Tracks.select(Tracks.current())}catch(err){alert('Não foi possível concluir: '+err.message)}};
$('#wipe').onclick=async()=>{if(!await ask('Isso apaga todos os cartões, imagens e trilhas deste aparelho. Exporte um backup antes. Digite APAGAR para confirmar.',{word:'APAGAR',ok:'Excluir tudo'}))return;try{await write(o=>o.clear());localStorage.removeItem('central-trilhas');localStorage.removeItem(DAY);localStorage.removeItem(PAUSE);localStorage.removeItem('central-redacoes');location.reload()}catch(err){alert('Nada foi apagado: '+err.message)}};
return{render}})();
