'use strict';
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
(async()=>{try{try{db=await openDB()}catch(e){memoryMode()}Tracks.apply();await seedExamples();loadDay();await refresh();navigator.storage?.persist?.().catch(()=>{})}catch(e){alert('Não foi possível abrir o banco local: '+e.message)}})();

