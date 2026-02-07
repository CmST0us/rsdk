// Theme
function toggleTheme(){
  const h=document.documentElement,c=h.getAttribute('data-theme')||'dark';
  const n=c==='dark'?'light':'dark';h.setAttribute('data-theme',n);localStorage.setItem('t',n);
  document.getElementById('tb').textContent=n==='dark'?'\u2600 Light':'\uD83C\uDF19 Dark';
}
(function(){const s=localStorage.getItem('t')||'dark';document.documentElement.setAttribute('data-theme',s)})();

// Lang
let lang=localStorage.getItem('l')||'zh';
function toggleLang(){
  lang=lang==='zh'?'en':'zh';localStorage.setItem('l',lang);
  document.querySelectorAll('[data-zh]').forEach(e=>{e.textContent=lang==='zh'?e.getAttribute('data-zh'):e.getAttribute('data-en')});
  document.getElementById('lb').textContent=lang==='zh'?'EN':'\u4E2D';
}

// Collapsible steps
function initSteps(){
  document.querySelectorAll('.step-header').forEach(h=>{
    h.addEventListener('click',()=>h.closest('.step-card').classList.toggle('open'));
  });
  document.querySelectorAll('.sub-step-header').forEach(h=>{
    h.addEventListener('click',e=>{e.stopPropagation();h.closest('.sub-step').classList.toggle('open')});
  });
}

// Copy
function cp(b){const p=b.closest('.code').querySelector('pre');navigator.clipboard.writeText(p.textContent).then(()=>{b.textContent='\u2713';setTimeout(()=>b.textContent='Copy',1200)})}

// Progress bar
function initProgress(){
  window.addEventListener('scroll',()=>{
    const h=document.documentElement.scrollHeight-window.innerHeight;
    const p=h>0?(window.scrollY/h)*100:0;
    const bar=document.getElementById('pbar');if(bar)bar.style.width=p+'%';
  });
}

// Expand all / Collapse all
function expandAll(){document.querySelectorAll('.step-card').forEach(c=>c.classList.add('open'))}
function collapseAll(){document.querySelectorAll('.step-card,.sub-step').forEach(c=>c.classList.remove('open'))}

document.addEventListener('DOMContentLoaded',()=>{
  const t=document.documentElement.getAttribute('data-theme')||'dark';
  const tb=document.getElementById('tb');if(tb)tb.textContent=t==='dark'?'\u2600 Light':'\uD83C\uDF19 Dark';
  const lb=document.getElementById('lb');if(lb)lb.textContent=lang==='zh'?'EN':'\u4E2D';
  if(lang==='en')document.querySelectorAll('[data-zh]').forEach(e=>{e.textContent=e.getAttribute('data-en')});
  initSteps();initProgress();
  // Auto open first
  const first=document.querySelector('.step-card');if(first)first.classList.add('open');
});
