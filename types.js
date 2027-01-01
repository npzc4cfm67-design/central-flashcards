'use strict';
const Types=(()=>{const q=s=>$(s),area=(id,t)=>`<label id="${id}-l">${t}<textarea id="${id}" rows="3"></textarea></label>`;
q('#card-front').closest('label').insertAdjacentHTML('beforebegin',`<label>Tipo<select id="card-type"><option value="basic">Pergunta e resposta</option><option value="mc">Múltipla escolha</option><option value="case">Caso prático</option><option value="pairs">Associação</option></select></label><label>Subtópico (opcional)<input id="card-subtopic" list="sub-list" maxlength="80"></label><datalist id="sub-list"></datalist>${area('card-case','Caso')}${area('card-pairs','Pares (2 a 8, um por linha: termo = definição)')}`);
q('#card-back').closest('label').insertAdjacentHTML('afterend',area('card-opts','Alternativas (2 a 5, uma por linha)')+'<label id="card-right-l">Número da correta<input id="card-right" type="number" min="1" max="5" value="1"></label>'+area('card-comment','Comentário (opcional)'));
const pairs=()=>q('#card-pairs').value.split('\n').filter(x=>x.trim()).map(x=>{const i=x.indexOf('=');return i<0?['','']:[x.slice(0,i).trim(),x.slice(i+1).trim()]});
const lines=()=>q('#card-opts').value.split('\n').map(x=>x.trim()).filter(Boolean);
function sync(){const pts=q('#img-pts').children.length>0,sel=q('#card-type');if(pts)sel.value='basic';sel.disabled=pts;const t=sel.value;
const show=(id,on)=>{q('#'+id+'-l').hidden=!on;q('#'+id).required=on&&id!=='card-comment'};
show('card-case',t==='case');show('card-pairs',t==='pairs');const P=pairs();q('#card-pairs').setCustomValidity(t==='pairs'&&(P.length<2||P.length>8||P.some(p=>!p[0]||!p[1]))?'Escreva de 2 a 8 linhas no formato termo = definição.':'');for(const id of ['card-opts','card-right','card-comment'])show(id,t==='mc');
q('#card-back').closest('label').hidden=t==='mc'||t==='pairs';if(t==='mc'||t==='pairs')q('#card-back').required=false;else if(!pts)q('#card-back').required=true;
const n=lines().length;q('#card-opts').setCustomValidity(t==='mc'&&(n<2||n>5)?'Escreva de 2 a 5 alternativas.':'');q('#card-right').max=Math.max(n,1);if(typeof Models!=='undefined')Models.sync()}
q('#card-type').onchange=sync;q('#card-opts').oninput=sync;q('#card-pairs').oninput=sync;
// Redação: só muda as sugestões do formulário; o cartão é um flashcard comum
function hints(){const r=q('#card-subject').value==='Redação';
q('#card-front').placeholder=r?'Ex.: Émile Durkheim, um repertório ou um tema':'';q('#card-back').placeholder=r?'Ex.: a tese, o autor ou os principais tópicos':'';
q('#sub-list').replaceChildren(...[...new Set([...(r?['Repertório','Autor e tese','Tema']:[]),...cards.map(x=>x.subtopic).filter(Boolean)])].map(x=>new Option(x)))}
q('#card-subject').addEventListener('change',hints);
const base=openForm;openForm=c=>{base(c);const d=c?.data||{};q('#card-type').value=c?.type||'basic';q('#card-subtopic').value=c?.subtopic||'';q('#card-case').value=d.case||'';q('#card-opts').value=(d.options||[]).join('\n');q('#card-right').value=(d.correct??0)+1;q('#card-comment').value=d.comment||'';q('#card-pairs').value=(d.pairs||[]).map(p=>p.join(' = ')).join('\n');
hints();sync()};
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
return{sync,
build(c){c.type=q('#card-type').value;c.subtopic=q('#card-subtopic').value.trim();delete c.data;
if(c.type==='case')c.data={case:q('#card-case').value.trim()};
if(c.type==='pairs'){c.data={pairs:pairs()};c.back=c.data.pairs.map(p=>p.join(' → ')).join('\n')}
if(c.type==='mc'){const options=lines(),correct=Math.min(Math.max(q('#card-right').value-1,0),options.length-1),comment=q('#card-comment').value.trim();c.data={options,correct,comment};c.back=options[correct]+(comment?'\n\n'+comment:'')}return c},
mount(box,c){const front=box.querySelector('.face-front .face-body>div');
if(c.type==='case'&&c.data?.case)front.prepend(el('p',c.data.case,'case-text'));
if(c.type==='pairs'&&c.data?.pairs){const wrap=el('div','','opts pairs'),rights=c.data.pairs.map(p=>[p[1],Math.random()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);wrap.onclick=e=>e.stopPropagation();
const sels=c.data.pairs.map(([a])=>{const l=el('label',a),s=document.createElement('select');s.add(new Option('Escolha…',''));rights.forEach(r=>s.add(new Option(r)));l.append(s);wrap.append(l);return s});
const b=el('button','Conferir');b.type='button';b.onclick=()=>{const go=box.querySelector('#reveal-answer');if(!go)return;const n=sels.filter((s,i)=>s.value===c.data.pairs[i][1]).length,ok=n===sels.length;box.querySelector('.face-back .face-body>div').prepend(el('p',`${n} de ${sels.length} corretos`,ok?'hit':'miss'));go.click();box.querySelector(`[data-level="${ok?2:0}"]`)?.focus({preventScroll:true})};wrap.append(b);front.append(wrap)}
if(c.type!=='mc'||!c.data?.options)return;const list=el('div','','opts');
c.data.options.map((t,i)=>[t,i,Math.random()]).sort((a,b)=>a[2]-b[2]).forEach(([t,i])=>{const b=el('button',t);b.type='button';b.onclick=e=>{e.stopPropagation();const ok=i===c.data.correct,go=box.querySelector('#reveal-answer');if(!go)return;
box.querySelector('.face-back .face-body>div').prepend(el('p',ok?'✓ Você acertou':'✗ Você errou',ok?'hit':'miss'));go.click();box.querySelector(`[data-level="${ok?2:0}"]`)?.focus({preventScroll:true})};list.append(b)});front.append(list)},
check(x){if(x.type!=null&&!['basic','mc','case','pairs'].includes(x.type))return'tipo inválido';if(x.subtopic!=null&&typeof x.subtopic!=='string')return'subtópico inválido';const d=x.data;
if(x.type==='mc'&&!(Array.isArray(d?.options)&&d.options.every(o=>typeof o==='string')&&Number.isInteger(d.correct)&&d.options[d.correct]!=null))return'alternativas inválidas';
if(x.type==='pairs'&&!(Array.isArray(d?.pairs)&&d.pairs.every(p=>Array.isArray(p)&&p.length===2&&p.every(s=>typeof s==='string'))))return'pares inválidos';return''}}})();
