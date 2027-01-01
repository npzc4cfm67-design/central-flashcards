'use strict';
// Janelas do próprio app: confirm/prompt/alert do navegador podem ser bloqueados no iPad
function ask(msg,{word,ok='Confirmar',cancel=true}={}){return new Promise(res=>{const d=document.createElement('dialog');d.className='ask';
const p=document.createElement('p'),bar=document.createElement('div');p.textContent=msg;d.append(p);bar.className='ask-bar';
let input;if(word){input=document.createElement('input');input.setAttribute('aria-label',`Digite ${word}`);input.placeholder=word;input.autocapitalize='characters';d.append(input)}
let done=false;const end=v=>{if(done)return;done=true;d.close();d.remove();res(v)};
const btn=(t,v,cls)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=cls;b.onclick=()=>end(v);bar.append(b);return b};
if(cancel)btn('Cancelar',false,'ask-no');const yes=btn(ok,true,'ask-yes');
if(input){yes.disabled=true;input.oninput=()=>yes.disabled=input.value.trim().toUpperCase()!==word}
d.oncancel=e=>{e.preventDefault();end(false)};d.append(bar);document.body.append(d);d.showModal()})}
window.alert=m=>{ask(String(m),{ok:'Entendi',cancel:false})};
