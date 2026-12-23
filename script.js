'use strict';
const menu=document.querySelector('.mobile-menu');
const sidebar=document.querySelector('.sidebar');
if(menu&&sidebar){
 menu.addEventListener('click',()=>{const open=sidebar.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('menu-open')){sidebar.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.focus();}});
}
const topButton=document.querySelector('.to-top');
if(topButton){
 function updateTop(){topButton.classList.toggle('visible',window.scrollY>260);}
 window.addEventListener('scroll',updateTop,{passive:true});updateTop();
 topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
}
const dialog=document.querySelector('.lightbox');
const photos=[...document.querySelectorAll('.photo button')];
if(dialog&&photos.length){
 const image=dialog.querySelector('img');const caption=dialog.querySelector('figcaption');
 let current=0;let previousFocus=null;
 function display(i){current=(i+photos.length)%photos.length;const source=photos[current].querySelector('img');image.src=source.getAttribute('src');image.alt=source.alt;caption.textContent=photos[current].closest('figure').querySelector('figcaption')?.textContent||photos[current].getAttribute('data-caption')||'';}
 photos.forEach((button,i)=>button.addEventListener('click',()=>{previousFocus=button;display(i);dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.lb-close').focus();}));
 dialog.querySelector('.lb-close').addEventListener('click',()=>dialog.close());
 dialog.querySelector('.lb-prev').addEventListener('click',()=>display(current-1));
 dialog.querySelector('.lb-next').addEventListener('click',()=>display(current+1));
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')display(current+1);if(e.key==='ArrowLeft')display(current-1);});
 dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus();image.removeAttribute('src');});
}
