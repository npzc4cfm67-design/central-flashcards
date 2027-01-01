'use strict';
const Img=(()=>{let file=null,pts=[],editing=false,urls=[];
$('#card-back').closest('label').insertAdjacentHTML('afterend',`<fieldset class="img-box"><legend>Imagem (opcional)</legend><input type="file" id="img-file" accept="image/jpeg,image/png,image/webp" aria-label="Escolher imagem"><div id="img-prev"></div><div id="img-extra" hidden><label>Descrição da imagem<input id="img-alt" maxlength="200"></label><label class="img-check"><input type="checkbox" id="img-back"> Mostrar só na resposta</label><p id="img-help"></p><div id="img-pts"></div><button type="button" id="img-del">Remover imagem</button></div></fieldset>`);
let mode='',hist=[],moved=false;
const keep=()=>hist.push({file,pts:pts.map(p=>({...p}))});
async function change(kind,r){const bm=await createImageBitmap(file),W=bm.width,H=bm.height,cv=document.createElement('canvas'),g=cv.getContext('2d');let next=pts;
if(kind==='rot'){cv.width=H;cv.height=W;g.translate(H,0);g.rotate(Math.PI/2);g.drawImage(bm,0,0);next=pts.map(p=>({...p,x:1-p.y,y:p.x}))}
else if(kind==='cover'){cv.width=W;cv.height=H;g.drawImage(bm,0,0);g.fillStyle='#444';g.fillRect(r.x*W,r.y*H,r.w*W,r.h*H)}
else{cv.width=r.w*W;cv.height=r.h*H;g.drawImage(bm,-r.x*W,-r.y*H);next=pts.map(p=>({...p,x:(p.x-r.x)/r.w,y:(p.y-r.y)/r.h}));if(next.some(p=>p.x<0||p.x>1||p.y<0||p.y>1))return alert('O recorte deixaria um ponto de fora. Mova ou exclua o ponto antes.')}
keep();pts=next;file=await new Promise(res=>cv.toBlob(res,'image/jpeg',.9));draw()}
function tools(f){f.classList.add('editing');f.classList.toggle('drawing',!!mode);f.querySelector('img').draggable=false;
const at=e=>{const r=f.getBoundingClientRect(),c=v=>Math.min(1,Math.max(0,v));return{x:c((e.clientX-r.left)/r.width),y:c((e.clientY-r.top)/r.height)}};
f.onpointerdown=e=>{moved=false;const pin=e.target.closest('.pin'),i=pin?[...f.querySelectorAll('.pin')].indexOf(pin):-1,s=at(e);if(!mode&&(i<0||editing))return;f.setPointerCapture(e.pointerId);let box=null,rect=null;if(mode){box=document.createElement('i');f.append(box)}
f.onpointermove=ev=>{const p=at(ev);moved=true;if(mode){rect={x:Math.min(s.x,p.x),y:Math.min(s.y,p.y),w:Math.abs(p.x-s.x),h:Math.abs(p.y-s.y)};Object.assign(box.style,{left:rect.x*100+'%',top:rect.y*100+'%',width:rect.w*100+'%',height:rect.h*100+'%'})}else{Object.assign(pts[i],p);pin.style.left=p.x*100+'%';pin.style.top=p.y*100+'%'}};
f.onpointerup=f.onpointercancel=ev=>{f.onpointermove=null;if(mode){const k=mode;mode='';if(ev.type==='pointerup'&&rect&&rect.w>.03&&rect.h>.02)change(k,rect);else draw()}}}}
$('#img-help').insertAdjacentHTML('afterend','<div class="img-tools"><button type="button" data-t="rot">Girar</button><button type="button" data-t="cover">Cobrir nome</button><button type="button" data-t="crop">Recortar</button><button type="button" data-t="undo">Desfazer</button></div>');
$('.img-tools').onclick=e=>{const t=e.target.dataset.t;if(!t)return;if(t==='undo'){const h=hist.pop();if(h){file=h.file;pts=h.pts;draw()}return}
if(editing&&pts.length&&t!=='cover')return alert('Em cartão com pontos, girar e recortar só na criação.');if(t==='rot')return change('rot');mode=t;draw();$('#img-help').textContent='Arraste sobre a imagem para marcar a área.'};
function zoom(fig){let z=$('#zoom');if(!z){document.body.insertAdjacentHTML('beforeend','<dialog id="zoom"></dialog>');z=$('#zoom');z.onclick=e=>{if(e.target.closest('.pic'))z.classList.toggle('big');else z.close()}}
const b=document.createElement('button');b.type='button';b.textContent='Fechar';z.className='';z.replaceChildren(b,fig.cloneNode(true));z.showModal()}
const url=b=>{const u=URL.createObjectURL(b);urls.push(u);return u};
// monta a figura por DOM (sem HTML vindo dos dados)
function figure(blob,alt,list,target){const f=document.createElement('div');f.className='pic';const im=document.createElement('img');im.src=url(blob);im.alt=alt||'Imagem do cartão';f.append(im);
(list||[]).forEach((p,i)=>{const m=document.createElement('span');m.className='pin'+(i===target?' target':'');m.textContent=i+1;m.style.left=p.x*100+'%';m.style.top=p.y*100+'%';f.append(m)});return f}
function draw(){const box=$('#img-prev');box.replaceChildren();$('#img-extra').hidden=!file;
for(const id of ['card-front','card-back'])$('#'+id).required=!pts.length||editing;
queueMicrotask(()=>Types.sync());
$('#img-pts').replaceChildren();if(!file)return;const f=figure(file,$('#img-alt').value,pts);box.append(f);tools(f);
$('#img-help').textContent=editing?'Os pontos não podem ser alterados na edição.':'Toque na imagem para criar pontos. Cada ponto vira um cartão.';
f.onclick=e=>{if(mode||moved||editing||pts.length>=20||e.target.closest('.pin'))return;const r=f.getBoundingClientRect();keep();pts.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,name:'',q:'',a:''});draw()};
const rows=$('#img-pts');rows.replaceChildren();if(editing)return;
pts.forEach((p,i)=>{const d=document.createElement('div');d.className='pt';d.append(`Ponto ${i+1}`);
[['name','Nome da estrutura'],['q','Pergunta (opcional)'],['a','Explicação (opcional)']].forEach(([k,t])=>{const n=document.createElement('input');n.placeholder=t;n.setAttribute('aria-label',`${t}, ponto ${i+1}`);n.value=p[k];n.required=k==='name';n.oninput=()=>p[k]=n.value;d.append(n)});
const x=document.createElement('button');x.type='button';x.textContent='Excluir ponto';x.onclick=()=>{pts.splice(i,1);draw()};d.append(x);rows.append(d)})}
$('#img-file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(!/^image\/(jpeg|png|webp)$/.test(f.type))throw 0;const bm=await createImageBitmap(f),k=Math.min(1,1600/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=bm.width*k;cv.height=bm.height*k;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(bm,0,0,cv.width,cv.height);
file=await new Promise(r=>cv.toBlob(r,'image/jpeg',.85));if(!editing)pts=[];draw()}catch(err){alert('Não foi possível ler a imagem. Use JPG, PNG ou WebP.')}};
$('#img-del').onclick=()=>{file=null;pts=[];$('#img-file').value='';draw()};
const base=openForm;openForm=c=>{base(c);file=c?.img||null;editing=!!c;pts=(c?.pts||[]).map(p=>({...p}));hist=[];mode='';$('#img-alt').value=c?.alt||'';$('#img-back').checked=!!c?.imgBack;$('#img-file').value='';draw()};
const read=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
const num=v=>typeof v==='number'&&v>=0&&v<=1;
return{
build(c){if(file){c.img=file;c.alt=$('#img-alt').value.trim();c.imgBack=$('#img-back').checked}else{delete c.img;delete c.pts;delete c.pi;return[c]}
if(editing||!pts.length)return[c];const list=pts.map(p=>({x:p.x,y:p.y})),group=uid();
return pts.map((p,i)=>({...c,id:i?uid():c.id,groupId:group,pts:list,pi:i,imgBack:false,front:p.q.trim()||`Que estrutura é a número ${i+1}?`,back:[p.name.trim(),p.a.trim()].filter(Boolean).join('\n')}))},
mount(box,c){urls.forEach(u=>URL.revokeObjectURL(u));urls=[];if(!c.img)return;box.querySelectorAll('.face').forEach(f=>{const back=f.classList.contains('face-back');if(!back&&c.imgBack)return;const wrap=f.querySelector('.face-body>div');const g=figure(c.img,c.alt,c.pts,c.pi);g.onclick=e=>{e.stopPropagation();zoom(g)};wrap.prepend(g)})},
async pack(c){return c.img?{...c,img:await read(c.img)}:c},
async unpack(c){return c.img?{...c,img:await(await fetch(c.img)).blob()}:c},
check(x){if(x.img!=null&&!(typeof x.img==='string'&&/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(x.img)))return'imagem inválida';
if(x.pts!=null&&!(Array.isArray(x.pts)&&x.pts.every(p=>p&&num(p.x)&&num(p.y))))return'pontos inválidos';return''}}})();
