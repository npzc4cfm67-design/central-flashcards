'use strict';
// Só na trilha ENEM: tópico principal grava em "topic" e o assunto em "subtopic"
(()=>{const t=$('#card-topic'),a=$('#card-subtopic'),tl=t.closest('label'),al=a.closest('label'),OTHER='__outro';
tl.insertAdjacentHTML('beforebegin','<label id="enem-t-l">Tópico principal<select id="enem-t"></select></label><label id="enem-a-l">Assunto<select id="enem-a"></select></label>');
const T=$('#enem-t'),A=$('#enem-a');
const list=()=>SEG[Tracks.list().find(x=>x.id===Tracks.current()).seg][1]===null&&TOPICS[$('#card-subject').value]||null;
const fill=(sel,items,first)=>sel.replaceChildren(new Option(first,''),...items.map(x=>new Option(x,x)),new Option('Outro (digitar)',OTHER));
const pick=(sel,v,items)=>sel.value=!v?'':items.includes(v)?v:OTHER;
const course=()=>(list()||[]).find(c=>c[0]===T.value);
function subjects(){const c=course();fill(A,c?c[1]:[],'Escolha o assunto')}
function show(){const on=!!list();$('#enem-t-l').hidden=!on;$('#enem-a-l').hidden=!on||!course();tl.hidden=on&&T.value!==OTHER;al.hidden=on&&T.value!==OTHER&&A.value!==OTHER}
function load(){const l=list();if(l){const names=l.map(c=>c[0]);fill(T,names,'Escolha o tópico');pick(T,t.value,names);subjects();pick(A,a.value,course()?.[1]||[])}show()}
T.onchange=()=>{t.value=T.value===OTHER||!T.value?'':T.value;a.value='';subjects();show()};
A.onchange=()=>{a.value=A.value===OTHER||!A.value?'':A.value;show()};
$('#card-subject').addEventListener('change',()=>{if(list()){t.value='';a.value=''}load()});
const base=openForm;openForm=c=>{base(c);load()}})();
