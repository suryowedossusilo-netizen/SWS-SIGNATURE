(()=> {
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#primary-nav');
  if(toggle&&nav){
    const close=()=>{
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
      nav.classList.remove('is-open');
    };
    toggle.addEventListener('click',()=>{
      const open=toggle.getAttribute('aria-expanded')!=='true';
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      nav.classList.toggle('is-open',open);
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }
  const year=document.querySelector('#year');
  if(year)year.textContent=String(new Date().getFullYear());
  const viewer=document.querySelector('#samurai');
  if(viewer){
    viewer.addEventListener('error',()=>{
      const fallback=document.querySelector('.model-fallback');
      if(fallback){
        fallback.classList.add('is-visible');
        const label=fallback.querySelector('span:last-child');
        if(label)label.textContent='3D MODEL UNAVAILABLE';
      }
    });
    viewer.addEventListener('load',()=>{
      const fallback=document.querySelector('.model-fallback');
      if(fallback)fallback.classList.add('is-loaded');
    });
  }
})();