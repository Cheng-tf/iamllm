/* The landscape uses a grid of small, flat, solid-color rectangles.
   All coordinates are in grid cells. The scenery adapts to the header width. */
(()=>{
const field = document.querySelector('#meadow');
const colors = {
  i:'#41405a', b:'#775652', k:'#a87760', f:'#e1ab7c', w:'#fff9e9', j:'#f4ddb4',
  r:'#cb6656', o:'#f18a67', p:'#ffb58b', u:'#86c4db', y:'#ffd876',
  d:'#447864', g:'#639d72', m:'#8ec47d', l:'#bbdc82', a:'#e0ed93', h:'#fffefa'
};
let art;
function box(x,y,w,h,c){art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(colors[c]||c)+'"/>'}
function place(x,y,pattern){
  pattern.trim().split('\n').forEach((line,row)=>{
    for(const match of line.trim().matchAll(/([a-z])\1*/g))
      box(x+match.index,y+row,match[0].length,1,match[1])
  })
}
function tree(x,y){
 place(x,y-29,`
.......ddddd
.....ddllllldd
....dlllaalllmd
...dllaalllllmmd
...dllalllllmmmd
..dllalllmlmmmmmd
..dllallmmmmmmmgd
.dlllmlmmmmmmggggd
.dllmmmmmmgmmggggd
dllmmmmmmggmggggggd
dlmmlmmmgmggggggggd
dlmlmmmmmgggggggggd
dmmmmmmgggggggggggd
dmmmmmggggggggggggd
.dmmgmmggggggggggd
.dmmgggggggggdgggd
..dggggggggggdggd
...ddggggggddddd
.....dddddddd
.....bkbbfkb
......bbbfkbb
.......bbfkbb
........bfkb
........bfkb
........bfkb
........bfkb
........bfkb
.......bfkkkb
......bbkkkbb
`)
}
function bush(x,y){
 place(x,y-7,`
.....ddddd
...ddlllmmd
..dlllammmmd
.dlmlmmmmmgddd
dlmmmmmmgggmmmd
dmmmmgmggggggggd
dggggggggggggggd
`)
}
function fence(x,y,n){
 box(x,y-7,n*8,3,'b');box(x,y-6,n*8,1,'j');
 for(let i=0;i<=n;i++) place(x+i*8,y-10,`
.bbb
bwwwb
bwjfb
bwjfb
bwjfb
bwjfb
bwjfb
bwjfb
bwjfb
bwjfb`)
}
function windmill(x,y){
 // Draw from the eaves upward and place the sails over the roof.
 const rect=(a,b,w,h,c)=>box(x+a,y+b,w,h,c);
 for(let k=0;k<28;k++){
   let w=9+Math.floor(k/7);
   rect(-w,k,2*w+1,1,'i'); rect(1-w,k,2*w-1,1,'w');rect(w-5,k,5,1,'j')
 }
 rect(-11,26,23,2,'k');rect(-12,27,25,1,'i');
 rect(-10,12,21,2,'b');rect(-11,12,23,1,'k')
 for(let k=0;k<=12;k++){
  rect(-k,k-12,k*2+1,1,'i');
  if(k>1){rect(1-k,k-12,k*2-1,1,'r');rect(1-k,k-12,k,1,'o');rect(1-k,k-12,1,1,'p')}
 }
 rect(-12,1,25,1,'i');rect(-11,2,23,1,'k');
 place(x-3,y+5,`
.iiiii
ihhuiui
iwuuiui
iiiiiii
iuuihui
iuuiuui
iiiiiii`)
 place(x-4,y+16,`
..iiiii
.ibfffbi
ibffkfkbi
ifkfkkkbi
ifkfkkkbi
ifkfkkkbi
ifkfkkkbi
ifkfkkkyi
ifkfkkkbi
ifkfkkkbi
ifkfkkkbi`)
 // Keep the tower and hub still. Rotate the sails around the local origin.
 art+='<g transform="translate('+x+' '+(y-5)+')"><g class="sails">';
 for(let i=0;i<4;i++){
   art+='<g transform="rotate('+i*90+')">';
   for(let u=0;u<=19;u++){
     for(let v=0;v<=19;v++){
       const n=u+v, offset=Math.abs(u-v);
       const extent=n<10?1:n<17?4:n<25?5:6;
       if(n>32||offset>extent)continue;
       const color=n<=10||offset>=extent-1||n>=31?'i':n>=24?'o':u>v+1?'j':'h';
       box(u,-v-1,1,1,color)
     }
   }
   art+='</g>'
 }
 art+='</g></g>';
 place(x-3,y-8,`
..iii
.ibfbi
ibfyfbi
ifyyyfi
ibfyfbi
.ibfbi
..iii`)
}
function paint(){
 const size=field.clientWidth;
 if(!size)return;
 const scale=size<735?2:size<1000?2.5:size<1300?3:4;
 const w=Math.ceil(size/scale), h=65, floor=h-5;
 art='';
 function hill(color,center,rise,width){
   let last=0,start=0;
   for(let x=0;x<=w;x++){
     const level=x===w?-1:Math.round(rise*Math.pow(Math.max(0,Math.cos((x-center)*Math.PI/width)),2));
     if(last!==level){if(last>0) box(start,floor-last,x-start,last+1,color);last=level;start=x}
   }
 }
 hill('#addbba',Math.round(.18*w),21,Math.max(148,Math.round(.61*w)));
 hill('#addbba',Math.round(.76*w),16,Math.max(170,Math.round(.72*w)));
 hill('#8ec99c',Math.round(.02*w),16,Math.max(150,Math.round(.48*w)));
 hill('#8ec99c',Math.round(.92*w),22,Math.max(140,Math.round(.54*w)));
 hill('#b4df9b',Math.round(.33*w),10,Math.round(.57*w));
 hill('#b4df9b',Math.round(.7*w),9,Math.round(.55*w));
 const right=w-Math.round(Math.min(w*.15,78)),left=Math.round(Math.min(w*.11,58));
 fence(left+10,floor,5);tree(left,floor);tree(left-15,floor+1);bush(left-21,floor);bush(left+10,floor);
 if(w>270){bush(left+45,floor);bush(left+57,floor+2)}
 fence(right-32,floor,3);windmill(right,floor-28);
 bush(right+9,floor);bush(right+19,floor+2);
 if(w>326) {tree(right+29,floor);bush(right+26,floor)}
 box(0,floor,w,5,'g');box(0,floor,w,3,'m');box(0,floor,w,1,'l');box(0,floor+4,w,1,'d');
 for(let i=1;i<w;i+=9+(i%7)){
  box(i,floor+2,2,1,'l');box(i+5,floor+1,1,1,'g');box(i+6,floor,1,1,'g');
 }
 [0.036,.179,.291,.319,.469,.615,.638,.728,.939,.972].forEach((v,i)=>{
  let x=Math.floor(w*v);
  if(Math.abs(x-right)<14 || (size<600&&[2,5,8].includes(i)))return;
  const top=floor-(i%3===1?7:5), color=i%3===0?'p':i%3===1?'h':'y';
  box(x,top+2,1,floor-top-1,'d');box(x-1,top+3,1,1,'g');box(x+1,top+4,1,1,'g');
  box(x,top,1,3,color);box(x-1,top+1,3,1,color);box(x,top+1,1,1,color==='y'?'o':'y');
 })
 field.setAttribute('viewBox','0 0 '+w+' '+h);
 field.style.height=(scale*h)+'px';field.innerHTML=art;
 const motion=document.getElementById('motion');
 Object.assign(motion.style,{
   left:(right/w*100)+'%', bottom:(h-(floor-33))*scale+'px',
   width:48*scale+'px',height:48*scale+'px'
 });
 motion.hidden=false;
}
let prev=0;
new ResizeObserver(()=>{if(prev!==field.clientWidth){prev=field.clientWidth;paint()}}).observe(field);
paint();
})();
