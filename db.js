'use strict';
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:'id'});r.onblocked=()=>alert('Feche as outras abas do app para continuar.');r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();alert('O app foi atualizado em outra aba. Recarregue a página.')};res(r.result)};r.onerror=()=>rej(r.error)})}
function all(){return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
// Só confirma no fim da transação; qualquer falha desfaz tudo
function write(fn){return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite');t.oncomplete=()=>res();t.onabort=()=>rej(t.error||Error('Gravação cancelada'));try{fn(t.objectStore(STORE))}catch(e){t.abort();rej(e)}})}
const putMany=a=>write(o=>a.forEach(c=>{c.trackId=c.trackId||Tracks.current();o.put(c)})),put=c=>putMany([c]),del=id=>write(o=>o.delete(id));
const getOne=id=>new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const DAY='central-selecao-dia';
function saveDay(){try{localStorage.setItem(DAY,JSON.stringify({date:today(),ids:[...dayIds]}))}catch(e){}}
function loadDay(){try{const d=JSON.parse(localStorage.getItem(DAY));if(d?.date===today())dayIds=new Set(d.ids)}catch(e){}}
function checkBackup(x){if(!x||typeof x!=='object')return'não é um cartão';
if(typeof x.id!=='string'||!/^[\w.-]{1,80}$/.test(x.id))return'identificador inválido';
if(typeof x.front!=='string'||!x.front.trim()||typeof x.back!=='string'||!x.back.trim())return'sem pergunta ou resposta';
if(['subject','topic','cycle'].some(k=>x[k]!=null&&typeof x[k]!=='string'))return'campo de texto inválido';
if(x.reviewStage!=null&&!(Number.isInteger(x.reviewStage)&&x.reviewStage>=0))return'etapa inválida';
if(['nextReview','lastReviewed'].some(k=>x[k]&&!/^\d{4}-\d\d-\d\d$/.test(x[k])))return'data inválida';
if(x.lastLevel!=null&&![0,1,2,3].includes(x.lastLevel))return'nível inválido';
if(x.trackId!=null&&!/^[\w-]{1,60}$/.test(x.trackId))return'trilha inválida';
if(x.reviewHistory!=null&&!Array.isArray(x.reviewHistory))return'histórico inválido';return''}
