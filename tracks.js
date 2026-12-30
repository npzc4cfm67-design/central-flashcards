'use strict';
const SEG={enem:['ENEM',null,'#1e3f5a','#2b6a68','#f4efe3','#bd3766'],
med:['Medicina',['Anatomia','Fisiologia','Histologia e Embriologia','Bioquímica e Biologia Celular','Patologia','Farmacologia','Microbiologia e Imunologia','Semiologia e Clínica'],'#14507a','#0f7c86','#f3f8fb','#14507a'],
dir:['Direito',['Constitucional','Civil','Penal','Processual','Administrativo','Trabalho','Tributário','Prática Jurídica'],'#6e1f33','#8a6a1f','#faf7f2','#6e1f33'],
eng:['Engenharia',['Matemática e Cálculo','Física','Química','Programação e Computação','Desenho Técnico','Engenharia de Materiais','Engenharia Aplicada'],'#16325c','#a84f0a','#f4f6f8','#16325c']};
const Tracks=(()=>{const KEY='central-trilhas',base=[...SUBJECTS],first={id:'enem',name:'Preparação ENEM',seg:'enem'};
const valid=t=>t&&/^[\w-]{1,60}$/.test(t.id)&&typeof t.name==='string'&&t.name.trim()&&Object.hasOwn(SEG,t.seg)&&[undefined,'active','paused','archived'].includes(t.status);
let list=[first],cur='enem';
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){list=d.list.filter(valid);if(!list.some(t=>t.id==='enem'))list.unshift(first);if(list.some(t=>t.id===d.cur))cur=d.cur}}catch(e){}
const save=()=>localStorage.setItem(KEY,JSON.stringify({list,cur}));
function apply(){const [,subs,navy,teal,paper,study]=SEG[list.find(t=>t.id===cur).seg],st=document.documentElement.style;document.documentElement.dataset.seg=list.find(t=>t.id===cur).seg;
[['--navy',navy],['--teal',teal],['--paper',paper],['--study',study]].forEach(v=>st.setProperty(...v));
SUBJECTS.splice(0,SUBJECTS.length,...(subs||base));const sel=$('#card-subject');sel.length=1;SUBJECTS.forEach(m=>sel.add(new Option(m)));
for(const id of ['card-cycle','study-cycle','filter-cycle']){const el=$('#'+id);(id==='filter-cycle'?el:el.closest('label')).hidden=!!subs;if(subs)el.value=''}
$('#track').innerHTML=list.filter(t=>t.status!=='archived'||t.id===cur).map(t=>`<option value="${t.id}">${esc(t.name)} · ${SEG[t.seg][0]}</option>`).join('');$('#track').value=cur}
$('.topbar').insertAdjacentHTML('afterend','<div class="track-bar"><select id="track" aria-label="Trilha atual"></select><button id="track-new">Nova trilha</button><button id="track-ren">Renomear</button><button id="track-del">Excluir</button></div>');
document.body.insertAdjacentHTML('beforeend',`<dialog id="track-dialog"><form method="dialog"><h3>Trilha</h3><label>Nome<input id="track-name" maxlength="60" required></label><label id="track-seg-label">Segmento<select id="track-seg">${Object.entries(SEG).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><div class="track-actions"><button value="cancel" formnovalidate>Cancelar</button><button class="primary" value="ok">Salvar</button></div></form></dialog>`);
let renaming=false;const dlg=$('#track-dialog');
const open=r=>{renaming=r;dlg.returnValue='';$('#track-name').value=r?list.find(t=>t.id===cur).name:'';$('#track-seg-label').hidden=r;dlg.showModal()};
const change=async()=>{save();apply();Picker.update();await refresh()};
dlg.addEventListener('close',()=>{const name=$('#track-name').value.trim();if(dlg.returnValue!=='ok'||!name)return;if(renaming)list.find(t=>t.id===cur).name=name;else{cur=uid().replace(/[^\w-]/g,'');list.push({id:cur,name,seg:$('#track-seg').value})}change()});
$('#track-new').onclick=()=>open(false);$('#track-ren').onclick=()=>open(true);
$('#track').onchange=e=>{cur=e.target.value;change()};
$('#track-del').onclick=async()=>{if(cur==='enem')return alert('A trilha "Preparação ENEM" é a principal e não pode ser excluída. Para excluir outra trilha, troque para ela antes.');
const id=cur,mine=(await all()).filter(c=>c.trackId===id),name=list.find(t=>t.id===id).name;
if(!await ask(`Excluir a trilha "${name}"${mine.length?` e os ${mine.length} cartão(ões) dela`:''}? Isso não pode ser desfeito.`,{ok:'Excluir'}))return;
try{await write(o=>mine.forEach(c=>o.delete(c.id)));list=list.filter(t=>t.id!==id);cur='enem';await change();Motion.toast('Trilha excluída')}catch(e){alert('Nada foi excluído: '+e.message)}};
return{apply,add(name,seg){const id=uid().replace(/[^\w-]/g,'');list.push({id,name,seg});save();return id},select:id=>{cur=id;return change()},list:()=>list,current:()=>cur,filter:a=>a.filter(c=>(c.trackId||'enem')===cur),
merge(a){if(!Array.isArray(a))return;a.filter(valid).forEach(t=>{const i=list.findIndex(x=>x.id===t.id),v={id:t.id,name:t.name.slice(0,60),seg:t.seg,status:t.status};i<0?list.push(v):list[i]=v});save();apply()}}})();
