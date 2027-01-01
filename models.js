'use strict';
// Modelos especiais: geram frente e verso em texto comum (busca, backup e importação continuam iguais).
// Campo: [chave, rótulo, tipo]. O primeiro campo é a frente. "steps" é revelado passo a passo.
const Models=(()=>{const M={
med:{drug:['Medicamento',[['n','Fármaco'],['c','Classe'],['m','Mecanismo de ação','area'],['i','Indicações','area'],['x','Contraindicações','area'],['e','Efeitos adversos','area'],['f','Fonte']]],
mech:['Mecanismo fisiológico',[['n','Mecanismo'],['s','Passos (um por linha)','steps']]],
clin:['Caso clínico em etapas',[['n','História','area'],['s','Exame, hipótese e conduta (uma etapa por linha)','steps']]]},
dir:{law:['Artigo de lei',[['n','Diploma e artigo'],['t','Texto ou explicação','area'],['a','Aplicação','area'],['f','Fonte ou link'],['d','Conferido em','date']]],
juris:['Jurisprudência',[['n','Tribunal e número'],['r','Relator e data'],['t','Tese','area'],['s','Situação (vigente, superada, a verificar)'],['f','Fonte ou link'],['d','Conferido em','date']]],
term:['Prazo',[['n','Ato ou procedimento'],['p','Prazo (dias úteis ou corridos)'],['i','Termo inicial'],['b','Fundamento'],['d','Conferido em','date']]],
hypo:['Caso hipotético',[['n','Fatos e pergunta','area'],['s','Fundamentação e solução (uma etapa por linha)','steps']]]},
eng:{formula:['Fórmula, variável e unidade',[['n','O que se calcula'],['q','Fórmula','code'],['v','Variáveis: símbolo, grandeza, unidade SI','code']]],
solve:['Resolução passo a passo',[['n','Enunciado','area'],['s','Passos (um por linha)','steps']]],
code:['Código',[['n','Pergunta','area'],['k','Código (nunca é executado)','code'],['r','Resposta','area']]]}};
const seg=()=>SEG[Tracks.list().find(t=>t.id===Tracks.current()).seg]&&Tracks.list().find(t=>t.id===Tracks.current()).seg;
$('#card-type').closest('label').insertAdjacentHTML('beforebegin','<label id="card-model-l">Modelo<select id="card-model"></select></label>');
$('#card-back').closest('label').insertAdjacentHTML('afterend','<div id="model-fields"></div>');
const sel=$('#card-model'),box=$('#model-fields'),get=()=>(M[seg()]||{})[sel.value];
let values={},drawn='';
function sync(){const pts=$('#img-pts').children.length>0;if(pts)sel.value='';const m=get();
if(m){$('#card-type').value='basic';for(const id of ['card-case','card-pairs','card-opts','card-right','card-comment']){$('#'+id).required=false;$('#'+id).setCustomValidity('');$('#'+id+'-l').hidden=true}}
$('#card-type').closest('label').hidden=!!m;
for(const id of ['card-front','card-back']){const f=$('#'+id);if(m){f.required=false;f.closest('label').hidden=true}else if(id==='card-front'){f.closest('label').hidden=false;f.required=!pts}}
if(!m)$('#card-back').closest('label').hidden=['mc','pairs'].includes($('#card-type').value);
if(drawn===sel.value)return;drawn=sel.value;box.replaceChildren();if(!m)return;
m[1].forEach(([k,label,kind],i)=>{const l=document.createElement('label'),f=document.createElement(kind==='date'||!kind?'input':'textarea');l.textContent=label;if(kind==='date')f.type='date';f.value=values[k]||'';f.dataset.k=k;f.required=i===0||kind==='steps';f.oninput=()=>values[k]=f.value;if(kind==='code')f.className='mono';l.append(f);box.append(l)})}
sel.onchange=()=>{sync();if(!sel.value)Types.sync()};
const base=openForm;openForm=c=>{base(c);const list=M[seg()]||{};sel.replaceChildren(new Option('Nenhum (cartão comum)',''),...Object.entries(list).map(([k,v])=>new Option(v[0],k)));
$('#card-model-l').hidden=!Object.keys(list).length;sel.value=list[c?.template]?c.template:'';values={...(c?.template?c.data?.v:{})};drawn=null;Types.sync()};
return{sync,
build(c){const m=get();if(!m){delete c.template;return c}
const v={};m[1].forEach(([k])=>v[k]=(values[k]||'').trim());c.template=sel.value;c.type='basic';c.data={v};c.front=v.n;
c.back=m[1].slice(1).filter(([k])=>v[k]).map(([k,label,kind])=>kind==='steps'?v[k]:`${label.split(' (')[0]}: ${kind==='date'?v[k].split('-').reverse().join('/'):v[k]}`).join('\n')||v.n;return c},
mount(root,c){if(!c.template)return;const all=Object.values(M).find(s=>s[c.template]);if(!all)return;const fields=all[c.template][1],wrap=root.querySelector('.face-back .face-body>div'),p=wrap.lastElementChild;
if(c.template==='code'&&c.data?.v?.k){const pre=document.createElement('p');pre.className='mono';pre.textContent=c.data.v.k;root.querySelector('.face-front .face-body>div').append(pre);if(c.data.v.r)p.textContent=c.data.v.r}
else if(fields.some(f=>f[2]==='code'))p.classList.add('mono');
if(fields.some(f=>f[0]==='d')){const d=c.data?.v?.d;if(!d||d<addDays(-365)){const s=document.createElement('p');s.className='miss';s.textContent='Verificar vigência';wrap.append(s)}}
if(!fields.some(f=>f[2]==='steps'))return;const lines=c.back.split('\n').filter(Boolean);let n=1;const b=document.createElement('button');b.type='button';b.className='step-next';
const show=()=>{p.textContent=lines.slice(0,n).join('\n');b.textContent=`Próxima etapa (${n}/${lines.length})`;b.hidden=n>=lines.length};b.onclick=e=>{e.stopPropagation();n++;show()};wrap.append(b);show()},
check(x){if(x.template==null)return'';const v=x.data?.v;return typeof x.template==='string'&&v&&Object.values(v).every(s=>typeof s==='string')?'':'modelo inválido'}}})();
let leveling=null;
function startLevel(){const by={};cards.filter(c=>c.reviewStage===0).forEach(c=>(by[c.subject]=by[c.subject]||[]).push(c.id));
const ids=Object.values(by).flatMap(a=>a.slice(0,5));if(!ids.length)return alert('O nivelamento usa cartões novos, e não há nenhum nesta trilha.');leveling={};startSession(ids,'study')}
$('.track-bar').insertAdjacentHTML('beforeend','<button type="button" id="level-start">Nivelamento</button>');$('#level-start').onclick=startLevel;
