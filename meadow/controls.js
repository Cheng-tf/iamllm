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
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(button=>button.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelectorAll('.pub').forEach(entry=>{
   entry.hidden=button.dataset.filter==='published' && entry.dataset.published!=='true';
 });
});

const motion=document.getElementById('motion');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
function setPaused(paused){
 document.documentElement.classList.toggle('paused',paused);
 motion.title=paused?'Start windmill':'Pause windmill';
 motion.setAttribute('aria-label',motion.title);
}
setPaused(reduce.matches);
motion.onclick=()=>setPaused(!document.documentElement.classList.contains('paused'));
reduce.addEventListener('change',e=>setPaused(e.matches));
