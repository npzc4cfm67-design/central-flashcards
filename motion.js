window.Motion=(()=>{
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,reduced()?0:ms));
function toast(text){document.querySelector('.toast')?.remove();const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=text;document.body.append(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),300)},2200)}
const nav=document.querySelector('.nav'),pill=document.createElement('i');pill.className='nav-pill';pill.setAttribute('aria-hidden','true');nav.prepend(pill);
function place(){const a=nav.querySelector('.nav-item.active');if(!a)return;pill.style.width=a.offsetWidth+'px';pill.style.height=a.offsetHeight+'px';pill.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`}
new MutationObserver(place).observe(nav,{subtree:true,attributeFilter:['class']});new ResizeObserver(place).observe(nav);place();
// números que sobem até o valor final
document.querySelectorAll('.stats-grid strong,#day-count,#review-due-count').forEach(el=>{let expected=el.textContent,raf;
const write=v=>{expected=String(v);el.textContent=expected};
new MutationObserver(()=>{const t=el.textContent;if(t===expected)return;const to=+t,from=+expected||0;expected=t;if(!isFinite(to)||to===from||reduced())return;cancelAnimationFrame(raf);const t0=performance.now();write(from);
const step=now=>{const p=Math.min(1,(now-t0)/650);write(p<1?Math.round(from+(to-from)*(1-Math.pow(1-p,3))):to);if(p<1)raf=requestAnimationFrame(step);else{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}};raf=requestAnimationFrame(step)}).observe(el,{childList:true})});
document.addEventListener('touchstart',()=>{},{passive:true});
return{wait,toast}
})();
