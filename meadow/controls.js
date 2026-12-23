"use strict";
const menu=document.querySelector('.menu'), links=document.querySelector('.links');
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));
 links.classList.toggle('open',open);
}
menu.onclick=()=>setMenu(!links.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))setMenu(false)});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && links.classList.contains('open')){setMenu(false);menu.focus()}
});
const toggle=document.querySelector('.toggle');
toggle.onclick=()=>{
 const dark=document.documentElement.classList.toggle('dark');
 toggle.setAttribute('aria-pressed',String(dark));
};
const filters=document.querySelectorAll('[data-mode]');
filters.forEach(button=>button.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelectorAll('.pub').forEach(entry=>{
   entry.hidden=button.dataset.mode==='published' && entry.dataset.published!=='true';
 });
});
