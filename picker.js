'use strict';
const Picker=(()=>{const svg=(p,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`);
const I={med:['<path d="M24 41C4 28 6 9 16 9c5 0 8 5 8 5s3-5 8-5c10 0 12 19-8 32z"/><path d="M8 25h9l3-7 6 13 3-6h11"/>','Anatomia, clínica e ciência','#14507a','#0f7c86'],
dir:['<path d="M24 8v32M14 40h20M10 13h28M10 13l-6 13a7 6 0 0 0 12 0zM38 13l-6 13a7 6 0 0 0 12 0z"/>','Leis, casos e argumentos','#6e1f33','#8a6a1f'],
eng:['<circle cx="24" cy="10" r="4"/><path d="M22 14 11 41M26 14l11 27M16 29q8 6 16 0"/>','Cálculo, projeto e código','#16325c','#a84f0a'],
enem:['<path d="m4 18 20-9 20 9-20 9zM12 22v11q12 9 24 0V22M44 18v12"/>','Todas as áreas e Redação','#1e3f5a','#2b6a68']};
const icon=(s,c='#fff')=>svg(I[s][0],c),cur=()=>Tracks.list().find(t=>t.id===Tracks.current()),style=s=>`--a:${I[s][2]};--b:${I[s][3]}`;
$('.track-bar').insertAdjacentHTML('afterbegin','<button type="button" id="track-banner"></button>');
document.body.insertAdjacentHTML('beforeend','<dialog id="picker"></dialog><div id="splash" aria-hidden="true"></div>');
const d=$('#picker');
function home(){d.innerHTML=`<button type="button" class="pk-close">Fechar</button><h2>Escolha sua trilha</h2><div class="pk-grid">${['enem','med','dir','eng'].map((s,i)=>`<button type="button" class="pk pk-${s}" data-seg="${s}" style="${style(s)};--i:${i}"><img src="${icon(s)}" alt=""><b>${SEG[s][0]}</b><span>${I[s][1]}</span></button>`).join('')}</div>`}
function choose(s){const mine=Tracks.list().filter(t=>t.seg===s&&t.status!=='archived');if(!mine.length)return go(Tracks.add(SEG[s][0],s));if(mine.length===1)return go(mine[0].id);
d.innerHTML=`<button type="button" class="pk-close">Fechar</button><h2>${SEG[s][0]}</h2><div class="pk-grid">${mine.map((t,i)=>`<button type="button" class="pk pk-${s}" data-id="${t.id}" style="${style(s)};--i:${i}"><img src="${icon(s)}" alt=""><b>${esc(t.name)}</b></button>`).join('')}</div>`}
async function go(id){d.close();await Tracks.select(id);const t=cur(),x=$('#splash');x.style.cssText=style(t.seg);x.className='show pk-'+t.seg;x.innerHTML=`<img src="${icon(t.seg)}" alt=""><b>${esc(t.name)}</b>`;setTimeout(()=>x.className='',1300)}
d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('pk-close'))return d.close();b.dataset.seg?choose(b.dataset.seg):go(b.dataset.id)};
$('#track-banner').onclick=()=>{home();d.showModal()};
return{icon,update(){const t=cur(),b=$('#track-banner');b.style.cssText=style(t.seg);b.className='pk-'+t.seg;b.innerHTML=`<img src="${icon(t.seg)}" alt=""><span><b>${esc(t.name)}</b>${I[t.seg][1]}</span><em>Trocar trilha</em>`},
mark(){const s=cur().seg;return s==='enem'?'favicon.svg':icon(s,I[s][2])}}})();
