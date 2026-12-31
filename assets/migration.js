(() => {
  const menu=document.querySelector('.migration-toggle'),nav=document.querySelector('.migration-nav');
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  const dialog=document.querySelector('.migration-dialog'), input=document.getElementById('migration-query'),results=document.querySelector('.migration-results');
  const root=new URL(document.body.dataset.root,location.href);
  function search(){
    const terms=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();if(!terms.length)return;
    for(const item of (window.MIGRATION_INDEX||[]).filter(x=>terms.every(t=>(x.title+' '+x.text).toLowerCase().includes(t))).slice(0,30)){
      const a=document.createElement('a');a.textContent=item.title;a.href=new URL(item.path,root).href;results.append(a);
    }
    if(!results.children.length)results.textContent='No matching pages.';
  }
  input.addEventListener('input',search);
  document.querySelector('.migration-search').addEventListener('click',()=>{dialog.showModal();input.focus();});
  for(const carousel of document.querySelectorAll('[data-carousel]')){
    const slides=[...carousel.querySelectorAll('[data-slide]')], dots=[...carousel.querySelectorAll('[data-dot]')], captions=[...carousel.querySelectorAll('[data-caption]')];
    if(!slides.length)continue;
    let active=0;
    function select(i){active=(i+slides.length)%slides.length;slides.forEach((s,j)=>{s.classList.toggle('slide-active',j===active);s.style.zIndex=j===active?'1':'0'});dots.forEach((d,j)=>d.classList.toggle('CbiMKe',j===active));captions.forEach((c,j)=>c.style.display=j===active&&c.textContent.trim()?'':'none');}
    select(0);
    for(const button of carousel.querySelectorAll('[role=button]')){
      const step=button.getAttribute('aria-label')==='Previous'?-1:1;
      button.addEventListener('click',()=>select(active+step));button.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();select(active+step)}});
    }
    dots.forEach((d,j)=>d.addEventListener('click',()=>select(j)));
    carousel.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));}});
  }
})();
